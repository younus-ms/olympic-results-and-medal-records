/* ============================================================================
   02-ex.js — plain-language explanations for every screen, chart, table, control.
   ========================================================================== */
var EX = {
"screen:overview": {
 what: ["الصفحة دي بتعرض الميداليات الرسمية لمصر في كل دورات الألعاب الأولمبية اللي فازت فيها، وآخر دورة اتلعبت (باريس ٢٠٢٤) كصورة سريعة للعالم كله.",
        "This screen shows Egypt's official medals in every Olympic Games where it won any, and the latest Games (Paris 2024) as a quick picture of the whole world."],
 ana: ["زي كشف حساب بنكي: فوق فيه الرصيد الحالي (آخر دورة)، وتحته كل الحركات القديمة بسنة كل واحدة. مش رقم واحد مبهم في نص الصفحة.",
       "Like a bank statement: the current balance on top (the latest Games), and below it every older entry with its year. Not one mysterious number in the middle of the page."],
 where: ["كل رقم من صفحة الميداليات الرسمية على موقع اللجنة الأولمبية الدولية، ومكتوب تحت كل رقم اسم الدورة وسنتها والصيف/الشتاء.",
         "Every number comes from the official medal-table page on the IOC's Olympic Games site, and each figure names its Games, year and season."],
 why: ["عشان تعرف موقع مصر في دقيقة، وفي نفس الوقت تقدر تتأكد من أي رقم بنفسك من صفحة المصادر.",
       "So you can see where Egypt stands in a minute, and still check any number yourself from the sources screen."]
},
"screen:series": {
 what: ["الصفحة دي بتعرض مسار دولة واحدة عبر الدورات: تختار الدولة والمقياس (ميداليات، ذهب، ترتيب، نسبة)، وتشوف كل دورة برقمها في رسم وجدول.",
        "This screen shows one country's path across Games: you pick the country and the measure (medals, golds, rank, share) and see every Games with its number in a chart and a table."],
 ana: ["زي رسم طول الطفل كل عيد ميلاد: النقط هي الدورات اللي فيها رقم، والخط بينها بيوضح الاتجاه. السنين اللي مافيهاش ميدالية تظهر كصفر لو الدولة شاركت، أو كفراغ لو مافيش جدول أصلاً.",
       "Like plotting a child's height every birthday: the dots are the Games with a number, and the line shows the direction. Games with no medal show as zero when the country took part; a true gap appears only where no table exists at all."],
 where: ["من جدول الميداليات المنشور لكل دورة. الغياب عن الجدول معناه «صفر ميدالية في الدورة دي»، إلا في ١٩٠٠ و١٩٠٤ فمافيش جدول رسمي منشور أصلاً.",
         "From each Games' published medal table. Absence from a table means zero medals at that Games, except 1900 and 1904 where no official table is published at all."],
 why: ["الاتجاه أهم من دورة واحدة. الرسم بيوريك هل البلد بيتحسن ولا واقف، والجدول بيديك الرقم اللي تنقله.",
       "The trend matters more than one Games. The chart shows whether a country is improving or stalling, and the table gives the number to quote."]
},
"screen:compare": {
 what: ["مقارنة في اتجاهين: ترتيب كل الدول في دورة واحدة تختارها، وجدول يقارن دولتك المختارة بدول تانية عبر كل الدورات.",
        "A comparison in two directions: the full ranking of one Games you pick, and a table comparing your chosen country with others across all Games."],
 ana: ["زي ما تحط عربيات على ميزان واحد في يوم واحد (الدورة الواحدة)، وزي ما تتابع نفس العربيات على سنين (الجدول). الاتنين مقارنة، بس واحدة أفقية وواحدة رأسية.",
       "Like weighing several cars on one scale on one day (a single Games), and like following the same cars over years (the table). Both are comparisons, one across countries and one across time."],
 where: ["من جداول الميداليات الرسمية. في المقارنة الأفقية كل الدول في نفس الدورة، فالمقارنة عادلة؛ في الجدول كل خلية بسنتها.",
         "From the official medal tables. In the cross-country view every country is measured at the same Games, so the comparison is fair; in the table every cell carries its year."],
 why: ["عشان ماتقراش رقم بلد لوحده. الفرق عن الدول الشبه هو اللي بيديه معنى.",
       "So you do not read a country's number alone. The gap to comparable countries is what gives it meaning."]
},
"screen:simulate": {
 what: ["القسم ده بياخد أرقام مقاسة ويطبّق عليها معدل تغيير تختاره أنت، لدورات جاية. مش بيانات: ده حساب ظاهر بالمعادلة، ومكتوب عليه «إسقاط» في كل مكان.",
        "This section takes measured figures and applies a rate of change you choose, forward to future Games. It is not data: it is arithmetic with the formula shown, and it is labelled a projection everywhere."],
 ana: ["زي ما تحسب ميعاد وصولك لو مشيت بنفس السرعة الحالية: الرقم مفيد للتخطيط، لكنه مش وعد — لو السرعة اتغيرت، الوصول يتغير.",
       "Like working out your arrival time if you keep your current speed: useful for planning, but not a promise. If the speed changes, the arrival time changes."],
 where: ["نقطة البداية رقم حقيقي من الجدول الرسمي (دورة وسنة مكتوبين). باقي الأرقام حساب البرنامج من المعدل اللي اخترته، ومفيش أي رقم منها منشور.",
         "The starting point is a real number from the official table (Games and year named). Every later number is this app's arithmetic from the rate you chose; none of them is published."],
 why: ["عشان تشوف أثر معدل معين: لو التحسن استمر بنفس السرعة، فين نكون في ٢٠٢٨؟ ولو أبطأ، إيه الفرق؟",
       "So you can see what a given rate does: if the trend continues at the same speed, where do we land in 2028, and what changes if it slows?"]
},
"screen:analyses": {
 what: ["الصفحة دي فيها التحليلات المرقّمة: كل واحد بيحسب أرقامه من الجداول المخزّنة، ويكتب المعادلة والافتراض والخلاصة بالكلام العادي.",
        "This screen holds the numbered analyses: each one computes its figures from the stored tables and writes the formula, the assumption and a plain-language conclusion."],
 ana: ["زي تقرير حكم مباراة: النتيجة، ثم كيف احتُسبت، ثم جملة واحدة معناها إيه. مش جدول أرقام من غير تفسير.",
       "Like a referee's report: the score, then how it was counted, then one sentence on what it means. Not a table of numbers with no reading."],
 where: ["من نفس اللقطة المخزّنة من الموقع الرسمي. كل تحليل بيسمّي الدورة والدولة جوه أرقامه.",
         "From the same stored snapshot of the official site. Every analysis names its Games and country inside its own figures."],
 why: ["عشان تعرف مش بس الرقم، لكن إيه اللي بيقوله وإيه اللي مايقولوش. التحليل بيقف عند الوصف، ومابيدّعيش سبب.",
       "So you get not just the number but what it does and does not say. The analyses stop at description and do not claim causes."]
},
"screen:sources": {
 what: ["الصفحة دي بتقول المصدر بالظبط: مين نشر البيانات، بأي ترخيص، إزاي البرنامج سحبها، وإيه حدودها.",
        "This screen states the source exactly: who published the data, under which licence, how the app obtained it, and what its limits are."],
 ana: ["زي الملصق على علبة دواء: المادة، الجرعة، والتحذيرات. لو مش عارف المصدر، مش تقدر تعتمد على الرقم.",
       "Like the label on a medicine box: the ingredient, the dose, and the warnings. Without the source you cannot rely on the number."],
 where: ["فيها رابط كل دورة كما هو، وتاريخ السحب، وقائمة الدورات اللي مافيهاش جدول منشور.",
         "It lists each Games' own link, the download date, and the editions where no table is published."],
 why: ["عشان أي حد يقدر يعيد نفس الأرقام بنفسه، ويعرف إيه اللي البرنامج ماعندهوش إجابة عليه.",
       "So anyone can reproduce the same numbers, and know what this app does not answer."]
},
"chart:egy-trend": {
 what: ["أعمدة: كل عمود دورة، وطوله عدد ميداليات مصر فيها. الأعمدة الغائبة معناها صفر ميدالية في دورة شاركت فيها مصر.",
        "Columns: each column is a Games, its height Egypt's medal count there. A missing column means zero medals at a Games Egypt took part in."],
 ana: ["زي صورة عائلية كل عيد: مش كل سنة فيها صورة، لكن اللي موجود بيوضح الفترات اللي كبرت فيها العائلة والفترات اللي وقفت.",
       "Like a family photo every holiday: not every year has one, but those that exist show the periods when the family grew and when it stood still."],
 where: ["جدول ميداليات كل دورة من الموقع الرسمي. ١٩٠٠ و١٩٠٤ مستبعدين لأن مفيش جدول رسمي منشور لهم.",
         "Each Games' medal table from the official site. 1900 and 1904 are excluded because no official table is published for them."],
 why: ["عشان تشوف شكل المسار كله مرة واحدة: فترات القوة، والفترات الطويلة الفاضية.",
       "So you see the whole path at once: the strong periods and the long empty ones."]
},
"chart:series": {
 what: ["خط لكل دولة مختارة، نقطة لكل دورة فيها رقم. لو مافيش دورة في السلسلة (دورة مش موجودة في الجدول) الخط يقف ويكمل بعدها من غير ما يوصّل النقطتين.",
        "One line per selected country, one dot per Games with a number. Where a Games is missing from the series the line stops and resumes after it without joining the two points."],
 ana: ["زي صورة فيها جزء مقطوع: بنشوف الجزء الموجود، وبنسيب الفراغ فاضي بدل ما نلوّن عليه.",
       "Like a photo with a torn strip: you see what exists, and you leave the gap empty instead of painting over it."],
 where: ["البيانات المخزّنة من الموقع الرسمي. الفراغ الحقيقي موجود في دورتين فقط (١٩٠٠ و١٩٠٤)؛ غير كده الغياب معناه صفر ميدالية.",
         "The stored official data. A true gap exists for only two editions (1900 and 1904); otherwise absence means zero medals."],
 why: ["عشان ماتقارنش نقطتين بينهم فراغ كبير كأنهم متصلين، وتعرف بالظبط أي دورات فيها رقم.",
       "So you do not read two points across a big gap as if they were connected, and you know exactly which Games carry a number."]
},
"chart:compare": {
 what: ["أعمدة أفقية: طول العمود عدد ميداليات الدولة في الدورة المختارة، وكل عمود مكتوب جنبه الرقم وترتيبه.",
        "Horizontal bars: the bar length is the country's medal count at the chosen Games, and each bar is labelled with its number and rank."],
 ana: ["زي ما تصفّ مساطر جنب بعض على حيطة واحدة، كل واحدة بعلامة عند قياسها في نفس اليوم.",
       "Like rulers lined up on one wall, each marked at its measurement on the same day."],
 where: ["جدول الميداليات الرسمي لنفس الدورة، فكل الأرقام من نفس السنة.",
         "The official medal table of the same Games, so every number is from the same year."],
 why: ["المقارنة البصرية أسرع من جدول، بشرط إنك تفضل شايف إن كل الأرقام من نفس الدورة.",
       "Visual comparison is faster than a table, provided you keep seeing that every number comes from the same Games."]
},
"chart:sim": {
 what: ["الجزء المتصل هو التاريخ المقاس، والجزء المتقطع هو الإسقاط المحسوب من المعدل اللي اخترته.",
        "The solid part is measured history; the dashed part is the projection computed from the rate you chose."],
 ana: ["زي خط مرسوم على الأرض: الجزء اللي اتخطى فعلاً بلون، والجزء المتوقع تكملة بخط متقطع — لو المشية اتغيرت، التكملة تتغير.",
       "Like a line drawn on the floor: the part already walked is solid, the expected continuation is dashed. If the pace changes, the continuation changes."],
 where: ["نقطة البداية رقم منشور رسمي؛ كل ما بعدها حساب البرنامج.",
         "The starting point is a published official number; everything after it is this app's arithmetic."],
 why: ["عشان تفرّق بالعين بين اللي اتقاس واللي اتوقع، من غير ما تحتقرا الأرقام.",
       "So your eye separates what was measured from what was projected without reading the numbers."]
},
"table:overview-egy": {
 what: ["كل صف دورة فازت فيها مصر: الذهب والفضة والبرونز والمجموع والترتيب في تلك الدورة.",
        "Each row is a Games where Egypt won medals: gold, silver, bronze, total and Egypt's rank at that Games."],
 ana: ["زي كشف ميداليات في خزانة: كل سطر بيقول الجايزة وسنة الحصول عليها وترتيبها وسط المنافسين.",
       "Like an inventory of a trophy cabinet: each line gives the prize, the year and the placing among competitors."],
 where: ["جدول الميداليات الرسمي لكل دورة، بلا أي تعديل. الترتيب هو ترتيب الموقع الرسمي (ذهب ثم فضة ثم برونز).",
         "Each Games' official medal table, unmodified. The rank is the official site's ordering (gold, then silver, then bronze)."],
 why: ["عشان تنقل رقم محدد بدقته، وتعرف في أي دورة حصل.",
       "So you can quote a specific number precisely and know which Games it came from."]
},
"table:series": {
 what: ["كل صف دورة، والخلية فيها الرقم المختار أو «—» لو مافيش جدول منشور.",
        "Each row is a Games, and the cell holds the chosen measure or a dash where no table is published."],
 ana: ["زي جدول مباريات: التقاطع بين الفريق والتاريخ بيقول النتيجة، ولو الماتش ماتلعبش بتلاقي شرطة.",
       "Like a fixture table: the crossing of team and date gives the result, and a match that was not played leaves a dash."],
 where: ["اللقطة المخزّنة من الموقع الرسمي بلا تعديل.",
         "The stored official snapshot, unmodified."],
 why: ["عشان تنقل رقم محدد بدقته، وتعرف إذا كانت الدورة اللي بتتكلم عنها موجودة أصلاً.",
       "So you can quote a specific number precisely, and know whether the Games you mean exists at all."]
},
"table:compare": {
 what: ["ترتيب كامل للدورة المختارة: الترتيب، الدولة، الذهب، الفضة، البرونز، المجموع، ونسبة الدولة من ميداليات الدورة.",
        "The full ranking of the chosen Games: rank, country, gold, silver, bronze, total, and the country's share of that Games' medals."],
 ana: ["زي لوحة نتائج معلقة على الحيطة: كل الأسماء بترتيبها، مش بس الأول والتاني.",
       "Like a results board on the wall: every name in order, not only first and second."],
 where: ["الجدول الرسمي للدورة. صفوف «فرق مختلطة» و«رياضيون محايدون» موجودة كما نشرها المصدر، ومعلّمة كغير دول.",
         "The official table for that Games. Rows for mixed teams and neutral athletes are kept as published and marked as not countries."],
 why: ["عشان تشوف الصورة الكاملة، وتعرف فين الدولة اللي تهمك وسط الكل.",
       "So you see the whole picture and know where the country you care about sits among everyone."]
},
"table:coverage": {
 what: ["لكل دورة: هل فيه جدول ميداليات منشور، عدد الدول اللي فازت، مجموع الميداليات، وهل أرقام الحضور متاحة.",
        "For each Games: whether a medal table is published, how many countries won, the medal total, and whether participation figures exist."],
 ana: ["زي كشف حضور: مش بس الدرجات، لكن كام حصة اتسجلت وكام حصة فاضية.",
       "Like an attendance sheet: not only the marks, but how many sessions were recorded and how many are blank."],
 where: ["محسوب من اللقطة المخزّنة نفسها، دورة بدورة.",
         "Computed from the stored snapshot itself, Games by Games."],
 why: ["عشان تعرف قبل ما تبني على رقم: الدورة دي فيها جدول أصلاً ولا لأ؟",
       "So you know before relying on a number whether that Games has a table at all."]
},
"ctl:lang": {
 what: ["زرار بيغيّر لغة العرض بين العربي والإنجليزي فوراً، والاتجاه بيتقلب معاها.",
        "A button that switches the display language between Arabic and English immediately, flipping the text direction with it."],
 ana: ["زي ما تقلب صفحة كتاب: نفس المحتوى، لغة تانية، واتجاه تاني.",
       "Like turning a book to its other-language edition: same content, another language, another direction."],
 where: ["الترجمة من إعداد البرنامج، والأرقام وأسماء الدول من المصدر الرسمي.",
         "The translation is the app's own; the numbers and country names come from the official source."],
 why: ["عشان تقرا باللي يريحك، وتقدر تشارك الشاشة مع حد بلغة تانية.",
       "So you can read in the language you prefer and share the screen with someone in the other."]
},
"ctl:deflang": {
 what: ["قائمة بتحدد اللغة اللي البرنامج يفتح بيها في المرة الجاية، من غير ما تغيّر اللغة الحالية.",
        "A list that sets the language the app opens with next time, without changing the current one."],
 ana: ["زي ما تظبط لغة جهازك مرة واحدة، وبعدها كل التطبيقات تفتح بيها.",
       "Like setting your device language once, after which apps open in it."],
 where: ["إعداد محلي في المتصفح نفسه، مابيتبعتش لأي مكان.",
         "A local setting in the browser itself; nothing is sent anywhere."],
 why: ["عشان ماتغيّرش اللغة كل مرة تفتح البرنامج.",
       "So you do not switch the language every time you open the app."]
},
"ctl:noc": {
 what: ["قائمة اختيار الدولة. مصر موجودة دايماً في الاختيارات الأساسية، والدول اللي حواليها بعدها.",
        "The country picker. Egypt is always among the primary choices, with its neighbours next."],
 ana: ["زي ما تختار ملف من درج: بتفتح الملف اللي يهمك، والباقي موجود.",
       "Like picking a folder from a drawer: you open the one you need, the rest are there."],
 where: ["أكواد الدول كما ينشرها الموقع الرسمي (ثلاثة أحرف).",
         "Country codes as the official site publishes them (three letters)."],
 why: ["عشان تقدر تتنقل بين الدول من غير ما تدور في جدول طويل.",
       "So you can move between countries without hunting through a long table."]
},
"ctl:metric": {
 what: ["المقياس اللي يترسم: المجموع، الذهب، الفضة، البرونز، الترتيب، أو نسبة الدولة من ميداليات الدورة.",
        "The measure being plotted: total, gold, silver, bronze, rank, or the country's share of that Games' medals."],
 ana: ["زي ما تختار وحدة القياس على مسطرة: نفس الجسم، وحدة مختلفة، وقراءة مختلفة.",
       "Like choosing the unit on a ruler: same object, different unit, different reading."],
 where: ["كل المقاييس محسوبة من نفس الجدول الرسمي؛ مفيش مقياس مركّب مخترع.",
         "All measures are computed from the same official table; none is an invented composite."],
 why: ["عشان تشوف اللي يهمك: الترتيب بيتحرك بسرعة، والمجموع بيتحرك ببطء.",
       "So you can see what matters to you: rank moves quickly, the total moves slowly."]
},
"ctl:season": {
 what: ["يحدد الألعاب الصيفية أو الشتوية أو الاثنين معاً.",
        "Chooses the Summer Games, the Winter Games, or both together."],
 ana: ["زي ما تفلتر مباريات الدوري: نفس البطولة، بس فئة مختلفة.",
       "Like filtering league matches: the same competition, a different category."],
 where: ["الحقل موجود في المصدر لكل دورة، ومخزّن كما هو.",
         "The field exists in the source for every Games and is stored as published."],
 why: ["لأن الصيف والشتاء تاريخين مختلفين تماماً؛ خلطهم في رسم واحد يضلّل.",
       "Because summer and winter are completely different histories; mixing them in one line misleads."]
},
"ctl:edition": {
 what: ["اختيار الدورة اللي تتقارن فيها كل الدول.",
        "Chooses the Games at which all countries are compared."],
 ana: ["زي ما تختار سنة في تقرير سنوي: نفس الجدول، سنة مختلفة.",
       "Like picking a year in an annual report: the same table, a different year."],
 where: ["كل دورة برابطها الرسمي في صفحة المصادر.",
         "Each Games with its own official link on the sources screen."],
 why: ["عشان المقارنة تبقى في نفس السنة، مش سنين مختلفة.",
       "So the comparison happens in the same year, not across different ones."]
},
"ctl:horizon": {
 what: ["قائمة تحدد آخر دورة في الإسقاط: ٢٠٢٨ أو ٢٠٣٢ أو ٢٠٣٦. بتغيّر طول الجزء المتقطع فقط، ومش بتغيّر الأرقام المقاسة.",
        "A list that sets the last Games in the projection: 2028, 2032 or 2036. It changes only the length of the dashed part, never the measured figures."],
 ana: ["زي ما تحدد آخر سنة في جدول تخطيط: السنة نفسها مش بيانات، لكنها بتحدد لحد فين الخط بيتمدد.",
       "Like setting the last year in a planning sheet: the year is not data, it just says how far the line extends."],
 where: ["الخيار من عندك؛ الأرقام المقاسة كلها من الجداول الرسمية، والجزء الممتد حساب البرنامج.",
         "The choice is yours; every measured figure comes from the official tables and the extended part is the app's arithmetic."],
 why: ["عشان تفرق بين اللي اتقاس واللي اتحسب، وتشوف أثر أفق زمني أطول.",
       "So you separate what was measured from what was computed, and see the effect of a longer horizon."]
},
"ctl:target": {
 what: ["خانة تكتب فيها عدد ميداليات مستهدف. البرنامج يستخدمها في الحساب العكسي: إيه المعدل المطلوب لكل دورة للوصول للرقم ده.",
        "A box where you type a target medal count. The app uses it for the reverse calculation: what rate per Games is needed to reach that figure."],
 ana: ["زي ما تحدد مبلغاً مستهدفاً وتحسب كام لازم تجمع كل شهر.",
       "Like setting a savings goal and working out the monthly amount."],
 where: ["الهدف من عندك، وليس رقماً منشوراً. الرقم الوحيد المقاس في هذا الحساب هو آخر رقم مقاس من الجدول الرسمي.",
         "The target is yours, not a published figure. The only measured number in the calculation is the last figure from the official table."],
 why: ["عشان تحوّل كلام «عايزين نتحسن» إلى رقم واضح: كام ميدالية في الدورة.",
       "So you turn “we want to improve” into a clear number: how many medals per Games."]
},
"ctl:noc2": {
 what: ["قائمة تختار فيها الدولة الثانية في سباق البلدين، وبتُقارن بالدولة الأولى بنفس الطريقة.",
        "A list that picks the second country in the two-country race, compared with the first on the same method."],
 ana: ["زي ما تحط عربيتين على نفس الطريق وتشوف مين يوصل الأول بنفس السرعة الحالية.",
       "Like putting two cars on the same road and seeing who arrives first at current speeds."],
 where: ["الرقم المقاس لكل بلد من جداوله الرسمية، والامتداد حساب البرنامج بنفس نافذة الاتجاه.",
         "Each country's measured figure comes from its official tables, and the extension is the app's arithmetic on the same window."],
 why: ["عشان تشوف الفارق الحقيقي بين بلدين بمعدلين، مش رقم كل بلد لوحده.",
       "So you see the real gap between two countries at two rates, not each country's number alone."]
},
"ctl:window": {
 what: ["عدد الدورات الأخيرة اللي يدخل في حساب خط الاتجاه.",
        "How many recent Games enter the trend line."],
 ana: ["زي ما تحسب متوسط درجاتك في آخر خمس امتحانات بدل كل السنين.",
       "Like averaging your marks over the last five exams instead of all years."],
 where: ["كل النقط من الجداول الرسمية؛ الاختيار بيغيّر أي نقط تدخل الحساب فقط.",
         "All points come from the official tables; the choice only changes which points enter the calculation."],
 why: ["لأن الفترة الطويلة والقصيرة ممكن تدّي إشارتين مختلفتين، والأمانة إنك تشوف الاتنين.",
       "Because a long and a short window can give different signals, and honesty means seeing both."]
},
"ctl:rate": {
 what: ["المعدل السنوي اللي بيتطبق في الإسقاط، بالميداليات في كل دورة.",
        "The rate applied in the projection, in medals per Games."],
 ana: ["زي ما تختار سرعة في محاكاة مشوار: نفس الطريق، سرعة مختلفة، وصول مختلف.",
       "Like choosing a speed in a trip simulation: same road, different speed, different arrival."],
 where: ["مفيش معدل منشور من المصدر؛ الرقم ده اختيارك أنت، والبرنامج بيحسب عليه بس.",
         "No rate is published by the source; this number is your choice, and the app only computes with it."],
 why: ["عشان تشوف حساسية النتيجة: تغيير بسيط في المعدل بيفرق كام في ٢٠٢٨؟",
       "So you can see the result's sensitivity: how much does a small change in rate move 2028?"]
},
"ctl:horizon": {
 what: ["آخر دورة في الإسقاط.",
        "The last Games in the projection."],
 ana: ["زي ما تحدد آخر سنة في خطة خمسية.",
       "Like setting the last year of a five-year plan."],
 where: ["اختيارك أنت؛ الأرقام المقاسة تنتهي عند آخر دورة منشورة.",
         "Your choice; the measured numbers end at the last published Games."],
 why: ["عشان تشوف المدى اللي يهمك، من غير ما تفترض إن الاتجاه هيكمل للأبد.",
       "So you can see the horizon you care about without assuming the trend runs forever."]
},
"ctl:search": {
 what: ["بحث في عناوين وخلاصات التحليلات المرقّمة، بالعربي أو الإنجليزي.",
        "Searches the titles and summaries of the numbered analyses, in Arabic or English."],
 ana: ["زي فهرس كتاب: بتكتب كلمة وتوصلك للصفحة.",
       "Like a book index: you type a word and it takes you to the page."],
 where: ["البحث في نصوص التحليلات المحسوبة داخل البرنامج، مش في البيانات نفسها.",
         "The search runs over the analyses' own computed text, not the raw data."],
 why: ["عشان تلاقي تحليل معين وسط ٤٩ من غير ما تقرا كلهم.",
       "So you can find one analysis among 49 without reading them all."]
},
"ctl:csv": {
 what: ["زرار بينزّل البيانات اللي على الشاشة في ملف CSV يفتح في Excel.",
        "A button that downloads the data on screen as a CSV file that opens in Excel."],
 ana: ["زي ما تاخد صورة من الجدول معاك بدل ما تكتبه بإيدك.",
       "Like taking the table with you instead of copying it by hand."],
 where: ["من نفس اللقطة المخزّنة، بلا أي تعديل.",
         "From the same stored snapshot, unmodified."],
 why: ["عشان تحسب بنفسك أو تحط الأرقام في تقرير.",
       "So you can compute yourself or drop the numbers into a report."]
},
"method:limits": {
 what: ["حدود البيانات نفسها: إيه اللي المصدر بينشره وإيه اللي مابينشرهوش.",
        "The data's own limits: what the source publishes and what it does not."],
 ana: ["زي خريطة فيها مناطق فاضية: الخريطة مفيدة، بس لازم تعرف إن الفراغ معناه «مش معروف»، مش «صفر».",
       "Like a map with blank areas: the map is useful, but you must know a blank means unknown, not zero."],
 where: ["مقارنة مباشرة بين صفحات المصدر وبين ما هو مخزّن هنا.",
         "A direct comparison between the source's pages and what is stored here."],
 why: ["عشان ماتبنيش قراراً على فراغ اتحسب غلط كصفر.",
       "So you never build a decision on a gap that was misread as zero."]
}
};
function ex(key) {
  var e = EX[key];
  if (!e) return "";
  var i = LANG === "ar" ? 0 : 1;
  var rows = [
    [t("بيقيس إيه", "What it measures"), e.what[i]],
    [t("تشبيه بسيط", "Everyday analogy"), e.ana[i]],
    [t("منين الأرقام", "Where the numbers come from"), e.where[i]],
    [t("ليه يهمك", "Why it matters"), e.why[i]]
  ];
  var h = '<details class="explain"><summary>' + t("شرح مبسط", "Plain explanation") + "</summary><div class=\"ex-in\">";
  rows.forEach(function (r) { h += '<div class="ex-row"><div class="k">' + r[0] + '</div><div class="v">' + r[1] + "</div></div>"; });
  return h + "</div></details>";
}
function exAna(e) {
  if (!e) return "";
  var i = LANG === "ar" ? 0 : 1;
  var rows = [
    [t("بيقيس إيه", "What it measures"), e.what[i]],
    [t("تشبيه بسيط", "Everyday analogy"), e.ana ? e.ana[i] : t("زي ما تقارن رقمين محسوبين من نفس الجدول وتشوف الفرق.", "Like comparing two figures computed from the same table and reading the difference.")],
    [t("منين الأرقام", "Where the numbers come from"), e.where ? e.where[i] : t("من جداول الميداليات الرسمية المخزّنة داخل الملف.", "From the official medal tables stored inside this file.")],
    [t("ليه يهمك", "Why it matters"), e.why ? e.why[i] : t("عشان تعرف الرقم من غير ما تفترض سببه.", "So you know the number without assuming its cause.")]
  ];
  var h = '<details class="explain"><summary>' + t("شرح مبسط", "Plain explanation") + "</summary><div class=\"ex-in\">";
  rows.forEach(function (r) { h += '<div class="ex-row"><div class="k">' + r[0] + '</div><div class="v">' + r[1] + "</div></div>"; });
  return h + "</div></details>";
}
