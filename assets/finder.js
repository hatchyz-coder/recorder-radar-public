/* RecorderRadar 絞り込み診断エンジン（Vanilla JS）
 * 回答するたびに候補を再計算する。公式未確認（null）の項目は落とさず、
 * 「公式未確認のため要確認」のバッジを付けて残すのがこのサイトの約束。
 */
(function () {
  "use strict";
  function check(item, rule) {
    if (!rule || rule.type === "any") return "pass";
    var v = (item.attrs || {})[rule.attr];
    if (v === null || typeof v === "undefined") return "unknown";
    if (rule.type === "eq") return v === rule.value ? "pass" : "fail";
    if (rule.type === "gte") return v >= rule.min ? "pass" : "fail";
    if (rule.type === "notFalse") return v === false ? "fail" : "pass";
    return "pass";
  }
  function evaluate(item, questions, answers) {
    var unknowns = [];
    for (var i = 0; i < questions.length; i++) {
      var q = questions[i], val = answers[q.id];
      if (!val) continue;
      var opt = null;
      q.options.forEach(function (o) { if (o.value === val) opt = o; });
      if (!opt) continue;
      var r = check(item, opt.rule);
      if (r === "fail") return { visible: false, unknowns: unknowns };
      if (r === "unknown" && opt.rule && unknowns.indexOf(opt.rule.attrLabel) < 0) unknowns.push(opt.rule.attrLabel);
    }
    return { visible: true, unknowns: unknowns };
  }
  function filterItems(data, answers) {
    var out = [];
    data.items.forEach(function (item) {
      var ev = evaluate(item, data.questions, answers);
      if (ev.visible) out.push({ item: item, unknowns: ev.unknowns });
    });
    out.sort(function (a, b) { return (a.unknowns.length ? 1 : 0) - (b.unknowns.length ? 1 : 0); });
    return out;
  }
  var FORM_ILLUST = { card: "form-card.svg", wearable: "form-wearable.svg", screen: "form-screen.svg", app: "form-app.svg" };
  var FORM_ALT = { card: "カード型のイラスト", wearable: "ウェアラブル型のイラスト", screen: "画面つき端末のイラスト", app: "アプリ型のイラスト" };
  window.RecorderFinderCore = { check: check, evaluate: evaluate, filterItems: filterItems };
  if (typeof document === "undefined") return;
  var DATA = window.FINDER_DATA;
  if (!DATA) return;
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function init(root) {
    var data = DATA[root.getAttribute("data-finder")];
    if (!data) return;
    var answers = {}, history = [], buttons = {};
    var qWrap = el("div", "finder-questions");
    data.questions.forEach(function (q) {
      var box = el("div", "finder-q");
      box.appendChild(el("p", "finder-q-label", q.label));
      var chips = el("div", "finder-chips");
      buttons[q.id] = {};
      q.options.forEach(function (opt) {
        var b = el("button", "finder-chip", opt.label);
        b.type = "button"; b.setAttribute("aria-pressed", "false");
        b.addEventListener("click", function () {
          if (answers[q.id] === opt.value) { delete answers[q.id]; history = history.filter(function (h) { return h !== q.id; }); }
          else { answers[q.id] = opt.value; history = history.filter(function (h) { return h !== q.id; }); history.push(q.id); }
          render();
        });
        buttons[q.id][opt.value] = b; chips.appendChild(b);
      });
      box.appendChild(chips);
      if (q.note) box.appendChild(el("p", "finder-q-note", q.note));
      qWrap.appendChild(box);
    });
    root.appendChild(qWrap);
    var status = el("div", "finder-status");
    var count = el("p", "finder-count"); count.setAttribute("aria-live", "polite");
    var reset = el("button", "finder-reset", "条件をリセット"); reset.type = "button";
    reset.addEventListener("click", function () { answers = {}; history = []; render(); });
    status.appendChild(count); status.appendChild(reset); root.appendChild(status);
    var empty = el("div", "finder-empty"); empty.hidden = true;
    empty.appendChild(el("p", "finder-empty-msg", "この条件の組み合わせでは、候補が残りませんでした。直前の条件を外して見直してください。"));
    var undo = el("button", "finder-undo", "直前の条件を外す"); undo.type = "button";
    undo.addEventListener("click", function () { var last = history.pop(); if (last) delete answers[last]; render(); });
    empty.appendChild(undo); root.appendChild(empty);
    var grid = el("div", "finder-grid"); root.appendChild(grid);
    function render() {
      data.questions.forEach(function (q) {
        q.options.forEach(function (opt) {
          var b = buttons[q.id][opt.value], on = answers[q.id] === opt.value;
          b.classList.toggle("is-selected", on); b.setAttribute("aria-pressed", on ? "true" : "false");
        });
      });
      reset.disabled = Object.keys(answers).length === 0;
      var results = filterItems(data, answers);
      count.textContent = "候補は " + results.length + " 件です（全 " + data.items.length + " 件中）";
      empty.hidden = results.length !== 0;
      grid.textContent = "";
      results.forEach(function (r) {
        var card = el("div", "finder-card");
        var formKey = (r.item.attrs || {}).form;
        if (formKey && FORM_ILLUST[formKey]) {
          var thumb = el("img", "finder-thumb");
          thumb.src = "/assets/illust/" + FORM_ILLUST[formKey];
          thumb.alt = FORM_ALT[formKey] || "";
          thumb.width = 96; thumb.height = 72;
          card.appendChild(thumb);
        }
        var name = el("h3", "finder-card-name");
        var a = el("a", null, r.item.name); a.href = r.item.url; a.target = "_blank"; a.rel = r.item.aff ? "sponsored nofollow noopener" : "noopener";
        name.appendChild(a); card.appendChild(name);
        var tags = el("div", "finder-tags");
        (r.item.tags || []).forEach(function (t) { tags.appendChild(el("span", "finder-tag", t)); });
        card.appendChild(tags);
        card.appendChild(el("p", "finder-summary", r.item.summary));
        if (r.unknowns.length) {
          var uw = el("div", "finder-unknowns");
          r.unknowns.forEach(function (u) { uw.appendChild(el("span", "finder-unknown-badge", u + "は公式未確認のため要確認")); });
          card.appendChild(uw);
        }
        var off = el("p", "finder-official");
        var oa = el("a", null, "公式ページで最新条件を見る →"); oa.href = r.item.url; oa.target = "_blank"; oa.rel = r.item.aff ? "sponsored nofollow noopener" : "noopener";
        off.appendChild(oa); card.appendChild(off);
        grid.appendChild(card);
      });
    }
    render();
  }
  document.querySelectorAll("[data-finder]").forEach(init);
})();
