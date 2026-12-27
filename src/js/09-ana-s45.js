/* ============================================================================
   09-ana-s45.js — section 4 (records) and section 5 (projection and method).
   ========================================================================== */
sec("records", "أرقام قياسية", "Records and extremes");
function T_extreme(code, secId, kind) {
  var up = kind === "up";
  AN(secId, t((up ? "أكبر قفزة في ميداليات " : "أكبر هبوط في ميداليات ") + nname(code),
      (up ? "The biggest rise in " : "The biggest fall in ") + nname(code) + "'s medals"),
    t("أكبر فرق بين دورة والتي قبلها في سلسلة الدولة.", "The largest difference between one Games and the one before in the country's series."),
    [t("بيحسب الفرق بين كل دورة والتي قبلها ويختار الأكبر في الاتجاه المطلوب.", "It differences consecutive Games and takes the largest in the chosen direction.")],
    [t("زي ما تلاقي أكبر زيادة أو نقص في كشف حساب بين شهر وشهر.", "Like finding the biggest rise or drop between two months in a statement.")],
    [t("السنة اللي فيها القفزة تستاهل سؤال: تغيير برنامج؟ غياب؟ قرار مشاركة؟", "The year of the jump deserves a question: a programme change, an absence, a participation decision?")],
    function () {
      var l = editionsOf(code, "A"), best = null;
      for (var i = 1; i < l.length; i++) { var d = l[i].t - l[i - 1].t; if (!best || (up ? d > best.d : d < best.d)) best = { d: d, a: l[i - 1], b: l[i] }; }
      return {
        figs: [[t("القفزة", "Change"), sgn(best.d), t("ميدالية", "medals"), esc(edName(best.a.slug)) + " → " + esc(edName(best.b.slug)), (up ? "jump_" : "fall_") + code],
          [t("قبل", "Before"), fmt(best.a.t), "", String(best.a.y), (up ? "jumpa_" : "falla_") + code],
          [t("بعد", "After"), fmt(best.b.t), "", String(best.b.y), (up ? "jumpb_" : "fallb_") + code]],
        f: "change = medals(" + best.b.y + ") − medals(" + best.a.y + ") = " + best.b.t + " − " + best.a.t + " = " + best.d,
        as: t("المقارنة بين دورتين متتاليتين للدولة في المصدر، وقد تفصلهما أربع سنوات أو أكثر.",
          "The comparison is between consecutive Games for that country in the source, which may be four or more years apart."),
        cn: t("أكبر " + (up ? "قفزة" : "هبوط") + " هو " + sgn(best.d) + " ميدالية، من " + best.a.y + " إلى " + best.b.y + ".",
          "The largest " + (up ? "rise" : "fall") + " is " + sgn(best.d) + " medals, from " + best.a.y + " to " + best.b.y + ".")
      };
    });
}
T_extreme("EGY", "records", "up");
T_extreme("EGY", "records", "down");
T_extreme("TUR", "records", "up");
T_extreme("RSA", "records", "up");

AN("records", "أكبر حصاد في دورة واحدة", "The largest haul at a single Games",
  "أكبر عدد ميداليات سجلته دولة واحدة في دورة واحدة داخل البيانات المخزّنة.",
  "The largest number of medals one country has won at a single Games in the stored data.",
  [t("بيرتّب كل صفوف كل الجداول بالمجموع ويأخذ الأعلى.", "It sorts every row of every table by total and takes the highest.")],
  [t("زي ما تلاقي أكبر صيد في يوم واحد في سجل صياد.", "Like finding the biggest single-day catch in a fisherman's log.")],
  [t("الرقم القياسي يرتبط غالباً بدورة قاطعتها دول كثيرة، فلازم يتقرا في سياقها.", "The record usually comes from a Games many countries boycotted, so it must be read in context.")],
  function () {
    var best = null;
    Object.keys(MED).forEach(function (slug) {
      MED[slug].forEach(function (r) {
        var tt = r[1] + r[2] + r[3];
        if (!best || tt > best.t) best = { t: tt, code: r[0], slug: slug, g: r[1] };
      });
    });
    return {
      figs: [[t("أكبر حصاد", "Largest haul"), fmt(best.t), t("ميدالية", "medals"), esc(nname(best.code)) + " · " + esc(edName(best.slug)), "max_haul"],
        [t("منها ذهب", "Gold"), fmt(best.g), "", "", "max_haul_g"],
        [t("عدد الدول في تلك الدورة", "NOCs at that Games"), fmt(nocCount(best.slug)), "", t("سياق مهم", "context matters"), "max_haul_nocs"]],
      f: "max over all rows: total = g + s + b = " + best.g + " + … = " + best.t,
      as: t("الرقم منشور كما هو؛ البرنامج لا يعدّله ولا يشرح أسبابه.",
        "The figure is as published; the app neither adjusts it nor explains its causes."),
      cn: t("أكبر حصاد في دورة واحدة هو " + best.t + " ميدالية لـ" + nname(best.code) + " في " + edName(best.slug) + ".",
        "The largest single-Games haul is " + best.t + " medals by " + nname(best.code) + " at " + edName(best.slug) + ".")
    };
  });

AN("records", "أفضل عشر دول في كل الدورات المخزّنة", "The all-time top ten in the stored data",
  "مجموع ميداليات كل دولة عبر كل الجداول المخزّنة، مع تحذير تغيّر أسماء اللجان.",
  "Each country's medal total across every stored table, with a warning about changing NOC identities.",
  [t("بيجمع كل صفوف الدولة عبر كل الدورات ويرتّبهم.", "It sums each country's rows across all Games and ranks them.")],
  [t("زي ما تجمع كل ميداليات نادٍ عبر تاريخه، مع تغيّر اسمه أحياناً.", "Like summing a club's medals over its history, though its name sometimes changed.")],
  [t("الاتحاد السوفيتي وروسيا وألمانيا الشرقية وألمانيا أسماء مختلفة لنفس الجغرافيا، والجمع الخام يخلطها.",
    "USSR, Russia, East Germany and Germany are different names over the same geography, and a raw sum mixes them.")],
  function () {
    var tot = {};
    Object.keys(MED).forEach(function (slug) { MED[slug].forEach(function (r) { tot[r[0]] = (tot[r[0]] || 0) + r[1] + r[2] + r[3]; }); });
    var top = Object.keys(tot).sort(function (a, b) { return tot[b] - tot[a]; }).slice(0, 10);
    return {
      figs: [[t("المتصدر", "Leader"), top[0], t("ميدالية: " + fmt(tot[top[0]]), "medals: " + fmt(tot[top[0]])), esc(nname(top[0])), "alltime_top"],
        [t("العاشر", "Tenth"), top[9], t("ميدالية: " + fmt(tot[top[9]]), "medals: " + fmt(tot[top[9]])), esc(nname(top[9])), "alltime_10"],
        [t("مصر", "Egypt"), fmt(tot["EGY"] || 0), t("ميدالية", "medals"), t("ترتيبها في القائمة الكاملة", "her place in the full list"), "alltime_egy"]],
      f: "total(code) = Σ over all Games of (g + s + b)\nleader = " + top[0] + " = " + tot[top[0]],
      as: t("الجمع الخام لا يوحّد الدول التي تغيّر اسمها أو تفككت؛ الأرقام هنا كما ينشرها المصدر لكل كود على حدة.",
        "The raw sum does not merge countries that changed name or broke up; figures are per published code."),
      cn: t("المتصدر في البيانات المخزّنة هو " + nname(top[0]) + " بـ" + fmt(tot[top[0]]) + " ميدالية، ومصر بـ" + fmt(tot["EGY"] || 0) + " ميدالية.",
        "The leader in the stored data is " + nname(top[0]) + " with " + fmt(tot[top[0]]) + " medals, and Egypt with " + fmt(tot["EGY"] || 0) + ".")
    };
  });

AN("records", "أول ميدالية لكل دولة من دول المنطقة", "First medal for each focus country",
  "أول دورة ظهرت فيها كل دولة من دول المنطقة في جدول الميداليات.",
  "The first Games each focus country appears in a medal table.",
  [t("لكل دولة، أول دورة فيها صف لها في أي جدول مخزّن.", "For each country, the first Games with a row in any stored table.")],
  [t("زي ما تسجل سنة أول جائزة في سيرة كل لاعب.", "Like recording the year of the first prize in each player's career.")],
  [t("ترتيب البدايات بيوضح إن بعض الدول بدأت متأخرة، فمقارنة المجاميع وحدها ظالمة.",
    "The order of firsts shows some countries started later, so comparing totals alone is unfair.")],
  function () {
    var rows = FOCUS.map(function (c) {
      var l = editionsOf(c, "A");
      return { c: c, y: l.length ? l[0].y : null, t: totalOf(c, "A").t };
    }).filter(function (r) { return r.y !== null; }).sort(function (a, b) { return a.y - b.y; });
    return {
      figs: rows.slice(0, 5).map(function (r) { return [nname(r.c), String(r.y), t("أول دورة", "first Games"), t("مجموع " + r.t, "total " + r.t), "first_" + r.c]; }),
      f: rows.map(function (r) { return r.c + " → " + r.y; }).join("\n"),
      as: t("الغياب عن الجدول يعني عدم الفوز بميدالية، لا عدم المشاركة.",
        "Absence from a table means no medal won, not absence from the Games."),
      cn: t("أقدم بداية بين دول المنطقة هي " + nname(rows[0].c) + " سنة " + rows[0].y + "، وأحدثها " + nname(rows[rows.length - 1].c) + " سنة " + rows[rows.length - 1].y + ".",
        "The earliest first medal is " + nname(rows[0].c) + " in " + rows[0].y + ", the latest " + nname(rows[rows.length - 1].c) + " in " + rows[rows.length - 1].y + ".")
    };
  });

AN("records", "نصيب الولايات المتحدة من ميداليات الدورة", "The United States' share of each Games",
  "نسبة ميداليات الولايات المتحدة من مجموع ميداليات كل دورة صيفية.",
  "US medals as a share of each Summer Games' total.",
  [t("بيحسب نصيب الولايات المتحدة في كل دورة صيفية ويقارن أول دورة بآخرها.", "It computes the US share at each Summer Games and compares first with latest.")],
  [t("زي ما تتابع نصيب أكبر لاعب من مجموع الجوائز عبر السنين.", "Like tracking the biggest player's share of all prizes over the years.")],
  [t("النسبة بتوضح هل الهيمنة ثابتة ولا بتتراجع مع دخول دول جديدة.", "The share shows whether dominance is steady or fading as more countries enter.")],
  function () {
    var pts = edsOf("S").filter(function (e) { return hasTable(e.slug); }).map(function (e) { return [e.y, share(e.slug, "USA")]; });
    var a = pts[0], b = pts[pts.length - 1];
    var hi = pts.slice().sort(function (x, y) { return y[1] - x[1]; })[0];
    return {
      figs: [[t("أول دورة", "First Games"), pct(a[1]), "", String(a[0]), "us_first"],
        [t("آخر دورة", "Latest Games"), pct(b[1]), "", String(b[0]), "us_last"],
        [t("أعلى نسبة", "Highest share"), pct(hi[1]), "", String(hi[0]), "us_max"]],
      f: "share = US medals ÷ Games medals\n" + b[0] + ": " + pct(b[1]) + "; " + a[0] + ": " + pct(a[1]),
      as: t("عدد المسابقات والدول تغيّر كثيراً بين الطرفين، فالنسبة تعكس ذلك أيضاً.",
        "The number of events and countries changed a lot between the two ends, and the share reflects that too."),
      cn: t("نصيب الولايات المتحدة انتقل من " + pct(a[1]) + " في " + a[0] + " إلى " + pct(b[1]) + " في " + b[0] + ".",
        "The US share moved from " + pct(a[1]) + " in " + a[0] + " to " + pct(b[1]) + " in " + b[0] + ".")
    };
  });

AN("records", "أصغر دورة في البيانات", "The smallest Games in the data",
  "الدورة التي فيها أقل عدد دول فائزة وأقل عدد ميداليات.",
  "The Games with the fewest winning NOCs and the fewest medals.",
  [t("بيرتّب الدورات بعدد الدول الفائزة ويأخذ الأصغر.", "It ranks Games by winning NOC count and takes the smallest.")],
  [t("زي ما تلاقي أصغر مسابقة في سجل نادٍ.", "Like finding the smallest competition in a club's record.")],
  [t("المقارنة مع الدورات الحديثة غير عادلة، لكنها توضح كيف كبرت الألعاب.", "Comparing it with modern Games is unfair, but it shows how the Games grew.")],
  function () {
    var eds = ALLED.filter(function (e) { return hasTable(e.slug); });
    var small = eds.slice().sort(function (a, b) { return nocCount(a.slug) - nocCount(b.slug); })[0];
    var big = eds.slice().sort(function (a, b) { return nocCount(b.slug) - nocCount(a.slug); })[0];
    return {
      figs: [[t("أصغر دورة", "Smallest Games"), fmt(nocCount(small.slug)), t("دولة", "NOCs"), esc(edName(small.slug)), "small_n"],
        [t("أكبر دورة", "Largest Games"), fmt(nocCount(big.slug)), t("دولة", "NOCs"), esc(edName(big.slug)), "big_n"],
        [t("الفرق", "Difference"), fmt(nocCount(big.slug) - nocCount(small.slug)), t("دولة", "NOCs"), "", "size_gap"]],
      f: "smallest = min NOC count = " + nocCount(small.slug) + " (" + small.y + ")\nlargest = max NOC count = " + nocCount(big.slug) + " (" + big.y + ")",
      as: t("العدد يشمل كل صف في الجدول، بما فيه الفرق المختلطة.",
        "The count includes every row in the table, mixed teams included."),
      cn: t("أصغر دورة هي " + edName(small.slug) + " بـ" + nocCount(small.slug) + " دولة، وأكبرها " + edName(big.slug) + " بـ" + nocCount(big.slug) + ".",
        "The smallest Games is " + edName(small.slug) + " with " + nocCount(small.slug) + " NOCs, the largest " + edName(big.slug) + " with " + nocCount(big.slug) + ".")
    };
  });

AN("records", "ميداليات لكل دولة فائزة", "Medals per winning NOC",
  "متوسط عدد الميداليات لكل دولة فائزة في الدورة — مقياس لكثافة التوزيع.",
  "Average medals per winning NOC at each Games — a measure of how concentrated the table is.",
  [t("بيقسم مجموع ميداليات الدورة على عدد الدول الفائزة فيها.", "It divides the Games' medal total by the number of winning NOCs.")],
  [t("زي ما تقسم كعكة على عدد الضيوف: المتوسط بيقول كام لكل واحد.", "Like dividing a cake among guests: the average says how much each gets.")],
  [t("المتوسط بيرتفع لما الميداليات تتركز في دول أقل.", "The average rises when medals concentrate in fewer countries.")],
  function () {
    var pts = edsOf("S").filter(function (e) { return hasTable(e.slug); }).map(function (e) { return [e.y, totalMedals(e.slug) / nocCount(e.slug)]; });
    var a = pts[0], b = pts[pts.length - 1];
    return {
      figs: [[t("أول دورة", "First Games"), fmt(a[1], 1), t("ميدالية/دولة", "medals/NOC"), String(a[0]), "per_first"],
        [t("آخر دورة", "Latest Games"), fmt(b[1], 1), t("ميدالية/دولة", "medals/NOC"), String(b[0]), "per_last"]],
      f: "avg = " + fmt(totalMedals("paris-2024")) + " ÷ " + nocCount("paris-2024") + " = " + fmt(b[1], 2) + " (2024)",
      as: t("المتوسط يتأثر بعدد المسابقات في الدورة، فالمقارنة بين الدورات تقريبية.",
        "The average is affected by the number of events, so comparing Games is approximate."),
      cn: t("متوسط الميداليات لكل دولة فائزة انتقل من " + fmt(a[1], 1) + " في " + a[0] + " إلى " + fmt(b[1], 1) + " في " + b[0] + ".",
        "Average medals per winning NOC moved from " + fmt(a[1], 1) + " in " + a[0] + " to " + fmt(b[1], 1) + " in " + b[0] + ".")
    };
  });
