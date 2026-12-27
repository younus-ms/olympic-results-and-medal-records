/* ============================================================================
   09b-ana-s4b.js — section 4 continued: streaks, debuts, single-Games swings.
   ========================================================================== */
AN("records", "أطول سلسلة دورات بميدالية على الأقل", "The longest run of Games with a medal",
  "أطول سلسلة دورات صيفية متتالية فازت فيها دولة بميدالية واحدة على الأقل، وعدد الدول التي بلغتها.",
  "The longest run of consecutive Summer Games where one country won at least one medal, and how many countries reached it.",
  ["لكل دولة، بيرتّب دوراتها الفائزة ويتحقق هل كل دورة تفصلها عن التالية ٤ سنوات بالظبط، ويحسب أطول سلسلة.",
   "For each country it orders its winning Games, checks that each is exactly four years after the previous one, and takes the longest run."],
  ["زي ما تحسب أطول سلسلة مواسم متتالية خد فيها فريق جائزة، مش عدد الجوائز كلها.",
   "Like counting a team's longest run of consecutive seasons with a trophy, not how many trophies it has."],
  ["السلسلة الطويلة أصعب من الحصاد الكبير: معناها استمرار لا قفزة، والسلسلة القصيرة معناها انقطاعات.",
   "A long run is harder than a big haul: it means continuity rather than a spike, and a short run means interruptions."],
  function () {
    var best = 0, holders = [], startY = null;
    Object.keys(MED).length; /* keeps the shape explicit */
    var per = {};
    withTable("S").forEach(function (e) { MED[e.slug].forEach(function (r) { (per[r[0]] = per[r[0]] || []).push(e.y); }); });
    Object.keys(per).forEach(function (c) {
      var ys = per[c].sort(function (a, b) { return a - b; }), run = 1, bs = ys[0], mx = 1, bstart = ys[0];
      for (var i = 1; i < ys.length; i++) {
        if (ys[i] - ys[i - 1] === 4) { run++; } else { run = 1; bs = ys[i]; }
        if (run > mx) { mx = run; bstart = bs; }
      }
      if (mx > best) { best = mx; holders = [c]; startY = bstart; }
      else if (mx === best) holders.push(c);
    });
    return {
      figs: [[t("أطول سلسلة", "Longest run"), fmt(best), t("دورة متتالية", "consecutive Games"), t("من " + startY + " حتى ٢٠٢٤", "from " + startY + " to 2024"), "run_max"],
        [t("عدد الدول", "Countries at that run"), fmt(holders.length), t("دولة", "NOCs"), "", "run_holders"],
        [t("مثال", "Example"), holders.slice(0, 4).join(" · "), "", t("كود الدولة", "NOC codes"), "run_ex"]],
      f: "run = longest k where y(i+1) − y(i) = 4 for k consecutive winning Games\nmax run = " + best + " Games from " + startY + ", reached by " + holders.length + " NOCs",
      as: t("السلسلة تُقاس على الدورات الصيفية فقط، والفجوة السياسية (مثل مقاطعة ١٩٨٠ أو ١٩٨٤) تقطع السلسلة بلا أن تعني تراجعاً في المستوى.",
        "The run is measured on Summer Games only, and a political absence (the 1980 or 1984 boycotts, for instance) breaks a run without meaning a fall in level."),
      cn: t("أطول سلسلة هي " + best + " دورة صيفية متتالية، تبدأ من " + startY + "، وبلغتها " + holders.length + " دولة. أي انقطاع لدورة واحدة يصفّر العدّاد.",
        "The longest run is " + best + " consecutive Summer Games starting in " + startY + ", reached by " + holders.length + " NOCs. A single missed Games resets the count.")
    };
  });

AN("records", "عقود أول ميدالية: إمتى دخلت الدول للجدول؟", "Decades of first medals: when countries entered the table",
  "توزيع سنوات أول ميدالية لكل دولة على العقود، وأكثر عقد استقبل دولاً جديدة.",
  "The distribution of each country's first medal year across decades, and the decade that admitted the most new countries.",
  ["بيحدد لكل دولة أول سنة ظهرت فيها في أي جدول ميداليات، ويجمّع السنوات في عقود.",
   "It finds each country's first year in any medal table and groups those years into decades."],
  ["زي ما تجمّع تواريخ أول ظهور لمجموعة لاعبين في البطولة وتشوف في أي عقد دخل أكثرهم.",
   "Like grouping the debut dates of a group of players and seeing which decade admitted most of them."],
  ["التوزيع بيوضح إن دخول الدول للجدول جاء في موجات، وموجة كبيرة بعد ١٩٩٠ مع الدول الجديدة.",
   "The distribution shows countries entered the table in waves, with a large wave after 1990 as new states appeared."],
  function () {
    var first = {}, dec = {}, best = null;
    ALLED.forEach(function (e) {
      if (!hasTable(e.slug)) return;
      MED[e.slug].forEach(function (r) { if (!first[r[0]] || e.y < first[r[0]]) first[r[0]] = e.y; });
    });
    Object.keys(first).forEach(function (c) { var d = Math.floor(first[c] / 10) * 10; dec[d] = (dec[d] || 0) + 1; });
    Object.keys(dec).forEach(function (d) { if (!best || dec[d] > best.n) best = { d: Number(d), n: dec[d] }; });
    var after90 = 0;
    Object.keys(first).forEach(function (c) { if (first[c] >= 1990) after90++; });
    return {
      figs: [[t("دول لها ميدالية", "Countries with a medal"), fmt(Object.keys(first).length), t("دولة", "NOCs"), "", "dec_n"],
        [t("أكثر عقد", "Busiest decade"), fmt(best.n), t("دولة", "NOCs"), best.d + "s", "dec_best"],
        [t("دخلت بعد ١٩٩٠", "Entered after 1990"), fmt(after90), t("دولة", "NOCs"), "", "dec_after90"],
        [t("نصيب ما بعد ١٩٩٠", "Share after 1990"), pct(100 * after90 / Object.keys(first).length), "", "", "dec_after90pct"]],
      f: "first-medal year per NOC → decade bucket\nbusiest = " + best.d + "s with " + best.n + " NOCs\nentered ≥1990 = " + after90 + " of " + Object.keys(first).length,
      as: t("سنة أول ميدالية تعتمد على الجدول المنشور؛ ١٩٠٠ و١٩٠٤ بلا جدول، فأي ميدالية فيهما لا تظهر هنا.",
        "The first-medal year depends on published tables; 1900 and 1904 have none, so a medal won there would not appear here."),
      cn: t("أكثر عقد استقبل دولاً جديدة هو " + best.d + "s بـ" + best.n + " دولة، و" + after90 + " دولة (" + pct(100 * after90 / Object.keys(first).length) + ") دخلت الجدول بعد ١٩٩٠.",
        "The busiest decade is the " + best.d + "s with " + best.n + " new NOCs, and " + after90 + " countries (" + pct(100 * after90 / Object.keys(first).length) + ") entered the table after 1990.")
    };
  });

AN("records", "أكبر قفزة في دورة واحدة لأي دولة", "The biggest single-Games jump by any country",
  "أكبر زيادة في مجموع ميداليات دولة بين دورتين صيفيتين متتاليتين، على مستوى البيانات كلها.",
  "The largest rise in a country's medal total between consecutive Summer Games, across the whole data set.",
  ["بيحسب لكل دولة الفرق بين كل دورتين متتاليتين، ويختار أكبر زيادة موجبة في كل البيانات.",
   "For every country it differences consecutive Games and takes the largest positive change in the whole data set."],
  ["زي ما تلاقي أكبر زيادة في مبيعات متجر بين شهر وشهر على مستوى كل الفروع.",
   "Like finding the largest month-on-month sales jump across every branch."],
  ["القفزة الكبيرة تستاهل سؤال: برنامج جديد؟ استضافة؟ غياب منافسين؟ الرقم يوضح الحجم ولا يفسّر السبب.",
   "A large jump deserves a question: a new programme, hosting, absent rivals? The figure gives the size, not the cause."],
  function () {
    var best = null;
    var per = {};
    withTable("S").forEach(function (e) { MED[e.slug].forEach(function (r) { (per[r[0]] = per[r[0]] || {})[e.y] = r[1] + r[2] + r[3]; }); });
    Object.keys(per).forEach(function (c) {
      var ys = Object.keys(per[c]).map(Number).sort(function (a, b) { return a - b; });
      for (var i = 1; i < ys.length; i++) {
        if (ys[i] - ys[i - 1] !== 4) continue;
        var d = per[c][ys[i]] - per[c][ys[i - 1]];
        if (!best || d > best.d) best = { d: d, c: c, a: ys[i - 1], b: ys[i], va: per[c][ys[i - 1]], vb: per[c][ys[i]] };
      }
    });
    return {
      figs: [[t("أكبر قفزة", "Largest jump"), sgn(best.d), t("ميدالية", "medals"), best.a + " → " + best.b, "bigjump"],
        [t("الدولة", "Country"), best.c, "", esc(nname(best.c)), "bigjump_noc"],
        [t("قبل", "Before"), fmt(best.va), "", String(best.a), "bigjump_a"],
        [t("بعد", "After"), fmt(best.vb), "", String(best.b), "bigjump_b"]],
      f: "max over all NOCs and consecutive Games of medals(t) − medals(t−4)\n= " + best.vb + " − " + best.va + " = " + best.d + " (" + best.c + ", " + best.a + "→" + best.b + ")",
      as: t("المقارنة بين دورتين صيفيتين متتاليتين فقط؛ الدورات غير المتتالية لا تدخل، ولا تُعدّل الأرقام لأي سبب.",
        "Only consecutive Summer Games are compared; non-consecutive ones are excluded and no figure is adjusted for any reason."),
      cn: t("أكبر قفزة في البيانات هي " + sgn(best.d) + " ميدالية لـ" + nname(best.c) + " بين " + best.a + " و" + best.b + "، من " + best.va + " إلى " + best.vb + ".",
        "The largest jump in the data is " + sgn(best.d) + " medals for " + nname(best.c) + " between " + best.a + " and " + best.b + ", from " + best.va + " to " + best.vb + ".")
    };
  });

AN("records", "أكبر هبوط في دورة واحدة لأي دولة", "The biggest single-Games fall by any country",
  "أكبر نقص في مجموع ميداليات دولة بين دورتين صيفيتين متتاليتين.",
  "The largest drop in a country's medal total between consecutive Summer Games.",
  ["نفس طريقة القفزة لكن في الاتجاه السالب: يختار أكبر فرق سالب.",
   "The same method as the jump but in the negative direction: it takes the largest negative difference."],
  ["زي ما تلاقي أكبر انخفاض في إيراد فرع بين شهرين.",
   "Like finding a branch's largest revenue drop between two months."],
  ["الهبوط الحاد غالباً مرتبط بدورة قاطعتها دول أو ببرنامج أصغر، والرقم يوضح الحجم فقط.",
   "A sharp fall often follows a boycotted Games or a smaller programme; the figure gives the size only."],
  function () {
    var best = null, per = {};
    withTable("S").forEach(function (e) { MED[e.slug].forEach(function (r) { (per[r[0]] = per[r[0]] || {})[e.y] = r[1] + r[2] + r[3]; }); });
    Object.keys(per).forEach(function (c) {
      var ys = Object.keys(per[c]).map(Number).sort(function (a, b) { return a - b; });
      for (var i = 1; i < ys.length; i++) {
        if (ys[i] - ys[i - 1] !== 4) continue;
        var d = per[c][ys[i]] - per[c][ys[i - 1]];
        if (!best || d < best.d) best = { d: d, c: c, a: ys[i - 1], b: ys[i], va: per[c][ys[i - 1]], vb: per[c][ys[i]] };
      }
    });
    return {
      figs: [[t("أكبر هبوط", "Largest fall"), sgn(best.d), t("ميدالية", "medals"), best.a + " → " + best.b, "bigfall"],
        [t("الدولة", "Country"), best.c, "", esc(nname(best.c)), "bigfall_noc"],
        [t("قبل", "Before"), fmt(best.va), "", String(best.a), "bigfall_a"],
        [t("بعد", "After"), fmt(best.vb), "", String(best.b), "bigfall_b"]],
      f: "min over all NOCs and consecutive Games of medals(t) − medals(t−4)\n= " + best.vb + " − " + best.va + " = " + best.d + " (" + best.c + ", " + best.a + "→" + best.b + ")",
      as: t("الدورات غير المتتالية مستبعدة، وكذلك أي تعديل على الأرقام المنشورة.",
        "Non-consecutive Games are excluded, as is any adjustment to the published figures."),
      cn: t("أكبر هبوط هو " + sgn(best.d) + " ميدالية لـ" + nname(best.c) + " بين " + best.a + " و" + best.b + "، من " + best.va + " إلى " + best.vb + ".",
        "The largest fall is " + sgn(best.d) + " medals for " + nname(best.c) + " between " + best.a + " and " + best.b + ", from " + best.va + " to " + best.vb + ".")
    };
  });

AN("records", "أكثر ميداليات بلا ذهب", "The most medals without a gold",
  "الدولة التي جمعت أكبر عدد ميداليات من دون أي ذهبية.",
  "The country with the largest medal haul and no gold at all.",
  ["بيجمع ميداليات كل دولة عبر كل الدورات، ويستبعد أي دولة لها ذهبية واحدة، ثم يرتّب الباقي.",
   "It totals each country's medals across all Games, removes any country with a single gold, and ranks the rest."],
  ["زي ما تلاقي لاعب جمع ميداليات كثيرة لكن ولا مرة الأولى.",
   "Like finding an athlete with many medals but never first."],
  ["الرقم بيوضح إن الفوز بميدالية ليس نفس الفوز بالذهب، والفرق بينهما مقياس حقيقي في الجدول.",
   "The figure shows winning a medal is not the same as winning gold, and the gap between them is a real measure in the table."],
  function () {
    var tot = {}, rows = [];
    ALLED.forEach(function (e) { if (!hasTable(e.slug)) return; MED[e.slug].forEach(function (r) { var a = tot[r[0]] = tot[r[0]] || [0, 0, 0, 0]; a[0] += r[1]; a[1] += r[2]; a[2] += r[3]; a[3] += r[1] + r[2] + r[3]; }); });
    Object.keys(tot).forEach(function (c) { if (tot[c][0] === 0) rows.push({ c: c, t: tot[c][3], s: tot[c][1], b: tot[c][2] }); });
    rows.sort(function (a, b) { return b.t - a.t; });
    var top = rows[0];
    var withGold = Object.keys(tot).filter(function (c) { return tot[c][0] > 0; }).length;
    return {
      figs: [[t("أكثر ميداليات بلا ذهب", "Most medals, no gold"), fmt(top.t), t("ميدالية", "medals"), esc(nname(top.c)), "nogold_t"],
        [t("منها فضة", "Of them silver"), fmt(top.s), "", "", "nogold_s"],
        [t("دول بلا ذهب", "NOCs without gold"), fmt(rows.length), t("دولة", "NOCs"), t("من " + Object.keys(tot).length, "of " + Object.keys(tot).length), "nogold_n"],
        [t("دول بذهبية", "NOCs with gold"), fmt(withGold), t("دولة", "NOCs"), "", "nogold_with"]],
      f: "no-gold NOCs = " + rows.length + " of " + Object.keys(tot).length + "\nleader = " + top.c + " with " + top.s + " silver + " + top.b + " bronze = " + top.t,
      as: t("المجموع يجمع الدورات كلها بلا وزن للذهب، والدولة قد تكون فازت بذهب في دورة غير منشورة (١٩٠٠ أو ١٩٠٤).",
        "The total sums every Games without weighting gold, and a country could hold a gold from an unpublished table (1900 or 1904)."),
      cn: t("أكثر ميداليات بلا ذهب هي " + top.t + " لـ" + nname(top.c) + "، و" + rows.length + " دولة من " + Object.keys(tot).length + " فازت بميداليات بلا ذهبية واحدة.",
        "The largest haul without a gold is " + top.t + " by " + nname(top.c) + ", and " + rows.length + " of " + Object.keys(tot).length + " NOCs won medals with no gold at all.")
    };
  });
