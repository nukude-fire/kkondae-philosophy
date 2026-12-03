/* ===== 꼰대철학 · 게임 본체 ===== */
(function () {
  "use strict";

  // ---- 상수 ----
  var RELS = ["부자유친", "군신유의", "부부유별", "장유유서", "붕우유신"];
  var VIRTUES = [
    { key: "인", han: "仁", full: "인(仁)" },
    { key: "의", han: "義", full: "의(義)" },
    { key: "예", han: "禮", full: "예(禮)" },
    { key: "지", han: "智", full: "지(智)" },
    { key: "신", han: "信", full: "신(信)" }
  ];
  var TARGET_Q = 10;
  var PER_Q = 12;          // 정답 10 + 보너스 2
  var RECENT_MAX = 30;
  var WHO_EMOJI = {
    dad: "👨", mom: "👩", boy: "👦", girl: "👧", kid: "🧒",
    grandpa: "👴", grandma: "👵", boss: "🧑‍💼", worker: "🧑‍💻",
    youngman: "🧢", youngwoman: "💁‍♀️", stranger: "🥷"
  };
  var LS_NAME = "kkondae_name";
  var LS_RECENT = "kkondae_recent";

  // ---- 상태 ----
  var state = { name: "", round: [], idx: 0, answers: [], choice: null };

  // ---- DOM ----
  function el(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }
  function shuffle(a) {
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function show(screenId) {
    var all = document.querySelectorAll(".screen");
    for (var i = 0; i < all.length; i++) all[i].classList.remove("active");
    el(screenId).classList.add("active");
    window.scrollTo(0, 0);
  }

  // ---- 일러스트 (window.Art 없으면 이모지 대체) ----
  function sceneMarkup(sc) {
    if (window.Art && typeof window.Art.renderScene === "function") {
      try { return window.Art.renderScene(sc); } catch (e) { /* 폴백 */ }
    }
    var art = sc.art || {};
    var props = (art.props || []).join(" ");
    var chars = (art.chars || []).map(function (c) {
      var emo = WHO_EMOJI[c.who] || "🙂";
      return emo + (c.say ? ' "' + esc(c.say) + '"' : "");
    }).join(" · ");
    return '<div class="art-fallback">' +
      '<div class="fb-emojis">' + (props || "🗨️") + "</div>" +
      (art.caption ? '<div class="fb-caption">' + esc(art.caption) + "</div>" : "") +
      (chars ? '<div class="fb-says">' + chars + "</div>" : "") +
      "</div>";
  }
  function confuciusMarkup(mood) {
    if (window.Art && typeof window.Art.renderConfucius === "function") {
      try { return window.Art.renderConfucius(mood); } catch (e) { /* 폴백 */ }
    }
    var faces = { hello: "👴👋", thumbsup: "👴👍", hmm: "👴🤔", wow: "👴✨" };
    return '<div class="confucius-fallback">' + (faces[mood] || "👴") + "</div>";
  }

  // ---- 덕목 매칭 ----
  function virtueKeyOf(v) {
    if (!v) return null;
    for (var i = 0; i < VIRTUES.length; i++) {
      if (v.indexOf(VIRTUES[i].key) >= 0 || v.indexOf(VIRTUES[i].han) >= 0) return VIRTUES[i].key;
    }
    return null;
  }

  // ---- 라운드 구성 ----
  function getRecent() {
    try { return JSON.parse(localStorage.getItem(LS_RECENT) || "[]"); } catch (e) { return []; }
  }
  function pushRecent(ids) {
    var cur = getRecent();
    var merged = ids.concat(cur);
    var seen = {}, out = [];
    for (var i = 0; i < merged.length && out.length < RECENT_MAX; i++) {
      if (!seen[merged[i]]) { seen[merged[i]] = 1; out.push(merged[i]); }
    }
    try { localStorage.setItem(LS_RECENT, JSON.stringify(out)); } catch (e) { /* 무시 */ }
  }

  function pickRound(all) {
    var recent = {}; getRecent().forEach(function (id) { recent[id] = 1; });
    var byRel = {};
    all.forEach(function (s) { (byRel[s.rel] = byRel[s.rel] || []).push(s); });

    function freshFirst(pool) {
      pool = shuffle(pool.slice());
      pool.sort(function (a, b) { return (recent[a.id] ? 1 : 0) - (recent[b.id] ? 1 : 0); });
      return pool;
    }

    var chosen = [], taken = {};
    // 오륜 각 2문제씩 우선
    RELS.forEach(function (rel) {
      var pool = freshFirst(byRel[rel] || []);
      var cnt = 0;
      for (var i = 0; i < pool.length && cnt < 2; i++) {
        if (!taken[pool[i].id]) { chosen.push(pool[i]); taken[pool[i].id] = 1; cnt++; }
      }
    });
    // 10개까지 채우기
    if (chosen.length < TARGET_Q) {
      var rest = freshFirst(all.filter(function (s) { return !taken[s.id]; }));
      for (var j = 0; j < rest.length && chosen.length < TARGET_Q; j++) {
        chosen.push(rest[j]); taken[rest[j].id] = 1;
      }
    }
    return shuffle(chosen.slice(0, TARGET_Q));
  }

  // ---- 게임 시작 ----
  function startGame() {
    var name = (el("name-input").value || "").trim();
    if (!name) { el("name-input").focus(); flashInput(); return; }
    state.name = name;
    try { localStorage.setItem(LS_NAME, name); } catch (e) { /* 무시 */ }

    var all = Array.isArray(window.SCENARIOS) ? window.SCENARIOS : [];
    if (!all.length) { toast("문제 데이터를 불러오지 못했어요 😢"); return; }

    state.round = pickRound(all);
    state.idx = 0;
    state.answers = [];
    state.choice = null;
    show("screen-quiz");
    renderQuestion();
  }
  function flashInput() {
    var i = el("name-input");
    i.style.borderColor = "#ff6b6b";
    setTimeout(function () { i.style.borderColor = ""; }, 900);
  }

  // ---- 문제 렌더 ----
  function renderQuestion() {
    var sc = state.round[state.idx];
    var total = state.round.length;
    el("q-num").textContent = state.idx + 1;
    document.querySelector(".q-counter").innerHTML = "<b>" + (state.idx + 1) + "</b>/" + total;
    el("progress-fill").style.width = ((state.idx) / total * 100 + 100 / total) + "%";

    el("quiz-art").innerHTML = sceneMarkup(sc);
    el("quiz-chips").innerHTML =
      '<span class="chip chip-rel">' + esc(sc.rel) + "</span>" +
      '<span class="chip chip-set">' + esc(sc.setting) + "</span>" +
      '<span class="chip chip-vir">' + esc(sc.virtue) + "</span>";
    el("q-title").textContent = sc.title;
    el("q-scene").textContent = sc.scene;
    el("choice-a-text").textContent = sc.a;
    el("choice-b-text").textContent = sc.b;

    state.choice = null;
    el("choice-a").classList.remove("selected", "dim");
    el("choice-b").classList.remove("selected", "dim");
    el("reason-box").hidden = true;
    el("reason-input").value = "";
  }

  function selectChoice(ch) {
    state.choice = ch;
    el("choice-a").classList.toggle("selected", ch === "A");
    el("choice-b").classList.toggle("selected", ch === "B");
    el("choice-a").classList.toggle("dim", ch !== "A");
    el("choice-b").classList.toggle("dim", ch !== "B");
    el("reason-box").hidden = false;
    el("reason-box").scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  function submitAnswer() {
    if (!state.choice) return;
    var sc = state.round[state.idx];
    var reason = (el("reason-input").value || "").trim();
    var correct = state.choice === sc.answer;
    var bonus = reason.length >= 5 ? 2 : 0;
    state.answers.push({
      scenario: sc, myChoice: state.choice, reason: reason,
      correct: correct, bonus: bonus, gained: (correct ? 10 : 0) + bonus
    });
    renderFeedback(sc, correct, reason);
  }

  // ---- 문제별 결과 ----
  function renderFeedback(sc, correct, reason) {
    var v = el("verdict");
    v.className = "verdict " + (correct ? "correct" : "wrong");
    v.textContent = correct ? "정답이에요! 🎉" : "흠… 공자님은 달랐어요 🤔";
    el("feedback-confucius").innerHTML = confuciusMarkup(correct ? "thumbsup" : "hmm");
    el("fb-confucius").textContent = sc.confucius || "";

    var cite = sc.cite || {};
    el("cite-label").textContent = cite.paraphrase ? "📝 취지 풀이" : "📖 출처";
    el("cite-han").textContent = cite.han || "";
    el("cite-ko").textContent = cite.ko || "";
    el("cite-src").textContent = cite.src ? "— " + cite.src : "";

    el("fb-explainA").textContent = sc.explainA || "";
    el("fb-explainB").textContent = sc.explainB || "";
    el("fb-question").textContent = sc.question || "";
    var det = document.querySelector(".view-card");
    if (det) det.open = false;

    show("screen-feedback");
    if (correct) confetti();
  }

  function nextQuestion() {
    state.idx++;
    if (state.idx < state.round.length) {
      show("screen-quiz");
      renderQuestion();
    } else {
      renderFinal();
    }
  }

  // ---- 최종 결과 ----
  function computeVirtues() {
    var map = {};
    VIRTUES.forEach(function (vv) { map[vv.key] = { correct: 0, total: 0 }; });
    state.answers.forEach(function (a) {
      var k = virtueKeyOf(a.scenario.virtue);
      if (k && map[k]) { map[k].total++; if (a.correct) map[k].correct++; }
    });
    return VIRTUES.map(function (vv) {
      var m = map[vv.key];
      return {
        han: vv.full, label: vv.key, correct: m.correct, total: m.total,
        asked: m.total > 0, ratio: m.total > 0 ? m.correct / m.total : 0
      };
    });
  }

  function gradeOf(norm) {
    if (norm <= 30) return "자유로운 영혼";
    if (norm <= 60) return "꼰대 꿈나무";
    if (norm <= 90) return "예의 바른 MZ";
    if (norm <= 110) return "걸어다니는 논어";
    return "공자님 수제자";
  }

  function nowStr() {
    var d = new Date();
    function p(n) { return (n < 10 ? "0" : "") + n; }
    return d.getFullYear() + "-" + p(d.getMonth() + 1) + "-" + p(d.getDate()) +
      " " + p(d.getHours()) + ":" + p(d.getMinutes());
  }

  function renderFinal() {
    var score = 0;
    state.answers.forEach(function (a) { score += a.gained; });
    var maxScore = state.answers.length * PER_Q;
    var indexPct = maxScore ? Math.round(score / maxScore * 100) : 0;
    var norm = indexPct * 1.2; // 120점 환산 등급
    var grade = gradeOf(norm);
    var virtues = computeVirtues();

    el("final-confucius").innerHTML = confuciusMarkup(norm >= 90 ? "wow" : "thumbsup");
    el("final-name").textContent = "🎓 " + state.name;
    el("final-score").textContent = score;
    document.querySelector(".score-max").textContent = "/" + maxScore;
    el("final-index").textContent = indexPct;
    el("final-grade").textContent = grade;

    // 레이더
    if (window.Radar) el("radar-stage").innerHTML = window.Radar.render(virtues);
    el("radar-legend").innerHTML = virtues.map(function (vv) {
      return '<span class="' + (vv.asked ? "" : "none") + '">' +
        esc(vv.han) + (vv.asked ? " " + vv.correct + "/" + vv.total : " 출제X") + "</span>";
    }).join("");

    // 문제별 요약
    el("summary-list").innerHTML = state.answers.map(function (a, i) {
      var sc = a.scenario;
      var mark = a.correct ? "✅" : "❌";
      var meta = "내 선택 <b>" + a.myChoice + "</b>" +
        (a.correct ? " · 모범답 👍" : " · 모범답 <b>" + sc.answer + "</b>") +
        (a.bonus ? " · 보너스 +2" : "") +
        "<br>이유: " + (a.reason ? esc(a.reason) : "(안 씀)");
      return '<li><div class="summary-head"><span class="summary-mark">' + mark +
        '</span><span class="summary-title">' + (i + 1) + ". " + esc(sc.title) +
        '</span></div><div class="summary-meta">' + meta + "</div></li>";
    }).join("");

    // 공유용 데이터 저장
    state.result = {
      name: state.name, dateStr: nowStr(), score: score, maxScore: maxScore,
      indexPct: indexPct, grade: grade, link: location.href,
      virtues: virtues,
      answers: state.answers.map(function (a) {
        return {
          title: a.scenario.title, myChoice: a.myChoice,
          answer: a.scenario.answer, correct: a.correct, reason: a.reason
        };
      })
    };

    pushRecent(state.round.map(function (s) { return s.id; }));
    show("screen-final");
  }

  // ---- 공유 ----
  function shareResult() {
    if (!state.result || !window.Share) { toast("공유할 결과가 없어요"); return; }
    window.Share.send(window.Share.buildText(state.result), toast);
  }

  // ---- 토스트 / 컨페티 ----
  var toastTimer;
  function toast(msg) {
    var t = el("toast");
    t.hidden = false; t.textContent = msg;
    requestAnimationFrame(function () { t.classList.add("show"); });
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      t.classList.remove("show");
      setTimeout(function () { t.hidden = true; }, 300);
    }, 2600);
  }
  function confetti() {
    var layer = el("confetti-layer");
    var colors = ["#7c6cf5", "#ff8fab", "#3ec9c0", "#ffd166", "#ff7a5c"];
    for (var i = 0; i < 56; i++) {
      var c = document.createElement("div");
      c.className = "confetti";
      c.style.left = (Math.random() * 100) + "%";
      c.style.background = colors[i % colors.length];
      var dur = 1.5 + Math.random() * 1.4;
      c.style.animationDuration = dur + "s";
      c.style.animationDelay = (Math.random() * 0.25) + "s";
      c.style.width = (7 + Math.random() * 6) + "px";
      layer.appendChild(c);
      (function (node, d) {
        setTimeout(function () { if (node.parentNode) node.parentNode.removeChild(node); }, (d + 0.6) * 1000);
      })(c, dur);
    }
  }

  // ---- 초기화 ----
  function init() {
    el("start-confucius").innerHTML = confuciusMarkup("hello");
    try {
      var saved = localStorage.getItem(LS_NAME);
      if (saved) el("name-input").value = saved;
    } catch (e) { /* 무시 */ }

    el("btn-start").addEventListener("click", startGame);
    el("name-input").addEventListener("keydown", function (e) {
      if (e.key === "Enter") startGame();
    });
    el("choice-a").addEventListener("click", function () { selectChoice("A"); });
    el("choice-b").addEventListener("click", function () { selectChoice("B"); });
    el("btn-submit").addEventListener("click", submitAnswer);
    el("btn-next").addEventListener("click", nextQuestion);
    el("btn-share").addEventListener("click", shareResult);
    el("btn-again").addEventListener("click", function () {
      show("screen-start");
      el("start-confucius").innerHTML = confuciusMarkup("hello");
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
