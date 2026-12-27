/* ============================================================================
   11-wire.js — sources screen, CSV export, tabs, routing, self-test, boot.
   ========================================================================== */
var TABS = [
  { id: "overview", ar: "نظرة عامة", en: "Overview" },
  { id: "series", ar: "المسار", en: "Series" },
  { id: "compare", ar: "مقارنة", en: "Compare" },
  { id: "simulate", ar: "محاكاة", en: "Simulation" },
  { id: "analyses", ar: "التحليلات", en: "Analyses" },
  { id: "sources", ar: "المصادر والمنهج", en: "Sources & method" }
];
function viewSources() {
  var missing = ALLED.filter(function (e) { return !hasTable(e.slug); });
  var h = "<h2>" + t("المصادر والمنهج", "Sources and method") + "</h2>" + ex("screen:sources");
  h += '<div class="card"><h3>' + t("مين نشر البيانات", "Who published the data") + "</h3>" +
    "<p>" + t("الناشر: " + META.publisher_ar + ". البوابة: ", "Publisher: " + META.publisher_en + ". Portal: ") +
    '<a href="' + esc(META.portal) + '" target="_blank" rel="noopener">' + esc(META.portal) + "</a></p>" +
    '<p class="prov">' + t("تاريخ السحب: " + META.retrieved, "Retrieved: " + META.retrieved) + " · " + esc(META.version) + "</p></div>";
  h += '<div class="card"><h3>' + t("الترخيص وقيود الاستخدام التجاري", "Licence and commercial-use restrictions") + "</h3>" +
    "<p><b>" + t(META.licence_ar, META.licence_en) + "</b></p><p>" + t(META.licence_note_ar, META.licence_note_en) + "</p>" +
    note(t("لا يوجد ترخيص مفتوح (CC) لهذه البيانات على الموقع الرسمي. البرنامج يعرضها للاستخدام الشخصي والبحثي مع ذكر المصدر، وأي استخدام تجاري يحتاج إذناً من اللجنة الأولمبية الدولية.",
      "There is no open (CC) licence for this data on the official site. The app presents it for personal and research use with attribution, and any commercial use needs the IOC's permission."), "bad") + "</div>";
  h += '<div class="card"><h3>' + t("إزاي اتسحبت البيانات", "How the data were obtained") + "</h3>" +
    "<p>" + t(META.method_ar, META.method_en) + "</p>" +
    formula("GET https://www.olympics.com/en/olympic-games/{slug}/medals   → medal table\nGET https://www.olympics.com/en/olympic-games/{slug}          → date, country, athletes, teams, events") +
    cap(t("لا يوجد أي طلب شبكة وقت التشغيل: كل الصفحات سُحبت مرة واحدة وخُزّنت داخل هذا الملف.",
      "There is no network request at run time: every page was fetched once and stored inside this file.")) + "</div>";
  h += '<div class="card"><h3>' + t("حدود لازم تعرفها", "Limits you should know") + "</h3><ul class=\"plain\">" +
    "<li>" + t("<b>دورتان بلا جدول:</b> ١٩٠٠ و١٩٠٤ لا ينشر الموقع الرسمي لهما جدول ميداليات، والبرنامج يعرضهما فراغاً ولا يقدّرهما.",
      "<b>Two Games without a table:</b> 1900 and 1904 have no published medal table on the official site, and the app shows them as gaps without estimating.") + "</li>" +
    "<li>" + t("<b>الغياب عن الجدول = صفر ميدالية:</b> الجدول يسرد فقط من فاز بميدالية، فغياب دولة معناها أنها لم تفز، لا أنها لم تشارك.",
      "<b>Absence from a table = zero medals:</b> the table lists only medallists, so a missing country won none; it does not mean it did not compete.") + "</li>" +
    "<li>" + t("<b>تغيّر أسماء اللجان:</b> الاتحاد السوفيتي وروسيا واللجنة الأولمبية الروسية وألمانيا وألمانيا الشرقية والغربية وألمانيا الشرقية كيانات مختلفة في المصدر، والبرنامج لا يدمجها ولا يفصلها من نفسه.",
      "<b>Changing NOC identities:</b> USSR, Russia, ROC, Germany, East and West Germany are separate entities in the source, and the app neither merges nor splits them on its own.") + "</li>" +
    "<li>" + t("<b>كيانات ليست دولاً:</b> «فرق مختلطة» و«رياضيون محايدون» و«فريق اللاجئين» صفوف في الجدول، ومعلّمة في البرنامج كغير دول.",
      "<b>Entities that are not countries:</b> mixed teams, neutral athletes and the refugee team are rows in the table and are marked as not countries.") + "</li>" +
    "<li>" + t("<b>لا تفاصيل مسابقات:</b> المصدر المنشور هنا هو جدول الميداليات لكل دورة؛ البرنامج لا يعرض أسماء اللاعبين ولا نتائج كل مسابقة.",
      "<b>No event-level detail:</b> what is stored here is each Games' medal table; the app does not show athlete names or individual event results.") + "</li>" +
    "<li>" + t("<b>مصر مشمولة:</b> مصر تظهر في ١١ دورة بميداليات، وهي أول دولة في كل شاشة.",
      "<b>Egypt is covered:</b> Egypt appears in 11 Games with medals and is first on every screen.") + "</li>" +
    "</ul>" + ex("method:limits") + "</div>";
  h += '<div class="card"><h3>' + t("تحقق بنفسك", "Check it yourself") + "</h3>" +
    "<p>" + t("كل دورة لها رابطها الرسمي في الجدول التالي. افتح الرابط، وابحث عن الدولة والسنة، وقارن بالرقم هنا.",
      "Every Games has its own official link in the table below. Open it, find the country and year, and compare with the figure here.") + "</p>" +
    '<div class="ctl-notes"><button type="button" class="dl" data-csv="all">' + t("تنزيل كل البيانات CSV", "Download all data as CSV") + "</button></div>" + ex("ctl:csv") + "</div>";
  var rows = ALLED.map(function (e) {
    return "<tr><td>" + esc(edName(e.slug)) + "</td><td>" + esc(seasonName(e.s)) + "</td><td>" +
      (hasTable(e.slug) ? '<span class="badge ok">' + t("جدول منشور", "table published") + "</span>" : '<span class="badge missing">' + t("غير منشور", "not published") + "</span>") +
      '</td><td><a href="' + esc(e.url) + '" target="_blank" rel="noopener">' + esc(e.url.replace("https://www.olympics.com/en/", "")) + "</a></td></tr>";
  }).join("");
  h += '<div class="card"><h3>' + t("رابط كل دورة كما استُخدم", "Each Games' link as used") + '</h3><div class="tablewrap"><table><thead><tr><th>' + t("الدورة", "Games") + "</th><th>" + t("الموسم", "Season") + "</th><th>" + t("الحالة", "Status") + "</th><th>" + t("الرابط", "Link") + "</th></tr></thead><tbody>" + rows + "</tbody></table></div>" +
    cap(t("عدد الدورات التي بلا جدول منشور: " + missing.length + ". وهي مذكورة بالاسم ولا تُقدَّر.",
      "Games with no published table: " + missing.length + ". They are named and never estimated.")) + "</div>";
  return h;
}

function csvRows(which) {
  var rows = [];
  if (which === "all") {
    rows.push(["edition", "year", "season", "noc", "gold", "silver", "bronze", "total"]);
    ALLED.forEach(function (e) {
      if (!hasTable(e.slug)) return;
      MED[e.slug].forEach(function (r) { rows.push([e.slug, e.y, e.s, r[0], r[1], r[2], r[3], r[1] + r[2] + r[3]]); });
    });
    return rows;
  }
  if (which === "series") {
    rows.push(["edition", "year", "measure", "value", "status"]);
    edsOf(state.season).forEach(function (e) {
      var r = row(e.slug, state.noc), v = "";
      if (hasTable(e.slug)) v = state.metric === "rank" ? (r ? rankOf(e.slug, state.noc) : "") : (r ? r[state.metric] : 0);
      rows.push([e.slug, e.y, state.metric, v, hasTable(e.slug) ? (r ? "won" : "no medal") : "no table"]);
    });
    return rows;
  }
  if (which === "compare") {
    rows.push(["rank", "noc", "gold", "silver", "bronze", "total", "share_pct"]);
    (MED[state.edition] || []).slice().sort(function (a, b) { return b[1] - a[1] || b[2] - a[2] || b[3] - a[3]; })
      .forEach(function (r) { rows.push([rankOf(state.edition, r[0]), r[0], r[1], r[2], r[3], r[1] + r[2] + r[3], fmt(share(state.edition, r[0]), 2)]); });
    return rows;
  }
  return rows;
}
function csvDownload(name, rows) {
  var txt = rows.map(function (r) { return r.map(function (c) { var s = String(c === null || c === undefined ? "" : c); return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; }).join(","); }).join("\n");
  var blob = new Blob(["\ufeff" + txt], { type: "text/csv;charset=utf-8" });
  var a = document.createElement("a");
  a.href = URL.createObjectURL(blob); a.download = name;
  document.body.appendChild(a); a.click();
  setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
  toast(t("تم تنزيل الملف: ", "File downloaded: ") + name);
}

function view() {
  switch (state.screen) {
    case "series": return viewSeries();
    case "compare": return viewCompare();
    case "simulate": return viewSimulate();
    case "analyses": return viewAnalyses();
    case "sources": return viewSources();
    default: return viewOverview();
  }
}
var ERRORS = [];
window.addEventListener("error", function (e) { ERRORS.push(String(e.message || e.error || "error")); });
function renderHead() {
  document.documentElement.lang = LANG;
  document.documentElement.dir = isAr() ? "rtl" : "ltr";
  el("appTitle").textContent = t(META.app_ar, META.app_en);
  el("appSub").textContent = t(META.sub_ar, META.sub_en);
  el("lblDefault").textContent = t("لغة الفتح:", "Opens in:");
  document.querySelectorAll("[data-lang]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === LANG)); });
  var dl = document.querySelector("[data-deflang]"); if (dl) dl.value = DEFLANG;
}
function renderTabs() {
  el("tabs").innerHTML = TABS.map(function (x) {
    return '<button type="button" role="tab" data-tab="' + x.id + '" aria-selected="' + (state.screen === x.id) + '">' + esc(t(x.ar, x.en)) + "</button>";
  }).join("");
}
function renderFoot() {
  el("foot").innerHTML = '<div>' + esc(t(META.app_ar, META.app_en)) + " · " + t("لقطة من الموقع الرسمي", "a snapshot of the official site") + " · " + esc(META.retrieved.slice(0, 10)) + "</div>" +
    '<div class="prov">' + esc(t(META.licence_ar, META.licence_en)) + " · " + t("للاستخدام الشخصي والبحثي غير التجاري مع ذكر المصدر", "personal and non-commercial research use with attribution") + "</div>";
}
function setHash() {
  var h = "#" + state.screen + (state.screen === "analyses" && state.jump ? "/a" + state.jump : "");
  if (location.hash !== h) { try { history.replaceState(null, "", h); } catch (e) { } }
}
function readHash() {
  var m = /^#([a-z]+)(?:\/a(\d+))?/.exec(location.hash || "");
  if (m) {
    var ok = TABS.some(function (x) { return x.id === m[1]; });
    if (ok) state.screen = m[1];
    if (m[2]) { state.jump = Number(m[2]); state.screen = "analyses"; }
  }
}
function render() {
  renderHead(); renderTabs();
  el("view").innerHTML = view();
  renderFoot();
  if (state.screen === "analyses") {
    applyAnaFilter();
    var q = el("anaQ");
    if (q) q.addEventListener("input", function () { state.anaQ = q.value; applyAnaFilter(); });
    if (state.jump) { var c = el("a" + state.jump); if (c) setTimeout(function () { c.scrollIntoView({ block: "start" }); }, 20); state.jump = null; }
  }
  var pos = el("posbar");
  if (pos) pos.style.display = state.screen === "analyses" ? "" : "none";
  if (state.screen === "analyses") {
    var t1 = el("posTxt"); if (t1) t1.textContent = ANA.length + " " + t("تحليلاً", "analyses") + " · " + SECS.length + " " + t("أقسام", "sections");
    var t2 = el("posSec"); if (t2) t2.textContent = "";
    var f = el("posFill"); if (f) f.style.width = "100%";
  }
  setHash();
}
document.addEventListener("click", function (ev) {
  var b = ev.target.closest ? ev.target.closest("[data-tab],[data-lang],[data-csv],[data-goto]") : null;
  if (!b) return;
  if (b.hasAttribute("data-tab")) { state.screen = b.getAttribute("data-tab"); render(); window.scrollTo(0, 0); return; }
  if (b.hasAttribute("data-lang")) { setLang(b.getAttribute("data-lang")); return; }
  if (b.hasAttribute("data-csv")) {
    var w = b.getAttribute("data-csv");
    csvDownload("olympic-" + w + "-" + new Date().toISOString().slice(0, 10) + ".csv", csvRows(w));
    return;
  }
  if (b.hasAttribute("data-goto")) {
    var n = b.getAttribute("data-goto"), c = el("a" + n);
    if (c) { c.scrollIntoView({ block: "start" }); state.jump = Number(n); setHash(); }
    return;
  }
});
document.addEventListener("change", function (ev) {
  var x = ev.target;
  if (x.id === "nocSel") { state.noc = x.value; render(); return; }
  if (x.id === "metSel") { state.metric = x.value; render(); return; }
  if (x.id === "seaSel") { state.season = x.value; render(); return; }
  if (x.id === "edSel") { state.edition = x.value; render(); return; }
  if (x.id === "simNoc") { state.sim.noc = x.value; state.sim.rate = null; render(); return; }
  if (x.id === "simWin") { state.sim.window = Number(x.value); state.sim.rate = null; render(); return; }
  if (x.id === "simHor") { state.sim.horizon = Number(x.value); render(); return; }
  if (x.id === "simTarget") { var tv = Number(x.value); state.sim.target = isFinite(tv) && tv > 0 ? tv : 1; render(); return; }
  if (x.id === "simNoc2") { state.sim.noc2 = x.value; render(); return; }
  if (x.id === "simRate") { state.sim.rate = Number(x.value); render(); return; }
  if (x.hasAttribute("data-deflang")) { setDefLang(x.value); return; }
});
function setLang(l) { LANG = l === "en" ? "en" : "ar"; lsSet("od.lang", LANG); render(); }
function setDefLang(l) { DEFLANG = l === "en" ? "en" : "ar"; lsSet("od.deflang", DEFLANG); }
window.addEventListener("hashchange", function () { readHash(); render(); });
function boot() {
  var m = /[?&]lang=(ar|en)/.exec(location.search);
  if (m) { LANG = m[1]; lsSet("od.lang", LANG); }
  readHash(); render();
  if (/[?&]selftest=1/.test(location.search)) selfTest();
  if (/[?&]figures=1/.test(location.search)) dumpFigures();
}
function dumpFigures() {
  var out = {}, back = state.screen;
  TABS.forEach(function (x) {
    state.screen = x.id; render();
    document.querySelectorAll("[data-k]").forEach(function (n) { out[n.getAttribute("data-k")] = n.textContent.trim(); });
  });
  state.screen = back; render();
  var pre = document.createElement("pre");
  pre.id = "figures"; pre.textContent = JSON.stringify(out);
  document.body.appendChild(pre);
  window.__FIGURES__ = out;
}
function selfTest() {
  var rep = { errors: [], steps: 0, langs: {}, counts: {}, checks: [] };
  var CTLS = ["nocSel", "metSel", "seaSel", "edSel", "simNoc", "simWin", "simRate", "simHor", "simTarget", "simNoc2"];
  function note(tag, ok, detail) { rep.checks.push({ what: tag, ok: !!ok, detail: detail || "" }); }
  ["ar", "en"].forEach(function (lg) {
    var lb = document.querySelector('[data-lang="' + lg + '"]');
    if (lb) { lb.click(); rep.steps++; }
    if (LANG !== lg) note("language switch to " + lg, false, "LANG=" + LANG); else note("language switch to " + lg, true);
    var r = { screens: {}, analyses: 0, analysesBad: [], charts: 0, tables: 0, controls: {}, csv: {} };
    TABS.forEach(function (x) {
      var btn = document.querySelector('[data-tab="' + x.id + '"]');
      if (btn) { btn.click(); rep.steps++; }
      else note("tab button " + x.id, false, "missing");
      var v = el("view"), txt = v ? v.textContent || "" : "";
      r.screens[x.id] = { chars: txt.length, charts: v ? v.querySelectorAll("svg.chart").length : 0, tables: v ? v.querySelectorAll("table").length : 0, expl: v ? v.querySelectorAll("details.explain").length : 0 };
      if (!txt || txt.length < 400) note("screen " + x.id + " has content", false, "chars=" + txt.length);
      r.charts += r.screens[x.id].charts; r.tables += r.screens[x.id].tables;
      rep.steps++;
    });
    /* every analysis card: open it from the index, then check its four parts */
    var ab = document.querySelector('[data-tab="analyses"]');
    if (ab) { ab.click(); rep.steps++; }
    ANA.forEach(function (a) {
      var link = document.querySelector('[data-goto="' + a.n + '"]');
      if (link) { link.click(); rep.steps++; }
      var card = el("a" + a.n);
      if (!card) { r.analysesBad.push(a.n + ":missing"); return; }
      var hasFigs = card.querySelectorAll("table.figs tr").length > 0;
      var hasF = !!card.querySelector(".formula");
      var hasA = !!card.querySelector(".ass");
      var hasC = !!card.querySelector(".conc");
      var long = (card.textContent || "").length > 140;
      if (hasFigs && hasF && hasA && hasC && long) r.analyses++;
      else r.analysesBad.push(a.n + ":" + [hasFigs ? "" : "figs", hasF ? "" : "formula", hasA ? "" : "assumption", hasC ? "" : "conclusion", long ? "" : "text"].filter(Boolean).join("+"));
    });
    document.querySelectorAll("details.explain").forEach(function (d) { d.open = true; rep.steps++; });
    var q = el("anaQ");
    if (q) { q.value = lg === "ar" ? "مصر" : "Egypt"; q.dispatchEvent(new Event("input", { bubbles: true })); rep.steps++; }
    var visible = [].slice.call(document.querySelectorAll("#view .ana")).filter(function (c) { return c.style.display !== "none"; }).length;
    note("analysis search filters (" + lg + ")", visible > 0 && visible < ANA.length, "visible=" + visible);
    if (q) { q.value = ""; q.dispatchEvent(new Event("input", { bubbles: true })); rep.steps++; }
    /* every control: change it and confirm the screen re-renders without error */
    TABS.forEach(function (x) {
      var btn = document.querySelector('[data-tab="' + x.id + '"]');
      if (btn) { btn.click(); rep.steps++; }
      CTLS.forEach(function (id) {
        var node = el(id);
        if (!node) return;
        var before = (el("view").textContent || "").length;
        var v2 = node.value;
        if (node.tagName === "SELECT") {
          var opts = [].slice.call(node.options).map(function (o) { return o.value; });
          v2 = opts[(opts.indexOf(node.value) + 1) % opts.length];
        } else if (node.type === "number") {
          v2 = String((Number(node.value) || 1) + 1);
        }
        node.value = v2;
        node.dispatchEvent(new Event("change", { bubbles: true }));
        rep.steps++;
        r.controls[id] = (r.controls[id] || 0) + 1;
        if (!el("view") || !(el("view").textContent || "").length) note("control " + id + " keeps the screen rendered", false, "empty after change");
      });
    });
    var dl = document.querySelector("[data-deflang]");
    if (dl) { dl.value = lg === "ar" ? "en" : "ar"; dl.dispatchEvent(new Event("change", { bubbles: true })); rep.steps++; }
    note("default-language select (" + lg + ")", DEFLANG === (lg === "ar" ? "en" : "ar"), "DEFLANG=" + DEFLANG);
    /* CSV exports: run the row builders without triggering a download */
    ["all", "series", "compare"].forEach(function (w) { var rows = csvRows(w); r.csv[w] = rows.length; note("csv " + w + " (" + lg + ")", rows.length > 1, "rows=" + rows.length); });
    r.analyses = r.analyses;
    note("all " + ANA.length + " analyses complete (" + lg + ")", r.analysesBad.length === 0, r.analysesBad.slice(0, 6).join(", "));
    rep.langs[lg] = r;
  });
  var first = document.querySelector('[data-lang="ar"]'); if (first) { first.click(); rep.steps++; }
  rep.errors = ERRORS.slice();
  rep.counts = { analyses: ANA.length, sections: SECS.length, editions: ALLED.length, tables: Object.keys(MED).length, nocs: Object.keys(NOCS).length, figures: document.querySelectorAll("[data-k]").length };
  note("at least 100 analyses", ANA.length >= 100, "count=" + ANA.length);
  note("no JavaScript errors", ERRORS.length === 0, ERRORS.slice(0, 4).join(" | "));
  var failed = rep.checks.filter(function (c) { return !c.ok; });
  rep.failed = failed.length;
  var pre = document.createElement("pre");
  pre.id = "selftest";
  pre.textContent = "SELFTEST " + JSON.stringify(rep);
  document.body.appendChild(pre);
  window.__SELFTEST__ = rep;
}
boot();
