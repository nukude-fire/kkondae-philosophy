/* 꼰대철학 — 표정 10종 + 만화 기호
 * ArtParts.faces[name](opts) -> SVG 조각. 머리 중심 (0,0), 반지름 42 기준.
 * 눈 y≈-6, 입 y≈18. 모르는 이름은 core에서 happy로 폴백.
 */
(function (root) {
  var AP = root.ArtParts || (root.ArtParts = {});
  var OUT = "#2b2b2b";
  var LX = -15, RX = 15, EY = -5;

  function dot(x, y, r, fill) {
    return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (fill || OUT) + '"/>';
  }
  function eyeOpen(x) {
    return dot(x, EY, 6.2, OUT) + dot(x + 2.2, EY - 2.4, 2.1, "#fff");
  }
  function eyeArcUp(x) { // 웃는 눈 ∪
    return '<path d="M ' + (x - 8) + ' ' + (EY - 2) + ' Q ' + x + ' ' + (EY + 8) + ' ' + (x + 8) + ' ' + (EY - 2) + '" fill="none" stroke="' + OUT + '" stroke-width="3.2" stroke-linecap="round"/>';
  }
  function eyeLine(x) { // 반쯤 감은 눈 —
    return '<path d="M ' + (x - 8) + ' ' + EY + ' L ' + (x + 8) + ' ' + EY + '" stroke="' + OUT + '" stroke-width="3.2" stroke-linecap="round"/>';
  }
  function eyeWide(x) {
    return '<circle cx="' + x + '" cy="' + EY + '" r="9" fill="#fff" stroke="' + OUT + '" stroke-width="2.6"/>' + dot(x, EY + 1, 4, OUT) + dot(x + 2.5, EY - 2, 1.6, "#fff");
  }
  function heartEye(x) {
    return '<path transform="translate(' + x + ',' + EY + ') scale(1.5)" d="M0 2 C -3.4 -3.6 -10 0.6 0 7.5 C 10 0.6 3.4 -3.6 0 2 Z" fill="#ff5a7a" stroke="' + OUT + '" stroke-width="1.2"/>';
  }
  function brow(x, y1, y2) { // x는 중심, y1 안쪽, y2 바깥쪽
    var inner = x < 0 ? x + 9 : x - 9, outer = x < 0 ? x - 9 : x + 9;
    return '<path d="M ' + outer + ' ' + y2 + ' L ' + inner + ' ' + y1 + '" stroke="' + OUT + '" stroke-width="3" stroke-linecap="round"/>';
  }
  function blush() {
    return '<ellipse cx="-27" cy="10" rx="8.5" ry="5" fill="#ff9aa8" opacity="0.72"/>' +
           '<ellipse cx="27" cy="10" rx="8.5" ry="5" fill="#ff9aa8" opacity="0.72"/>';
  }
  // --- 입모양 ---
  function smile() { return '<path d="M -15 11 Q 0 25 15 11" fill="none" stroke="' + OUT + '" stroke-width="3" stroke-linecap="round"/>'; }
  function grin() { return '<path d="M -16 10 Q 0 30 16 10 Q 0 18 -16 10 Z" fill="#c0506a" stroke="' + OUT + '" stroke-width="2.6"/><path d="M -16 10 Q 0 18 16 10" fill="#fff" stroke="none"/>'; }
  function frown() { return '<path d="M -13 24 Q 0 13 13 24" fill="none" stroke="' + OUT + '" stroke-width="3" stroke-linecap="round"/>'; }
  function flat() { return '<path d="M -11 20 L 11 20" stroke="' + OUT + '" stroke-width="3" stroke-linecap="round"/>'; }
  function oMouth() { return '<ellipse cx="0" cy="21" rx="7" ry="9" fill="#c0506a" stroke="' + OUT + '" stroke-width="2.6"/>'; }
  function wavy() { return '<path d="M -13 20 Q -6.5 14 0 20 Q 6.5 26 13 20" fill="none" stroke="' + OUT + '" stroke-width="3" stroke-linecap="round"/>'; }
  function smirk() { return '<path d="M -10 21 Q 2 24 14 16" fill="none" stroke="' + OUT + '" stroke-width="3" stroke-linecap="round"/>'; }

  // --- 만화 기호 ---
  function sweatDrop(x, y) {
    return '<path d="M ' + x + ' ' + y + ' q -6 11 0 17 q 6 -6 0 -17 Z" fill="#9fe3ff" stroke="' + OUT + '" stroke-width="1.6"/>' +
           '<ellipse cx="' + (x - 1.5) + '" cy="' + (y + 11) + '" rx="1.6" ry="2.4" fill="#fff" opacity="0.8"/>';
  }
  function tear(x) {
    return '<path d="M ' + x + ' ' + (EY + 7) + ' q -4 16 0 24 q 4 -8 0 -24 Z" fill="#7cd2ff" stroke="' + OUT + '" stroke-width="1.4" opacity="0.95"/>';
  }
  function angerMark(x, y) {
    return '<g transform="translate(' + x + ',' + y + ')" fill="none" stroke="#f0463c" stroke-width="2.8" stroke-linecap="round">' +
           '<path d="M -3 -9 L 0 -2 L 3 -9"/><path d="M 9 -3 L 2 0 L 9 3"/><path d="M 3 9 L 0 2 L -3 9"/><path d="M -9 3 L -2 0 L -9 -3"/></g>';
  }
  function qMark(x, y) {
    return '<text x="' + x + '" y="' + y + '" font-size="26" font-weight="900" fill="#f6a623" font-family="system-ui,sans-serif" stroke="' + OUT + '" stroke-width="0.8">?</text>';
  }
  function floatHeart(x, y, s) {
    return '<path transform="translate(' + x + ',' + y + ') scale(' + s + ')" d="M0 2 C -3.4 -3.6 -10 0.6 0 7.5 C 10 0.6 3.4 -3.6 0 2 Z" fill="#ff7a96" stroke="' + OUT + '" stroke-width="1"/>';
  }
  function shockLines() {
    return '<g stroke="#2b2b2b" stroke-width="2" stroke-linecap="round" opacity="0.65">' +
           '<path d="M -38 -34 l -7 -6"/><path d="M 38 -34 l 7 -6"/><path d="M -46 -8 l -8 -1"/><path d="M 46 -8 l 8 -1"/></g>';
  }

  var faces = {
    happy: function () {
      return brow(LX, -20, -22) + brow(RX, -20, -22) + eyeArcUp(LX) + eyeArcUp(RX) + blush() + grin();
    },
    sad: function () {
      return brow(LX, -24, -18) + brow(RX, -24, -18) + eyeOpen(LX) + eyeOpen(RX) + tear(RX + 4) + frown();
    },
    angry: function () {
      return brow(LX, -14, -22) + brow(RX, -14, -22) + eyeOpen(LX) + eyeOpen(RX) +
             '<path d="M -12 23 L 12 23 M -8 18 L 8 18" stroke="' + OUT + '" stroke-width="3" stroke-linecap="round"/>' + angerMark(30, -24);
    },
    shocked: function () {
      return shockLines() + brow(LX, -24, -26) + brow(RX, -24, -26) + eyeWide(LX) + eyeWide(RX) + oMouth();
    },
    awkward: function () {
      return brow(LX, -24, -19) + brow(RX, -18, -23) + eyeOpen(LX) + eyeLine(RX) + blush() + wavy() + sweatDrop(33, -18);
    },
    smug: function () {
      return brow(LX, -22, -24) + brow(RX, -22, -24) + eyeLine(LX) + eyeLine(RX) + smirk() +
             '<text x="26" y="-20" font-size="16" fill="#ffd24d" stroke="' + OUT + '" stroke-width="0.6">✦</text>';
    },
    crying: function () {
      return brow(LX, -24, -18) + brow(RX, -24, -18) + eyeArcUp(LX) + eyeArcUp(RX) +
             tear(LX) + tear(RX) + '<path d="M -14 18 Q 0 32 14 18 Q 0 24 -14 18 Z" fill="#c0506a" stroke="' + OUT + '" stroke-width="2.4"/>';
    },
    thinking: function () {
      return brow(LX, -20, -24) + brow(RX, -24, -20) + eyeOpen(LX - 1) + eyeOpen(RX - 1) + flat() + qMark(32, -16);
    },
    sweat: function () {
      return brow(LX, -22, -19) + brow(RX, -19, -22) + eyeOpen(LX) + eyeOpen(RX) + wavy() + sweatDrop(34, -20) + sweatDrop(-34, -8);
    },
    love: function () {
      return heartEye(LX) + heartEye(RX) + blush() + grin() + floatHeart(-40, -28, 1.3) + floatHeart(42, -34, 1.6);
    }
  };

  AP.faces = faces;
  AP.faceList = ["happy", "sad", "angry", "shocked", "awkward", "smug", "crying", "thinking", "sweat", "love"];
})(typeof globalThis !== "undefined" ? globalThis : this);
