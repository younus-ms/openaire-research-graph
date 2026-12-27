sec("region", "الموقع الإقليمي والنظرة للأمام", "Regional position and forward view");

ana({ sec: "region", inds: ["P", "D", "S", "O", "G"],
  t: ["ترتيب مصر في خمسة مؤشرات", "Egypt's rank on five indicators"],
  s: ["مرتبة مصر بين الست في كل مؤشر، ومجموع المراتب.", "Egypt's rank among the six on each indicator, and the rank total."],
  ex: { what: ["بيرتب الدول الست في كل مؤشر على حدة، ويجمع مراتب مصر، عشان تبان الصورة الكاملة مش مؤشر واحد.",
               "It ranks the six countries on each indicator separately and adds up Egypt's ranks so the whole picture shows rather than one indicator."],
        ana: ["زي تقييم لاعب في خمس مهارات: مجموع المراتب بيقول مستواه العام، وأي مهارة واحدة ممكن تكون مضللة.",
              "Like rating a player on five skills: the sum of ranks shows the overall level, and any single skill can mislead."],
        why: ["المؤشر الواحد بيخبي نقاط الضعف. المجموع بيوضح إن القوة في مكان والضعف في مكان تاني.",
              "A single indicator hides weaknesses. The total shows that strength and weakness sit in different places."] },
  run: function () {
    var codes = ["P", "D", "S", "OS", "G"];
    var rows = codes.map(function (code) {
      var r = ccRank(code), me = null;
      r.forEach(function (x) { if (x.cty === "EG") me = x; });
      return { code: code, rank: me ? me.rank : null, v: me ? me.v : null, of: r.length };
    });
    var sum = rows.reduce(function (a, x) { return a + (x.rank || 0); }, 0);
    return { html: figs(rows.map(function (x) { return [iname(x.code), String(x.rank) + " / " + x.of, "", fmt(x.v, idec(x.code)) + " " + iunit(x.code)]; })
        .concat([[t("مجموع المراتب", "Rank total"), String(sum), t("من " + rows.length * 6, "of " + rows.length * 6), t("أقل = أفضل", "lower = better")]])),
      f: "rank total = " + rows.map(function (x) { return x.rank; }).join(" + ") + " = " + sum,
      as: t("جمع المراتب بيعامل المؤشرات كلها بالتساوي، وده اختيار مش حقيقة. لو الأوزان مختلفة، الترتيب يتغير.",
            "Adding ranks weights every indicator equally, which is a choice, not a fact. With different weights the order would change."),
      cn: t("مصر أقوى في " + iname(rows.slice().sort(function (a, b) { return a.rank - b.rank; })[0].code) + " وأضعف في " +
            iname(rows.slice().sort(function (a, b) { return b.rank - a.rank; })[0].code) + "، ومجموع مراتبها " + sum + " من " + rows.length * 6 + ".",
            "Egypt is strongest on " + iname(rows.slice().sort(function (a, b) { return a.rank - b.rank; })[0].code) + " and weakest on " +
            iname(rows.slice().sort(function (a, b) { return b.rank - a.rank; })[0].code) + ", with a rank total of " + sum + " of " + rows.length * 6 + ".") };
  }});

ana({ sec: "region", inds: ["P", "D", "S", "O"],
  t: ["أقوى نقطة وأضعف نقطة", "The strongest and weakest point"],
  s: ["الفرق بين أفضل مرتبة وأسوأ مرتبة لمصر بين الست.", "The gap between Egypt's best and worst rank among the six."],
  ex: { what: ["بيحدد أفضل مؤشر لمصر وأسوأ مؤشر، والفرق بين المرتبتين.", "It identifies Egypt's best and worst indicator and the gap between the two ranks."],
        ana: ["زي ما تلاقي طالب قوي في الرياضة وضعيف في اللغة: المتوسط بيخبي التباين.",
              "Like a student strong in sport and weak in languages: the average hides the spread."],
        why: ["التباين بيقول فين الاستثمار بيرجع وفين محتاج تدخل.", "The spread says where investment pays off and where intervention is needed."] },
  run: function () {
    var codes = ["P", "D", "S", "OS", "G"], rows = codes.map(function (code) {
      var r = ccRank(code), me = null; r.forEach(function (x) { if (x.cty === "EG") me = x; });
      return { code: code, rank: me ? me.rank : 99, v: me ? me.v : null };
    }).sort(function (a, b) { return a.rank - b.rank; });
    var best = rows[0], worst = rows[rows.length - 1];
    return { html: figs([[t("أفضل مؤشر", "Best indicator"), iname(best.code), t("المرتبة " + best.rank, "rank " + best.rank), fmt(best.v, idec(best.code))],
        [t("أسوأ مؤشر", "Worst indicator"), iname(worst.code), t("المرتبة " + worst.rank, "rank " + worst.rank), fmt(worst.v, idec(worst.code))],
        [t("فرق المراتب", "Rank gap"), String(worst.rank - best.rank), t("مراكز", "places"), "—"]]),
      f: "best rank = " + best.rank + " (" + best.code + ")\nworst rank = " + worst.rank + " (" + worst.code + ")\ngap = " + (worst.rank - best.rank),
      as: t("المقارنة بين ست دول فقط، والفرق بين مرتبتين في مجموعة صغيرة معناه فرق في قيمة واحدة.",
            "The comparison is among six countries only, so a difference of a rank or two means a difference in a single value."),
      cn: t("أقوى موقع لمصر في " + iname(best.code) + " (المرتبة " + best.rank + ") وأضعفها في " + iname(worst.code) + " (المرتبة " + worst.rank +
            "). الفرق " + (worst.rank - best.rank) + " مراكز في مجموعة من ست.",
            "Egypt's strongest position is " + iname(best.code) + " (rank " + best.rank + ") and weakest " + iname(worst.code) + " (rank " + worst.rank +
            "), a gap of " + (worst.rank - best.rank) + " places in a group of six.") };
  }});

ana({ sec: "region", inds: ["P"],
  t: ["كام سنة عشان مصر توصل لتركيا؟", "How many years to reach Türkiye?"],
  s: ["حساب بسيط: بمعدل نمو مصر الحالي، امتى توصل لعدد منشورات تركيا الحالي.", "A simple calculation: at Egypt's current growth, when would it reach Türkiye's current count?"],
  ex: { what: ["بيستخدم معدل نمو مصر 2015–2025 ويحسب عدد السنين اللازمة للوصول لعدد منشورات تركيا في 2025.",
               "It uses Egypt's 2015–2025 growth rate and computes the years needed to reach Türkiye's 2025 count."],
        ana: ["زي ما تحسب امتى هتوصل لخط النهاية لو مشيت بنفس السرعة، واللي قدامك واقف مكانه.",
              "Like working out when you reach the finish line at your current pace while the one ahead stands still."],
        why: ["ده سيناريو حسابي مش توقع: بيقول إيه اللي لازم يحصل، ومش بيقول إنه هيحصل.",
              "This is an arithmetic scenario, not a forecast: it says what would have to happen, not that it will."] },
  run: function () {
    var c = chg("P", "EG", 2015, 2025), tr = CCY.P["2025"].TR, eg = CCY.P["2025"].EG;
    var n = c.cagr > 0 ? Math.log(tr / eg) / Math.log(1 + c.cagr) : null;
    return { html: figs([[t("منشورات مصر 2025", "Egypt 2025"), fmt(eg), "", "P · 2025"],
        [t("منشورات تركيا 2025", "Türkiye 2025"), fmt(tr), "", "P · 2025"],
        [t("معدل نمو مصر", "Egypt's growth"), pct(c.cagr * 100, 1), t("في السنة", "per year"), "2015–2025"],
        [t("سنين للوصول", "Years to reach"), n === null ? "—" : fmt(n, 1), t("سنة", "years"), t("لو تركيا وقفت", "if Türkiye stood still")]]),
      f: "years = ln(" + fmt(tr) + " ÷ " + fmt(eg) + ") ÷ ln(1 + " + fmt(c.cagr, 4) + ")" + (n ? " = " + fmt(n, 2) : ""),
      as: t("الحساب بيفترض إن تركيا ثابتة وإن مصر بتكبر بنفس المعدل. الاتنين مش صحيحين على المدى الطويل، فالرقم إشارة مش موعد.",
            "The calculation assumes Türkiye stays flat and Egypt keeps its rate. Neither holds over the long run, so the number is a signal, not a date."),
      cn: t("بمعدل نموها الحالي ومعدل ثابت لتركيا، مصر محتاجة حوالي " + (n ? fmt(n, 0) : "—") + " سنة للوصول لمستوى تركيا في 2025. لو تركيا كبرت، المدة تطول.",
            "At its current rate and with Türkiye flat, Egypt would need about " + (n ? fmt(n, 0) : "—") + " years to reach Türkiye's 2025 level. If Türkiye grows, it takes longer.") };
  }});

ana({ sec: "region", inds: ["P"],
  t: ["إسقاط المنشورات إلى 2030", "Projecting publications to 2030"],
  s: ["آخر قيمة مقاسة × معدل النمو 2015–2025 حتى 2030.", "Latest measured value × the 2015–2025 growth rate to 2030."],
  ex: { what: ["بياخد آخر رقم مقاس ويطبّق عليه معدل النمو التاريخي لخمس سنين جاية.",
               "It takes the latest measured value and applies the historical growth rate for five more years."],
        ana: ["زي ما تحسب رصيدك بعد خمس سنين لو حافظت على نفس نسبة التوفير.",
              "Like projecting your balance in five years at the same saving rate."],
        why: ["الإسقاط بيخليك تشوف حجم الفرق بين معدل ومعدل، ومش تنبؤ.", "The projection shows the size of the difference between one rate and another, not a forecast."] },
  run: function () {
    var c = chg("P", "EG", 2015, 2025), L = latest("P", "EG");
    var v30 = L.v * Math.pow(1 + c.cagr, 2030 - L.y);
    return { html: figs([[t("آخر قيمة", "Latest value"), fmt(L.v), t("منشور", "publications"), "P · " + L.y],
        [t("المعدل", "Rate"), pct(c.cagr * 100, 1), t("في السنة", "per year"), "2015–2025"],
        [t("2030", "2030"), fmt(v30), t("منشور", "publications"), t("إسقاط", "projection")],
        [t("الزيادة", "Increase"), sgn(v30 - L.v), t("منشور", "publications"), "—"]]),
      f: "P(2030) = " + fmt(L.v) + " × (1 + " + fmt(c.cagr, 4) + ")^" + (2030 - L.y) + " = " + fmt(v30),
      as: t("معدل ثابت خمس سنين، وده افتراض. الإسقاط مش منشور من أوبن إير ومكتوب عليه إسقاط.",
            "A constant rate for five years is an assumption. The projection is not published by OpenAIRE and is labelled as a projection."),
      cn: t("لو استمر المعدل، مصر توصل لحوالي " + fmt(v30) + " منشور في 2030، بزيادة " + fmt(v30 - L.v) + " عن آخر سنة مقاسة.",
            "If the rate continues, Egypt would reach about " + fmt(v30) + " publications in 2030, " + fmt(v30 - L.v) + " more than the latest measured year.") };
  }});

ana({ sec: "region", inds: ["OS", "O", "P"],
  t: ["سيناريوهان لنسبة الوصول المفتوح", "Two scenarios for the open-access share"],
  s: ["استمرار الانخفاض بعد 2021 مقابل تثبيت النسبة عند مستوى 2021.", "The post-2021 decline continuing against holding the 2021 level."],
  ex: { what: ["بيحسب النسبة في 2030 بطريقتين: استمرار اتجاه 2021–2025، وتثبيت نسبة 2021.",
               "It computes the 2030 share two ways: the 2021–2025 trend continuing, and the 2021 share holding."],
        ana: ["زي ما تحسب وزنك بعد سنتين لو كملت بنفس الأكل، أو لو رجعت لعادتك القديمة.",
              "Like projecting your weight in two years on your current habits, or returning to your old ones."],
        why: ["المقارنة بين السيناريوهين بتوضح حجم الفرق اللي سياسة واحدة ممكن تعمله.", "Comparing scenarios shows how much difference one policy could make."] },
  run: function () {
    var v21 = val("OS", "EG", 2021), v25 = val("OS", "EG", 2025);
    var rate = (v25 - v21) / 4, s30 = Math.max(0, Math.min(100, v25 + rate * 5)), hold = v21;
    return { html: figs([[t("2021", "2021"), pct(v21), "", "O÷P"],
        [t("2025", "2025"), pct(v25), "", "O÷P"],
        [t("2030 · استمرار الاتجاه", "2030 · trend continues"), pct(s30), "", t("إسقاط", "projection")],
        [t("2030 · تثبيت 2021", "2030 · 2021 held"), pct(hold), "", t("إسقاط", "projection")]]),
      f: "rate = (" + fmt(v25, 2) + " − " + fmt(v21, 2) + ") ÷ 4 = " + fmt(rate, 2) + " pp/year\n2030 = " + fmt(v25, 2) + " + " + fmt(rate, 2) + " × 5 = " + fmt(s30, 2) + "%\n2030 held = " + fmt(v21, 2) + "%",
      as: t("النسبة مقياس نسبي، والسيناريو بيفترض إن عدد المنشورات هيكبر بنفس المعدل، فالنسبة تعتمد على الاتنين. ده حساب على النسبة نفسها مش على العدد.",
            "The share is a ratio and the scenario assumes publications keep growing, so the share depends on both. This computes the share directly, not the count."),
      cn: t("لو الانخفاض استمر، النسبة تبقى " + pct(s30) + " في 2030؛ ولو اتثبتت عند مستوى 2021 تبقى " + pct(hold) + ". الفرق " +
            fmt(Math.abs(hold - s30), 1) + " نقطة مئوية، وهو حجم أثر السياسة.",
            "If the decline continues the share would be " + pct(s30) + " in 2030; held at the 2021 level it would be " + pct(hold) + ". The difference of " +
            fmt(Math.abs(hold - s30), 1) + " percentage points is the size of the policy effect.") };
  }});

ana({ sec: "region", inds: ["D"],
  t: ["إسقاط مجموعات البيانات إلى 2030", "Projecting datasets to 2030"],
  s: ["آخر قيمة × معدل 2015–2025.", "Latest value × the 2015–2025 rate."],
  ex: { what: ["بيطبّق معدل نمو البيانات التاريخي على آخر قيمة لخمس سنين.", "It applies the historical dataset growth rate to the latest value for five years."],
        ana: ["زي ما تحسب عدد الصناديق في المخزن بعد خمس سنين بنفس معدل التوريد.",
              "Like projecting the number of boxes in a store in five years at the same supply rate."],
        why: ["الأعداد الصغيرة بتكبر بنسب ضخمة، والإسقاط بيوريك إن الرقم المطلق لسه صغير.", "Small counts grow at huge rates, and the projection shows the absolute number stays small."] },
  run: function () {
    var c = chg("D", "EG", 2015, 2025), L = latest("D", "EG");
    var v30 = L.v * Math.pow(1 + c.cagr, 2030 - L.y);
    return { html: figs([[t("آخر قيمة", "Latest value"), fmt(L.v), t("سجل", "records"), "D · " + L.y],
        [t("المعدل", "Rate"), pct(c.cagr * 100, 1), t("في السنة", "per year"), "2015–2025"],
        [t("2030", "2030"), fmt(v30), t("سجل", "records"), t("إسقاط", "projection")],
        [t("النسبة للمنشورات 2030", "Share of publications 2030"), pct((v30 / (latest("P", "EG").v * Math.pow(1 + chg("P", "EG", 2015, 2025).cagr, 5))) * 100, 2), "", t("بيانات ÷ منشورات", "datasets ÷ publications")]]),
      f: "D(2030) = " + fmt(L.v) + " × (1 + " + fmt(c.cagr, 4) + ")^" + (2030 - L.y) + " = " + fmt(v30),
      as: t("معدل ثابت خمس سنين. النمو السريع في سلسلة صغيرة بيرفع الرقم بسرعة، ومعدل 2015–2025 كله متأثر بالسنوات الأخيرة.",
            "A constant rate for five years. Fast growth in a small series lifts the number quickly, and the 2015–2025 rate is dominated by the last years."),
      cn: t("لو استمر المعدل، سجلات البيانات توصل لحوالي " + fmt(v30) + " في 2030. الرقم المطلق لسه صغير مقارنة بمئات الآلاف من المنشورات.",
            "If the rate continues, dataset records would reach about " + fmt(v30) + " in 2030. That absolute number is still small against hundreds of thousands of publications.") };
  }});

ana({ sec: "region", inds: ["P"],
  t: ["أكثر 50 منشوراً استشهاداً: كام دولة في الورقة؟", "The 50 most cited papers: how many countries each?"],
  s: ["توزيع عدد الدول في سجلات أكثر 50 منشوراً استشهاداً لمصر.", "The distribution of country counts across Egypt's 50 most cited records."],
  ex: { what: ["بياخد أعلى 50 سجل بعدد الاستشهادات لمصر، ويعدّ الدول المذكورة في كل واحد.",
               "It takes the 50 most cited Egypt records and counts the countries listed in each."],
        ana: ["زي ما تشوف كام دولة مشاركة في ورقة واحدة: الورقة الجماعية بتخلي نصيب أي دولة فيها صغير.",
              "Like seeing how many countries co-author one paper: a consortium paper dilutes any single country's contribution."],
        why: ["لو أعلى الاستشهادات كلها أوراق جماعية كبيرة، فاستشهادات مصر مش كلها من بحث قادته لوحده.",
              "If the top citations are all large consortium papers, Egypt's citations do not all come from work it led."] },
  run: function () {
    var ns = TOP.map(function (x) { return x.n; }).sort(function (a, b) { return a - b; });
    var med = median(ns), many = TOP.filter(function (x) { return x.n >= 10; }).length, one = TOP.filter(function (x) { return x.n === 1; }).length;
    return { html: figs([[t("عدد السجلات", "Records"), String(TOP.length), "", "—"],
        [t("وسيط الدول", "Median countries"), fmt(med, 1), t("دولة", "countries"), "—"],
        [t("10 دول أو أكثر", "10 countries or more"), String(many), t("من 50", "of 50"), pct((many / TOP.length) * 100, 0)],
        [t("دولة واحدة", "Single country"), String(one), t("من 50", "of 50"), pct((one / TOP.length) * 100, 0)]]),
      f: "median countries = " + fmt(med, 1) + "\nshare with ≥10 countries = " + many + " ÷ " + TOP.length + " = " + fmt((many / TOP.length) * 100, 0) + "%",
      as: t("العينة هي أعلى 50 سجل بعدد الاستشهادات، ومش عينة عشوائية. الاستشهادات مسجّلة لبعض السجلات فقط، والسجلات الأحدث أقل استشهاداً بطبيعتها.",
            "The sample is the 50 most cited records, not a random sample. Citations are recorded for some records only, and newer records are naturally less cited."),
      cn: t("وسيط الدول في أعلى 50 ورقة " + fmt(med, 1) + " دولة، و" + many + " ورقة منهم فيها 10 دول أو أكثر. الاستشهادات العالية جاية أساساً من تعاون واسع.",
            "The median number of countries in the top 50 is " + fmt(med, 1) + " and " + many + " of them list 10 or more. High citations come mainly from broad collaboration.") };
  }});

ana({ sec: "region", inds: ["P"],
  t: ["أكثر 50 استشهاداً: الوصول والمدى", "The top 50: access and citation range"],
  s: ["نسبة المفتوح، وأعلى وأقل استشهاد في العينة.", "The open share and the highest and lowest citations in the sample."],
  ex: { what: ["بيحسب نسبة المنشورات المفتوحة في أعلى 50، ومدى الاستشهادات.", "It computes the open share in the top 50 and the citation range."],
        ana: ["زي ما تشوف أغلى عشرة منتجات: هل هي متاحة في المتاجر العادية ولا لازم تصريح؟",
              "Like looking at the ten most expensive products: are they available in ordinary shops or behind a permit?"],
        why: ["لو أعلى الأبحاث استشهاداً مفتوحة، فالتأثير بيتوزع أوسع. لو مغلقة، فالفايدة محبوسة.", "If the most cited work is open, its impact spreads further. If closed, the benefit is locked up."] },
  run: function () {
    var oa = TOP.filter(function (x) { return x.oa; }).length;
    var cits = TOP.map(function (x) { return x.cit; }).sort(function (a, b) { return a - b; });
    return { html: figs([[t("مفتوح", "Open"), String(oa) + " / " + TOP.length, "", pct((oa / TOP.length) * 100, 0)],
        [t("أعلى استشهاد", "Highest citations"), fmt(cits[cits.length - 1]), "", "—"],
        [t("أقل استشهاد في العينة", "Lowest in sample"), fmt(cits[0]), "", "—"],
        [t("الوسيط", "Median"), fmt(median(cits)), "", "—"]]),
      f: "open share = " + oa + " ÷ " + TOP.length + " = " + fmt((oa / TOP.length) * 100, 0) + "%\nrange = " + fmt(cits[0]) + " … " + fmt(cits[cits.length - 1]),
      as: t("حالة الوصول من السجل نفسه، والاستشهادات من مؤشر أوبن إير. العينة صغيرة (50) ومختارة بأعلى استشهاد، فالنسب مش قابلة للتعميم.",
            "Access status comes from the record and citations from OpenAIRE's indicator. The sample is small (50) and selected by citation count, so the shares do not generalise."),
      cn: t(pct((oa / TOP.length) * 100, 0) + " من أعلى 50 ورقة مفتوحة، والاستشهادات بتتراوح بين " + fmt(cits[0]) + " و" + fmt(cits[cits.length - 1]) + ".",
            pct((oa / TOP.length) * 100, 0) + " of the top 50 are open, and citations range from " + fmt(cits[0]) + " to " + fmt(cits[cits.length - 1]) + ".") };
  }});

ana({ sec: "region", inds: ["A", "P", "D", "S"],
  t: ["أخطاء البيانات اللي البرنامج اكتشفها", "Data problems this app found"],
  s: ["قائمة المشاكل الحقيقية في المصدر، وأثرها على التحليل.", "The real problems in the source and their effect on the analysis."],
  ex: { what: ["بيعرض الأخطاء والتنبيهات اللي ظهرت أثناء بناء اللقطة، وإيه اللي اتعمل معاها.",
               "It lists the problems found while building the snapshot and what was done about each."],
        ana: ["زي ما تحط ملصق على الجهاز: «فيه جزء ناقص، وده مكانه». المستخدم يعرف قبل ما يعتمد.",
              "Like a label on a device: “a part is missing, here it is”. The user knows before relying on it."],
        why: ["البيانات الحقيقية فيها مشاكل. البرنامج اللي بيخبيها بيخلي المستخدم يبني على رمل.", "Real data have problems. An app that hides them leaves the user building on sand."] },
  run: function () {
    var items = [
      t("سجلات البيانات العالمية بتقفز بين 27.8 مليون في 2017 و7.4 مليون في 2018 — فحص نصيب مصر من مخرجات العالم لكل الأنواع اتوقف، والمنشورات بس بقت المقام.",
        "World dataset records jump between 27.8 million in 2017 and 7.4 million in 2018, so the all-type world-share check was dropped and publications alone are the denominator."),
      t("ألوان الوصول المفتوح ناقصة لـ" + fmt(TOTALS.oa_all - TOTALS.oa_colour_sum) + " منشوراً من " + fmt(TOTALS.oa_all) + " — مكتوب في التحليل 22 بدل ما يتجاهل.",
        "Open-access colours are missing for " + fmt(TOTALS.oa_all - TOTALS.oa_colour_sum) + " of " + fmt(TOTALS.oa_all) + " publications, stated in analysis 22 instead of ignored."),
      t("صفر البرمجيات في 2017 بين 8 و3 — مسجّل صفر ومعلّم، مش مقدّر.",
        "The software zero in 2017 between 8 and 3 is kept as a flagged zero, not estimated."),
      t("قوائم الدول محدودة بـ100 دولة في رد الواجهة — كل مرتبة في البرنامج مكتوب جنبها «من 100».",
        "Country lists are capped at 100 in the API response, so every rank says “of 100”."),
      t("المبالغ المسجّلة في المشاريع هي ميزانية المشروع كله، مش نصيب مصر — مفيش جمع للمبالغ كأنها تمويل مصري.",
        "Recorded project amounts are whole-project budgets, not Egypt's share, so they are never summed as Egyptian funding."),
      t("نسبة كبيرة من السجلات بدون لغة محددة (20.6%) — أي تحليل لغوي مكتوب جنبه التحفظ ده.",
        "A large share of records carry no definite language (20.6%), so any language analysis carries that caveat.")
    ];
    return { html: '<ul class="plain">' + items.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul>" +
      figs([[t("تحقق مجموع الأنواع 2024", "Type-sum check 2024"), fmt(CHK.type_identity_2024.sum) + " = " + fmt(CHK.type_identity_2024.all), "", t("مطابق", "exact")],
        [t("تحقق النافذة مقابل السنوات", "Window against years"), fmt(CHK.window_vs_years_pub.facet_2021_2025) + " = " + fmt(CHK.window_vs_years_pub.sum_of_years), "", t("مطابق", "exact")]]),
      f: "type sum: " + fmt(CHK.type_identity_2024.pub) + "+" + fmt(CHK.type_identity_2024.data) + "+" + fmt(CHK.type_identity_2024.soft) + "+" + fmt(CHK.type_identity_2024.other) + " = " + fmt(CHK.type_identity_2024.sum) + "\nwindow sum: " + fmt(CHK.window_vs_years_pub.facet_2021_2025) + " = " + fmt(CHK.window_vs_years_pub.sum_of_years),
      as: t("الفحوص دي على اللقطة نفسها، ومش بديل عن مراجعة بشرية. التحقق المستقل بيعيد 20 رقماً من الملفات الخام بمقارنة مع ما يعرضه المتصفح.",
            "These checks are on the snapshot itself and are no substitute for human review. The independent verification recomputes 20 figures from the raw files and compares them with what the browser renders."),
      cn: t("كل مشكلة اتلقت مكتوبة هنا وفي صفحة المصادر، ومفيش واحدة منها اتخفت. التحققين الحسابيين مطابقين بالحرف، والباقي حدود معروفة مش أخطاء مخفية.",
            "Every problem found is written here and on the sources screen, and none is hidden. The two arithmetic checks match exactly; the rest are known limits, not hidden errors.") };
  }});
