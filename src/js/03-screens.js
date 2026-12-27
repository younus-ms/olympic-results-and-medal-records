/* ============================================================================
   03-screens.js — overview, series, compare, simulate.
   ========================================================================== */
var FOCUS = ["EGY", "KSA", "MAR", "JOR", "TUR", "RSA", "TUN", "ALG", "KEN", "NGR"];
var COLORS = ["#0b4f6c", "#1f7a5c", "#a9551a", "#6b4c9a", "#2b6ea8", "#8c2f39", "#6d7d1f", "#0a6b7d"];
var state = { screen: "overview", noc: "EGY", metric: "t", season: "S", edition: "paris-2024",
  sim: { noc: "EGY", window: 5, rate: null, horizon: 2028, target: 10, noc2: "TUR" }, anaQ: "", jump: null };

function kpi(n, v, u, src) {
  return '<div class="card kpi"><div class="n">' + n + '</div><div class="v">' + v + (u ? '<span class="u">' + u + "</span>" : "") + '</div><div class="src">' + src + "</div></div>";
}
function viewOverview() {
  var eg = totalOf("EGY", "A");
  var last = eg.list[eg.list.length - 1];
  var best = eg.list.slice().sort(function (a, b) { return b.t - a.t || b.g - a.g; })[0];
  var par = "paris-2024";
  var h = "<h2>" + t("نتائج مصر والألعاب الأولمبية في أرقام", "Egypt and the Olympic Games in numbers") + "</h2>" +
    '<p class="lede">' + t("كل رقم هنا ميدالية رسمية منشورة على موقع اللجنة الأولمبية الدولية، ومكتوب تحت كل رقم الدورة وسنتها. اضغط «شرح مبسط» تحت أي بطاقة لو عايز تعرف الرقم ده بيقيس إيه.",
      "Every number here is an official medal published on the IOC's Olympic Games site, and each one names its Games and year. Open “Plain explanation” under any card to see what the figure measures.") + "</p>" + ex("screen:overview");
  h += '<div class="grid g4">' +
    kpi(t("ميداليات مصر (كل الدورات)", "Egypt's medals (all Games)"), fmt(eg.t), t("ميدالية", "medals"), t("ذهب " + eg.g + " · فضة " + eg.s + " · برونز " + eg.b, "gold " + eg.g + " · silver " + eg.s + " · bronze " + eg.b)) +
    kpi(t("دورات فازت فيها مصر", "Games where Egypt won"), fmt(eg.eds), t("دورة", "Games"), t("من " + SUMMER.length + " دورة صيفية", "of " + SUMMER.length + " Summer Games")) +
    kpi(t("آخر دورة", "Latest Games"), last ? fmt(last.t) : "—", t("ميدالية", "medals"), last ? esc(edName(last.slug)) + " · " + t("ترتيب " + last.rank, "rank " + last.rank) : "") +
    kpi(t("أفضل دورة", "Best Games"), best ? fmt(best.t) : "—", t("ميدالية", "medals"), best ? esc(edName(best.slug)) + " · " + t("ذهب " + best.g, "gold " + best.g) : "") +
    "</div>";

  /* Egypt chart */
  var labels = eg.list.map(function (r) { return String(r.y); });
  var pts = eg.list.map(function (r, i) { return [i, r.t]; });
  h += '<div class="card"><h3>' + t("ميداليات مصر في كل دورة فازت فيها", "Egypt's medals at every Games it won one") + "</h3>" +
    '<div class="chartwrap">' + svgLine([{ label: t("ميداليات مصر", "Egypt medals"), color: COLORS[0], pts: pts }], { labels: labels, h: 280, aria: t("ميداليات مصر", "Egypt medals") }) + "</div>" +
    cap(t("المحور الأفقي: الدورات اللي فيها ميداليات مصر فقط (١١ دورة). المحور الرأسي: عدد الميداليات. الأرقام من جدول كل دورة الرسمي.",
      "Horizontal axis: only the Games where Egypt won medals (11 Games). Vertical axis: medal count. Numbers from each Games' official table.")) + ex("chart:egy-trend") + "</div>";

  /* Egypt table */
  var rows = eg.list.map(function (r) {
    return "<tr" + (r.slug === par ? ' class="hi"' : "") + "><td>" + esc(edName(r.slug)) + '<div class="prov">' + esc(seasonName(r.s)) + "</div></td>" +
      '<td class="num">' + r.g + '</td><td class="num">' + r.s2 + '</td><td class="num">' + r.b + '</td><td class="num"><b>' + r.t + "</b></td>" +
      '<td class="num">' + r.rank + "</td></tr>";
  }).join("");
  h += '<div class="card"><h3>' + t("مصر دورة بدورة", "Egypt Games by Games") + "</h3>" +
    '<div class="tablewrap"><table><thead><tr><th>' + t("الدورة", "Games") + '</th><th class="num">' + t("ذهب", "Gold") + '</th><th class="num">' + t("فضة", "Silver") + '</th><th class="num">' + t("برونز", "Bronze") + '</th><th class="num">' + t("المجموع", "Total") + '</th><th class="num">' + t("الترتيب", "Rank") + "</th></tr></thead><tbody>" + rows + "</tbody></table></div>" +
    cap(t("الترتيب كما يرتّب الموقع الرسمي: الذهب أولاً ثم الفضة ثم البرونز. الدورات اللي مش في الجدول معناها صفر ميدالية، ما عدا ١٩٠٠ و١٩٠٤ فمافيش جدول رسمي منشور لهم.",
      "Rank as the official site orders it: gold, then silver, then bronze. Games absent from the table mean zero medals, except 1900 and 1904 where no official table is published.")) + ex("table:overview-egy") + "</div>";

  /* latest games picture */
  var top = (MED[par] || []).slice().sort(function (a, b) { return b[1] - a[1] || b[2] - a[2] || b[3] - a[3]; }).slice(0, 10);
  h += '<div class="card"><h3>' + t("باريس ٢٠٢٤: أول عشر دول", "Paris 2024: the top ten") + "</h3>" +
    svgBarH(top.map(function (r) { return { label: nname(r[0]), value: r[1] + r[2] + r[3], color: r[0] === "EGY" ? "#a67c00" : COLORS[0], note: t("ذهب " + r[1] + " · مجموع " + (r[1] + r[2] + r[3]), "gold " + r[1] + " · total " + (r[1] + r[2] + r[3])) }; }), { aria: t("أول عشر دول في باريس", "Top ten at Paris") }) +
    cap(t("مجموع الميداليات في باريس ٢٠٢٤: " + fmt(totalMedals(par)) + " ميدالية، ووزّعتها " + nocCount(par) + " دولة ومنطقة. مصر: " + (row(par, "EGY") ? row(par, "EGY").t : 0) + " ميداليات (ترتيب " + rankOf(par, "EGY") + ").",
      "Paris 2024 awarded " + fmt(totalMedals(par)) + " medals, shared by " + nocCount(par) + " countries and territories. Egypt: " + (row(par, "EGY") ? row(par, "EGY").t : 0) + " medals (rank " + rankOf(par, "EGY") + ").")) + ex("chart:compare") + "</div>";

  /* coverage */
  var crows = ALLED.map(function (e) {
    var has = hasTable(e.slug);
    return "<tr><td>" + esc(edName(e.slug)) + '</td><td>' + esc(seasonName(e.s)) + "</td>" +
      "<td>" + (has ? '<span class="badge ok">' + t("منشور", "published") + "</span>" : '<span class="badge missing">' + t("غير منشور", "not published") + "</span>") + "</td>" +
      '<td class="num">' + (has ? nocCount(e.slug) : "—") + '</td><td class="num">' + (has ? fmt(totalMedals(e.slug)) : "—") + "</td>" +
      '<td class="num">' + (e.ath === null || e.ath === undefined ? "—" : fmt(e.ath)) + "</td></tr>";
  }).join("");
  h += '<div class="card"><h3>' + t("تغطية المصدر: كل دورة وعدد الدول الفائزة", "Source coverage: every Games and how many countries won") + "</h3>" +
    '<div class="tablewrap"><table><thead><tr><th>' + t("الدورة", "Games") + "</th><th>" + t("الموسم", "Season") + "</th><th>" + t("الجدول", "Table") + '</th><th class="num">' + t("دول فازت", "Winning NOCs") + '</th><th class="num">' + t("ميداليات", "Medals") + '</th><th class="num">' + t("رياضيون", "Athletes") + "</th></tr></thead><tbody>" + crows + "</tbody></table></div>" +
    cap(t("«غير منشور» معناها إن الموقع الرسمي نفسه مابينشرش جدول ميداليات للدورة دي؛ البرنامج بيسيبها فراغ ومابيملاهاش.",
      "“Not published” means the official site itself has no medal table for that Games; the app leaves it as a gap and does not fill it.")) + ex("table:coverage") + "</div>";
  return h;
}

function metricLabel(m) {
  return m === "g" ? t("ذهب", "Gold") : m === "s" ? t("فضة", "Silver") : m === "b" ? t("برونز", "Bronze") :
    m === "t" ? t("المجموع", "Total") : m === "rank" ? t("الترتيب", "Rank") : t("النسبة من ميداليات الدورة", "Share of the Games' medals");
}
function viewSeries() {
  var eds = edsOf(state.season);
  var noc = state.noc;
  var pts = [], labels = [], rows = "";
  eds.forEach(function (e, i) {
    labels.push(String(e.y));
    var r = row(e.slug, noc);
    var v = null;
    if (hasTable(e.slug)) {
      if (state.metric === "rank") v = r ? rankOf(e.slug, noc) : null;
      else if (state.metric === "share") v = r ? share(e.slug, noc) : 0;
      else v = r ? r[state.metric] : 0;
    }
    pts.push([i, v]);
    rows += "<tr><td>" + esc(edName(e.slug)) + '</td><td class="num">' + (v === null ? "—" : state.metric === "share" ? pct(v, 2) : fmt(v)) + "</td>" +
      "<td>" + (hasTable(e.slug) ? (r ? t("فازت", "won") : t("شاركت بلا ميدالية", "competed, no medal")) : t("لا يوجد جدول منشور", "no published table")) + "</td></tr>";
  });
  var h = "<h2>" + t("مسار ", "Path of ") + esc(nname(noc)) + " " + t("عبر الدورات", "across the Games") + "</h2>" +
    '<p class="lede">' + t("اختار الدولة والمقياس والموسم، وشوف كل دورة برقمها. الغياب عن جدول دورة معناه صفر ميدالية، إلا لو مافيش جدول منشور أصلاً.",
      "Pick the country, the measure and the season, and see every Games with its number. Absence from a table means zero medals, unless no table is published at all.") + "</p>" + ex("screen:series");
  h += '<div class="card tight"><div class="controls">' +
    '<label class="ctl"><span>' + t("الدولة", "Country") + '</span><select id="nocSel">' +
    FOCUS.concat(Object.keys(NOCS).filter(function (c) { return FOCUS.indexOf(c) < 0 && !isSpecial(c); }).sort(function (a, b) { return nname(a).localeCompare(nname(b)); }))
      .map(function (c) { return '<option value="' + c + '"' + (c === noc ? " selected" : "") + ">" + esc(nname(c)) + " (" + c + ")</option>"; }).join("") + "</select></label>" +
    '<label class="ctl"><span>' + t("المقياس", "Measure") + '</span><select id="metSel">' +
    ["t", "g", "s", "b", "rank", "share"].map(function (m) { return '<option value="' + m + '"' + (m === state.metric ? " selected" : "") + ">" + metricLabel(m) + "</option>"; }).join("") + "</select></label>" +
    '<label class="ctl"><span>' + t("الموسم", "Season") + '</span><select id="seaSel">' +
    [["S", t("صيف", "Summer")], ["W", t("شتاء", "Winter")], ["A", t("الاثنان", "Both")]].map(function (p) { return '<option value="' + p[0] + '"' + (p[0] === state.season ? " selected" : "") + ">" + p[1] + "</option>"; }).join("") + "</select></label>" +
    "</div>" + exrow(ex("ctl:noc") + ex("ctl:metric") + ex("ctl:season")) + "</div>";
  h += '<div class="card"><h3>' + esc(nname(noc)) + " — " + metricLabel(state.metric) + "</h3>" +
    '<div class="chartwrap">' + svgLine([{ label: nname(noc), color: COLORS[0], pts: pts }], { labels: labels, h: 300, zero: state.metric !== "rank", aria: metricLabel(state.metric) }) + "</div>" +
    cap(t("كل نقطة دورة. في مقياس الترتيب، الرقم الأصغر أعلى في الجدول، فانتبه لاتجاه المحور.",
      "Each dot is a Games. On the rank measure a smaller number is higher in the table, so watch the axis direction.")) + ex("chart:series") + "</div>";
  h += '<div class="card"><h3>' + t("الجدول الكامل", "The full table") + '</h3><div class="tablewrap"><table><thead><tr><th>' + t("الدورة", "Games") + '</th><th class="num">' + metricLabel(state.metric) + "</th><th>" + t("الحالة", "Status") + "</th></tr></thead><tbody>" + rows + "</tbody></table></div>" +
    '<div class="ctl-notes"><button type="button" class="dl" data-csv="series">' + t("تنزيل الجدول CSV", "Download the table as CSV") + "</button></div>" + ex("table:series") + ex("ctl:csv") + "</div>";
  return h;
}

function viewCompare() {
  var slug = state.edition;
  var rows = (MED[slug] || []).slice().sort(function (a, b) { return b[1] - a[1] || b[2] - a[2] || b[3] - a[3]; });
  var top = rows.slice(0, 15);
  var h = "<h2>" + t("مقارنة الدول", "Comparing countries") + "</h2>" +
    '<p class="lede">' + t("ترتيب كل الدول في دورة واحدة تختارها، وجدول يقارن دولاً مختارة عبر كل الدورات.",
      "The full ranking at one Games you choose, and a table comparing selected countries across all Games.") + "</p>" + ex("screen:compare");
  h += '<div class="card tight"><div class="controls"><label class="ctl"><span>' + t("الدورة", "Games") + '</span><select id="edSel">' +
    ALLED.filter(function (e) { return hasTable(e.slug); }).sort(function (a, b) { return b.y - a.y; })
      .map(function (e) { return '<option value="' + e.slug + '"' + (e.slug === slug ? " selected" : "") + ">" + esc(edName(e.slug)) + " — " + esc(seasonName(e.s)) + "</option>"; }).join("") +
    "</select></label></div>" + exrow(ex("ctl:edition")) + "</div>";
  h += '<div class="card"><h3>' + esc(edName(slug)) + ": " + t("أول ١٥ دولة", "top 15") + "</h3>" +
    svgBarH(top.map(function (r) { return { label: nname(r[0]), value: r[1] + r[2] + r[3], color: FOCUS.indexOf(r[0]) >= 0 ? "#a67c00" : COLORS[0], note: t("ذهب " + r[1] + " · مجموع " + (r[1] + r[2] + r[3]), "gold " + r[1] + " · total " + (r[1] + r[2] + r[3])) }; }), { aria: t("ترتيب الدورة", "Games ranking") }) +
    cap(t("الدول الملوّنة بالذهبي هي دول المنطقة المتابَعة في البرنامج.", "Gold bars are the focus countries the app follows.")) + ex("chart:compare") + "</div>";
  var trows = rows.map(function (r) {
    var sp = isSpecial(r[0]);
    return "<tr" + (r[0] === "EGY" ? ' class="hi"' : "") + '><td class="num">' + rankOf(slug, r[0]) + "</td><td>" + nocPill(r[0]) + '</td><td class="num">' + r[1] + '</td><td class="num">' + r[2] + '</td><td class="num">' + r[3] + '</td><td class="num"><b>' + (r[1] + r[2] + r[3]) + '</b></td><td class="num">' + pct(share(slug, r[0]), 2) + "</td></tr>";
  }).join("");
  h += '<div class="card"><h3>' + t("الترتيب الكامل", "The full ranking") + '</h3><div class="tablewrap"><table><thead><tr><th class="num">' + t("الترتيب", "Rank") + "</th><th>" + t("الدولة", "Country") + '</th><th class="num">' + t("ذهب", "G") + '</th><th class="num">' + t("فضة", "S") + '</th><th class="num">' + t("برونز", "B") + '</th><th class="num">' + t("المجموع", "Total") + '</th><th class="num">' + t("النسبة", "Share") + "</th></tr></thead><tbody>" + trows + "</tbody></table></div>" +
    cap(t("عدد الدول الفائزة: " + rows.length + " · مجموع الميداليات: " + fmt(totalMedals(slug)) + ". الصفوف المعلّمة «ليس دولة» هي فرق مختلطة أو رياضيون محايدون كما نشرها المصدر.",
      "Winning NOCs: " + rows.length + " · medals awarded: " + fmt(totalMedals(slug)) + ". Rows marked “not a country” are mixed teams or neutral athletes as the source published them.")) + ex("table:compare") +
    '<div class="ctl-notes"><button type="button" class="dl" data-csv="compare">' + t("تنزيل الترتيب CSV", "Download the ranking as CSV") + "</button></div>" + ex("ctl:csv") + "</div>";
  /* focus matrix */
  var mh = "<tr><th>" + t("الدولة", "Country") + "</th>" + SUMMER.slice(-12).map(function (e) { return '<th class="num">' + e.y + "</th>"; }).join("") + '<th class="num">' + t("المجموع", "All") + "</th></tr>";
  var mb = FOCUS.map(function (c) {
    var tot = totalOf(c, "S");
    return "<tr" + (c === "EGY" ? ' class="hi"' : "") + "><td>" + nocPill(c) + "</td>" + SUMMER.slice(-12).map(function (e) {
      var r = row(e.slug, c);
      return '<td class="num">' + (hasTable(e.slug) ? (r ? r.t : 0) : "—") + "</td>";
    }).join("") + '<td class="num"><b>' + tot.t + "</b></td></tr>";
  }).join("");
  h += '<div class="card"><h3>' + t("دول المنطقة في آخر ١٢ دورة صيفية", "Focus countries in the last 12 Summer Games") + "</h3>" +
    '<div class="tablewrap"><table><thead>' + mh + "</thead><tbody>" + mb + "</tbody></table></div>" +
    cap(t("كل خلية مجموع ميداليات الدولة في تلك الدورة؛ صفر معناها شاركت ولم تفز. عمود «المجموع» لكل الدورات الصيفية المخزّنة.",
      "Each cell is the country's medal total at that Games; zero means it competed and won none. The “All” column covers every stored Summer Games.")) + ex("table:compare") + "</div>";
  return h;
}

function projSeries(noc, win, rateOverride, horizon) {
  var list = editionsOf(noc, "S");
  var pts = list.map(function (r) { return [r.y, r.t]; });
  var w = pts.slice(-win);
  var fit = linfit(w);
  if (!fit) return null;
  var lastY = pts[pts.length - 1][0];
  var rate = rateOverride === null || rateOverride === undefined ? fit.b : rateOverride;
  var base = pts[pts.length - 1][1];
  var out = [];
  for (var y = lastY + 4; y <= horizon; y += 4) out.push([y, base + rate * (y - lastY)]);
  return { fit: fit, pts: pts, rate: rate, base: base, lastY: lastY, proj: out, w: w };
}
function projEvents(Y) {
  var pts = edsOf("S").filter(function (e) { return e.ev !== null && e.ev !== undefined; }).map(function (e) { return [e.y, e.ev]; });
  var fit = linfit(pts), last = pts[pts.length - 1];
  return { fit: fit, last: last, at: fit.a + fit.b * Y };
}
function medalsPerEventLast() {
  var eds = edsOf("S").filter(function (e) { return hasTable(e.slug) && e.ev; });
  var e = eds[eds.length - 1];
  return { v: totalMedals(e.slug) / e.ev, y: e.y, slug: e.slug };
}
function shareSeries(noc, n) {
  return edsOf("S").filter(function (e) { return hasTable(e.slug); }).slice(-n).map(function (e) {
    return { y: e.y, slug: e.slug, share: share(e.slug, noc) };
  });
}
function viewSimulate() {
  var s = state.sim;
  var p = projSeries(s.noc, s.window, s.rate, s.horizon);
  var h = "<h2>" + t("محاكاة وإسقاط", "Simulation and projection") + "</h2>" +
    '<p class="lede">' + t("كل جزء هنا حساب ظاهر بمعادلته: الجزء المتصل أرقام مقاسة من الجداول الرسمية، والجزء المتقطع حساب البرنامج من معدل تختاره أنت أو من هدف تكتبه. مفيش رقم متقطع واحد منشور في المصدر.",
      "Every block here is arithmetic with its formula shown: solid parts are measured from the official tables, dashed parts are this app's arithmetic from a rate you choose or a target you set. No dashed figure is published in the source.") + "</p>" + ex("screen:simulate");
  h += '<div class="card tight"><div class="controls">' +
    '<label class="ctl"><span>' + t("الدولة", "Country") + '</span><select id="simNoc">' +
    FOCUS.map(function (c) { return '<option value="' + c + '"' + (c === s.noc ? " selected" : "") + ">" + esc(nname(c)) + "</option>"; }).join("") + "</select></label>" +
    '<label class="ctl"><span>' + t("نافذة الاتجاه (دورات)", "Trend window (Games)") + '</span><select id="simWin">' +
    [3, 4, 5, 6, 8, 10].map(function (n) { return '<option value="' + n + '"' + (n === s.window ? " selected" : "") + ">" + n + "</option>"; }).join("") + "</select></label>" +
    '<label class="ctl"><span>' + t("المعدل (ميدالية/دورة)", "Rate (medals per Games)") + '</span><input id="simRate" type="number" step="0.1" value="' + (s.rate === null ? (p ? p.fit.b.toFixed(2) : "0") : s.rate) + '"></label>' +
    '<label class="ctl"><span>' + t("الهدف (ميدالية في الدورة)", "Target (medals at that Games)") + '</span><input id="simTarget" type="number" step="1" min="1" value="' + s.target + '"></label>' +
    '<label class="ctl"><span>' + t("آخر دورة في الإسقاط", "Horizon") + '</span><select id="simHor">' +
    [2028, 2032, 2036].map(function (n) { return '<option value="' + n + '"' + (n === s.horizon ? " selected" : "") + ">" + n + "</option>"; }).join("") + "</select></label>" +
    '<label class="ctl"><span>' + t("الدولة الثانية (سباق)", "Second country (race)") + '</span><select id="simNoc2">' +
    FOCUS.map(function (c) { return '<option value="' + c + '"' + (c === s.noc2 ? " selected" : "") + ">" + esc(nname(c)) + "</option>"; }).join("") + "</select></label>" +
    "</div>" + exrow(ex("ctl:window") + ex("ctl:rate") + ex("ctl:target") + ex("ctl:horizon") + ex("ctl:noc2")) + "</div>";
  if (!p) { h += note(t("لا توجد دورات كافية لهذه الدولة.", "Not enough Games for this country.")); return h; }

  /* ---- 1. the line projection, with its reverse calculation ---- */
  var labels = p.pts.map(function (x) { return String(x[0]); }).concat(p.proj.map(function (x) { return String(x[0]); }));
  var measured = p.pts.map(function (x, i) { return [i, x[1]]; }).concat(p.proj.map(function (x, j) { return [p.pts.length + j, null]; }));
  var projected = p.pts.map(function (x, i) { return [i, i === p.pts.length - 1 ? x[1] : null]; }).concat(p.proj.map(function (x, j) { return [p.pts.length + j, x[1]]; }));
  var lastP = p.proj[p.proj.length - 1];
  var needRate = (s.target - p.base) / ((lastP[0] - p.lastY) / 4);
  h += '<div class="card"><h3>' + t("١. الخط: مقاس ثم مُسقَط", "1. The line: measured, then projected") + "</h3>" +
    '<div class="chartwrap">' + svgLine([
      { label: t("مقاس", "Measured"), color: COLORS[0], pts: measured },
      { label: t("إسقاط", "Projection"), color: "#a9551a", pts: projected, dash: true }
    ], { labels: labels, h: 300, zero: true, vline: p.pts.length - 1, vtext: t("آخر رقم مقاس", "last measured") }) + "</div>" +
    cap(t("المعدل المستخدم: " + fmt(p.rate, 2) + " ميدالية في كل دورة. آخر نقطة متصلة هي " + p.base + " ميدالية في " + p.lastY + ".",
      "Rate used: " + fmt(p.rate, 2) + " medals per Games. The last solid point is " + p.base + " medals in " + p.lastY + ".")) + ex("chart:sim") + "</div>";
  var figRows = [
    [t("خط الاتجاه (ميل)", "Trend slope"), fmt(p.fit.b, 3), t("ميدالية/دورة", "medals/Games"), t("محسوب من " + p.w.length + " دورات", "from " + p.w.length + " Games"), "sim.slope"],
    [t("جودة التطابق R²", "Fit quality R²"), fmt(p.fit.r2, 2), "", t("١ = خط مستقيم تماماً", "1 = a perfect straight line"), "sim.r2"],
    [t("آخر رقم مقاس", "Last measured"), fmt(p.base), t("ميدالية", "medals"), p.lastY + " · " + esc(edName(editionsOf(s.noc, "S").slice(-1)[0].slug)), "sim.base"]
  ];
  p.proj.forEach(function (x, i) { figRows.push([t("إسقاط " + x[0], "Projection " + x[0]), fmt(Math.max(0, x[1]), 1), t("ميدالية", "medals"), t("حساب لا بيانات", "arithmetic, not data"), "sim.p" + (i + 1)]); });
  h += '<div class="card"><h3>' + t("الأرقام والمعادلة", "The figures and the formula") + "</h3>" + figs(figRows) +
    formula("medals(" + p.lastY + ") = " + p.base + "   [measured]\nrate = " + fmt(p.rate, 3) + " medals per Games\nmedals(Y) = " + p.base + " + " + fmt(p.rate, 3) + " × (Y − " + p.lastY + ")\n" +
      p.proj.map(function (x) { return "medals(" + x[0] + ") = " + p.base + " + " + fmt(p.rate, 3) + " × " + (x[0] - p.lastY) + " = " + fmt(Math.max(0, x[1]), 2); }).join("\n") +
      "\nreverse: rate = (target − medals(" + p.lastY + ")) ÷ Games between = (" + s.target + " − " + p.base + ") ÷ " + ((lastP[0] - p.lastY) / 4) + " = " + fmt(needRate, 2)) +
    '<p class="ass">' + t("الافتراض: الاتجاه الخطي في نافذة " + p.w.length + " دورات يستمر كما هو، والدورة القادمة بعد أربع سنوات. لو تغيّر برنامج الإعداد أو عدد المسابقات، الإسقاط يتغير. الأرقام السالبة تُعرض كصفر لأن الميداليات لا تكون سالبة.",
      "Assumption: the straight-line trend over the last " + p.w.length + " Games continues unchanged, with the next Games four years later. If preparation or the number of events changes, the projection changes. Negative results are shown as zero because medals cannot be negative.") + "</p>" +
    '<div class="conc">' + t("لو استمر الاتجاه الحالي، " + nname(s.noc) + " تسجل " + fmt(Math.max(0, lastP[1]), 1) + " ميدالية في " + lastP[0] + ". ده إسقاط حسابي، وليس توقعاً رسمياً ولا التزاماً.",
      "If the current trend holds, " + nname(s.noc) + " reaches " + fmt(Math.max(0, lastP[1]), 1) + " medals in " + lastP[0] + ". That is an arithmetic projection, not an official forecast or a commitment.") + "</div></div>";

  /* ---- 2. reverse calculation from a target ---- */
  var req = (s.target - p.base) / ((lastP[0] - p.lastY) / 4);
  var curPerGames = p.rate;
  h += '<div class="card"><h3>' + t("٢. حساب عكسي من هدف: المعدل المطلوب", "2. Reverse calculation from a target: the rate needed") + "</h3>" +
    figs([
      [t("الهدف", "Target"), fmt(s.target), t("ميدالية", "medals"), String(lastP[0]) + " · " + t("هدف تختاره أنت", "a target you set"), "sim2.target"],
      [t("آخر رقم مقاس", "Last measured"), fmt(p.base), t("ميدالية", "medals"), String(p.lastY), "sim2.base"],
      [t("دورات بينهما", "Games between"), fmt((lastP[0] - p.lastY) / 4), t("دورة", "Games"), "", "sim2.games"],
      [t("المعدل المطلوب", "Rate needed"), fmt(req, 2), t("ميدالية/دورة", "medals/Games"), t("حساب عكسي", "reverse arithmetic"), "sim2.need"],
      [t("المعدل الحالي", "Current rate"), fmt(curPerGames, 2), t("ميدالية/دورة", "medals/Games"), t("مقاس من الاتجاه", "measured from the trend"), "sim2.cur"],
      [t("الفرق المطلوب", "Change needed"), sgn(req - curPerGames, 2), t("ميدالية/دورة", "medals/Games"), "", "sim2.gap"]
    ]) +
    formula("rate_needed = (target − medals(last)) ÷ Games between\n= (" + s.target + " − " + p.base + ") ÷ " + ((lastP[0] - p.lastY) / 4) + " = " + fmt(req, 2) + " medals per Games\n" +
      "at that rate: " + p.base + " + " + fmt(req, 3) + " × " + ((lastP[0] - p.lastY) / 4) + " = " + fmt(p.base + req * ((lastP[0] - p.lastY) / 4), 1) + " medals in " + lastP[0]) +
    '<p class="ass">' + t("الهدف رقم تختاره أنت ولا يمثل التزاماً من أي جهة؛ الحساب يفترض أن الدورات الباقية " + ((lastP[0] - p.lastY) / 4) + " دورات كاملة.",
      "The target is a number you choose and represents no commitment by anyone; the calculation assumes " + ((lastP[0] - p.lastY) / 4) + " full Games remain.") + "</p>" +
    '<div class="conc">' + t("للوصول إلى " + s.target + " ميدالية في " + lastP[0] + " تحتاج " + fmt(req, 2) + " ميدالية في كل دورة، " + (req > curPerGames ? "أي أكثر من المعدل الحالي بـ" + fmt(req - curPerGames, 2) : "أي أقل من المعدل الحالي بـ" + fmt(curPerGames - req, 2)) + ".",
      "Reaching " + s.target + " medals in " + lastP[0] + " needs " + fmt(req, 2) + " medals per Games, " + (req > curPerGames ? "which is " + fmt(req - curPerGames, 2) + " above the current rate" : "which is " + fmt(curPerGames - req, 2) + " below the current rate") + ".") + "</div></div>";

  /* ---- 3. two-country race ---- */
  var b2 = projSeries(s.noc2, s.window, null, s.horizon);
  if (b2 && s.noc2 !== s.noc) {
    var maxY = Math.max(p.lastY, b2.lastY), minY = Math.min(p.pts[0][0], b2.pts[0][0]);
    var years = [];
    for (var yy = minY; yy <= s.horizon; yy += 4) years.push(yy);
    function edSlugOfYear(y, season) { var m = edsOf(season).filter(function (e) { return e.y === y; }); return m.length ? m[0].slug : ""; }
    var seriesA = years.map(function (y, i) {
      var slug = edSlugOfYear(y, "S");
      if (!slug || !hasTable(slug)) return [i, null];
      var r = row(slug, s.noc); return [i, r ? r.t : 0];
    });
    var seriesB = years.map(function (y, i) {
      var slug = edSlugOfYear(y, "S");
      if (!slug || !hasTable(slug)) return [i, null];
      var r = row(slug, s.noc2); return [i, r ? r.t : 0];
    });
    var projA = [], projB = [];
    years.forEach(function (y, i) { projA.push([i, y > p.lastY ? p.base + p.fit.b * (y - p.lastY) : (y === p.lastY ? p.base : null)]); });
    years.forEach(function (y, i) { projB.push([i, y > b2.lastY ? b2.base + b2.fit.b * (y - b2.lastY) : (y === b2.lastY ? b2.base : null)]); });
    var cross = null;
    for (var y2 = maxY; y2 <= s.horizon + 20; y2 += 4) {
      var va = p.base + p.fit.b * (y2 - p.lastY), vb = b2.base + b2.fit.b * (y2 - b2.lastY);
      if (va >= vb && !cross) { cross = { y: y2, va: va, vb: vb }; break; }
    }
    var nowA = p.base, nowB = b2.base;
    h += '<div class="card"><h3>' + t("٣. سباق بلدين بنفس الطريقة", "3. A two-country race on the same method") + "</h3>" +
      '<div class="chartwrap">' + svgLine([
        { label: nname(s.noc) + " " + t("مقاس", "measured"), color: COLORS[0], pts: seriesA },
        { label: nname(s.noc) + " " + t("إسقاط", "projected"), color: COLORS[0], pts: projA, dash: true },
        { label: nname(s.noc2) + " " + t("مقاس", "measured"), color: COLORS[3], pts: seriesB },
        { label: nname(s.noc2) + " " + t("إسقاط", "projected"), color: COLORS[3], pts: projB, dash: true }
      ], { labels: years.map(String), h: 320, zero: true, aria: t("سباق بلدين", "two-country race") }) + "</div>" +
      figs([
        [t(nname(s.noc) + " الآن", nname(s.noc) + " now"), fmt(nowA), t("ميدالية", "medals"), String(p.lastY), "sim3.a_now"],
        [t(nname(s.noc2) + " الآن", nname(s.noc2) + " now"), fmt(nowB), t("ميدالية", "medals"), String(b2.lastY), "sim3.b_now"],
        [t("ميل " + nname(s.noc), nname(s.noc) + " slope"), fmt(p.fit.b * 4, 2), t("ميدالية/دورة", "medals/Games"), "R²=" + fmt(p.fit.r2, 2), "sim3.a_slope"],
        [t("ميل " + nname(s.noc2), nname(s.noc2) + " slope"), fmt(b2.fit.b * 4, 2), t("ميدالية/دورة", "medals/Games"), "R²=" + fmt(b2.fit.r2, 2), "sim3.b_slope"],
        [t("سنة التقاطع", "Crossing year"), cross ? String(cross.y) : t("لا تقاطع", "no crossing"), "", cross ? "" : t("حتى " + (s.horizon + 20), "to " + (s.horizon + 20)), "sim3.cross"]
      ]) +
      formula(nname(s.noc) + "(Y) = " + fmt(nowA) + " + " + fmt(p.fit.b * 4, 2) + " × (Y − " + p.lastY + ") ÷ 4  [medals per Games]\n" +
        nname(s.noc2) + "(Y) = " + fmt(nowB) + " + " + fmt(b2.fit.b * 4, 2) + " × (Y − " + b2.lastY + ") ÷ 4  [medals per Games]\n" +
        "crossing: " + (cross ? cross.y + " → " + fmt(cross.va, 1) + " = " + fmt(cross.vb, 1) : "none before " + (s.horizon + 20))) +
      '<p class="ass">' + t("الخطان مستقيمان، ولا يعرفان تغيير برنامج ولا غياباً ولا قرار مشاركة. سنة التقاطع نتيجة الحساب لا نتيجة متوقعة.",
        "Both lines are straight and know nothing of programme changes, absences or participation decisions. The crossing year is a result of the arithmetic, not an expectation.") + "</p>" +
      '<div class="conc">' + t(cross ? "بالمعدل الحالي يتقاطع الخطين في " + cross.y + " عند " + fmt(cross.va, 1) + " ميدالية. قبل ذلك تبقى " + nname(s.noc2) + " أعلى." : "بالمعدل الحالي لا يتقاطع الخطين حتى " + (s.horizon + 20) + "، فالفارق الحالي لا يُغلق بنفس المعدل.",
        cross ? "At the current rates the lines meet in " + cross.y + " at " + fmt(cross.va, 1) + " medals; before that " + nname(s.noc2) + " stays ahead." : "At the current rates the lines do not meet before " + (s.horizon + 20) + ", so the present gap does not close at the same rate.") + "</div></div>";
  }

  /* ---- 4. programme share: more events, or a bigger share? ---- */
  var sh = shareSeries(s.noc, 5);
  var meanShare = 0;
  sh.forEach(function (x) { meanShare += x.share; });
  meanShare = meanShare / sh.length;
  var ev = projEvents(s.horizon), mpe = medalsPerEventLast();
  var gamesMedals = ev.at * mpe.v;
  var projByShare = gamesMedals * meanShare / 100;
  var shareNeeded = 100 * s.target / gamesMedals;
  h += '<div class="card"><h3>' + t("٤. برنامج أكبر أم نصيب أكبر؟", "4. A bigger programme, or a bigger share?") + "</h3>" +
    figs([
      [t("نصيب " + nname(s.noc) + " (متوسط ٥ دورات)", nname(s.noc) + " share (5-Games mean)"), pct(meanShare, 2), "", t("مقاس", "measured"), "sim4.share"],
      [t("مسابقات " + s.horizon + " (إسقاط)", "Events in " + s.horizon + " (projected)"), fmt(ev.at, 0), t("مسابقة", "events"), t("حساب لا بيانات", "arithmetic, not data"), "sim4.events"],
      [t("ميداليات لكل مسابقة", "Medals per event"), fmt(mpe.v, 2), "", String(mpe.y) + " · " + t("مقاس", "measured"), "sim4.mpe"],
      [t("ميداليات " + s.horizon + " (إسقاط)", "Medals in " + s.horizon + " (projected)"), fmt(gamesMedals, 0), t("ميدالية", "medals"), t("حساب", "arithmetic"), "sim4.gamesmedals"],
      [t("حصاد " + nname(s.noc) + " بنفس النصيب", nname(s.noc) + " at that share"), fmt(projByShare, 1), t("ميدالية", "medals"), t("إسقاط", "projected"), "sim4.proj"],
      [t("النصيب المطلوب للهدف", "Share needed for the target"), pct(shareNeeded, 2), "", t("حساب عكسي", "reverse arithmetic"), "sim4.need"]
    ]) +
    formula("share = " + nname(s.noc) + " medals ÷ Games medals, mean of last 5 = " + fmt(meanShare, 2) + "%\n" +
      "events(" + s.horizon + ") = " + fmt(ev.fit.a, 1) + " + " + fmt(ev.fit.b, 3) + " × " + s.horizon + " = " + fmt(ev.at, 1) + "\n" +
      "medals(" + s.horizon + ") = events × medals per event = " + fmt(ev.at, 1) + " × " + fmt(mpe.v, 2) + " = " + fmt(gamesMedals, 1) + "\n" +
      nname(s.noc) + "(Y) = share × medals(Y) = " + fmt(meanShare, 2) + "% × " + fmt(gamesMedals, 1) + " = " + fmt(projByShare, 1) + "\n" +
      "reverse: share = target ÷ medals(" + s.horizon + ") = " + s.target + " ÷ " + fmt(gamesMedals, 1) + " = " + fmt(shareNeeded, 2) + "%") +
    '<p class="ass">' + t("هذا الحساب يفصل مصدرين للنمو: برنامج أكبر (مسابقات أكثر) ونصيب أكبر. يفترض أن عدد المسابقات يستمر خطياً، وأن ميداليات كل مسابقة تبقى عند مستوى آخر دورة.",
      "This calculation separates two sources of growth: a bigger programme (more events) and a bigger share. It assumes the event count continues linearly and that medals per event stay at the latest Games' level.") + "</p>" +
    '<div class="conc">' + t("لو بقي نصيب " + nname(s.noc) + " عند " + pct(meanShare, 2) + "، فحصاد " + s.horizon + " يقارب " + fmt(projByShare, 1) + " ميدالية، والوصول إلى " + s.target + " يحتاج نصيباً " + pct(shareNeeded, 2) + ".",
      "If " + nname(s.noc) + "'s share stays at " + pct(meanShare, 2) + ", the " + s.horizon + " haul is about " + fmt(projByShare, 1) + " medals, and reaching " + s.target + " needs a share of " + pct(shareNeeded, 2) + ".") + "</div></div>";

  /* ---- 5. scenario ladder ---- */
  var scen = [
    { k: t("ثبات", "Flat"), r: 0, d: t("لا تغيّر عن آخر رقم مقاس", "no change on the last measured figure") },
    { k: t("استمرار المعدل", "Current rate"), r: p.rate, d: t("ميل نافذة " + p.w.length + " دورات", "the " + p.w.length + "-Games slope") },
    { k: t("ميدالية إضافية كل دورة", "One extra per Games"), r: p.rate + 1, d: t("تحسّن منتظم بمقدار واحد", "a steady gain of one") },
    { k: t("ميداليتان إضافيتان", "Two extra per Games"), r: p.rate + 2, d: t("تحسّن منتظم بمقدار اثنين", "a steady gain of two") }
  ];
  var rows = scen.map(function (x, i) {
    var games = (lastP[0] - p.lastY) / 4;
    return [x.k, fmt(Math.max(0, p.base + x.r * (lastP[0] - p.lastY)), 1), t("ميدالية في " + lastP[0], "medals in " + lastP[0]), x.d, "sim5.s" + (i + 1)];
  });
  h += '<div class="card"><h3>' + t("٥. سلّم سيناريوهات", "5. A ladder of scenarios") + "</h3>" + figs(rows) +
    formula("medals(" + lastP[0] + ") = last(" + p.base + ") + rate × " + (lastP[0] - p.lastY) + "\n" +
      scen.map(function (x) { return x.k + ": " + p.base + " + " + fmt(x.r, 2) + " × " + (lastP[0] - p.lastY) + " = " + fmt(Math.max(0, p.base + x.r * (lastP[0] - p.lastY)), 1); }).join("\n")) +
    '<p class="ass">' + t("السيناريوهات حسابية بحتة: كل واحد يفترض معدلاً ثابتاً على مدى الفترة، ولا يفترض أي تغيير في عدد المسابقات.",
      "The scenarios are purely arithmetic: each assumes a constant rate over the period and no change in the number of events.") + "</p>" +
    '<div class="conc">' + t("الفارق بين الثبات واستمرار المعدل " + fmt(Math.abs(Math.max(0, p.base + p.rate * (lastP[0] - p.lastY)) - p.base), 1) + " ميدالية في " + lastP[0] + "، والفارق بين استمرار المعدل وميدالية إضافية كل دورة " + fmt(Math.abs(p.rate * (lastP[0] - p.lastY) - (p.rate + 1) * (lastP[0] - p.lastY)), 1) + ".",
      "The gap between flat and the current rate is " + fmt(Math.abs(Math.max(0, p.base + p.rate * (lastP[0] - p.lastY)) - p.base), 1) + " medals in " + lastP[0] + ", and between the current rate and one extra per Games " + fmt(Math.abs(p.rate * (lastP[0] - p.lastY) - (p.rate + 1) * (lastP[0] - p.lastY)), 1) + ".") + "</div></div>";
  return h;
}
