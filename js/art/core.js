/* 꼰대철학 — 일러스트 조립기 (core)
 * window.Art = { renderScene(scenario), renderConfucius(mood) }
 * 로드 순서: bg.js, chars.js, faces.js, 그 다음 core.js
 * bg/chars/faces 가 아직 없어도 대체 그림으로 동작한다.
 */
(function (root) {
  var AP = root.ArtParts || (root.ArtParts = {});
  var OUT = "#2b2b2b";
  var FONT = '&quot;Pretendard&quot;,&quot;Apple SD Gothic Neo&quot;,&quot;Noto Sans KR&quot;,system-ui,sans-serif';
  var SETTINGS = { "식사": 1, "직장": 1, "가족": 1, "길거리": 1, "온라인": 1 };
  var FOOT_Y = 345;
  var BASE_SCALE = 1.05;

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  /* ---------- 어댑터 (조각이 없으면 폴백) ---------- */
  function getBg(setting) {
    return (AP.bg && AP.bg[setting]) ? AP.bg[setting]() : fallbackBg();
  }
  function getBgFront(setting) {
    return (AP.bgFront && AP.bgFront[setting]) ? AP.bgFront[setting]() : "";
  }
  function getFace(name) {
    var f = AP.faces && (AP.faces[name] || AP.faces.happy);
    return f ? f() : "";
  }
  function getChar(who, faceSvg) {
    var c = AP.chars && (AP.chars[who] || AP.chars.stranger);
    return c ? c(faceSvg) : fallbackChar(faceSvg);
  }
  function scaleOf(who) {
    return (AP.charScale && AP.charScale[who]) || 1;
  }

  function fallbackBg() {
    return '<rect x="0" y="0" width="640" height="400" fill="#f3efff"/>' +
      '<rect x="0" y="330" width="640" height="70" fill="#e4dcff"/>' +
      '<line x1="0" y1="330" x2="640" y2="330" stroke="' + OUT + '" stroke-width="2" opacity="0.3"/>';
  }
  function fallbackChar(faceSvg) {
    return '<ellipse cx="0" cy="-4" rx="34" ry="8" fill="#000" opacity="0.08"/>' +
      '<path d="M -26 -20 Q -30 -74 0 -78 Q 30 -74 26 -20 Z" fill="#cfe0ff" stroke="' + OUT + '" stroke-width="3"/>' +
      '<path d="M -14 -20 L -16 -2 M 14 -20 L 16 -2" stroke="' + OUT + '" stroke-width="12" stroke-linecap="round"/>' +
      '<circle cx="0" cy="-118" r="42" fill="#ffe0c2" stroke="' + OUT + '" stroke-width="3"/>' +
      '<g transform="translate(0,-118)">' + faceSvg + '</g>';
  }

  /* ---------- 배치 ---------- */
  function positionsFor(n) {
    if (n <= 1) return [320];
    if (n === 2) return [210, 430];
    if (n === 3) return [160, 320, 480];
    var arr = [], a = 140, b = 500, i;
    for (i = 0; i < n; i++) arr.push(Math.round(a + (b - a) * i / (n - 1)));
    return arr;
  }

  /* ---------- 말풍선 ---------- */
  function wrapText(t) {
    t = String(t || "");
    if (t.length <= 10) return [t];
    var mid = Math.ceil(t.length / 2);
    var sp = t.lastIndexOf(" ", mid);
    if (sp <= 0) sp = t.indexOf(" ", mid);
    var cut = sp > 0 ? sp : mid;
    var a = t.slice(0, cut).replace(/\s+$/, ""), b = t.slice(cut).replace(/^\s+/, "");
    if (!a) { a = t.slice(0, mid); b = t.slice(mid); }
    return [a, b];
  }

  function bubble(cx, bottomY, text) {
    var lines = wrapText(text), i;
    var maxLen = 0;
    for (i = 0; i < lines.length; i++) maxLen = Math.max(maxLen, lines[i].length);
    var fs = maxLen <= 4 ? 22 : 20;
    var charW = fs * 0.98;
    var w = Math.min(200, Math.max(72, maxLen * charW + 26));
    var lh = fs + 7;
    var h = lines.length * lh + 18;
    var x = cx - w / 2, y = bottomY - h;
    if (x < 6) x = 6;
    if (x + w > 634) x = 634 - w;
    if (y < 4) y = 4;
    var midX = x + w / 2;
    var tailX = Math.max(x + 20, Math.min(cx, x + w - 20));
    var startY = y + h / 2 - (lines.length - 1) * lh / 2 + fs * 0.34;
    var s = '<g class="bubble">';
    s += '<path d="M ' + (tailX - 11) + ' ' + (y + h - 2) + ' L ' + cx + ' ' + (bottomY + 16) +
      ' L ' + (tailX + 11) + ' ' + (y + h - 2) + ' Z" fill="#fff" stroke="' + OUT +
      '" stroke-width="2.6" stroke-linejoin="round"/>';
    s += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h +
      '" rx="16" ry="16" fill="#fff" stroke="' + OUT + '" stroke-width="2.6"/>';
    s += '<rect x="' + (tailX - 9) + '" y="' + (y + h - 5) + '" width="18" height="6" fill="#fff"/>';
    for (i = 0; i < lines.length; i++) {
      s += '<text x="' + midX + '" y="' + (startY + i * lh) + '" text-anchor="middle" font-family="' +
        FONT + '" font-size="' + fs + '" font-weight="800" fill="#242424">' + esc(lines[i]) + '</text>';
    }
    return s + '</g>';
  }

  /* ---------- 캡션 스티커 (노란 테이프 라벨) ---------- */
  function captionSticker(text) {
    if (!text) return "";
    var t = esc(text);
    var w = Math.min(320, Math.max(90, String(text).length * 13 + 30));
    return '<g class="caption-sticker" transform="rotate(-5 26 30)">' +
      '<rect x="12" y="20" width="12" height="22" rx="2" fill="#ffcf3f" stroke="' + OUT + '" stroke-width="1.6" opacity="0.95"/>' +
      '<rect x="' + (16 + w - 10) + '" y="20" width="12" height="22" rx="2" fill="#ffcf3f" stroke="' + OUT + '" stroke-width="1.6" opacity="0.95"/>' +
      '<rect x="16" y="14" width="' + w + '" height="34" rx="4" fill="#ffe27a" stroke="' + OUT + '" stroke-width="2.4"/>' +
      '<text x="' + (16 + w / 2) + '" y="37" text-anchor="middle" font-family="' + FONT +
      '" font-size="17" font-weight="800" fill="#4a3b00">' + t + '</text>' +
      '</g>';
  }

  /* ---------- 소품 (이모지) ---------- */
  function propsLayer(props) {
    if (!props || !props.length) return "";
    var s = '<g class="props" aria-hidden="true">', n = props.length, i;
    var slots = [[588, 372, -8], [52, 372, 8], [600, 300, 6]];
    for (i = 0; i < n && i < slots.length; i++) {
      var sl = slots[i];
      s += '<text x="' + sl[0] + '" y="' + sl[1] + '" transform="rotate(' + sl[2] + ' ' + sl[0] + ' ' + sl[1] + ')" text-anchor="middle" font-size="42" font-family="\'Apple Color Emoji\',\'Segoe UI Emoji\',\'Noto Color Emoji\',sans-serif">' + esc(props[i]) + '</text>';
    }
    return s + '</g>';
  }

  /* ---------- 장면 ---------- */
  function renderScene(scenario) {
    scenario = scenario || {};
    var art = scenario.art || {};
    var setting = SETTINGS[scenario.setting] ? scenario.setting : "가족";
    var caption = art.caption || "";
    var chars = art.chars || [];
    var props = art.props || [];
    var xs = positionsFor(chars.length);
    var i, bubbles = "";
    var s = '<svg viewBox="0 0 640 400" class="scene-svg" role="img" aria-label="' +
      esc(caption) + '" xmlns="http://www.w3.org/2000/svg">';
    s += getBg(setting);
    for (i = 0; i < chars.length; i++) {
      var c = chars[i] || {};
      var faceSvg = getFace(c.face);
      var body = getChar(c.who, faceSvg);
      var sc = BASE_SCALE * scaleOf(c.who);
      var x = xs[i] || 320;
      var delay = (i * 0.7).toFixed(2);
      s += '<g transform="translate(' + x + ',' + FOOT_Y + ') scale(' + sc.toFixed(3) + ')">' +
        '<g class="char" style="animation-delay:' + delay + 's">' + body + '</g></g>';
      if (c.say) {
        var headCenterY = FOOT_Y - 118 * sc;
        var bottomY = headCenterY - 50 * sc - (i % 2) * (chars.length >= 3 ? 56 : 18);
        bubbles += bubble(x, bottomY, c.say);
      }
    }
    s += getBgFront(setting);
    s += propsLayer(props);
    s += bubbles;
    s += captionSticker(caption);
    return s + '</svg>';
  }

  function renderConfucius(mood) {
    mood = /^(hello|thumbsup|hmm|wow)$/.test(mood) ? mood : "hello";
    var s = '<svg viewBox="0 0 240 240" role="img" aria-label="공자님 ' + esc(mood) + '" xmlns="http://www.w3.org/2000/svg">';
    s += '<g stroke="' + OUT + '" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">';
    s += '<ellipse cx="120" cy="225" rx="62" ry="8" fill="#ddd6ed" stroke="none"/>';
    s += '<path d="M75 166 Q57 171 58 208 L64 220 H176 L182 208 Q183 171 165 166 Z" fill="#b5dff5"/>';
    s += '<path d="M85 168 Q120 190 155 168 M103 182 L100 204 M137 182 L140 204" fill="none"/>';
    s += '<path d="M92 207 Q120 215 148 207 L145 220 H95 Z" fill="#92cbe9"/>';
    if (mood === "hello") {
      s += '<path d="M72 178 Q53 173 44 151" fill="none" stroke="#b5dff5" stroke-width="18"/><path d="M72 178 Q53 173 44 151" fill="none" stroke="' + OUT + '" stroke-width="3"/>';
      s += '<path d="M44 151 Q31 147 32 135 L35 124 Q37 121 40 126 L41 133 L43 119 Q46 115 48 120 L48 133 L51 122 Q54 119 56 124 L54 140 Q52 149 44 151 Z" fill="#ffdbbc"/>';
      s += '<path d="M20 120 l-7 -6 M22 136 l-9 2" fill="none" stroke="#ffb735"/>';
    } else if (mood === "thumbsup") {
      s += '<path d="M165 178 Q181 171 189 152" fill="none" stroke="#9bcdea" stroke-width="18"/>';
      s += '<path d="M185 155 Q178 149 180 140 L184 136 L186 124 Q189 118 193 123 L193 136 Q205 130 208 137 L207 148 Q204 155 195 157 Z" fill="#ffdbbc"/>';
      s += '<path d="M210 107 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3 Z" fill="#ffd451"/>';
    } else if (mood === "hmm") {
      s += '<path d="M166 181 Q179 171 159 152" fill="none" stroke="#92cbe9" stroke-width="17"/>';
      s += '<circle cx="157" cy="152" r="10" fill="#ffdbbc"/><path d="M173 59 q-8 14 0 20 q8 -6 0 -20 Z" fill="#8edcff"/>';
    } else {
      s += '<path d="M75 178 Q55 170 50 155 M165 178 Q185 170 190 155" fill="none" stroke="#92cbe9" stroke-width="17"/>';
      s += '<circle cx="50" cy="155" r="9" fill="#ffdbbc"/><circle cx="190" cy="155" r="9" fill="#ffdbbc"/>';
      s += '<path d="M197 70 l4 10 10 4 -10 4 -4 10 -4 -10 -10 -4 10 -4 Z" fill="#ffd451"/>';
    }
    s += '<g' + (mood === "hmm" ? ' transform="rotate(-8 120 116)"' : '') + '>';
    s += '<circle cx="120" cy="41" r="15" fill="#dddfe8"/><path d="M104 41 L139 31" fill="none" stroke="#ed9f58" stroke-width="5"/>';
    s += '<circle cx="120" cy="101" r="55" fill="#ffdbbc"/>';
    s += '<path d="M70 108 Q65 154 89 170 Q104 183 120 203 Q136 183 151 170 Q175 154 170 108 Q158 134 145 137 Q120 151 95 137 Q82 134 70 108 Z" fill="#fff"/>';
    s += '<path d="M101 139 Q120 149 139 139 M120 159 L120 184" fill="none" stroke="#d5d8e3" stroke-width="2"/>';
    s += '<path d="M80 65 Q120 42 160 65" fill="none" stroke="#555b70" stroke-width="5"/>';
    s += '<rect x="80" y="55" width="35" height="21" rx="8" fill="#4d5270"/><rect x="125" y="55" width="35" height="21" rx="8" fill="#4d5270"/><path d="M115 63 H125" fill="none"/>';
    s += '<path d="M86 61 l10 -3 M131 61 l10 -3" fill="none" stroke="#b3ddf4" stroke-width="2"/>';
    if (mood === "wow") {
      s += '<circle cx="101" cy="102" r="8" fill="#fff"/><circle cx="139" cy="102" r="8" fill="#fff"/><circle cx="101" cy="103" r="3" fill="' + OUT + '"/><circle cx="139" cy="103" r="3" fill="' + OUT + '"/><ellipse cx="120" cy="126" rx="7" ry="9" fill="#d46b7a"/>';
    } else {
      s += '<path d="M92 101 Q101 110 110 101 M130 101 Q139 110 148 101" fill="none"/><path d="M109 124 Q120 ' + (mood === "hmm" ? '119' : '135') + ' 131 124" fill="none"/>';
    }
    s += '<ellipse cx="85" cy="118" rx="8" ry="5" fill="#ffabb4" stroke="none"/><ellipse cx="155" cy="118" rx="8" ry="5" fill="#ffabb4" stroke="none"/>';
    return s + '</g></g></svg>';
  }

  root.Art = { renderScene: renderScene, renderConfucius: renderConfucius };
  if (typeof module !== "undefined" && module.exports) module.exports = root.Art;
})(typeof globalThis !== "undefined" ? globalThis : this);
