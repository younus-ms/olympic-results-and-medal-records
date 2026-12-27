/* ============================================================================
   05-ana-egypt.js — Section 1: Egypt and the region (analyses 1–12).
   ========================================================================== */
function AN() {
  var a = [].slice.call(arguments), run = null;
  while (a.length && typeof a[a.length - 1] === "function") { run = a.pop(); }
  return A({ sec: a[0], t: [a[1], a[2]], s: [a[3], a[4]],
    ex: { what: a[5], ana: a[6] || null, why: a[7] || null }, run: run });
}
sec("egypt", "مصر والمنطقة", "Egypt and the region");

AN("egypt", "حصيلة مصر الأولمبية كلها", "Egypt's whole Olympic haul",
 "مجموع ميداليات مصر في كل الدورات المخزّنة، مقسّماً ذهباً وفضة وبرونزاً، وعدد الدورات اللي فازت فيها.",
 "Egypt's medals across every stored Games, split into gold, silver and bronze, and the number of Games where it won any.",
 ["بيجمع كل صفوف مصر في كل جداول الميداليات المخزّنة ويقسّمها حسب نوع الميدالية.",
  "It adds up every Egypt row across all stored medal tables and splits it by medal colour."],
 ["زي ما تجمع كل كؤوس خزانة واحدة وتعدّ الذهبي منها والفضي.",
  "Like gathering every cup in one cabinet and counting the gold ones and the silver ones."],
 ["عشان تعرف الحصيلة الكاملة قبل أي تحليل جزئي، وتشوف نسبة الذهب من المجموع.",
  "So you know the full haul before any partial analysis, and see the gold share of the total."],
 function () {
   var o = totalOf("EGY", "A"), last = o.list[o.list.length - 1];
   return {
     figs: [
       [t("المجموع", "Total"), fmt(o.t), t("ميدالية", "medals"), t("كل الدورات", "all Games"), "egy_total"],
       [t("ذهب", "Gold"), fmt(o.g), "", t("كل الدورات", "all Games"), "egy_gold"],
       [t("فضة", "Silver"), fmt(o.s), "", "", "egy_silver"],
       [t("برونز", "Bronze"), fmt(o.b), "", "", "egy_bronze"],
       [t("دورات فازت فيها", "Games with a medal"), fmt(o.eds), t("دورة", "Games"), t("من " + SUMMER.length + " صيفية", "of " + SUMMER.length + " Summer"), "egy_eds"]
     ],
     f: "total = Σ medals(EGY) over " + o.eds + " Games = " + o.g + " + " + o.s + " + " + o.b + " = " + o.t + "\ngold share = " + o.g + " ÷ " + o.t + " = " + fmt(100 * o.g / o.t, 1) + "%",
     as: t("الجداول الرسمية المنشورة فقط؛ ١٩٠٠ و١٩٠٤ بلا جدول منشور، فمش داخلين في المجموع. ميداليات الفرق المختلطة لا تُنسب لمصر.",
       "Only published official tables; 1900 and 1904 have no published table and are excluded. Medals won in mixed teams are not attributed to Egypt."),
     cn: t("مصر جمعت " + o.t + " ميدالية في " + o.eds + " دورة، منها " + o.g + " ذهبية، أي " + fmt(100 * o.g / o.t, 1) + "% من الحصيلة. آخر ميدالية كانت في " + last.y + ".",
       "Egypt has " + o.t + " medals from " + o.eds + " Games, " + o.g + " of them gold, or " + fmt(100 * o.g / o.t, 1) + "% of the haul. The most recent was in " + last.y + ".")
   };
 });

AN("egypt", "أفضل دورة وأضعف دورة", "Best Games and weakest Games",
 "الدورة اللي فيها أكبر عدد ميداليات، والدورة اللي فيها أقل عدد بين الدورات اللي فازت فيها مصر.",
 "The Games with the most medals, and the fewest among the Games where Egypt won any.",
 ["بيرتّب دورات مصر حسب المجموع ويطلع الأولى والأخيرة، ومعاها نوع الميداليات في كل واحدة.",
  "It sorts Egypt's Games by total and takes the top and bottom, with the medal mix in each."],
 ["زي ما تقارن أفضل موسم وأضعف موسم لفريق واحد.",
  "Like comparing a team's best season with its weakest."],
 ["عشان تعرف إن المسار مش خطاً مستقيماً: فيه قمم وفيه فترات هابطة.",
  "So you see the path is not a straight line: there are peaks and dips."],
 function () {
   var l = editionsOf("EGY", "A").slice().sort(function (a, b) { return b.t - a.t || b.g - a.g; });
   var b = l[0], w = l[l.length - 1];
   return {
     figs: [
       [t("أفضل دورة", "Best Games"), fmt(b.t), t("ميدالية", "medals"), esc(edName(b.slug)) + " · " + t("ذهب " + b.g, "gold " + b.g), "egy_best_t"],
       [t("أضعف دورة", "Weakest Games"), fmt(w.t), t("ميدالية", "medals"), esc(edName(w.slug)) + " · " + t("ذهب " + w.g, "gold " + w.g), "egy_worst_t"],
       [t("الفرق", "Difference"), fmt(b.t - w.t), t("ميدالية", "medals"), "", "egy_best_gap"]
     ],
     f: "best = max total over Egypt Games = " + b.t + " (" + b.y + ")\nworst = min total over Egypt Games = " + w.t + " (" + w.y + ")\ndifference = " + b.t + " − " + w.t + " = " + (b.t - w.t),
     as: t("المقارنة بين دورات مختلفة السنوات وعدد المسابقات مختلف، فهي مقارنة أعداد لا مقارنة مستوى.",
       "The Games compared are in different years with different numbers of events, so this compares counts, not strength."),
     cn: t("أفضل دورة لمصر هي " + edName(b.slug) + " بـ" + b.t + " ميداليات، وأضعفها " + edName(w.slug) + " بميدالية واحدة. الفرق " + (b.t - w.t) + " ميدالية.",
       "Egypt's best Games is " + edName(b.slug) + " with " + b.t + " medals and its weakest " + edName(w.slug) + " with one. The gap is " + (b.t - w.t) + " medals.")
   };
 });

AN("egypt", "تحويل الميداليات إلى ذهب", "Turning medals into gold",
 "نسبة الذهب من ميداليات مصر، ومقارنتها بنسبة الذهب في جدول الدورة نفسها.",
 "Egypt's gold share, compared with the gold share of the whole table at the same Games.",
 ["بيحسب نسبة الذهب في ميداليات مصر، ونسبة الذهب في كل ميداليات الدورة، ويقارن الرقمين.",
  "It computes gold as a share of Egypt's medals and gold as a share of all medals at the same Games, then compares."],
 ["زي ما تقيس نسبة الأهداف من ركلات الجزاء عندك مقابل نسبة كل الفرق في البطولة.",
  "Like comparing your penalty-goal rate with the rate of every team in the tournament."],
 ["عشان تعرف هل مصر بتفوز بالذهب ولا بتجمع برونزاً أكثر من غيرها.",
  "So you see whether Egypt wins gold or collects bronze more than others."],
 function () {
   var slug = "paris-2024", r = row(slug, "EGY"), tot = totalMedals(slug);
   var allGold = 0; (MED[slug] || []).forEach(function (x) { allGold += x[1]; });
   var egGold = 100 * r.g / r.t, wGold = 100 * allGold / tot;
   return {
     figs: [
       [t("ميداليات مصر", "Egypt medals"), fmt(r.t), "", esc(edName(slug)), "egy24_t"],
       [t("ذهب مصر", "Egypt gold"), fmt(r.g), "", esc(edName(slug)), "egy24_g"],
       [t("نسبة الذهب عند مصر", "Egypt's gold share"), pct(egGold), "", "", "egy24_goldshare"],
       [t("نسبة الذهب في الدورة", "Gold share of the Games"), pct(wGold), "", t("كل الدول", "all NOCs"), "egy24_worldgold"]
     ],
     f: "Egypt gold share = " + r.g + " ÷ " + r.t + " = " + fmt(egGold, 1) + "%\nGames gold share = " + allGold + " ÷ " + tot + " = " + fmt(wGold, 1) + "%",
     as: t("النسبة تتأثر بعدد المسابقات ونظامها، وميدالية واحدة بتغيّر النسبة بشدة لما العدد صغير.",
       "The share depends on the event programme, and with a small count one medal moves the share a lot."),
     cn: t("في باريس ٢٠٢٤ كان " + r.g + " من " + r.t + " ميداليات لمصر ذهبية، أي " + pct(egGold) + " مقابل " + pct(wGold) + " لكل ميداليات الدورة.",
       "At Paris 2024, " + r.g + " of Egypt's " + r.t + " medals were gold, " + pct(egGold) + " against " + pct(wGold) + " across the whole Games.")
   };
 });

AN("egypt", "ترتيب مصر: أول وآخر ظهور", "Egypt's rank: first and latest appearance",
 "ترتيب مصر في أول دورة فازت فيها وآخر دورة، والفرق بينهما.",
 "Egypt's rank at its first medal-winning Games and at its latest, and the difference.",
 ["بياخد ترتيب مصر في أول وآخر دورة من جداول المصدر نفسها.",
  "It takes Egypt's rank at its first and latest Games straight from the source tables."],
 ["زي ما تقارن مركزك في أول سباق وآخر سباق.",
  "Like comparing your finishing position in your first race and your last."],
 ["عشان تعرف هل مصر بتتحسن وسط المنافسة ولا بتتراجع، والفرق بين الرقمين مش بس الميداليات.",
  "So you see whether Egypt is moving up or down among competitors, which the medal count alone hides."],
 function () {
   var l = editionsOf("EGY", "A"), a = l[0], b = l[l.length - 1];
   return {
     figs: [
       [t("الترتيب في أول دورة", "Rank at first Games"), String(a.rank), t("من " + tableSize(a.slug), "of " + tableSize(a.slug)), esc(edName(a.slug)), "egy_first_rank"],
       [t("الترتيب في آخر دورة", "Rank at latest Games"), String(b.rank), t("من " + tableSize(b.slug), "of " + tableSize(b.slug)), esc(edName(b.slug)), "egy_last_rank"],
       [t("تحسّن الترتيب", "Rank change"), fmt(a.rank - b.rank), t("مركزاً", "places"), t("موجب = تقدّم", "positive = better"), "egy_rank_change"]
     ],
     f: "first = " + a.y + " rank " + a.rank + "\nlatest = " + b.y + " rank " + b.rank + "\nchange = " + a.rank + " − " + b.rank + " = " + (a.rank - b.rank),
     as: t("عدد الدول الفائزة اتغير كثير بين الدورتين، فالترتيب مش على نفس عدد المنافسين.",
       "The number of winning NOCs changed a lot between the two Games, so the rank is not against the same field size."),
     cn: t("مصر كانت في المركز " + a.rank + " سنة " + a.y + "، وفي المركز " + b.rank + " سنة " + b.y + ". التغيّر " + (a.rank - b.rank) + " مركزاً، مع تغيّر عدد الدول المتنافسة.",
       "Egypt was " + a.rank + "th in " + a.y + " and " + b.rank + "th in " + b.y + ". The change is " + (a.rank - b.rank) + " places, with a different number of competing NOCs.")
   };
 });

AN("egypt", "مصر وتركيا: الفارق عبر الدورات", "Egypt and Türkiye: the gap over time",
 "ميداليات كل من مصر وتركيا في الدورات الصيفية الأخيرة، والفرق بينهما.",
 "Egypt's and Türkiye's medals at recent Summer Games, and the gap between them.",
 ["بيجمع ميداليات البلدين في كل دورة من آخر ٦ دورات صيفية ويحسب الفرق.",
  "It totals both countries' medals at each of the last six Summer Games and computes the gap."],
 ["زي ما تقارن حصاد حقلين جنب بعض سنة بسنة.",
  "Like comparing the harvest of two neighbouring fields year by year."],
 ["عشان تعرف حجم الفارق الحقيقي مع بلد شبه في المنطقة، بدل رقم مصر لوحده.",
  "So you see the real size of the gap with a comparable regional country instead of Egypt's number alone."],
 function () {
   var eds = SUMMER.slice(-6), te = 0, tt = 0;
   var parts = eds.map(function (e) {
     var a = row(e.slug, "EGY"), b = row(e.slug, "TUR");
     var av = a ? a.t : 0, bv = b ? b.t : 0; te += av; tt += bv;
     return e.y + ": " + av + " / " + bv;
   });
   return {
     figs: [
       [t("مصر (٦ دورات)", "Egypt (6 Games)"), fmt(te), t("ميدالية", "medals"), t("آخر ٦ دورات صيفية", "last 6 Summer Games"), "egy6_t"],
       [t("تركيا (٦ دورات)", "Türkiye (6 Games)"), fmt(tt), t("ميدالية", "medals"), t("آخر ٦ دورات صيفية", "last 6 Summer Games"), "tur6_t"],
       [t("الفارق", "Gap"), fmt(tt - te), t("ميدالية", "medals"), t("تركيا − مصر", "Türkiye − Egypt"), "tur6_gap"]
     ],
     f: "Türkiye − Egypt over " + eds[0].y + "–" + eds[eds.length - 1].y + "\n= " + tt + " − " + te + " = " + (tt - te) + "\nby Games: " + parts.join(" · "),
     as: t("المقارنة بعدد الميداليات لا بقيمتها؛ الذهب والبرونز محسوبان بالتساوي في هذا المجموع.",
       "The comparison counts medals, not their value; gold and bronze count equally in this total."),
     cn: t("في آخر ٦ دورات صيفية جمعت مصر " + te + " ميدالية وتركيا " + tt + "، أي فارق " + Math.abs(tt - te) + " ميدالية لصالح " + (tt > te ? "تركيا" : "مصر") + ".",
       "Over the last six Summer Games Egypt won " + te + " medals and Türkiye " + tt + ", a gap of " + Math.abs(tt - te) + " in " + (tt > te ? "Türkiye's" : "Egypt's") + " favour.")
   };
 });

AN("egypt", "مصر وجنوب أفريقيا: تاريخان مختلفان", "Egypt and South Africa: two different histories",
 "أول دورة فازت فيها كل دولة، والمجموع الكلي لكل منهما.",
 "The first Games each country won at, and each one's all-time total.",
 ["بيحدد أول ظهور لكل بلد في جداول الميداليات والمجموع الكلي، ويقارن المسارين.",
  "It finds each country's first appearance in the medal tables and its all-time total, then compares the two paths."],
 ["زي ما تقارن شركتين بدأتا في سنتين مختلفتين: المقارنة العادلة تكون بالمدة لا بالرقم فقط.",
  "Like comparing two companies founded in different years: the fair comparison uses the period, not just the total."],
 ["عشان ماتقارنش رقم بلد ببلد تاني من غير ما تعرف إن واحد بدأ قبله بعقود.",
  "So you never compare one country's number with another's without knowing one started decades earlier."],
 function () {
   var a = editionsOf("EGY", "A"), b = editionsOf("RSA", "A");
   var ta = totalOf("EGY", "A"), tb = totalOf("RSA", "A");
   return {
     figs: [
       [t("أول ميدالية مصر", "Egypt's first medal"), a[0].y, "", esc(edName(a[0].slug)), "egy_first_year"],
       [t("أول ميدالية جنوب أفريقيا", "South Africa's first medal"), b[0].y, "", esc(edName(b[0].slug)), "rsa_first_year"],
       [t("مجموع مصر", "Egypt total"), fmt(ta.t), t("ميدالية", "medals"), t("في " + ta.eds + " دورة", "over " + ta.eds + " Games"), "egy_total2"],
       [t("مجموع جنوب أفريقيا", "South Africa total"), fmt(tb.t), t("ميدالية", "medals"), t("في " + tb.eds + " دورة", "over " + tb.eds + " Games"), "rsa_total"]
     ],
     f: "Egypt: first " + a[0].y + ", total " + ta.t + " over " + ta.eds + " Games\nSouth Africa: first " + b[0].y + ", total " + tb.t + " over " + tb.eds + " Games",
     as: t("جنوب أفريقيا غابت عن دورات بسبب سياسة التمييز العنصري قبل ١٩٩٢، فتاريخها في الجداول متقطّع والمقارنة بالمدة ليست بسيطة.",
       "South Africa was absent from the Games under apartheid before 1992, so its record is interrupted and a period-based comparison is not simple."),
     cn: t("مصر بدأت قبل جنوب أفريقيا بـ" + (b[0].y - a[0].y) + " سنة، وجمعت " + ta.t + " ميدالية مقابل " + tb.t + ". المقارنة تحتاج الانتباه لانقطاع جنوب أفريقيا.",
       "Egypt started " + (b[0].y - a[0].y) + " years before South Africa and has " + ta.t + " medals against " + tb.t + ". The comparison must note South Africa's interruption.")
   };
 });
