/* ============================================================================
   10b-ana-s5b.js — section 5 continued: reverse calculations and a two-country
   race, all separated from measured figures.
   ========================================================================== */
AN("forward", "حساب عكسي: المعدل المطلوب للوصول إلى ٦٠ ميدالية", "Reverse calculation: the rate needed to reach 60 medals",
  "لو مصر استهدفت ٦٠ ميدالية تراكمية بحلول ٢٠٣٦، إيه المعدل المطلوب في كل دورة، ومقارنته بالمعدل الحالي؟",
  "If Egypt targeted 60 medals in total by 2036, what rate per Games would that need, against the current rate?",
  ["بياخد الرصيد الحالي، ويقسم الفرق إلى الهدف على عدد الدورات الباقية، ثم يقارنه بميل الاتجاه الحالي.",
   "It takes the current total, divides the gap to the target by the Games remaining, and compares that with the current trend slope."],
  ["زي ما تحسب كام محتاج تجمع كل شهر لو عايز توصل لمبلغ معين في تاريخ معين.",
   "Like working out how much you must save each month to reach a set amount by a set date."],
  ["الحساب العكسي بيحوّل هدفاً إلى رقم شهري واضح، ويقول هل المعدل الحالي كافي ولا لازم يتغير.",
   "A reverse calculation turns a target into a clear per-Games number and says whether the current rate suffices."],
  function () {
    var o = totalOf("EGY", "S"), cur = projSeries("EGY", 5, null, 2028);
    var target = 60, horizon = 2036;
    var gamesLeft = Math.round((horizon - cur.lastY) / 4);
    var need = (target - o.t) / gamesLeft;
    return {
      figs: [[t("الرصيد الحالي", "Current total"), fmt(o.t), t("ميدالية", "medals"), "→ " + cur.lastY, "rev_base"],
        [t("الهدف", "Target"), fmt(target), t("ميدالية", "medals"), String(horizon), "rev_target"],
        [t("دورات باقية", "Games remaining"), fmt(gamesLeft), t("دورة", "Games"), cur.lastY + "→" + horizon, "rev_games"],
        [t("المعدل المطلوب", "Rate needed"), fmt(need, 2), t("ميدالية/دورة", "medals/Games"), "", "rev_need"],
        [t("المعدل الحالي", "Current rate"), fmt(cur.fit.b, 2), t("ميدالية/دورة", "medals/Games"), "ميل آخر ٥ دورات", "rev_cur"]],
      f: "need = (target − current) ÷ Games remaining = (" + target + " − " + o.t + ") ÷ " + gamesLeft + " = " + fmt(need, 2) + " medals per Games\ncurrent slope = " + fmt(cur.fit.b, 3) + " per year ≈ " + fmt(cur.fit.b * 4, 2) + " per Games",
      as: t("الهدف ٦٠ رقم اختياري للتوضيح، وليس هدفاً رسمياً. الحساب يفترض ٣ دورات بين ٢٠٢٤ و٢٠٣٦ ولا يغيّر عدد المسابقات.",
        "The target of 60 is an illustrative number, not an official goal. The calculation assumes three Games between 2024 and 2036 and no change in the programme."),
      cn: t("للوصول إلى ٦٠ ميدالية بحلول ٢٠٣٦ تحتاج مصر " + fmt(need, 2) + " ميدالية في كل دورة، مقابل معدل حالي يقارب " + fmt(cur.fit.b * 4, 2) + " لكل دورة. الفرق هو حجم التغيير المطلوب.",
        "Reaching 60 medals by 2036 needs " + fmt(need, 2) + " medals per Games, against a current rate of about " + fmt(cur.fit.b * 4, 2) + " per Games. The difference is the size of the change required.")
    };
  });

AN("forward", "متى تتقاطع مصر وتركيا عند استمرار المعدل؟", "When do Egypt and Türkiye cross if the rates hold?",
  "لو استمر ميل كل من مصر وتركيا في آخر ٥ دورات، في أي سنة يتساوى الرقمان؟",
  "If each country's slope over the last five Games continues, in which year do the two series meet?",
  ["بيحسب خطين: مصر وتركيا، ويمد كلاً منهما دوراً بدور حتى يتقاطعا أو يمر ٦ دورات.",
   "It fits two lines, Egypt and Türkiye, and extends both Games by Games until they meet or six Games pass."],
  ["زي ما تحسب امتى عربيتين بتسيروا بنفس السرعة الحالية هتكونوا في نفس النقطة.",
   "Like working out when two cars at their current speeds would reach the same point."],
  ["لو الخطين لا يتقاطعان في مدى معقول، فالمعدل الحالي لا يغلق الفارق، والفارق الحقيقي هو اللي يستاهل التركيز.",
   "If the lines do not meet within a sensible range, the current rate does not close the gap, and the size of that gap is what matters."],
  function () {
    var a = projSeries("EGY", 5, null, 2052), b = projSeries("TUR", 5, null, 2052);
    var meet = null;
    for (var y = a.lastY; y <= 2052; y += 4) {
      var va = a.base + a.fit.b * (y - a.lastY), vb = b.base + b.fit.b * (y - b.lastY);
      if (va >= vb && !meet) meet = { y: y, va: va, vb: vb };
    }
    var now = { a: a.base, b: b.base };
    return {
      figs: [[t("مصر الآن", "Egypt now"), fmt(now.a), t("ميدالية", "medals"), String(a.lastY), "race_egy"],
        [t("تركيا الآن", "Türkiye now"), fmt(now.b), t("ميدالية", "medals"), String(b.lastY), "race_tur"],
        [t("ميل مصر", "Egypt slope"), fmt(a.fit.b * 4, 2), t("ميدالية/دورة", "medals/Games"), "R²=" + fmt(a.fit.r2, 2), "race_egy_slope"],
        [t("ميل تركيا", "Türkiye slope"), fmt(b.fit.b * 4, 2), t("ميدالية/دورة", "medals/Games"), "R²=" + fmt(b.fit.r2, 2), "race_tur_slope"],
        [t("سنة التقاطع", "Crossing year"), meet ? String(meet.y) : t("لا تقاطع", "no crossing"), "", meet ? "" : t("حتى ٢٠٥٢", "to 2052"), "race_meet"]],
      f: "Egypt(Y) = " + fmt(now.a) + " + " + fmt(a.fit.b * 4, 2) + " × (Y − " + a.lastY + ") ÷ 4\nTürkiye(Y) = " + fmt(now.b) + " + " + fmt(b.fit.b * 4, 2) + " × (Y − " + b.lastY + ") ÷ 4\ncrossing = " + (meet ? meet.y : "none up to 2052"),
      as: t("الخطان مستقيمان ولا يعرفان تغيّر برنامج ولا غياب؛ أي تغيّر حقيقي في أي من البلدين يبطل سنة التقاطع.",
        "Both lines are straight and know nothing of programme changes or absences; any real change in either country voids the crossing year."),
      cn: t(meet ? "بالمعدل الحالي تتقاطع الخطين في " + meet.y + "، حيث تصل مصر إلى " + fmt(meet.va, 1) + " وتركيا إلى " + fmt(meet.vb, 1) + " ميدالية." : "بالمعدل الحالي لا يتقاطع الخطان حتى ٢٠٥٢: مصر عند " + fmt(now.a) + " وتركيا عند " + fmt(now.b) + "، وميل تركيا أكبر.",
        meet ? "At the current rates the lines meet in " + meet.y + ", with Egypt at " + fmt(meet.va, 1) + " and Türkiye at " + fmt(meet.vb, 1) + " medals." : "At the current rates the lines do not meet up to 2052: Egypt stands at " + fmt(now.a) + " and Türkiye at " + fmt(now.b) + ", and Türkiye's slope is steeper.")
    };
  });

T_projTrend("ath", "forward", "إسقاط عدد الرياضيين في ٢٠٢٨", "Projecting the number of athletes in 2028", t("رياضي", "athletes"), "athletes", "path");

AN("forward", "إسقاط عدد الدول الفائزة في ٢٠٢٨", "Projecting the number of winning NOCs in 2028",
  "خط اتجاه على عدد صفوف جدول الميداليات في الدورات الصيفية، ممتداً إلى ٢٠٢٨.",
  "A trend line on the number of rows in the Summer medal tables, extended to 2028.",
  ["بياخد عدد الدول الفائزة في كل دورة صيفية، ويحسب خط انحدار، ويمده إلى ٢٠٢٨.",
   "It takes the winning-NOC count at each Summer Games, fits a line, and extends it to 2028."],
  ["زي ما تمد خط على ورق بمعدل الزيادة اللي حصلت في آخر سنين.",
   "Like extending a line on paper at the rate of increase of recent years."],
  ["الإسقاط بيقول كام دولة متوقعة في جدول ٢٠٢٨ لو استمر المعدل، وده حساب مش بيان.",
   "The projection says how many NOCs to expect in the 2028 table if the rate holds, and that is arithmetic, not data."],
  function () {
    var pts = seriesOf("S", nocCount), fit = linfit(pts), last = pts[pts.length - 1];
    var v = fit.a + fit.b * 2028;
    return {
      figs: [[t("آخر رقم مقاس", "Last measured"), fmt(last[1]), t("دولة", "NOCs"), String(last[0]), "pnocs_last"],
        [t("الميل", "Slope"), fmt(fit.b, 2), t("دولة/سنة", "NOCs/year"), "R²=" + fmt(fit.r2, 2), "pnocs_slope"],
        [t("إسقاط ٢٠٢٨", "Projection 2028"), fmt(v, 0), t("دولة", "NOCs"), t("حساب لا بيانات", "arithmetic, not data"), "pnocs_2028"]],
      f: "NOCs(2028) = " + fmt(fit.a, 1) + " + " + fmt(fit.b, 3) + " × 2028 = " + fmt(v, 1),
      as: t("الخط المستقيم يفترض استمرار المعدل وعدم تغيّر عدد المسابقات أو قواعد التأهل.",
        "The straight line assumes the rate continues and that neither the programme nor qualification rules change."),
      cn: t("لو استمر الاتجاه، جدول ٢٠٢٨ سيحمل نحو " + fmt(v, 0) + " دولة فائزة، مقابل " + last[1] + " في " + last[0] + ".",
        "If the trend holds, the 2028 table will carry about " + fmt(v, 0) + " winning NOCs, against " + last[1] + " in " + last[0] + ".")
    };
  });

AN("forward", "حساسية إسقاط تركيا لنافذة الاتجاه", "How sensitive Türkiye's projection is to the window",
  "نفس طريقة حساسية مصر لكن على تركيا: نافذة ٣ دورات مقابل ١٠.",
  "The same sensitivity test as Egypt's, applied to Türkiye: a 3-Games window against 10.",
  ["بيحسب إسقاط تركيا مرتين بنافذتين ويقارن النتيجتين.",
   "It computes Türkiye's projection twice with two windows and compares."],
  ["زي ما تحسب متوسط آخر ٣ مباريات ومتوسط آخر ١٠، وتشوف الفرق.",
   "Like averaging the last three matches and the last ten and reading the difference."],
  ["لو الفرق كبير، فالإسقاط يعتمد على اختيار النافذة أكثر من اعتماده على البيانات.",
   "If the difference is large, the projection depends on the window chosen more than on the data."],
  function () {
    var a = projSeries("TUR", 3, null, 2028), b = projSeries("TUR", 10, null, 2028);
    var va = Math.max(0, a.proj[0][1]), vb = Math.max(0, b.proj[0][1]);
    return {
      figs: [[t("نافذة ٣", "3-Games window"), fmt(va, 1), t("ميدالية", "medals"), "R²=" + fmt(a.fit.r2, 2), "tsens3"],
        [t("نافذة ١٠", "10-Games window"), fmt(vb, 1), t("ميدالية", "medals"), "R²=" + fmt(b.fit.r2, 2), "tsens10"],
        [t("الفرق", "Difference"), fmt(Math.abs(va - vb), 1), t("ميدالية", "medals"), "", "tsensdiff"]],
      f: "3-window slope " + fmt(a.fit.b, 3) + " → 2028 = " + fmt(va, 2) + "\n10-window slope " + fmt(b.fit.b, 3) + " → 2028 = " + fmt(vb, 2),
      as: t("النافذتان تستخدمان نفس الطريقة على نقاط مختلفة؛ الفرق مقياس هشاشة لا خطأ حساب.",
        "Both windows use the same method on different points; the difference measures fragility, not a calculation error."),
      cn: t("إسقاط تركيا يعطي " + fmt(va, 1) + " بنافذة ٣ و" + fmt(vb, 1) + " بنافذة ١٠، أي فرق " + fmt(Math.abs(va - vb), 1) + " ميدالية يعتمد على اختيار النافذة.",
        "Türkiye's projection gives " + fmt(va, 1) + " with a 3-Games window and " + fmt(vb, 1) + " with 10, a difference of " + fmt(Math.abs(va - vb), 1) + " medals that rests on the window chosen.")
    };
  });
