/* ============================================================================
   07c-ana-s1c.js — section 1 continued: Egypt's relative position, its decades,
   and its average haul against the region.
   ========================================================================== */
AN("egypt", "موقع مصر النسبي: الترتيب مقابل حجم الجدول", "Egypt's relative place: rank against table size",
  "ترتيب مصر كنسبة من عدد الدول الفائزة في نفس الدورة، في أول دورة وآخر دورة.",
  "Egypt's rank as a share of the winning NOCs at the same Games, first Games and latest.",
  ["بيحوّل الترتيب الخام إلى نسبة مئوية من حجم الجدول، لأن المركز ٢٠ من ٣٠ ليس مثل المركز ٢٠ من ٩٠.",
   "It turns the raw rank into a percentile of the table size, because 20th of 30 is not 20th of 90."],
  ["زي ما تحوّل ترتيبك في فصل من ٣٠ طالباً إلى نسبة، عشان تقدر تقارنه بفصل من ٩٠.",
   "Like converting your place in a class of 30 into a percentile so it compares with a class of 90."],
  ["الترتيب الخام يتأثر بعدد المشاركين، والنسبة تعزل هذا الأثر وتوضح هل المكانة الحقيقية تحسّنت.",
   "The raw rank is affected by how many countries took part; the percentile removes that and shows whether the real position improved."],
  function () {
    var l = editionsOf("EGY", "A"), a = l[0], b = l[l.length - 1];
    function pctile(x) { var n = tableSize(x.slug); return n > 1 ? 100 * (n - x.rank) / (n - 1) : null; }
    var pa = pctile(a), pb = pctile(b);
    return {
      figs: [[t("مئين أول دورة", "Percentile, first Games"), pct(pa), "", esc(edName(a.slug)) + " · " + a.rank + "/" + tableSize(a.slug), "egy_pct_first"],
        [t("مئين آخر دورة", "Percentile, latest Games"), pct(pb), "", esc(edName(b.slug)) + " · " + b.rank + "/" + tableSize(b.slug), "egy_pct_last"],
        [t("الفرق", "Change"), sgn(pb - pa, 1), t("نقطة مئوية", "points"), "", "egy_pct_chg"]],
      f: "percentile = 100 × (N − rank) ÷ (N − 1)\n" + a.y + ": 100 × (" + tableSize(a.slug) + " − " + a.rank + ") ÷ " + (tableSize(a.slug) - 1) + " = " + fmt(pa, 1) + "%\n" +
        b.y + ": 100 × (" + tableSize(b.slug) + " − " + b.rank + ") ÷ " + (tableSize(b.slug) - 1) + " = " + fmt(pb, 1) + "%",
      as: t("المئين محسوب على الدول الفائزة بميدالية فقط، لا على كل الدول المشاركة، لأن الجدول لا يسرد غير الفائزين.",
        "The percentile is computed over medal-winning NOCs only, not every participant, because the table lists only medallists."),
      cn: t("مصر كانت في المئين " + fmt(pa, 1) + " سنة " + a.y + " وفي المئين " + fmt(pb, 1) + " سنة " + b.y + ": الميداليات زادت، والمكانة النسبية " + (pb < pa ? "تراجعت " + fmt(pa - pb, 1) + " نقطة" : "تقدّمت " + fmt(pb - pa, 1) + " نقطة") + ".",
        "Egypt sat at the " + fmt(pa, 1) + "th percentile in " + a.y + " and the " + fmt(pb, 1) + "th in " + b.y + ": medals rose, while the relative place " + (pb < pa ? "fell " + fmt(pa - pb, 1) + " points" : "rose " + fmt(pb - pa, 1) + " points") + ".")
    };
  });

AN("egypt", "ميداليات مصر بعقد: أي عقد أنتج أكثر؟", "Egypt's medals by decade: which decade produced most?",
  "توزيع ميداليات مصر على العقود الميلادية، وأكثر عقد إنتاجاً.",
  "Egypt's medals grouped by calendar decade, and the most productive decade.",
  ["بيجمّع دورات مصر الفائزة في عقود (١٩٢٠، ١٩٣٠…) ويجمع ميداليات كل عقد.",
   "It groups Egypt's winning Games into decades (1920s, 1930s, …) and totals each decade."],
  ["زي ما تجمع ميداليات لاعب في كل عقد من حياته الرياضية وتشوف أنشط عقد.",
   "Like totalling an athlete's titles by decade of their career and finding the busiest one."],
  ["التوزيع بالعقد بيوضح إن الحصيلة مش موزّعة بالتساوي، وفيه عقود كاملة بلا ميدالية.",
   "The decade split shows the haul is not spread evenly, with whole decades holding none."],
  function () {
    var l = editionsOf("EGY", "A"), dec = {}, best = null, empty = [];
    l.forEach(function (r) { var d = Math.floor(r.y / 10) * 10; dec[d] = (dec[d] || 0) + r.t; });
    Object.keys(dec).forEach(function (d) { if (!best || dec[d] > best.t) best = { d: Number(d), t: dec[d] }; });
    for (var y = 1920; y <= 2020; y += 10) if (!dec[y]) empty.push(y + "s");
    var parts = Object.keys(dec).sort().map(function (d) { return d + "s: " + dec[d]; }).join(" · ");
    return {
      figs: [[t("أكثر عقد", "Best decade"), fmt(best.t), t("ميدالية", "medals"), best.d + "s", "egy_dec_best"],
        [t("عقود بلا ميدالية", "Decades with none"), fmt(empty.length), t("عقد", "decades"), empty.join("، "), "egy_dec_empty"],
        [t("أول عقد", "First decade"), fmt(dec[1920] || 0), t("ميدالية", "medals"), "1920s", "egy_dec_first"]],
      f: "medals(decade) = Σ Egypt totals in that decade\n" + parts,
      as: t("العقد يحتوي عدداً مختلفاً من الدورات (١٩٤٠ فيه دورتان، ٢٠٢٠ فيه دورتان حتى الآن)، فالمجموع الخام يتأثر بعدد الدورات.",
        "A decade holds a different number of Games (the 1940s had two, the 2020s two so far), so the raw total is affected by how many Games fell in it."),
      cn: t("أكثر عقد إنتاجاً هو " + best.d + "s بـ" + best.t + " ميدالية، و" + empty.length + " عقود بين ١٩٢٠ و٢٠٢٩ بلا أي ميدالية لمصر.",
        "The most productive decade is the " + best.d + "s with " + best.t + " medals, and " + empty.length + " decades between 1920 and 2029 hold none at all.")
    };
  });

AN("egypt", "متوسط حصاد الدورة الواحدة: مصر مقابل المنطقة", "Average haul per winning Games: Egypt against the region",
  "متوسط ميداليات مصر في كل دورة فازت فيها، مقابل نفس المتوسط لكل دولة من الدول العشر.",
  "Egypt's average medals at each Games it won any, against the same average for each of the ten focus countries.",
  ["لكل دولة، يقسم مجموع ميدالياتها على عدد دوراتها الفائزة، ثم يرتّب الدول.",
   "For each country it divides the medal total by the number of Games it won at, then ranks them."],
  ["زي ما تقيس متوسط ما يحصده حقل في كل موسم، مش مجموع كل السنين.",
   "Like measuring what a field yields in an average season, not over all years."],
  ["المجموع الكلي يفضّل الدولة القديمة في اللعبة؛ المتوسط يقارن كثافة الحصاد في الدورة الواحدة.",
   "A career total favours the older country in the sport; the average compares the size of a single haul."],
  function () {
    var rows = FOCUS.map(function (c) {
      var l = editionsOf(c, "A"), tot = 0;
      l.forEach(function (r) { tot += r.t; });
      return { c: c, t: tot, n: l.length, avg: l.length ? tot / l.length : 0 };
    }).filter(function (x) { return x.n > 0; }).sort(function (a, b) { return b.avg - a.avg; });
    var eg = rows.filter(function (x) { return x.c === "EGY"; })[0];
    var rank = rows.indexOf(eg) + 1;
    var all = 0; rows.forEach(function (x) { all += x.avg; });
    return {
      figs: [[t("متوسط مصر", "Egypt's average"), fmt(eg.avg, 2), t("ميدالية/دورة", "medals/Games"), t("من " + eg.n + " دورة", "over " + eg.n + " Games"), "egy_avg"],
        [t("أعلى متوسط", "Highest average"), fmt(rows[0].avg, 2), t("ميدالية/دورة", "medals/Games"), esc(nname(rows[0].c)), "egy_avg_top"],
        [t("ترتيب مصر", "Egypt's place"), fmt(rank), t("من " + rows.length, "of " + rows.length), "", "egy_avg_rank"],
        [t("متوسط المجموعة", "Group average"), fmt(all / rows.length, 2), t("ميدالية/دورة", "medals/Games"), "", "egy_avg_grp"]],
      f: "average = total ÷ Games with a medal\nEgypt = " + eg.t + " ÷ " + eg.n + " = " + fmt(eg.avg, 2) + "\ngroup mean of averages = " + fmt(all / rows.length, 2),
      as: t("المتوسط يحسب الدورات الفائزة فقط، فدولة فازت مرة واحدة بميداليات كثيرة تظهر أعلى من دولة منتظمة.",
        "The average uses winning Games only, so a country that won once with many medals can rank above a regular one."),
      cn: t("متوسط مصر " + fmt(eg.avg, 2) + " ميدالية في الدورة الفائزة، مقابل أعلى متوسط " + fmt(rows[0].avg, 2) + " لـ" + nname(rows[0].c) + "، ومتوسط المجموعة " + fmt(all / rows.length, 2) + ".",
        "Egypt averages " + fmt(eg.avg, 2) + " medals per winning Games, against a top average of " + fmt(rows[0].avg, 2) + " for " + nname(rows[0].c) + " and a group mean of " + fmt(all / rows.length, 2) + ".")
    };
  });
