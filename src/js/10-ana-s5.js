/* ============================================================================
   10-ana-s5.js — section 5: projection, sensitivity and method audit.
   ========================================================================== */
sec("forward", "الإسقاط والمنهج", "Projection and method");
function T_proj(code, win, secId, titleAr, titleEn) {
  AN(secId, titleAr, titleEn,
    t("إسقاط خطي من آخر " + win + " دورات صيفية إلى ٢٠٢٨، منفصلاً عن الأرقام المقاسة.",
      "A straight-line projection from the last " + win + " Summer Games to 2028, kept separate from measured figures."),
    [t("بياخد آخر " + win + " نقطة مقاسة، يحسب خط الانحدار، ويمد الخط لأربع سنوات قادمة.",
      "It takes the last " + win + " measured points, fits a line, and extends it four years.")],
    [t("زي ما تمد خط قلم على ورق بمعدل المسافة اللي قطعتها في آخر شوية خطوات.",
      "Like extending a pen line using the pace of your last few steps.")],
    [t("الإسقاط بيقول أين نكون لو استمر المعدل، ومش وعداً ولا توقعاً رسمياً.",
      "The projection says where we land if the rate holds; it is not a promise or an official forecast.")],
    function () {
      var p = projSeries(code, win, null, 2028);
      var out = p.proj[0];
      return {
        figs: [[t("آخر رقم مقاس", "Last measured"), fmt(p.base), t("ميدالية", "medals"), String(p.lastY), "proj_" + code + "_base"],
          [t("الميل", "Slope"), fmt(p.fit.b, 3), t("ميدالية/دورة", "medals/Games"), "R²=" + fmt(p.fit.r2, 2), "proj_" + code + "_slope"],
          [t("إسقاط ٢٠٢٨", "Projection 2028"), fmt(Math.max(0, out[1]), 1), t("ميدالية", "medals"), t("حساب لا بيانات", "arithmetic, not data"), "proj_" + code + "_2028"]],
        f: "medals(Y) = " + p.base + " + " + fmt(p.fit.b, 3) + " × (Y − " + p.lastY + ")\nmedals(2028) = " + p.base + " + " + fmt(p.fit.b, 3) + " × " + (2028 - p.lastY) + " = " + fmt(Math.max(0, out[1]), 2),
        as: t("الاتجاه الخطي يفترض أن ما حدث في آخر " + win + " دورات يستمر بنفس المعدل، وأن البرنامج الأولمبي لا يتغير.",
          "The straight line assumes the last " + win + " Games repeat at the same rate and that the Olympic programme does not change."),
        cn: t("لو استمر المعدل، " + nname(code) + " تسجل " + fmt(Math.max(0, out[1]), 1) + " ميدالية في ٢٠٢٨. الرقم حساب وليس بياناً رسمياً.",
          "If the rate holds, " + nname(code) + " reaches " + fmt(Math.max(0, out[1]), 1) + " medals in 2028. The figure is arithmetic, not an official statement.")
      };
    });
}
T_proj("EGY", 5, "forward", "إسقاط ميداليات مصر إلى ٢٠٢٨", "Projecting Egypt's medals to 2028");

AN("forward", "حساسية الإسقاط لنافذة الاتجاه", "How sensitive the projection is to the window",
  "نفس الدولة بنافذتين مختلفتين: ٣ دورات و١٠ دورات، والفرق بين الإسقاطين.",
  "The same country with two windows, 3 Games and 10 Games, and the difference between the two projections.",
  [t("بيحسب الإسقاط مرتين بنافذتين ويقارن النتيجة.", "It computes the projection twice with two windows and compares.")],
  [t("زي ما تحسب متوسط آخر ثلاث مباريات ومتوسط آخر عشر، وتلاقي فرقاً.",
    "Like averaging your last three matches and your last ten and finding a difference.")],
  [t("لو النتيجتين بعيدتين، فالإسقاط هش ولازم يتقرا بحذر.", "If the two results are far apart, the projection is fragile and must be read with care.")],
  function () {
    var a = projSeries("EGY", 3, null, 2028), b = projSeries("EGY", 10, null, 2028);
    var va = Math.max(0, a.proj[0][1]), vb = Math.max(0, b.proj[0][1]);
    return {
      figs: [[t("نافذة ٣ دورات", "3-Games window"), fmt(va, 1), t("ميدالية", "medals"), "R²=" + fmt(a.fit.r2, 2), "sens3"],
        [t("نافذة ١٠ دورات", "10-Games window"), fmt(vb, 1), t("ميدالية", "medals"), "R²=" + fmt(b.fit.r2, 2), "sens10"],
        [t("الفرق", "Difference"), fmt(Math.abs(va - vb), 1), t("ميدالية", "medals"), t("٢٠٢٨", "2028"), "sensdiff"]],
      f: "3-window: slope " + fmt(a.fit.b, 3) + " → 2028 = " + fmt(va, 2) + "\n10-window: slope " + fmt(b.fit.b, 3) + " → 2028 = " + fmt(vb, 2),
      as: t("النافذتان تستخدمان نفس الطريقة على نقاط مختلفة، والفرق مقياس لهشاشة الإسقاط لا خطأ في الحساب.",
        "Both windows use the same method on different points; the difference measures fragility, not a calculation error."),
      cn: t("الإسقاطان يعطيان " + fmt(va, 1) + " و" + fmt(vb, 1) + " ميدالية، أي فرق " + fmt(Math.abs(va - vb), 1) + ". لهذا يُعرض الإسقاط كنطاق لا كرقم واحد.",
        "The two projections give " + fmt(va, 1) + " and " + fmt(vb, 1) + " medals, a difference of " + fmt(Math.abs(va - vb), 1) + ". That is why a projection is shown as a range, not one number.")
    };
  });

AN("forward", "ما تحتاجه مصر لدخول أفضل ٣٠", "What Egypt needs for a top-30 finish",
  "عدد الميداليات التي كانت تكفي للمركز ٣٠ في باريس ٢٠٢٤، والفرق عن رصيد مصر.",
  "The medal count that was enough for 30th place at Paris 2024, and the gap to Egypt's tally.",
  [t("بيرتّب جدول باريس ويأخذ مجموع صاحب المركز ٣٠، ثم يقارنه بمصر.", "It ranks the Paris table, takes the 30th total, and compares it with Egypt's.")],
  [t("زي ما تعرف كام درجة كانت كافية لدخول أول ثلاثين في مسابقة.", "Like knowing how many points were enough to make the top thirty.")],
  [t("الرقم بيدي هدفاً ملموساً بدل الكلام العام عن التحسن.", "The figure gives a concrete target instead of a vague call to improve.")],
  function () {
    var slug = "paris-2024";
    var rows = (MED[slug] || []).slice().sort(function (a, b) { return b[1] - a[1] || b[2] - a[2] || b[3] - a[3]; });
    var r30 = rows[29], eg = row(slug, "EGY");
    return {
      figs: [[t("مجموع المركز ٣٠", "30th-place total"), fmt(r30[1] + r30[2] + r30[3]), t("ميدالية", "medals"), esc(nname(r30[0])), "need30"],
        [t("رصيد مصر", "Egypt's tally"), fmt(eg.t), t("ميدالية", "medals"), t("ترتيب " + rankOf(slug, "EGY"), "rank " + rankOf(slug, "EGY")), "need30_egy"],
        [t("الفارق", "Gap"), fmt(r30[1] + r30[2] + r30[3] - eg.t), t("ميدالية", "medals"), "", "need30_gap"]],
      f: "gap = total(rank 30) − total(EGY) = " + (r30[1] + r30[2] + r30[3]) + " − " + eg.t + " = " + (r30[1] + r30[2] + r30[3] - eg.t),
      as: t("العتبة محسوبة من باريس ٢٠٢٤ فقط؛ عدد المسابقات في ٢٠٢٨ قد يغيّر العتبة.",
        "The threshold is computed from Paris 2024 alone; the 2028 programme may change it."),
      cn: t("كان يكفي " + (r30[1] + r30[2] + r30[3]) + " ميدالية للمركز ٣٠ في باريس، ومصر جمعت " + eg.t + "، أي فارق " + (r30[1] + r30[2] + r30[3] - eg.t) + ".",
        (r30[1] + r30[2] + r30[3]) + " medals were enough for 30th at Paris; Egypt won " + eg.t + ", a gap of " + (r30[1] + r30[2] + r30[3] - eg.t) + ".")
    };
  });

function T_projTrend(key, secId, arT, enT, arU, enU, keyName) {
  AN(secId, arT, enT,
    t("إسقاط خطي للرقم المنشور لكل دورة إلى ٢٠٢٨.", "A straight-line projection of each Games' published figure to 2028."),
    [t("يحسب خط الانحدار على النقاط المتاحة ويمده إلى ٢٠٢٨.", "It fits a line to the available points and extends it to 2028.")],
    [t("زي ما تمد خط بمعدل تغيّر ثابت.", "Like extending a line at a constant rate of change.")],
    [t("يوضح أين يتجه المؤشر، وليس تنبؤاً رسمياً.", "It shows where the measure is heading, not an official prediction.")],
    function () {
      var pts = trends("S", key), fit = linfit(pts), last = pts[pts.length - 1];
      var v = fit.a + fit.b * 2028;
      return {
        figs: [[t("آخر رقم منشور", "Latest published"), fmt(last[1], 0), arU, String(last[0]), keyName + "_last"],
          [t("الميل", "Slope"), fmt(fit.b, 2), t("لكل سنة", "per year"), "R²=" + fmt(fit.r2, 2), keyName + "_slope"],
          [t("إسقاط ٢٠٢٨", "Projection 2028"), fmt(v, 0), arU, t("حساب لا بيانات", "arithmetic, not data"), keyName + "_2028"]],
        f: key + "(2028) = " + fmt(fit.a, 1) + " + " + fmt(fit.b, 3) + " × 2028 = " + fmt(v, 1),
        as: t("يفترض استمرار الاتجاه الخطي وعدم تغيّر البرنامج الأولمبي.",
          "It assumes the straight-line trend continues and the Olympic programme does not change."),
        cn: t("لو استمر الاتجاه، الرقم في ٢٠٢٨ يقارب " + fmt(v, 0) + " " + enU + ".",
          "If the trend holds, the 2028 figure is about " + fmt(v, 0) + " " + enU + ".")
      };
    });
}
T_projTrend("ev", "forward", "إسقاط عدد المسابقات في ٢٠٢٨", "Projecting the number of events in 2028", t("مسابقة", "events"), "events", "pev");
T_projTrend("med_stat", "forward", "إسقاط الميداليات الممنوحة في ٢٠٢٨", "Projecting medals awarded in 2028", t("ميدالية", "medals"), "medals", "pmed");

AN("forward", "جودة الخط: هل المسار خطي أصلاً؟", "Fit quality: is the path even linear?",
  "معامل التحديد R² لخط اتجاه ميداليات مصر في آخر ٥ دورات.",
  "The R² of the trend line for Egypt's medals over the last 5 Games.",
  [t("R² يقيس كم يفسّر الخط المستقيم من تغيّر الأرقام: ١ يعني تطابقاً تاماً، ٠ يعني لا شيء.",
    "R² measures how much of the variation a straight line explains: 1 is a perfect fit, 0 is none.")],
  [t("زي ما تسأل: هل النقط على استقامة واحدة أم مبعثرة؟", "Like asking whether the points lie on one straight line or are scattered.")],
  [t("لو R² منخفض، فالإسقاط الخطي ضعيف ويجب عرضه كنطاق.", "If R² is low, the linear projection is weak and must be shown as a range.")],
  function () {
    var p = projSeries("EGY", 5, null, 2028);
    return {
      figs: [[t("R²", "R²"), fmt(p.fit.r2, 2), "", t("آخر ٥ دورات", "last 5 Games"), "egy_r2"],
        [t("الميل", "Slope"), fmt(p.fit.b, 2), t("ميدالية/دورة", "medals/Games"), "", "egy_slope"],
        [t("عدد النقاط", "Points"), fmt(p.w.length), t("دورة", "Games"), "", "egy_pts"]],
      f: "R² = 1 − SSres/SStot = " + fmt(p.fit.r2, 3) + " over " + p.w.length + " points",
      as: t("R² محسوب على نقاط الدورات التي فازت فيها مصر فقط؛ الدورات بلا ميدالية لا تدخل في هذه النافذة.",
        "R² is computed on the Games where Egypt won medals only; Games with no medal do not enter this window."),
      cn: t("R² = " + fmt(p.fit.r2, 2) + " يعني أن الخط المستقيم يفسّر " + pct(100 * (p.fit.r2 || 0), 0) + " من التغيّر، والباقي تشتت.",
        "R² = " + fmt(p.fit.r2, 2) + " means the line explains " + pct(100 * (p.fit.r2 || 0), 0) + " of the variation; the rest is scatter.")
    };
  });

AN("forward", "سيناريو: ميدالية إضافية كل دورة", "Scenario: one extra medal per Games",
  "ماذا يحدث لو أضافت مصر ميدالية واحدة في كل دورة، مقابل استمرار المعدل الحالي.",
  "What happens if Egypt adds one medal each Games, against the current rate continuing.",
  [t("بيضيف ميدالية واحدة لكل دورة إلى آخر رقم مقاس، ويقارن بالخط الحالي.",
    "It adds one medal per Games to the last measured value and compares with the current line.")],
  [t("زي ما تجرب: لو حسّنت شوية كل مرة، فين توصل؟", "Like trying: if you improve a little each time, where do you land?")],
  [t("الفرق بين السيناريوين بيقول قيمة التحسن المنتظم.", "The gap between the two scenarios shows what steady improvement is worth.")],
  function () {
    var p = projSeries("EGY", 5, null, 2028);
    var scen = p.base + 1 * 1;
    return {
      figs: [[t("الخط الحالي ٢٠٢٨", "Current line 2028"), fmt(Math.max(0, p.proj[0][1]), 1), t("ميدالية", "medals"), "", "scen_base"],
        [t("بميدالية إضافية", "+1 per Games"), fmt(scen, 1), t("ميدالية", "medals"), t("٢٠٢٨", "2028"), "scen_plus"],
        [t("الفرق", "Difference"), fmt(Math.abs(scen - Math.max(0, p.proj[0][1])), 1), t("ميدالية", "medals"), "", "scen_diff"]],
      f: "scenario(2028) = last(" + p.base + ") + 1 = " + scen,
      as: t("سيناريو حسابي بسيط لا نموذج تدريب؛ يفترض أن الزيادة تتحقق مرة واحدة في ٢٠٢٨.",
        "A simple arithmetic scenario, not a training model; it assumes the extra medal arrives once, in 2028."),
      cn: t("ميدالية إضافية واحدة تعني " + fmt(scen, 1) + " في ٢٠٢٨ مقابل " + fmt(Math.max(0, p.proj[0][1]), 1) + " بالخط الحالي.",
        "One extra medal means " + fmt(scen, 1) + " in 2028 against " + fmt(Math.max(0, p.proj[0][1]), 1) + " on the current line.")
    };
  });

AN("forward", "تدقيق التغطية: إيه اللي ناقص في البيانات", "Coverage audit: what the data is missing",
  "عدد الدورات المخزّنة، وعدد التي لها جدول منشور، وعدد التي لها أرقام حضور.",
  "Stored Games, how many have a published table, and how many have participation figures.",
  [t("بيعدّ الدورات ويقارنها بعدد الجداول المنشورة وعدد الأرقام العامة المتاحة.", "It counts Games and compares with published tables and available headline figures.")],
  [t("زي ما تراجع فاتورة: كام بند موجود وكام بند ناقص.", "Like auditing an invoice: how many lines exist and how many are missing.")],
  [t("الشفافية في الناقص أهم من إخفائه.", "Transparency about what is missing matters more than hiding it.")],
  function () {
    var withT = ALLED.filter(function (e) { return hasTable(e.slug); }).length;
    var withA = ALLED.filter(function (e) { return e.ath !== null && e.ath !== undefined; }).length;
    var withM = ALLED.filter(function (e) { return e.med_stat !== null && e.med_stat !== undefined; }).length;
    return {
      figs: [[t("دورات مخزّنة", "Stored Games"), fmt(ALLED.length), "", "", "cov_total"],
        [t("لها جدول ميداليات", "With a medal table"), fmt(withT), "", "", "cov_tables"],
        [t("لها رقم رياضيين", "With athlete counts"), fmt(withA), "", "", "cov_ath"],
        [t("لها رقم ميداليات إجمالي", "With a published medal total"), fmt(withM), "", "", "cov_med"]],
      f: "tables = " + withT + " of " + ALLED.length + "\nathlete counts = " + withA + "\npublished medal totals = " + withM,
      as: t("«ناقص» يعني أن المصدر لا ينشره، لا أن البرنامج أهمله.",
        "“Missing” means the source does not publish it, not that the app ignored it."),
      cn: t(ALLED.length + " دورة مخزّنة، " + withT + " منها بجدول ميداليات منشور، و" + withM + " برقم ميداليات إجمالي منشور.",
        ALLED.length + " Games are stored, " + withT + " with a published medal table and " + withM + " with a published medal total.")
    };
  });

AN("forward", "تدقيق الطريقة: مجموع الجدول مقابل الرقم المنشور", "Method audit: table sums against the published total",
  "مقارنة مجموع صفوف كل جدول بالرقم الإجمالي المنشور في صفحة الدورة نفسها.",
  "Comparing each table's row sum with the total published on the same Games' page.",
  [t("بيجمع كل صفوف الجدول ويقارن بالرقم «Medals» في صفحة الدورة.", "It sums each table's rows and compares with the “Medals” figure on the Games page.")],
  [t("زي ما تطابق مجموع البنود مع الإجمالي المكتوب في أسفل الفاتورة.", "Like matching line items with the total printed at the bottom of a bill.")],
  [t("لو الرقمان اتفقا، فالجدول كامل ولم يُسقط البرنامج صفاً.", "If the two agree, the table is complete and no row was dropped.")],
  function () {
    var checked = 0, bad = [], diffs = [];
    ALLED.forEach(function (e) {
      if (e.med_stat === null || e.med_stat === undefined || !hasTable(e.slug)) return;
      checked++;
      var s = totalMedals(e.slug);
      diffs.push(Math.abs(s - e.med_stat));
      if (s !== e.med_stat) bad.push(e.slug + " " + s + "≠" + e.med_stat);
    });
    var maxd = diffs.length ? Math.max.apply(null, diffs) : 0;
    return {
      figs: [[t("دورات مفحوصة", "Games checked"), fmt(checked), "", "", "audit_n"],
        [t("مطابقة تماماً", "Exact matches"), fmt(checked - bad.length), t("دورة", "Games"), "", "audit_ok"],
        [t("أكبر فرق", "Largest difference"), fmt(maxd), t("ميدالية", "medals"), bad.length ? bad.join(" · ") : t("لا فرق", "none"), "audit_max"]],
      f: "check: Σ(g + s + b) over rows == published Medals\nchecked " + checked + " Games, mismatches " + bad.length + ", max |diff| " + maxd,
      as: t("الفحص متاح فقط للدورات التي تنشر رقماً إجمالياً؛ باقي الدورات لا يمكن فحصها بهذه الطريقة.",
        "The check is possible only where a Games publishes a total; older Games cannot be audited this way."),
      cn: t("من " + checked + " دورة تنشر رقماً إجمالياً، " + (checked - bad.length) + " طابقت تماماً وأكبر فرق " + maxd + " ميدالية.",
        "Of " + checked + " Games that publish a total, " + (checked - bad.length) + " match exactly and the largest difference is " + maxd + " medals.")
    };
  });
