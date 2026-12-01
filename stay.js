// 밥맵(BapMap) 숙소 링크 — 링크에 담긴 숙소 정보로 data.js 의 숙소를 바꿉니다.
//   호스트용 링크 만들기 페이지(host.html)가 만든 링크:  ?s=<숙소정보>
//   직접 쓰는 링크도 가능:  ?stay=숙소이름&at=위도,경도&addr=도로명주소&jibun=지번&en=영문주소
//   링크 없이 열면: 이 휴대폰에서 마지막으로 열었던 숙소 → 없으면 data.js 의 숙소(Sh Stay)
//   ?reset  : 기억한 숙소 지우기 · &p=1 : 미리보기(기억하지 않음)
(function () {
  // ---------- 한글 → 로마자 (국어의 로마자 표기법, 간단 버전) ----------
  var CHO = ['g','kk','n','d','tt','r','m','b','pp','s','ss','','j','jj','ch','k','t','p','h'],
      JUNG = ['a','ae','ya','yae','eo','e','yeo','ye','o','wa','wae','oe','yo','u','wo','we','wi','yu','eu','ui','i'],
      JONG = ['','k','k','k','n','n','n','t','l','k','m','l','l','l','p','l','m','p','p','t','t','ng','t','t','k','t','p','t'],
      LINK = {1:'g',2:'kk',4:'n',7:'d',8:'r',16:'m',17:'b',19:'s',20:'ss',22:'j',23:'ch',24:'k',25:'t',26:'p'};
  function rr(str) {
    var out = '', pj = 0, pe = -1;
    Array.from(String(str || '')).forEach(function (ch) {
      var c = ch.charCodeAt(0);
      if (c >= 0xAC00 && c <= 0xD7A3) {
        var i = c - 0xAC00, cho = Math.floor(i / 588), jung = Math.floor(i % 588 / 28), jong = i % 28, ini = CHO[cho];
        if (pj && pe === out.length) {
          var cut = function (t) { out = out.slice(0, out.length - JONG[pj].length) + t; };
          if (cho === 11 && LINK[pj]) { cut(LINK[pj]); ini = ''; }
          else if (cho === 5) {
            if (pj === 8 || pj === 4) { cut('l'); ini = 'l'; }
            else if (pj === 21 || pj === 16) ini = 'n';
            else if (pj === 1) { cut('ng'); ini = 'n'; }
            else if (pj === 17) { cut('m'); ini = 'n'; }
          }
          else if ((cho === 2 || cho === 6) && pj === 1) cut('ng');
          else if ((cho === 2 || cho === 6) && pj === 17) cut('m');
        }
        out += ini + JUNG[jung] + JONG[jong]; pj = jong; pe = out.length;
      } else { out += ch; pj = 0; pe = -1; }
    });
    return out.replace(/(^|[\s(·,])([a-z])/g, function (m, a, b) { return a + b.toUpperCase(); });
  }

  // ---------- 도로명 주소 → 영문 주소 ----------
  //   서울 송파구 위례성대로2길 49  →  49 Wiryeseong-daero 2-gil, Songpa-gu, Seoul
  var R1 = [['서울','Seoul'],['부산','Busan'],['대구','Daegu'],['인천','Incheon'],['광주','Gwangju'],['대전','Daejeon'],
    ['울산','Ulsan'],['세종','Sejong'],['경기','Gyeonggi-do'],['강원','Gangwon-do'],['제주','Jeju-do'],
    ['충북','Chungcheongbuk-do'],['충청북','Chungcheongbuk-do'],['충남','Chungcheongnam-do'],['충청남','Chungcheongnam-do'],
    ['전북','Jeonbuk-do'],['전라북','Jeonbuk-do'],['전남','Jeollanam-do'],['전라남','Jeollanam-do'],
    ['경북','Gyeongsangbuk-do'],['경상북','Gyeongsangbuk-do'],['경남','Gyeongsangnam-do'],['경상남','Gyeongsangnam-do']];
  var SUF = {'시':'si','군':'gun','구':'gu','읍':'eup','면':'myeon'}, ROAD = {'대로':'daero','로':'ro','길':'gil'};
  function enAddr(ko) {
    var t = String(ko || '').replace(/\(.*?\)/g, ' ').replace(/\s지하\s+(\d)/, ' 지하$1').trim().split(/\s+/).filter(Boolean);
    if (!t.length) return '';
    var ri = -1;
    for (var i = t.length - 2; i >= 0; i--) if (/(로|길)$/.test(t[i]) && /^(지하)?\d+(-\d+)?$/.test(t[i + 1])) { ri = i; break; }
    if (ri < 0) return rr(t.join(' '));
    var m = t[ri].match(/^(.+?)(대로|로|길)(?:(\d+)(번길|길))?$/);
    if (!m) return rr(t.join(' '));
    var road = rr(m[1]) + '-' + ROAD[m[2]] + (m[3] ? ' ' + m[3] + (m[4] === '번길' ? 'beon-gil' : '-gil') : '');
    var parts = [], r1 = '';
    for (var j = 0; j < ri; j++) {
      var w = t[j], hit = null;
      if (j === 0) for (var k = 0; k < R1.length; k++) if (w.indexOf(R1[k][0]) === 0) { hit = R1[k][1]; break; }
      if (hit) { r1 = hit; continue; }
      var s = w.match(/^(.+)(시|군|구|읍|면)$/);
      parts.unshift(s ? rr(s[1]) + '-' + SUF[s[2]] : rr(w));
    }
    if (r1) parts.push(r1);
    return t[ri + 1].replace('지하', 'Jiha ') + ' ' + road + (parts.length ? ', ' + parts.join(', ') : '');
  }

  // ---------- 링크에 담기 / 꺼내기 (UTF-8 → base64url) ----------
  function b64e(str) {
    var b = new TextEncoder().encode(str), s = '';
    for (var i = 0; i < b.length; i++) s += String.fromCharCode(b[i]);
    return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  function b64d(t) {
    t = String(t).replace(/-/g, '+').replace(/_/g, '/');
    while (t.length % 4) t += '=';
    var s = atob(t), b = new Uint8Array(s.length);
    for (var i = 0; i < s.length; i++) b[i] = s.charCodeAt(i);
    return new TextDecoder().decode(b);
  }
  function clean(v, n) { return String(v == null ? '' : v).replace(/[\u0000-\u001f<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, n); }
  function norm(o) {
    if (!o) return null;
    var lat = parseFloat(o.lat), lng = parseFloat(o.lng);
    if (!(lat > 33 && lat < 39.5 && lng > 124 && lng < 132)) return null; // 대한민국 안의 좌표만
    return { name: clean(o.name, 40) || 'My stay', lat: Math.round(lat * 1e5) / 1e5, lng: Math.round(lng * 1e5) / 1e5,
      addr: clean(o.addr, 80), jibun: clean(o.jibun, 60), en: clean(o.en, 120) };
  }
  function pack(s) {
    var a = [s.name, s.lat, s.lng, s.addr || '', s.jibun || ''];
    if (s.en && s.en !== enAddr(s.addr)) a.push(s.en); // 영문 주소를 직접 고친 경우에만 담음
    return b64e(JSON.stringify(a));
  }
  function unpack(t) {
    try {
      var a = JSON.parse(b64d(t));
      if (!Array.isArray(a)) return null;
      return norm({ name: a[0], lat: a[1], lng: a[2], addr: a[3], jibun: a[4], en: a[5] });
    } catch (e) { return null; }
  }
  function fromQuery(q) {
    if (q.get('s')) return unpack(q.get('s'));
    if (q.get('at')) {
      var p = q.get('at').split(',');
      return norm({ name: q.get('stay'), lat: p[0], lng: p[1], addr: q.get('addr'), jibun: q.get('jibun'), en: q.get('en') });
    }
    return null;
  }
  var BASE = 'https://132681.github.io/bapmap/';
  window.BapStay = {
    rr: rr, enAddr: enAddr, pack: pack, unpack: unpack, norm: norm,
    // 통계용 숙소 코드: 좌표(소수 4자리)로 만든 짧은 기호. 이름을 바꿔도 같고, 코드로 주소를 알아낼 수 없음
    code: function (lat, lng) {
      var t = (+lat).toFixed(4) + ',' + (+lng).toFixed(4), h = 2166136261;
      for (var i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 16777619); }
      return 's-' + ('00000' + (h >>> 0).toString(36)).slice(-5);
    },
    link: function (s, preview) { return BASE + '?s=' + pack(s) + (preview ? '&p=1' : ''); }
  };

  // ---------- 게스트 화면: 링크 속 숙소를 data.js 에 적용 ----------
  var D = window.MATGIL_DATA;
  if (!D || window.BAPMAP_HOST) return;
  var KEY = 'bapmap-stay', q, s = null;
  try { q = new URLSearchParams(location.search); } catch (e) { return; }
  if (q.has('reset')) { try { localStorage.removeItem(KEY); } catch (e) {} return; }
  s = fromQuery(q);
  if (s) { if (!q.has('p')) try { localStorage.setItem(KEY, pack(s)); } catch (e) {} }
  else if (!q.has('s') && !q.has('at')) {
    // 링크 없이 열었으면 이 휴대폰이 기억한 숙소 (주소창에도 숙소 링크를 다시 붙여 둠)
    try {
      var v = localStorage.getItem(KEY);
      if (v) { s = unpack(v); if (s && history.replaceState) history.replaceState(history.state, '', location.pathname + '?s=' + v + location.hash); }
    } catch (e) {}
  }
  if (!s) return;
  D.stay = { id: 'home', lat: s.lat, lng: s.lng,
    n: { en: s.name + ' (my stay)', ja: s.name + '（宿泊先）', zh: s.name + '（我的住处）', ko: s.name + ' (숙소)' } };
  D.stayName = s.name;
  D.stayAddr = s.addr;
  D.stayJibun = s.jibun;
  D.stayAddrEn = s.en || (s.addr ? enAddr(s.addr) : '');
  D.landmarks = [];        // 가까운 지하철역은 카카오에서 자동으로 찾음
  D.autoStations = true;
  D.customStay = true;
  try { document.title = s.name + ' · BapMap 밥맵'; } catch (e) {}
})();
