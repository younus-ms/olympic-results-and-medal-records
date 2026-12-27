/* ============================================================================
   08c-ana-s3c.js — section 3 continued: crossover between the seasons, the size
   gap between them, and how big a national team is.
   ========================================================================== */
AN("season", "الدول التي تفوز في الصيف والشتاء معاً", "Countries that win in both seasons",
  "عدد الدول التي لها صف في جدول صيفي وجدول شتوي، مقابل الدول التي تفوز في موسم واحد فقط.",
  "How many NOCs appear in both a Summer and a Winter table, against those that win in one season only.",
  ["بيبني قائمتين: دول فازت في أي دورة صيفية، ودول فازت في أي دورة شتوية، ويقارن أحجامهما وتقاطعهما.",
   "It builds two lists, NOCs that won at any Summer Games and NOCs that won at any Winter Games, and compares their sizes and their overlap."],
  ["زي ما تقارن قائمة الفائزين في مسابقة صيفية وأخرى شتوية وتشوف مين بيظهر في الاتنين.",
   "Like comparing the prize lists of a summer competition and a winter one and seeing who appears in both."],
  ["المقارنة بتوضح إن الشتاء عالم شبه منفصل: قاعدة دوله أضيق، والتقاطع مع الصيف محدود.",
   "The comparison shows Winter is close to a separate world: a narrower base of countries, with limited overlap with Summer."],
  function () {
    var s = {}, w = {};
    withTable("S").forEach(function (e) { MED[e.slug].forEach(function (r) { s[r[0]] = 1; }); });
    withTable("W").forEach(function (e) { MED[e.slug].forEach(function (r) { w[r[0]] = 1; }); });
    var ns = Object.keys(s).length, nw = Object.keys(w).length, both = 0;
    Object.keys(w).forEach(function (c) { if (s[c]) both++; });
    var onlyW = nw - both, onlyS = ns - both;
    return {
      figs: [[t("دول فازت صيفاً", "Won in Summer"), fmt(ns), t("دولة", "NOCs"), "", "xover_s"],
        [t("دول فازت شتاءً", "Won in Winter"), fmt(nw), t("دولة", "NOCs"), "", "xover_w"],
        [t("فازت في الاثنين", "Won in both"), fmt(both), t("دولة", "NOCs"), "", "xover_both"],
        [t("شتاء فقط", "Winter only"), fmt(onlyW), t("دولة", "NOCs"), "", "xover_onlyw"],
        [t("نسبة التقاطع", "Overlap share"), pct(100 * both / nw), "", t("من دول الشتاء", "of Winter NOCs"), "xover_pct"]],
      f: "Summer set = " + ns + ", Winter set = " + nw + ", intersection = " + both + "\noverlap = " + both + " ÷ " + nw + " = " + fmt(100 * both / nw, 1) + "%",
      as: t("المجموعتان من جداول الميداليات فقط، فالدولة التي شاركت في الشتاء بلا ميدالية لا تظهر في مجموعة الشتاء.",
        "Both sets come from medal tables only, so a country that competed in Winter without a medal does not appear in the Winter set."),
      cn: t("من " + nw + " دولة فازت شتاءً، " + both + " فقط فازت صيفاً أيضاً (" + pct(100 * both / nw) + ")، و" + onlyW + " دولة لم تفز صيفاً أبداً، مقابل " + ns + " دولة في مجموعة الصيف.",
        "Of the " + nw + " NOCs that won in Winter, only " + both + " also won in Summer (" + pct(100 * both / nw) + "); " + onlyW + " never won in Summer, against " + ns + " NOCs in the Summer set.")
    };
  });

AN("season", "كبر الألعاب الشتوية: من ١٩٢٤ إلى ٢٠٢٢", "The growth of the Winter Games: 1924 to 2022",
  "أول دورة شتوية وآخر دورة: عدد الدول الفائزة والميداليات، ونسبة النمو.",
  "The first and latest Winter Games: winning NOCs and medals, and the growth multiple.",
  ["بيقارن أول جدول شتوي بآخر جدول شتوي في العددين: الدول الفائزة والميداليات، ويحسب مضاعف النمو.",
   "It compares the first Winter table with the latest on both counts, winning NOCs and medals, and computes the growth multiple."],
  ["زي ما تقارن أول نسخة من معرض بآخر نسخة: عدد العارضين وعدد الجوائز.",
   "Like comparing the first edition of a fair with the latest: exhibitors and prizes."],
  ["المضاعف بيوضح إن الشتاء نما بسرعة أكبر من الصيف في نفس الفترة، لكن من قاعدة أصغر بكثير.",
   "The multiple shows Winter grew faster than Summer over the same span, but from a far smaller base."],
  function () {
    var eds = withTable("W"), a = eds[0], b = eds[eds.length - 1];
    var na = nocCount(a.slug), nb = nocCount(b.slug), ma = totalMedals(a.slug), mb = totalMedals(b.slug);
    var ss = withTable("S"), sa = ss[0], sb = ss[ss.length - 1];
    var smA = totalMedals(sa.slug), smB = totalMedals(sb.slug);
    return {
      figs: [[t("الدول الفائزة", "Winning NOCs"), fmt(na) + " → " + fmt(nb), "", a.y + " → " + b.y, "winter_nocs"],
        [t("الميداليات", "Medals"), fmt(ma) + " → " + fmt(mb), "", "", "winter_medals"],
        [t("مضاعف النمو (ميداليات)", "Growth multiple (medals)"), fmt(mb / ma, 2) + "×", "", "", "winter_mult"],
        [t("نفس المضاعف في الصيف", "Same multiple, Summer"), fmt(smB / smA, 2) + "×", "", sa.y + " → " + sb.y, "summer_mult"]],
      f: "Winter medals: " + ma + " (" + a.y + ") → " + mb + " (" + b.y + "), ×" + fmt(mb / ma, 2) + "\nSummer medals: " + smA + " (" + sa.y + ") → " + smB + " (" + sb.y + "), ×" + fmt(smB / smA, 2),
      as: t("الطرفان يفصلهما ٩٨ سنة، وعدد الدورات الشتوية في الفترة أقل من الصيفية، فالمضاعف وصف نمو لا مقارنة مستوى.",
        "The two ends are 98 years apart, and there are fewer Winter Games in that span than Summer ones, so the multiple describes growth, not level."),
      cn: t("ميداليات الشتاء تضاعفت " + fmt(mb / ma, 2) + " مرة بين " + a.y + " و" + b.y + "، مقابل " + fmt(smB / smA, 2) + " مرة في الصيف بين " + sa.y + " و" + sb.y + ". الشتاء نما أسرع، من قاعدة أصغر بكثير.",
        "Winter medals grew " + fmt(mb / ma, 2) + "× between " + a.y + " and " + b.y + ", against " + fmt(smB / smA, 2) + "× for Summer between " + sa.y + " and " + sb.y + ". Winter grew faster, from a much smaller base.")
    };
  });

AN("season", "حجم البعثة: رياضي لكل دولة مشاركة", "Delegation size: athletes per participating country",
  "عدد الرياضيين مقسوماً على عدد الفرق المشاركة، في الصيف والشتاء، أول دورة وآخر دورة.",
  "Athletes divided by participating teams, in Summer and Winter, first Games and latest.",
  ["بيقسم عدد الرياضيين على عدد الفرق المشاركة في نفس الدورة، ويقارن الموسمين.",
   "It divides the athlete count by the number of participating teams at the same Games and compares the two seasons."],
  ["زي ما تقيس متوسط حجم بعثة كل دولة في بطولة، مش عدد الدول فقط.",
   "Like measuring the average size of each country's delegation at a championship, not just how many countries came."],
  ["الرقم بيوضح إن البعثات كبرت مع الوقت في الموسمين، وإن بعثة الشتاء أصغر من الصيفية بنحو النصف.",
   "The figure shows delegations grew over time in both seasons, and that a Winter delegation is roughly half a Summer one."],
  function () {
    function per(slug) { var e = ED[slug]; return e.ath && e.teams ? e.ath / e.teams : null; }
    var ss = withTable("S"), ww = withTable("W");
    var s0 = ss[0], s1 = ss[ss.length - 1], w0 = ww[0], w1 = ww[ww.length - 1];
    return {
      figs: [[t("الصيف أول دورة", "Summer, first"), fmt(per(s0.slug), 1), t("رياضي/دولة", "athletes/country"), s0.y, "delsize_s0"],
        [t("الصيف آخر دورة", "Summer, latest"), fmt(per(s1.slug), 1), t("رياضي/دولة", "athletes/country"), s1.y, "delsize_s1"],
        [t("الشتاء أول دورة", "Winter, first"), fmt(per(w0.slug), 1), t("رياضي/دولة", "athletes/country"), w0.y, "delsize_w0"],
        [t("الشتاء آخر دورة", "Winter, latest"), fmt(per(w1.slug), 1), t("رياضي/دولة", "athletes/country"), w1.y, "delsize_w1"],
        [t("نسبة الشتاء إلى الصيف", "Winter ÷ Summer"), pct(100 * per(w1.slug) / per(s1.slug)), "", t("آخر دورة لكل موسم", "latest of each"), "delsize_ratio"]],
      f: "per country = athletes ÷ teams\nSummer " + s1.y + ": " + ED[s1.slug].ath + " ÷ " + ED[s1.slug].teams + " = " + fmt(per(s1.slug), 2) + "\nWinter " + w1.y + ": " + ED[w1.slug].ath + " ÷ " + ED[w1.slug].teams + " = " + fmt(per(w1.slug), 2),
      as: t("عدد الفرق كما ينشره المصدر، ويشمل الفرق المختلطة والرياضيين المحايدين حين تظهر.",
        "Team counts are as the source publishes them, including mixed teams and neutral athletes where they appear."),
      cn: t("متوسط البعثة في آخر دورة صيفية " + fmt(per(s1.slug), 1) + " رياضي لكل دولة، وفي آخر دورة شتوية " + fmt(per(w1.slug), 1) + "، أي " + pct(100 * per(w1.slug) / per(s1.slug)) + " من الصيفي.",
        "The latest Summer delegation averages " + fmt(per(s1.slug), 1) + " athletes per country, the latest Winter one " + fmt(per(w1.slug), 1) + ", or " + pct(100 * per(w1.slug) / per(s1.slug)) + " of the Summer figure.")
    };
  });
