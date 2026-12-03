/* ===== 결과 공유 (Web Share API / 클립보드) ===== */
(function (global) {
  "use strict";

  function buildText(r) {
    var L = [];
    L.push("🎓 꼰대철학 · 공자님 마음 읽기 챌린지");
    L.push("");
    L.push("👤 " + r.name);
    L.push("🗓 " + r.dateStr);
    L.push("⭐ 점수 " + r.score + "/" + r.maxScore + " (유교지수 " + r.indexPct + "%)");
    L.push("🏅 등급: " + r.grade);
    L.push("");
    L.push("── 덕목별 ──");
    r.virtues.forEach(function (v) {
      if (v.asked) {
        L.push(v.han + " " + v.correct + "/" + v.total);
      } else {
        L.push(v.han + " 출제 안 됨");
      }
    });
    L.push("");
    L.push("── 문제별 ──");
    r.answers.forEach(function (a, i) {
      var mark = a.correct ? "✅" : "❌";
      var line = (i + 1) + ". " + mark + " " + a.title + " · 내 선택 " + a.myChoice;
      if (!a.correct) line += " (모범답 " + a.answer + ")";
      L.push(line);
      L.push("   이유: " + (a.reason ? a.reason : "(안 씀)"));
    });
    L.push("");
    L.push("용돈 추가 부탁해요 아빠 🙏");
    L.push(r.link);
    return L.join("\n");
  }

  function send(text, toast) {
    // Web Share API 우선
    if (global.navigator && typeof global.navigator.share === "function") {
      global.navigator.share({ title: "꼰대철학 결과", text: text }).catch(function () {
        /* 사용자가 취소 — 조용히 무시 */
      });
      return;
    }
    // 폴백: 클립보드 복사
    copyToClipboard(text).then(function (ok) {
      toast(ok ? "복사됐어요! 카톡에 붙여넣기 하세요 📋" : "복사에 실패했어요 😢 길게 눌러 복사해 주세요");
    });
  }

  function copyToClipboard(text) {
    if (global.navigator && global.navigator.clipboard && global.navigator.clipboard.writeText) {
      return global.navigator.clipboard.writeText(text).then(function () { return true; }, function () {
        return legacyCopy(text);
      });
    }
    return Promise.resolve(legacyCopy(text));
  }

  function legacyCopy(text) {
    try {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.top = "-9999px";
      document.body.appendChild(ta);
      ta.select();
      var ok = document.execCommand("copy");
      document.body.removeChild(ta);
      return ok;
    } catch (e) {
      return false;
    }
  }

  global.Share = { buildText: buildText, send: send };
})(typeof window !== "undefined" ? window : this);
