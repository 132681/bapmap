// 밥맵(BapMap) 데이터 파일 — 호스트가 직접 수정하는 부분 (Sh Stay · 송파구 방이동)
//  - stay: 내 숙소 좌표 (GPS 가 안 될 때 기준 위치) — 방이동 102-15 (위례성대로2길 49), 카카오 주소 검색 기준
//  - landmarks: 출발 위치로 고를 수 있는 주변 역/장소
//  - restaurants: 번역 메뉴와 한국어 주문을 지원하는 '추천 맛집' (카카오 검색 결과와 함께 표시)
//      menu 항목: d(한국어명, 영어, 일본어, 중국어, 가격, 단위, {hot:매운정도1~2, veg:채식, pork:돼지고기})
//      단위: 인분 그릇 접시 병 잔 개 줄 마리 장
//      카카오에서 찾은 일반 식당은 업종별 기본 메뉴판(index.html 의 GENERIC)으로 주문할 수 있습니다.
//  - sights: 추천 관광지 (카카오 관광명소 검색 결과와 함께 표시)
//  - sample: 샘플 데이터 안내 문구 표시 여부
//  - goatcounter: 사용량 통계 사이트 코드 (goatcounter.com 에서 만든 이름). 비우면 통계 끔
//  - kakaoJsKey: 카카오 디벨로퍼스의 'JavaScript 키' (REST 키 아님). 비워 두면 추천 장소만 표시
//      키는 카카오 콘솔에 등록한 사이트 도메인에서만 작동합니다. (카카오맵 사용 설정 ON 필요)
(function(){
const d=(ko,en,ja,zh,p,u,o={})=>({ko,n:{en,ja,zh,ko},p,u,...o});
const STARTS=[
 {id:'home',lat:37.51285,lng:127.11148,n:{en:'Sh Stay (my Airbnb)',ja:'Sh Stay（宿泊先）',zh:'Sh Stay（我的民宿）',ko:'Sh Stay (숙소)'}},
 {id:'bangi',lat:37.50875,lng:127.12610,n:{en:'Bangi Station',ja:'芳荑駅',zh:'芳荑站',ko:'방이역'}},
 {id:'olympic',lat:37.51634,lng:127.13096,n:{en:'Olympic Park Station',ja:'オリンピック公園駅',zh:'奥林匹克公园站',ko:'올림픽공원역'}},
 {id:'mongchon',lat:37.51781,lng:127.11287,n:{en:'Mongchontoseong Station',ja:'夢村土城駅',zh:'梦村土城站',ko:'몽촌토성역'}},
 {id:'jamsil',lat:37.51331,lng:127.10023,n:{en:'Jamsil Station',ja:'蚕室駅',zh:'蚕室站',ko:'잠실역'}}];
window.MATGIL_DATA={
  sample:false,
  kakaoJsKey:'3c7fa8ea1f7ff5a06a26f4e669fb40de',
  // 사용량 통계 (GoatCounter 사이트 코드, 예: 'bapmap'). 비워 두면 아무것도 보내지 않음.
  //   보내는 것: 화면·기능 이름과 언어뿐. 숙소 링크(?s=)·주소·위치는 보내지 않음
  goatcounter:'132681',
  stay:STARTS[0],
  // 숙소 찾기 화면에 크게 표시 (택시 기사에게 보여주는 주소). 공개 사이트라 링크를 아는 사람은 누구나 볼 수 있어요
  stayName:'Sh Stay',
  stayAddr:'서울 송파구 위례성대로2길 49',
  stayJibun:'방이동 102-15',
  stayAddrEn:'49 Wiryeseong-daero 2-gil, Songpa-gu, Seoul',
  landmarks:STARTS.slice(1),
  // 직접 아는 맛집을 여기에 추가하세요. 예)
  // {id:'r1',ko:'골목칼국수',n:{en:'Alley Kalguksu',ja:'路地カルグクス',zh:'胡同刀切面'},cat:'noodle',lat:37.51,lng:127.11,h:'11:00–20:00',
  //  menu:[d('바지락칼국수','Clam knife-cut noodles','アサリカルグクス','蛤蜊刀切面',9000,'그릇')]},
  restaurants:[
  ],
  sights:[
 {ko:'올림픽공원',n:{en:'Olympic Park',ja:'オリンピック公園',zh:'奥林匹克公园'},lat:37.51837,lng:127.11559,
  t:{en:'A huge park built for the 1988 Seoul Olympics, with open lawns, sculptures, rose gardens and the ancient Mongchon earthen fortress.',ja:'1988年ソウル五輪のために造られた広大な公園。芝生、彫刻、バラ園、古代の夢村土城があります。',zh:'为1988年首尔奥运会建造的大型公园，有草坪、雕塑、玫瑰园和古代梦村土城。',ko:'1988 서울올림픽 때 만든 넓은 공원. 잔디밭, 조각공원, 장미광장, 몽촌토성이 있어요.'},
  tip:{en:'The “Lone Tree” (Nahollo Namu) on the hill is a famous photo spot at sunset.',ja:'丘の上の「一本木（ナホルロナム）」は夕暮れの撮影スポット。',zh:'山坡上的“孤独树”是著名的日落拍照点。',ko:'언덕 위 "나홀로나무"는 해 질 녘 사진 명소예요.'}},
 {ko:'석촌호수',n:{en:'Seokchon Lake',ja:'石村湖',zh:'石村湖'},lat:37.50768,lng:127.09911,
  t:{en:'A lake with a walking loop right under Lotte World Tower. Lovely for an evening stroll.',ja:'ロッテワールドタワーのすぐ下にある湖。周回散歩道があり夜の散歩に最適。',zh:'就在乐天世界塔脚下的湖，有环湖步道，适合傍晚散步。',ko:'롯데월드타워 바로 아래 호수. 한 바퀴 산책로가 있어 저녁 산책에 좋아요.'},
  tip:{en:'Famous for cherry blossoms in early April.',ja:'4月上旬の桜が有名です。',zh:'四月初的樱花很有名。',ko:'4월 초 벚꽃이 유명해요.'}},
 {ko:'롯데월드타워 서울스카이',n:{en:'Lotte World Tower · Seoul Sky',ja:'ロッテワールドタワー・ソウルスカイ',zh:'乐天世界塔 · 首尔天空'},lat:37.51251,lng:127.10244,
  t:{en:'Korea’s tallest building, with an observation deck high above the city and a large shopping mall below.',ja:'韓国一高いビル。高層展望台と大型ショッピングモールがあります。',zh:'韩国最高的建筑，有高空观景台和大型购物中心。',ko:'한국에서 가장 높은 건물. 전망대와 대형 쇼핑몰이 있어요.'},
  tip:{en:'Book observatory tickets online; sunset slots sell out first.',ja:'展望台チケットはオンライン予約がおすすめ。夕暮れ枠が人気。',zh:'建议网上预订观景台门票，日落时段最抢手。',ko:'전망대는 온라인 예매 추천. 해 질 녘 시간대가 먼저 마감돼요.'}},
 {ko:'롯데월드 어드벤처',n:{en:'Lotte World Adventure',ja:'ロッテワールド・アドベンチャー',zh:'乐天世界探险'},lat:37.51113,lng:127.09812,
  t:{en:'A big indoor theme park plus Magic Island on the lake — good on rainy or cold days.',ja:'大型の屋内テーマパークと湖上のマジックアイランド。雨や寒い日にも◎。',zh:'大型室内主题乐园和湖上魔幻岛，雨天冷天也适合。',ko:'대형 실내 테마파크와 호수 위 매직아일랜드. 비 오거나 추운 날에도 좋아요.'},
  tip:{en:'Weekdays are much less crowded.',ja:'平日はかなり空いています。',zh:'工作日人少很多。',ko:'평일이 훨씬 한산해요.'}},
 {ko:'송리단길',n:{en:'Songnidan-gil',ja:'ソンリダンギル',zh:'松理团路'},lat:37.50932,lng:127.11042,
  t:{en:'Trendy side streets east of Seokchon Lake, full of cafés, bakeries and small restaurants.',ja:'石村湖の東側にある話題の路地。カフェ、ベーカリー、小さな食堂が並びます。',zh:'石村湖东边的人气小巷，咖啡馆、面包店和小餐厅林立。',ko:'석촌호수 동쪽의 인기 골목. 카페, 빵집, 작은 식당이 모여 있어요.'},
  tip:{en:'Popular places have queues on weekends — go early.',ja:'週末は人気店に行列。早めがおすすめ。',zh:'周末热门店要排队，建议早点去。',ko:'주말엔 인기 가게에 줄이 있어요. 일찍 가세요.'}},
 {ko:'한성백제박물관',n:{en:'Hanseong Baekje Museum',ja:'漢城百済博物館',zh:'汉城百济博物馆'},lat:37.51541,lng:127.12090,
  t:{en:'A museum about Seoul’s 2,000-year-old Baekje kingdom, right next to Olympic Park.',ja:'約2000年前の百済の都・漢城を紹介する博物館。オリンピック公園のすぐ隣。',zh:'介绍约两千年前百济王都汉城的博物馆，紧邻奥林匹克公园。',ko:'약 2천 년 전 백제의 수도 한성을 소개하는 박물관. 올림픽공원 바로 옆이에요.'},
  tip:{en:'Free admission; closed on Mondays.',ja:'入場無料、月曜休館。',zh:'免费参观，周一闭馆。',ko:'무료 관람, 월요일 휴관.'}}
  ]
};
})();
