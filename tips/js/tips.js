/* ===== 꼰대의 인생 꿀팁 · 게임 본체 ===== */
(function () {
  "use strict";
  var LS_NAME = "kkondae_name";
  var LS_BEST = "kkondae_tips_best";
  var state = { name: "", ep: null, idx: 0, answers: [], locked: false };

  function el(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function show(id) {
    var all = document.querySelectorAll(".screen");
    for (var i = 0; i < all.length; i++) all[i].classList.remove("active");
    el(id).classList.add("active");
    window.scrollTo(0, 0);
  }

  // ---- 꼰대 코치 캐릭터 (아빠 캐릭터 재사용) ----
  function coachMarkup(face) {
    var AP = window.ArtParts;
    if (AP && AP.chars && AP.chars.dad && AP.faces) {
      var f = (AP.faces[face] || AP.faces.happy)();
      return '<svg viewBox="-80 -200 160 210" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="꼰대 코치">' +
        '<ellipse cx="0" cy="2" rx="52" ry="8" fill="#000" opacity=".08"/>' +
        '<g class="char">' + AP.chars.dad(f) + '</g></svg>';
    }
    return '<div style="font-size:64px;text-align:center">🧓</div>';
  }
  function sceneMarkup(q) {
    if (window.Art && window.Art.renderScene) {
      try { return window.Art.renderScene(q); } catch (e) { /* 폴백 */ }
    }
    var art = q.art || {};
    return '<div class="art-fallback"><div class="fb-emojis">' + esc((art.props || []).join(" ") || "💡") +
      '</div><div class="fb-caption">' + esc(art.caption || "") + "</div></div>";
  }

  // ---- 에피소드 로딩 (data/episodes.js 목록의 파일을 순서대로 불러옴; fetch 안 씀) ----
  function loadEpisodes(done) {
    var files = window.TIPS_EPISODE_FILES || [];
    var left = files.length;
    if (!left) { done(); return; }
    files.forEach(function (f) {
      var s = document.createElement("script");
      s.src = "data/" + f;
      s.onload = s.onerror = function () { if (--left === 0) done(); };
      document.body.appendChild(s);
    });
  }
  function episodes() {
    var order = (window.TIPS_EPISODE_FILES || []).map(function (f) { return f.replace(/\.js$/, ""); });
    var list = (window.TIPS_EPISODES || []).slice();
    list.sort(function (a, b) { return order.indexOf(a.id) - order.indexOf(b.id); });
    return list.filter(function (e) { return e && e.questions && e.questions.length; });
  }
  function getBest() {
    try { return JSON.parse(localStorage.getItem(LS_BEST) || "{}"); } catch (e) { return {}; }
  }
  function setBest(id, score) {
    var b = getBest();
    if (!(id in b) || score > b[id]) b[id] = score;
    try { localStorage.setItem(LS_BEST, JSON.stringify(b)); } catch (e) { /* 무시 */ }
  }

  function renderGrid() {
    var best = getBest();
    var eps = episodes();
    if (!eps.length) { el("ep-grid").innerHTML = '<p class="muted">에피소드를 불러오지 못했어요 😢</p>'; return; }
    el("ep-grid").innerHTML = eps.map(function (e) {
      var b = best[e.id];
      return '<button class="ep-btn" data-ep="' + esc(e.id) + '">' +
        '<span class="ep-emoji">' + esc(e.emoji || "💡") + '</span>' +
        '<span class="ep-title">' + esc(e.title) + '</span>' +
        '<span class="ep-desc">' + esc(e.desc || "") + '</span>' +
        (b != null ? '<span class="ep-best">최고 ' + b + '점' + (b >= 80 ? ' 🏅' : '') + '</span>' : '') +
        '</button>';
    }).join("");
    var btns = el("ep-grid").querySelectorAll(".ep-btn");
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener("click", function () { startEpisode(this.getAttribute("data-ep")); });
    }
  }

  function startEpisode(id) {
    var name = (el("name-input").value || "").trim();
    if (!name) {
      el("name-input").focus();
      el("name-input").style.borderColor = "#ff6b6b";
      setTimeout(function () { el("name-input").style.borderColor = ""; }, 900);
      toast("이름부터 알려줘요 🙂");
      return;
    }
    state.name = name;
    try { localStorage.setItem(LS_NAME, name); } catch (e) { /* 무시 */ }
    var ep = episodes().filter(function (e) { return e.id === id; })[0];
    if (!ep) return;
    state.ep = ep; state.idx = 0; state.answers = [];
    show("screen-quiz");
    renderQuestion();
  }

  function renderQuestion() {
    var q = state.ep.questions[state.idx];
    var total = state.ep.questions.length;
    el("q-ep").textContent = (state.ep.emoji || "") + " " + state.ep.title;
    document.querySelector(".q-counter").innerHTML = "<b>" + (state.idx + 1) + "</b>/" + total;
    el("progress-fill").style.width = ((state.idx + 1) / total * 100) + "%";
    el("quiz-art").innerHTML = sceneMarkup(q);
    el("q-title").textContent = q.title;
    el("q-scene").textContent = q.scene;
    el("q-ask").textContent = "🤔 " + (q.ask || "나라면?");
    el("choice-a-text").textContent = q.a;
    el("choice-b-text").textContent = q.b;
    el("choice-a").classList.remove("selected", "dim");
    el("choice-b").classList.remove("selected", "dim");
    state.locked = false;
  }

  function selectChoice(ch) {
    if (state.locked) return;
    state.locked = true;
    el("choice-a").classList.toggle("selected", ch === "A");
    el("choice-b").classList.toggle("selected", ch === "B");
    el("choice-a").classList.toggle("dim", ch !== "A");
    el("choice-b").classList.toggle("dim", ch !== "B");
    setTimeout(function () {
      var q = state.ep.questions[state.idx];
      var wise = ch === q.answer;
      state.answers.push({ q: q, choice: ch, wise: wise });
      renderFeedback(q, wise);
    }, 350);
  }

  function renderFeedback(q, wise) {
    var v = el("verdict");
    v.className = "verdict " + (wise ? "wise" : "loss");
    v.textContent = wise ? "현명한 선택! 👍 +10점" : "앗, 이렇게 하면 손해 봐요 💸";
    el("feedback-coach").innerHTML = coachMarkup(wise ? "smug" : "sweat");
    el("fb-kkondae").textContent = q.kkondae || "";
    var wiseText = q.answer === "A" ? q.a : q.b;
    el("loss-card").hidden = !q.loss;
    el("fb-loss").textContent = wise
      ? "반대로 고르면: " + (q.loss || "")
      : (q.loss || "") + " 현명한 선택은 ‘" + wiseText + "’예요.";
    el("fb-steps").innerHTML = (q.steps || []).map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("");
    el("caution-card").hidden = !q.caution;
    el("fb-caution").textContent = q.caution || "";
    el("fb-basis").innerHTML = (q.basis || []).map(function (b) {
      return b.url
        ? '<li><a href="' + esc(b.url) + '" target="_blank" rel="noopener">' + esc(b.label) + " ↗</a></li>"
        : "<li>" + esc(b.label) + "</li>";
    }).join("");
    show("screen-feedback");
    if (wise) confetti();
  }

  function next() {
    state.idx++;
    if (state.idx < state.ep.questions.length) { show("screen-quiz"); renderQuestion(); }
    else renderFinal();
  }

  function badgeOf(score, ep) {
    if (score >= 80) return { text: "🏅 " + (ep.badge || "꿀팁 마스터"), soft: false };
    if (score >= 50) return { text: "🍯 꿀팁 수집 중", soft: true };
    return { text: "🌱 경험치 쌓는 중", soft: true };
  }
  function nowStr() {
    var d = new Date();
    function p(n) { return (n < 10 ? "0" : "") + n; }
    return d.getFullYear() + "-" + p(d.getMonth() + 1) + "-" + p(d.getDate()) + " " + p(d.getHours()) + ":" + p(d.getMinutes());
  }

  function renderFinal() {
    var ep = state.ep;
    var wiseCnt = state.answers.filter(function (a) { return a.wise; }).length;
    var score = Math.round(wiseCnt / ep.questions.length * 100);
    var badge = badgeOf(score, ep);
    setBest(ep.id, score);
    el("final-coach").innerHTML = coachMarkup(score >= 80 ? "love" : score >= 50 ? "happy" : "thinking");
    el("final-ep").textContent = (ep.emoji || "") + " " + ep.title;
    el("final-name").textContent = state.name;
    el("final-score").textContent = score;
    el("final-badge").textContent = badge.text;
    el("final-badge").className = "badge" + (badge.soft ? " soft" : "");
    el("summary-list").innerHTML = state.answers.map(function (a, i) {
      var q = a.q;
      return '<li><div class="summary-head"><span class="summary-mark">' + (a.wise ? "👍" : "💸") +
        '</span><span class="summary-title">' + (i + 1) + ". " + esc(q.title) + '</span></div>' +
        '<div class="summary-meta">내 선택: ' + esc(a.choice === "A" ? q.a : q.b) +
        (a.wise ? "" : "<br>꿀팁: " + esc(q.answer === "A" ? q.a : q.b)) + "</div></li>";
    }).join("");
    state.result = { score: score, badge: badge.text };
    show("screen-final");
    if (score >= 80) confetti();
  }

  function shareText() {
    var ep = state.ep, r = state.result;
    var L = [];
    L.push("🧓 꼰대의 인생 꿀팁");
    L.push((ep.emoji || "") + " " + ep.title);
    L.push("👤 " + state.name + " · " + nowStr());
    L.push("⭐ " + r.score + "/100 · " + r.badge);
    L.push("");
    state.answers.forEach(function (a, i) {
      L.push((i + 1) + ". " + (a.wise ? "👍 " : "💸 ") + a.q.title + " — " + (a.choice === "A" ? a.q.a : a.q.b));
    });
    L.push("");
    L.push("너도 해 봐! 겪어 보기 전에 미리 알자 👇");
    L.push(location.href.split("#")[0].split("?")[0]);
    return L.join("\n");
  }
  function share() {
    var text = shareText();
    if (navigator.share) {
      navigator.share({ title: "꼰대의 인생 꿀팁", text: text }).catch(function () {});
      return;
    }
    copy(text);
  }
  function copy(text) {
    function legacy() {
      try {
        var ta = document.createElement("textarea");
        ta.value = text; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.top = "-9999px";
        document.body.appendChild(ta); ta.select();
        var ok = document.execCommand("copy"); document.body.removeChild(ta); return ok;
      } catch (e) { return false; }
    }
    var done = function (ok) { toast(ok ? "복사됐어요! 카톡·SNS에 붙여넣기 하세요 📋" : "복사에 실패했어요 😢"); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(legacy()); });
    } else done(legacy());
  }

  var toastTimer;
  function toast(msg) {
    var t = el("toast");
    t.hidden = false; t.textContent = msg;
    requestAnimationFrame(function () { t.classList.add("show"); });
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove("show"); setTimeout(function () { t.hidden = true; }, 300); }, 2400);
  }
  function confetti() {
    var layer = el("confetti-layer");
    var colors = ["#ff7a2f", "#ffb84d", "#3ec9c0", "#7c6cf5", "#ff8fab"];
    for (var i = 0; i < 44; i++) {
      var c = document.createElement("div");
      c.className = "confetti";
      c.style.left = (Math.random() * 100) + "%";
      c.style.background = colors[i % colors.length];
      var dur = 1.4 + Math.random() * 1.3;
      c.style.animationDuration = dur + "s";
      c.style.width = (7 + Math.random() * 6) + "px";
      layer.appendChild(c);
      (function (n, d) { setTimeout(function () { if (n.parentNode) n.parentNode.removeChild(n); }, (d + 0.6) * 1000); })(c, dur);
    }
  }

  function init() {
    el("start-coach").innerHTML = coachMarkup("smug");
    try { var saved = localStorage.getItem(LS_NAME); if (saved) el("name-input").value = saved; } catch (e) { /* 무시 */ }
    el("choice-a").addEventListener("click", function () { selectChoice("A"); });
    el("choice-b").addEventListener("click", function () { selectChoice("B"); });
    el("btn-next").addEventListener("click", next);
    el("btn-share").addEventListener("click", share);
    el("btn-again").addEventListener("click", function () { startEpisode(state.ep.id); });
    el("btn-home").addEventListener("click", function () { renderGrid(); show("screen-start"); });
    loadEpisodes(renderGrid);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
