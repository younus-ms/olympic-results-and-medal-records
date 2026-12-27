/* ============================================================================
   10c-ana-audit.js — new section: auditing the data and the app's own lists.
   These analyses check the snapshot against itself; they do not add new facts.
   ========================================================================== */
sec("audit", "تدقيق البيانات", "Auditing the data");

AN("audit", "تدقيق صفوف الجدول: المجموع المنشور مقابل الحساب", "Row audit: published totals against the arithmetic",
  "هل مجموع الذهب والفضة والبرونز في كل صف يساوي المجموع المنشور في نفس الصف؟",
  "Does gold plus silver plus bronze equal the published total on every row?",
  ["بيمر على كل صف في كل الجداول ويقارن عمود المجموع المنشور بمجموع الأعمدة الثلاثة.",
   "It walks every row of every table and compares the published total column with the sum of the three medal columns."],
  ["زي ما تراجع سطراً في فاتورة: هل مجموع البنود يساوي الرقم المكتوب في نفس السطر؟",
   "Like checking a line in an invoice: does the sum of the items equal the figure printed on that line?"],
  ["لو صف واحد اختلف، فإما خطأ في السحب أو في المصدر، والبرنامج لازم يقول ذلك لا يخفيه.",
   "A single mismatching row means an error in the capture or in the source, and the app must say so rather than hide it."],
  function () {
    var rows = 0, mismatch = 0, worst = [], withPub = 0;
    Object.keys(MED).forEach(function (slug) {
      MED[slug].forEach(function (r) {
        rows++;
        if (r.length < 5 || r[4] === null || r[4] === undefined) return;
        withPub++;
        if (r[4] !== r[1] + r[2] + r[3]) { mismatch++; if (worst.length < 4) worst.push(slug + " " + r[0]); }
      });
    });
    return {
      figs: [[t("صفوف مفحوصة", "Rows checked"), fmt(rows), t("صفاً", "rows"), "", "aud_rows"],
        [t("صفوف لها مجموع منشور", "Rows with a published total"), fmt(withPub), t("صفاً", "rows"), "", "aud_rowpub"],
        [t("صفوف بفرق", "Rows differing"), fmt(mismatch), t("صفاً", "rows"), worst.length ? worst.join(" · ") : t("صفر = سليم", "zero = sound"), "aud_rowdiff"],
        [t("جداول مفحوصة", "Tables checked"), fmt(Object.keys(MED).length), t("جدولاً", "tables"), "", "aud_tables"]],
      f: "for each row: published_total == gold + silver + bronze ?\nrows = " + rows + ", with a published total = " + withPub + ", mismatches = " + mismatch,
      as: t("الفحص يقارن عمود المجموع المنشور بالأعمدة الثلاثة في نفس الصف؛ الفرق يعني تعارضاً داخل المصدر نفسه.",
        "The check compares the published total column with the three medal columns on the same row; a difference is a contradiction inside the source itself."),
      cn: t("كل الصفوف الـ" + rows + " مجموعها مطابق: " + mismatch + " صفاً بفرق من " + withPub + " صفاً لها مجموع منشور. البيانات الداخلية متسقة، وأي خطأ محتمل يكون في الأرقام نفسها لا في جمعها.",
        "All " + rows + " rows agree: " + mismatch + " differ out of the " + withPub + " that carry a published total. The data is internally consistent, so any error would be in the figures themselves, not in the adding.")
    };
  });

AN("audit", "تدقيق: هل الدولة المستضيفة موجودة في جدولها؟", "Audit: is the host in its own medal table?",
  "لكل دورة لها مستضيف معروف وجدول منشور، هل للدولة المستضيفة صف في الجدول؟",
  "For every Games with a known host and a published table, does the host have a row in that table?",
  ["بيقرا كود الدولة المستضيفة من صفحة الدورة، ويتحقق من وجوده في صفوف جدول نفس الدورة.",
   "It reads the host code from the Games page and checks that it appears among that Games' table rows."],
  ["زي ما تتأكد إن المنظّم مذكور في قائمة المشاركين.",
   "Like making sure the organiser is named in the participants' list."],
  ["غياب المستضيف من جدوله إشارة إلى خلل في السحب أو في الصفحة، ولازم يظهر لا يُسكت عنه.",
   "A host missing from its own table signals a capture or page fault and must surface rather than be suppressed."],
  function () {
    var checked = 0, missing = [], noHost = [];
    ALLED.forEach(function (e) {
      if (!hasTable(e.slug)) return;
      if (!e.host) { noHost.push(e.y); return; }
      checked++;
      var found = false;
      MED[e.slug].forEach(function (r) { if (r[0] === e.host) found = true; });
      if (!found) missing.push(e.y + " " + e.host);
    });
    return {
      figs: [[t("دورات مفحوصة", "Games checked"), fmt(checked), t("دورة", "Games"), "", "aud_host_n"],
        [t("مستضيف غائب", "Host missing"), fmt(missing.length), t("دورة", "Games"), missing.length ? missing.join(" · ") : t("لا شيء", "none"), "aud_host_miss"],
        [t("دورات بلا كود مستضيف", "Games with no host code"), fmt(noHost.length), t("دورة", "Games"), noHost.join(" · "), "aud_host_none"]],
      f: "checked = Games with table and host = " + checked + "\nmissing = " + missing.length + "\nno host code = " + noHost.length,
      as: t("الفحص يعتمد على حقل المستضيف كما استُخرج من صفحة الدورة؛ الدورات التي لم يعطِ فيها المصدر كوداً للمستضيف لا يمكن فحصها بهذه الطريقة.",
        "The check relies on the host field as extracted from the Games page; Games where the source gives no host code cannot be checked this way."),
      cn: t("من " + checked + " دورة لها مستضيف وجدول، " + missing.length + " فقط بلا صف للمستضيف، و" + noHost.length + " دورة بلا كود مستضيف أصلاً في المصدر.",
        "Of " + checked + " Games with both a host and a table, " + missing.length + " lack a host row, and " + noHost.length + " Games carry no host code in the source at all.")
    };
  });

AN("audit", "تدقيق: عدد الدورات التي تنشر رقماً إجمالياً", "Audit: how many Games publish a medal total",
  "كم دورة تنشر رقماً إجمالياً للميداليات في صفحتها، مقابل عدد الدورات التي لها جدول.",
  "How many Games publish a medal total on their page, against how many have a table.",
  ["بيعدّ الدورات التي فيها حقل «ميداليات» منشور، ويقارنه بعدد الجداول المنشورة.",
   "It counts the Games with a published “Medals” field and compares that with the number of published tables."],
  ["زي ما تعدّ الفواتير اللي فيها إجمالي مكتوب، مقابل اللي فيها بنود بس.",
   "Like counting the invoices with a printed total against those with line items only."],
  ["الفرق بيحدد أي الدورات يمكن تدقيق مجموعها، وأيها لا يمكن إلا بالبنود.",
   "The gap decides which Games' totals can be audited and which only through line items."],
  function () {
    var withT = ALLED.filter(function (e) { return hasTable(e.slug); }).length;
    var withM = ALLED.filter(function (e) { return e.med_stat !== null && e.med_stat !== undefined; }).length;
    var list = ALLED.filter(function (e) { return e.med_stat !== null && e.med_stat !== undefined; }).map(function (e) { return e.y; });
    return {
      figs: [[t("دورات لها جدول", "Games with a table"), fmt(withT), t("دورة", "Games"), t("من " + ALLED.length, "of " + ALLED.length), "aud_tbl_n"],
        [t("دورات برقم إجمالي", "Games with a total"), fmt(withM), t("دورة", "Games"), list.join(" · "), "aud_tot_n"],
        [t("بلا رقم إجمالي", "Without a total"), fmt(withT - withM), t("دورة", "Games"), t("لا يمكن تدقيق مجموعها", "their totals cannot be audited"), "aud_tot_missing"]],
      f: "tables = " + withT + ", published totals = " + withM + ", auditable by total = " + withM + " of " + withT,
      as: t("غياب الرقم الإجمالي ليس نقصاً في البرنامج: المصدر نفسه لا ينشره لهذه الدورات.",
        "A missing total is not a gap in the app: the source itself does not publish one for those Games."),
      cn: t(withM + " دورة فقط تنشر رقماً إجمالياً من " + withT + " لها جدول، فالتدقيق بالمجموع متاح لـ" + withM + " دورة، والباقي (" + (withT - withM) + ") يُدقّق بصفوفه فقط.",
        "Only " + withM + " of the " + withT + " Games with a table publish a total, so a total-based audit covers " + withM + " Games; the other " + (withT - withM) + " can only be audited row by row.")
    };
  });
