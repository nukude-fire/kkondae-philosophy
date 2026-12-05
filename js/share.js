/* ===== 결과 공유 (Web Share API / 클립보드) ===== */
(function (global) {
  "use strict";

  function buildText(r) {
    var L = [];
    L.push("🎓 꼰대철학 · 내 생각, 공자님 생각");
    L.push("");
    L.push("👤 " + r.name);
    L.push("🗓 " + r.dateStr);
    L.push("💫 공자 싱크로율 " + r.sync + "%");
    L.push("🏅 칭호: " + r.grade);
    L.push("");
    L.push("── 덕목별 싱크로 ──");
    r.virtues.forEach(function (v) {
      if (v.asked) {
        L.push(v.han + " " + v.matched + "/" + v.total);
      } else {
        L.push(v.han + " 출제 안 됨");
      }
    });
    L.push("");
    L.push("── 문제별 ──");
    r.answers.forEach(function (a, i) {
      var mark = a.same ? "✨ 같은 생각" : "🌈 다른 생각";
      L.push((i + 1) + ". " + mark + " · " + a.title);
      if (a.text) L.push("   내 생각: " + a.text);
    });
    L.push("");
    L.push("오늘 생각, 이야기해 봐요 아빠 🙏");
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
