/* ============================================================================
   08b-ana-s3b.js — section 3 continued: what an event and an athlete actually
   produce, in both seasons.
   ========================================================================== */
T_ends("S", "season", "mpev", medPerEv, 2,
  "ميداليات لكل مسابقة في الدورات الصيفية", "Medals awarded per event at Summer Games",
  "مجموع ميداليات الجدول مقسوماً على عدد المسابقات المنشور في صفحة الدورة نفسها.",
  "The table's medal total divided by the number of events published on the same Games page.",
  "المقياس يكشف قاعدة التتويج: مسابقة فردية عادية تعطي ٣ ميداليات، وأقل من ٣ يعني مسابقات بلا برونز، وأكثر يعني مسابقات فرق.",
  "The measure exposes the award rule: an ordinary individual event gives three medals, fewer than three means events without a bronze, more means team events.",
  "لو الرقم ثابت حول ٣، فالزيادة في الميداليات جاية من مسابقات أكثر لا من ميداليات أكثر في المسابقة.",
  "If the figure stays near three, extra medals come from more events rather than more medals per event.",
  function (a, b, hi, lo) {
    return "الميداليات لكل مسابقة انتقلت من " + fmt(a[1], 2) + " في " + a[0] + " إلى " + fmt(b[1], 2) + " في " + b[0] + "، وأدنى قيمة " + fmt(lo[1], 2) + " في " + lo[0] + ".";
  },
  function (a, b, hi, lo) {
    return "Medals per event moved from " + fmt(a[1], 2) + " in " + a[0] + " to " + fmt(b[1], 2) + " in " + b[0] + ", lowest at " + fmt(lo[1], 2) + " in " + lo[0] + ".";
  }, t("ميدالية/مسابقة", "medals/event"), "medals per event");

T_ends("W", "season", "mpevW", medPerEv, 2,
  "ميداليات لكل مسابقة في الدورات الشتوية", "Medals awarded per event at Winter Games",
  "مجموع ميداليات الجدول الشتوي مقسوماً على عدد المسابقات المنشور.",
  "The Winter table's medal total divided by the published number of events.",
  "نفس القاعدة تنطبق: ٣ ميداليات للمسابقة الفردية، وأكثر لمسابقات الفرق والتتابع.",
  "The same rule applies: three medals for an individual event, more for team and relay events.",
  "ثبات الرقم حول ٣ يعني أن نمو ميداليات الشتاء سببه برنامج أكبر لا قاعدة تتويج مختلفة.",
  "A figure steady near three means Winter medal growth comes from a larger programme, not a different award rule.",
  function (a, b, hi, lo) {
    return "ميداليات الشتاء لكل مسابقة انتقلت من " + fmt(a[1], 2) + " في " + a[0] + " إلى " + fmt(b[1], 2) + " في " + b[0] + ".";
  },
  function (a, b, hi, lo) {
    return "Winter medals per event moved from " + fmt(a[1], 2) + " in " + a[0] + " to " + fmt(b[1], 2) + " in " + b[0] + ".";
  }, t("ميدالية/مسابقة", "medals/event"), "medals per event");

T_ends("S", "season", "apev", athPerEv, 1,
  "رياضي لكل مسابقة في الدورات الصيفية", "Athletes per event at Summer Games",
  "عدد الرياضيين مقسوماً على عدد المسابقات في كل دورة صيفية.",
  "Athletes divided by events at each Summer Games.",
  "المقياس بيوصف حجم المنافسة في المسابقة الواحدة، مش مستوى الأداء.",
  "The measure describes how crowded a single event is, not how good the performances are.",
  "الرقم بيكبر لما البرنامج يضم مسابقات بفرق كبيرة، أو لما عدد الرياضيين يزيد أسرع من عدد المسابقات.",
  "The figure grows when the programme adds large team events, or when athletes increase faster than events.",
  function (a, b, hi, lo) {
    return "الرياضيون لكل مسابقة انتقلوا من " + fmt(a[1], 1) + " في " + a[0] + " إلى " + fmt(b[1], 1) + " في " + b[0] + "، وأعلى قيمة " + fmt(hi[1], 1) + " في " + hi[0] + ".";
  },
  function (a, b, hi, lo) {
    return "Athletes per event moved from " + fmt(a[1], 1) + " in " + a[0] + " to " + fmt(b[1], 1) + " in " + b[0] + ", peaking at " + fmt(hi[1], 1) + " in " + hi[0] + ".";
  }, t("رياضي/مسابقة", "athletes/event"), "athletes per event");

T_ends("W", "season", "apevW", athPerEv, 1,
  "رياضي لكل مسابقة في الدورات الشتوية", "Athletes per event at Winter Games",
  "عدد الرياضيين مقسوماً على عدد المسابقات في كل دورة شتوية.",
  "Athletes divided by events at each Winter Games.",
  "المقياس يتأثر بالمسابقات الجماعية (هوكي الجليد والتتابع) التي تضخّم العدد.",
  "The measure is pulled up by team events (ice hockey, relays) that multiply headcount.",
  "لو الرقم نزل، فالبرنامج أضاف مسابقات أسرع من زيادة الرياضيين، والعكس صحيح.",
  "If the figure falls, the programme added events faster than athletes, and the reverse.",
  function (a, b, hi, lo) {
    return "رياضيو الشتاء لكل مسابقة انتقلوا من " + fmt(a[1], 1) + " في " + a[0] + " إلى " + fmt(b[1], 1) + " في " + b[0] + ".";
  },
  function (a, b, hi, lo) {
    return "Winter athletes per event moved from " + fmt(a[1], 1) + " in " + a[0] + " to " + fmt(b[1], 1) + " in " + b[0] + ".";
  }, t("رياضي/مسابقة", "athletes/event"), "athletes per event");
