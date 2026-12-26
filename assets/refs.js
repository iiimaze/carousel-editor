// 링크로 추가한 레퍼런스. 항목 하나 = 게시물 내용 정리 + 그 표지의 글자 배치를 옮긴 틀.
// { id, url, kind(reel|post), account, category, saved, title, blocks, tpl:{name, bg, shade, els} }
// blocks 종류: text, list, steps, table, kv, groups, quote, note. 글자 안에서 **굵게**, `코드` 표기를 쓸 수 있어요.
// tpl.els: 글자(type:'text')는 xf·yf 가 가운데(또는 anchor:'l' 이면 왼쪽 끝) 위치를 0~1 비율로, 사각형(type:'rect')은 xf·yf 가운데와 wf·hf 크기.
// 남의 사진·로고는 넣지 않아요. 배경은 단색(bg)이고, 미리보기는 틀을 그려서 만들어요.
window.REF_CATEGORIES = {"growth":"계정 키우기","edit":"영상 편집","photo":"사진 보정","etc":"기타"};
window.REFS = [
  {
    id: "DfRtTdwPbfe", url: "https://www.instagram.com/reel/DfRtTdwPbfe/", kind: "reel", account: "kodwasip", category: "growth", saved: "2026-12-24",
    title: "2일 1릴스로 2.7만 팔로워 + 수익 공개",
    blocks: [
      {"type":"list","items":["5월 말부터 10월까지 릴스 **90개**(이틀에 1개)를 올려 팔로워 2.7만 명","첫 유료 협업은 시작 **한 달 만**인 7월에 들어옴","7~10월 계약 기준 총수익 **천만 원대**"]},
      {"type":"list","label":"비결은 효율 1순위","items":["편한 포맷 하나를 반복 (영상 짜깁기 + 캡컷 AI 음성)","편집 효과는 거의 안 씀. 효과음과 스티커만 가끔","편집은 전부 폰으로, 대중교통에서"]}
    ],
    tpl: {name: "달력 · 검정 상자", bg: "#faf8f9", shade: false, els: [
      {"type":"rect","xf":0.44,"yf":0.288,"wf":0.245,"hf":0.115,"fill":"#cfd6cf","radius":0},
      {"type":"rect","xf":0.74,"yf":0.287,"wf":0.125,"hf":0.11,"fill":"#c9d3dd","radius":0},
      {"type":"rect","xf":0.19,"yf":0.573,"wf":0.245,"hf":0.455,"fill":"#b9aea4","radius":0},
      {"type":"rect","xf":0.865,"yf":0.577,"wf":0.125,"hf":0.23,"fill":"#bcc6cf","radius":0},
      {"type":"rect","xf":0.44,"yf":0.65,"wf":0.245,"hf":0.08,"fill":"#c4c9c4","radius":0},
      {"type":"rect","xf":0.375,"yf":0.745,"wf":0.125,"hf":0.11,"fill":"#d8c9b8","radius":0},
      {"type":"text","text":"‹","xf":0.15,"yf":0.15,"size":26,"color":"#555555","weight":500,"align":"center","font":"system","box":"#efeded"},
      {"type":"text","text":"2026년 6월","xf":0.327,"yf":0.15,"size":32,"color":"#1d1d1f","weight":700,"align":"center","font":"system"},
      {"type":"text","text":"›","xf":0.5,"yf":0.15,"size":26,"color":"#2f7d5b","weight":500,"align":"center","font":"system","box":"#dcefe5"},
      {"type":"text","text":"+ 업로드 계획 추가","xf":0.795,"yf":0.15,"size":20,"color":"#2f8f63","weight":700,"align":"center","font":"system","box":"#e3f3ea"},
      {"type":"text","text":"일","xf":0.134,"yf":0.205,"size":22,"color":"#d9534f","weight":500,"align":"center","font":"system"},
      {"type":"text","text":"월","xf":0.255,"yf":0.205,"size":22,"color":"#777777","weight":500,"align":"center","font":"system"},
      {"type":"text","text":"화","xf":0.375,"yf":0.205,"size":22,"color":"#777777","weight":500,"align":"center","font":"system"},
      {"type":"text","text":"수","xf":0.497,"yf":0.205,"size":22,"color":"#777777","weight":500,"align":"center","font":"system"},
      {"type":"text","text":"목","xf":0.62,"yf":0.205,"size":22,"color":"#777777","weight":500,"align":"center","font":"system"},
      {"type":"text","text":"금","xf":0.742,"yf":0.205,"size":22,"color":"#777777","weight":500,"align":"center","font":"system"},
      {"type":"text","text":"토","xf":0.865,"yf":0.205,"size":22,"color":"#4a7fd6","weight":500,"align":"center","font":"system"},
      {"type":"text","text":"1","xf":0.255,"yf":0.287,"size":22,"color":"#222222","weight":700,"align":"center","font":"system"},
      {"type":"text","text":"4","xf":0.62,"yf":0.287,"size":22,"color":"#222222","weight":700,"align":"center","font":"system"},
      {"type":"text","text":"6","xf":0.865,"yf":0.287,"size":22,"color":"#4a7fd6","weight":700,"align":"center","font":"system"},
      {"type":"text","text":"13","xf":0.865,"yf":0.4,"size":22,"color":"#4a7fd6","weight":700,"align":"center","font":"system"},
      {"type":"text","text":"22","xf":0.255,"yf":0.63,"size":22,"color":"#222222","weight":700,"align":"center","font":"system"},
      {"type":"text","text":"29","xf":0.255,"yf":0.745,"size":22,"color":"#222222","weight":700,"align":"center","font":"system"},
      {"type":"text","text":"2일1릴스로\n2.7만팔로워","xf":0.5,"yf":0.5,"size":102,"color":"#22e3e6","weight":400,"align":"center","font":"Do Hyeon","box":"#000000"},
      {"type":"text","text":"+광고수입대공개","xf":0.71,"yf":0.632,"size":38,"color":"#111111","weight":400,"align":"center","font":"Do Hyeon","box":"#22e3e6"}
    ]}
  },
  {
    id: "Dg7WB5LzjhL", url: "https://www.instagram.com/reel/Dg7WB5LzjhL/", kind: "reel", account: "huun.28", category: "growth", saved: "2026-12-24",
    title: "인스타 유저 99%가 모르는 기능",
    blocks: [
      {"type":"steps","items":["PC 브라우저 주소창에 `instagram.com/popular/키워드` 입력","예: `/popular/맛집`, `/popular/패션`, `/popular/닭발`","그 키워드로 **최근 떡상한 릴스**가 모여서 나옴"]},
      {"type":"list","items":["해시태그 검색과는 결과가 다름","뭘 올릴지 모르겠으면 이걸 보고 똑같이 따라 하라는 내용"]}
    ],
    tpl: {name: "테두리 글자", bg: "#ac8c6e", shade: false, els: [
      {"type":"text","text":"인스타유저99%","xf":0.5,"yf":0.2,"size":136,"color":"rgba(255,255,255,0)","weight":800,"align":"center","font":"system","stroke":"#ffffff","italic":true},
      {"type":"text","text":"모르는인스타","xf":0.375,"yf":0.296,"size":80,"color":"#ffffff","weight":800,"align":"center","font":"system","box":"#f5a482"},
      {"type":"text","text":"미친기능","xf":0.63,"yf":0.386,"size":120,"color":"#f08f78","weight":800,"align":"center","font":"system","stroke":"#ffffff"},
      {"type":"text","text":"뭘 올려야할 지 모를 때","xf":0.5,"yf":0.78,"size":66,"color":"#ffffff","weight":400,"align":"center","font":"Jua","stroke":"#111111"}
    ]}
  },
  {
    id: "Dg9x60akxwg", url: "https://www.instagram.com/p/Dg9x60akxwg/", kind: "post", account: "myo.saedek", category: "growth", saved: "2026-12-24",
    title: "네이버 클립 자동화 세팅법",
    blocks: [
      {"type":"list","items":["릴스를 **네이버 클립에 그대로 올리면** 매달 네이버페이 포인트 지급 (본인은 월 10만 원, 조회수와 무관하다고 주장)","이벤트 태그 미션(#오늘클립챌린지 등)으로 소소한 추가 포인트","클립 체험단은 블로그 체험단보다 경쟁률이 낮음"]},
      {"type":"list","label":"자동화 방법","items":["PC 크롬에서 업리카(uplika.com) 가입 + 확장 프로그램 설치 (폰은 안 됨)","대시보드 오른쪽 위 '에이전트 연결'로 Claude Code, ChatGPT 등 쓰는 AI와 연결","AI가 새 릴스를 받아 제목, 설명, 해시태그 5개, 카테고리까지 채워서 업로드","정식 오픈 후에도 월 20편까지는 무료라고 함"]},
      {"type":"note","text":"특정 서비스 홍보 성격이 있어요. 자세한 세팅은 댓글을 달아야 DM으로 보내준대요."}
    ],
    tpl: {name: "금액 라벨", bg: "#555040", shade: true, els: [
      {"type":"text","text":"+90,000원","xf":0.169,"yf":0.185,"size":40,"color":"#12a150","weight":700,"align":"center","font":"system","box":"#ffffff"},
      {"type":"text","text":"+20,000원","xf":0.832,"yf":0.446,"size":40,"color":"#12a150","weight":700,"align":"center","font":"system","box":"#ffffff"},
      {"type":"text","text":"릴스만 올리면 끝나는","xf":0.5,"yf":0.76,"size":82,"color":"#ffffff","weight":700,"align":"center","font":"system"},
      {"type":"text","text":"네이버 클립 자동화 세팅법","xf":0.5,"yf":0.844,"size":82,"color":"#8cc4ee","weight":700,"align":"center","font":"system"},
      {"type":"text","text":"릴스 올릴 때마다 네이버 포인트가 쌓임ㄷㄷ","xf":0.5,"yf":0.924,"size":37,"color":"#ffffff","weight":400,"align":"center","font":"system"}
    ]}
  },
  {
    id: "DgKL67qvTyX", url: "https://www.instagram.com/reel/DgKL67qvTyX/", kind: "reel", account: "kodwasip", category: "edit", saved: "2026-12-24",
    title: "자주 쓰는 캡컷 효과음 모음",
    blocks: [
      {"type":"text","text":"캡컷 효과음 검색창에 이름을 그대로 검색하면 나와요. 이름을 누르면 복사돼요."},
      {"type":"groups","groups":[{"label":"포인트 강조","items":["Kiratsu ☆ (light / beautiful / star)","Kirarin glitter star Glocken 5","→→↑↑↑","You Are Right_01"]},{"label":"장면 전환","items":["Click_Mouse_Click_02","Cut the wind"]},{"label":"감정·리액션","items":["It is a sound.","Tears of tears","Wrong answer","Sorry / Failure / Disappointment"]},{"label":"일상 디테일","items":["Shender pen 01-03 (writing)","Money Chakin","Typing on keyboard"]},{"label":"기타","items":["Poi (synth sound)","Something rolls, makeover #2","Cute system Pyui","Wind chime Short rise glissando"]}]}
    ],
    tpl: {name: "청록 세 줄 제목", bg: "#313742", shade: false, els: [
      {"type":"text","text":"캡컷편집팁","xf":0.5,"yf":0.225,"size":44,"color":"#35e6e0","weight":400,"align":"center","font":"Do Hyeon","box":"#000000"},
      {"type":"text","text":"자주쓰는\n캡컷 효과음\n모음집","xf":0.5,"yf":0.404,"size":92,"color":"#3ee7e2","weight":400,"align":"center","font":"Do Hyeon","stroke":"#0d3340"}
    ]}
  },
  {
    id: "DgxEA5EGnA4", url: "https://www.instagram.com/p/DgxEA5EGnA4/", kind: "post", account: "muremuu", category: "edit", saved: "2026-12-24",
    title: "밤티 탈출 릴스 자막 조합 10개",
    blocks: [
      {"type":"table","head":["조합","인트로","메인","포인트"],"rows":[["1","서울한강체 B","Pretendard Bold*","뮤지엄 클래식 Bold"],["2","안상수2006 굵은*","Pretendard ExtraLight*","제주명조"],["3","나눔고딕","나눔고딕","캡컷 기본(영문)"],["4","제주명조","제주명조","제주명조"],["5","느좋체 B*","느좋체 R*","Orbit"],["6","Pencil KR","교보손글씨 2025","나눔고딕"],["7","느좋체 B*","페이퍼로지 4 Regular*","배민 꾸불림*"],["8","yangfont02*","신야르체 B*","신야르체 R*"],["9","신야르체 R*","학교안심 바른돋움 B","Dongle"],["10","캡컷 기본(영문)","카페24 아네모네 Bold","EF 제주돌담*"]]},
      {"type":"text","text":"* 표시는 따로 설치해야 하는 폰트예요. 나머지는 캡컷에 기본으로 있어요."},
      {"type":"note","text":"글꼴 다운로드 링크는 댓글을 달면 DM으로 보내준대요."}
    ],
    tpl: {name: "명조 큰 제목", bg: "#bdb7a7", shade: false, els: [
      {"type":"text","text":"무료 자료 공유","xf":0.5,"yf":0.168,"size":58,"color":"#7cc7a0","weight":700,"align":"center","font":"Gowun Batang","stroke":"#4f7f68"},
      {"type":"text","text":"릴스 자막 뭐 쓸지 고민될 때","xf":0.5,"yf":0.263,"size":40,"color":"#111111","weight":700,"align":"center","font":"system","box":"#f8dcd8"},
      {"type":"text","text":"밤티 릴스 탈출하는","xf":0.49,"yf":0.708,"size":112,"color":"#f3efb0","weight":700,"align":"center","font":"Gowun Batang","stroke":"#4a4633"},
      {"type":"text","text":"자막 조합 10개","xf":0.33,"yf":0.846,"size":60,"color":"#62c79a","weight":700,"align":"center","font":"Gowun Batang","stroke":"#3d6b55"}
    ]}
  },
  {
    id: "DfJxQhFNzlB", url: "https://www.instagram.com/reel/DfJxQhFNzlB/", kind: "reel", account: "archiveknock", category: "edit", saved: "2026-12-24",
    title: "뮤비에서 자주 쓰는 볼록렌즈 효과",
    blocks: [
      {"type":"text","text":"아일릿 뮤비와 에딧에서 자주 보이는 효과예요. 캡컷이 아니라 **애프터이펙트**에서 해요."},
      {"type":"steps","items":["효과 및 사전 설정에서 **광학 보정**을 검색해 영상에 적용","**FOV(시야)** 값을 올리기","영상 크기를 키워서 가장자리 채우기"]}
    ],
    tpl: {name: "분홍 · 가운데 사진", bg: "#fbeef1", shade: false, els: [
      {"type":"rect","xf":0.5,"yf":0.5,"wf":1,"hf":0.332,"fill":"#33413f","radius":0},
      {"type":"text","text":"에딧 필수 느좋 볼록렌즈","xf":0.5,"yf":0.224,"size":58,"color":"#3a3a3c","weight":500,"align":"center","font":"system"},
      {"type":"text","text":"뮤비에서 자주 쓰는 효과","xf":0.5,"yf":0.29,"size":104,"color":"#1b1b1b","weight":800,"align":"center","font":"system"}
    ]}
  },
  {
    id: "DhC-UBIMUFX", url: "https://www.instagram.com/reel/DhC-UBIMUFX/", kind: "reel", account: "home.by.haru", category: "edit", saved: "2026-12-24",
    title: "감성 자막 폰트 4개",
    blocks: [
      {"type":"list","label":"용도별로 나눠 쓰기","items":["본문 자막: 전부 같은 글씨로 통일","정보 자막: 또박또박한 글씨","제목: 한 줄만 굵게","혼잣말: 가는 펜글씨"]},
      {"type":"note","text":"폰트 이름은 영상에 안 나와요. 댓글을 달아야 DM으로 보내준대요."}
    ],
    tpl: {name: "손글씨 두 줄", bg: "#6b7f86", shade: false, els: [
      {"type":"text","text":"✿","xf":0.137,"yf":0.385,"size":70,"color":"#e6eeff","weight":700,"align":"center","font":"system"},
      {"type":"text","text":"감 성 자 막 폰 트","xf":0.51,"yf":0.448,"size":114,"color":"#ffffff","weight":700,"align":"center","font":"Gaegu"},
      {"type":"text","text":"4 개 공 유","xf":0.51,"yf":0.543,"size":114,"color":"#ffffff","weight":700,"align":"center","font":"Gaegu"},
      {"type":"text","text":"✽","xf":0.86,"yf":0.425,"size":34,"color":"#e6eeff","weight":700,"align":"center","font":"system"}
    ]}
  },
  {
    id: "DhQT3yKNYUd", url: "https://www.instagram.com/reel/DhQT3yKNYUd/", kind: "reel", account: "number_3_0_2", category: "photo", saved: "2026-12-24",
    title: "파란 바다에서 금빛 고래로",
    blocks: [
      {"type":"text","text":"라이트룸 클래식 보정이에요. 숫자보다 순서를 참고하라고 해요."},
      {"type":"steps","items":["고래만 선택 (브러시 / 자동 마스크) → 색온도 +42","수면만 선택 (선형 그라데이션) → 밝은 영역 -46, 디헤이즈 +27","배경 물 → 노출 -0.21","톤 커브로 그림자 진하게, 레드 커브로 중간톤 따뜻하게, 블루 커브로 푸른 기 줄이기","HSL 아쿠아: 색조 +28, 채도 -24","HSL 블루: 색조 -18, 채도 -15"]}
    ],
    tpl: {name: "From Blue to Gold", bg: "#01378c", shade: false, els: [
      {"type":"text","text":"L I G H T R O O M   /   M A S K I N G","xf":0.5,"yf":0.112,"size":26,"color":"#ffffff","weight":700,"align":"center","font":"system"},
      {"type":"text","text":"From Blue","xf":0.5,"yf":0.176,"size":116,"color":"#ffffff","weight":700,"align":"center","font":"Gowun Batang"},
      {"type":"text","text":"to Gold","xf":0.503,"yf":0.242,"size":116,"color":"#d8bb70","weight":700,"align":"center","font":"Gowun Batang","italic":true}
    ]}
  },
  {
    id: "DhDhLY8PYfT", url: "https://www.instagram.com/reel/DhDhLY8PYfT/", kind: "reel", account: "photowemon", category: "photo", saved: "2026-12-24",
    title: "마스킹으로 필름 느낌 내기",
    blocks: [
      {"type":"steps","label":"마스킹 순서","items":["위쪽에 선형 그라데이션","인물 선택","인물 주변에 원형 마스크","브러시로 일부 덧칠"]},
      {"type":"kv","label":"기본 설정","pairs":[["노출","-0.45"],["대비","+17"],["밝은 영역","-25"],["어두운 영역","-9"],["흰색 계열","-66"],["검정 계열","+68"],["텍스처","-4"],["부분 대비","-7"],["디헤이즈","-37"],["생동감","+20"],["채도","-18"]]}
    ],
    tpl: {name: "사진만", bg: "#4a82a6", shade: true, els: [
    ]}
  },
  {
    id: "DhHQ7VTg5qb", url: "https://www.instagram.com/reel/DhHQ7VTg5qb/", kind: "reel", account: "mingusteen", category: "etc", saved: "2026-12-24",
    title: "도쿄 쇼핑리스트 2편: 목욕용품",
    blocks: [
      {"type":"list","label":"로프트","items":["AYURA 입욕제 2종: 메디테이션(로즈마리·카모마일 허브향), 나이트리트(라벤더·베르가못·스위트오렌지향)","COW 배스파우더 레드: 아직 안 써봤지만 제일 기대","COW 뷰티솝 레드: 1928년부터 사랑받는 국민 비누, 거품망 포함"]},
      {"type":"list","label":"무인양품","items":["발효 에센스 패드: 벌써 몇 통째, 꾸준히 쓰면 피부가 맑아지는 느낌","실리콘 두피케어 샴푸 브러시: 손에 끼워 쓰는 타입","리필 파우치용 걸이식 노즐: 돈키호테에서 산 비오레 금목서 바디로션에 끼워 씀","약용 중탄산 태블릿: 무향, 반신욕하면 이불 속까지 따뜻함"]},
      {"type":"list","label":"돈키호테","items":["도브 크리미 스크럽 피치&화이트티","펠리칸 코이스루 오시리 바디스크럽: 복숭아향, 피부가 부들부들 (**강추**)","큐렐 배스밀크: 뽀얀 우유 목욕, 반신욕 후 촉촉함이 오래감","하쿠겐 이이유 타비다치 금목서향: 600g 대용량 가성비 입욕제"]},
      {"type":"list","label":"유스트 (Just)","items":["산액티브 솔트: 은은한 허브와 레몬향","샌달우드 바스 에센스: 따뜻하고 우디한 향"]}
    ],
    tpl: {name: "쇼핑리스트", bg: "#6f6962", shade: false, els: [
      {"type":"text","text":"LOFT","xf":0.37,"yf":0.185,"size":44,"color":"#111111","weight":800,"align":"center","font":"system","box":"#ffd500"},
      {"type":"text","text":"SABON","xf":0.62,"yf":0.2,"size":62,"color":"#ffffff","weight":700,"align":"center","font":"Gowun Batang"},
      {"type":"text","text":"LUSH","xf":0.215,"yf":0.245,"size":80,"color":"#ffffff","weight":800,"align":"center","font":"system"},
      {"type":"text","text":"★","xf":0.165,"yf":0.345,"size":50,"color":"#fff3b0","weight":700,"align":"center","font":"system"},
      {"type":"text","text":"★","xf":0.77,"yf":0.34,"size":44,"color":"#a6ecf2","weight":700,"align":"center","font":"system"},
      {"type":"text","text":"★","xf":0.23,"yf":0.41,"size":30,"color":"#a6ecf2","weight":700,"align":"center","font":"system"},
      {"type":"text","text":"★","xf":0.85,"yf":0.4,"size":30,"color":"#fff3b0","weight":700,"align":"center","font":"system"},
      {"type":"text","text":"★","xf":0.175,"yf":0.475,"size":30,"color":"#fff3b0","weight":700,"align":"center","font":"system"},
      {"type":"text","text":"★","xf":0.77,"yf":0.455,"size":44,"color":"#fff3b0","weight":700,"align":"center","font":"system"},
      {"type":"text","text":"★","xf":0.27,"yf":0.525,"size":34,"color":"#a6ecf2","weight":700,"align":"center","font":"system"},
      {"type":"text","text":"엔저 일본 여행 전 필수 영상","xf":0.5,"yf":0.354,"size":26,"color":"#222222","weight":500,"align":"center","font":"system","box":"#ffffff"},
      {"type":"text","text":"[ 도쿄여행 쇼핑리스트 ]","xf":0.5,"yf":0.412,"size":58,"color":"#ffffff","weight":400,"align":"center","font":"Gowun Dodum"},
      {"type":"text","text":"2편","xf":0.5,"yf":0.47,"size":44,"color":"#ffffff","weight":400,"align":"center","font":"Gowun Dodum"},
      {"type":"text","text":"로프트, 무인양품, 돈키호테, 스위스유스트","xf":0.5,"yf":0.512,"size":28,"color":"#222222","weight":500,"align":"center","font":"system","box":"#fff1cf"},
      {"type":"text","text":"Just","xf":0.19,"yf":0.705,"size":100,"color":"#2a5bd0","weight":700,"align":"center","font":"Gowun Batang","stroke":"#ffffff","italic":true},
      {"type":"text","text":"MUJI","xf":0.77,"yf":0.76,"size":88,"color":"#ffffff","weight":800,"align":"center","font":"system"},
      {"type":"text","text":"Dove","xf":0.44,"yf":0.83,"size":88,"color":"#2c4fa8","weight":700,"align":"center","font":"Gowun Batang","italic":true}
    ]}
  },
  {
    id: "Dgwg82Qkfq1", url: "https://www.instagram.com/p/Dgwg82Qkfq1/", kind: "post", account: "cadranprojects", category: "etc", saved: "2026-12-24",
    title: "애플워치 앱 Miles 디자인",
    blocks: [
      {"type":"list","items":["디자인 스튜디오 CADRAN이 만든 watchOS 앱 화면 모음","이스트 런던 사이트하운드 강아지가 내 속도에 맞춰 같이 걷고 뛰는 캐주얼 운동 앱","댓글에 MILES라고 쓰면 다운로드 링크를 준대요","앱 UI 디자인 레퍼런스로 저장"]}
    ],
    tpl: {name: "워치 화면", bg: "#020202", shade: false, els: [
      {"type":"rect","xf":0.165,"yf":0.053,"wf":0.25,"hf":0.044,"fill":"#1c1c1e","radius":30},
      {"type":"text","text":"Intro Sequence","xf":0.165,"yf":0.053,"size":20,"color":"#f2f2f2","weight":500,"align":"center","font":"system"},
      {"type":"rect","xf":0.797,"yf":0.44,"wf":0.03,"hf":0.075,"fill":"#8f8a7e","radius":8},
      {"type":"rect","xf":0.51,"yf":0.498,"wf":0.56,"hf":0.468,"fill":"#8f8a7e","radius":160},
      {"type":"rect","xf":0.501,"yf":0.498,"wf":0.47,"hf":0.415,"fill":"#111111","radius":135},
      {"type":"rect","xf":0.501,"yf":0.498,"wf":0.446,"hf":0.4,"fill":"#c9d3a6","radius":126},
      {"type":"rect","xf":0.5,"yf":0.45,"wf":0.34,"hf":0.23,"fill":"#a9b787","radius":6},
      {"type":"text","text":"A young sighthound!","xf":0.5,"yf":0.62,"size":26,"color":"#2a2f1c","weight":500,"align":"center","font":"system"},
      {"type":"text","text":"▼","xf":0.5,"yf":0.655,"size":18,"color":"#2a2f1c","weight":700,"align":"center","font":"system"}
    ]}
  }
];
