/* ============================================================================
   07e-ana-s2c.js — section 2 continued (correlation, NOC turnover) and the new
   section on spread and competition.
   ========================================================================== */
AN("table", "علاقة عدد المشاركين بعدد الفائزين", "Participants against medallists",
  "معامل ارتباط بين عدد الفرق المشاركة وعدد الدول الفائزة بميدالية، عبر كل الدورات التي فيها رقمان.",
  "The correlation between participating teams and medal-winning NOCs across every Games that publishes both numbers.",
  ["بيقارن عدد الفرق المشاركة (من صفحة الدورة) بعدد صفوف جدول الميداليات، ويحسب معامل ارتباط بيرسون.",
   "It pairs participating teams (from the Games page) with the number of rows in the medal table and computes Pearson's r."],
  ["زي ما تسأل: هل زيادة عدد المشتركين في مسابقة معناها بالضرورة زيادة عدد الفائزين؟",
   "Like asking whether more entrants in a competition necessarily means more winners."],
  ["الارتباط العالي معناه أن حجم المشاركة يفسّر معظم تغيّر عدد الفائزين، فلا تقارن دورتين بعدد فائزين مختلف من غير ما تعرف عدد المشاركين.",
   "A high correlation means the size of the field explains most of the change in winner counts, so never compare two Games' winner counts without the field size."],
  function () {
    var pts = [], lastEd = null;
    ALLED.forEach(function (e) { var tm = teamsOf(e.slug); if (tm && hasTable(e.slug)) { pts.push([tm, nocCount(e.slug)]); lastEd = e; } });
    var r = corr(pts);
    var fit = linfit(pts);
    var b = [pts[pts.length - 1][0], pts[pts.length - 1][1]];
    return {
      figs: [[t("معامل الارتباط r", "Correlation r"), fmt(r, 3), "", t("من −١ إلى +١", "from −1 to +1"), "corr_teams"],
        [t("عدد الدورات", "Games paired"), fmt(pts.length), "", "", "corr_n"],
        [t("الميل", "Slope"), fmt(fit.b, 3), t("دولة فائزة لكل فريق مشارك", "winners per entrant"), "R²=" + fmt(fit.r2, 3), "corr_slope"],
        [t("آخر دورة", "Latest Games"), fmt(b[1]) + " / " + fmt(b[0]), t("فائز / مشارك", "winners / entrants"), esc(edName(lastEd.slug)), "corr_last"]],
      f: "r = Σ(x−x̄)(y−ȳ) ÷ √(Σ(x−x̄)²·Σ(y−ȳ)²) = " + fmt(r, 3) + " over " + pts.length + " Games\nslope = " + fmt(fit.b, 3) + " winners per entrant, R² = " + fmt(fit.r2, 3),
      as: t("الارتباط وصفي ولا يعني سببية: زيادة المشاركين لا تخلق ميداليات، لكن الاثنين ينموان معاً.",
        "The correlation is descriptive, not causal: more entrants do not create medals, but the two grow together."),
      cn: t("الارتباط r = " + fmt(r, 3) + " يعني أن عدد المشاركين يفسّر " + pct(100 * fit.r2, 1) + " من تغيّر عدد الفائزين. آخر دورة: " + b[1] + " فائز من " + b[0] + " مشارك.",
        "r = " + fmt(r, 3) + " means the size of the field explains " + pct(100 * fit.r2, 1) + " of the variation in winner counts. Latest Games: " + b[1] + " winners from " + b[0] + " entrants.")
    };
  });

AN("table", "دخول وخروج الدول من جدول الميداليات", "Countries entering and leaving the medal table",
  "عدد الدول الجديدة والخارجة بين كل دورتين صيفيتين متتاليتين، وأكبر تغيّر في القائمة.",
  "How many NOCs are new and how many drop out between consecutive Summer Games, and the biggest change of list.",
  ["بيقارن قائمة الدول الفائزة في دورة بقائمة الدورة السابقة، ويعدّ الداخلين والخارجين.",
   "It compares the winner list of one Games with the previous Games and counts entrants and dropouts."],
  ["زي ما تقارن قائمة الفائزين بجوائز سنة بقائمة السنة اللي قبلها وتشوف مين جديد ومين غاب.",
   "Like comparing this year's prize list with last year's to see who is new and who dropped out."],
  ["التغيّر الكبير في القائمة غالباً مرتبط بدورة قاطعتها دول؛ الرقم يوضحه بلا تفسير.",
   "A large change of list often follows a boycotted Games; the figure shows it without interpreting."],
  function () {
    var eds = withTable("S"), last = null, worst = null;
    for (var i = 1; i < eds.length; i++) {
      var a = {}, b = {};
      MED[eds[i - 1].slug].forEach(function (r) { a[r[0]] = 1; });
      MED[eds[i].slug].forEach(function (r) { b[r[0]] = 1; });
      var kept = 0, newc = 0, drop = 0;
      Object.keys(b).forEach(function (c) { if (a[c]) kept++; else newc++; });
      Object.keys(a).forEach(function (c) { if (!b[c]) drop++; });
      var rec = { y: eds[i].y, kept: kept, newc: newc, drop: drop, tot: kept + newc + drop };
      last = rec;
      if (!worst || rec.tot > worst.tot) worst = rec;
    }
    return {
      figs: [[t("آخر انتقال", "Latest change"), fmt(last.newc), t("دولة جديدة", "new NOCs"), String(last.y), "persist_new"],
        [t("خرجت", "Dropped"), fmt(last.drop), t("دولة", "NOCs"), "", "persist_drop"],
        [t("استمرت", "Kept"), fmt(last.kept), t("دولة", "NOCs"), "", "persist_kept"],
        [t("أكبر تغيّر", "Biggest churn"), fmt(worst.tot), t("دولة", "NOCs"), String(worst.y), "persist_worst"]],
      f: "kept = |list(t) ∩ list(t−1)|, new = |list(t) \\ list(t−1)|, dropped = |list(t−1) \\ list(t)|\n" + last.y + ": kept " + last.kept + ", new " + last.newc + ", dropped " + last.drop,
      as: t("القوائم مأخوذة من جداول الميداليات فقط؛ الدولة اللي شاركت بلا ميدالية تظهر كخارجة، فالتغيّر ليس تغيّر مشاركة.",
        "The lists come from medal tables only; a country that competed without a medal appears as a dropout, so the change is not a change in participation."),
      cn: t("بين " + (last.y - 4) + " و" + last.y + " دخل " + last.newc + " دولة للجدول وخرج " + last.drop + " واستمر " + last.kept + ". أكبر تغيّر كان في " + worst.y + " بـ" + worst.tot + " دولة متغيّرة.",
        "Between " + (last.y - 4) + " and " + last.y + ", " + last.newc + " NOCs entered the table, " + last.drop + " dropped out and " + last.kept + " stayed. The biggest churn was " + worst.y + " with " + worst.tot + " NOCs changing.")
    };
  });

sec("spread", "التوزيع والمنافسة", "Spread and competition");
T_ends("S", "spread", "gini", giniOf, 1,
  "تفاوت توزيع الميداليات (معامل جيني) في الدورات الصيفية",
  "How unevenly medals are spread (Gini) across Summer Games",
  "لكل دورة، معامل جيني على ميداليات الدول الفائزة: صفر يعني توزيعاً متساوياً تماماً، و١٠٠ يعني دولة واحدة تأخذ كل شيء.",
  "For each Games, the Gini coefficient over the winning NOCs' medals: 0 is a perfectly even split, 100 is one country taking everything.",
  "المعامل بيقيس التوزيع كله مش أعلى دول فقط، لكنه يتأثر بعدد الدول الفائزة نفسها.",
  "The coefficient measures the whole distribution rather than just the top countries, but it is itself affected by how many NOCs won.",
  "لو المعامل نزل بعد قمة، فالميداليات بقيت تنتشر على دول أكثر مقارنة بأشد سنوات التركيز.",
  "If the coefficient falls after a peak, medals are spreading over more countries than in the most concentrated years.",
  function (a, b, hi, lo) {
    return "تفاوت التوزيع انتقل من " + fmt(a[1], 1) + " في " + a[0] + " إلى " + fmt(b[1], 1) + " في " + b[0] + "، وأعلى تركيز " + fmt(hi[1], 1) + " في " + hi[0] + ".";
  },
  function (a, b, hi, lo) {
    return "Spread went from " + fmt(a[1], 1) + " in " + a[0] + " to " + fmt(b[1], 1) + " in " + b[0] + ", with the sharpest concentration of " + fmt(hi[1], 1) + " in " + hi[0] + ".";
  }, t("معامل", "index"), "Gini");

T_ends("S", "spread", "winrate", winRate, 1,
  "نسبة الدول المشاركة التي فازت بميدالية على الأقل",
  "The share of participating countries that won at least one medal",
  "عدد الدول الفائزة مقسوماً على عدد الفرق المشاركة في نفس الدورة، لكل دورة صيفية.",
  "Winning NOCs divided by participating teams at the same Games, for every Summer Games.",
  "الرقم يقارن حجم الجدول بحجم المشاركة، وليس عدد الميداليات بعددها.",
  "The figure compares the size of the winner list with the size of the field, not one medal count with another.",
  "لما النسبة تنزل، معناها إن عدد المشاركين كبر أسرع من عدد الفائزين، فمعظم من يشارك يرجع بلا ميدالية.",
  "When the share falls, the field grew faster than the winner list, so most who take part go home without a medal.",
  function (a, b, hi, lo) {
    return "نسبة الفائزين من المشاركين انتقلت من " + fmt(a[1], 1) + "% في " + a[0] + " إلى " + fmt(b[1], 1) + "% في " + b[0] + "، وأقل نسبة " + fmt(lo[1], 1) + "% في " + lo[0] + ".";
  },
  function (a, b, hi, lo) {
    return "The share of entrants who won a medal went from " + fmt(a[1], 1) + "% in " + a[0] + " to " + fmt(b[1], 1) + "% in " + b[0] + ", bottoming at " + fmt(lo[1], 1) + "% in " + lo[0] + ".";
  }, t("نسبة", "share"), "share");
