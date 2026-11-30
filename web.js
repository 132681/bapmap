// 밥맵(BapMap) 웹 어댑터 — 웹사이트에서 앱(window.Android)과 같은 기능을 제공
//   위치: 브라우저 Geolocation (HTTPS 주소에서만 동작)
//   주변 검색: 카카오맵 JavaScript SDK (services 라이브러리, categorySearch)
//   음성: 브라우저 speechSynthesis (ko-KR)
//   뒤로가기: 메뉴·주문서가 열려 있으면 휴대폰 뒤로가기로 먼저 닫힘 (history API)
// index.html 은 결과를 window.onNativeLocation / onNativePlaces / onNativeSpeech 로 받습니다.
(function () {
  if (window.Android) return; // 안드로이드 앱 안에서는 네이티브 브리지를 사용

  var D = window.MATGIL_DATA || {};
  var key = String(D.kakaoJsKey || '').trim();
  var fp = document.featurePolicy;
  var geoOK = window.isSecureContext && 'geolocation' in navigator &&
    !(fp && fp.allowsFeature && !fp.allowsFeature('geolocation'));

  // 위치도 키도 쓸 수 없으면(예: 미리보기 창) 샘플 모드로 둔다
  if (!geoOK && !key) return;

  function cb(fn, payload) {
    setTimeout(function () { if (typeof window[fn] === 'function') window[fn](payload); }, 0);
  }

  // ---------- 카카오맵 SDK 지연 로드 ----------
  var sdk = null;
  function loadSdk() {
    if (sdk) return sdk;
    sdk = new Promise(function (resolve, reject) {
      if (!key) return reject('no_key');
      var s = document.createElement('script');
      s.src = 'https://dapi.kakao.com/v2/maps/sdk.js?appkey=' + encodeURIComponent(key) + '&libraries=services&autoload=false';
      s.onload = function () {
        try { window.kakao.maps.load(function () { resolve(window.kakao); }); }
        catch (e) { reject('sdk'); }
      };
      s.onerror = function () { reject('sdk'); };
      document.head.appendChild(s);
    });
    sdk.catch(function () { sdk = null; }); // 실패하면 다음 검색 때 다시 시도
    return sdk;
  }

  function toItem(d) {
    return {
      id: d.id, name: d.place_name, category: d.category_name, phone: d.phone,
      address: d.road_address_name || d.address_name,
      lat: parseFloat(d.y) || 0, lng: parseFloat(d.x) || 0,
      distance: parseInt(d.distance, 10) || -1, url: d.place_url
    };
  }

  // ---------- 음성 ----------
  var ss = window.speechSynthesis || null;
  if (ss) { try { ss.getVoices(); ss.onvoiceschanged = function () { ss.getVoices(); }; } catch (e) {} }

  // ---------- 뒤로가기 ----------
  var pushed = false, skipPop = false;
  window.addEventListener('popstate', function () {
    if (skipPop) { skipPop = false; return; }
    if (pushed) { pushed = false; if (window.matgilBack) window.matgilBack(); }
  });

  window.MatgilWeb = {
    isApp: function () { return true; },
    hasKakaoKey: function () { return !!key; },
    /** 카카오 지도 SDK (지도 그리기용). 키가 없거나 실패하면 reject */
    maps: function () { return loadSdk(); },

    /** fresh=true 면 저장된 예전 위치를 쓰지 않고 새로 받음 */
    requestLocation: function (fresh) {
      if (!geoOK) return cb('onNativeLocation', { ok: false, error: 'unavailable' });
      navigator.geolocation.getCurrentPosition(
        function (p) {
          cb('onNativeLocation', { ok: true, lat: p.coords.latitude, lng: p.coords.longitude, acc: p.coords.accuracy || -1 });
        },
        function (e) {
          cb('onNativeLocation', { ok: false, error: e && e.code === 1 ? 'denied' : 'unavailable' });
        },
        { enableHighAccuracy: true, timeout: 20000, maximumAge: fresh ? 0 : 15000 }
      );
    },

    searchNearby: function (lat, lng, radius, category) {
      if (['FD6', 'AT4', 'CE7', 'CS2'].indexOf(category) < 0) return;
      loadSdk().then(function (kakao) {
        var svc = kakao.maps.services, items = [], pages = 0;
        var center = { lat: lat, lng: lng };
        var finish = function () { cb('onNativePlaces', { ok: true, category: category, items: items, center: center }); };
        new svc.Places().categorySearch(category, function (data, status, pg) {
          if (status === svc.Status.OK) {
            data.forEach(function (d) { items.push(toItem(d)); });
            pages++;
            if (pg && pg.hasNextPage && pages < 3) pg.nextPage(); else finish();
          } else if (status === svc.Status.ZERO_RESULT) {
            finish();
          } else if (items.length) {
            finish();
          } else {
            cb('onNativePlaces', { ok: false, category: category, error: 'network', center: center });
          }
        }, {
          location: new kakao.maps.LatLng(lat, lng),
          radius: Math.min(20000, Math.max(100, radius | 0)),
          sort: svc.SortBy.DISTANCE
        });
      }, function (err) {
        cb('onNativePlaces', { ok: false, category: category, error: err === 'no_key' ? 'no_key' : 'sdk' });
      });
    },

    /** false 를 돌려주면 이 기기에 한국어 음성이 없음 → 화면만 보여주기
     *  2.5초 안에 말하기가 시작되지 않으면 onNativeSpeech({state:'error', reason:'silent'}) */
    speak: function (text, rate) {
      if (!ss || typeof SpeechSynthesisUtterance === 'undefined') return false;
      var voices = ss.getVoices();
      var ko = voices.filter(function (v) { return /^ko/i.test(String(v.lang).replace('_', '-')); })[0];
      if (voices.length && !ko) return false;
      try {
        ss.cancel();
        if (ss.paused) ss.resume();
        var u = new SpeechSynthesisUtterance(String(text).slice(0, 500));
        u.lang = 'ko-KR'; u.rate = rate > 0 ? rate : 0.9; u.volume = 1;
        if (ko) u.voice = ko;
        var started = false, ended = false;
        u.onstart = function () { started = true; cb('onNativeSpeech', { state: 'speaking' }); };
        u.onend = function () { ended = true; cb('onNativeSpeech', { state: 'done' }); };
        u.onerror = function (e) { ended = true; cb('onNativeSpeech', { state: 'error', reason: (e && e.error) || 'error' }); };
        // 안드로이드 크롬은 cancel() 직후 바로 speak() 하면 무시하는 경우가 있어 잠깐 띄운다
        setTimeout(function () { ss.speak(u); }, 80);
        setTimeout(function () {
          if (!started && !ended) { try { ss.cancel(); } catch (e) {} cb('onNativeSpeech', { state: 'error', reason: 'silent' }); }
        }, 2500);
        return true;
      } catch (e) { return false; }
    },
    /** 카카오톡 등 앱 안 브라우저인지 (음성·위치가 막히는 경우가 많음) */
    inApp: function () { return /KAKAOTALK|Instagram|FBAN|FBAV|NAVER\(inapp|Line\/|MicroMessenger/i.test(navigator.userAgent); },
    /** 앱 안 브라우저에서 기본 브라우저로 여는 주소 */
    externalUrl: function () {
      var here = location.href;
      if (/KAKAOTALK/i.test(navigator.userAgent)) return 'kakaotalk://web/openExternal?url=' + encodeURIComponent(here);
      if (/Line\//i.test(navigator.userAgent)) return here + (here.indexOf('?') < 0 ? '?' : '&') + 'openExternalBrowser=1';
      return here;
    },
    stopSpeaking: function () { try { if (ss) ss.cancel(); } catch (e) {} },

    openUrl: function (url) { if (/^https:\/\//.test(url)) window.open(url, '_blank', 'noopener'); },

    setOverlayOpen: function (open) {
      if (open && !pushed) { history.pushState({ matgil: 1 }, ''); pushed = true; }
      else if (!open && pushed) { pushed = false; skipPop = true; history.back(); }
    }
  };
})();
