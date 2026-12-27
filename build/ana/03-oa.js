sec("oa", "الوصول المفتوح", "Open access");

ana({ sec: "oa", inds: ["O"],
  t: ["المنشورات المفتوحة: من 12,783 لـ37,580", "Open publications: from 12,783 to 37,580"],
  s: ["عدد المنشورات المفتوحة لمصر 2015–2025.", "Egypt's open-access publications 2015–2025."],
  ex: { what: ["بيعدّ منشورات مصر اللي حالتها «وصول مفتوح» كل سنة.", "It counts Egypt's publications whose access right is open access each year."],
        ana: ["زي عدّ الكتب اللي بابها مفتوح للكل في مكتبة عامة.", "Like counting the books in a public library whose door is open to all."],
        why: ["الوصول المفتوح بيوسّع اللي بيستفيد من البحث، ومعدل نموه بيقول إذا كانت السياسة بتشتغل.", "Open access widens who benefits from research, and its growth says whether policy is working."] },
  run: function () {
    var c = chg("O", "EG", 2015, 2025), L = latest("O", "EG");
    return { html: figs([[t("في 2015", "In 2015"), fmt(c.a), t("منشور", "publications"), "O · 2015"],
        [t("في 2021", "In 2021"), fmt(val("O", "EG", 2021)), t("منشور", "publications"), "O · 2021"],
        [t("في 2025", "In 2025"), fmt(c.b), t("منشور", "publications"), "O · 2025"],
        [t("مرات النمو", "Growth"), mult(c.b / c.a), "", "O(2025) ÷ O(2015)"]]),
      f: "multiple = " + fmt(c.b) + " ÷ " + fmt(c.a) + " = " + fmt(c.b / c.a, 1) + "\nCAGR = (" + fmt(c.b) + " ÷ " + fmt(c.a) + ")^(1/10) − 1 = " + fmt(c.cagr * 100, 1) + "%",
      as: t("العدّ بيعتمد على تصنيف حالة الوصول في كل سجل أصلي. سجل ممكن يكون مفتوح فعلاً ومصنّف «غير معروف»، والعكس.",
            "The count depends on the access status recorded in each source record. A record can be open in practice and classified unknown, or the reverse."),
      cn: t("المنشورات المفتوحة زادت " + fmt(c.b / c.a, 1) + " مرة بين 2015 و2025، لكن الزيادة وقفت بعد 2021: العدد في 2025 أقل من 2021.",
            "Open publications grew " + fmt(c.b / c.a, 1) + " times between 2015 and 2025, but the rise stopped after 2021: the 2025 count is below 2021.") };
  }});

ana({ sec: "oa", inds: ["O", "P"],
  t: ["نسبة الوصول المفتوح: قمة 2021 وهبوط بعدها", "The open-access share: a 2021 peak and a fall"],
  s: ["النسبة كل سنة، وأعلى سنة، وآخر سنة، والفرق.", "The share each year, the peak year, the latest year and the difference."],
  ex: { what: ["بيقسم المنشورات المفتوحة على كل المنشورات في نفس السنة، ويحدد أعلى نسبة وأقل نسبة.",
               "It divides open publications by all publications in the same year and finds the highest and lowest share."],
        ana: ["زي نسبة النجاح: العدد ممكن يزيد لأن عدد الطلبة زاد، والنسبة هي اللي بتقول التحسن الحقيقي.",
              "Like a pass rate: the count can rise because more students sat, and the rate is what shows real improvement."],
        why: ["النسبة هي اللي بتكشف إن النمو في العدد كان مصحوب بتراجع في الحصة، وده الفرق بين «أكتر» و«أفضل».",
              "The rate reveals that growth in count came with a falling share, which is the difference between more and better."] },
  run: function () {
    var ys = years("OS", "EG"), best = null, worst = null;
    ys.forEach(function (y) { var v = val("OS", "EG", y); if (!best || v > best.v) best = { y: y, v: v }; if (!worst || v < worst.v) worst = { y: y, v: v }; });
    var L = latest("OS", "EG"), v21 = val("OS", "EG", 2021);
    return { html: figs([[t("في 2015", "In 2015"), pct(val("OS", "EG", 2015)), "", "O÷P · 2015"],
        [t("في 2021", "In 2021"), pct(v21), "", "O÷P · 2021"],
        [t("في 2025", "In 2025"), pct(L.v), "", "O÷P · 2025"],
        [t("الفرق 2021→2025", "Change 2021→2025"), sgn(L.v - v21, 1), t("نقطة مئوية", "pp"), "—"],
        [t("أعلى سنة", "Peak year"), String(best.y), pct(best.v), "—"]]),
      f: "share(y) = O(y) ÷ P(y) × 100\n2021: " + fmt(val("O", "EG", 2021)) + " ÷ " + fmt(val("P", "EG", 2021)) + " = " + fmt(v21, 2) + "%\n2025: " + fmt(val("O", "EG", 2025)) + " ÷ " + fmt(val("P", "EG", 2025)) + " = " + fmt(L.v, 2) + "%",
      as: t("المنشورات في 2025 ممكن تكون غير مكتملة، لكن التراجع بدأ 2022 واستمر، فمش أثر سنة واحدة.",
            "2025 publications may be incomplete, but the fall began in 2022 and persisted, so it is not a single-year effect."),
      cn: t("نسبة الوصول المفتوح وصلت " + pct(v21) + " في 2021 ونزلت لـ" + pct(L.v) + " في 2025، بتراجع " + fmt(Math.abs(L.v - v21), 1) +
            " نقطة مئوية. النشر زاد، والانفتاح قلّ.",
            "The open-access share reached " + pct(v21) + " in 2021 and fell to " + pct(L.v) + " in 2025, a drop of " + fmt(Math.abs(L.v - v21), 1) +
            " percentage points. Publishing grew; openness did not.") };
  }});

ana({ sec: "oa", inds: ["O", "P"],
  t: ["كام منشور مش مفتوح؟", "How many publications are not open?"],
  s: ["المغلق والمقيّد كل سنة، محسوب كفرق.", "Closed and restricted each year, computed as a difference."],
  ex: { what: ["بيحسب كل المنشورات ناقص المفتوحة، ويطلع الناتج كعدد وكسبة لكل سنة.",
               "It computes all publications minus open ones and reports the result as a count and a share each year."],
        ana: ["زي ما تحسب عدد الأبواب المقفولة في مبنى بطرح المفتوح من الإجمالي.",
              "Like counting closed doors in a building by subtracting the open ones from the total."],
        why: ["الرقم ده هو اللي بيتكلفه اللي عايز يقرا البحث: إما يدفع أو يمشي.", "This is the number that costs a reader: pay or walk away."] },
  run: function () {
    var rows = [2015, 2020, 2021, 2025].map(function (y) {
      var p = val("P", "EG", y), o = val("O", "EG", y);
      return { y: y, p: p, o: o, c: p - o, r: ((p - o) / p) * 100 };
    });
    return { html: figs(rows.map(function (r) { return [String(r.y), fmt(r.c), t("منشور غير مفتوح", "not open"), pct(r.r)]; })),
      f: rows.map(function (r) { return "not_open(" + r.y + ") = " + fmt(r.p) + " − " + fmt(r.o) + " = " + fmt(r.c) + " (" + fmt(r.r, 1) + "%)"; }).join("\n"),
      as: t("الفرق بيفترض إن كل منشور إما مفتوح أو لأ، وإن حالة الوصول مسجّلة صح. السجلات «غير المعروفة» بتتحسب مع غير المفتوح، فالتقدير متحفظ.",
            "The difference assumes every publication is either open or not, and that access status is recorded correctly. Records marked unknown count as not open, so the estimate is conservative."),
      cn: t("عدد المنشورات غير المفتوحة كبر من " + fmt(rows[0].c) + " في 2015 لـ" + fmt(rows[3].c) + " في 2025، ونسبته " + pct(rows[3].r) +
            ". الزيادة في النشر بتحصل أكتر في الجزء المقفول.",
            "The number of non-open publications grew from " + fmt(rows[0].c) + " in 2015 to " + fmt(rows[3].c) + " in 2025, at " + pct(rows[3].r) +
            ". Growth in publishing is happening more in the closed part.") };
  }});

ana({ sec: "oa", inds: ["O", "P"],
  t: ["الوصول المفتوح في الست دول", "Open access across the six"],
  s: ["نسبة الوصول المفتوح لكل دولة في نافذة 2021–2025.", "Each country's open-access share in the 2021–2025 window."],
  ex: { what: ["بيقسم المنشورات المفتوحة على كل المنشورات لكل دولة في نفس النافذة، ويقارن.",
               "It divides open publications by all publications for each country in the same window and compares."],
        ana: ["زي ما تقارن نسبة الأبواب المفتوحة في ست مباني بغض النظر عن حجم المبنى.",
              "Like comparing the share of open doors in six buildings regardless of size."],
        why: ["النسبة بتفصل السياسة عن الحجم: دولة صغيرة ممكن تكون أكثر انفتاحاً من كبيرة.",
              "The share separates policy from size: a small country can be more open than a large one."] },
  run: function () {
    var rows = CTC.map(function (c) { return { c: c, o: CC.O[c], p: CC.P[c], r: (CC.O[c] / CC.P[c]) * 100 }; })
      .sort(function (a, b) { return b.r - a.r; });
    var eg = rows.filter(function (r) { return r.c === "EG"; })[0];
    return { html: figs(rows.map(function (r) { return [cname(r.c), pct(r.r), "", fmt(r.o) + " ÷ " + fmt(r.p)]; })),
      f: rows.map(function (r) { return "share(" + r.c + ") = " + fmt(r.o) + " ÷ " + fmt(r.p) + " × 100 = " + fmt(r.r, 2); }).join("\n"),
      as: t("نفس النافذة لكل الدول. الاختلاف في تعريف «مفتوح» بين المصادر ممكن يخلي المقارنة بين الدول غير دقيقة تماماً.",
            "Same window for every country. Differences in how sources record “open” can make the cross-country comparison imperfect."),
      cn: t("أعلى نسبة " + cname(rows[0].c) + " (" + pct(rows[0].r) + ") وأقلها " + cname(rows[rows.length - 1].c) + " (" + pct(rows[rows.length - 1].r) +
            "). مصر " + pct(eg.r) + "، في المرتبة " + (rows.indexOf(eg) + 1) + " من 6.",
            "The highest share is " + cname(rows[0].c) + " (" + pct(rows[0].r) + ") and the lowest " + cname(rows[rows.length - 1].c) + " (" + pct(rows[rows.length - 1].r) +
            "). Egypt is at " + pct(eg.r) + ", ranked " + (rows.indexOf(eg) + 1) + " of 6.") };
  }});

ana({ sec: "oa", inds: ["O"],
  t: ["ألوان الوصول المفتوح: ذهبي وأخضر وهجين", "Open-access colours: gold, hybrid and bronze"],
  s: ["توزيع المنشورات المفتوحة على الألوان، ونصيب غير المصنّف.", "The split of open publications by colour, and the unclassified share."],
  ex: { what: ["بيعرض عدد المنشورات المفتوحة في كل لون، ويحسب الجزء اللي من غير لون.",
               "It shows how many open publications carry each colour and computes the part with no colour."],
        ana: ["زي ما تصنّف أبواب مفتوحة: باب مفتوح من الأصل، وباب مفتوح بعد دفع، وباب مفتوح مؤقتاً.",
              "Like classifying open doors: open by design, opened after paying, opened temporarily."],
        why: ["اللون بيقول إزاي البحث بقى مفتوح، ومين دفع التكلفة. الجزء غير المصنّف بيحدد ثقة التحليل.", "The colour says how it became open and who paid. The unclassified part limits confidence."] },
  run: function () {
    var gold = OAC.gold || 0, hy = OAC.hybrid || 0, br = OAC.bronze || 0, sum = gold + hy + br, all = TOTALS.oa_all;
    return { html: figs([[t("ذهبي", "Gold"), fmt(gold), t("منشور", "publications"), pct((gold / all) * 100, 1) + t(" من المفتوح", " of open")],
        [t("هجين", "Hybrid"), fmt(hy), "", pct((hy / all) * 100, 1)],
        [t("برونزي", "Bronze"), fmt(br), "", pct((br / all) * 100, 1)],
        [t("بدون لون", "No colour"), fmt(all - sum), "", pct(((all - sum) / all) * 100, 1)],
        [t("كل المفتوح", "All open"), fmt(all), "", t("كل السنوات", "all years")]]),
      f: "classified = " + fmt(gold) + " + " + fmt(hy) + " + " + fmt(br) + " = " + fmt(sum) + "\nunclassified = " + fmt(all) + " − " + fmt(sum) + " = " + fmt(all - sum) + " (" + fmt(((all - sum) / all) * 100, 1) + "%)",
      as: t("الألوان محسوبة على كل سنوات اللقطة، مش على نافذة، لأن التجميع بيرجع كل السنوات. الجزء غير المصنّف حقيقي ومسجّل هنا بدل ما يتجاهل.",
            "Colours cover all years of the snapshot, not a window, because the aggregation returns every year. The unclassified part is real and is reported here rather than ignored."),
      cn: t("الذهبي هو الغالب بين المصنّف (" + pct((gold / sum) * 100, 1) + " من المصنّف)، لكن " + pct(((all - sum) / all) * 100, 1) +
            " من المنشورات المفتوحة بدون لون، فأي تحليل ألوان لازم يذكر ده.",
            "Gold dominates among classified records (" + pct((gold / sum) * 100, 1) + " of classified), but " + pct(((all - sum) / all) * 100, 1) +
            " of open publications carry no colour, so any colour analysis must say so.") };
  }});

ana({ sec: "oa", inds: ["O"],
  t: ["الذهبي كنسبة من المفتوح المصنّف", "Gold as a share of classified open"],
  s: ["نصيب الذهبي والهجين والبرونزي من الجزء المصنّف فقط.", "Gold, hybrid and bronze as shares of the classified part only."],
  ex: { what: ["بيعيد حساب النسب على أساس المصنّف فقط، عشان ماتختلطش مع الجزء غير المعروف.",
               "It recomputes the shares on the classified records only, so they are not mixed with the unknown part."],
        ana: ["زي ما تحسب نسبة الأصوات الصحيحة بس، وتستبعد الأوراق الملغاة، وتقول إنك عملت كده.",
              "Like computing a vote share from valid ballots only, excluding spoiled ones, and saying you did."],
        why: ["النسبة على المصنّف أدق، لكنها مش تمثل كل المفتوح، والفرق بينهم هو اللي لازم يتقال.", "The classified-only share is more precise but does not represent all open output, and the difference has to be stated."] },
  run: function () {
    var gold = OAC.gold || 0, hy = OAC.hybrid || 0, br = OAC.bronze || 0, sum = gold + hy + br;
    return { html: figs([[t("ذهبي", "Gold"), pct((gold / sum) * 100, 1), "", fmt(gold) + " ÷ " + fmt(sum)],
        [t("هجين", "Hybrid"), pct((hy / sum) * 100, 1), "", fmt(hy) + " ÷ " + fmt(sum)],
        [t("برونزي", "Bronze"), pct((br / sum) * 100, 1), "", fmt(br) + " ÷ " + fmt(sum)],
        [t("المصنّف", "Classified"), fmt(sum), t("من " + fmt(TOTALS.oa_all), "of " + fmt(TOTALS.oa_all)), "—"]]),
      f: "gold share = " + fmt(gold) + " ÷ " + fmt(sum) + " × 100 = " + fmt((gold / sum) * 100, 2) + "%",
      as: t("المقام هنا المصنّف فقط (" + fmt(sum) + ")، ومش كل المفتوح (" + fmt(TOTALS.oa_all) + "). الرقم مش قابل للمقارنة مع نسبة الوصول المفتوح الكلية.",
            "The denominator here is classified records only (" + fmt(sum) + "), not all open output (" + fmt(TOTALS.oa_all) + "). The number is not comparable with the overall open-access share."),
      cn: t("من المفتوح المصنّف، " + pct((gold / sum) * 100, 1) + " ذهبي و" + pct((hy / sum) * 100, 1) + " هجين و" + pct((br / sum) * 100, 1) +
            " برونزي. الذهبي معناه إن البحث مفتوح من لحظة النشر، وده أقوى شكل من أشكال الانفتاح.",
            "Of classified open output, " + pct((gold / sum) * 100, 1) + " is gold, " + pct((hy / sum) * 100, 1) + " hybrid and " + pct((br / sum) * 100, 1) +
            " bronze. Gold means open from the moment of publication, the strongest form of openness.") };
  }});

ana({ sec: "oa", inds: ["P"],
  t: ["نسبة المراجعة العلمية", "The peer-review share"],
  s: ["منشورات مصر المصنّفة «مراجعة» مقابل غير المراجعة.", "Egypt's publications marked peer reviewed against the rest."],
  ex: { what: ["بيقسم منشورات مصر على حسب تصنيف المراجعة العلمية في السجل.",
               "It splits Egypt's publications by the peer-review flag recorded in the record."],
        ana: ["زي ما تفرّق بين مقال في مجلة محكّمة ومنشور على مدونة: الاتنين مكتوبين، ومستوى التحقق مختلف.",
              "Like telling a refereed journal article from a blog post: both are written, the level of checking differs."],
        why: ["العدّ الكلي بيخلط الاتنين. نسبة المراجعة بتقول إيه جزء الإنتاج اللي عدّى على تحكيم.", "The total mixes the two. The share says how much of the output went through review."] },
  run: function () {
    var tr = PEER["true"] || 0, fa = PEER["false"] || 0, sum = tr + fa;
    return { html: figs([[t("مراجعة", "Peer reviewed"), fmt(tr), "", pct((tr / sum) * 100, 1)],
        [t("غير مراجعة", "Not peer reviewed"), fmt(fa), "", pct((fa / sum) * 100, 1)],
        [t("المجموع", "Total"), fmt(sum), t("كل السنوات", "all years"), "—"]]),
      f: "peer share = " + fmt(tr) + " ÷ " + fmt(sum) + " × 100 = " + fmt((tr / sum) * 100, 2) + "%",
      as: t("التصنيف جاي من السجل الأصلي، ومش متحقق منه هنا. أعداد كبيرة من السجلات مش مصنّفة أصلاً.",
            "The flag comes from the original record and is not verified here. Many records carry no classification at all."),
      cn: t(pct((tr / sum) * 100, 1) + " من منشورات مصر مصنّفة كمراجعة علمياً، و" + pct((fa / sum) * 100, 1) + " غير مراجعة. البرنامج بيستخدم الرقم كسياق، ومش كحكم على الجودة.",
            pct((tr / sum) * 100, 1) + " of Egypt's publications are flagged as peer reviewed and " + pct((fa / sum) * 100, 1) + " are not. The app uses this as context, not as a quality verdict.") };
  }});

ana({ sec: "oa", inds: ["P", "O"],
  t: ["مصر والسعودية: حجم مختلف ونسبة قريبة", "Egypt and Saudi Arabia: different size, similar share"],
  s: ["مقارنة الحجم ونسبة الوصول المفتوح في نفس النافذة.", "Volume and open-access share compared in the same window."],
  ex: { what: ["بيقارن عدد المنشورات ونسبة الوصول المفتوح في مصر والسعودية في نافذة واحدة.",
               "It compares publication volume and open-access share for Egypt and Saudi Arabia in one window."],
        ana: ["زي ما تقارن مكتبتين: واحدة أكبر بكتير، ونسبة الأبواب المفتوحة فيها قريبة من التانية.",
              "Like comparing two libraries: one is much bigger, and the share of open doors is close."],
        why: ["بيوضح إن السياسة مش مرتبطة بالحجم: دولة أصغر إنتاجاً ممكن تكون بنفس درجة الانفتاح.", "It shows policy is not tied to size: a smaller producer can be just as open."] },
  run: function () {
    var egP = CC.P.EG, saP = CC.P.SA, egO = (CC.O.EG / CC.P.EG) * 100, saO = (CC.O.SA / CC.P.SA) * 100;
    return { html: figs([[t("منشورات مصر", "Egypt publications"), fmt(egP), "", WIN],
        [t("منشورات السعودية", "Saudi publications"), fmt(saP), "", WIN],
        [t("الفرق في الحجم", "Size gap"), pct(((saP - egP) / egP) * 100, 1), t("أكبر", "larger"), "SA ÷ EG"],
        [t("مفتوح مصر", "Egypt open share"), pct(egO), "", "—"],
        [t("مفتوح السعودية", "Saudi open share"), pct(saO), "", "—"]]),
      f: "size gap = (" + fmt(saP) + " − " + fmt(egP) + ") ÷ " + fmt(egP) + " = " + fmt(((saP - egP) / egP) * 100, 1) + "%\nEG open = " + fmt(egO, 2) + "%\nSA open = " + fmt(saO, 2) + "%",
      as: t("نفس النافذة ونفس الفلتر. المقارنة وصفية، ومابتقولش إن أي دولة أحسن في جودة البحث.",
            "Same window and filter. The comparison is descriptive and says nothing about research quality in either country."),
      cn: t("السعودية بتنشر " + pct(((saP - egP) / egP) * 100, 1) + " أكتر من مصر، ونسبة الانفتاح عندها " + pct(saO) + " مقابل " + pct(egO) +
            " لمصر. الحجم مختلف، والانفتاح قريب.",
            "Saudi Arabia publishes " + pct(((saP - egP) / egP) * 100, 1) + " more than Egypt, with an open share of " + pct(saO) + " against " + pct(egO) +
            " for Egypt. Different size, similar openness.") };
  }});

/* ============================================================================
   Section 4 — Subjects, SDGs and language (26–33)
   ========================================================================== */
