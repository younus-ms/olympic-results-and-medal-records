/* ============================================================================
   07b-ana-s1b.js — section 1 continued: the rest of the focus countries, their
   medal mix and their longest droughts. Built from the shared templates.
   ========================================================================== */
T_total("TUN", "A", "egypt", "تونس في الألعاب: ", "Tunisia at the Games: ");
T_total("ALG", "A", "egypt", "الجزائر في الألعاب: ", "Algeria at the Games: ");
T_total("KEN", "A", "egypt", "كينيا في الألعاب: ", "Kenya at the Games: ");
T_total("NGR", "A", "egypt", "نيجيريا في الألعاب: ", "Nigeria at the Games: ");
T_total("RSA", "A", "egypt", "جنوب أفريقيا في الألعاب: ", "South Africa at the Games: ");
T_mix("TUR", "egypt");
T_mix("MAR", "egypt");
T_mix("KSA", "egypt");
T_drought("TUR", "egypt");
T_drought("MAR", "egypt");

/* ---- Egypt inside its own region: share, gold mix, rank position, decades ---- */
AN("egypt", "نصيب مصر من ميداليات دول المنطقة", "Egypt's share of the region's medals",
  "ميداليات مصر كنسبة من ميداليات الدول العشر المتابَعة في آخر ٦ دورات صيفية.",
  "Egypt's medals as a share of the ten focus countries' medals over the last six Summer Games.",
  ["بيجمع ميداليات مصر وميداليات الدول العشر في آخر ٦ دورات صيفية، ويقسم الأولى على الثانية.",
   "It totals Egypt's medals and the ten focus countries' medals over the last six Summer Games, then divides one by the other."],
  ["زي ما تقيس نصيب محل واحد من مبيعات سوق فيه عشرة محلات في نفس الشارع.",
   "Like measuring one shop's share of sales in a street with ten shops."],
  ["النسبة بتقول هل مصر بتكبر جوه مجموعتها ولا المجموعة بتكبر أسرع منها.",
   "The share shows whether Egypt is growing inside its group or the group is growing faster."],
  function () {
    var eds = SUMMER.slice(-6), eg = 0, grp = 0;
    eds.forEach(function (e) {
      FOCUS.forEach(function (c) { var r = row(e.slug, c); if (r) grp += r.t; });
      var m = row(e.slug, "EGY"); if (m) eg += m.t;
    });
    return {
      figs: [[t("ميداليات مصر", "Egypt"), fmt(eg), t("ميدالية", "medals"), t("آخر ٦ دورات", "last 6 Games"), "reg_egy"],
        [t("ميداليات المجموعة", "The group"), fmt(grp), t("ميدالية", "medals"), t("١٠ دول", "10 countries"), "reg_grp"],
        [t("نصيب مصر", "Egypt's share"), pct(100 * eg / grp), "", "", "reg_share"]],
      f: "share = Egypt ÷ Σ(focus countries) = " + eg + " ÷ " + grp + " = " + fmt(100 * eg / grp, 1) + "%",
      as: t("المجموعة محددة بقائمة الدول العشر التي يتابعها البرنامج، وليست كل دول المنطقة فعلياً.",
        "The group is the ten countries the app follows, not every country in the region."),
      cn: t("مصر أخدت " + pct(100 * eg / grp) + " من ميداليات المجموعة في آخر ٦ دورات، أي " + eg + " من " + grp + ". الباقي موزّع على تسع دول.",
        "Egypt took " + pct(100 * eg / grp) + " of the group's medals over the last six Games, " + eg + " of " + grp + ". The rest is split among nine countries.")
    };
  });

AN("egypt", "مصر والمجموعة: نسبة الذهب", "Egypt and the group: the gold share",
  "نسبة الذهب في ميداليات مصر مقابل نسبته في ميداليات الدول العشر، آخر ٦ دورات صيفية.",
  "Gold as a share of Egypt's medals against its share of the ten focus countries' medals, last six Summer Games.",
  ["بيحسب نسبة الذهب في ميداليات مصر ونسبته في ميداليات المجموعة، ويقارن الرقمين في نفس الفترة.",
   "It computes gold as a share of Egypt's medals and of the group's medals over the same span, then compares."],
  ["زي ما تقارن نسبة الأهداف الحاسمة عند لاعب بنسبتها في فريقه كله.",
   "Like comparing one player's share of decisive goals with the whole team's."],
  ["لو نسبة الذهب عند مصر أقل من المجموعة، فميدالياتها تأتي من المراكز الأدنى أكثر من جيرانها.",
   "If Egypt's gold share sits below the group's, its medals come from lower places more than its neighbours' do."],
  function () {
    var eds = SUMMER.slice(-6), eg = 0, egg = 0, grp = 0, grpg = 0;
    eds.forEach(function (e) {
      FOCUS.forEach(function (c) { var r = row(e.slug, c); if (r) { grp += r.t; grpg += r.g; } });
      var m = row(e.slug, "EGY"); if (m) { eg += m.t; egg += m.g; }
    });
    var a = 100 * egg / eg, b = 100 * grpg / grp;
    return {
      figs: [[t("ذهب مصر", "Egypt gold"), fmt(egg), t("من " + eg, "of " + eg), "", "regg_egy"],
        [t("نسبة الذهب عند مصر", "Egypt's gold share"), pct(a), "", "", "regg_share"],
        [t("نسبة الذهب في المجموعة", "The group's gold share"), pct(b), "", "", "regg_grp"],
        [t("الفرق", "Difference"), sgn(a - b, 1), t("نقطة مئوية", "points"), "", "regg_gap"]],
      f: "Egypt = " + egg + " ÷ " + eg + " = " + fmt(a, 1) + "%\ngroup = " + grpg + " ÷ " + grp + " = " + fmt(b, 1) + "%\ndifference = " + fmt(a - b, 1) + " points",
      as: t("الأعداد صغيرة، فميدالية ذهبية واحدة تحرّك النسبة بعدة نقاط، والمقارنة وصفية لا حكم على المستوى.",
        "The counts are small, so one gold moves the share by several points; the comparison describes, it does not judge level."),
      cn: t("ذهب مصر " + pct(a) + " من ميدالياتها مقابل " + pct(b) + " في المجموعة، أي فرق " + fmt(Math.abs(a - b), 1) + " نقطة " + (a < b ? "لصالح المجموعة" : "لصالح مصر") + ".",
        "Egypt's gold is " + pct(a) + " of its medals against " + pct(b) + " for the group, a gap of " + fmt(Math.abs(a - b), 1) + " points " + (a < b ? "in the group's favour" : "in Egypt's favour") + ".")
    };
  });
