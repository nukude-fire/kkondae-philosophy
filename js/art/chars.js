/* 꼰대철학 — 전신 캐릭터 12종
 * ArtParts.chars[who](faceSvg) -> SVG 조각. 발 중심 (0,0), 위가 -y.
 * 머리 중심 (0,-118) 반지름 42. 얼굴은 <g translate(0,-118)>로 머리에 얹음.
 * 요즘 웹툰/이모티콘 감성 SD(큰 머리·작은 몸). 외곽선 #2b2b2b.
 */
(function (root) {
  var AP = root.ArtParts || (root.ArtParts = {});
  var OUT = "#2b2b2b";
  var SKIN = "#ffd9b3";   // 기본 피부
  var SKIN2 = "#f3d2b4";  // 노년 피부
  var HX = 0, HY = -118;  // 머리 중심

  // ---------- 공통 파츠 ----------
  function faceG(face) { return '<g transform="translate(0,-118)">' + face + "</g>"; }

  function headCircle(skin) {
    return '<circle cx="0" cy="' + HY + '" r="42" fill="' + skin + '" stroke="' + OUT + '" stroke-width="2.8"/>';
  }
  function ears(skin) {
    return '<circle cx="-41" cy="-114" r="7.5" fill="' + skin + '" stroke="' + OUT + '" stroke-width="2.4"/>' +
           '<circle cx="41" cy="-114" r="7.5" fill="' + skin + '" stroke="' + OUT + '" stroke-width="2.4"/>';
  }
  function neck(skin) {
    return '<path d="M -10 -86 L 10 -86 L 11 -72 Q 0 -66 -11 -72 Z" fill="' + skin + '" stroke="' + OUT + '" stroke-width="2.4"/>';
  }
  function torso(fill) {
    return '<path d="M -24 -80 Q -33 -74 -33 -56 L -34 -28 Q -34 -18 -23 -18 L 23 -18 Q 34 -18 34 -28 L 33 -56 Q 33 -74 24 -80 Q 12 -73 0 -73 Q -12 -73 -24 -80 Z" fill="' + fill + '" stroke="' + OUT + '" stroke-width="2.8"/>';
  }
  function armR(fill) {
    return '<path d="M 25 -73 Q 39 -67 38 -49 Q 37 -41 30 -42 Q 27 -52 23 -66 Z" fill="' + fill + '" stroke="' + OUT + '" stroke-width="2.6"/>';
  }
  function arms(fill) { return '<g transform="scale(-1,1)">' + armR(fill) + "</g>" + armR(fill); }
  function handR(skin, x, y) {
    return '<circle cx="' + (x == null ? 34 : x) + '" cy="' + (y == null ? -44 : y) + '" r="6" fill="' + skin + '" stroke="' + OUT + '" stroke-width="2.4"/>';
  }
  function hands(skin) { return '<g transform="scale(-1,1)">' + handR(skin) + "</g>" + handR(skin); }
  function legR(pant, shoe) {
    return '<rect x="4" y="-21" width="11" height="18" rx="5" fill="' + pant + '" stroke="' + OUT + '" stroke-width="2.6"/>' +
           '<ellipse cx="9.5" cy="-1" rx="9" ry="5" fill="' + shoe + '" stroke="' + OUT + '" stroke-width="2.6"/>';
  }
  function legs(pant, shoe) { return '<g transform="scale(-1,1)">' + legR(pant, shoe) + "</g>" + legR(pant, shoe); }

  // 공통 베이스: 다리+목+팔+몸통+손 (머리/머리카락은 각자)
  function base(o) {
    return legs(o.pant, o.shoe) + neck(o.skin) + arms(o.arm) + torso(o.body) + hands(o.skin);
  }

  var chars = {};

  // ---------- 1. 아빠(dad): 배 나온 체크셔츠 + 정수리 탈모 + 콧수염 ----------
  chars.dad = function (face) {
    var shirt = "#5b8fd6"; // 체크 블루
    var hair = "#3a3a3a";
    return legs("#39506b", "#2b2b2b") + neck(SKIN) + arms(shirt) + torso(shirt) +
      // 배 불룩
      '<ellipse cx="0" cy="-36" rx="33" ry="22" fill="' + shirt + '" stroke="' + OUT + '" stroke-width="2.8"/>' +
      // 체크 무늬
      '<g stroke="#2f5fa0" stroke-width="2" opacity="0.8"><path d="M -30 -62 H 30 M -31 -46 H 31 M -31 -30 H 31 M -16 -72 V -20 M 0 -74 V -19 M 16 -72 V -20"/></g>' +
      // 단추
      '<g fill="#2f5fa0"><circle cx="0" cy="-58" r="1.8"/><circle cx="0" cy="-44" r="1.8"/><circle cx="0" cy="-30" r="1.8"/></g>' +
      hands(SKIN) + ears(SKIN) + headCircle(SKIN) +
      // 옆머리만 남은 탈모 (정수리 비움)
      '<path d="M -42 -118 Q -44 -142 -24 -146 Q -34 -134 -36 -118 Z" fill="' + hair + '" stroke="' + OUT + '" stroke-width="2.4"/>' +
      '<path d="M 42 -118 Q 44 -142 24 -146 Q 34 -134 36 -118 Z" fill="' + hair + '" stroke="' + OUT + '" stroke-width="2.4"/>' +
      '<path d="M -40 -110 Q -44 -126 -38 -136" fill="none" stroke="' + OUT + '" stroke-width="1.6" opacity="0.5"/>' +
      faceG(face) +
      // 콧수염
      '<path d="M -10 -103 Q 0 -98 10 -103 Q 0 -108 -10 -103 Z" fill="' + hair + '" stroke="' + OUT + '" stroke-width="1.6"/>';
  };

  // ---------- 2. 엄마(mom): 똥머리 + 가디건/앞치마 ----------
  chars.mom = function (face) {
    var cardi = "#e59ab0";   // 가디건 핑크
    var apron = "#fff3d6";   // 앞치마
    var hair = "#4a342a";
    return legs("#7a5a46", "#b5744a") + neck(SKIN) + arms(cardi) + torso(cardi) +
      // 앞치마
      '<path d="M -20 -66 L 20 -66 L 23 -20 Q 0 -14 -23 -20 Z" fill="' + apron + '" stroke="' + OUT + '" stroke-width="2.4"/>' +
      '<path d="M -20 -66 Q 0 -60 20 -66" fill="none" stroke="' + OUT + '" stroke-width="2"/>' +
      '<rect x="-11" y="-48" width="22" height="16" rx="3" fill="none" stroke="' + OUT + '" stroke-width="1.8" opacity="0.6"/>' +
      hands(SKIN) +
      // 뒷머리 살짝
      '<path d="M -43 -112 Q -48 -138 0 -150 Q 48 -138 43 -112 Q 40 -126 0 -128 Q -40 -126 -43 -112 Z" fill="' + hair + '" stroke="' + OUT + '" stroke-width="2.6"/>' +
      ears(SKIN) + headCircle(SKIN) +
      // 똥머리(번)
      '<circle cx="0" cy="-162" r="13" fill="' + hair + '" stroke="' + OUT + '" stroke-width="2.6"/>' +
      '<path d="M -10 -158 Q 0 -168 10 -158" fill="none" stroke="#6b4a3a" stroke-width="1.6"/>' +
      // 앞머리 가르마
      '<path d="M -40 -126 Q -22 -152 0 -150 Q 22 -152 40 -126 Q 22 -142 0 -140 Q -22 -142 -40 -126 Z" fill="' + hair + '" stroke="' + OUT + '" stroke-width="2.4"/>' +
      faceG(face);
  };

  // ---------- 3. 소년(boy): 후드티 + 목에 헤드폰 + 삐죽머리 ----------
  chars.boy = function (face) {
    var hood = "#4fb3a3";    // 민트 후드
    var hair = "#2e2a28";
    return legs("#35435c", "#d6d6d6") + neck(SKIN) + arms(hood) + torso(hood) +
      // 후드 주머니 + 끈
      '<path d="M -18 -40 Q 0 -32 18 -40 L 16 -24 Q 0 -20 -16 -24 Z" fill="none" stroke="' + OUT + '" stroke-width="2"/>' +
      '<path d="M -8 -72 L -6 -52 M 8 -72 L 6 -52" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>' +
      '<circle cx="-6" cy="-51" r="2" fill="#fff"/><circle cx="6" cy="-51" r="2" fill="#fff"/>' +
      hands(SKIN) +
      // 목에 건 헤드폰
      '<path d="M -34 -80 Q 0 -96 34 -80" fill="none" stroke="#2b2b2b" stroke-width="4"/>' +
      '<rect x="-40" y="-84" width="10" height="16" rx="4" fill="#ff6b6b" stroke="' + OUT + '" stroke-width="2.2"/>' +
      '<rect x="30" y="-84" width="10" height="16" rx="4" fill="#ff6b6b" stroke="' + OUT + '" stroke-width="2.2"/>' +
      ears(SKIN) + headCircle(SKIN) +
      // 삐죽머리
      '<path d="M -42 -120 Q -46 -150 -20 -152 L -26 -160 Q -4 -150 -2 -162 Q 6 -150 16 -158 Q 18 -148 40 -150 Q 46 -138 42 -118 Q 34 -140 0 -140 Q -34 -140 -42 -120 Z" fill="' + hair + '" stroke="' + OUT + '" stroke-width="2.6"/>' +
      faceG(face);
  };

  // ---------- 4. 소녀(girl): 포니테일 + 교복 리본 ----------
  chars.girl = function (face) {
    var uni = "#5c6bc0";     // 교복 남색
    var hair = "#5a3b2e";
    return legs("#3a3a4a", "#2b2b2b") + neck(SKIN) + arms(uni) + torso(uni) +
      // 교복 카라 + 리본
      '<path d="M -14 -72 L 0 -60 L 14 -72" fill="#fff" stroke="' + OUT + '" stroke-width="2.2"/>' +
      '<path d="M 0 -62 L -11 -56 L -7 -46 L 0 -50 L 7 -46 L 11 -56 Z" fill="#e23b5a" stroke="' + OUT + '" stroke-width="2.2"/>' +
      '<circle cx="0" cy="-54" r="3" fill="#b3283f" stroke="' + OUT + '" stroke-width="1.4"/>' +
      hands(SKIN) +
      // 포니테일(옆으로)
      '<path d="M 38 -140 Q 62 -128 58 -96 Q 52 -110 44 -120 Z" fill="' + hair + '" stroke="' + OUT + '" stroke-width="2.6"/>' +
      '<circle cx="40" cy="-140" r="5" fill="#ff8fab" stroke="' + OUT + '" stroke-width="1.8"/>' +
      '<path d="M -43 -116 Q -48 -140 0 -150 Q 44 -142 44 -120 Q 36 -134 0 -134 Q -40 -130 -43 -116 Z" fill="' + hair + '" stroke="' + OUT + '" stroke-width="2.6"/>' +
      ears(SKIN) + headCircle(SKIN) +
      // 앞머리
      '<path d="M -41 -124 Q -24 -152 0 -150 Q 26 -152 42 -124 Q 24 -146 10 -140 Q 2 -148 -6 -140 Q -20 -146 -41 -124 Z" fill="' + hair + '" stroke="' + OUT + '" stroke-width="2.4"/>' +
      faceG(face);
  };

  // ---------- 5. 꼬마(kid): 작은 몸 + 멜빵바지 + 삐죽머리 ----------
  chars.kid = function (face) {
    var overall = "#f4a62a"; // 멜빵 노랑
    var tee = "#ffffff";
    var hair = "#3a2f28";
    return legs(overall, "#e2534b") + neck(SKIN) + arms(tee) + torso(tee) +
      // 멜빵바지 상단
      '<path d="M -34 -22 L 34 -22 L 33 -44 Q 0 -38 -33 -44 Z" fill="' + overall + '" stroke="' + OUT + '" stroke-width="2.6"/>' +
      '<rect x="-13" y="-40" width="26" height="12" rx="2" fill="#e0920f" stroke="' + OUT + '" stroke-width="1.6"/>' +
      '<path d="M -22 -44 L -16 -72 M 22 -44 L 16 -72" stroke="' + overall + '" stroke-width="7" stroke-linecap="round"/>' +
      '<path d="M -22 -44 L -16 -72 M 22 -44 L 16 -72" stroke="' + OUT + '" stroke-width="1.6" fill="none"/>' +
      '<circle cx="-16" cy="-44" r="2.4" fill="#e0920f" stroke="' + OUT + '" stroke-width="1.2"/>' +
      '<circle cx="16" cy="-44" r="2.4" fill="#e0920f" stroke="' + OUT + '" stroke-width="1.2"/>' +
      hands(SKIN) + ears(SKIN) + headCircle(SKIN) +
      // 삐죽 머리 (아기 머리숱)
      '<path d="M -40 -122 Q -44 -148 -16 -152 L -22 -162 Q 0 -150 4 -164 Q 10 -152 20 -160 Q 22 -148 40 -146 Q 46 -134 40 -120 Q 30 -138 0 -138 Q -30 -138 -40 -122 Z" fill="' + hair + '" stroke="' + OUT + '" stroke-width="2.6"/>' +
      '<path d="M 6 -158 Q 12 -168 16 -158" fill="none" stroke="' + hair + '" stroke-width="4" stroke-linecap="round"/>' +
      faceG(face);
  };

  // ---------- 6. 할아버지(grandpa): 백발 + 지팡이 + 니트조끼 + 돋보기안경 ----------
  chars.grandpa = function (face) {
    var vest = "#8d6e5c"; // 니트조끼 브라운
    var shirt = "#f5efe4";
    var hair = "#ededed";
    return legs("#5a5147", "#4a3f36") + neck(SKIN2) + arms(shirt) + torso(shirt) +
      // 니트 조끼
      '<path d="M -30 -74 Q -34 -70 -34 -52 L -34 -22 Q 0 -16 34 -22 L 34 -52 Q 34 -70 30 -74 Q 14 -66 0 -66 Q -14 -66 -30 -74 Z" fill="' + vest + '" stroke="' + OUT + '" stroke-width="2.6"/>' +
      '<path d="M -12 -70 L 0 -54 L 12 -70" fill="' + shirt + '" stroke="' + OUT + '" stroke-width="2.2"/>' +
      '<g stroke="#6f5445" stroke-width="1.4" opacity="0.6"><path d="M -26 -60 L 26 -40 M -26 -40 L 26 -60 M -26 -30 L 26 -50"/></g>' +
      hands(SKIN2) +
      // 지팡이 (오른손)
      '<path d="M 40 -46 L 46 -2" stroke="#9c6b3f" stroke-width="4.5" stroke-linecap="round"/>' +
      '<path d="M 40 -46 q -8 -1 -8 7" fill="none" stroke="#9c6b3f" stroke-width="4.5" stroke-linecap="round"/>' +
      ears(SKIN2) + headCircle(SKIN2) +
      // 백발 (옆/뒤 숱 적게)
      '<path d="M -42 -116 Q -46 -142 -20 -148 Q -36 -136 -38 -116 Z" fill="' + hair + '" stroke="' + OUT + '" stroke-width="2.4"/>' +
      '<path d="M 42 -116 Q 46 -142 20 -148 Q 36 -136 38 -116 Z" fill="' + hair + '" stroke="' + OUT + '" stroke-width="2.4"/>' +
      '<path d="M -24 -148 Q 0 -156 24 -148 Q 0 -150 -24 -148 Z" fill="' + hair + '" stroke="' + OUT + '" stroke-width="2.2"/>' +
      faceG(face) +
      // 돋보기 안경
      '<g fill="none" stroke="' + OUT + '" stroke-width="2.4"><circle cx="-15" cy="-123" r="12"/><circle cx="15" cy="-123" r="12"/><path d="M -3 -123 L 3 -123 M -27 -124 L -34 -126 M 27 -124 L 34 -126"/></g>' +
      // 흰 수염
      '<path d="M -16 -100 Q 0 -78 16 -100 Q 10 -88 0 -88 Q -10 -88 -16 -100 Z" fill="#f2f2f2" stroke="' + OUT + '" stroke-width="1.8"/>';
  };

  // ---------- 7. 할머니(grandma): 뽀글 파마 + 꽃무늬 블라우스 ----------
  chars.grandma = function (face) {
    var blouse = "#c9a6d6"; // 라벤더
    var hair = "#d8d8d8";
    var curl = function (cx, cy) { return '<circle cx="' + cx + '" cy="' + cy + '" r="9" fill="' + hair + '" stroke="' + OUT + '" stroke-width="2.2"/>'; };
    return legs("#6b5a66", "#8a5a6a") + neck(SKIN2) + arms(blouse) + torso(blouse) +
      // 꽃무늬
      '<g><circle cx="-16" cy="-56" r="2.6" fill="#ffd34d"/><circle cx="12" cy="-48" r="2.6" fill="#ff8fab"/><circle cx="-6" cy="-34" r="2.6" fill="#8fd6a0"/><circle cx="20" cy="-62" r="2.6" fill="#ffd34d"/><circle cx="-22" cy="-38" r="2.6" fill="#ff8fab"/></g>' +
      '<path d="M -12 -72 L 0 -62 L 12 -72" fill="none" stroke="' + OUT + '" stroke-width="2"/>' +
      hands(SKIN2) +
      // 뽀글 파마 (머리 둘레로 동글동글)
      curl(-36, -128) + curl(-26, -146) + curl(-8, -156) + curl(10, -156) + curl(27, -146) + curl(37, -128) +
      curl(-40, -112) + curl(40, -112) +
      ears(SKIN2) + headCircle(SKIN2) +
      // 앞 파마 라인
      curl(-22, -140) + curl(0, -146) + curl(22, -140) +
      faceG(face);
  };

  // ---------- 8. 사장(boss): 대머리 반짝임 + 안경 + 넥타이 정장 ----------
  chars.boss = function (face) {
    var suit = "#3a4152"; // 차콜 정장
    var shirt = "#ffffff";
    return legs(suit, "#2b2b2b") + neck(SKIN) + arms(suit) + torso(suit) +
      // 셔츠 V + 정장 라펠
      '<path d="M -13 -72 L 0 -40 L 13 -72 Z" fill="' + shirt + '" stroke="' + OUT + '" stroke-width="2.2"/>' +
      '<path d="M -24 -78 L -4 -52 L -14 -40 Z" fill="' + suit + '" stroke="' + OUT + '" stroke-width="2"/>' +
      '<path d="M 24 -78 L 4 -52 L 14 -40 Z" fill="' + suit + '" stroke="' + OUT + '" stroke-width="2"/>' +
      // 넥타이
      '<path d="M 0 -58 L -5 -52 L 0 -24 L 5 -52 Z" fill="#d13b4a" stroke="' + OUT + '" stroke-width="2"/>' +
      '<path d="M -4 -62 L 4 -62 L 0 -54 Z" fill="#b22d3b" stroke="' + OUT + '" stroke-width="1.6"/>' +
      hands(SKIN) + ears(SKIN) + headCircle(SKIN) +
      // 대머리 반짝임 + 옆머리 약간
      '<path d="M -42 -114 Q -44 -132 -30 -140 Q -38 -128 -38 -114 Z" fill="#555" stroke="' + OUT + '" stroke-width="2.2"/>' +
      '<path d="M 42 -114 Q 44 -132 30 -140 Q 38 -128 38 -114 Z" fill="#555" stroke="' + OUT + '" stroke-width="2.2"/>' +
      '<path d="M -14 -150 l 3 6 l 6 1 l -5 4 l 2 6 l -6 -3 l -6 3 l 2 -6 l -5 -4 l 6 -1 Z" fill="#fff6b0" stroke="#ffd34d" stroke-width="1" opacity="0.95"/>' +
      faceG(face) +
      // 안경
      '<g fill="none" stroke="' + OUT + '" stroke-width="2.6"><rect x="-27" y="-132" width="22" height="16" rx="4"/><rect x="5" y="-132" width="22" height="16" rx="4"/><path d="M -5 -126 L 5 -126 M -27 -126 L -34 -128 M 27 -126 L 34 -128"/></g>';
  };

  // ---------- 9. 사원(worker): 사원증 목걸이 + 셔츠 + 단정 가르마 ----------
  chars.worker = function (face) {
    var shirt = "#8ec5f0"; // 하늘색 셔츠
    var hair = "#2e2824";
    return legs("#4a4f5c", "#3a3a3a") + neck(SKIN) + arms(shirt) + torso(shirt) +
      // 셔츠 카라 + 단추선
      '<path d="M -13 -72 L 0 -60 L 13 -72" fill="#fff" stroke="' + OUT + '" stroke-width="2.2"/>' +
      '<path d="M 0 -60 L 0 -20" stroke="' + OUT + '" stroke-width="1.4" opacity="0.5"/>' +
      '<g fill="#5a8fc0"><circle cx="0" cy="-48" r="1.6"/><circle cx="0" cy="-34" r="1.6"/></g>' +
      // 사원증 목걸이(랜야드)
      '<path d="M -12 -70 Q 0 -40 2 -44 M 12 -70 Q 4 -46 2 -44" fill="none" stroke="#d13b4a" stroke-width="3"/>' +
      '<rect x="-9" y="-44" width="18" height="22" rx="2.5" fill="#fff" stroke="' + OUT + '" stroke-width="2"/>' +
      '<rect x="-6" y="-40" width="12" height="7" rx="1.5" fill="#bcdcf5" stroke="' + OUT + '" stroke-width="1"/>' +
      '<path d="M -6 -30 H 6 M -6 -26 H 3" stroke="#9aa" stroke-width="1.4"/>' +
      hands(SKIN) + ears(SKIN) + headCircle(SKIN) +
      // 단정 가르마(7:3)
      '<path d="M -42 -120 Q -46 -150 0 -152 Q 46 -150 42 -120 Q 36 -142 -6 -142 Q -8 -146 -12 -142 Q -34 -140 -42 -120 Z" fill="' + hair + '" stroke="' + OUT + '" stroke-width="2.6"/>' +
      '<path d="M -10 -144 Q -20 -132 -26 -122" fill="none" stroke="#1f1b18" stroke-width="1.4" opacity="0.5"/>' +
      faceG(face);
  };

  // ---------- 10. 청년(youngman): 뒤로 쓴 캡모자 + 오버핏 티 ----------
  chars.youngman = function (face) {
    var tee = "#6b7cff"; // 오버핏 블루
    var hair = "#231f1c";
    return legs("#2f2f36", "#f0f0f0") + neck(SKIN) + arms(tee) + torso(tee) +
      // 오버핏 느낌(넓은 밑단)
      '<path d="M -34 -22 Q 0 -14 34 -22" fill="none" stroke="' + OUT + '" stroke-width="2" opacity="0.5"/>' +
      '<text x="0" y="-40" font-size="12" font-weight="800" fill="#fff" text-anchor="middle" font-family="system-ui,sans-serif">OK</text>' +
      hands(SKIN) + ears(SKIN) + headCircle(SKIN) +
      // 옆/앞머리 조금
      '<path d="M -41 -122 Q -42 -138 -28 -146 Q -36 -132 -37 -120 Z" fill="' + hair + '" stroke="' + OUT + '" stroke-width="2.2"/>' +
      '<path d="M 41 -122 Q 42 -138 28 -146 Q 36 -132 37 -120 Z" fill="' + hair + '" stroke="' + OUT + '" stroke-width="2.2"/>' +
      faceG(face) +
      // 뒤로 쓴 캡(챙이 뒤로 → 앞쪽엔 밴드/구멍)
      '<path d="M -40 -134 Q 0 -166 40 -134 Q 40 -150 0 -152 Q -40 -150 -40 -134 Z" fill="#e8534a" stroke="' + OUT + '" stroke-width="2.6"/>' +
      '<path d="M -40 -134 Q 0 -126 40 -134 L 40 -138 Q 0 -132 -40 -138 Z" fill="#c23e36" stroke="' + OUT + '" stroke-width="2"/>' +
      '<circle cx="0" cy="-150" r="2.4" fill="#c23e36" stroke="' + OUT + '" stroke-width="1"/>' +
      // 뒤 조절 밴드
      '<rect x="-7" y="-134" width="14" height="7" rx="2" fill="#fff" stroke="' + OUT + '" stroke-width="1.8"/>';
  };

  // ---------- 11. 청년여성(youngwoman): 단발 + 귀걸이 + 크롭 재킷 ----------
  chars.youngwoman = function (face) {
    var jacket = "#f08aa0"; // 크롭 재킷 코랄핑크
    var top = "#ffffff";
    var hair = "#2b2320";
    return legs("#3a3744", "#e8e8e8") + neck(SKIN) + arms(jacket) +
      // 크롭이라 안쪽 탑 보임
      '<path d="M -20 -72 Q 0 -66 20 -72 L 22 -40 Q 0 -34 -22 -40 Z" fill="' + top + '" stroke="' + OUT + '" stroke-width="2.2"/>' +
      torso(jacket) +
      // 재킷 앞트임
      '<path d="M 0 -72 L 0 -20" stroke="' + OUT + '" stroke-width="2" opacity="0.6"/>' +
      '<path d="M -10 -72 L -2 -58 L -12 -44 M 10 -72 L 2 -58 L 12 -44" fill="none" stroke="' + OUT + '" stroke-width="1.8"/>' +
      hands(SKIN) +
      // 단발 (턱선 길이)
      '<path d="M -44 -112 Q -50 -148 0 -152 Q 50 -148 44 -112 L 42 -98 Q 40 -116 34 -118 L 34 -112 Q 30 -118 26 -118 Q 34 -136 0 -138 Q -34 -136 -26 -118 Q -30 -118 -34 -112 L -34 -118 Q -40 -116 -42 -98 Z" fill="' + hair + '" stroke="' + OUT + '" stroke-width="2.6"/>' +
      ears(SKIN) + headCircle(SKIN) +
      // 앞머리(옆가르마)
      '<path d="M -42 -120 Q -30 -150 0 -150 Q 30 -150 42 -122 Q 24 -142 2 -140 Q -2 -146 -8 -140 Q -28 -142 -42 -120 Z" fill="' + hair + '" stroke="' + OUT + '" stroke-width="2.4"/>' +
      // 귀걸이
      '<circle cx="-40" cy="-104" r="2.6" fill="#ffd34d" stroke="' + OUT + '" stroke-width="1.2"/>' +
      '<circle cx="40" cy="-104" r="2.6" fill="#ffd34d" stroke="' + OUT + '" stroke-width="1.2"/>' +
      faceG(face);
  };

  // ---------- 12. 낯선사람(stranger): 버킷햇 + 마스크 + 트렌치코트 ----------
  chars.stranger = function (face) {
    var coat = "#cbb088"; // 트렌치 베이지
    var hat = "#9a8a66";
    return legs("#6b6150", "#4a443a") + neck(SKIN) + arms(coat) + torso(coat) +
      // 트렌치 더블버튼 + 벨트
      '<path d="M 0 -72 L 0 -18" stroke="' + OUT + '" stroke-width="1.6" opacity="0.5"/>' +
      '<g fill="#7a6a4a"><circle cx="-8" cy="-60" r="2"/><circle cx="8" cy="-60" r="2"/><circle cx="-8" cy="-46" r="2"/><circle cx="8" cy="-46" r="2"/></g>' +
      '<path d="M -34 -34 Q 0 -28 34 -34" fill="none" stroke="#7a6a4a" stroke-width="5"/>' +
      '<rect x="-5" y="-38" width="10" height="8" rx="1.5" fill="#6a5c40" stroke="' + OUT + '" stroke-width="1.4"/>' +
      // 넓은 카라
      '<path d="M -16 -72 L -6 -58 L -18 -52 Z" fill="' + coat + '" stroke="' + OUT + '" stroke-width="2"/>' +
      '<path d="M 16 -72 L 6 -58 L 18 -52 Z" fill="' + coat + '" stroke="' + OUT + '" stroke-width="2"/>' +
      hands(SKIN) + ears(SKIN) + headCircle(SKIN) +
      faceG(face) +
      // 마스크 (입 위 덮음, 얼굴 y18 근처)
      '<path d="M -22 -118 Q 0 -112 22 -118 L 20 -98 Q 0 -86 -20 -98 Z" fill="#f2f4f7" stroke="' + OUT + '" stroke-width="2.4"/>' +
      '<path d="M -22 -114 L -34 -118 M 22 -114 L 34 -118" stroke="' + OUT + '" stroke-width="2" fill="none"/>' +
      '<path d="M -16 -108 H 16 M -16 -102 H 16" stroke="#c9ccd1" stroke-width="1.4"/>' +
      // 버킷햇
      '<path d="M -46 -146 Q 0 -140 46 -146 Q 42 -136 0 -134 Q -42 -136 -46 -146 Z" fill="' + hat + '" stroke="' + OUT + '" stroke-width="2.6"/>' +
      '<path d="M -34 -146 Q -36 -170 0 -172 Q 36 -170 34 -146 Q 0 -152 -34 -146 Z" fill="' + hat + '" stroke="' + OUT + '" stroke-width="2.6"/>' +
      '<path d="M -34 -152 Q 0 -158 34 -152" fill="none" stroke="#7a6d50" stroke-width="2"/>';
  };

  AP.chars = chars;
  AP.charList =["dad", "mom", "boy", "girl", "kid", "grandpa", "grandma", "boss", "worker", "youngman", "youngwoman", "stranger"];
  AP.charScale = { kid: 0.78, boy: 0.92, girl: 0.92, dad: 1, mom: 1, grandpa: 1, grandma: 1, boss: 1, worker: 1, youngman: 1, youngwoman: 1, stranger: 1 };
})(typeof globalThis !== "undefined" ? globalThis : this);
