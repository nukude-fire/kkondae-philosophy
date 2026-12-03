/* ===== 인의예지신 오각형 레이더 차트 (SVG) ===== */
(function (global) {
  "use strict";

  var SIZE = 260;
  var CX = SIZE / 2;
  var CY = SIZE / 2 + 6;
  var R = 92;

  function pt(angleDeg, radius) {
    var a = (angleDeg - 90) * Math.PI / 180;
    return [CX + radius * Math.cos(a), CY + radius * Math.sin(a)];
  }

  function polyPoints(radii) {
    var n = radii.length;
    var out = [];
    for (var i = 0; i < n; i++) {
      var p = pt((360 / n) * i, radii[i]);
      out.push(p[0].toFixed(1) + "," + p[1].toFixed(1));
    }
    return out.join(" ");
  }

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  // data: [{ label, han, ratio(0..1), asked(bool) }]  (5개, 인의예지신 순)
  function render(data) {
    var n = data.length;
    var svg = [];
    svg.push('<svg viewBox="-34 0 ' + (SIZE + 68) + ' ' + SIZE + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="덕목 레이더 차트">');

    // 배경 그리드 링 (4단계)
    var rings = [0.25, 0.5, 0.75, 1];
    for (var r = 0; r < rings.length; r++) {
      var radii = [];
      for (var k = 0; k < n; k++) radii.push(R * rings[r]);
      svg.push('<polygon points="' + polyPoints(radii) + '" fill="' +
        (r === rings.length - 1 ? "#f6f3ff" : "none") + '" stroke="#e3ddf7" stroke-width="1.2"/>');
    }

    // 축 선
    for (var i = 0; i < n; i++) {
      var ap = pt((360 / n) * i, R);
      svg.push('<line x1="' + CX + '" y1="' + CY + '" x2="' + ap[0].toFixed(1) +
        '" y2="' + ap[1].toFixed(1) + '" stroke="#e3ddf7" stroke-width="1.2"/>');
    }

    // 데이터 폴리곤
    var dataRadii = [];
    for (var d = 0; d < n; d++) {
      var ratio = Math.max(0, Math.min(1, data[d].ratio || 0));
      dataRadii.push(R * ratio);
    }
    svg.push('<polygon points="' + polyPoints(dataRadii) +
      '" fill="rgba(124,108,245,0.28)" stroke="#7c6cf5" stroke-width="2.5" stroke-linejoin="round"/>');

    // 데이터 꼭짓점 + 라벨
    for (var j = 0; j < n; j++) {
      var dp = pt((360 / n) * j, dataRadii[j]);
      var lp = pt((360 / n) * j, R + 22);
      var asked = data[j].asked;
      svg.push('<circle cx="' + dp[0].toFixed(1) + '" cy="' + dp[1].toFixed(1) +
        '" r="4" fill="' + (asked ? "#7c6cf5" : "#c9c2e8") + '"/>');
      var lx = lp[0], ly = lp[1];
      var anchor = Math.abs(lx - CX) < 6 ? "middle" : (lx < CX ? "end" : "start");
      svg.push('<text x="' + lx.toFixed(1) + '" y="' + (ly + 4).toFixed(1) +
        '" text-anchor="' + anchor + '" font-size="15" font-weight="800" fill="' +
        (asked ? "#2b2b2b" : "#b7b0d2") + '">' + esc(data[j].han) + '</text>');
      if (!asked) {
        svg.push('<text x="' + lx.toFixed(1) + '" y="' + (ly + 17).toFixed(1) +
          '" text-anchor="' + anchor + '" font-size="8.5" font-weight="700" fill="#b7b0d2">출제 안 됨</text>');
      }
    }

    svg.push("</svg>");
    return svg.join("");
  }

  global.Radar = { render: render };
})(typeof window !== "undefined" ? window : this);
