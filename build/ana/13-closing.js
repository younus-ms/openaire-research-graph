/* ============================================================================
   Section 13 — closing comparisons and audits (99–106)
   ========================================================================== */
sec("closing", "مقارنات ومراجعات ختامية", "Closing comparisons and audits");

ana({ sec: "closing", inds: ["P"],
  t: ["مصر مقابل وسيط المئة دولة", "Egypt against the median of the hundred"],
  s: ["قيمة الوسيط في نافذة 2021–2025، وموقع مصر منه.", "The median value in the 2021–2025 window, and where Egypt sits against it."],
  ex: { what: ["بيحسب وسيط عدد المنشورات للدول المئة في النافذة، ويقسم عدد مصر على الوسيط.",
               "It computes the median publication count across the hundred countries in the window and divides Egypt's count by it."],
        ana: ["زي ما تقارن درجاتك بوسيط الفصل بدل الأول والآخر: الوسيط بيقول مكانك الحقيقي.",
              "Like comparing your marks with the class median instead of the top and bottom: the median says where you really stand."],
        where: ["من توزيع الدول للمنشورات في نافذة 2021–2025.",
                "From the country facet for publications in the 2021–2025 window."],
        why: ["الترتيب بيقول موقعك بين الأطراف، والوسيط بيقول بُعدك عن النص.",
              "A rank says where you sit among the edges; the median says how far you are from the middle."] },
  run: function () {
    var list = Object.keys(CC.P).map(function (k) { return CC.P[k]; });
    var med = median(list);
    var eg = CC.P.EG;
    return { html: figs([[t("وسيط المئة", "Median of the 100"), fmt(med), t("منشور", "publications"), "P · " + WIN],
        [t("مصر", "Egypt"), fmt(eg), t("منشور", "publications"), "P · " + WIN],
        [t("مصر ÷ الوسيط", "Egypt ÷ median"), mult(eg / med), "", "—"],
        [t("عدد الدول", "Countries"), String(list.length), "", "—"]]),
      f: "الوسيط = القيمة الوسطى بين " + list.length + " قيمة = " + fmt(med) + "\nمصر ÷ الوسيط = " + fmt(eg) + " ÷ " + fmt(med) + " = " + fmt(eg / med, 1) + "×",
      as: t("الوسيط بين الدول المئة، ومش بين كل دول العالم، والدول المئة نفسها متفاوتة الحجم جداً.",
            "The median is across the hundred countries, not the world, and those hundred vary enormously in size."),
      cn: t("مصر عند " + mult(eg / med) + " وسيط الدول المئة. يعني هي فوق المنتصف بفارق واضح، وفي نفس الوقت بعيدة جداً عن أعلى الدول، فموقعها «فوق الوسط وقبل القمة».",
            "Egypt sits at " + mult(eg / med) + " the median of the hundred: clearly above the middle and far from the top. Its place is above the middle and below the leaders.") };
  }});

ana({ sec: "closing", inds: ["P", "D", "S"],
  t: ["نصيب مصر من كل نوع في العالم", "Egypt's share of each type worldwide"],
  s: ["نصيب مصر من منشورات وبيانات وبرمجيات العالم في نافذة 2021–2025.", "Egypt's share of world publications, datasets and software in the 2021–2025 window."],
  ex: { what: ["بيقسم عدد مصر في كل نوع على العدد العالمي لنفس النوع في نفس النافذة، ويقارن الأنصبة.",
               "It divides Egypt's count in each type by the world count for that type in the same window, then compares the shares."],
        ana: ["زي ما تلاقي نصيبك من مبيعات شركة أكبر في منتج معين وأصغر في منتج تاني: الفرق بيقول فين قوتك.",
              "Like finding your share of a larger company's sales is bigger in one product than another: the gap shows where your strength is."],
        where: ["من توزيع الدول في المؤشرات الثلاثة ومن العدّ الكلي لنفس الطلبات.",
                "From the country facets of the three indicators and the totals of those same requests."],
        why: ["المقارنة بين الأنواع بتقول إذا كان ضعف البيانات مثلاً خاصاً بمصر ولا ظاهرة عالمية.",
              "Comparing types says whether a weak data record is specific to Egypt or a worldwide pattern."] },
  run: function () {
    var w = CHK.window_totals;
    var sp = pctOf(CC.P.EG, w.p), sd = pctOf(CC.D.EG, w.d), ss = pctOf(CC.S.EG, w.s);
    return { html: figs([[t("نصيب المنشورات", "Publication share"), pct(sp, 3), "", "P ÷ world"],
        [t("نصيب البيانات", "Dataset share"), pct(sd, 3), "", "D ÷ world"],
        [t("نصيب البرمجيات", "Software share"), pct(ss, 3), "", "S ÷ world"],
        [t("البيانات ÷ المنشورات", "Datasets ÷ publications"), fmt(sd / sp, 2), "", "—"],
        [t("البرمجيات ÷ المنشورات", "Software ÷ publications"), fmt(ss / sp, 2), "", "—"]]),
      f: "النصيب = عدد مصر ÷ العدد العالمي × 100\nمنشورات: " + fmt(CC.P.EG) + " ÷ " + fmt(w.p) + " = " + fmt(sp, 3) + "%\nبيانات: " + fmt(CC.D.EG) + " ÷ " + fmt(w.d) + " = " + fmt(sd, 3) + "%",
      as: t("مقام كل نوع هو عدده العالمي، ومش عدد كل المخرجات، لأن الأنواع لا تختلط في المقام. أعداد البيانات العالمية متأثرة بعدد قليل من المصادر الكبيرة.",
            "Each type is divided by its own world count, not by all outputs, because types do not share a denominator. World dataset counts are dominated by a few large sources."),
      cn: t("نصيب مصر من المنشورات " + pct(sp, 3) + "، ومن البيانات " + pct(sd, 3) + "، ومن البرمجيات " + pct(ss, 3) + ". الحضور في المنشورات أقوى " + mult(sp / sd) + " من الحضور في البيانات، وده فرق في نوع المخرج مش في حجم النشاط.",
            "Egypt holds " + pct(sp, 3) + " of publications, " + pct(sd, 3) + " of datasets and " + pct(ss, 3) + " of software. Its publication presence is " + mult(sp / sd) + " its dataset presence, a difference in output type rather than in activity.") };
  }});

ana({ sec: "closing", inds: ["O", "P"],
  t: ["الوصول المفتوح: مصر مقابل العالم", "Open access: Egypt against the world"],
  s: ["نسبة الوصول المفتوح في مصر وفي العالم، في نافذة 2021–2025.", "The open-access share in Egypt and in the world, in the 2021–2025 window."],
  ex: { what: ["بيحسب نسبة المفتوح من المنشورات في مصر، ونفس النسبة للعالم، من نفس النافذة.",
               "It computes the open share of publications for Egypt and for the world over the same window."],
        ana: ["زي ما تقارن نسبة المدفوع بالكارت في محلك بالمتوسط في البلد: الفرق بيقول إذا كنت متقدم ولا متأخر عن العرف.",
              "Like comparing the card-payment share in your shop with the national average: the gap says whether you lead or lag the norm."],
        where: ["من العدّ الكلي للمنشورات المفتوحة والمنشورات في نافذة 2021–2025 للعالم، ومن توزيع الدول لمصر.",
                "From the world totals of open and all publications in the 2021–2025 window, and the country facets for Egypt."],
        why: ["النسبة وحدها ما تقولش إذا كانت مصر متقدمة أو متأخرة؛ المقارنة بالعالم هي اللي بتقول.",
              "A share alone does not say whether Egypt leads or lags; the comparison with the world does."] },
  run: function () {
    var w = CHK.window_totals;
    var eg = ccval("OS", "EG"), wd = pctOf(w.o, w.p);
    return { html: figs([[t("مصر", "Egypt"), pct(eg, 2), "", "O ÷ P · " + WIN],
        [t("العالم", "World"), pct(wd, 2), "", "O ÷ P · " + WIN],
        [t("الفرق", "Gap"), sgn(eg - wd, 2), t("نقطة مئوية", "percentage points"), "—"],
        [t("النسبة بينهما", "Ratio"), mult(eg / wd), "", "—"]]),
      f: "مصر = " + fmt(CC.O.EG) + " ÷ " + fmt(CC.P.EG) + " × 100 = " + fmt(eg, 2) + "%\nالعالم = " + fmt(w.o) + " ÷ " + fmt(w.p) + " × 100 = " + fmt(wd, 2) + "%",
      as: t("الرقمان من نفس المصدر ونفس النافذة. نسبة العالم محسوبة على كل سجلات المنشورات العالمية في النافذة، بما فيها سجلات بلا دولة.",
            "Both numbers come from the same source and window. The world share is computed over all world publication records in the window, including records with no country."),
      cn: t("مصر " + pct(eg, 2) + " والعالم " + pct(wd, 2) + "، أي أن مصر " + (eg > wd ? "أعلى" : "أقل") + " من المتوسط العالمي بـ" + fmt(Math.abs(eg - wd), 2) + " نقطة. " +
            (eg > wd ? "الوصول المفتوح في مصر مش متأخر عن العالم." : "الوصول المفتوح في مصر متأخر عن المتوسط العالمي."),
            "Egypt stands at " + pct(eg, 2) + " against a world " + pct(wd, 2) + ", so Egypt is " + fmt(Math.abs(eg - wd), 2) + " points " + (eg > wd ? "above" : "below") + " the world average.") };
  }});

ana({ sec: "closing", inds: ["D"],
  t: ["تركّز البيانات بين الدول", "Dataset concentration across countries"],
  s: ["نصيب أكبر ثلاث دول من سجلات البيانات في العالم، وأعلى دولة.", "The top three countries' share of world dataset records, and the largest one."],
  ex: { what: ["بيرتب الدول بعدد سجلات البيانات، ويطلع نصيب أكبر ثلاث من مجموع المئة.",
               "It ranks countries by dataset records and gives the top three's share of the hundred-country total."],
        ana: ["زي ما تلاقي مكتبة وطنية واحدة فيها أكتر من كل المكتبات التانية مجتمعة: الرقم مش توزيع، ده مصدر واحد.",
              "Like finding one national library holds more than all the others together: not a distribution, a single source."],
        where: ["من توزيع الدول لسجلات البيانات في نافذة 2021–2025.",
                "From the country facet for dataset records in the 2021–2025 window."],
        why: ["لما نوع كامل محكوم بدولة واحدة، أي مقارنة نصيب فيه بتقيس ذلك المصدر مش النشاط العلمي.",
              "When a whole type is dominated by one country, any share comparison measures that source, not scientific activity."] },
  run: function () {
    var list = Object.keys(CC.D).map(function (k) { return [k, CC.D[k]]; }).sort(function (a, b) { return b[1] - a[1]; });
    var tot = sumArr(list.map(function (x) { return x[1]; }));
    return { html: figs([[t("أكبر دولة", "Largest"), cname(list[0][0]) + " · " + fmt(list[0][1]), "", pct(pctOf(list[0][1], tot), 1)],
        [t("الثانية", "Second"), cname(list[1][0]) + " · " + fmt(list[1][1]), "", pct(pctOf(list[1][1], tot), 1)],
        [t("أعلى 3", "Top 3"), pct(topShare(list, 3), 1), "", "÷ " + fmt(tot)],
        [t("تركّز", "Concentration"), fmt(hhi(list), 0), t("من 10000", "of 10,000"), "HHI"],
        [t("مصر", "Egypt"), cname("EG"), "", pct(pctOf(CC.D.EG, tot), 2)]]),
      f: "نصيب = سجلات الدولة ÷ مجموع المئة × 100\n" + cname(list[0][0]) + ": " + fmt(list[0][1]) + " ÷ " + fmt(tot) + " = " + fmt(pctOf(list[0][1], tot), 1) + "%",
      as: t("سجلات البيانات العالمية متأثرة بمستودعات وطنية ضخمة تُفهرَس كسجلات كثيرة. الرقم بيقيس التغطية لا حجم البحث.",
            "World dataset records are dominated by very large national repositories indexed as many records. The number measures coverage, not research volume."),
      cn: t(cname(list[0][0]) + " وحدها واخدة " + pct(pctOf(list[0][1], tot), 1) + " من سجلات البيانات في العالم، وأعلى ثلاث " + pct(topShare(list, 3), 1) + ". مقارنة الدول في البيانات إذن بتقيس المصادر، ومصر في هذا المقام رقم صغير جداً.",
            cname(list[0][0]) + " alone holds " + pct(pctOf(list[0][1], tot), 1) + " of world dataset records, and the top three hold " + pct(topShare(list, 3), 1) + ". Comparing countries on datasets measures sources, and Egypt is a very small number in that comparison.") };
  }});

ana({ sec: "closing", inds: ["P"],
  t: ["تحقق: مجموع السنوات يساوي النافذة", "Audit: the yearly sum equals the window count"],
  s: ["مقارنة مجموع سنوات 2021–2025 بعدّ نافذة واحدة لنفس الفترة.", "The sum of the years 2021–2025 against a single window count for the same period."],
  ex: { what: ["بيقارن مجموع خمس سنوات محسوبة واحدة واحدة بالعدّ المباشر للنافذة كاملة.",
               "It compares the sum of five separately counted years with a direct count of the whole window."],
        ana: ["زي ما تجمع فواتير خمس شهور وتقارنها بكشف واحد للفترة: لو مختلفين، يبقى فيه خطأ في الجمع أو في التصفية.",
              "Like adding five monthly bills and comparing with one statement for the period: a difference means an error in the sum or the filter."],
        where: ["من خمس طلبات سنة بسنة، ومن طلب واحد بفلتر من 2021 إلى 2025.",
                "From five per-year requests and one request filtered from 2021 to 2025."],
        why: ["ده أبسط اختبار للتأكد إن الأرقام في اللقطة متفقة مع نفسها قبل أي تحليل.",
              "It is the simplest test that the snapshot agrees with itself before any analysis."] },
  run: function () {
    var c = CHK.window_vs_years_pub, d = c.facet_2021_2025 - c.sum_of_years;
    return { html: figs([[t("مجموع السنوات", "Sum of years"), fmt(c.sum_of_years), t("منشور", "publications"), "P · 2021–2025"],
        [t("عدّ النافذة", "Window count"), fmt(c.facet_2021_2025), t("منشور", "publications"), "P · 2021–2025"],
        [t("الفرق", "Difference"), sgn(d), t("منشور", "publications"), "—"],
        [t("النسبة", "Ratio"), fmt(c.facet_2021_2025 / c.sum_of_years, 6), "", "—"]]),
      f: "الفرق = " + fmt(c.facet_2021_2025) + " − " + fmt(c.sum_of_years) + " = " + fmt(d) + "\nالنسبة = " + fmt(c.facet_2021_2025 / c.sum_of_years, 8),
      as: t("لو الفرق صفر، فالفلتر السنوي والفلتر الزمني بيتفقوا تماماً، وده معناه إن أي تحليل بيجمع سنوات بيقيس نفس الشيء اللي بيقيسه عدّ واحد.",
            "A zero difference means the yearly filters and the range filter agree exactly, so summing years measures the same thing as one range count."),
      cn: d === 0
        ? t("الفرق صفر: مجموع 2021–2025 يساوي عدّ النافذة بالحرف (" + fmt(c.sum_of_years) + "). أي حساب بيجمع سنوات في البرنامج صحيح بنيوياً.",
            "The difference is zero: the sum of 2021–2025 equals the window count exactly (" + fmt(c.sum_of_years) + "). Any year-summing calculation in the app is structurally sound.")
        : t("الفرق " + sgn(d) + " منشوراً، أي " + pct((d / c.sum_of_years) * 100, 3) + " من المجموع. الفرق صغير لكنه موجود، والبرنامج بيستخدم عدّ النافذة في المقارنات الدولية ومجموع السنوات في السلاسل، وده مقصود ومعلن.",
            "The difference is " + sgn(d) + " publications, " + pct((d / c.sum_of_years) * 100, 3) + " of the sum. It is small but real; the app uses the window count for international comparisons and the yearly sum for series, deliberately and openly.") };
  }});

ana({ sec: "closing", inds: ["G"],
  t: ["مراجعة: 435 سجلاً و292 بتاريخ", "Audit: 435 records, 292 with a date"],
  s: ["عدد سجلات المشاريع، وعددها بتاريخ بداية، ونصيب المفقود.", "The project record count, how many carry a start date, and the missing share."],
  ex: { what: ["بيقارن عدد السجلات الكلي بعدد السجلات اللي ليها تاريخ بداية صالح.",
               "It compares the total record count with those that carry a valid start date."],
        ana: ["زي ما تعدّ ملفات في أرشيف وتلاقي جزء منها بدون تاريخ: الملفات موجودة، لكن مش قابلة للترتيب الزمني.",
              "Like counting files in an archive and finding some undated: they exist but cannot be placed in time."],
        where: ["من سجلات المشاريع نفسها، تاريخ البداية في كل سجل.",
                "From the project records themselves, the start date of each record."],
        why: ["أي سلسلة زمنية للمشاريع مبنية على الجزء المؤرخ فقط، ولازم تقول ده.",
              "Any project time series rests on the dated part only, and has to say so."] },
  run: function () {
    var tot = PROJ.total, dated = CHK.records_with_start_date;
    return { html: figs([[t("كل السجلات", "All records"), fmt(tot), "", "—"],
        [t("بتاريخ بداية", "With a start date"), fmt(dated), "", pct(pctOf(dated, tot), 1)],
        [t("بلا تاريخ", "Without a date"), fmt(tot - dated), "", pct(pctOf(tot - dated, tot), 1)],
        [t("أقدم سنة", "Earliest year"), String(Math.min.apply(null, Object.keys(PROJ.by_year).map(Number))), "", "G"],
        [t("أحدث سنة", "Latest year"), String(Math.max.apply(null, Object.keys(PROJ.by_year).map(Number))), "", "G"]]),
      f: "نصيب المؤرخ = " + fmt(dated) + " ÷ " + fmt(tot) + " × 100 = " + fmt(pctOf(dated, tot), 2) + "%",
      as: t("التاريخ المفقود في السجل الأصلي، ومش مستنتج من أي حقل آخر. البرنامج ما بيملاش التاريخ.",
            "A missing date is missing in the original record and is not inferred from another field. The app never fills a date in."),
      cn: t(pct(pctOf(tot - dated, tot), 1) + " من سجلات المشاريع بلا تاريخ بداية، فسلسلة المشاريع الزمنية مبنية على " + fmt(dated) + " سجلاً فقط. أي قراءة لتوزيع المشاريع على السنوات محدودة بهذا الجزء.",
            pct(pctOf(tot - dated, tot), 1) + " of project records carry no start date, so the project time series rests on " + fmt(dated) + " records only. Any reading of projects by year is limited to that part.") };
  }});

ana({ sec: "closing", inds: ["P", "D", "O"],
  t: ["أي مؤشر أسرع نمواً؟", "Which indicator grows fastest?"],
  s: ["معدل النمو السنوي المركب للمنشورات والبيانات والمنشورات المفتوحة، 2015–2025.", "The compound yearly rate for publications, datasets and open publications, 2015 to 2025."],
  ex: { what: ["بيحسب معدل النمو لكل مؤشر من 2015 لـ2025، ويقارنهم في جدول واحد ورسم واحد.",
               "It computes each indicator's growth rate from 2015 to 2025 and compares them in one table and one chart."],
        ana: ["زي ما تقارن سرعة ثلاث عربيات على نفس الطريق: الترتيب بيقول مين هيمسك الصدارة بعد سنين.",
              "Like comparing three cars on the same road: the order says who leads after some years."],
        where: ["من السلاسل السنوية للمؤشرات الثلاثة، كل واحدة من توزيعها الخاص.",
                "From the yearly series of the three indicators, each from its own facet."],
        why: ["الترتيب بين المؤشرات أهم من رقم كل واحد، لأنه بيقول شكل المخرجات بعد عشر سنين.",
              "The order between indicators matters more than each number, because it says what the output will look like in ten years."] },
  run: function () {
    var codes = ["P", "D", "O"], rows = [], bars = [];
    codes.forEach(function (c) {
      var a = val(c, "EG", 2015), b = val(c, "EG", 2025);
      var g = Math.pow(b / a, 1 / 10) - 1;
      rows.push([iname(c), "num:" + fmt(a), "num:" + fmt(b), "num:" + pct(g * 100, 1)]);
      bars.push({ label: iname(c), v: g * 100, color: COLORS[codes.indexOf(c)], suffix: "% / " + t("سنة", "yr") });
    });
    var best = rows.map(function (r) { return parseFloat(r[3].slice(4)); });
    return { html: tbl([t("المؤشر", "Indicator"), "2015", "2025", t("معدل سنوي", "Yearly rate")], rows) +
        svgBars(bars, { dec: 1, ml: 160, aria: t("معدلات النمو", "Growth rates") }),
      f: "g = (V(2025) ÷ V(2015))^(1/10) − 1\nالمنشورات: " + fmt(val("P", "EG", 2025)) + " ÷ " + fmt(val("P", "EG", 2015)) + "\nالبيانات: " + fmt(val("D", "EG", 2025)) + " ÷ " + fmt(val("D", "EG", 2015)),
      as: t("كل مؤشر محسوب من سلسلته، وكل السلاسل من نفس المصدر. البيانات تبدأ من رقم صغير جداً، فمعدلها غير قابل للمقارنة المباشرة مع المنشورات.",
            "Each indicator is computed from its own series, all from the same source. Datasets start from a very small number, so their rate is not directly comparable with publications."),
      cn: t("أسرع نمو " + (best[1] > best[0] && best[1] > best[2] ? iname("D") : best[2] > best[0] ? iname("O") : iname("P")) + "، لكن حجم كل مؤشر مختلف تماماً. المنشورات هي اللي بتحدد الرقم الكلي، والبقية بتحدد الشكل.",
            "The fastest growth is in " + (best[1] > best[0] && best[1] > best[2] ? iname("D") : best[2] > best[0] ? iname("O") : iname("P")) + ", but the indicators differ entirely in size. Publications set the total; the rest set its shape.") };
  }});

ana({ sec: "closing", inds: ["P"],
  t: ["أكبر وأصغر رقم في اللقطة", "The largest and smallest number in the snapshot"],
  s: ["طرفا كل سلسلة، للتحقق من أن اللقطة لا تحتوي قيماً مستحيلة.", "The ends of every series, to check that the snapshot holds no impossible values."],
  ex: { what: ["بيلف على كل السلاسل ويطلع أكبر قيمة وأصغر قيمة وأي قيمة سالبة أو غير رقمية.",
               "It walks every series and reports the largest value, the smallest, and any negative or non-numeric value."],
        ana: ["زي ما تفتح الملف في الآخر وتتأكد إن مفيش رقم غريب قبل ما تسلمه.",
              "Like opening the file at the end to be sure no odd number slipped in before handing it over."],
        where: ["من كل السلاسل المخزّنة في اللقطة.",
                "From every series stored in the snapshot."],
        why: ["أي رقم سالب في عدّ السجلات معناه خطأ في السحب أو في المعالجة، ولازم يظهر قبل التسليم.",
              "A negative count means an error in the pull or the processing and has to surface before delivery."] },
  run: function () {
    var bad = [], hi = null, lo = null;
    ["P", "A", "D", "S", "O", "WP", "WA", "G"].forEach(function (c) {
      var o = raw(c, c === "WP" || c === "WA" ? "WORLD" : "EG");
      if (!o) return;
      Object.keys(o).forEach(function (y) {
        var v = o[y];
        if (typeof v !== "number" || !isFinite(v) || v < 0) bad.push(c + " " + y + " = " + v);
        if (hi === null || v > hi.v) hi = { c: c, y: y, v: v };
        if (lo === null || v < lo.v) lo = { c: c, y: y, v: v };
      });
    });
    return { html: figs([[t("أكبر قيمة", "Largest"), iname(hi.c) + " · " + hi.y, "", fmt(hi.v)],
        [t("أصغر قيمة", "Smallest"), iname(lo.c) + " · " + lo.y, "", fmt(lo.v)],
        [t("قيم سالبة أو غير رقمية", "Negative or non-numeric"), String(bad.length), "", bad.length ? bad.slice(0, 3).join(" · ") : t("لا يوجد", "none")]]),
      f: "الفحص: كل قيمة في كل سلسلة يجب أن تكون عدداً ≥ 0\nعدد القيم المرفوضة = " + bad.length,
      as: t("الفحص بيتأكد من الشكل لا من المعنى: قيمة صحيحة الشكل ممكن تكون غلطة في الفلتر، وده بيفحصه تحليل «مجموع الأنواع = الكل».",
            "The check tests shape, not meaning: a well-formed value can still come from a wrong filter, and that is what the types-add-up audit tests."),
      cn: bad.length === 0
        ? t("كل القيم أعداد غير سالبة، وأكبرها " + fmt(hi.v) + " (" + iname(hi.c) + " · " + hi.y + "). اللقطة سليمة الشكل.",
            "Every value is a non-negative number and the largest is " + fmt(hi.v) + " (" + iname(hi.c) + " · " + hi.y + "). The snapshot is well formed.")
        : t("فيه " + bad.length + " قيمة مرفوضة، لازم تتصحح قبل التسليم.", bad.length + " values failed the check and must be fixed before delivery.") };
  }});
