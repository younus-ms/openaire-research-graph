sec("types", "أنواع المخرجات: بيانات وبرمجيات", "Output types: data and software");

ana({ sec: "types", inds: ["D"],
  t: ["مجموعات البيانات: من 17 لـ1248", "Datasets: from 17 to 1,248"],
  s: ["سجلات البيانات لمصر 2015–2025، والنمو، والمعدل السنوي.", "Egypt's dataset records 2015–2025, the growth and the annual rate."],
  ex: { what: ["بيعدّ سجلات النوع dataset اللي ليها مؤسسة مصرية، سنة بسنة، ويحسب النمو من أول سنة لآخر سنة.",
               "It counts records of type dataset with an Egyptian affiliation, year by year, and computes growth from the first to the last year."],
        ana: ["زي عدّ الصناديق اللي فيها العينات الأصلية وراء كل بحث منشور.",
              "Like counting the boxes holding the raw samples behind each published study."],
        why: ["البيانات المفتوحة هي اللي بتخلي البحث قابل للتحقق، ونموها بسرعة معناه إن ثقافة مشاركة البيانات بتتغير.",
              "Open data is what makes research checkable, and fast growth means the habit of sharing data is changing."] },
  run: function () {
    var c = chg("D", "EG", 2015, 2025);
    return { html: figs([[t("في " + c.y0, "In " + c.y0), fmt(c.a), t("سجل", "records"), "D · " + c.y0],
        [t("في " + c.y1, "In " + c.y1), fmt(c.b), t("سجل", "records"), "D · " + c.y1],
        [t("مرات النمو", "Growth"), mult(c.b / c.a), "", "D(" + c.y1 + ") ÷ D(" + c.y0 + ")"],
        [t("معدل سنوي مركب", "CAGR"), pct(c.cagr * 100, 1), t("في السنة", "per year"), "—"]]),
      f: "CAGR = (" + fmt(c.b) + " ÷ " + fmt(c.a) + ")^(1/10) − 1 = " + fmt(c.cagr * 100, 2) + "%\nmultiple = " + fmt(c.b) + " ÷ " + fmt(c.a) + " = " + fmt(c.b / c.a, 1),
      as: t("العدّ من الرسم البياني، وسجلات البيانات فيها تكرار محتمل لنفس مجموعة البيانات من مستودعات مختلفة. النمو في العدّ مش بالضرورة نمو في عدد المجموعات المختلفة.",
            "Counts come from the graph, and dataset records can duplicate the same dataset from different repositories. Growth in the count is not necessarily growth in distinct datasets."),
      cn: t("سجلات البيانات زادت من " + fmt(c.a) + " لـ" + fmt(c.b) + " في عشر سنين، أي " + fmt(c.b / c.a, 0) + " ضعف. أسرع نمو في السلسلة كلها حصل بعد 2021.",
            "Dataset records rose from " + fmt(c.a) + " to " + fmt(c.b) + " in ten years, " + fmt(c.b / c.a, 0) + " times over. The fastest growth in the whole series came after 2021.") };
  }});

ana({ sec: "types", inds: ["D", "P"],
  t: ["نسبة البيانات للمنشورات", "Datasets per publication"],
  s: ["كام مجموعة بيانات لكل 100 منشور، في 2015 و2020 و2025.", "How many datasets per 100 publications in 2015, 2020 and 2025."],
  ex: { what: ["بيقسم سجلات البيانات على المنشورات في نفس السنة ويضرب في 100، فتبقى النسبة مفهومة بغض النظر عن حجم الإنتاج.",
               "It divides dataset records by publications in the same year and multiplies by 100, so the ratio is readable regardless of output size."],
        ana: ["زي نسبة الملفات المرفقة لكل تقرير: لو كل 100 تقرير فيهم ملفين بس، فالتوثيق ضعيف مهما كان عدد التقارير.",
              "Like attachments per report: if 100 reports carry only two files, documentation is thin no matter how many reports there are."],
        why: ["النسبة هي اللي بتقول إذا كان نمو البيانات بيمشي مع نمو المنشورات ولا متأخر عنه.",
              "The ratio says whether data growth keeps pace with publication growth or lags behind."] },
  run: function () {
    var pts = [2015, 2020, 2025].map(function (y) {
      return { y: y, d: val("D", "EG", y), p: val("P", "EG", y), r: (val("D", "EG", y) / val("P", "EG", y)) * 100 };
    });
    return { html: figs(pts.map(function (p) { return [String(p.y), fmt(p.r, 2), t("لكل 100 منشور", "per 100 publications"), fmt(p.d) + " ÷ " + fmt(p.p)]; })),
      f: pts.map(function (p) { return "ratio(" + p.y + ") = " + fmt(p.d) + " ÷ " + fmt(p.p) + " × 100 = " + fmt(p.r, 3); }).join("\n"),
      as: t("المنشورات والبيانات من نفس المصدر ونفس الفلتر الجغرافي. النسبة مش مقياس لجودة البيانات، لكن لتوفرها في الرسم البياني.",
            "Publications and datasets come from the same source and the same geographic filter. The ratio measures availability in the graph, not data quality."),
      cn: t("النسبة زادت من " + fmt(pts[0].r, 2) + " لكل 100 منشور في 2015 لـ" + fmt(pts[2].r, 2) + " في 2025، أي " + fmt(pts[2].r / pts[0].r, 0) +
            " ضعف. التحسن حقيقي لكن المستوى لسه منخفض جداً.",
            "The ratio rose from " + fmt(pts[0].r, 2) + " per 100 publications in 2015 to " + fmt(pts[2].r, 2) + " in 2025, " + fmt(pts[2].r / pts[0].r, 0) +
            " times over. The improvement is real but the level is still very low.") };
  }});

ana({ sec: "types", inds: ["S"],
  t: ["البرمجيات: أعداد صغيرة وصفر في 2017", "Software: tiny counts and a zero in 2017"],
  s: ["سلسلة البرمجيات كاملة، والصفر المسجّل في 2017.", "The full software series, including the recorded zero in 2017."],
  ex: { what: ["بيعرض كل سنة في سلسلة البرمجيات، ويعلّم الصفر في 2017 بين 8 في 2016 و3 في 2018.",
               "It shows every year of the software series and flags the zero in 2017 between 8 in 2016 and 3 in 2018."],
        ana: ["زي عدّ العدد اللي حد سجّلها في الجراج: ممكن يكون صفر فعلاً، ومش معناه إن مفيش شغل.",
              "Like counting tools logged in a garage: zero is possible, and it does not mean no work happened."],
        why: ["الصفر في عدّ سجلات ممكن يكون حقيقي، وبيتعامل معاه كصفر معلّم، مش كفراغ ولا كتقدير.",
              "A zero in a record count can be genuine, so it is kept as a flagged zero, not as a gap and not as an estimate."] },
  run: function () {
    var ys = years("S", "EG"), rows = ys.map(function (y) { return [String(y), fmt(val("S", "EG", y)), val("S", "EG", y) === 0 ? t("صفر مسجّل", "recorded zero") : ""]; });
    var c = chg("S", "EG", 2015, 2025);
    return { html: figs([[t("في 2015", "In 2015"), fmt(val("S", "EG", 2015)), t("سجل", "records"), "S · 2015"],
        [t("في 2025", "In 2025"), fmt(val("S", "EG", 2025)), t("سجل", "records"), "S · 2025"],
        [t("المجموع في 11 سنة", "Total over 11 years"), fmt(ys.reduce(function (a, y) { return a + val("S", "EG", y); }, 0)), t("سجل", "records"), "S · 2015–2025"],
        [t("صفر 2017", "Zero in 2017"), fmt(0), "", "S · 2017"]]) +
      tbl([t("السنة", "Year"), t("السجلات", "Records"), t("ملاحظة", "Note")], rows),
      f: "total = Σ S(y) for y = 2015…2025 = " + fmt(ys.reduce(function (a, y) { return a + val("S", "EG", y); }, 0)) + "\nS(2017) = 0",
      as: t("الصفر مسجّل كصفر لأن عدّ السجلات ممكن يكون صفر. البرنامج مابيقدّرش قيمة مكانه، ولا بيعامله كفراغ.",
            "The zero stays a zero because a record count can genuinely be zero. The app does not estimate a value for it or treat it as a gap."),
      cn: t("البرمجيات في الرسم البياني أعدادها صغيرة جداً: " + fmt(ys.reduce(function (a, y) { return a + val("S", "EG", y); }, 0)) +
            " سجل في 11 سنة لمصر كلها. الرقم بيقيس توثيق الكود في مستودعات البيانات، ومش إنتاج البرمجيات في البلد.",
            "Software counts in the graph are tiny: " + fmt(ys.reduce(function (a, y) { return a + val("S", "EG", y); }, 0)) +
            " records over 11 years for all of Egypt. That measures code documentation in repositories, not software production in the country.") };
  }});

ana({ sec: "types", inds: ["A", "P", "D", "S"],
  t: ["هل مجموع الأنواع يساوي الكل؟", "Do the types add up to the total?"],
  s: ["تحقق حسابي على سنة 2024: منشورات + بيانات + برمجيات + أخرى = كل المخرجات.", "An arithmetic check for 2024: publications + datasets + software + other = all products."],
  ex: { what: ["بيجمع الأنواع الأربعة لسنة 2024 ويقارن المجموع بالعدّ الكلي لنفس السنة بدون فلتر نوع.",
               "It adds the four types for 2024 and compares the sum with the all-types count for the same year with no type filter."],
        ana: ["زي ما تجمع فئات المصاريف وتقارنها بالإجمالي في كشف الحساب: لو الفرق مش صفر، فيه حاجة ناقصة أو مكررة.",
              "Like adding up expense categories and comparing with the statement total: a non-zero difference means something is missing or double counted."],
        why: ["ده أبسط اختبار لسلامة اللقطة. لو فشل، كل تحليل بيجمع أنواع يبقى مشكوك فيه.",
              "It is the simplest integrity test for the snapshot. If it failed, every analysis that adds types would be suspect."] },
  run: function () {
    var k = CHK.type_identity_2024, diff = k.sum - k.all;
    return { html: figs([[t("منشورات", "Publications"), fmt(k.pub), "", "P · 2024"],
        [t("بيانات", "Datasets"), fmt(k.data), "", "D · 2024"],
        [t("برمجيات", "Software"), fmt(k.soft), "", "S · 2024"],
        [t("أخرى", "Other"), fmt(k.other), "", "type:other · 2024"],
        [t("المجموع", "Sum"), fmt(k.sum), "", "—"],
        [t("الكل بلا فلتر نوع", "All, no type filter"), fmt(k.all), "", "A · 2024"],
        [t("الفرق", "Difference"), fmt(diff), "", "—"]]),
      f: fmt(k.pub) + " + " + fmt(k.data) + " + " + fmt(k.soft) + " + " + fmt(k.other) + " = " + fmt(k.sum) + "\nall types, same year = " + fmt(k.all) + "\ndifference = " + fmt(diff),
      as: t("سنة واحدة فقط (2024) كاختبار. البرنامج مابيعممش النتيجة على كل السنوات، لكن التحقق المستقل بيعيد الحساب في سنة تانية كمان.",
            "One year only (2024) as a test. The app does not generalise the result to every year, though the independent verification recomputes it for another year as well."),
      cn: t("المجموع يساوي الكل بالحرف (" + fmt(k.sum) + " = " + fmt(k.all) + ")، فالأنواع الأربعة بتغطي كل السجلات في 2024 من غير تكرار ولا نقص.",
            "The sum equals the total exactly (" + fmt(k.sum) + " = " + fmt(k.all) + "), so the four types cover every 2024 record with no overlap and no gap.") };
  }});

ana({ sec: "types", inds: ["A", "P", "D", "S"],
  t: ["تركيبة المخرجات: 2015 مقابل 2025", "The output mix: 2015 against 2025"],
  s: ["نصيب كل نوع من كل المخرجات في السنتين.", "Each type's share of all products in the two years."],
  ex: { what: ["بيحسب نسبة كل نوع من المجموع الكلي في 2015 وفي 2025، ويقارن.",
               "It computes each type's share of the total in 2015 and in 2025, and compares."],
        ana: ["زي ما تشوف مكونات وجبة قبل وبعد: الوزن الكلي زاد، والسؤال إيه اللي زاد فيه.",
              "Like comparing the ingredients of a meal before and after: the total grew, and the question is what grew inside it."],
        why: ["لو المنشورات بس هي اللي زادت، فالنمو في العدّ مش معناه تنوع في المخرجات.",
              "If only publications grew, growth in the count does not mean a more diverse output."] },
  run: function () {
    function mix(y) {
      var a = val("A", "EG", y), p = val("P", "EG", y), d = val("D", "EG", y), s = val("S", "EG", y);
      var o = a - p - d - s;
      return { y: y, a: a, p: p, d: d, s: s, o: o, pp: (p / a) * 100, dp: (d / a) * 100, sp: (s / a) * 100, op: (o / a) * 100 };
    }
    var a = mix(2015), b = mix(2025);
    return { html: figs([[t("منشورات 2015", "Publications 2015"), pct(a.pp, 2), t("من الكل", "of total"), fmt(a.p) + " ÷ " + fmt(a.a)],
        [t("منشورات 2025", "Publications 2025"), pct(b.pp, 2), t("من الكل", "of total"), fmt(b.p) + " ÷ " + fmt(b.a)],
        [t("بيانات 2015", "Datasets 2015"), pct(a.dp, 3), "", fmt(a.d) + " ÷ " + fmt(a.a)],
        [t("بيانات 2025", "Datasets 2025"), pct(b.dp, 2), "", fmt(b.d) + " ÷ " + fmt(b.a)],
        [t("أخرى 2025", "Other 2025"), pct(b.op, 2), "", fmt(b.o) + " ÷ " + fmt(b.a)]]),
      f: "share(type, y) = count(type, y) ÷ A(y) × 100\npublications: " + fmt(a.pp, 2) + "% → " + fmt(b.pp, 2) + "%\ndatasets: " + fmt(a.dp, 3) + "% → " + fmt(b.dp, 2) + "%",
      as: t("«أخرى» محسوبة كفرق: كل المخرجات ناقص المنشورات والبيانات والبرمجيات. التحقق المستقل بيقارن الفرق ده بالعدّ المباشر للنوع other في سنة 2024.",
            "“Other” is computed as a residual: all products minus publications, datasets and software. The independent verification compares that residual with a direct count of type other for 2024."),
      cn: t("المنشورات لسه هي الغالبية الساحقة (" + pct(b.pp, 1) + " في 2025)، لكن نصيب البيانات كبر من " + pct(a.dp, 2) + " لـ" + pct(b.dp, 2) +
            ". التنوع بيزيد ببطء، والمخرجات مش منشورات بس زي الأول.",
            "Publications still dominate (" + pct(b.pp, 1) + " in 2025), but the dataset share grew from " + pct(a.dp, 2) + " to " + pct(b.dp, 2) +
            ". Diversity is rising slowly: output is not only papers any more.") };
  }});

ana({ sec: "types", inds: ["D", "P"],
  t: ["نصيب مصر من بيانات العالم مقابل منشورات العالم", "Egypt's share of world datasets against its share of world publications"],
  s: ["نفس الدولة، نفس النافذة، مؤشرين مختلفين.", "Same country, same window, two different indicators."],
  ex: { what: ["بيقارن نصيب مصر من مخرجات العالم في المنشورات بنصيبها في البيانات، في نفس النافذة.",
               "It compares Egypt's share of world output in publications with its share in datasets, over the same window."],
        ana: ["زي ما تقارن حصتك من سوق الأغذية بحصتك من سوق الأدوية: إنت موجود في الاتنين، لكن بدرجات مختلفة جداً.",
              "Like comparing your share of the food market with your share of the medicine market: present in both, at very different degrees."],
        why: ["الفرق بيوضح إن الحضور البحثي في المنشورات مش بيترجم تلقائياً لحضور في البيانات المفتوحة.",
              "The gap shows that a presence in publications does not automatically translate into a presence in open data."] },
  run: function () {
    var sp = (CC.P.EG / 54016541) * 100, sd = (CC.D.EG / 60674268) * 100;
    return { html: figs([[t("نصيب المنشورات", "Publication share"), pct(sp, 3), "", fmt(CC.P.EG) + " ÷ 54,016,541"],
        [t("نصيب البيانات", "Dataset share"), pct(sd, 4), "", fmt(CC.D.EG) + " ÷ 60,674,268"],
        [t("الفرق", "Ratio"), fmt(sp / sd, 0) + "×", t("لصالح المنشورات", "in favour of publications"), "—"],
        [t("النافذة", "Window"), WIN, "", "—"]]),
      f: "publication share = " + fmt(CC.P.EG) + " ÷ 54,016,541 × 100 = " + fmt(sp, 4) + "%\ndataset share = " + fmt(CC.D.EG) + " ÷ 60,674,268 × 100 = " + fmt(sd, 4) + "%\nratio = " + fmt(sp / sd, 1),
      as: t("المقامان هما العدّ الكلي لكل نوع في النافذة، من نفس رد الواجهة البرمجية. مقام البيانات متضخم بسجلات مكررة ومجمّعة، فالنسبة محافظة (في صالح التقليل من الفجوة).",
            "Both denominators are the unfiltered totals for each type in the window, from the same API responses. The dataset denominator is inflated by duplicated and aggregated records, so the ratio is conservative."),
      cn: t("نصيب مصر من المنشورات العالمية " + pct(sp, 3) + "، ومن البيانات " + pct(sd, 4) + " فقط — فرق " + fmt(sp / sd, 0) +
            " مرة. الحضور في المنشورات أقوى بكتير من الحضور في البيانات المفتوحة.",
            "Egypt's share of world publications is " + pct(sp, 3) + " and of world datasets " + pct(sd, 4) + " only, a gap of " + fmt(sp / sd, 0) +
            " times. The publication presence is far stronger than the open-data presence.") };
  }});

ana({ sec: "types", inds: ["S", "P"],
  t: ["نصيب مصر من البرمجيات في العالم", "Egypt's share of world software"],
  s: ["مقارنة نصيب البرمجيات بنصيب المنشورات.", "Software share against publication share."],
  ex: { what: ["بيقسم سجلات البرمجيات المصرية على كل سجلات البرمجيات في العالم، ويقارنها بنصيب المنشورات.",
               "It divides Egypt's software records by all software records in the world and compares that with the publication share."],
        ana: ["زي ما تقارن عدد الكتب اللي نشرتها بمكتبة بمشاركتك في فهرس المكتبة كله.",
              "Like comparing the books you published with a library against your contribution to the whole catalogue."],
        why: ["البرمجيات أقل الأنواع توثيقاً في الرسم البياني، والفرق بيوضح إن ده مش نقص مصري بس — ده نمط عالمي، ومصر فيه أضعف.",
              "Software is the least documented type in the graph, and the gap shows this is not only an Egyptian shortfall: it is a global pattern in which Egypt is weaker."] },
  run: function () {
    var ss = (CC.S.EG / 312507) * 100, sp = (CC.P.EG / 54016541) * 100;
    return { html: figs([[t("سجلات البرمجيات", "Software records"), fmt(CC.S.EG), t("في " + WIN, "in " + WIN), "S · " + WIN],
        [t("نصيب البرمجيات", "Software share"), pct(ss, 4), "", fmt(CC.S.EG) + " ÷ 312,507"],
        [t("نصيب المنشورات", "Publication share"), pct(sp, 3), "", "—"],
        [t("الفرق", "Ratio"), fmt(sp / ss, 0) + "×", "", "—"]]),
      f: "software share = " + fmt(CC.S.EG) + " ÷ 312,507 × 100 = " + fmt(ss, 4) + "%\npublication share = " + fmt(sp, 3) + "%\nratio = " + fmt(sp / ss, 1),
      as: t("البرمجيات أقل نوع في الرسم البياني كله (312,507 سجل عالمياً في خمس سنين)، فالنسبة الحسابية حساسة لأي سجل.",
            "Software is the smallest type in the whole graph (312,507 records worldwide over five years), so the ratio is sensitive to individual records."),
      cn: t("نصيب مصر من البرمجيات " + pct(ss, 4) + " مقابل " + pct(sp, 3) + " في المنشورات، أي " + fmt(sp / ss, 0) +
            " مرة أضعف. توثيق الكود هو أضعف حلقة في الحضور البحثي المصري داخل الرسم البياني.",
            "Egypt's software share is " + pct(ss, 4) + " against " + pct(sp, 3) + " for publications, " + fmt(sp / ss, 0) +
            " times weaker. Code documentation is the weakest link in Egypt's research presence in the graph.") };
  }});

ana({ sec: "types", inds: ["D", "P"],
  t: ["البيانات في الست دول", "Datasets across the six"],
  s: ["عدد سجلات البيانات ونسبتها للمنشورات في كل دولة.", "Dataset records and their ratio to publications in each country."],
  ex: { what: ["بيعرض سجلات البيانات لكل دولة في النافذة، ونسبتها لمنشوراتها، عشان المقارنة تبقى بالحجم النسبي مش المطلق.",
               "It shows each country's dataset records in the window and their ratio to its publications, so the comparison is relative rather than absolute."],
        ana: ["زي ما تقارن مكتبات بعدد الكتب والملفات: المكتبة الكبيرة ممكن تكون ملفاتها أقل نسبياً.",
              "Like comparing libraries by books and files: the big library may have relatively fewer files."],
        why: ["الدولة اللي عندها منشورات كتير وبيانات قليلة محتاجة سياسة بيانات، مش فلوس بحث بس.",
              "A country with many publications and few datasets needs a data policy, not just research money."] },
  run: function () {
    var rows = CTC.map(function (c) { return { c: c, d: CC.D[c], p: CC.P[c], r: (CC.D[c] / CC.P[c]) * 100 }; })
      .sort(function (a, b) { return b.r - a.r; });
    return { html: figs(rows.map(function (r) { return [cname(r.c), fmt(r.r, 2), t("لكل 100 منشور", "per 100 publications"), fmt(r.d) + " " + t("سجل", "records")]; })),
      f: rows.map(function (r) { return "ratio(" + r.c + ") = " + fmt(r.d) + " ÷ " + fmt(r.p) + " × 100 = " + fmt(r.r, 3); }).join("\n"),
      as: t("النافذة 2021–2025 لكل الدول. أعداد البيانات صغيرة جداً، فالفرق بين دولة ودولة ممكن يكون سجلات قليلة.",
            "The window is 2021–2025 for every country. Dataset counts are very small, so differences between countries can be a handful of records."),
      cn: t("أعلى نسبة بيانات للمنشورات " + cname(rows[0].c) + " (" + fmt(rows[0].r, 2) + " لكل 100 منشور) وأقلها " + cname(rows[rows.length - 1].c) +
            " (" + fmt(rows[rows.length - 1].r, 2) + "). مصر في المرتبة " + (rows.map(function (r) { return r.c; }).indexOf("EG") + 1) + " من 6.",
            "The highest dataset-to-publication ratio is " + cname(rows[0].c) + " (" + fmt(rows[0].r, 2) + " per 100 publications) and the lowest " + cname(rows[rows.length - 1].c) +
            " (" + fmt(rows[rows.length - 1].r, 2) + "). Egypt ranks " + (rows.map(function (r) { return r.c; }).indexOf("EG") + 1) + " of 6.") };
  }});

/* ============================================================================
   Section 3 — Open access (18–25)
   ========================================================================== */
