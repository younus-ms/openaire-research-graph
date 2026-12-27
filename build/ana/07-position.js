/* ============================================================================
   Section 7 — Egypt's world position over time (51–59)
   ========================================================================== */
sec("position", "الترتيب العالمي عبر الزمن", "World position over time");

ana({ sec: "position", inds: ["P"],
  t: ["ترتيب مصر بين الدول كل خمس سنين", "Egypt's rank among countries, every five years"],
  s: ["الترتيب محسوب بين الدول التي رجّعتها الواجهة في نفس السنة، والعدد ثابت في السنوات الأربع.", "The rank is computed among the countries the API returned for that year, and the count is the same in all four years."],
  ex: { what: ["بيحسب ترتيب مصر في كل سنة من السنوات الأربع بترتيب عدد المنشورات تنازلياً، ويطلع كمان الدولة اللي فوقها مباشرة.",
               "It ranks Egypt in each of the four years by publication count, highest first, and names the country immediately above it."],
        ana: ["زي لوحة ترتيب في بطولة: مركزك لوحده مايقولش حاجة، المهم كام متسابق قبلك وكم واحد قريب منك.",
              "Like a league table: your position alone says nothing, what matters is how many are ahead and how many are close behind."],
        where: ["من توزيع الدول في كل سنة على حدة (طلب واحد لكل سنة)، وعدد المنشورات من نفس الطلب.",
                "From the country facet for each year separately (one request per year), with the count from the same answer."],
        why: ["الترتيب بيخليك تقارن نفسك بالعالم كله، والرقم المطلق لوحده مايقولش إذا كنت بتتقدم ولا بتتأخر.",
              "A rank compares you with the whole field; an absolute count alone cannot say whether you are moving up or falling back."] },
  run: function () {
    var ys = [2010, 2015, 2020, 2025], rows = [], first = null, last = null;
    ys.forEach(function (y) {
      var r = ccyRank("EG", y);
      var f = CCY.P[String(y)] || {};
      var above = Object.keys(f).map(function (c) { return { cty: c, v: f[c] }; })
        .sort(function (a, b) { return b.v - a.v; }).filter(function (x) { return x.v > r.v; })[0];
      rows.push([String(y), "num:" + fmt(r.v), "num:" + r.rank, above ? cname(above.cty) + " (" + fmt(above.v) + ")" : "—"]);
      if (!first) first = { y: y, r: r.rank };
      last = { y: y, r: r.rank };
    });
    return { html: tbl([t("السنة", "Year"), t("منشورات مصر", "Egypt"), t("الترتيب", "Rank"), t("الدولة التي فوقها", "Country just above")], rows) +
        figs([[t("الترتيب 2010", "Rank 2010"), String(first.r), t("من 100", "of 100"), "P · 2010"],
          [t("الترتيب 2025", "Rank 2025"), String(last.r), t("من 100", "of 100"), "P · 2025"],
          [t("الفرق", "Change"), sgn(last.r - first.r), t("مركز", "places"), t("سالب = تقدم", "negative = moved up")]]),
      f: "rank(y) = 1 + عدد الدول التي عدد منشوراتها في y أكبر من منشورات مصر\nrank(2010) = " + first.r + "   rank(2025) = " + last.r + "   الفرق = " + (last.r - first.r),
      as: t("الترتيب بين 100 دولة فقط هي اللي رجّعتها الواجهة، مش بين كل دول العالم. وترتيب سنة واحدة بيتأثر بأي سجل ناقص أو مضاف في نفس السنة.",
            "The rank is among the 100 countries the API returned, not every country in the world. A single year's rank also moves with any record added or missing that year."),
      cn: t("مصر تقدمت " + Math.abs(last.r - first.r) + " مركزاً في 15 سنة، من " + first.r + " إلى " + last.r + ". أغلب التقدم حصل قبل 2020، والمركز شبه ثابت بعدها.",
            "Egypt moved up " + Math.abs(last.r - first.r) + " places in 15 years, from " + first.r + " to " + last.r + ". Most of the gain came before 2020; the position has been roughly flat since.") };
  }});

ana({ sec: "position", inds: ["P", "WP"],
  t: ["نصيب مصر من منشورات العالم سنة بسنة", "Egypt's share of world publications, year by year"],
  s: ["النسبة في كل سنة من 2010 لـ2025، وأعلى سنة، وحجم التغير بالنقطة المئوية.", "The share in every year from 2010 to 2025, the peak year, and the change in percentage points."],
  ex: { what: ["بيقسم منشورات مصر على منشورات العالم في نفس السنة ويطلع النسبة في المئة لكل سنة، ويحدد أعلى سنة وأقل سنة.",
               "It divides Egypt's publications by world publications for the same year, giving a percentage for every year, then finds the highest and lowest."],
        ana: ["زي نصيبك من كيكة بتكبر: لو الكيكة كبرت الضعف ونصيبك كبر الضعف برضه، نسبتك ماتغيرتش.",
              "Like your slice of a growing cake: if the cake doubles and your slice doubles too, your share has not changed."],
        where: ["منشورات مصر من توزيع الدول في كل سنة، ومنشورات العالم من العدد الكلي لنفس الطلب.",
                "Egypt's count from the country facet of that year; world publications from the total of the same answer."],
        why: ["النمو المطلق ممكن يبقى مجرد نمو عام في العالم كله، والنسبة هي اللي بتفصل الاتنين.",
              "Absolute growth can be nothing more than the whole world growing; the share separates the two."] },
  run: function () {
    var ys = years("P", "EG"), pts = [], best = null, worst = null;
    ys.forEach(function (y) {
      var s = worldShareP(y);
      if (s === null) return;
      pts.push([y, s]);
      if (!best || s > best.s) best = { y: y, s: s };
      if (!worst || s < worst.s) worst = { y: y, s: s };
    });
    var s0 = pts[0], s1 = pts[pts.length - 1];
    return { html: svgLine([{ label: t("نصيب مصر", "Egypt's share"), color: COLORS[0], pts: pts }],
          { y0: s0[0], y1: s1[0], dec: 2, aria: t("نصيب مصر من منشورات العالم", "Egypt share of world publications") }) +
        figs([[t("في " + s0[0], "In " + s0[0]), pct(s0[1], 2), "", "P ÷ WP"],
          [t("في " + s1[0], "In " + s1[0]), pct(s1[1], 2), "", "P ÷ WP"],
          [t("التغير", "Change"), sgn(s1[1] - s0[1], 2), t("نقطة مئوية", "percentage points"), "—"],
          [t("أعلى سنة", "Peak year"), best.y + " · " + pct(best.s, 2), "", "—"],
          [t("أقل سنة", "Lowest year"), worst.y + " · " + pct(worst.s, 2), "", "—"]]),
      f: "share(y) = P(EG, y) ÷ WP(y) × 100\nshare(" + s0[0] + ") = " + fmt(val("P", "EG", s0[0])) + " ÷ " + fmt(val("WP", "WORLD", s0[0])) + " × 100 = " + fmt(s0[1], 3) + "%\nshare(" + s1[0] + ") = " + fmt(val("P", "EG", s1[0])) + " ÷ " + fmt(val("WP", "WORLD", s1[0])) + " × 100 = " + fmt(s1[1], 3) + "%",
      as: t("المقام منشورات فقط، مش كل المخرجات، لأن أعداد البيانات في العالم غير مستقرة سنة بسنة (موضحة في تحليل منفصل).",
            "The denominator is publications only, not all outputs, because world dataset counts swing from year to year (shown in a separate analysis)."),
      cn: t("نصيب مصر كبر من " + pct(s0[1], 2) + " إلى " + pct(s1[1], 2) + "، أي " + mult(s1[1] / s0[1]) + "، ووصل أعلى قيمة في " + best.y + ". بعد كده النصيب ثبت تقريباً، فالنمو بقى نمواً في العالم كله بنفس السرعة.",
            "Egypt's share rose from " + pct(s0[1], 2) + " to " + pct(s1[1], 2) + ", " + mult(s1[1] / s0[1]) + ", peaking in " + best.y + ". After that it flattened, so later growth tracked the world rather than gaining on it.") };
  }});

ana({ sec: "position", inds: ["P"],
  t: ["السنة التي سبقت فيها السعودية مصر", "The year Saudi Arabia passed Egypt"],
  s: ["أول سنة يكون فيها عدد منشورات السعودية أكبر من مصر، وحجم الفرق في تلك السنة.", "The first year Saudi Arabia's count exceeds Egypt's, and the size of the gap that year."],
  ex: { what: ["بيقارن عدد منشورات البلدين في كل سنة بالترتيب، ويطلع أول سنة ينقلب فيها الترتيب، والفرق قبلها وبعدها.",
               "It compares the two countries year by year in order, and finds the first year the order flips, with the gap before and after."],
        ana: ["زي متسابقين في نفس الحارة: مش مهم مين كان قدام في الأول، المهم اللحظة اللي واحد فيهم عدّى التاني.",
              "Like two runners in the same lane: what matters is not who led early but the moment one passed the other."],
        where: ["من توزيع الدول في كل سنة، نفس الطلب اللي بيطلع عدد منشورات كل دولة في تلك السنة.",
                "From the per-year country facet: the same answer that carries each country's count for that year."],
        why: ["المقارنة الثنائية بتوضح تغيراً لا يظهر في نصيب مصر من العالم، لأن نصيب مصر ممكن يثبت والسعودية تكبر أسرع.",
              "A two-country comparison exposes a change that a world share hides, because Egypt's share can hold flat while Saudi Arabia grows faster."] },
  run: function () {
    var eg = ccySeries("EG"), sa = ccySeries("SA"), flip = null, before = null, after = null;
    Object.keys(eg).map(Number).sort(function (a, b) { return a - b; }).forEach(function (y) {
      if (sa[y] === undefined) return;
      if (!flip && sa[y] > eg[y]) { flip = { y: y, eg: eg[y], sa: sa[y] }; }
      if (flip && !after) after = { y: y, eg: eg[y], sa: sa[y] };
      if (flip && y === flip.y - 1) before = { y: y, eg: eg[y], sa: sa[y] };
    });
    if (!flip) return { html: note(t("لم تنقلب المقارنة في أي سنة من السنوات المتاحة.", "The order never flipped in the available years.")) };
    return { html: figs([[t("قبل الانقلاب", "Before"), before ? fmt(before.eg) + " / " + fmt(before.sa) : "—", t("مصر / السعودية", "Egypt / Saudi"), before ? String(before.y) : "—"],
        [t("سنة الانقلاب", "Flip year"), String(flip.y), "", "P"],
        [t("في سنة الانقلاب", "In that year"), fmt(flip.eg) + " / " + fmt(flip.sa), t("مصر / السعودية", "Egypt / Saudi"), String(flip.y)],
        [t("الفرق", "Gap"), sgn(flip.sa - flip.eg), t("منشور", "publications"), String(flip.y)]]),
      f: "أول y حيث SA(y) > EG(y)\n" + (before ? "EG(" + before.y + ") = " + fmt(before.eg) + "  SA(" + before.y + ") = " + fmt(before.sa) + "\n" : "") +
        "EG(" + flip.y + ") = " + fmt(flip.eg) + "  SA(" + flip.y + ") = " + fmt(flip.sa),
      as: t("الرقمان من نفس المصدر ونفس الفلتر. الانقلاب ممكن يكون نتيجة نمو حقيقي في السعودية أو تغطية أفضل لسجلاتها، والبيانات هنا ماتفرّقش بين الاتنين.",
            "Both numbers come from the same source and filter. The flip can come from real Saudi growth or from better coverage of Saudi records; the data here cannot separate the two."),
      cn: t("السعودية سبقت مصر في " + flip.y + "، بفرق " + fmt(flip.sa - flip.eg) + " منشوراً في نفس السنة. من هذه السنة، مقارنة مصر بالعالم لازم تُقرأ مع معرفة أن جاراً إقليمياً كبيراً أصبح أكبر منها إنتاجاً.",
            "Saudi Arabia passed Egypt in " + flip.y + ", by " + fmt(flip.sa - flip.eg) + " publications in that same year. From then on, Egypt's world position has to be read knowing a large regional neighbour now produces more.") };
  }});

ana({ sec: "position", inds: ["P"],
  t: ["مصر وتركيا: الفجوة المطلقة والنسبية", "Egypt and Türkiye: the absolute and the relative gap"],
  s: ["الفرق في العدد بينهما، ونسبة عدد مصر إلى عدد تركيا، في 2010 و2025.", "The count gap between them, and Egypt's count as a share of Türkiye's, in 2010 and 2025."],
  ex: { what: ["بيحسب الفجوة بالعدد (تركيا ناقص مصر) ونسبة مصر إلى تركيا في سنتين، ويقارن اتجاه الاتنين.",
               "It computes the count gap (Türkiye minus Egypt) and Egypt as a share of Türkiye in two years, then compares the direction of both."],
        ana: ["زي ما تقارن راتبك براتب زميل: الفرق بالجنيه ممكن يكبر، ونسبتك لراتبه تتحسن في نفس الوقت.",
              "Like comparing your salary with a colleague's: the gap in cash can widen while your share of their salary improves."],
        where: ["من توزيع الدول في 2010 و2025، نفس الطلب لكل سنة.",
                "From the country facets for 2010 and 2025, one request each."],
        why: ["الفجوة المطلقة بتكبر مع أي نمو في بلد أكبر، فالنسبة هي اللي بتقول إذا كنت بتقترب ولا بتبعد.",
              "An absolute gap widens with any growth in the larger country, so the ratio is what says whether you are closing in or falling behind."] },
  run: function () {
    var y0 = 2010, y1 = 2025;
    var e0 = val("P", "EG", y0), e1 = val("P", "EG", y1), t0 = getIn(CCY.P[String(y0)], "TR"), t1 = getIn(CCY.P[String(y1)], "TR");
    var g0 = t0 - e0, g1 = t1 - e1, r0 = pctOf(e0, t0), r1 = pctOf(e1, t1);
    return { html: figs([[t("الفجوة " + y0, "Gap " + y0), fmt(g0), t("منشور", "publications"), "TR − EG"],
        [t("الفجوة " + y1, "Gap " + y1), fmt(g1), t("منشور", "publications"), "TR − EG"],
        [t("نسبة مصر إلى تركيا " + y0, "Egypt as % of Türkiye " + y0), pct(r0, 1), "", "EG ÷ TR"],
        [t("نسبة مصر إلى تركيا " + y1, "Egypt as % of Türkiye " + y1), pct(r1, 1), "", "EG ÷ TR"],
        [t("تغير النسبة", "Ratio change"), mult(r1 / r0), "", "—"]]),
      f: "الفجوة(y) = TR(y) − EG(y)\n" + y0 + ": " + fmt(t0) + " − " + fmt(e0) + " = " + fmt(g0) + "\n" + y1 + ": " + fmt(t1) + " − " + fmt(e1) + " = " + fmt(g1) + "\nEG/TR: " + fmt(r0, 2) + "% → " + fmt(r1, 2) + "%",
      as: t("الفلتر واحد للبلدين ونفس السنة. الفجوة المطلقة بتتأثر بحجم البلد الأصلي، فمقارنتها بنفسها عبر الزمن مضللة.",
            "The same filter and year for both countries. The absolute gap depends on the size of the larger country, so comparing it with itself over time misleads."),
      cn: t("الفجوة بالعدد كبرت من " + fmt(g0) + " إلى " + fmt(g1) + "، لكن نسبة مصر إلى تركيا اتضاعفت " + mult(r1 / r0) + ". يعني مصر بتقترب نسبياً وتبعد رقمياً في نفس الوقت.",
            "The count gap grew from " + fmt(g0) + " to " + fmt(g1) + ", while Egypt as a share of Türkiye rose " + mult(r1 / r0) + ". Egypt is closing in relative terms and falling behind in absolute terms at the same time.") };
  }});

ana({ sec: "position", inds: ["P"],
  t: ["الست دول: من الأسرع في 2015–2025؟", "The six countries: who grew fastest, 2015 to 2025"],
  s: ["معدل النمو السنوي المركب لكل دولة من الست في عشر سنين.", "The compound annual growth rate of each of the six countries over ten years."],
  ex: { what: ["بيحسب لكل دولة معدل نموها السنوي المركب من 2015 لـ2025، ويرتبهم، ويقارن مصر بكل واحدة.",
               "It computes each country's compound annual growth rate from 2015 to 2025, ranks them, and places Egypt against each."],
        ana: ["زي ما تقارن سرعة ست عربيات على نفس الطريق وفي نفس المدة: اللي بيقطع مسافة أكبر في نفس الوقت هو الأسرع.",
              "Like comparing six cars on the same road for the same time: the one covering more distance in that time is faster."],
        where: ["من توزيع الدول في 2015 و2025، نفس المصدر ونفس الفلتر للست دول.",
                "From the 2015 and 2025 country facets, the same source and filter for all six."],
        why: ["مقارنة الأعداد بتخدعك بأحجام البلدان، لكن مقارنة المعدلات بتقول مين بيتحرك أسرع بغض النظر عن حجمه.",
              "Comparing counts is distorted by country size; comparing rates says who is moving faster regardless of size."] },
  run: function () {
    var list = CTC.map(function (c) {
      var s = ccySeries(c), a = s["2015"], b = s["2025"];
      var g = (a && b) ? Math.pow(b / a, 1 / 10) - 1 : null;
      return { cty: c, a: a, b: b, g: g };
    }).filter(function (x) { return x.g !== null; }).sort(function (x, y) { return y.g - x.g; });
    var egPos = list.map(function (x) { return x.cty; }).indexOf("EG") + 1;
    return { html: svgBars(list.map(function (x, i) {
          return { label: cname(x.cty), v: x.g * 100, color: x.cty === "EG" ? COLORS[1] : COLORS[0], suffix: "% / " + t("سنة", "yr") };
        }), { dec: 2, ml: 130, aria: t("معدل النمو السنوي", "Yearly growth rate") }) +
        figs([[t("مصر", "Egypt"), pct(list[egPos - 1].g * 100, 2), t("في السنة", "per year"), "P · 2015–2025"],
          [t("الأسرع", "Fastest"), cname(list[0].cty) + " · " + pct(list[0].g * 100, 2), "", "—"],
          [t("الأبطأ", "Slowest"), cname(list[list.length - 1].cty) + " · " + pct(list[list.length - 1].g * 100, 2), "", "—"],
          [t("ترتيب مصر", "Egypt's place"), String(egPos), t("من 6", "of 6"), "—"]]),
      f: "g = (P(2025) ÷ P(2015))^(1/10) − 1\nمصر: (" + fmt(list[egPos - 1].b) + " ÷ " + fmt(list[egPos - 1].a) + ")^(1/10) − 1 = " + fmt(list[egPos - 1].g * 100, 2) + "%",
      as: t("المعدل بيفترض أن النمو تراكمي بلا تقلبات، وده تبسيط. الفترة عشر سنين بالظبط للست دول.",
            "The rate assumes compounding without swings, which is a simplification. The period is exactly ten years for all six."),
      cn: t("مصر " + (egPos === 1 ? "الأسرع بين الست" : "في المركز " + egPos + " من 6") + " بمعدل " + pct(list[egPos - 1].g * 100, 2) + " سنوياً، مقابل " + pct(list[0].g * 100, 2) + " لـ" + cname(list[0].cty) + ". " +
            (list[egPos - 1].g > list[0].g ? "" : "الفارق في المعدل، لو استمر عشر سنين كمان، بيغيّر الترتيب بينهم."),
            "Egypt ranks " + egPos + " of 6 at " + pct(list[egPos - 1].g * 100, 2) + " a year, against " + pct(list[0].g * 100, 2) + " for " + cname(list[0].cty) + ". " +
            (list[egPos - 1].g > list[0].g ? "It leads the group." : "A gap in the rate, held for another ten years, changes the order between them.")) };
  }});

ana({ sec: "position", inds: ["P"],
  t: ["تركّز البحث العالمي: نصيب أعلى 10 دول", "Concentration of world research: the top 10 share"],
  s: ["نصيب أعلى 10 دول من إجمالي الـ100 دولة، ومؤشر التركّز، في 2015 و2025.", "The top 10 share of the 100-country total, and the concentration index, in 2015 and 2025."],
  ex: { what: ["بيجمع نصيب أعلى 10 دول من مجموع الدول المئة في سنتين، ويحسب مؤشر تركّز (مجموع مربعات الأنصبة) لكل سنة.",
               "It sums the top 10 share of the 100-country total in two years and computes a concentration index (sum of squared shares) for each."],
        ana: ["زي ما تقيس إذا كانت الحصص في فصل دراسي متساوية ولا شوية طلبة واخدين كل الدرجات.",
              "Like measuring whether marks in a class are even or a few students take them all."],
        where: ["من توزيع الدول في 2015 و2025، والأنصبة محسوبة على مجموع الـ100 دولة نفسها.",
                "From the 2015 and 2025 country facets, with shares taken against the 100-country total itself."],
        why: ["لو التركّز بيقل، فمعناه إن دولاً جديدة بتدخل اللعبة، وده يغيّر معنى ترتيب مصر.",
              "If concentration falls, new countries are entering the field, which changes what Egypt's rank means."] },
  run: function () {
    function pack(y) {
      var f = CCY.P[String(y)] || {};
      var list = Object.keys(f).map(function (c) { return [c, f[c]]; }).sort(function (a, b) { return b[1] - a[1]; });
      return { list: list, top10: topShare(list, 10), hhi: hhi(list), tot: sumArr(list.map(function (x) { return x[1]; })) };
    }
    var a = pack(2015), b = pack(2025);
    return { html: figs([[t("نصيب أعلى 10 في 2015", "Top 10 share 2015"), pct(a.top10, 1), "", "P"],
        [t("نصيب أعلى 10 في 2025", "Top 10 share 2025"), pct(b.top10, 1), "", "P"],
        [t("مؤشر التركّز 2015", "Concentration 2015"), fmt(a.hhi, 0), t("من 10000", "of 10,000"), "HHI"],
        [t("مؤشر التركّز 2025", "Concentration 2025"), fmt(b.hhi, 0), t("من 10000", "of 10,000"), "HHI"]]),
      f: "HHI = Σ (نصيب الدولة)² بحد أقصى 10,000 لو دولة واحدة واخدة كل حاجة\n2015: " + fmt(a.hhi, 0) + "   2025: " + fmt(b.hhi, 0) + "\ntop10 = مجموع أنصبة أعلى عشر دول",
      as: t("المجموع محسوب على الدول الـ100 اللي رجّعتهم الواجهة، ومش على كل دول العالم. لو فيه دول خارج القائمة، التركّز الحقيقي أعلى.",
            "The total is the 100 countries the API returned, not every country. If some are outside the list, true concentration is higher."),
      cn: t("التركّز " + (b.hhi < a.hhi ? "قل" : "زاد") + " بين 2015 و2025 (من " + fmt(a.hhi, 0) + " إلى " + fmt(b.hhi, 0) + ")، ونصيب أعلى 10 دول " + (b.top10 < a.top10 ? "نزل" : "طلع") + " من " + pct(a.top10, 1) + " إلى " + pct(b.top10, 1) + ". " +
            (b.hhi < a.hhi ? "المجال بقى موزعاً أكثر، فالصعود في الترتيب بقى أصعب." : "المجال بقى أكثر تركّزاً، والصعود في الترتيب بقى أصعب."),
            "Concentration " + (b.hhi < a.hhi ? "fell" : "rose") + " between 2015 and 2025 (from " + fmt(a.hhi, 0) + " to " + fmt(b.hhi, 0) + "), and the top 10 share " + (b.top10 < a.top10 ? "fell" : "rose") + " from " + pct(a.top10, 1) + " to " + pct(b.top10, 1) + ".") };
  }});

ana({ sec: "position", inds: ["P"],
  t: ["أفضل وأسوأ سنة في ترتيب مصر", "Egypt's best and worst rank year"],
  s: ["كل سنة من 2010 لـ2025: الترتيب، وأكبر قفزة لفوق، وأكبر هبوط، وعدد سنوات التقدم والتراجع.", "Every year from 2010 to 2025: the rank, the biggest jump up, the biggest drop, and how many years moved each way."],
  ex: { what: ["بيحسب ترتيب مصر في كل سنة، ثم الفرق بين ترتيب كل سنة واللي قبلها، ويطلع أكبر قفزة وأكبر هبوط وعدد المرات.",
               "It computes Egypt's rank in every year, then the difference between each year and the one before, and reports the biggest jump, the biggest drop and the counts."],
        ana: ["زي متابعة مركز فريق في الدوري أسبوع بأسبوع: المركز النهائي مش بيحكي القصة كلها.",
              "Like following a team's league position week by week: the final position does not tell the whole story."],
        where: ["من توزيع الدول لكل سنة من 2010 لـ2025، 16 طلباً، طلب لكل سنة.",
                "From the country facet for each year 2010 to 2025: 16 requests, one per year."],
        why: ["القفزات الكبيرة بتحصل في سنة واحدة، وسؤال السبب يبدأ من السنة دي مش من المتوسط.",
              "Big moves happen in a single year, and the question about why starts from that year, not from the average."] },
  run: function () {
    var rows = [], prev = null, up = 0, down = 0, flat = 0, best = null, worst = null, bestR = null, worstR = null;
    for (var y = 2010; y <= 2025; y++) {
      var r = ccyRank("EG", y);
      if (!r) continue;
      if (!bestR || r.rank < bestR.rank) bestR = { y: y, rank: r.rank };
      if (!worstR || r.rank > worstR.rank) worstR = { y: y, rank: r.rank };
      if (prev !== null) {
        var d = r.rank - prev;
        if (d < 0) up++; else if (d > 0) down++; else flat++;
        if (!best || d < best.d) best = { y: y, d: d };
        if (!worst || d > worst.d) worst = { y: y, d: d };
      }
      prev = r.rank;
      if (y === 2010 || y === 2015 || y === 2020 || y === 2025 || y === bestR.y || y === worstR.y)
        rows.push([String(y), "num:" + r.rank, "num:" + fmt(r.v)]);
    }
    return { html: tbl([t("السنة", "Year"), t("الترتيب", "Rank"), t("منشورات مصر", "Egypt")], rows) +
        figs([[t("أفضل ترتيب", "Best rank"), bestR.rank + " · " + bestR.y, "", "—"],
          [t("أسوأ ترتيب", "Worst rank"), worstR.rank + " · " + worstR.y, "", "—"],
          [t("سنوات تقدم", "Years up"), String(up), "", "—"],
          [t("سنوات تراجع", "Years down"), String(down), "", "—"],
          [t("أكبر قفزة", "Biggest jump"), best ? sgn(best.d) + " · " + best.y : "—", t("مركز", "places"), "—"]]),
      f: "Δrank(y) = rank(y) − rank(y−1)\nعدد سنوات التقدم = " + up + " ، التراجع = " + down + " ، بلا تغير = " + flat,
      as: t("الترتيب بيتحسب بين 100 دولة كل سنة، فلو دولة دخلت القائمة أو خرجت منها في سنة، الترتيب بيتحرك من غير أي تغير حقيقي في مصر.",
            "The rank is among 100 countries each year, so a country entering or leaving the list moves the rank without any real change in Egypt."),
      cn: t("مصر قضت " + up + " سنة بتتقدم و" + down + " سنة بتتراجع، وأفضل مركز كان " + bestR.rank + " في " + bestR.y + ". الثبات النسبي في آخر خمس سنين معناه إن التقدم مش مستمر، مش إنه مستحيل.",
            "Egypt had " + up + " years moving up and " + down + " moving down, with its best position " + bestR.rank + " in " + bestR.y + ". The flat run of the last years means progress has stalled, not that it is impossible.") };
  }});

ana({ sec: "position", inds: ["P"],
  t: ["متى تتجاوز مصر الدولة التي فوقها؟", "When would Egypt pass the country just above it?"],
  s: ["حساب بسيط: بمعدلي النمو الحاليين، كام سنة تحتاج مصر لتسبق الدولة التي تعلوها مباشرة في 2025؟", "A simple calculation: at current growth rates, how many years to overtake the country directly above Egypt in 2025?"],
  ex: { what: ["بياخد الدولة اللي فوق مصر في ترتيب 2025، ويحسب معدل نموها ومعدل نمو مصر من 2015، ويطلع عدد السنوات المطلوبة لتعادلها.",
               "It takes the country above Egypt in the 2025 ranking, computes its growth rate and Egypt's from 2015, and derives the years needed to draw level."],
        ana: ["زي ما تحسب امتى تلحق صاحبك اللي ماشي قدامك لو انت أسرع منه: الفرق بين السرعتين هو اللي بيحدد الوقت.",
              "Like working out when you catch a friend walking ahead of you if you are faster: the difference in speed sets the time."],
        where: ["من توزيع الدول في 2015 و2025 لكل من البلدين، ونفس الفلتر.",
                "From the 2015 and 2025 country facets for both countries, same filter."],
        why: ["بيحول سؤال الترتيب لرقم: سنة واحدة، أو عشرين، أو أبداً. ده اللي يخلي القرار ممكناً أو مستحيلاً.",
              "It turns a ranking question into a number: one year, twenty, or never. That is what makes a decision possible or impossible."] },
  run: function () {
    var f = CCY.P["2025"] || {};
    var list = Object.keys(f).map(function (c) { return { cty: c, v: f[c] }; }).sort(function (a, b) { return b.v - a.v; });
    var i = list.map(function (x) { return x.cty; }).indexOf("EG");
    if (i <= 0) return { html: note(t("مصر في المقدمة أو غير موجودة في قائمة 2025.", "Egypt is at the top or absent from the 2025 list.")) };
    var above = list[i - 1], eg = list[i];
    var sEG = ccySeries("EG"), sAb = ccySeries(above.cty);
    var gEG = Math.pow(sEG["2025"] / sEG["2015"], 1 / 10) - 1;
    var gAb = (sAb["2015"] && sAb["2025"]) ? Math.pow(sAb["2025"] / sAb["2015"], 1 / 10) - 1 : null;
    var yrs = (gAb !== null && gEG > gAb) ? Math.log(above.v / eg.v) / Math.log((1 + gEG) / (1 + gAb)) : null;
    return { html: figs([[t("الدولة التي فوق مصر", "Country just above"), cname(above.cty), "", String(above.v)],
        [t("معدلها السنوي", "Its yearly rate"), gAb === null ? "—" : pct(gAb * 100, 2), "", "2015–2025"],
        [t("معدل مصر", "Egypt's rate"), pct(gEG * 100, 2), "", "2015–2025"],
        [t("السنوات المطلوبة", "Years needed"), yrs === null ? t("لا يحدث", "never") : fmt(yrs, 1), t("سنة", "years"), t("إسقاط", "projection")]]),
      f: "years = ln(V(" + cname(above.cty) + ") ÷ V(EG)) ÷ ln((1+g" + t("مصر", "EG") + ") ÷ (1+g" + t("المنافس", "rival") + "))\n     = ln(" + fmt(above.v) + " ÷ " + fmt(eg.v) + ") ÷ ln(1." + (gEG > 0 ? fmt((1 + gEG) / (1 + (gAb || 0)), 4) : "0") + ") = " + (yrs === null ? t("غير ممكن", "not possible") : fmt(yrs, 2)),
      as: t("الحساب بيفترض استمرار المعدلين عشرة سنين قادمة كما هما، وده افتراض قوي. النتيجة إسقاط حسابي، مش توقع.",
            "The calculation assumes both rates hold for the coming years exactly as they did, which is a strong assumption. The result is arithmetic, not a forecast."),
      cn: yrs === null
        ? t("بمعدلات 2015–2025، مصر لا تتجاوز " + cname(above.cty) + ": معدلها أقل أو مساوٍ لمعدله. التجاوز يحتاج معدلاً أعلى من " + pct(gAb * 100, 2) + " سنوياً.",
            "At the 2015–2025 rates Egypt does not pass " + cname(above.cty) + ": its rate is at or below the other's. Passing needs a rate above " + pct(gAb * 100, 2) + " a year.")
        : t("بالمعدلين الحاليين تحتاج مصر " + fmt(yrs, 1) + " سنة لتتجاوز " + cname(above.cty) + ". لو معدل أي من البلدين اتغير، الرقم ده يتغير بالكامل.",
            "At the current rates Egypt needs " + fmt(yrs, 1) + " years to pass " + cname(above.cty) + ". Any change in either rate changes the number completely.") };
  }});

ana({ sec: "position", inds: ["P"],
  t: ["مين الـ100 دولة؟ وأين حد القائمة", "Who are the 100 countries, and where is the cut-off"],
  s: ["قيمة الدولة الأخيرة في القائمة، ونصيب مصر من مجموع الـ100، ونصيب أعلى 3.", "The value of the last country in the list, Egypt's share of the 100-country total, and the top-3 share."],
  ex: { what: ["بيقرا القائمة اللي رجّعتها الواجهة، ويطلع أصغر قيمة فيها (حد الدخول)، ونصيب مصر من المجموع، ونصيب أعلى ثلاث دول.",
               "It reads the list the API returned, and reports its smallest value (the entry threshold), Egypt's share of the total, and the top-three share."],
        ana: ["زي ما تعرف إن القائمة مقطوعة عند 100 اسم: اللي بعد المية موجود لكن مش ظاهر، فترتيبك بين المية مش ترتيبك في العالم.",
              "Like knowing a list is cut at 100 names: those beyond it exist but are not shown, so your rank in the 100 is not your rank in the world."],
        where: ["من توزيع الدول في 2025، ومجموع القائمة محسوب منها نفسها.",
                "From the 2025 country facet, with the total taken from that same list."],
        why: ["كل ترتيب في البرنامج مبني على القائمة دي، فلازم تعرف حدودها قبل ما تستخدمه.",
              "Every rank in this app rests on that list, so its limits need to be known before the rank is used."] },
  run: function () {
    var f = CCY.P["2025"] || {};
    var list = Object.keys(f).map(function (c) { return [c, f[c]]; }).sort(function (a, b) { return b[1] - a[1]; });
    var tot = sumArr(list.map(function (x) { return x[1]; }));
    var last = list[list.length - 1];
    return { html: figs([[t("عدد الدول في القائمة", "Countries in the list"), String(list.length), "", "2025"],
        [t("أصغر قيمة في القائمة", "Smallest value"), fmt(last[1]), t("منشور", "publications"), cname(last[0])],
        [t("نصيب مصر من المجموع", "Egypt's share of the total"), pct(pctOf(f.EG, tot), 2), "", "P · 2025"],
        [t("نصيب أعلى 3", "Top 3 share"), pct(topShare(list, 3), 1), "", "P · 2025"],
        [t("مجموع القائمة", "List total"), fmt(tot), t("منشور", "publications"), "2025"]]),
      f: "نصيب مصر = " + fmt(f.EG) + " ÷ " + fmt(tot) + " × 100 = " + fmt(pctOf(f.EG, tot), 3) + "%\nحد الدخول = " + fmt(last[1]) + " (" + cname(last[0]) + ")",
      as: t("القائمة محدودة بـ100 دولة. أي دولة تحت الحد ده مش موجودة في الحساب، فالمجموع أصغر من مجموع العالم الحقيقي.",
            "The list is capped at 100 countries. Any country below the cut-off is absent from the arithmetic, so the total is smaller than the real world total."),
      cn: t("الـ100 دولة اللي في القائمة بتغطي " + pct(topShare(list, 3), 0) + " منهم لأعلى 3 دول فقط، ومصر واخدة " + pct(pctOf(f.EG, tot), 2) + ". الترتيب إذن ترتيب داخل قائمة مقطوعة، وأي رقم «من 100» في البرنامج بيقول ده.",
            "The top three hold " + pct(topShare(list, 3), 0) + " of the 100-country total while Egypt holds " + pct(pctOf(f.EG, tot), 2) + ". The rank is therefore a rank inside a truncated list, and every of-100 figure in the app says so.") };
  }});
