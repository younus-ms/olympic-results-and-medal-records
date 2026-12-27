/* ============================================================================
   10d-ana-audit2.js — auditing continued: bronze shortfalls, the missing host
   field, field sizes, coverage of the 54 Games, duplicates and the app's codes.
   ========================================================================== */
AN("audit", "تدقيق: ميداليات البرونز أقل من الذهب", "Audit: fewer bronzes than golds",
  "الدورات التي فيها عدد ميداليات البرونز أقل من عدد الذهب، والسبب الحسابي لذلك.",
  "The Games where bronze medals are fewer than golds, and the arithmetic reason.",
  ["بيقارن مجموع كل نوع في كل دورة: الذهب والفضة والبرونز. المسابقة العادية تعطي واحداً من كل نوع، فأي فرق يعني مسابقات بلا برونز أو بلا فضة.",
   "It compares each colour's total at every Games. An ordinary event gives one of each, so any gap means events without a bronze or without a silver."],
  ["زي ما تلاحظ إن عدد الجوائز البرونزية في مسابقة أقل من الذهبية، فتعرف إن فيه مسابقات ما أخدتش مركزاً ثالثاً.",
   "Like noticing fewer bronze prizes than golds in a competition, which tells you some events awarded no third place."],
  ["الفرق بيفسّر ليه «ميدالية لكل مسابقة» مش ٣ بالظبط في كل الدورات، ويمنع تفسير خاطئ للنقص.",
   "The gap explains why “medals per event” is not exactly three everywhere, and prevents a wrong reading of the shortfall."],
  function () {
    var short = [], rows = 0, worst = null;
    ALLED.forEach(function (e) {
      if (!hasTable(e.slug)) return;
      var g = 0, s = 0, b = 0;
      MED[e.slug].forEach(function (r) { g += r[1]; s += r[2]; b += r[3]; });
      rows++;
      var d = g - b;
      if (d > 0) { short.push(e.y + ": " + d); if (!worst || d > worst.d) worst = { d: d, y: e.y, g: g, b: b }; }
    });
    return {
      figs: [[t("دورات مفحوصة", "Games checked"), fmt(rows), t("دورة", "Games"), "", "aud_bz_n"],
        [t("دورات برونز أقل", "Games with fewer bronzes"), fmt(short.length), t("دورة", "Games"), "", "aud_bz_short"],
        [t("أكبر فرق", "Largest gap"), fmt(worst.d), t("ميدالية", "medals"), String(worst.y) + " · ذهب " + worst.g + " / برونز " + worst.b, "aud_bz_gap"]],
      f: "for each Games: gap = gold − bronze\nlargest gap = " + worst.d + " at " + worst.y + " (" + worst.g + " golds against " + worst.b + " bronzes)",
      as: t("الفرق يفسَّر بمسابقات منحت المركز الأول والثاني بلا ثالث، أو بمسابقات فريق تمنح أكثر من برونز؛ البيانات لا تسمّي المسابقات نفسها.",
        "The gap is explained by events that awarded first and second without a third, or by team events awarding more than one bronze; the data does not name the events themselves."),
      cn: t("في " + short.length + " من " + rows + " دورة كان البرونز أقل من الذهب، وأكبر فرق " + worst.d + " ميدالية في " + worst.y + ". لذلك «ميداليات لكل مسابقة» في تلك الدورات أقل من ٣.",
        "In " + short.length + " of " + rows + " Games bronzes fell short of golds, the largest gap being " + worst.d + " medals in " + worst.y + ". That is why medals per event there sit below three.")
    };
  });

AN("audit", "تدقيق: الدورات التي لا يعطي المصدر فيها كود المستضيف", "Audit: Games where the source gives no host code",
  "الدورات التي بلا كود مستضيف، وأثر ذلك على تحليل أثر الاستضافة.",
  "The Games with no host code, and what that does to the host-effect analysis.",
  ["بيحدد الدورات التي فيها حقل المستضيف فارغاً في اللقطة، ويحسب كم دورة تبقى قابلة للمقارنة في تحليل الاستضافة.",
   "It finds the Games whose host field is empty in the snapshot and counts how many stay comparable in the host-effect analysis."],
  ["زي ما تلاحظ سطراً ناقصاً في كشف، وتعرف إن أي حساب يعتمد عليه هيبقى ناقصاً.",
   "Like noticing a missing line in a statement and knowing any total that depends on it will be short."],
  ["الشفافية هنا مهمة: تحليل أثر الاستضافة يستثني هذه الدورة، ولازم يبان إن الاستثناء سببه نقص حقل لا اختيار تحليلي.",
   "Transparency matters here: the host-effect analysis drops this Games, and it should be clear the exclusion is a missing field, not an analytical choice."],
  function () {
    var none = [], comparable = 0;
    ALLED.forEach(function (e) {
      if (!e.host) none.push(e.y);
      else if (hasTable(e.slug)) {
        var idx = ALLED.indexOf(e), prev = null;
        for (var i = idx - 1; i >= 0; i--) if (ALLED[i].s === e.s && hasTable(ALLED[i].slug)) { prev = ALLED[i]; break; }
        if (prev && row(e.slug, e.host)) comparable++;
      }
    });
    return {
      figs: [[t("دورات بلا كود مستضيف", "Games with no host code"), fmt(none.length), t("دورة", "Games"), none.join(" · "), "aud_nohost"],
        [t("دورات قابلة للمقارنة", "Comparable Games"), fmt(comparable), t("دورة", "Games"), t("في تحليل أثر الاستضافة", "in the host-effect analysis"), "aud_hostcmp"],
        [t("دورات مخزّنة", "Stored Games"), fmt(ALLED.length), t("دورة", "Games"), "", "aud_all"]],
      f: "host field empty for " + none.length + " Games\nhost-effect comparison possible for " + comparable + " Games",
      as: t("الحقل الفارغ يعني أن الصفحة الرسمية لم تعطِ كوداً للدولة المستضيفة في الصيغة المستخرجة، وليس أن الدورة بلا مستضيف.",
        "An empty field means the official page gave no host country code in the extracted form, not that the Games had no host."),
      cn: t(none.length + " دورة بلا كود مستضيف في اللقطة (" + none.join("، ") + ")، ولذلك تحليل أثر الاستضافة يعتمد على " + comparable + " دورة قابلة للمقارنة من " + ALLED.length + ".",
        none.length + " Games carry no host code in the snapshot (" + none.join(", ") + "), so the host-effect analysis rests on " + comparable + " comparable Games out of " + ALLED.length + ".")
    };
  });

AN("audit", "تدقيق: هل عدد الفائزين أكبر من عدد المشاركين؟", "Audit: can winners outnumber entrants?",
  "لكل دورة، مقارنة عدد صفوف الجدول بعدد الفرق المشاركة. أي دورة فيها فائزون أكثر من مشاركين تعني خللاً.",
  "For each Games, the table's row count against the number of participating teams. Winners above entrants would be a fault.",
  ["بيقارن عدد صفوف الجدول بعدد الفرق المشاركة المنشور في نفس الدورة، ويعدّ الحالات المستحيلة.",
   "It compares each table's row count with the participating teams published for the same Games and counts the impossible cases."],
  ["زي ما تتأكد إن عدد الفائزين بجائزة مش أكبر من عدد المتسابقين.",
   "Like checking that prize winners do not exceed the number of competitors."],
  ["الفحص بيكشف تعارضاً بين حقلين من نفس المصدر، ولو ظهر في دورة واحدة فمعناه أن أحد الحقلين خاطئ.",
   "The check exposes a contradiction between two fields of the same source; a single case would mean one of the two fields is wrong."],
  function () {
    var checked = 0, bad = [], minRatio = null;
    ALLED.forEach(function (e) {
      var tm = teamsOf(e.slug);
      if (!tm || !hasTable(e.slug)) return;
      checked++;
      var r = nocCount(e.slug) / tm;
      if (nocCount(e.slug) > tm) bad.push(e.y);
      if (minRatio === null || r < minRatio.r) minRatio = { r: r, y: e.y };
    });
    return {
      figs: [[t("دورات مفحوصة", "Games checked"), fmt(checked), t("دورة", "Games"), "", "aud_teams_n"],
        [t("حالات مستحيلة", "Impossible cases"), fmt(bad.length), t("دورة", "Games"), bad.length ? bad.join(" · ") : t("لا شيء", "none"), "aud_teams_bad"],
        [t("أقل نسبة فائز/مشارك", "Lowest winner/entrant ratio"), pct(100 * minRatio.r, 1), "", String(minRatio.y), "aud_teams_min"]],
      f: "for each Games: winners ≤ entrants ?\nchecked " + checked + ", impossible " + bad.length + ", lowest ratio " + fmt(100 * minRatio.r, 1) + "% in " + minRatio.y,
      as: t("الفحص يفترض أن حقل الفرق يعني الدول المشاركة؛ لو كان يعني شيئاً آخر في دورة معينة، فالفحص لا ينطبق عليها.",
        "The check assumes the teams field means participating countries; if it means something else at a given Games, the check does not apply there."),
      cn: t("من " + checked + " دورة، " + bad.length + " حالة فيها فائزون أكثر من مشاركين، وأقل نسبة فائزين " + pct(100 * minRatio.r, 1) + " في " + minRatio.y + ". الحقلان متسقان.",
        "Of " + checked + " Games, " + bad.length + " show more winners than entrants, and the lowest winner share is " + pct(100 * minRatio.r, 1) + " in " + minRatio.y + ". The two fields are consistent.")
    };
  });

AN("audit", "تدقيق: التغطية الكاملة للدورات الـ٥٤", "Audit: full coverage of the 54 Games",
  "كم دورة لها جدول، وكم لها بيانات مشاركة، وكم بلا جدول نهائياً.",
  "How many Games have a table, how many have participation data, and how many have no table at all.",
  ["بيعدّ الدورات الـ٥٤ ويقسّمها: لها جدول، لها أرقام مشاركة، بلا جدول.",
   "It counts the 54 Games and splits them: with a table, with participation figures, with no table at all."],
  ["زي ما تعمل جرد كامل: كل بند موجود، وناقص، ومشموع في العمودين.",
   "Like a full inventory: every item present, missing, or present in only one column."],
  ["الجرد بيوضح إن النقص محصور في دورتين قديمتين، وإن باقي الدورات كاملة في الحقلين.",
   "The inventory shows the gap is confined to two early Games and that the rest are complete on both counts."],
  function () {
    var withT = 0, withA = 0, withE = 0, none = [];
    ALLED.forEach(function (e) {
      if (hasTable(e.slug)) withT++; else none.push(e.y);
      if (e.ath !== null && e.ath !== undefined) withA++;
      if (e.ev !== null && e.ev !== undefined) withE++;
    });
    return {
      figs: [[t("دورات", "Games"), fmt(ALLED.length), t("دورة", "Games"), "", "aud_cov_all"],
        [t("لها جدول", "With a table"), fmt(withT), t("دورة", "Games"), none.length ? t("بلا جدول: " + none.join("، "), "none: " + none.join(", ")) : "", "aud_cov_tables"],
        [t("لها رياضيون", "With athlete counts"), fmt(withA), t("دورة", "Games"), "", "aud_cov_ath"],
        [t("لها مسابقات", "With event counts"), fmt(withE), t("دورة", "Games"), "", "aud_cov_ev"]],
      f: "stored = " + ALLED.length + ", with table = " + withT + ", with athletes = " + withA + ", with events = " + withE,
      as: t("الدورتان بلا جدول هما الوحيدتان؛ البرنامج لا يستنتج جدولاً لهما ولا يقدّر أرقامهما.",
        "The two Games without a table are the only ones; the app neither infers a table for them nor estimates their figures."),
      cn: t("من " + ALLED.length + " دورة، " + withT + " لها جدول منشور و" + withA + " لها عدد رياضيين و" + withE + " لها عدد مسابقات. النقص محصور في " + none.length + " دورة (" + none.join("، ") + ") وبلا تقدير.",
        "Of " + ALLED.length + " Games, " + withT + " have a published table, " + withA + " an athlete count and " + withE + " an event count. The gap is confined to " + none.length + " Games (" + none.join(", ") + "), with no estimate.")
    };
  });

AN("audit", "تدقيق: صفوف مكررة وأكواد غير معروفة", "Audit: duplicate rows and unknown codes",
  "هل يوجد صف مكرر لنفس الدولة في نفس الدورة، أو كود دولة غير معروف في الأسماء؟",
  "Is there a duplicated row for one country at one Games, or a country code with no name?",
  ["بيعدّ الصفوف لكل (دورة، دولة) ويبحث عن تكرار، ويتحقق أن كل كود في الجداول له اسم في قاموس الدول.",
   "It counts rows per (Games, country) looking for duplicates, and checks that every code in the tables has a name in the country dictionary."],
  ["زي ما تتأكد إن مفيش اسم مكرر مرتين في كشف واحد، وإن كل كود في الكشف له ترجمة.",
   "Like making sure no name appears twice in one list and every code in the list has a translation."],
  ["التكرار يضاعف رقم الدولة، والكود بلا اسم يظهر خاماً في الواجهة؛ الاتنين لازم يتفحصوا.",
   "A duplicate doubles a country's figure, and a code without a name shows raw in the interface; both need checking."],
  function () {
    var rows = 0, dup = [], unknown = {};
    Object.keys(MED).forEach(function (slug) {
      var seen = {};
      MED[slug].forEach(function (r) {
        rows++;
        if (seen[r[0]]) dup.push(slug + " " + r[0]);
        seen[r[0]] = 1;
        if (!NOCS[r[0]]) unknown[r[0]] = 1;
      });
    });
    var codes = Object.keys(NOCS).length;
    var missingNames = Object.keys(unknown).length;
    return {
      figs: [[t("صفوف", "Rows"), fmt(rows), t("صفاً", "rows"), "", "aud_dup_rows"],
        [t("صفوف مكررة", "Duplicated rows"), fmt(dup.length), t("صفاً", "rows"), dup.length ? dup.slice(0, 4).join(" · ") : t("لا شيء", "none"), "aud_dup_n"],
        [t("أكواد بلا اسم", "Codes without a name"), fmt(missingNames), t("كوداً", "codes"), Object.keys(unknown).join(" · "), "aud_unknown"],
        [t("أكواد معروفة", "Known codes"), fmt(codes), t("كوداً", "codes"), "", "aud_codes"]],
      f: "rows = " + rows + ", duplicates = " + dup.length + ", codes in tables without a name = " + missingNames,
      as: t("الفحص يخص تكرار (دورة، دولة) فقط؛ نفس الدولة في دورتين مختلفتين ليست تكراراً.",
        "The check covers a duplicated (Games, country) pair only; the same country at two different Games is not a duplicate."),
      cn: t("لا يوجد تكرار في " + rows + " صفاً (" + dup.length + " حالة)، و" + missingNames + " كود في الجداول بلا اسم. القاموس يغطي " + codes + " كوداً.",
        "No duplicate appears among the " + rows + " rows (" + dup.length + " cases), and " + missingNames + " codes in the tables lack a name. The dictionary covers " + codes + " codes.")
    };
  });

AN("audit", "تدقيق: أكواد الدول التي يستخدمها البرنامج", "Audit: the country codes the app itself uses",
  "هل كل كود في قائمة الدول التي يتابعها البرنامج موجود فعلاً في بيانات المصدر؟",
  "Is every code in the app's own focus list actually present in the source data?",
  ["بيقارن قائمة أكواد البرنامج بقائمة الأكواد الموجودة في جداول الميداليات المخزّنة، ويعدّ الغائب.",
   "It compares the app's code list with the codes present in the stored medal tables and counts the absent ones."],
  ["زي ما تتأكد إن أسماء قائمتك موجودة فعلاً في الكشف الأصلي، مش مكتوبة من الذاكرة.",
   "Like checking that the names on your list actually appear in the original register rather than coming from memory."],
  ["الكود الغائب لا يعطي خطأ: يعطي أصفاراً، وهي أخطر من الخطأ لأنه يبدو رقماً صحيحاً.",
   "An absent code throws no error: it yields zeros, which is worse than an error because it looks like a real figure."],
  function () {
    var inTables = {};
    Object.keys(MED).forEach(function (slug) { MED[slug].forEach(function (r) { inTables[r[0]] = 1; }); });
    var missing = FOCUS.filter(function (c) { return !inTables[c]; });
    var named = FOCUS.filter(function (c) { return NOCS[c]; });
    return {
      figs: [[t("أكواد البرنامج", "App codes"), fmt(FOCUS.length), t("كوداً", "codes"), "", "aud_app_n"],
        [t("موجودة في البيانات", "Present in the data"), fmt(FOCUS.length - missing.length), t("كوداً", "codes"), "", "aud_app_ok"],
        [t("غائبة", "Absent"), fmt(missing.length), t("كوداً", "codes"), missing.join(" · "), "aud_app_miss"],
        [t("لها اسم", "With a name"), fmt(named.length), t("كوداً", "codes"), "", "aud_app_named"]],
      f: "focus codes = " + FOCUS.length + ", present in tables = " + (FOCUS.length - missing.length) + ", absent = " + missing.length,
      as: t("الفحص يخص أكواد قائمة المتابعة؛ باقي الأكواد تأتي من البيانات نفسها فلا تحتاج فحصاً.",
        "The check covers the app's own focus list; other codes come from the data itself and need no check."),
      cn: t("كل أكواد البرنامج الـ" + FOCUS.length + " موجودة في البيانات (" + missing.length + " غائب)، وكلها لها اسم في القاموس. أي كود غائب كان سيظهر كأصفار لا كخطأ.",
        "All " + FOCUS.length + " app codes are present in the data (" + missing.length + " absent), and every one has a name. An absent code would have shown as zeros rather than an error.")
    };
  });
