# دليل الكود — Code guide

## البنية / Layout
```
src/head.html             رأس الصفحة + <style>
src/style.css             كل التنسيقات (RTL/LTR، بطاقات، جداول، شروح، شرائح الشروح)
src/body.html             الهيكل: رأس، تبويبات، main#view، تذييل
src/js/01-core.js         البيانات، اللغة، التنسيق، linfit، niceStep، رسوم SVG يدوية
src/js/02-ex.js           قاموس الشروح EX + عارض «شرح مبسط»
src/js/03-screens.js      نظرة عامة، المسار، مقارنة، محاكاة (٥ كتل: خط، هدف، سباق، برنامج/نصيب، سلّم)
src/js/04-ana-core.js     محرّك التحليلات: sec() / A() / anaCard() / viewAnalyses()
src/js/05-ana-egypt.js    القسم ١ (مكتوب يدوياً) + AN()
src/js/06-ana-factory.js  قوالب: T_total, T_mix, T_drought
src/js/06b-ana-t2.js      قوالب ٢ + مساعدات: giniOf, medianOf, goldNocs, topGoldShare,
                          winRate, medPerEv, athPerEv, corr, pointsOrder, T_ends
src/js/07-ana-s2.js       بقية القسم ١ + القسم ٢ + قوالب T_trend/T_nocs/T_conc/T_hhi
src/js/07b-ana-s1b.js     القسم ١: بقية دول المنطقة + نصيب مصر من المجموعة
src/js/07c-ana-s1c.js     القسم ١: المئين، العقود، متوسط الحصاد
src/js/07d-ana-s2b.js     القسم ٢: قوالب T_ends + جدول النقاط ٥-٣-١
src/js/07e-ana-s2c.js     القسم ٢: الارتباط ودخول/خروج الدول + بداية قسم التوزيع
src/js/07f-ana-s2d.js     قسم التوزيع: الشتاء + نصيب أعلى ١٠
src/js/08-ana-s34.js      القسم ٣ (صيف/شتاء) + T_leader/T_single/T_host
src/js/08b-ana-s3b.js     القسم ٣: ميداليات لكل مسابقة ورياضي لكل مسابقة
src/js/08c-ana-s3c.js     القسم ٣: تقاطع الموسمين، نمو الشتاء، حجم البعثة
src/js/09-ana-s45.js      القسم ٤: T_extreme والحصاد الأكبر
src/js/09b-ana-s4b.js     القسم ٤: السلاسل، عقود أول ميدالية، أكبر قفزة/هبوط، بلا ذهب
src/js/09c-ana-s4c.js     القسم ٤: كثافة الذهب، أكبر ذهبيات، المدن المكررة، أكبر جدول
src/js/10-ana-s5.js       القسم ٥: الإسقاط والتدقيق
src/js/10b-ana-s5b.js     القسم ٥: حساب عكسي، سباق، إسقاطات إضافية، حساسية
src/js/10c-ana-audit.js   قسم التدقيق: الصفوف، المستضيف، الأرقام الإجمالية
src/js/10d-ana-audit2.js  قسم التدقيق: البرونز، غياب كود المستضيف، الفائزون/المشاركون، التغطية، التكرار، أكواد البرنامج
src/js/11-wire.js         شاشة المصادر، CSV، التوجيه، selfTest()، dumpFigures()، boot()
build/build.py            التجميع إلى dist/Olympic-Results.html
verify/verify.py          إعادة حساب مستقلة (٣٦١ رقماً) ومقارنة بما طبعته الصفحة
verify/browser.py         Chrome بلا واجهة → verify/figures.json
```

## البناء / Build
```bash
python3 build/build.py          # → dist/Olympic-Results.html
```
`build.py` يدمج: head + style + body + `<script id="od-data">` (JSON) + ملفات JS بالترتيب. ملفات التحليلات (٠٥–١٠د) تُلفّ في `__buildANA()` وتُستدعى مرتين (عربي ثم إنجليزي) ثم تُدمج النصوص، لأن القوالب تبني عناوينها عبر `t()` وقت التعريف. أي ملف تحليل جديد يجب أن يُضاف إلى `JS_ORDER` و`SEC_FILES` في `build.py`.

## كيف تضيف تحليلاً / Add an analysis
```js
AN("egypt", "عنوان عربي", "English title",
   "ملخص عربي", "English summary",
   ["بيقيس إيه"], ["تشبيه بسيط"], ["ليه يهمك"],
   function () {
     return {
       figs: [["التسمية", fmt(x), "وحدة", "المصدر", "مفتاح_فريد"]],
       f: "المعادلة بأرقام حقيقية",
       as: t("الافتراض", "Assumption"),
       cn: t("الخلاصة", "Conclusion")
     };
   });
```
- `AN` يقبل ٧ أو ٩ وسائط (الوظيفة الأخيرة هي `run`). نصوص الشرح مصفوفة من عنصرين [عربي، إنجليزي].
- `data-k` في `figs` هو ما يقرأه `dumpFigures()` ويقارنه `verify.py`؛ أي مفتاح جديد يحتاج تعريفاً مستقلاً في `verify.py` وإلا سيظهر كـ MISSING.
- القوالب (`T_total`, `T_ends`, `T_trend`, `T_conc` …) تُنشئ التحليل بلغتين في تمريرة واحدة، وتُحسب أرقامها وقت العرض.

## الأرقام / Numbers
- `row(slug, noc)` صف الميداليات `[noc, g, s, b, published_total]`، `totalMedals(slug)`، `rankOf(slug, noc)` (ذهب ثم فضة ثم برونز)، `share`، `hhi`، `linfit`، `projSeries`.
- `giniOf`, `medianOf`, `goldNocs`, `topGoldShare`, `winRate`, `medPerEv`, `athPerEv`, `corr`, `pointsOrder` في `06b-ana-t2.js`.
- القيم الغائبة `null` تُطبع «—» ولا تُستبدل بصفر إلا حين يعني الغياب صفر ميدالية (دورة لها جدول ولا صف للدولة).
- العنصر الخامس في صف الميداليات هو المجموع المنشور في المصدر، ويُستخدم في تدقيق الصفوف فقط.

## التحقق / Verification
```bash
python3 verify/browser.py       # Chrome → verify/figures.json (399 مفتاحاً)
python3 verify/verify.py        # 361 رقماً: 361 مطابقة، 0 اختلاف
```
`verify.py` لا يستورد شيئاً من التطبيق: يقرأ `data/raw/*.csv` فقط ويعيد تنفيذ كل قاعدة (الترتيب، الأنصبة، HHI، جيني، الوسيط، الارتباط، الإسقاطات، الحساب العكسي، التدقيق).

## إعادة السحب من المصدر / Re-scraping
لكل دورة: `https://www.olympics.com/en/olympic-games/<slug>/medals` (الجدول) و`https://www.olympics.com/en/olympic-games/<slug>` (التاريخ/المستضيف/الرياضيون/الفرق/المسابقات). الجدول موجود في HTML المبني على الخادم؛ الصفحات الحديثة (٢٠١٢+) تحتاج تنفيذ JavaScript لقراءة الصفوف.

## ملاحظات صيانة / Maintenance notes
- أكواد الدول كما ينشرها المصدر: جنوب أفريقيا `RSA` وليست `ZAF`، وكينيا `KEN`، ونيجيريا `NGR`. أي كود خاطئ في `FOCUS` يعطي أصفاراً بلا خطأ — لذلك يوجد تحليل تدقيق يقارن أكواد البرنامج بأكواد البيانات.
- `niceStep()` في `01-core.js` يجعل محور الرسم بخطوات مستديرة (٠، ٢، ٤…) بدل قيم مكسورة.
