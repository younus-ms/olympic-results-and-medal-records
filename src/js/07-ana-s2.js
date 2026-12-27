/* ============================================================================
   07-ana-s2.js — end of section 1 and section 2 (the medal table itself).
   ========================================================================== */
T_total("KSA", "A", "egypt", "السعودية في الألعاب: ", "Saudi Arabia at the Games: ");
T_total("MAR", "A", "egypt", "المغرب في الألعاب: ", "Morocco at the Games: ");
T_total("JOR", "A", "egypt", "الأردن في الألعاب: ", "Jordan at the Games: ");
T_total("TUR", "A", "egypt", "تركيا في الألعاب: ", "Türkiye at the Games: ");
T_mix("EGY", "egypt");
T_drought("EGY", "egypt");

sec("table", "الجدول العام", "The medal table itself");

function T_trend(season, key, secId, arT, enT, arS, enS, arC, enC, dec) {
  AN(secId, arT, enT, arS, enS,
    [t("بيرتّب الدورات زمنياً ويأخذ الرقم المنشور لكل دورة، ثم يقيس الميل بالانحدار الخطي.", "It orders the Games in time, takes each Games' published figure, and measures the slope by linear fit.")],
    [t("زي ما ترسم طول شيء على سنين وتشوف خط الاتجاه.", "Like plotting something's size over years and reading the trend line.")],
    [t("الاتجاه بيقول هل الظاهرة بتكبر ولا بتستقر، بغض النظر عن دورة واحدة.", "The trend says whether the thing is growing or flattening, beyond any single Games.")],
    function () {
      var pts = trends(season, key), fit = linfit(pts);
      var a = pts[0], b = pts[pts.length - 1];
      return {
        figs: [[t("أول دورة", "First Games"), fmt(a[1], dec), "", String(a[0]), key + "_" + season + "_first"],
          [t("آخر دورة", "Latest Games"), fmt(b[1], dec), "", String(b[0]), key + "_" + season + "_last"],
          [t("التغيّر", "Change"), sgn(b[1] - a[1], dec), "", a[0] + "→" + b[0], key + "_" + season + "_chg"],
          [t("الميل", "Slope"), fmt(fit.b, 2), t("لكل سنة", "per year"), "R²=" + fmt(fit.r2, 2), key + "_" + season + "_slope"]],
        f: "slope = Δvalue ÷ Δyear = (" + fmt(b[1], dec) + " − " + fmt(a[1], dec) + ") ÷ (" + b[0] + " − " + a[0] + ") = " + fmt(fit.b, 3),
        as: t(arC, enC),
        cn: t("من " + a[0] + " إلى " + b[0] + ": " + fmt(a[1], dec) + " ← " + fmt(b[1], dec) + "، بميل " + fmt(fit.b, 2) + " لكل سنة.",
          "From " + a[0] + " to " + b[0] + ": " + fmt(a[1], dec) + " → " + fmt(b[1], dec) + ", a slope of " + fmt(fit.b, 2) + " per year.")
      };
    });
}
T_trend("S", "ev", "table", "عدد المسابقات في كل دورة صيفية", "Events at each Summer Games",
  "نمو عدد المسابقات يفسّر جزءاً من نمو الميداليات، فهو ليس تحسناً في الأداء.",
  "Growth in the number of events explains part of the growth in medals, so it is not a performance gain.",
  "المسابقات من صفحة الدورة الرسمية، ومتاحة لكل الدورات المخزّنة.", "Events come from each Games' official page and are available for every stored edition.", 0);
T_trend("S", "ath", "table", "عدد الرياضيين في كل دورة صيفية", "Athletes at each Summer Games",
  "الرياضيون من صفحة الدورة الرسمية؛ العدد يشمل كل المشاركين لا الفائزين فقط.",
  "Athletes come from each Games' official page; the figure covers all participants, not medallists.",
  "العدد مأخوذ كما هو منشوراً بلا تعديل.", "The figure is used exactly as published.", 0);
T_trend("S", "teams", "table", "عدد الفرق (اللجان) في كل دورة صيفية", "Teams (NOCs) at each Summer Games",
  "الهبوط الحاد في ١٩٨٠ و١٩٨٤ سببه المقاطعات السياسية، والرقم يوضحه بلا تفسير.",
  "The sharp falls in 1980 and 1984 come from the political boycotts, and the figure shows them without interpreting.",
  "عدد الفرق كما ينشره الموقع الرسمي لكل دورة.", "Teams as the official site publishes them for each Games.", 0);

function T_nocs(season, secId) {
  AN(secId, t("عدد الدول الفائزة بميداليات — " + (season === "W" ? "الشتاء" : "الصيف"),
      "How many NOCs won medals — " + (season === "W" ? "Winter" : "Summer")),
    t("عدد الصفوف في جدول كل دورة.", "The number of rows in each Games' table."),
    [t("بيعدّ الصفوف في جدول الميداليات لكل دورة.", "It counts the rows in each Games' medal table.")],
    [t("زي ما تعدّ عدد المتسابقين اللي حصلوا على جائزة في مسابقة.", "Like counting how many competitors got a prize.")],
    [t("زيادة العدد معناها إن الميداليات بتتوزّع على دول أكثر، مش بتتركز.", "A rising count means medals spread over more countries rather than concentrating.")],
    function () {
      var pts = edsOf(season).filter(function (e) { return hasTable(e.slug); }).map(function (e) { return [e.y, nocCount(e.slug)]; });
      var a = pts[0], b = pts[pts.length - 1];
      return {
        figs: [[t("أول دورة", "First Games"), fmt(a[1]), t("دولة", "NOCs"), String(a[0]), "nocs_" + season + "_first"],
          [t("آخر دورة", "Latest Games"), fmt(b[1]), t("دولة", "NOCs"), String(b[0]), "nocs_" + season + "_last"],
          [t("التغيّر", "Change"), sgn(b[1] - a[1]), t("دولة", "NOCs"), "", "nocs_" + season + "_chg"]],
        f: "NOCs(" + b[0] + ") − NOCs(" + a[0] + ") = " + b[1] + " − " + a[1] + " = " + (b[1] - a[1]),
        as: t("العدد يشمل الفرق المختلطة والرياضيين المحايدين كما ينشرها المصدر، وهم ليسوا دولاً.",
          "The count includes mixed teams and neutral athletes as published, and they are not countries."),
        cn: t("من " + a[1] + " دولة في " + a[0] + " إلى " + b[1] + " في " + b[0] + ".",
          "From " + a[1] + " NOCs in " + a[0] + " to " + b[1] + " in " + b[0] + ".")
      };
    });
}
T_nocs("S", "table");
T_nocs("W", "table");

function T_conc(n, secId) {
  AN(secId, t("تركيز الميداليات: نصيب أعلى " + n + " دول", "Medal concentration: the top " + n + "'s share"),
    t("نسبة ميداليات أعلى " + n + " دول من مجموع ميداليات الدورة.", "The top " + n + " countries' medals as a share of the Games total."),
    [t("بيرتّب الدول بالمجموع ويجمع أعلى " + n + " ويقسم على مجموع الدورة.", "It ranks countries by total, adds the top " + n + ", and divides by the Games total.")],
    [t("زي ما تشوف كام في المية من كعكة الحفلة أخدها أول " + n + " ضيوف.", "Like seeing what percentage of the cake the first " + n + " guests took.")],
    [t("كل ما النسبة تزيد، كل ما الميداليات تتركز في دول أقل.", "The higher the share, the more medals concentrate in fewer countries.")],
    function () {
      var pts = edsOf("S").filter(function (e) { return hasTable(e.slug); }).map(function (e) { return [e.y, topShare(e.slug, n)]; });
      var a = pts[0], b = pts[pts.length - 1], last = pts[pts.length - 1];
      return {
        figs: [[t("أول دورة", "First Games"), pct(a[1]), "", String(a[0]), "top" + n + "_first"],
          [t("آخر دورة", "Latest Games"), pct(b[1]), "", String(b[0]), "top" + n + "_last"],
          [t("التغيّر", "Change"), sgn(b[1] - a[1], 1), t("نقطة مئوية", "points"), "", "top" + n + "_chg"]],
        f: "share = Σ medals(top " + n + ") ÷ Σ medals(Games)\n" + b[0] + ": " + pct(b[1]) + " vs " + a[0] + ": " + pct(a[1]),
        as: t("المقارنة بين دورات بعدد مسابقات مختلف، والنسبة تقلّل أثر ذلك لكنها لا تلغيه.",
          "The Games compared have different event programmes; a share reduces that effect but does not remove it."),
        cn: t("نصيب أعلى " + n + " دول في " + b[0] + " هو " + pct(b[1]) + "، مقابل " + pct(a[1]) + " في " + a[0] + ".",
          "The top " + n + " held " + pct(b[1]) + " of medals in " + b[0] + ", against " + pct(a[1]) + " in " + a[0] + ".")
      };
    });
}
T_conc(3, "table");
T_conc(5, "table");

function T_hhi(secId) {
  AN(secId, "مؤشر تركيز الميداليات (HHI)", "The medal concentration index (HHI)",
    t("مؤشر هيرفندال: مجموع مربعات نصيب كل دولة من ميداليات الدورة.", "Herfindahl index: the sum of squared shares of each country's medals at a Games."),
    [t("بيحسب لكل دورة مجموع مربعات الأنصبة، مضروباً في ١٠٠٠٠.", "For each Games it sums the squared shares, multiplied by 10,000.")],
    [t("زي ما تقيس هل الحصص في فصل واحد متساوية ولا واحدة واخدة النص.", "Like measuring whether shares in a class are equal or one student has half.")],
    [t("الرقم بيقيس التوزيع كله، مش أعلى دول فقط.", "The figure measures the whole distribution, not just the top countries.")],
    function () {
      var pts = edsOf("S").filter(function (e) { return hasTable(e.slug); }).map(function (e) { return [e.y, hhi(e.slug)]; });
      var a = pts[0], b = pts[pts.length - 1];
      return {
        figs: [[t("أول دورة", "First Games"), fmt(a[1], 0), "", String(a[0]), "hhi_first"],
          [t("آخر دورة", "Latest Games"), fmt(b[1], 0), "", String(b[0]), "hhi_last"],
          [t("التغيّر", "Change"), sgn(b[1] - a[1], 0), "", t("أقل = توزيع أوسع", "lower = wider spread"), "hhi_chg"]],
        f: "HHI = 10000 × Σ (medals_i ÷ total)²\n" + b[0] + " = " + fmt(b[1], 0) + " vs " + a[0] + " = " + fmt(a[1], 0),
        as: t("HHI يتأثر بعدد الدول الفائزة: عدد أكبر يقلّل الرقم تلقائياً.",
          "HHI is affected by the number of winning NOCs: more NOCs lowers it mechanically."),
        cn: t("التركيز انتقل من " + fmt(a[1], 0) + " في " + a[0] + " إلى " + fmt(b[1], 0) + " في " + b[0] + ".",
          "Concentration moved from " + fmt(a[1], 0) + " in " + a[0] + " to " + fmt(b[1], 0) + " in " + b[0] + ".")
      };
    });
}
T_hhi("table");
