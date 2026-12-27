/* ============================================================================
   08-ana-s34.js — rest of section 2, section 3 (summer vs winter).
   ========================================================================== */
function T_leader(secId) {
  AN(secId, t("مين المتصدر: الذهب أم المجموع؟", "Who leads: gold or total?"),
    t("الدورات التي يتصدر فيها بلد بالذهب وبلد آخر بالمجموع.", "The Games where one country leads on gold and another on total medals."),
    [t("بيقارن متصدر الذهب بمتصدر المجموع في كل دورة، ويعدّ الاختلافات.", "It compares the gold leader with the total leader at each Games and counts the disagreements.")],
    [t("زي ما تقارن مين الأول في عدد الانتصارات ومين الأول في عدد النقاط.", "Like comparing who is first in wins and who is first in points.")],
    [t("طريقة الترتيب نفسها تغيّر مين الأول، فلازم تعرف أي طريقة بتقرا بيها.", "The ranking rule itself changes who is first, so you must know which rule you are reading.")],
    function () {
      var diff = [], tot = 0;
      edsOf("S").filter(function (e) { return hasTable(e.slug); }).forEach(function (e) {
        tot++; var g = goldLeader(e.slug), tt = totalLeader(e.slug);
        if (g !== tt) diff.push(e.y + ": " + g + "/" + tt);
      });
      return {
        figs: [[t("دورات فيها اختلاف", "Games that disagree"), fmt(diff.length), t("من " + tot, "of " + tot), "", "leader_diff"],
          [t("آخر دورة", "Latest Games"), diff.length ? diff[diff.length - 1] : "—", "", "", "leader_last"]],
        f: "disagreements = count( goldLeader(Games) ≠ totalLeader(Games) )\n= " + diff.length + " of " + tot,
        as: t("الترتيب الرسمي بالذهب أولاً ثم الفضة ثم البرونز؛ المجموع حساب مختلف.",
          "The official order is gold, then silver, then bronze; total is a different computation."),
        cn: t("في " + diff.length + " دورة من " + tot + " اختلف متصدر الذهب عن متصدر المجموع.",
          "In " + diff.length + " of " + tot + " Games the gold leader differed from the total leader.")
      };
    });
}
T_leader("table");

function T_single(secId) {
  AN(secId, t("دول بميدالية واحدة في الدورة", "Countries with exactly one medal"),
    t("عدد الدول التي فازت بميدالية واحدة فقط في آخر دورة مخزّنة.", "How many countries won exactly one medal at the latest stored Games."),
    [t("بيعدّ الصفوف التي مجموعها ميدالية واحدة في جدول الدورة.", "It counts rows whose total is one medal in the Games table.")],
    [t("زي ما تعدّ الفرق اللي خدت جائزة واحدة في مسابقة كبيرة.", "Like counting teams that took a single prize in a big competition.")],
    [t("الرقم بيوضح إن الجدول فيه دول كثيرة حضورها ميدالية واحدة.", "It shows the table holds many countries whose presence is a single medal.")],
    function () {
      var slug = "paris-2024", one = (MED[slug] || []).filter(function (r) { return r[1] + r[2] + r[3] === 1; });
      return {
        figs: [[t("دول بميدالية واحدة", "One-medal NOCs"), fmt(one.length), t("من " + nocCount(slug), "of " + nocCount(slug)), esc(edName(slug)), "single_n"],
          [t("أمثلة", "Examples"), one.slice(0, 4).map(function (r) { return nname(r[0]); }).join("، "), "", "", "single_ex"]],
        f: "count( rows where g+s+b = 1 ) = " + one.length,
        as: t("العدد خاص بباريس ٢٠٢٤ وليس تعميماً على كل الدورات.", "The count is for Paris 2024 and is not generalised to other Games."),
        cn: t("في باريس ٢٠٢٤، " + one.length + " دولة ومنطقة فازت بميدالية واحدة فقط من " + nocCount(slug) + ".",
          "At Paris 2024, " + one.length + " of the " + nocCount(slug) + " winning NOCs took exactly one medal.")
      };
    });
}
T_single("table");

sec("season", "الصيف والشتاء", "Summer and Winter");
T_trend("W", "ev", "season", "عدد المسابقات في كل دورة شتوية", "Events at each Winter Games",
  "الشتاء برنامج أصغر بكثير من الصيف، والمقارنة المباشرة بينهما مضلّلة.",
  "The Winter programme is far smaller than the Summer one, so a direct comparison misleads.",
  "من صفحة كل دورة الشتاء الرسمية.", "From each Winter Games' official page.", 0);
T_trend("W", "ath", "season", "عدد الرياضيين في كل دورة شتوية", "Athletes at each Winter Games",
  "الأرقام من صفحات الدورات الرسمية كما نشرت.", "Figures come from the official Games pages as published.",
  "بلا تعديل.", "Unmodified.", 0);
T_trend("A", "med_stat", "season", "الميداليات الممنوحة في الدورات التي تنشر رقمها", "Medals awarded where the source publishes a total",
  "الرقم منشور لسبع دورات فقط (٢٠١٢–٢٠٢٤)؛ باقي الدورات لها جداول بلا رقم إجمالي منشور، فتُترك فراغاً.",
  "The total is published for only seven Games (2012–2024); older ones have tables but no published total, so they stay gaps.",
  "الحقل «Medals» في صفحة الدورة الرسمية.", "The “Medals” field on the Games' official page.", 0);
T_conc(3, "season");
T_nocs("W", "season");
T_conc(5, "season");

function T_host(secId) {
  AN(secId, t("أثر الاستضافة: ميداليات الدولة المستضيفة", "Host effect: the host country's medals"),
    t("ميداليات الدولة المستضيفة في دورة الاستضافة مقابل الدورة السابقة لها.", "The host country's medals at its own Games against the Games before."),
    [t("لكل دورة لها مستضيف معروف، يقارن ميدالياته فيها بميدالياته في الدورة السابقة.", "For each Games with a known host it compares the host's medals there with the previous Games."),
    ],
    [t("زي ما تقارن نتيجة فريق في ملعبه بنتيجته خارج الملعب.", "Like comparing a team's result at home with its result away.")],
    [t("الفرق بيوضح حجم ما تضيفه الاستضافة، وهو رقم وصفي لا سبب مؤكد.", "The difference shows what hosting adds; it is a description, not a proven cause.")],
    function () {
      var rows = [];
      ALLED.forEach(function (e) {
        if (!e.host || !hasTable(e.slug)) return;
        var idx = ALLED.indexOf(e), prev = null;
        for (var i = idx - 1; i >= 0; i--) { if (ALLED[i].s === e.s && hasTable(ALLED[i].slug)) { prev = ALLED[i]; break; } }
        if (!prev) return;
        var r = row(e.slug, e.host), p = row(prev.slug, e.host);
        if (!r) return;
        rows.push({ e: e, now: r.t, before: p ? p.t : 0 });
      });
      var ups = rows.filter(function (x) { return x.now > x.before; }).length;
      var last = rows[rows.length - 1];
      return {
        figs: [[t("دورات مقارَنة", "Games compared"), fmt(rows.length), "", "", "host_n"],
          [t("استضافة رفعت الرقم", "Hosting raised it"), fmt(ups), t("دورة", "Games"), "", "host_up"],
          [t("آخر مثال", "Latest case"), last ? last.now + " ← " + last.before : "—", "", last ? esc(edName(last.e.slug)) + " · " + last.e.host : "", "host_last"]],
        f: "change = medals(host at own Games) − medals(host at previous Games)\nraised in " + ups + " of " + rows.length + " comparable Games",
        as: t("الدولة المستضيفة تتغير اسمها أحياناً (ألمانيا الغربية، الاتحاد السوفيتي)، فالمقارنة بكودها المنشور فقط.",
          "Host nations sometimes appear under different names (West Germany, USSR), so the comparison uses only the published code."),
        cn: t("في " + ups + " من " + rows.length + " دورة قابلة للمقارنة، سجّلت الدولة المستضيفة ميداليات أكثر في استضافتها منها في الدورة السابقة.",
          "In " + ups + " of " + rows.length + " comparable Games the host won more medals at home than at the previous Games.")
      };
    });
}
T_host("season");

AN("season", "الدورات التي لم تُلعب", "The Games that were not held",
  "١٩١٦ و١٩٤٠ و١٩٤٤ غابت بسبب الحروب، والبرنامج يعدّها فراغاً لا صفراً.",
  "1916, 1940 and 1944 were cancelled by wars, and the app counts them as gaps, not zeros.",
  [t("بيتحقق أي سنوات كان متوقعاً فيها دورة صيفية كل أربع سنوات ولم تظهر في المصدر.",
    "It checks which four-year slots should hold a Summer Games but do not appear in the source.")],
  [t("زي ما تلاحظ سنة ناقصة في سجل دراسي: مش راسب، لكن السنة مش موجودة.",
    "Like noticing a missing year in a school record: not a fail, the year simply is not there.")],
  [t("لو حسبت الغياب كصفر، الرسم يوهمك بهبوط لم يحدث.", "If you counted the absence as zero, the chart would suggest a fall that never happened.")],
  function () {
    var years = SUMMER.map(function (e) { return e.y; }), missing = [];
    for (var y = 1896; y <= 2024; y += 4) if (years.indexOf(y) < 0) missing.push(y);
    return {
      figs: [[t("دورات صيفية مخزّنة", "Stored Summer Games"), fmt(SUMMER.length), "", "", "s_games_n"],
        [t("سنوات ناقصة", "Missing years"), missing.join("، "), "", t("فراغ لا صفر", "gap, not zero"), "s_missing"]],
      f: "expected = 1896, 1900, … 2024 every 4 years\nexpected count = " + (Math.floor((2024 - 1896) / 4) + 1) + ", stored = " + SUMMER.length + ", missing = " + missing.length,
      as: t("السلسلة الصيفية تبدأ ١٨٩٦ في المصدر، وأي سنة قبلها خارج النطاق.",
        "The Summer series starts at 1896 in the source, and any earlier year is outside scope."),
      cn: t("السنوات الناقصة هي " + missing.join("، ") + "، والبرنامج يعرضها فراغاً وليس صفراً.",
        "The missing years are " + missing.join(", ") + ", and the app shows them as gaps, not zeros.")
    };
  });
