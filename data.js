// 밥맵(BapMap) 데이터 파일 — 호스트가 직접 수정하는 부분
//  - stay: 내 숙소 좌표 (GPS 가 안 될 때 기준 위치)
//  - landmarks: 출발 위치로 고를 수 있는 주변 역/장소
//  - restaurants: 번역 메뉴와 한국어 주문을 지원하는 '추천 맛집' (카카오 검색 결과와 함께 표시)
//      menu 항목: d(한국어명, 영어, 일본어, 중국어, 가격, 단위, {hot:매운정도1~2, veg:채식, pork:돼지고기})
//      단위: 인분 그릇 접시 병 잔 개 줄 마리 장
//  - sights: 추천 관광지 (카카오 관광명소 검색 결과와 함께 표시)
//  - sample: 샘플 데이터 안내 문구 표시 여부. 실제 식당 정보로 바꾸면 false 로
//  - kakaoJsKey: 카카오 디벨로퍼스의 'JavaScript 키' (REST 키 아님). 비워 두면 추천 장소만 표시
//      키는 카카오 콘솔에 등록한 사이트 도메인에서만 작동합니다.
// 아래 식당·가격은 예시입니다. 실제 식당 정보로 바꿔 주세요.
(function(){
const d=(ko,en,ja,zh,p,u,o={})=>({ko,n:{en,ja,zh,ko},p,u,...o});
const STARTS=[
 {id:'home',lat:37.5580,lng:126.9225,n:{en:'My Airbnb (sample)',ja:'宿泊先（サンプル）',zh:'我的民宿（示例）',ko:'내 숙소 (샘플)'}},
 {id:'hongik',lat:37.5572,lng:126.9245,n:{en:'Hongik Univ. Station',ja:'弘大入口駅',zh:'弘大入口站',ko:'홍대입구역'}},
 {id:'hapjeong',lat:37.5495,lng:126.9139,n:{en:'Hapjeong Station',ja:'合井駅',zh:'合井站',ko:'합정역'}},
 {id:'mangwon',lat:37.5560,lng:126.9100,n:{en:'Mangwon Station',ja:'望遠駅',zh:'望远站',ko:'망원역'}}];
window.MATGIL_DATA={
  sample:true,
  kakaoJsKey:'fc07be87a1abb0df43781e4f77641618',
  stay:STARTS[0],
  landmarks:STARTS.slice(1),
  restaurants:[
 {id:'r1',ko:'연남숯불',n:{en:'Yeonnam Charcoal BBQ',ja:'延南炭火焼肉',zh:'延南炭火烤肉'},cat:'bbq',lat:37.5625,lng:126.9238,h:'16:00–24:00',
  menu:[d('삼겹살','Pork belly','サムギョプサル（豚バラ）','五花肉',16000,'인분',{pork:1}),d('목살','Pork neck','豚肩ロース','猪颈肉',17000,'인분',{pork:1}),d('된장찌개','Soybean paste stew','テンジャンチゲ','大酱汤',4000,'그릇',{hot:1}),d('물냉면','Cold buckwheat noodles','水冷麺','水冷面',7000,'그릇'),d('공기밥','Steamed rice','ご飯','米饭',1000,'그릇',{veg:1}),d('소주','Soju','焼酎','烧酒',5000,'병',{veg:1}),d('맥주','Beer','ビール','啤酒',5000,'병',{veg:1})]},
 {id:'r2',ko:'서교할매국밥',n:{en:'Seogyo Grandma’s Gukbap',ja:'西橋おばあちゃんクッパ',zh:'西桥奶奶汤饭'},cat:'korean',lat:37.5560,lng:126.9200,h:'09:00–22:00',
  menu:[d('돼지국밥','Pork & rice soup','テジクッパ','猪肉汤饭',9000,'그릇',{pork:1}),d('순대국밥','Blood sausage soup','スンデクッパ','米肠汤饭',9500,'그릇',{pork:1}),d('수육','Boiled pork slices','スユク（ゆで豚）','白切肉',18000,'접시',{pork:1}),d('김치전','Kimchi pancake','キムチチヂミ','泡菜饼',9000,'장',{hot:1,veg:1}),d('공기밥','Steamed rice','ご飯','米饭',1000,'그릇',{veg:1})]},
 {id:'r3',ko:'망원떡볶이',n:{en:'Mangwon Tteokbokki',ja:'望遠トッポッキ',zh:'望远炒年糕'},cat:'street',lat:37.5565,lng:126.9075,h:'11:00–21:00',
  menu:[d('떡볶이','Spicy rice cakes','トッポッキ','辣炒年糕',5000,'인분',{hot:2}),d('순대','Korean blood sausage','スンデ','米肠',5000,'인분',{pork:1}),d('모둠튀김','Assorted fritters','天ぷら盛り合わせ','炸物拼盘',6000,'접시'),d('어묵','Fish cake skewer','おでん（練り物）','鱼糕串',1000,'개'),d('김밥','Gimbap roll','キンパ','紫菜包饭',4000,'줄')]},
 {id:'r4',ko:'서교손칼국수',n:{en:'Seogyo Handmade Noodles',ja:'西橋手打ちカルグクス',zh:'西桥手擀刀削面'},cat:'noodle',lat:37.5530,lng:126.9180,h:'10:30–21:00',
  menu:[d('바지락칼국수','Clam knife-cut noodles','アサリカルグクス','蛤蜊刀切面',9000,'그릇'),d('비빔국수','Spicy mixed noodles','ビビン麺','拌面',8500,'그릇',{hot:2,veg:1}),d('왕만두','Steamed dumplings','王マンドゥ','大蒸饺',7000,'접시',{pork:1}),d('보리밥','Barley rice','麦ご飯','大麦饭',3000,'그릇',{veg:1})]},
 {id:'r5',ko:'서교치킨',n:{en:'Seogyo Chicken & Beer',ja:'西橋チキン',zh:'西桥炸鸡'},cat:'chicken',lat:37.5520,lng:126.9230,h:'15:00–02:00',
  menu:[d('후라이드치킨','Fried chicken','フライドチキン','原味炸鸡',20000,'마리'),d('양념치킨','Sweet & spicy chicken','ヤンニョムチキン','调味炸鸡',21000,'마리',{hot:1}),d('반반치킨','Half & half chicken','ハーフ＆ハーフ','半半炸鸡',21000,'마리',{hot:1}),d('감자튀김','French fries','フライドポテト','薯条',5000,'접시',{veg:1}),d('생맥주','Draft beer','生ビール','生啤',4500,'잔',{veg:1})]},
 {id:'r6',ko:'연남비빔밥집',n:{en:'Yeonnam Bibimbap House',ja:'延南ビビンバ',zh:'延南拌饭屋'},cat:'korean',lat:37.5600,lng:126.9210,h:'11:00–21:30',vegc:1,
  menu:[d('돌솥비빔밥','Hot stone bibimbap','石焼ビビンバ','石锅拌饭',11000,'그릇',{hot:1}),d('산채비빔밥','Mountain greens bibimbap','山菜ビビンバ','山野菜拌饭',10000,'그릇',{veg:1,hot:1}),d('해물파전','Seafood scallion pancake','海鮮チヂミ','海鲜葱饼',15000,'장'),d('두부김치','Tofu with stir-fried kimchi','豆腐キムチ','豆腐泡菜',12000,'접시',{hot:1,pork:1}),d('막걸리','Makgeolli rice wine','マッコリ','米酒',6000,'병',{veg:1})]}
  ],
  sights:[
 {ko:'경의선숲길 (연트럴파크)',n:{en:'Gyeongui Line Forest Park',ja:'京義線森の道',zh:'京义线林荫道'},lat:37.5605,lng:126.9245,
  t:{en:'A long, leafy park built on an old railway line. Picnic on the grass, then wander the Yeonnam-dong side streets.',ja:'旧線路跡に作られた細長い公園。芝生でのんびりした後は延南洞の路地散策を。',zh:'由旧铁路改建的狭长公园，可以在草地野餐，再逛逛延南洞的小巷。',ko:'옛 철길 위에 만든 긴 숲길 공원. 잔디에서 쉬고 연남동 골목을 걸어보세요.'},
  tip:{en:'Open all day. Sunset is the best time.',ja:'終日開放。夕暮れ時がおすすめ。',zh:'全天开放，傍晚最美。',ko:'24시간 개방. 해 질 녘이 가장 좋아요.'}},
 {ko:'홍대 걷고싶은거리',n:{en:'Hongdae Busking Street',ja:'弘大 歩きたい通り',zh:'弘大步行街'},lat:37.5540,lng:126.9225,
  t:{en:'The heart of Hongdae: street performers, dance crews, indie shops and photo booths.',ja:'弘大の中心地。路上ライブやダンス、雑貨店、フォトブースが並びます。',zh:'弘大的中心，有街头表演、舞团、独立小店和自拍馆。',ko:'홍대의 중심. 버스킹, 댄스 공연, 소품숍과 포토부스가 모여 있어요.'},
  tip:{en:'Weekend evenings are liveliest.',ja:'週末の夜が一番にぎやか。',zh:'周末晚上最热闹。',ko:'주말 저녁이 가장 활기차요.'}},
 {ko:'KT&G 상상마당 홍대',n:{en:'KT&G Sangsang Madang',ja:'KT&G サンサンマダン',zh:'KT&G 想象庭院'},lat:37.5509,lng:126.9210,
  t:{en:'An arts complex with galleries, a design shop, an indie cinema and a live music hall.',ja:'ギャラリー、デザインショップ、インディー映画館、ライブホールがある複合文化施設。',zh:'集画廊、设计商店、独立影院和现场音乐厅于一体的艺术空间。',ko:'갤러리, 디자인숍, 독립영화관, 공연장이 있는 복합문화공간.'},
  tip:{en:'Good rainy-day stop; the design shop sells local-artist goods.',ja:'雨の日にも◎。地元作家のグッズあり。',zh:'雨天好去处，设计店有本地艺术家作品。',ko:'비 오는 날 추천. 디자인숍에 작가 굿즈가 많아요.'}},
 {ko:'상수동 카페거리',n:{en:'Sangsu-dong Café Streets',ja:'上水洞カフェ通り',zh:'上水洞咖啡街'},lat:37.5480,lng:126.9215,
  t:{en:'Quiet lanes of independent cafés and bakeries, calmer than central Hongdae.',ja:'個人経営のカフェやベーカリーが並ぶ静かな路地。',zh:'独立咖啡馆和面包店林立的安静小巷，比弘大中心安静。',ko:'개인 카페와 빵집이 모인 조용한 골목.'},
  tip:{en:'Walk on to the Han River from here.',ja:'ここから漢江まで歩けます。',zh:'从这里可步行到汉江。',ko:'여기서 한강까지 걸어갈 수 있어요.'}},
 {ko:'망원시장',n:{en:'Mangwon Market',ja:'望遠市場',zh:'望远市场'},lat:37.5562,lng:126.9060,
  t:{en:'A local market with cheap street snacks: croquettes, fried chicken, hotteok and fresh fruit.',ja:'コロッケ、揚げ鶏、ホットクなど安くておいしい食べ歩きの市場。',zh:'本地传统市场，可以吃到便宜的可乐饼、炸鸡、糖饼和水果。',ko:'고로케, 닭강정, 호떡 등 저렴한 먹거리가 가득한 동네 시장.'},
  tip:{en:'Bring cash for small stalls.',ja:'小さな屋台は現金があると安心。',zh:'小摊位建议带现金。',ko:'작은 가게는 현금이 편해요.'}},
 {ko:'망원한강공원',n:{en:'Mangwon Hangang Park',ja:'望遠漢江公園',zh:'望远汉江公园'},lat:37.5546,lng:126.8960,
  t:{en:'Riverside park for cycling, picnics and convenience-store ramyeon by the water.',ja:'サイクリングやピクニック、川辺でのコンビニラーメンが楽しめる公園。',zh:'可以骑车、野餐，在江边吃便利店拉面。',ko:'자전거, 피크닉, 한강 라면을 즐기는 강변 공원.'},
  tip:{en:'Rent a public bike (Ttareungyi) nearby.',ja:'近くで公共自転車「タルンイ」を借りられます。',zh:'附近可租公共自行车（叮铃铃）。',ko:'근처에서 따릉이를 빌릴 수 있어요.'}}
  ]
};
})();
