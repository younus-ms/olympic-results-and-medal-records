/* ============================================================================
   09c-ana-s4c.js — section 4 continued: gold density, single-Games records,
   repeat hosts, and the biggest table.
   ========================================================================== */
AN("records", "أكثف الدول ذهباً بين من جمع ٢٠ ميدالية أو أكثر", "The most gold-dense country among those with 20+ medals",
  "نسبة الذهب من مجموع الميداليات لكل دولة جمعت ٢٠ ميدالية على الأقل.",
  "Gold as a share of the total for every country with at least 20 medals.",
  ["بيجمع كل ميداليات كل دولة، ويستبعد من قلّ عن ٢٠ ميدالية، ثم يرتّب الباقي بنسبة الذهب.",
   "It totals every country's medals, drops those below 20, then ranks the rest by gold share."],
  ["زي ما تقارن نسبة الأهداف الحاسمة عند لاعبين لهم عدد أهداف متقارب.",
   "Like comparing the decisive-goal rate of two players with a similar number of goals."],
  ["النسبة بتفرّق بين دولة بتجمع ميداليات ودولة بتفوز بالمراكز الأولى، وهو فرق لا يظهر في المجموع.",
   "The share separates a country that collects medals from one that wins top places, a difference the total hides."],
  function () {
    var tot = {};
    ALLED.forEach(function (e) { if (!hasTable(e.slug)) return; MED[e.slug].forEach(function (r) { var a = tot[r[0]] = tot[r[0]] || [0, 0]; a[0] += r[1]; a[1] += r[1] + r[2] + r[3]; }); });
    var rows = Object.keys(tot).filter(function (c) { return tot[c][1] >= 20; })
      .map(function (c) { return { c: c, g: tot[c][0], t: tot[c][1], r: 100 * tot[c][0] / tot[c][1] }; })
      .sort(function (a, b) { return b.r - a.r; });
    var top = rows[0], low = rows[rows.length - 1], eg = rows.filter(function (x) { return x.c === "EGY"; })[0];
    return {
      figs: [[t("الأكثف ذهباً", "Most gold-dense"), pct(top.r), "", esc(nname(top.c)) + " · " + top.g + "/" + top.t, "goldens_top"],
        [t("الأقل ذهباً", "Least gold-dense"), pct(low.r), "", esc(nname(low.c)) + " · " + low.g + "/" + low.t, "goldens_low"],
        [t("دول في المقارنة", "NOCs compared"), fmt(rows.length), "", t("٢٠ ميدالية أو أكثر", "20 medals or more"), "goldens_n"],
        [t("مصر", "Egypt"), eg ? pct(eg.r) : "—", "", eg ? eg.g + "/" + eg.t : "", "goldens_egy"]],
      f: "gold share = Σ gold ÷ Σ medals, for NOCs with Σ medals ≥ 20\ntop = " + top.c + " = " + top.g + " ÷ " + top.t + " = " + fmt(top.r, 1) + "%",
      as: t("عتبة ٢٠ ميدالية اختيار تحليلي لاستبعاد الدول ذات الأعداد الصغيرة؛ تغيير العتبة يغيّر القائمة.",
        "The 20-medal threshold is an analytical choice to drop very small totals; changing it changes the list."),
      cn: t("أكثف الدول ذهباً هي " + nname(top.c) + " بنسبة " + pct(top.r) + " (" + top.g + " من " + top.t + ")، وأقلها " + nname(low.c) + " بـ" + pct(low.r) + ". مصر " + (eg ? pct(eg.r) + " (" + eg.g + " من " + eg.t + ")" : "خارج المقارنة") + ".",
        "The most gold-dense is " + nname(top.c) + " at " + pct(top.r) + " (" + top.g + " of " + top.t + "), the least " + nname(low.c) + " at " + pct(low.r) + ". Egypt: " + (eg ? pct(eg.r) + " (" + eg.g + " of " + eg.t + ")" : "below the threshold") + ".")
    };
  });

AN("records", "أكبر عدد ذهبيات في دورة واحدة", "The most golds at a single Games",
  "أكبر عدد ميداليات ذهبية سجلته دولة واحدة في دورة واحدة، والدورة التي حدث فيها.",
  "The largest number of golds one country has won at a single Games, and where it happened.",
  ["بيمر على كل صفوف كل الجداول ويأخذ أعلى قيمة في عمود الذهب.",
   "It scans every row of every table and takes the highest gold figure."],
  ["زي ما تلاقي أكبر عدد انتصارات لفريق في موسم واحد.",
   "Like finding a team's highest number of wins in one season."],
  ["الرقم القياسي مرتبط بحجم البرنامج وغياب منافسين في تلك الدورة، فلازم يتقرا في سياقه.",
   "The record is tied to the size of that programme and to absent rivals, so it must be read in context."],
  function () {
    var best = null, total = 0;
    Object.keys(MED).forEach(function (slug) {
      MED[slug].forEach(function (r) { if (!best || r[1] > best.g) best = { g: r[1], c: r[0], slug: slug }; });
    });
    ALLED.forEach(function (e) { if (hasTable(e.slug)) total += goldTotal(e.slug); });
    var r = row(best.slug, best.c);
    return {
      figs: [[t("أكبر ذهبيات", "Most golds"), fmt(best.g), t("ذهبية", "golds"), esc(edName(best.slug)), "maxgold"],
        [t("الدولة", "Country"), best.c, "", esc(nname(best.c)), "maxgold_noc"],
        [t("مجموعها في الدورة", "Her total there"), fmt(r.t), t("ميدالية", "medals"), "", "maxgold_tot"],
        [t("ذهب الدورة", "Golds at that Games"), fmt(goldTotal(best.slug)), t("ذهبية", "golds"), t("كل الدول", "all NOCs"), "maxgold_games"]],
      f: "max over all rows of gold\n= " + best.g + " (" + best.c + ", " + best.slug + ")\nher share of that Games' golds = " + best.g + " ÷ " + goldTotal(best.slug) + " = " + fmt(100 * best.g / goldTotal(best.slug), 1) + "%",
      as: t("الأرقام منشورة كما هي؛ البرنامج لا يعدّلها ولا يعوّض غياب أي دولة.",
        "The figures are as published; the app neither adjusts them nor compensates for any country's absence."),
      cn: t("أكبر عدد ذهبيات في دورة واحدة هو " + best.g + " لـ" + nname(best.c) + " في " + edName(best.slug) + "، أي " + pct(100 * best.g / goldTotal(best.slug)) + " من ذهب تلك الدورة.",
        "The most golds at one Games is " + best.g + " by " + nname(best.c) + " at " + edName(best.slug) + ", or " + pct(100 * best.g / goldTotal(best.slug)) + " of that Games' golds.")
    };
  });

AN("records", "المدن التي استضافت أكثر من مرة", "Cities that hosted more than once",
  "عدد المدن التي استضافت دورتين أو أكثر، وأكبر مثال على تكرار الاستضافة.",
  "How many cities hosted two or more Games, and the clearest example of a repeat host.",
  ["بيجمّع الدورات حسب اسم المدينة، ويعدّ المدن التي تكررت، ويقارن حجم ميداليات دوراتها.",
   "It groups Games by city name, counts the repeats, and compares the medal totals of those editions."],
  ["زي ما تلاحظ إن نفس المدينة نظّمت المعرض ثلاث مرات، وتقارن حجم كل نسخة.",
   "Like noticing the same city hosted a fair three times and comparing the size of each edition."],
  ["تكرار الاستضافة بيوضح إن الألعاب مش دايماً بتدوّر على مدن جديدة، وبيكشف مدناً لها تاريخ طويل في التنظيم.",
   "Repeat hosting shows the Games do not always rotate to new cities, and reveals cities with a long organising record."],
  function () {
    var byCity = {}, repeats = [];
    ALLED.forEach(function (e) { (byCity[e.city_en] = byCity[e.city_en] || []).push(e); });
    Object.keys(byCity).forEach(function (c) { if (byCity[c].length > 1) repeats.push({ c: c, list: byCity[c] }); });
    repeats.sort(function (a, b) { return b.list.length - a.list.length || a.c.localeCompare(b.c); });
    var top = repeats[0];
    var bothSeasons = [];
    repeats.forEach(function (r) {
      var ss = {}, ww = 0;
      r.list.forEach(function (e) { if (e.s === "S") ss.S = 1; else ww = 1; });
      if (ss.S && ww) bothSeasons.push(r.c);
    });
    var topMed = 0;
    top.list.forEach(function (e) { if (hasTable(e.slug)) topMed += totalMedals(e.slug); });
    return {
      figs: [[t("مدن مكررة", "Repeat cities"), fmt(repeats.length), t("مدينة", "cities"), t("من " + Object.keys(byCity).length, "of " + Object.keys(byCity).length), "hosts_n"],
        [t("أكثر مدينة", "Most frequent"), fmt(top.list.length), t("دورة", "Games"), esc(top.c), "hosts_top"],
        [t("ميداليات دوراتها", "Medals across her Games"), fmt(topMed), t("ميدالية", "medals"), t("الدورات المنشورة فقط", "published tables only"), "hosts_medals"],
        [t("استضافت الموسمين", "Hosted both seasons"), fmt(bothSeasons.length), t("مدينة", "cities"), bothSeasons.join(" · "), "hosts_both"]],
      f: "repeat cities = count(city with ≥2 Games) = " + repeats.length + " of " + Object.keys(byCity).length + "\nmost frequent = " + top.c + " with " + top.list.length + " Games",
      as: t("التجميع باسم المدينة كما ينشره المصدر؛ مدينتان بنفس الاسم في دولتين ستُعدّان مدينة واحدة، ولم يحدث ذلك في هذه البيانات.",
        "Grouping is by the city name the source publishes; two cities of the same name in different countries would merge, which does not occur in this data."),
      cn: t(repeats.length + " مدينة استضافت أكثر من دورة، وأكثرها " + top.c + " بـ" + top.list.length + " دورات. " + (bothSeasons.length ? "و" + bothSeasons.join(" و") + " استضافت الصيف والشتاء معاً." : "ولا مدينة استضافت الموسمين معاً."),
        repeats.length + " cities hosted more than once, " + top.c + " most often with " + top.list.length + " Games. " + (bothSeasons.length ? bothSeasons.join(" and ") + " hosted both seasons." : "No city hosted both seasons."))
    };
  });

AN("records", "أكبر جدول ميداليات وأصغره", "The largest and smallest medal tables",
  "الدورة التي فيها أكبر عدد دول فائزة، والدورة التي فيها أصغر عدد، والفرق بينهما.",
  "The Games with the most winning NOCs, the fewest, and the difference between them.",
  ["بيعدّ صفوف كل جدول ويأخذ الأكبر والأصغر، ويقارن أيضاً مجموع الميداليات في كل منهما.",
   "It counts the rows of every table, takes the largest and smallest, and compares their medal totals too."],
  ["زي ما تقارن عدد الفائزين في أكبر مسابقة وأصغر مسابقة في سجل واحد.",
   "Like comparing the number of prize winners in the largest and smallest competition in one record."],
  ["الفارق بيوضح كم كبرت الألعاب، وليه المقارنة المباشرة بين دورة قديمة وجديدة غير عادلة.",
   "The gap shows how much the Games grew, and why comparing an old Games with a new one directly is unfair."],
  function () {
    var eds = ALLED.filter(function (e) { return hasTable(e.slug); });
    var big = eds.slice().sort(function (a, b) { return nocCount(b.slug) - nocCount(a.slug); })[0];
    var small = eds.slice().sort(function (a, b) { return nocCount(a.slug) - nocCount(b.slug); })[0];
    return {
      figs: [[t("أكبر جدول", "Largest table"), fmt(nocCount(big.slug)), t("دولة", "NOCs"), esc(edName(big.slug)), "bigtab"],
        [t("أصغر جدول", "Smallest table"), fmt(nocCount(small.slug)), t("دولة", "NOCs"), esc(edName(small.slug)), "smalltab"],
        [t("الفارق", "Difference"), fmt(nocCount(big.slug) - nocCount(small.slug)), t("دولة", "NOCs"), "", "tabs_gap"],
        [t("ميداليات الأكبر", "Medals in the largest"), fmt(totalMedals(big.slug)), t("ميدالية", "medals"), "", "bigtab_medals"]],
      f: "largest = max rows = " + nocCount(big.slug) + " (" + big.y + ")\nsmallest = min rows = " + nocCount(small.slug) + " (" + small.y + ")\nratio = " + fmt(nocCount(big.slug) / nocCount(small.slug), 2) + "×",
      as: t("عدد الصفوف يشمل الفرق المختلطة والرياضيين المحايدين، وهم ليسوا دولاً.",
        "The row count includes mixed teams and neutral athletes, which are not countries."),
      cn: t("أكبر جدول فيه " + nocCount(big.slug) + " دولة (" + edName(big.slug) + ") وأصغره " + nocCount(small.slug) + " (" + edName(small.slug) + ")، أي " + fmt(nocCount(big.slug) / nocCount(small.slug), 1) + " ضعفاً.",
        "The largest table holds " + nocCount(big.slug) + " NOCs (" + edName(big.slug) + "), the smallest " + nocCount(small.slug) + " (" + edName(small.slug) + "), a ratio of " + fmt(nocCount(big.slug) / nocCount(small.slug), 1) + "×.")
    };
  });

AN("records", "أكبر حصاد لدولة من دول المنطقة في دورة واحدة", "The region's best single Games",
  "أكبر عدد ميداليات حققته أي دولة من الدول العشر في دورة واحدة، ومقارنته بحصاد مصر الأفضل.",
  "The largest single-Games haul by any of the ten focus countries, compared with Egypt's own best.",
  ["بيمر على صفوف الدول العشر في كل الجداول ويأخذ أعلى مجموع، ثم يقارنه بأفضل دورة لمصر.",
   "It scans the ten focus countries' rows in every table, takes the highest total, and compares it with Egypt's best Games."],
  ["زي ما تقارن أفضل موسم لفريق في المجموعة بأفضل موسم لفريقك.",
   "Like comparing the group's best season with your own team's best."],
  ["الفرق بيوضح المسافة بين قمة المجموعة وقمة مصر في دورة واحدة، وهو مقياس مختلف عن المجموع الكلي.",
   "The gap shows the distance between the group's peak and Egypt's in a single Games, a different measure from career totals."],
  function () {
    var best = null, egBest = null;
    Object.keys(MED).forEach(function (slug) {
      MED[slug].forEach(function (r) {
        var tt = r[1] + r[2] + r[3];
        if (FOCUS.indexOf(r[0]) >= 0 && (!best || tt > best.t)) best = { t: tt, c: r[0], slug: slug, g: r[1] };
        if (r[0] === "EGY" && (!egBest || tt > egBest.t)) egBest = { t: tt, slug: slug, g: r[1] };
      });
    });
    return {
      figs: [[t("أكبر حصاد في المجموعة", "Group's best"), fmt(best.t), t("ميدالية", "medals"), esc(nname(best.c)) + " · " + esc(edName(best.slug)), "regmax"],
        [t("أفضل حصاد لمصر", "Egypt's best"), fmt(egBest.t), t("ميدالية", "medals"), esc(edName(egBest.slug)), "regmax_egy"],
        [t("الفارق", "Gap"), fmt(best.t - egBest.t), t("ميدالية", "medals"), "", "regmax_gap"],
        [t("نسبة مصر منه", "Egypt as a share"), pct(100 * egBest.t / best.t), "", "", "regmax_pct"]],
      f: "group best = max total over FOCUS rows = " + best.t + " (" + best.c + ", " + best.slug + ")\nEgypt best = " + egBest.t + " (" + egBest.slug + ")\ngap = " + (best.t - egBest.t),
      as: t("المقارنة بين دورتين مختلفتين في السنة وحجم البرنامج، فهي مقارنة حجم حصاد لا مستوى أداء.",
        "The two Games differ in year and programme size, so this compares the size of a haul, not the level of performance."),
      cn: t("أكبر حصاد في المجموعة " + best.t + " ميدالية لـ" + nname(best.c) + " في " + edName(best.slug) + "، مقابل أفضل حصاد لمصر " + egBest.t + " في " + edName(egBest.slug) + "، أي فارق " + (best.t - egBest.t) + ".",
        "The group's best haul is " + best.t + " by " + nname(best.c) + " at " + edName(best.slug) + ", against Egypt's best of " + egBest.t + " at " + edName(egBest.slug) + ", a gap of " + (best.t - egBest.t) + ".")
    };
  });
