/* 꼰대철학 — 배경 5종 + 전경(bgFront)
 * ArtParts.bg[setting]() -> viewBox "0 0 640 400" 전체를 채우는 SVG 조각.
 * setting: 식사 | 직장 | 가족 | 길거리 | 온라인
 * 바닥선 y=345. 캐릭터는 x 130~510, 발 y≈345. 머리 위 y 60~150은 말풍선용(단순하게).
 * ArtParts.bgFront[setting]() -> 캐릭터 앞 전경(없으면 "").
 * 스타일: 현대 플랫 파스텔, 굵은 외곽선 #2b2b2b. 옛스러운 요소 금지.
 */
(function (root) {
  var AP = root.ArtParts || (root.ArtParts = {});
  var OUT = "#2b2b2b";

  function rect(x, y, w, h, f, o) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + f + '"' + (o || "") + "/>";
  }
  function rr(x, y, w, h, r, f, sw) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + r + '" fill="' + f + '"' +
           (sw ? ' stroke="' + OUT + '" stroke-width="' + sw + '"' : "") + "/>";
  }
  function circ(x, y, r, f, sw) {
    return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + f + '"' +
           (sw ? ' stroke="' + OUT + '" stroke-width="' + sw + '"' : "") + "/>";
  }
  function ln(x1, y1, x2, y2, c, w) {
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + (c || OUT) +
           '" stroke-width="' + (w || 2) + '" stroke-linecap="round"/>';
  }
  function poly(pts, f, sw) {
    return '<polygon points="' + pts + '" fill="' + f + '"' + (sw ? ' stroke="' + OUT + '" stroke-width="' + sw + '"' : "") + "/>";
  }
  function heart(x, y, s, f) {
    return '<path transform="translate(' + x + ',' + y + ') scale(' + s + ')" d="M0 2 C -3.4 -3.6 -10 0.6 0 7.5 C 10 0.6 3.4 -3.6 0 2 Z" fill="' + f + '" stroke="' + OUT + '" stroke-width="1"/>';
  }
  // 작은 화분 (바닥에 두는 잎사귀 화분)
  function plant(x, y, s) {
    s = s || 1;
    return '<g transform="translate(' + x + ',' + y + ') scale(' + s + ')">' +
      rr(-20, 0, 40, 34, 6, "#e07a5f", 2.5) + rect(-20, 0, 40, 8, "#c75f46") +
      '<path d="M0 0 C -26 -10 -30 -44 -8 -52 C -4 -34 -2 -16 0 0 Z" fill="#6fcf8e" stroke="' + OUT + '" stroke-width="2.5"/>' +
      '<path d="M0 0 C 26 -12 30 -46 8 -54 C 4 -36 2 -16 0 0 Z" fill="#53bd78" stroke="' + OUT + '" stroke-width="2.5"/>' +
      '<path d="M0 2 C 2 -24 0 -46 0 -58" fill="none" stroke="#3f9e60" stroke-width="2.5"/>' +
      '</g>';
  }
  // 벽시계
  function clock(x, y, r) {
    return circ(x, y, r, "#ffffff", 2.5) + circ(x, y, r - 5, "#f3f6fb", 0) +
      ln(x, y, x, y - (r - 8), OUT, 2.8) + ln(x, y, x + (r - 11), y + 3, OUT, 2.8) + circ(x, y, 2.6, OUT, 0);
  }
  // 액자 (하트/별 그려진 현대 포스터)
  function frame(x, y, w, h, bg, icon) {
    return rr(x, y, w, h, 4, "#ffffff", 2.5) + rr(x + 4, y + 4, w - 8, h - 8, 2, bg, 0) + icon;
  }

  var bg = {};

  // ====================== 식사: 현대식 다이닝룸 ======================
  bg["식사"] = function () {
    var s = "", i;
    s += rect(0, 0, 640, 348, "#ffe3cf");
    s += rect(0, 292, 640, 56, "#ffcea4");
    s += ln(0, 292, 640, 292, "#e7a877", 3);
    s += rect(0, 345, 640, 56, "#d7a269");
    s += rect(0, 345, 640, 8, "#c6915a");
    for (i = 0; i < 10; i++) s += ln(i * 76 - 20, 354, i * 76 + 14, 400, "#c6915a", 2);
    // 왼쪽 창문 + 햇살
    s += rr(16, 66, 18, 176, 4, "#ff9db0", 0);
    s += rr(118, 66, 18, 176, 4, "#ff9db0", 0);
    s += rr(30, 72, 90, 150, 10, "#bfe8ff", 2.5);
    s += rect(70, 76, 8, 142, "#e0f4ff");
    s += rect(34, 142, 82, 8, "#e0f4ff");
    s += circ(50, 100, 11, "#fff6c0", 0);
    s += rr(26, 60, 98, 12, 4, "#f5b06a", 2.5);
    // 펜던트 조명 2개 (가장자리)
    s += ln(96, 0, 96, 40, OUT, 2.5) + '<path d="M80 40 Q96 70 112 40 Z" fill="#ffd24d" stroke="' + OUT + '" stroke-width="2.5"/>' + circ(96, 50, 4, "#fff2a8", 0);
    s += ln(548, 0, 548, 40, OUT, 2.5) + '<path d="M532 40 Q548 70 564 40 Z" fill="#8fd8c0" stroke="' + OUT + '" stroke-width="2.5"/>' + circ(548, 50, 4, "#e9fff6", 0);
    // 벽시계 + 액자
    s += clock(588, 58, 22);
    s += frame(458, 20, 72, 50, "#ffe29a", heart(494, 34, 1.6, "#ff7a96"));
    s += frame(170, 24, 60, 46, "#cde8f8", '<text x="200" y="56" font-size="26" text-anchor="middle" fill="#f6a623" stroke="' + OUT + '" stroke-width="0.6">★</text>');
    // 뒤쪽 수납장 + 화병
    s += rr(246, 248, 190, 60, 8, "#f1b36b", 2.5);
    s += ln(341, 250, 341, 306, "#c98f58", 2.5);
    s += circ(300, 272, 4, OUT, 0) + circ(382, 272, 4, OUT, 0);
    s += rr(270, 214, 26, 36, 8, "#7ec8e6", 2.5) + '<path d="M300 220 q10 -22 24 -10 q-2 16 -18 18 Z" fill="#ff7a96" stroke="' + OUT + '" stroke-width="2"/>';
    // 오른쪽 벽 화분
    s += plant(560, 236, 0.9);
    return s;
  };

  // ====================== 직장: 현대식 오피스 ======================
  bg["직장"] = function () {
    var s = "", i;
    s += rect(0, 0, 640, 345, "#dfe7f2");
    s += rect(0, 122, 640, 7, "#c7d3e6");
    s += rect(0, 345, 640, 56, "#9aa7bd");
    s += rect(0, 345, 640, 8, "#8694ac");
    // 왼쪽 큰 창 + 도시 스카이라인
    s += rr(14, 56, 150, 186, 8, "#bfe3ff", 2.5);
    var bh = [84, 60, 100, 72, 50];
    for (i = 0; i < 5; i++) s += rect(24 + i * 28, 238 - bh[i], 24, bh[i], i % 2 ? "#8fb8df" : "#a6cbe9");
    s += rect(84, 56, 8, 186, "#dff0ff");
    s += rect(16, 148, 148, 8, "#dff0ff");
    // 화이트보드 (오른쪽)
    s += rr(474, 64, 150, 104, 6, "#ffffff", 2.5);
    s += ln(492, 92, 606, 92, "#4aa3ff", 3) + ln(492, 110, 572, 110, "#ff6b8a", 3);
    s += rect(498, 124, 14, 26, "#6fcf8e") + rect(520, 110, 14, 40, "#f6a623") + rect(542, 132, 14, 18, "#4aa3ff") + rect(564, 116, 14, 34, "#ff6b8a");
    // 벽시계 + 포스트잇
    s += clock(300, 58, 20);
    s += rect(360, 36, 34, 34, "#ffe066", ' transform="rotate(6 377 53)"') + rect(402, 40, 34, 34, "#9be39b", ' transform="rotate(-5 419 57)"');
    // 뒤쪽 책장
    s += rr(206, 250, 150, 60, 6, "#c88f5e", 2.5);
    var bc = ["#e07a5f", "#4aa3ff", "#6fcf8e", "#f6a623", "#9b7ede", "#ff6b8a"];
    for (i = 0; i < 6; i++) s += rect(214 + i * 23, 256, 18, 44, bc[i]);
    // 몬스테라 화분 (좌하단)
    s += plant(78, 236, 1);
    // 정수기 (우하단)
    s += rr(566, 250, 50, 60, 6, "#eef3fb", 2.5) + rr(576, 214, 30, 40, 8, "#9fd8ff", 2.5) + rect(584, 270, 14, 10, "#4aa3ff");
    return s;
  };

  // ====================== 가족: 현대식 거실 ======================
  bg["가족"] = function () {
    var s = "", i;
    s += rect(0, 0, 640, 345, "#fdeede");
    s += rect(0, 345, 640, 56, "#e3bb86");
    s += rect(0, 345, 640, 8, "#d1a86f");
    for (i = 0; i < 10; i++) s += ln(i * 76, 354, i * 76, 400, "#d1a86f", 2);
    // 러그
    s += '<ellipse cx="320" cy="372" rx="210" ry="22" fill="#ffd9a0" stroke="' + OUT + '" stroke-width="2.5"/>';
    // 왼쪽 창 + 커튼
    s += rr(24, 70, 18, 180, 4, "#8fd8c0", 0) + rr(118, 70, 18, 180, 4, "#8fd8c0", 0);
    s += rr(38, 76, 82, 150, 10, "#cdeefb", 2.5) + rect(75, 80, 7, 142, "#e6f7ff") + rect(42, 146, 74, 7, "#e6f7ff");
    s += rr(34, 64, 90, 12, 4, "#f0a5a5", 2.5);
    // 벽 액자 3개 (가족사진 느낌)
    s += frame(172, 28, 56, 46, "#ffe29a", heart(200, 44, 1.3, "#ff7a96"));
    s += frame(232, 36, 44, 38, "#cde8f8", '<text x="254" y="64" font-size="20" text-anchor="middle">🙂</text>');
    s += frame(454, 26, 58, 48, "#d9f0d0", '<text x="483" y="60" font-size="24" text-anchor="middle" fill="#f6a623" stroke="' + OUT + '" stroke-width="0.5">★</text>');
    // 벽시계
    s += clock(588, 56, 20);
    // 소파 (뒤)
    s += rr(206, 246, 230, 64, 16, "#7cc6e0", 2.5);
    s += rr(214, 224, 214, 40, 14, "#9ad7ec", 2.5);
    s += rr(200, 238, 26, 70, 10, "#6bb8d4", 2.5) + rr(416, 238, 26, 70, 10, "#6bb8d4", 2.5);
    s += rr(262, 232, 50, 30, 10, "#ffd24d", 2.5) + rr(330, 232, 50, 30, 10, "#ff9db0", 2.5);
    // TV 장 (중앙 뒤 낮게)
    s += rr(470, 272, 120, 40, 6, "#c9955f", 2.5) + rr(482, 236, 96, 42, 5, "#2b2b2b", 2.5) + rr(488, 242, 84, 30, 2, "#4aa3ff", 0);
    // 플로어 스탠드 램프 (우측)
    s += ln(612, 180, 612, 310, "#b7936a", 4) + '<path d="M592 182 L632 182 L624 150 L600 150 Z" fill="#ffe29a" stroke="' + OUT + '" stroke-width="2.5"/>';
    // 화분
    s += plant(96, 244, 0.95);
    return s;
  };

  // ====================== 길거리: 현대 도심 거리 ======================
  bg["길거리"] = function () {
    var s = "", i;
    s += rect(0, 0, 640, 300, "#bfe6ff");
    s += circ(90, 60, 30, "#fff2a8", 0);
    s += '<ellipse cx="500" cy="54" rx="40" ry="18" fill="#ffffff" opacity="0.9"/><ellipse cx="540" cy="48" rx="28" ry="15" fill="#ffffff" opacity="0.9"/>';
    // 빌딩 스카이라인 (뒤)
    var by = [150, 110, 180, 130, 160, 100, 170], bx = [0, 92, 188, 280, 372, 468, 560], bw = [92, 96, 92, 92, 96, 92, 80];
    var bcol = ["#f3b7c2", "#a9d4f0", "#ffd98c", "#b7e4c7", "#f3b7c2", "#a9d4f0", "#ffd98c"];
    for (i = 0; i < 7; i++) {
      s += rect(bx[i], 300 - by[i], bw[i], by[i], bcol[i], ' stroke="' + OUT + '" stroke-width="2.5"');
      for (var w = 0; w < 3; w++) for (var h = 0; h < Math.floor(by[i] / 34); h++)
        s += rect(bx[i] + 14 + w * 24, 300 - by[i] + 16 + h * 30, 12, 16, "#ffffff", ' opacity="0.85"');
    }
    // 보도 + 도로
    s += rect(0, 300, 640, 45, "#cfd6de");
    s += rect(0, 345, 640, 56, "#6b7280");
    for (i = 0; i < 7; i++) s += rect(i * 100 + 20, 368, 46, 8, "#ffe066", 0);
    s += ln(0, 345, 640, 345, "#aeb6c0", 3);
    // 편의점 (왼쪽, 24시)
    s += rr(14, 206, 150, 96, 6, "#ffffff", 2.5) + rect(14, 206, 150, 22, "#4aa3ff");
    s += '<text x="89" y="223" font-size="15" text-anchor="middle" font-weight="900" fill="#fff" font-family="system-ui">24 MART</text>';
    s += rr(26, 236, 54, 60, 4, "#bfe8ff", 2) + rr(96, 236, 54, 60, 4, "#bfe8ff", 2);
    // 신호등 (오른쪽)
    s += ln(566, 170, 566, 345, "#555b63", 6) + rr(552, 150, 28, 64, 8, "#3a3f46", 2.5);
    s += circ(566, 166, 7, "#ff5a5a", 0) + circ(566, 184, 7, "#ffd24d", 0) + circ(566, 200, 7, "#6fe08a", 0);
    // 가로수
    s += ln(470, 250, 470, 345, "#9a6b3f", 7) + circ(470, 232, 34, "#6fcf8e", 2.5) + circ(448, 248, 22, "#53bd78", 2.5) + circ(492, 248, 22, "#53bd78", 2.5);
    // 가로등
    s += ln(300, 196, 300, 345, "#8b9199", 5) + '<path d="M292 196 q8 -16 16 0 Z" fill="#ffe066" stroke="' + OUT + '" stroke-width="2.5"/>';
    return s;
  };

  // ====================== 온라인: 메신저/디지털 공간 ======================
  bg["온라인"] = function () {
    var s = "", i;
    s += '<defs><linearGradient id="onBg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfd6ff"/><stop offset="1" stop-color="#eadcff"/></linearGradient></defs>';
    s += rect(0, 0, 640, 401, "url(#onBg)");
    s += rect(0, 345, 640, 56, "#c3b4ef");
    s += ln(0, 345, 640, 345, "#a894e0", 3);
    // 바닥 점선 그리드
    for (i = 0; i < 8; i++) s += circ(i * 84 + 30, 372, 3, "#ffffff", 0);
    // 떠다니는 채팅 말풍선들 (가장자리)
    s += rr(20, 70, 90, 46, 14, "#ffffff", 2.5) + '<path d="M36 112 l-6 16 l20 -10 Z" fill="#fff" stroke="' + OUT + '" stroke-width="2.5"/>';
    s += ln(36, 86, 92, 86, "#c3c9e0", 4) + ln(36, 98, 76, 98, "#c3c9e0", 4);
    s += rr(528, 92, 96, 48, 14, "#4aa3ff", 2.5) + '<path d="M604 136 l8 16 l-22 -10 Z" fill="#4aa3ff" stroke="' + OUT + '" stroke-width="2.5"/>';
    s += ln(544, 110, 608, 110, "#d6ecff", 4) + ln(544, 122, 588, 122, "#d6ecff", 4);
    // 이모지/아이콘 플로팅
    s += '<text x="60" y="210" font-size="30">💬</text><text x="556" y="230" font-size="30">👍</text>';
    s += heart(42, 260, 2.4, "#ff7a96") + heart(602, 300, 2.0, "#ff7a96");
    // 와이파이 아이콘 (상단 중앙 비켜서 좌측)
    s += '<g transform="translate(118,52)" fill="none" stroke="#7c5ce0" stroke-width="4" stroke-linecap="round"><path d="M-16 0 Q0 -20 16 0"/><path d="M-9 8 Q0 -4 9 8"/></g>' + circ(118, 66, 3.5, "#7c5ce0", 0);
    // @ 기호 + 별 스파클
    s += '<text x="500" y="70" font-size="34" font-weight="900" fill="#7c5ce0">@</text>';
    s += '<text x="210" y="56" font-size="20" fill="#ffd24d" stroke="' + OUT + '" stroke-width="0.5">✦</text>';
    s += '<text x="420" y="300" font-size="22" fill="#ffd24d" stroke="' + OUT + '" stroke-width="0.5">✦</text>';
    // 뒤쪽 큰 스마트폰 (중앙 뒤 낮게)
    s += rr(262, 232, 116, 86, 14, "#2b2b2b", 0) + rr(270, 240, 100, 70, 8, "#eef4ff", 0);
    s += rr(282, 252, 70, 14, 7, "#bcd6ff", 0) + rr(282, 274, 54, 14, 7, "#ffd0dd", 0);
    return s;
  };

  // ====================== 전경 (캐릭터 앞) ======================
  var bgFront = {};

  // 식사: 식탁 상판이 캐릭터 허리 아래를 가림 (y 300~400)
  bgFront["식사"] = function () {
    var s = "";
    // 식탁보 + 상판
    s += rr(40, 306, 560, 20, 8, "#ff9db0", 2.5);
    s += rr(52, 322, 536, 80, 6, "#ffd6e0", 2.5);
    s += ln(52, 352, 588, 352, "#f0b6c4", 2.5);
    // 접시 3개
    var px = [150, 320, 490], i;
    for (i = 0; i < 3; i++) {
      s += '<ellipse cx="' + px[i] + '" cy="338" rx="46" ry="16" fill="#ffffff" stroke="' + OUT + '" stroke-width="2.5"/>';
      s += '<ellipse cx="' + px[i] + '" cy="336" rx="30" ry="9" fill="#ffe9ef" stroke="#e8b6c2" stroke-width="1.6"/>';
    }
    // 밥공기 + 국그릇 + 컵 + 젓가락
    s += rr(96, 326, 34, 18, 8, "#ffffff", 2.5) + rr(100, 322, 26, 8, 4, "#fff6e0", 0);
    s += rr(214, 324, 40, 20, 10, "#8fd8c0", 2.5);
    s += rr(400, 322, 22, 24, 5, "#9fd8ff", 2.5) + rect(404, 326, 14, 5, "#cdeefb");
    s += ln(540, 322, 548, 346, "#c98f58", 3) + ln(552, 322, 560, 346, "#c98f58", 3);
    return s;
  };

  // 직장: 책상 상판 (서류/노트북/머그)
  bgFront["직장"] = function () {
    var s = "";
    s += rr(40, 310, 560, 18, 6, "#c88f5e", 2.5);
    s += rr(52, 326, 536, 76, 4, "#e3b27e", 2.5);
    s += ln(52, 352, 588, 352, "#cc9a66", 2.5);
    // 노트북
    s += rr(150, 320, 90, 14, 3, "#8694ac", 2.5) + rr(162, 286, 66, 36, 3, "#2b2b2b", 2.5) + rr(167, 290, 56, 28, 2, "#4aa3ff", 0);
    // 서류 더미
    s += rr(300, 330, 70, 14, 2, "#ffffff", 2.5) + rr(306, 324, 70, 14, 2, "#ffffff", 2.5) + ln(314, 331, 368, 331, "#c3c9e0", 2);
    // 머그컵 + 펜
    s += rr(430, 322, 26, 24, 4, "#ff6b8a", 2.5) + '<path d="M456 328 q12 2 0 12" fill="none" stroke="' + OUT + '" stroke-width="2.5"/>';
    s += ln(500, 346, 520, 322, "#f6a623", 4);
    return s;
  };

  // 나머지는 전경 없음
  bgFront["가족"] = function () { return ""; };
  bgFront["길거리"] = function () { return ""; };
  bgFront["온라인"] = function () { return ""; };

  AP.bg = bg;
  AP.bgFront = bgFront;
})(typeof globalThis !== "undefined" ? globalThis : this);
