/* ============================================================================
   07f-ana-s2d.js — section on spread continued: the same measures for the Winter
   Games, plus how much the top ten hold.
   ========================================================================== */
T_ends("W", "spread", "giniW", giniOf, 1,
  "تفاوت توزيع ميداليات الشتاء (معامل جيني)", "How unevenly Winter medals are spread (Gini)",
  "معامل جيني على ميداليات الدول الفائزة في كل دورة شتوية.",
  "The Gini coefficient over winning NOCs' medals at each Winter Games.",
  "الشتاء برنامج أصغر وعدد دوله أقل، فالمقارنة مع الصيف تحتاج حذراً، لكن المسار داخل الشتاء نفسه قابل للمقارنة.",
  "The Winter programme is smaller with fewer countries, so comparing it with Summer needs care, but its own path is comparable across its Games.",
  "لو التركيز في الشتاء أعلى من الصيف بفارق كبير، فالميداليات الشتوية محصورة في مجموعة أضيق من الدول.",
  "If Winter concentration sits well above Summer's, Winter medals are held by a narrower set of countries.",
  function (a, b, hi, lo) {
    return "تركيز الشتاء انتقل من " + fmt(a[1], 1) + " في " + a[0] + " إلى " + fmt(b[1], 1) + " في " + b[0] + "، وأعلى قيمة " + fmt(hi[1], 1) + " في " + hi[0] + ".";
  },
  function (a, b, hi, lo) {
    return "Winter concentration moved from " + fmt(a[1], 1) + " in " + a[0] + " to " + fmt(b[1], 1) + " in " + b[0] + ", peaking at " + fmt(hi[1], 1) + " in " + hi[0] + ".";
  }, t("معامل", "index"), "Gini");

T_ends("W", "spread", "winrateW", winRate, 1,
  "نسبة الدول الفائزة من المشاركة في الدورات الشتوية",
  "The share of Winter entrants that won a medal",
  "عدد الدول الفائزة مقسوماً على الفرق المشاركة في كل دورة شتوية.",
  "Winning NOCs divided by participating teams at each Winter Games.",
  "الرقم بيوضح كم من يشارك في الشتاء يرجع بميدالية، مقارنة بحجم المشاركة.",
  "The figure shows how many Winter entrants leave with a medal, relative to the size of the field.",
  "النسبة المنخفضة معناها أن المشاركة الشتوية كبرت أسرع من قائمة الفائزين.",
  "A low share means Winter participation grew faster than the winner list.",
  function (a, b, hi, lo) {
    return "نسبة الفائزين في الشتاء انتقلت من " + fmt(a[1], 1) + "% في " + a[0] + " إلى " + fmt(b[1], 1) + "% في " + b[0] + ".";
  },
  function (a, b, hi, lo) {
    return "The Winter winner share moved from " + fmt(a[1], 1) + "% in " + a[0] + " to " + fmt(b[1], 1) + "% in " + b[0] + ".";
  }, t("نسبة", "share"), "share");

T_ends("W", "spread", "goldnocsW", goldNocs, 0,
  "عدد الدول الفائزة بذهب في الدورات الشتوية", "How many NOCs won a gold at Winter Games",
  "عدد الصفوف التي فيها ذهب موجب في كل جدول شتوي.",
  "The rows with at least one gold in each Winter table.",
  "المقياس يعدّ الدول الفائزة بذهب فقط في الدورات الشتوية.",
  "The measure counts only NOCs with a gold at the Winter Games.",
  "الرقم بيوضح هل قمة الشتاء بتتوسّع ولا بتفضل في نفس الدول.",
  "The figure shows whether the Winter top is widening or staying with the same countries.",
  function (a, b, hi, lo) {
    return "الدول الفائزة بذهب شتوي انتقلت من " + a[1] + " في " + a[0] + " إلى " + b[1] + " في " + b[0] + ".";
  },
  function (a, b, hi, lo) {
    return "Winter gold-winning NOCs moved from " + a[1] + " in " + a[0] + " to " + b[1] + " in " + b[0] + ".";
  }, t("دولة", "NOCs"), "NOCs");

T_conc(10, "spread");
