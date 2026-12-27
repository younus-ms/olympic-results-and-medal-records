/* ============================================================================
   07d-ana-s2b.js — section 2 continued: breadth of winners, the top nation's
   gold share, the median haul, an alternative ranking, and NOC turnover.
   ========================================================================== */
T_ends("S", "table", "goldnocs", goldNocs, 0,
  "عدد الدول التي فازت بذهب واحد على الأقل في كل دورة صيفية",
  "How many NOCs won at least one gold at each Summer Games",
  "عدد الصفوف التي فيها ذهب موجب في جدول كل دورة، من أول دورة إلى آخرها.",
  "The rows with at least one gold in each Games table, from the first Games to the latest.",
  "المقياس يعدّ الدول الفائزة بذهب فقط، وليس كل من فاز بميدالية؛ الفرق بين الرقمين يوضح كم دولة تصل للقمة.",
  "The measure counts NOCs with a gold only, not every medallist; the difference between the two shows how many reach the top step.",
  "كل ما الرقم يزيد، كل ما القمة بتتوزّع على دول أكثر، مش محصورة في نفس الأسماء.",
  "The higher the count, the more the top step is shared rather than held by the same names.",
  function (a, b, hi, lo) {
    return "عدد الدول الفائزة بذهب انتقل من " + a[1] + " في " + a[0] + " إلى " + b[1] + " في " + b[0] + "، وأعلى رقم " + hi[1] + " في " + hi[0] + ".";
  },
  function (a, b, hi, lo) {
    return "The number of gold-winning NOCs went from " + a[1] + " in " + a[0] + " to " + b[1] + " in " + b[0] + ", peaking at " + hi[1] + " in " + hi[0] + ".";
  }, t("دولة", "NOCs"), "NOCs");

T_ends("S", "table", "top1gold", topGoldShare, 1,
  "نصيب أكبر دولة من ذهب الدورة", "The biggest country's share of a Games' golds",
  "ميداليات ذهب الدولة الأولى كنسبة من كل ذهب الدورة، في كل دورة صيفية.",
  "The top country's golds as a share of all golds at the Games, for every Summer Games.",
  "المقياس بيقيس سيطرة دولة واحدة على قمة الجدول، مش على الميداليات كلها.",
  "The measure tracks one country's grip on the top of the table, not on all medals.",
  "لو النسبة نزلت مع الوقت، فالذهب بقى بيتوزّع، والقمة مش ملكاً لدولة واحدة.",
  "If the share falls over time, golds are spreading and the top is no longer one country's property.",
  function (a, b, hi, lo) {
    return "نصيب المتصدر من الذهب انتقل من " + fmt(a[1], 1) + "% في " + a[0] + " إلى " + fmt(b[1], 1) + "% في " + b[0] + "، وأعلى نسبة " + fmt(hi[1], 1) + "% في " + hi[0] + ".";
  },
  function (a, b, hi, lo) {
    return "The leader's share of golds moved from " + fmt(a[1], 1) + "% in " + a[0] + " to " + fmt(b[1], 1) + "% in " + b[0] + ", with a peak of " + fmt(hi[1], 1) + "% in " + hi[0] + ".";
  }, t("نسبة", "share"), "share");

T_ends("S", "table", "median", medianOf, 1,
  "وسيط ميداليات الدولة الفائزة في الدورة", "The median medal count of a winning NOC",
  "وسيط عدد ميداليات الدول الفائزة في كل دورة صيفية: نصف الدول فوقه ونصفها تحته.",
  "The median medal count across winning NOCs at each Summer Games: half above, half below.",
  "الوسيط أقل تأثراً بالدول الكبيرة من المتوسط، فبيوصف الدولة النموذجية في الجدول.",
  "The median is less distorted by the big countries than the mean, so it describes the typical country in the table.",
  "الوسيط بيفضل صغير مهما كبرت الدول الكبيرة، فلو نزل فمعناه إن الجدول بقى فيه دول كتير بحصاد صغير.",
  "The median stays small however large the biggest countries grow, so a fall means the table filled with many small hauls.",
  function (a, b, hi, lo) {
    return "وسيط ميداليات الدولة الفائزة انتقل من " + fmt(a[1], 1) + " في " + a[0] + " إلى " + fmt(b[1], 1) + " في " + b[0] + "، وأقل قيمة " + fmt(lo[1], 1) + " في " + lo[0] + ".";
  },
  function (a, b, hi, lo) {
    return "The median winning NOC's medals moved from " + fmt(a[1], 1) + " in " + a[0] + " to " + fmt(b[1], 1) + " in " + b[0] + ", bottoming at " + fmt(lo[1], 1) + " in " + lo[0] + ".";
  }, t("ميدالية", "medals"), "medals");

AN("table", "ترتيب بديل: جدول النقاط ٥-٣-١", "An alternative ranking: the 5-3-1 points table",
  "كم مركزاً يتغيّر في أول عشر دول لو رتّبنا بالنقاط (٥ للذهب، ٣ للفضة، ١ للبرونز) بدل الترتيب الرسمي.",
  "How many places change in the top ten when countries are ranked by points (5 gold, 3 silver, 1 bronze) instead of the official order.",
  ["بيقارن ترتيب أول عشر دول بالطريقة الرسمية (ذهب ثم فضة ثم برونز) بترتيبها بجدول نقاط، ويعدّ المراكز المختلفة.",
   "It compares the top ten under the official order (gold, then silver, then bronze) with the same ten under a points table, and counts the places that differ."],
  ["زي ما ترتّب فرق الدوري بعدد الانتصارات، وترتّبها تاني بالنقاط، فتلاقي الترتيبين مختلفين.",
   "Like ranking league teams by wins, then by points, and finding the two orders differ."],
  ["الترتيب مش حقيقة طبيعية: هو قاعدة. لو القاعدة اتغيرت، الأول يتغير، ولازم تعرف القاعدة اللي بتقرا بيها.",
   "A ranking is not a fact of nature; it is a rule. Change the rule and the leader changes, so you must know which rule you are reading."],
  function () {
    var total = 0, games = 0, worst = null, last = "paris-2024";
    withTable("S").forEach(function (e) {
      var o = officialOrder(e.slug).slice(0, 10), p = pointsOrder(e.slug).slice(0, 10), d = 0;
      for (var i = 0; i < 10; i++) if (o[i] !== p[i]) d++;
      total += d; games++;
      if (!worst || d > worst.d) worst = { d: d, y: e.y };
    });
    var o2 = officialOrder(last), p2 = pointsOrder(last), mover = null;
    o2.slice(0, 20).forEach(function (c) {
      var from = o2.indexOf(c), to = p2.indexOf(c);
      if (from < 20 && to >= 0 && (!mover || from - to > mover.g)) mover = { c: c, g: from - to, from: from + 1, to: to + 1 };
    });
    return {
      figs: [[t("دورات مفحوصة", "Games checked"), fmt(games), "", "", "pts_games"],
        [t("مراكز تختلف (مجموع)", "Places changed (total)"), fmt(total), t("مركزاً", "places"), t("في أول ١٠ دول", "in the top 10"), "pts_total"],
        [t("أكبر خلاف", "Worst disagreement"), fmt(worst.d), t("مركزاً من ١٠", "places of 10"), String(worst.y), "pts_worst"],
        [t("أكبر صعود بالنقاط ٢٠٢٤", "Biggest climber 2024"), esc(mover ? mover.c : "—"), t("من " + (mover ? mover.from : "—") + " إلى " + (mover ? mover.to : "—"), "from " + (mover ? mover.from : "—") + " to " + (mover ? mover.to : "—")), t("كود الدولة", "NOC code"), "pts_mover"],
        [t("صعود أكبر متحرك", "Climber's gain"), fmt(mover ? mover.g : 0), t("مركزاً", "places"), esc(edName(last)), "pts_mover_g"]],
      f: "points = 5×gold + 3×silver + 1×bronze\nchanged places = count( official[i] ≠ points[i] ) over i = 1…10\n" + last + ": " + mover.c + " moves " + mover.g + " places up",
      as: t("الترتيب الرسمي هو ذهب ثم فضة ثم برونز؛ جدول ٥-٣-١ اختيار تحليلي وليس قاعدة رسمية، وأي أوزان أخرى تعطي ترتيباً آخر.",
        "The official order is gold, then silver, then bronze; 5-3-1 is an analytical choice, not an official rule, and any other weights give another order."),
      cn: t("في " + games + " دورة، تغيّر " + total + " مركزاً في أول عشر دول بمجموعها، وأكبر خلاف كان في " + worst.y + " حيث اختلف " + worst.d + " من عشرة مراكز. في ٢٠٢٤ صعد " + nname(mover.c) + " " + mover.g + " مركزاً بجدول النقاط.",
        "Across " + games + " Games, " + total + " top-ten places change in total, the worst case being " + worst.y + " with " + worst.d + " of ten places different. At Paris 2024 " + nname(mover.c) + " climbs " + mover.g + " places under the points table.")
    };
  });
