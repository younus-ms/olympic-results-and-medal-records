/* ============================================================================
   04-ana-core.js — the numbered-analysis engine and its screen.
   ========================================================================== */
var SECS = [], ANA = [];
function sec(id, ar, en) { SECS.push({ id: id, ar: ar, en: en }); }
function A(o) { o.n = ANA.length + 1; ANA.push(o); return o; }
function secName(id) { for (var i = 0; i < SECS.length; i++) if (SECS[i].id === id) return t(SECS[i].ar, SECS[i].en); return ""; }

function anaCard(a) {
  var i = LANG === "ar" ? 0 : 1;
  var r = a.run();
  var h = '<article class="ana" id="a' + a.n + '">' +
    '<h4><span class="num">' + a.n + '</span><span>' + esc(a.t[i]) + "</span></h4>" +
    '<p class="sub">' + esc(a.s[i]) + "</p>";
  if (r.figs && r.figs.length) h += figs(r.figs);
  if (r.f) h += formula(r.f);
  if (r.as) h += '<p class="ass"><b>' + t("الافتراض:", "Assumption:") + "</b> " + r.as + "</p>";
  if (r.cn) h += '<div class="conc"><b>' + t("الخلاصة:", "Conclusion:") + "</b> " + r.cn + "</div>";
  if (a.ex) h += exAna(a.ex);
  return h + "</article>";
}
function viewAnalyses() {
  var h = "<h2>" + t("التحليلات المرقّمة", "The numbered analyses") + "</h2>" +
    '<p class="lede">' + t("كل تحليل بيحسب أرقامه من الجداول المخزّنة، ويكتب المعادلة بأرقام حقيقية، والافتراض، وخلاصة بالكلام العادي. مفيش تحليل بيدّعي سبباً؛ كلها وصف وحساب.",
      "Every analysis computes its figures from the stored tables, writes the formula with real numbers, states its assumption, and ends with a plain conclusion. None claims a cause; all of them describe and compute.") + "</p>" + ex("screen:analyses");
  h += '<div class="card tight"><label class="ctl"><span>' + t("بحث في التحليلات", "Search the analyses") + '</span><input id="anaQ" type="search" value="' + esc(state.anaQ) + '" placeholder="' + t("مثال: مصر، ترتيب، ذهب", "e.g. Egypt, rank, gold") + '"></label>' + exrow(ex("ctl:search")) + "</div>";
  h += '<div class="toc">' + ANA.map(function (a) { return '<a href="#a' + a.n + '" data-goto="' + a.n + '">' + a.n + ". " + esc(a.t[LANG === "ar" ? 0 : 1]).slice(0, 46) + "</a>"; }).join("") + "</div>";
  SECS.forEach(function (s) {
    var list = ANA.filter(function (a) { return a.sec === s.id; });
    h += '<section class="secwrap" data-sec="' + s.id + '"><div class="sec-h"><h3>' + esc(t(s.ar, s.en)) + '</h3><span class="cnt">' + list.length + " " + t("تحليلاً", "analyses") + "</span></div>";
    h += list.map(anaCard).join("");
    h += "</section>";
  });
  return h;
}
function applyAnaFilter() {
  var q = (state.anaQ || "").trim().toLowerCase();
  ANA.forEach(function (a) {
    var card = el("a" + a.n);
    if (!card) return;
    if (!q) { card.style.display = ""; return; }
    var hay = (a.t[0] + " " + a.t[1] + " " + a.s[0] + " " + a.s[1]).toLowerCase();
    card.style.display = hay.indexOf(q) >= 0 ? "" : "none";
  });
  SECS.forEach(function (s) {
    var wrap = document.querySelector('[data-sec="' + s.id + '"]');
    if (!wrap) return;
    var vis = [].slice.call(wrap.querySelectorAll(".ana")).filter(function (c) { return c.style.display !== "none"; }).length;
    wrap.style.display = vis ? "" : "none";
    var cnt = wrap.querySelector(".cnt");
    if (cnt) cnt.textContent = vis + " " + t("تحليلاً", "analyses");
  });
}
