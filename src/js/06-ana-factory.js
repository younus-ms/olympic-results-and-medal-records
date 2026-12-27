/* ============================================================================
   06-ana-factory.js — analysis templates used to build the remaining analyses.
   ========================================================================== */
function mixOf(code, season) {
  var o = totalOf(code, season);
  return { o: o, g: o.t ? 100 * o.g / o.t : null, s: o.t ? 100 * o.s / o.t : null, b: o.t ? 100 * o.b / o.t : null };
}
function seriesBy(code, season, key) {
  return edsOf(season).filter(function (e) { return hasTable(e.slug); }).map(function (e) {
    var r = row(e.slug, code);
    if (key === "rank") return [e.y, r ? rankOf(e.slug, code) : null];
    return [e.y, r ? r[key] : 0];
  });
}
function trends(season, key) {
  return edsOf(season).filter(function (e) { return hasTable(e.slug) && e[key] !== null && e[key] !== undefined; })
    .map(function (e) { return [e.y, e[key]]; });
}
/* generic template: country total on a season */
function T_total(code, season, secId, extraAr, extraEn) {
  AN(secId, t(extraAr + (season === "W" ? "الشتاء" : "الصيف"), extraEn + (season === "W" ? "Winter" : "Summer")),
    t("مجموع الميداليات وعدد الدورات التي فازت فيها.", "Medal total and the number of Games won at."),
    [t("بيجمع كل صفوف الدولة في جداول " + (season === "W" ? "الشتاء" : "الصيف") + " المخزّنة.", "It sums every row for the country across the stored " + (season === "W" ? "Winter" : "Summer") + " tables.")],
    [t("زي ما تجمع حصاد موسم كامل في رقم واحد.", "Like adding a whole season's harvest into one number.")],
    [t("لأن المقارنة تحتاج رقماً واحداً أولاً، ثم تفصيله.", "Because a comparison needs one number first, then its breakdown.")],
    function () {
      var o = totalOf(code, season), last = o.list[o.list.length - 1];
      return {
        figs: [[t("المجموع", "Total"), fmt(o.t), t("ميدالية", "medals"), "", "tot_" + code + "_" + season],
          [t("ذهب", "Gold"), fmt(o.g), "", "", "gold_" + code + "_" + season],
          [t("دورات", "Games"), fmt(o.eds), t("دورة", "Games"), last ? esc(edName(last.slug)) + " " + t("آخرها", "latest") : "", "eds_" + code + "_" + season]],
        f: "total = " + o.g + " + " + o.s + " + " + o.b + " = " + o.t + " over " + o.eds + " Games",
        as: t("الدورات التي لا يوجد لها جدول منشور مستبعدة، والغياب عن الجدول يعني صفراً.",
          "Games without a published table are excluded; absence from a table means zero."),
        cn: t(nname(code) + " جمعت " + o.t + " ميدالية في " + o.eds + " دورة " + (season === "W" ? "شتوية" : "صيفية") + ".",
          nname(code) + " has " + o.t + " medals from " + o.eds + " " + (season === "W" ? "Winter" : "Summer") + " Games.")
      };
    });
}
/* medal mix */
function T_mix(code, secId) {
  AN(secId, t("تركيبة ميداليات " + nname(code), "The mix of " + nname(code) + "'s medals"),
    t("نسبة الذهب والفضة والبرونز من مجموع الدولة.", "Gold, silver and bronze as shares of the country's total."),
    [t("بيقسّم مجموع الدولة إلى الأنواع الثلاثة كنسب مئوية.", "It splits the country's total into the three colours as percentages.")],
    [t("زي ما تفصل محتوى صندوق إلى ثلاث فئات وتقيس نصيب كل فئة.", "Like sorting a box into three categories and measuring each share.")],
    [t("النسبة بتوضح هل الدولة بتفوز بالمركز الأول ولا بتجمع مراكز متأخرة.", "The share shows whether the country wins top places or collects lower ones.")],
    function () {
      var m = mixOf(code, "A");
      return {
        figs: [[t("ذهب", "Gold"), pct(m.g), "", "", "mix_g_" + code], [t("فضة", "Silver"), pct(m.s), "", "", "mix_s_" + code],
          [t("برونز", "Bronze"), pct(m.b), "", "", "mix_b_" + code], [t("المجموع", "Total"), fmt(m.o.t), t("ميدالية", "medals"), "", "mix_t_" + code]],
        f: "gold% = " + m.o.g + " ÷ " + m.o.t + " = " + fmt(m.g, 1) + "%\nsilver% = " + m.o.s + " ÷ " + m.o.t + " = " + fmt(m.s, 1) + "%\nbronze% = " + m.o.b + " ÷ " + m.o.t + " = " + fmt(m.b, 1) + "%",
        as: t("الأنواع الثلاثة محسوبة بالتساوي في المجموع؛ لا وزن مضاعف للذهب هنا.",
          "The three colours count equally in this total; gold is not weighted here."),
        cn: t("من " + m.o.t + " ميدالية، " + fmt(m.g, 1) + "% ذهب و" + fmt(m.b, 1) + "% برونز.",
          "Of " + m.o.t + " medals, " + fmt(m.g, 1) + "% are gold and " + fmt(m.b, 1) + "% bronze.")
      };
    });
}
/* longest gap between medal-winning Games */
function T_drought(code, secId) {
  AN(secId, t("أطول فترة بلا ميداليات: " + nname(code), "The longest medal drought: " + nname(code)),
    t("أطول فرق زمني بين دورتين فازت فيهما الدولة بميدالية.", "The longest interval between two Games where the country won a medal."),
    [t("بيرتّب دورات الدولة الفائزة ويقيس الفرق بين كل دورتين متتاليتين.", "It orders the country's winning Games and measures the interval between consecutive ones.")],
    [t("زي ما تقيس أطول فترة في سجل لاعب من غير أي لقب.", "Like measuring a player's longest run without a title.")],
    [t("الفجوة بتوضح إن الغياب عن الميداليات كان فترة كاملة مش سنة واحدة.", "The gap shows the drought was a whole era, not one year.")],
    function () {
      var l = editionsOf(code, "A"), best = null;
      for (var i = 1; i < l.length; i++) { var d = l[i].y - l[i - 1].y; if (!best || d > best.d) best = { d: d, a: l[i - 1], b: l[i] }; }
      return {
        figs: [[t("أطول فجوة", "Longest gap"), fmt(best.d), t("سنة", "years"), esc(edName(best.a.slug)) + " → " + esc(edName(best.b.slug)), "drought_" + code],
          [t("عدد الدورات الفائزة", "Winning Games"), fmt(l.length), "", "", "droughtn_" + code]],
        f: "gap = " + best.b.y + " − " + best.a.y + " = " + best.d + " years",
        as: t("الفجوة بالسنين الميلادية، والدورات الصيفية كل أربع سنوات، فقد تعني غياباً عن ثلاث دورات.",
          "The gap is in calendar years; Summer Games are four years apart, so it can span three missed editions."),
        cn: t("أطول فجوة بين ميداليتين هي " + best.d + " سنة، من " + best.a.y + " إلى " + best.b.y + ".",
          "The longest gap between medals is " + best.d + " years, from " + best.a.y + " to " + best.b.y + ".")
      };
    });
}
