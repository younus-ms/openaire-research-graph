/* ============================================================================
   Section 8 — what the records are: types, datasets, software (60–67)
   ========================================================================== */
sec("mix", "بنية المخرجات: أنواع وسجلات", "Output mix: types and records");

ana({ sec: "mix", inds: ["A"],
  t: ["خليط الأنواع: 2015 مقابل 2025", "The type mix: 2015 against 2025"],
  s: ["نصيب كل نوع من كل المخرجات في السنتين.", "Each type's share of all outputs in both years."],
  ex: { what: ["بيقسم كل نوع على مجموع الأنواع في نفس السنة، ويقارن النصيب بين 2015 و2025.",
               "It divides each type by the year's total and compares the share between 2015 and 2025."],
        ana: ["زي ما تقسم مصاريفك الشهرية لنسب: سكن، أكل، مواصلات. النسبة بتقول إيه اللي واخد أكبر جزء.",
              "Like splitting your monthly spending into shares: housing, food, transport. The share says what takes the biggest part."],
        where: ["من توزيع النوع لكل سنة، وهو نفس الطلب اللي بيطلع العدد الكلي.",
                "From the per-year type facet, the same answer that carries the year total."],
        why: ["النمو في المنشورات مش بالضرورة نمو في كل الأنواع، والفرق بيبان في النسب مش في الأعداد.",
              "Growth in publications is not automatically growth in every type, and the difference shows in shares, not counts."] },
  run: function () {
    function sh(y) {
      var o = TYPY[String(y)], tot = sumArr([o.publication, o.dataset, o.software, o.other]);
      return { pub: pctOf(o.publication, tot), ds: pctOf(o.dataset, tot), sw: pctOf(o.software, tot), ot: pctOf(o.other, tot), tot: tot, o: o };
    }
    var a = sh(2015), b = sh(2025);
    return { html: tbl([t("النوع", "Type"), "2015", "2025", t("التغير", "Change")], [
          [t("منشورات", "Publications"), "num:" + pct(a.pub, 2), "num:" + pct(b.pub, 2), "num:" + sgn(b.pub - a.pub, 2)],
          [t("بيانات", "Datasets"), "num:" + pct(a.ds, 2), "num:" + pct(b.ds, 2), "num:" + sgn(b.ds - a.ds, 2)],
          [t("برمجيات", "Software"), "num:" + pct(a.sw, 3), "num:" + pct(b.sw, 3), "num:" + sgn(b.sw - a.sw, 3)],
          [t("أخرى", "Other"), "num:" + pct(a.ot, 2), "num:" + pct(b.ot, 2), "num:" + sgn(b.ot - a.ot, 2)],
          [t("المجموع", "Total"), "num:" + fmt(a.tot), "num:" + fmt(b.tot), "num:" + sgn(b.tot - a.tot)]
        ]),
      f: "نصيب النوع = عدد النوع ÷ مجموع الأنواع × 100\n2025: " + fmt(b.o.dataset) + " ÷ " + fmt(b.tot) + " × 100 = " + fmt(b.ds, 2) + "% للبيانات",
      as: t("الأنواع زي ما أوبن إير مصنّفها، و«أخرى» بتجمع كل ما ليس منشوراً ولا بيانات ولا برمجيات.",
            "Types are as OpenAIRE classifies them, and Other collects everything that is not a publication, dataset or software record."),
      cn: t("المنشورات لسه واخدة " + pct(b.pub, 1) + " من كل المخرجات في 2025، لكن نصيب البيانات كبر من " + pct(a.ds, 2) + " إلى " + pct(b.ds, 2) + ". التغير في الخليط صغير بالرقم، ومعناه إن النمو كله تقريباً جاي من المنشورات.",
            "Publications still hold " + pct(b.pub, 1) + " of all outputs in 2025, but the dataset share rose from " + pct(a.ds, 2) + " to " + pct(b.ds, 2) + ". The mix moved little, which means nearly all growth came from publications.") };
  }});

ana({ sec: "mix", inds: ["D", "P"],
  t: ["البيانات تنمو أسرع من المنشورات بكثير", "Datasets grow far faster than publications"],
  s: ["معدل نمو كل منهما 2015–2025، ونسبة المعدلين.", "Each growth rate over 2015–2025, and the ratio between them."],
  ex: { what: ["بيحسب معدل النمو السنوي المركب للمنشورات والبيانات على نفس العشر سنين، ويقسم الأول على الثاني.",
               "It computes the compound yearly rate for publications and for datasets over the same ten years and divides one by the other."],
        ana: ["زي ما تقارن سرعة عربيتين على نفس الطريق: مش المهم مين أسرع، المهم بكام مرة.",
              "Like comparing two cars on the same road: not which is faster, but by how many times."],
        where: ["من توزيع النوع لكل سنة من 2015 لـ2025، نفس المصدر ونفس الفلتر.",
                "From the per-year type facet, 2015 to 2025, same source and filter."],
        why: ["النوع اللي بينمو أسرع بيفسر شكل المخرجات بعد سنين، حتى لو عدده صغير النهارده.",
              "The faster-growing type shapes what the output looks like years from now, even if its count is small today."] },
  run: function () {
    var p0 = TYPY["2015"].publication, p1 = TYPY["2025"].publication;
    var d0 = TYPY["2015"].dataset, d1 = TYPY["2025"].dataset;
    var gp = Math.pow(p1 / p0, 1 / 10) - 1, gd = Math.pow(d1 / d0, 1 / 10) - 1;
    return { html: figs([[t("المنشورات 2015→2025", "Publications 2015→2025"), fmt(p0) + " → " + fmt(p1), "", "P"],
        [t("البيانات 2015→2025", "Datasets 2015→2025"), fmt(d0) + " → " + fmt(d1), "", "D"],
        [t("معدل المنشورات", "Publication rate"), pct(gp * 100, 1), t("في السنة", "per year"), "CAGR"],
        [t("معدل البيانات", "Dataset rate"), pct(gd * 100, 1), t("في السنة", "per year"), "CAGR"],
        [t("البيانات أسرع بـ", "Datasets faster by"), mult(gd / gp), "", "gd ÷ gp"]]),
      f: "g = (V(2025) ÷ V(2015))^(1/10) − 1\nالمنشورات: (" + fmt(p1) + " ÷ " + fmt(p0) + ")^(1/10) − 1 = " + fmt(gp * 100, 2) + "%\nالبيانات: (" + fmt(d1) + " ÷ " + fmt(d0) + ")^(1/10) − 1 = " + fmt(gd * 100, 2) + "%",
      as: t("نقطة البداية صغيرة جداً (17 سجلاً في 2015)، وأي نمو من رقم صغير بيطلع نسبة ضخمة. المقارنة صحيحة حسابياً، ومش دليل على تحول حقيقي في سلوك البحث.",
            "The starting point is tiny (17 records in 2015), and any growth from a small number produces a huge percentage. The arithmetic is right; it is not evidence of a real shift in research behaviour."),
      cn: t("البيانات بتكبر بمعدل " + pct(gd * 100, 1) + " سنوياً مقابل " + pct(gp * 100, 1) + " للمنشورات، أي أسرع " + mult(gd / gp) + ". لكن بعد عشر سنين، البيانات لسه " + pct(pctOf(d1, p1), 1) + " من عدد المنشورات فقط.",
            "Datasets grow " + pct(gd * 100, 1) + " a year against " + pct(gp * 100, 1) + " for publications, " + mult(gd / gp) + " faster. Yet after ten years datasets are still only " + pct(pctOf(d1, p1), 1) + " of the publication count.") };
  }});

ana({ sec: "mix", inds: ["D", "P"],
  t: ["سجل بيانات لكل ألف منشور", "Dataset records per thousand publications"],
  s: ["نسبة البيانات إلى المنشورات، 2015 و2020 و2025.", "The dataset-to-publication ratio in 2015, 2020 and 2025."],
  ex: { what: ["بيحسب كام سجل بيانات يقابل كل 1000 منشور في كل سنة من الثلاث.",
               "It computes how many dataset records correspond to every 1,000 publications in each of three years."],
        ana: ["زي ما تقول عندك 3 مواقف لكل 100 مكتب: رقم صغير بس بيوصف نسبة كبيرة.",
              "Like saying there are 3 parking spaces per 100 offices: a small number that describes a big proportion."],
        where: ["من توزيع النوع لكل سنة، بيانات ومنشورات من نفس الطلب.",
                "From the per-year type facet: datasets and publications from the same answer."],
        why: ["الرقم ده بيقيس إذا كانت البيانات جزءاً من المخرجات ولا استثناءً، بدون نسب كبيرة مربكة.",
              "It measures whether datasets are part of the output or an exception, without confusing large percentages."] },
  run: function () {
    var ys = [2015, 2020, 2025], rows = [];
    ys.forEach(function (y) {
      var o = TYPY[String(y)];
      rows.push([String(y), "num:" + fmt(o.dataset), "num:" + fmt(o.publication), "num:" + fmt((o.dataset / o.publication) * 1000, 1)]);
    });
    var a = TYPY["2015"], b = TYPY["2025"];
    return { html: tbl([t("السنة", "Year"), t("بيانات", "Datasets"), t("منشورات", "Publications"), t("لكل 1000 منشور", "per 1,000 publications")], rows) +
        figs([[t("2015", "2015"), fmt((a.dataset / a.publication) * 1000, 1), t("لكل 1000", "per 1,000"), "D ÷ P"],
          [t("2025", "2025"), fmt((b.dataset / b.publication) * 1000, 1), t("لكل 1000", "per 1,000"), "D ÷ P"]]),
      f: "(D ÷ P) × 1000\n2025: (" + fmt(b.dataset) + " ÷ " + fmt(b.publication) + ") × 1000 = " + fmt((b.dataset / b.publication) * 1000, 1),
      as: t("البيانات هنا سجلات مصنفة dataset، مش كل ما يمكن اعتباره بيانات بحث. التصنيف من أوبن إير.",
            "Datasets here are records typed dataset, not everything that could count as research data. The typing is OpenAIRE's."),
      cn: t("من " + fmt((a.dataset / a.publication) * 1000, 1) + " سجل بيانات لكل ألف منشور في 2015 لـ" + fmt((b.dataset / b.publication) * 1000, 1) + " في 2025. الرقم اتضاعف، وما زال جزءاً صغيراً من المخرجات.",
            "From " + fmt((a.dataset / a.publication) * 1000, 1) + " dataset records per thousand publications in 2015 to " + fmt((b.dataset / b.publication) * 1000, 1) + " in 2025. It multiplied and is still a small part of the output.") };
  }});

ana({ sec: "mix", inds: ["S"],
  t: ["البرمجيات: أصغر فئة وأكثرها تقلباً", "Software: the smallest and the most volatile type"],
  s: ["العدد في كل سنة، أعلى سنة، السنة الصفرية، ومعامل التقلب.", "The count every year, the peak year, the zero year, and a volatility measure."],
  ex: { what: ["بيعرض سلسلة البرمجيات سنة بسنة، ويحسب متوسطها وانحرافها، ويطلع نسبة الانحراف للمتوسط.",
               "It shows the software series year by year, computes its mean and standard deviation, and reports the ratio between them."],
        ana: ["زي ما تتابع عدد سيارات الأجرة في شارع: الرقم بيتحرك كتير من يوم ليوم، لكنه مايعنيش إن الشارع اتغير.",
              "Like tracking the number of taxis on a street: the count swings a lot, which does not mean the street changed."],
        where: ["من توزيع النوع لكل سنة، سجلات النوع software فقط.",
                "From the per-year type facet, records typed software only."],
        why: ["فئة صغيرة بتتحرك بعشرات السجلات، فأي استنتاج منها لازم يتقال مع أرقامها لا بدونه.",
              "A small category moves by tens of records, so any conclusion from it has to carry its numbers."] },
  run: function () {
    var ys = years("S", "EG"), vals = ys.map(function (y) { return val("S", "EG", y); });
    var mean = sumArr(vals) / vals.length;
    var sd = Math.sqrt(sumArr(vals.map(function (v) { return Math.pow(v - mean, 2); })) / vals.length);
    var zero = ys.filter(function (y) { return val("S", "EG", y) === 0; });
    var peak = ys.reduce(function (a, b) { return val("S", "EG", b) > val("S", "EG", a) ? b : a; }, ys[0]);
    return { html: svgLine([{ label: t("برمجيات", "Software"), color: COLORS[2], pts: ys.map(function (y) { return [y, val("S", "EG", y)]; }) }],
          { y0: ys[0], y1: ys[ys.length - 1], dec: 0, zero: true, aria: t("البرمجيات", "Software") }) +
        figs([[t("المتوسط", "Mean"), fmt(mean, 1), t("سجل", "records"), "S · " + ys[0] + "–" + ys[ys.length - 1]],
          [t("الانحراف المعياري", "Standard deviation"), fmt(sd, 1), "", "S"],
          [t("نسبة التقلب", "Volatility"), fmt(sd / mean, 2), "", "sd ÷ mean"],
          [t("أعلى سنة", "Peak year"), peak + " · " + fmt(val("S", "EG", peak)), "", "S"],
          [t("سنوات صفرية", "Zero years"), zero.length ? zero.join(", ") : t("لا يوجد", "none"), "", "S"]]),
      f: "التقلب = الانحراف المعياري ÷ المتوسط\n= " + fmt(sd, 2) + " ÷ " + fmt(mean, 2) + " = " + fmt(sd / mean, 2),
      as: t("الصفر في 2017 مسجّل كما هو، ومش مستبدل بتقدير. عدّ سجلات ممكن يكون صفراً فعلاً.",
            "The zero in 2017 is kept as it is, not replaced by an estimate. A record count can genuinely be zero."),
      cn: t("البرمجيات بتتراوح بين " + fmt(Math.min.apply(null, vals)) + " و" + fmt(Math.max.apply(null, vals)) + " سجلاً في السنة، ونسبة التقلب " + fmt(sd / mean, 2) + "، أي أعلى من المتوسط نفسه. أي قراءة لاتجاه هنا هشة.",
            "Software ranges between " + fmt(Math.min.apply(null, vals)) + " and " + fmt(Math.max.apply(null, vals)) + " records a year, with a volatility of " + fmt(sd / mean, 2) + ", higher than its own mean. Any trend reading here is fragile.") };
  }});

ana({ sec: "mix", inds: ["A"],
  t: ["الفئة «أخرى»: إيه اللي مش مصنّف", "The Other category: what is not classified"],
  s: ["حجم الفئة عبر السنوات، ونصيبها، وأعلى سنة.", "The size of the category over the years, its share, and its peak year."],
  ex: { what: ["بيعرض سجلات النوع other سنة بسنة ونصيبها من كل المخرجات، ويحدد أعلى سنة.",
               "It shows records typed other year by year and their share of all outputs, and finds the peak year."],
        ana: ["زي بند «متفرقات» في ميزانية: مفيد إنك تعرف حجمه، ومش مفيد إنك تحلله.",
              "Like a sundries line in a budget: useful to know its size, not useful to analyse."],
        where: ["من توزيع النوع لكل سنة، النوع other فقط.",
                "From the per-year type facet, the other type only."],
        why: ["لو الفئة كبرت، جزء من «النمو» ممكن يكون مجرد تسجيل أفضل أو تصنيف ناقص.",
              "If the category grows, part of the growth may be better recording or missing classification."] },
  run: function () {
    var ys = years("A", "EG").filter(function (y) { return TYPY[String(y)]; });
    var vals = ys.map(function (y) { return TYPY[String(y)].other; });
    var peak = ys.reduce(function (a, b) { return TYPY[String(b)].other > TYPY[String(a)].other ? b : a; }, ys[0]);
    var sh = ys.map(function (y) { var o = TYPY[String(y)]; return pctOf(o.other, sumArr([o.publication, o.dataset, o.software, o.other])); });
    return { html: svgLine([{ label: t("أخرى", "Other"), color: COLORS[3], pts: ys.map(function (y) { return [y, TYPY[String(y)].other]; }) }],
          { y0: ys[0], y1: ys[ys.length - 1], dec: 0, zero: true, aria: t("الفئة الأخرى", "Other records") }) +
        figs([[t("في 2015", "In 2015"), fmt(TYPY["2015"].other), t("سجل", "records"), "other · 2015"],
          [t("في 2025", "In 2025"), fmt(TYPY["2025"].other), t("سجل", "records"), "other · 2025"],
          [t("أعلى سنة", "Peak year"), peak + " · " + fmt(TYPY[String(peak)].other), "", "other"],
          [t("النصيب 2025", "Share 2025"), pct(sh[sh.length - 1], 2), "", "other ÷ all"]]),
      f: "نصيب أخرى = other ÷ (publication + dataset + software + other) × 100\n2025: " + fmt(TYPY["2025"].other) + " ÷ " + fmt(sumArr([TYPY["2025"].publication, TYPY["2025"].dataset, TYPY["2025"].software, TYPY["2025"].other])) + " × 100 = " + fmt(sh[sh.length - 1], 2) + "%",
      as: t("محتوى الفئة غير موصوف في اللقطة: البرنامج مابيقولش إيه السجلات دي بالظبط، فمايبنى عليها حكم.",
            "The content of the category is not described in the snapshot: the app cannot say what these records are, so nothing is concluded from them."),
      cn: t("الفئة «أخرى» كبرت من " + fmt(TYPY["2015"].other) + " لـ" + fmt(TYPY["2025"].other) + " سجل، أي " + pct(sh[sh.length - 1], 2) + " من المخرجات في 2025. تبقى نسبة صغيرة، لكن وجودها بيمنع أي جمع بسيط للمنشورات والبيانات كأنها كل شيء.",
            "Other grew from " + fmt(TYPY["2015"].other) + " to " + fmt(TYPY["2025"].other) + " records, " + pct(sh[sh.length - 1], 2) + " of 2025 output. It stays small, but its existence means publications plus datasets are not the whole picture.") };
  }});

ana({ sec: "mix", inds: ["A"],
  t: ["تحقق: مجموع الأنواع = العدد الكلي", "Check: the types add up to the total"],
  s: ["مقارنة مجموع الأنواع بالعدد الكلي في كل سنة من 2015 لـ2025.", "The sum of the types against the year total, every year from 2015 to 2025."],
  ex: { what: ["بيجمع الأنواع الأربعة في كل سنة ويقارنها بالعدد الكلي لنفس السنة، ويطلع أقصى فرق.",
               "It adds the four types in each year, compares that with the year total, and reports the largest difference."],
        ana: ["زي ما تتأكد إن مجموع بنود الفاتورة بيساوي الإجمالي المكتوب في الآخر.",
              "Like checking that the invoice lines add up to the total printed at the bottom."],
        where: ["من نفس الرد: توزيع النوع والعدد الكلي في طلب واحد لكل سنة.",
                "From the same answer: the type facet and the total in one request per year."],
        why: ["لو المجموع مش مطابق، يبقى فيه نوع خامس مش ظاهر، وكل نسبة محسوبة على الأنواع تبقى ناقصة.",
              "If the sum does not match, there is a fifth type that is not shown, and every share computed on the types is short."] },
  run: function () {
    var rows = [], worst = null;
    for (var y = 2015; y <= 2025; y++) {
      var o = TYPY[String(y)], s = sumArr([o.publication, o.dataset, o.software, o.other]);
      var tot = val("A", "EG", y), d = tot === null ? null : s - tot;
      if (d !== null && (!worst || Math.abs(d) > Math.abs(worst.d))) worst = { y: y, d: d, s: s, tot: tot };
      rows.push([String(y), "num:" + fmt(s), "num:" + fmt(tot), "num:" + (d === null ? "—" : sgn(d))]);
    }
    return { html: tbl([t("السنة", "Year"), t("مجموع الأنواع", "Sum of types"), t("العدد الكلي", "Year total"), t("الفرق", "Difference")], rows) +
        figs([[t("أقصى فرق", "Largest difference"), worst ? sgn(worst.d) : "—", t("سجل", "records"), worst ? String(worst.y) : "—"],
          [t("عدد السنوات المطابقة", "Years matching"), String(rows.filter(function (r) { return r[3] === "num:0"; }).length) + " / " + String(rows.length), "", "—"]]),
      f: "sum(y) = publication + dataset + software + other\n" + (worst ? worst.y + ": " + fmt(worst.s) + " مقابل " + fmt(worst.tot) + " والفرق " + fmt(worst.d) : ""),
      as: t("المقارنة بين رقمين من نفس الرد. أي فرق معناه نوع خامس غير معروض في التوزيع.",
            "Both numbers come from the same answer. Any difference means a fifth type that the facet does not show."),
      cn: worst && worst.d === 0
        ? t("مجموع الأنواع مطابق للعدد الكلي في كل سنة من 2015 لـ2025. ده يعني إن التوزيع كامل ومفيش نوع خامس مخفي.",
            "The types add up to the total in every year from 2015 to 2025, so the facet is complete and no fifth type is hidden.")
        : t("أكبر فرق " + (worst ? sgn(worst.d) : "—") + " في " + (worst ? worst.y : "—") + "، فالأنواع مش كاملة في تلك السنة والنسب محسوبة على مجموع أقل من الحقيقة.",
            "The largest difference is " + (worst ? sgn(worst.d) : "—") + " in " + (worst ? worst.y : "—") + ", so the types are incomplete that year and shares are computed on a short total.") };
  }});

ana({ sec: "mix", inds: ["WA", "D"],
  t: ["بيانات العالم: رقم لا يصلح كمقام", "World datasets: a number that cannot be a denominator"],
  s: ["سجلات البيانات في العالم سنة بسنة، وحجم القفزة 2017→2018، ونصيب اليابان.", "World dataset records year by year, the 2017→2018 jump, and Japan's share."],
  ex: { what: ["بيعرض سلسلة بيانات العالم من 2015 لـ2025، ويقارن سنة بأخرى، ويطلع نصيب أكبر دولة من سجلات البيانات في العالم.",
               "It shows the world dataset series from 2015 to 2025, compares year with year, and reports the largest country's share of world dataset records."],
        ana: ["زي ما تلاقي رقم مبيعات في تقرير اتغير عشرة أضعاف في سنة: المشكلة مش في السوق، المشكلة في طريقة الجمع.",
              "Like finding a sales figure in a report that changed tenfold in one year: the problem is not the market but how it was counted."],
        where: ["من توزيع النوع في العالم لكل سنة، ومن توزيع الدول للبيانات في نافذة 2021–2025.",
                "From the world type facet for each year, and the dataset country facet for the 2021–2025 window."],
        why: ["كل نصيب محسوب على «كل المخرجات» بيستخدم الرقم ده كمقام، فلازم تتأكد إنه مستقر قبل ما تستخدمه.",
              "Any share computed on all outputs uses this number as a denominator, so its stability has to be established first."] },
  run: function () {
    var ys = [], rows = [];
    for (var y = 2015; y <= 2025; y++) { ys.push([y, WTY[String(y)].dataset]); }
    var jp = CC.D.JP, totD = sumArr(Object.keys(CC.D).map(function (k) { return CC.D[k]; }));
    var j = CHK.world_dataset_jump["2017"], k = CHK.world_dataset_jump["2018"];
    return { html: svgLine([{ label: t("بيانات العالم", "World datasets"), color: COLORS[4], pts: ys }],
          { y0: 2015, y1: 2025, dec: 0, zero: true, aria: t("بيانات العالم", "World datasets") }) +
        figs([[t("2017", "2017"), fmt(j), t("سجل", "records"), "dataset · world"],
          [t("2018", "2018"), fmt(k), t("سجل", "records"), "dataset · world"],
          [t("النسبة", "Ratio"), mult(j / k), "", "2017 ÷ 2018"],
          [t("نصيب اليابان", "Japan's share"), pct(pctOf(jp, totD), 1), "", "D · 2021–2025"]]),
      f: "النسبة = 2017 ÷ 2018 = " + fmt(j) + " ÷ " + fmt(k) + " = " + fmt(j / k, 2) + "×\nنصيب اليابان = " + fmt(jp) + " ÷ " + fmt(totD) + " = " + fmt(pctOf(jp, totD), 2) + "%",
      as: t("الفرق بين سنتين متتاليتين في نفس المصدر لا يمكن أن يكون نمواً حقيقياً في الإنتاج العلمي؛ الشكل بيقول إن طريقة العد أو المصادر اتغيرت.",
            "A difference between two consecutive years in the same source cannot be real growth in scientific output; the shape says the counting or the sources changed."),
      cn: t("بيانات العالم بتنط " + mult(j / k) + " مرة بين 2017 و2018، واليابان لوحدها واخدة " + pct(pctOf(jp, totD), 1) + " من سجلات البيانات. لهذا السبب البرنامج ما بيحسبش نصيب مصر من «كل المخرجات» العالمية، ويستخدم المنشورات فقط.",
            "World dataset records jump " + mult(j / k) + " between 2017 and 2018, and Japan alone holds " + pct(pctOf(jp, totD), 1) + " of them. That is why the app never divides by world all-type totals and uses publications only.") };
  }});

ana({ sec: "mix", inds: ["D", "P"],
  t: ["ترتيب مصر في البيانات مقابل ترتيبها في المنشورات", "Egypt's rank in datasets against its rank in publications"],
  s: ["الترتيب في المؤشرين داخل نفس النافذة الزمنية، ونصيبها من كل منهما.", "The rank in each indicator inside the same window, and Egypt's share of each."],
  ex: { what: ["بيقارن ترتيب مصر ونصيبها في المنشورات بترتيبها ونصيبها في البيانات، في نافذة 2021–2025.",
               "It compares Egypt's rank and share in publications with its rank and share in datasets, in the 2021–2025 window."],
        ana: ["زي ما تقارن مركزك في لعبة انت قوي فيها بمركزك في لعبة تانية: الفرق بيقول فين مجهودك الحقيقي.",
              "Like comparing your place in a game you are strong at with another: the difference says where your real effort goes."],
        where: ["من توزيع الدول لنفس النافذة في المؤشرين، طلب لكل مؤشر.",
                "From the country facets for the same window in each indicator, one request each."] ,
        why: ["لو الترتيب في البيانات أسوأ بكتير، فده مؤشر على إن مخرجات البيانات لسه مش جزءاً من العادة البحثية.",
              "A much worse dataset rank would say that data output is not yet part of the research habit."] },
  run: function () {
    var rp = ccRank("P").map(function (r) { return r.cty; }).indexOf("EG") + 1;
    var rd = ccRank("D").map(function (r) { return r.cty; }).indexOf("EG") + 1;
    var sp = pctOf(CC.P.EG, sumArr(Object.keys(CC.P).map(function (k) { return CC.P[k]; })));
    var sd = pctOf(CC.D.EG, sumArr(Object.keys(CC.D).map(function (k) { return CC.D[k]; })));
    return { html: figs([[t("ترتيب المنشورات", "Publication rank"), String(rp), t("من 100", "of 100"), "P · " + WIN],
        [t("ترتيب البيانات", "Dataset rank"), String(rd), t("من 100", "of 100"), "D · " + WIN],
        [t("نصيب المنشورات", "Publication share"), pct(sp, 2), "", "P"],
        [t("نصيب البيانات", "Dataset share"), pct(sd, 3), "", "D"],
        [t("النسبة بين النصيبين", "Share ratio"), mult(sd / sp), "", "D ÷ P"]]),
      f: "نصيب = عدد مصر ÷ مجموع الدول الـ100 × 100\nمنشورات: " + fmt(CC.P.EG) + " ÷ " + fmt(sumArr(Object.keys(CC.P).map(function (k) { return CC.P[k]; }))) + " = " + fmt(sp, 3) + "%\nبيانات: " + fmt(CC.D.EG) + " ÷ " + fmt(sumArr(Object.keys(CC.D).map(function (k) { return CC.D[k]; }))) + " = " + fmt(sd, 3) + "%",
      as: t("النافذة واحدة للاثنين (2021–2025). نصيب البيانات في العالم متأثر بسجلات ضخمة من مصادر قليلة، فالنسبة هنا للمقارنة النسبية فقط.",
            "Both use the same window (2021–2025). World dataset counts are dominated by a few large sources, so the ratio here is only a relative comparison."),
      cn: t("مصر رقم " + rp + " في المنشورات ورقم " + rd + " في البيانات. نصيبها من البيانات " + mult(sd / sp) + " نصيبها من المنشورات، أي إن حضورها في البيانات أضعف بكثير من حضورها في النشر.",
            "Egypt ranks " + rp + " in publications and " + rd + " in datasets. Its dataset share is " + mult(sd / sp) + " its publication share, so its presence in data is far weaker than in publishing.") };
  }});
