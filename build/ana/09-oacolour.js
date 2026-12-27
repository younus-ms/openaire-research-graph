/* ============================================================================
   Section 9 — open access: colour, status, and what changed (68–75)
   ========================================================================== */
sec("oacolour", "الوصول المفتوح: اللون والتحول", "Open access: colour and shift");

ana({ sec: "oacolour", inds: ["O"],
  t: ["حالة الوصول في 2025: خمس حالات", "Access status in 2025: five states"],
  s: ["نصيب كل حالة من منشورات 2025، بعددها.", "Each state's share of 2025 publications, with its count."],
  ex: { what: ["بيقسّم منشورات 2025 على حالات الوصول الخمس اللي بترجعها الواجهة، ويطلع نصيب كل حالة.",
               "It splits 2025 publications into the five access states the API returns and gives each one's share."],
        ana: ["زي ما تقسم مكتبة لنُسخ متاحة للجميع، ونُسخ مقفولة، ونُسخ مش معروف وضعها.",
              "Like splitting a library into copies open to all, copies locked, and copies whose status nobody recorded."],
        where: ["من توزيع حالة الوصول لمنشورات 2025 لمصر، طلب واحد.",
                "From the access-right facet for Egypt's 2025 publications, one request."],
        why: ["النسبة العامة للوصول المفتوح بتخفي إن فيه حالة سادسة: غير محدد. ودي مش مفتوح ولا مغلق.",
              "The headline open-access share hides a sixth state: unspecified. It is neither open nor closed."] },
  run: function () {
    var o = OAY["2025"], tot = sumArr(Object.keys(o).map(function (k) { return o[k]; }));
    var rows = Object.keys(o).map(function (k) { return [k, "num:" + fmt(o[k]), "num:" + pct(pctOf(o[k], tot), 2)]; });
    return { html: tbl([t("الحالة", "State"), t("العدد", "Count"), t("النصيب", "Share")], rows) +
        figs([[t("مفتوح", "Open"), pct(pctOf(o["Open Access"], tot), 2), "", "2025"],
          [t("مغلق", "Closed"), pct(pctOf(o["Closed Access"], tot), 2), "", "2025"],
          [t("غير محدد", "Unspecified"), pct(pctOf(o["unspecified"], tot), 2), "", "2025"],
          [t("المجموع", "Total"), fmt(tot), t("منشور", "publications"), "2025"]]),
      f: "نصيب الحالة = عددها ÷ مجموع منشورات 2025 × 100\nمفتوح: " + fmt(o["Open Access"]) + " ÷ " + fmt(tot) + " = " + fmt(pctOf(o["Open Access"], tot), 2) + "%",
      as: t("الحالات زي ما أوبن إير مسجّلها في السجل. «غير محدد» معناه إن المصدر الأصلي ماذكرش حالة الوصول.",
            "States are as recorded by OpenAIRE. Unspecified means the original source did not state an access status."),
      cn: t("في 2025، " + pct(pctOf(o["Open Access"], tot), 1) + " مفتوح و" + pct(pctOf(o["Closed Access"], tot), 1) + " مغلق و" + pct(pctOf(o["unspecified"], tot), 1) + " غير محدد. أي رقم واحد للوصول المفتوح لازم يتقال معاه حجم الحالة غير المحددة، وإلا بيبان أكبر مما هو.",
            "In 2025, " + pct(pctOf(o["Open Access"], tot), 1) + " is open, " + pct(pctOf(o["Closed Access"], tot), 1) + " closed and " + pct(pctOf(o["unspecified"], tot), 1) + " unspecified. A single open-access figure has to be read with the unspecified block beside it, or it looks larger than it is.") };
  }});

ana({ sec: "oacolour", inds: ["O"],
  t: ["الحالة غير المحددة عبر السنوات", "The unspecified block over the years"],
  s: ["نصيب السجلات التي لم تُسجّل حالة وصولها، من 2015 لـ2025.", "The share of records with no recorded access status, 2015 to 2025."],
  ex: { what: ["بيحسب في كل سنة نسبة السجلات غير المحددة من كل منشورات السنة، ويقارن أول سنة بآخر سنة.",
               "For every year it computes the unspecified share of that year's publications and compares the first year with the last."],
        ana: ["زي خانة فاضية في استمارة: مش «لا» ومش «نعم»، ومش مفروض تتحسب في أي من الاتنين.",
              "Like a blank box on a form: not yes and not no, and not to be counted as either."],
        where: ["من توزيع حالة الوصول لكل سنة من 2015 لـ2025.",
                "From the access-right facet for each year, 2015 to 2025."],
        why: ["لو النسبة دي بتكبر، فالتحسن أو التدهور في الوصول المفتوح ممكن يكون مجرد تغير في التسجيل.",
              "If this share grows, an apparent rise or fall in open access may be nothing but a change in recording."] },
  run: function () {
    var ys = [], rows = [];
    for (var y = 2015; y <= 2025; y++) {
      var o = OAY[String(y)], tot = sumArr(Object.keys(o).map(function (k) { return o[k]; }));
      var s = pctOf(o["unspecified"] || 0, tot);
      ys.push([y, s]);
      rows.push([String(y), "num:" + fmt(o["unspecified"] || 0), "num:" + fmt(tot), "num:" + pct(s, 2)]);
    }
    var a = ys[0], b = ys[ys.length - 1];
    return { html: svgLine([{ label: t("غير محدد", "Unspecified"), color: COLORS[4], pts: ys }],
          { y0: 2015, y1: 2025, dec: 1, zero: true, aria: t("نسبة غير المحدد", "Unspecified share") }) +
        figs([[t("في " + a[0], "In " + a[0]), pct(a[1], 2), "", "unspecified ÷ all"],
          [t("في " + b[0], "In " + b[0]), pct(b[1], 2), "", "unspecified ÷ all"],
          [t("التغير", "Change"), sgn(b[1] - a[1], 2), t("نقطة مئوية", "percentage points"), "—"]]),
      f: "نسبة غير المحدد = unspecified ÷ مجموع منشورات السنة × 100\n" + b[0] + ": " + fmt(OAY[String(b[0])]["unspecified"]) + " ÷ " + fmt(val("P", "EG", b[0])) + " = " + fmt(b[1], 2) + "%",
      as: t("المجموع هنا مجموع حالات الوصول، ومطابق لعدد منشورات السنة كما ترجعه الواجهة.",
            "The denominator is the sum of the access states, which matches the year's publication count as the API returns it."),
      cn: t("الحالة غير المحددة بتتراوح حول " + pct((a[1] + b[1]) / 2, 1) + "، و" + (b[1] > a[1] ? "زادت" : "نزلت") + " من " + pct(a[1], 2) + " إلى " + pct(b[1], 2) + ". نسبة كبيرة من السجلات لا يمكن تصنيفها مفتوحة أو مغلقة أصلاً.",
            "The unspecified block sits near " + pct((a[1] + b[1]) / 2, 1) + " and " + (b[1] > a[1] ? "rose" : "fell") + " from " + pct(a[1], 2) + " to " + pct(b[1], 2) + ". A large block of records simply cannot be classified open or closed.") };
  }});

ana({ sec: "oacolour", inds: ["O"],
  t: ["ذهبي وهجين وبرونزي: 2015 مقابل 2025", "Gold, hybrid and bronze: 2015 against 2025"],
  s: ["نصيب كل لون داخل المنشورات المفتوحة في السنتين.", "Each colour's share inside open publications in both years."],
  ex: { what: ["بيقسّم ألوان الوصول المفتوح على مجموعها في كل سنة، ويقارن الأنصبة بين 2015 و2025.",
               "It divides each open-access colour by the coloured total in each year and compares the shares."],
        ana: ["زي ما تقسم المفتوح من مكتبتك لنُسخ أصلية مجانية، ونُسخ مدفوعة بقى صاحبها مجاني، ونُسخ مسموح تقراها بس.",
              "Like splitting your open shelf into free originals, paid articles the author opened later, and copies readable only on the publisher's site."],
        where: ["من توزيع لون الوصول المفتوح لكل سنة من 2015 لـ2025.",
                "From the open-access colour facet for each year, 2015 to 2025."],
        why: ["نوع الوصول المفتوح بيفرق في التكلفة والاستدامة: الذهبي بيدفع، والبرونزي بيعتمد على قرار الناشر.",
              "The kind of open access matters for cost and durability: gold is paid for, bronze depends on the publisher's choice."] },
  run: function () {
    function sh(y) { var o = OACY[String(y)], t2 = sumArr([o.gold, o.hybrid, o.bronze]); return { gold: pctOf(o.gold, t2), hybrid: pctOf(o.hybrid, t2), bronze: pctOf(o.bronze, t2), tot: t2, o: o }; }
    var a = sh(2015), b = sh(2025);
    return { html: tbl([t("اللون", "Colour"), "2015", "2025", t("التغير", "Change")], [
          [t("ذهبي", "Gold"), "num:" + pct(a.gold, 1), "num:" + pct(b.gold, 1), "num:" + sgn(b.gold - a.gold, 1)],
          [t("هجين", "Hybrid"), "num:" + pct(a.hybrid, 1), "num:" + pct(b.hybrid, 1), "num:" + sgn(b.hybrid - a.hybrid, 1)],
          [t("برونزي", "Bronze"), "num:" + pct(a.bronze, 1), "num:" + pct(b.bronze, 1), "num:" + sgn(b.bronze - a.bronze, 1)]
        ]),
      f: "نصيب اللون = اللون ÷ (gold + hybrid + bronze) × 100\n2025 ذهبي: " + fmt(b.o.gold) + " ÷ " + fmt(b.tot) + " = " + fmt(b.gold, 2) + "%",
      as: t("الأنصبة محسوبة على السجلات الملوّنة فقط، مش على كل المفتوح، لأن جزءاً من المفتوح بدون لون.",
            "Shares are computed on coloured records only, not all open records, because part of the open set carries no colour."),
      cn: t("الذهبي " + (b.gold > a.gold ? "كبر" : "نزل") + " من " + pct(a.gold, 1) + " إلى " + pct(b.gold, 1) + "، والهجين " + (b.hybrid > a.hybrid ? "كبر" : "نزل") + " من " + pct(a.hybrid, 1) + " إلى " + pct(b.hybrid, 1) + "، والبرونزي " + (b.bronze < a.bronze ? "انهار" : "كبر") + " من " + pct(a.bronze, 1) + " إلى " + pct(b.bronze, 1) + ". الخليط اتغير جوهرياً، والسبب مش في البيانات وحدها.",
            "Gold " + (b.gold > a.gold ? "rose" : "fell") + " from " + pct(a.gold, 1) + " to " + pct(b.gold, 1) + ", hybrid " + (b.hybrid > a.hybrid ? "rose" : "fell") + " from " + pct(a.hybrid, 1) + " to " + pct(b.hybrid, 1) + ", and bronze " + (b.bronze < a.bronze ? "collapsed" : "rose") + " from " + pct(a.bronze, 1) + " to " + pct(b.bronze, 1) + ". The mix changed fundamentally, and the data alone does not explain why.") };
  }});

ana({ sec: "oacolour", inds: ["O"],
  t: ["انهيار البرونزي في 2022", "The bronze collapse in 2022"],
  s: ["سلسلة البرونزي سنة بسنة، وأكبر هبوط، والسنة اللي حصل فيها.", "The bronze series year by year, the biggest fall, and the year it happened."],
  ex: { what: ["بيعرض عدد السجلات البرونزية في كل سنة، ويطلع أكبر تغير بين سنة واللي قبلها.",
               "It shows the bronze count each year and finds the largest change from one year to the next."],
        ana: ["زي ما تشوف بند في كشف الحساب نزل من ألف لعشرة في شهر واحد: ده مش توفير، ده تغير في طريقة التسجيل.",
              "Like a line in a statement dropping from a thousand to ten in one month: not savings, a change in how it is recorded."],
        where: ["من توزيع اللون لكل سنة من 2015 لـ2025.",
                "From the colour facet for each year, 2015 to 2025."],
        why: ["القفزة دي بتغيّر كل تحليل بيستخدم ألوان الوصول المفتوح، ولازم تتعامل كتغير في التصنيف مش كتغير في الواقع.",
              "This break changes every analysis that uses open-access colours, and has to be treated as a classification change, not a real-world one."] },
  run: function () {
    var ys = [], big = null;
    for (var y = 2015; y <= 2025; y++) {
      ys.push([y, OACY[String(y)].bronze]);
      if (y > 2015) {
        var d = OACY[String(y)].bronze - OACY[String(y - 1)].bronze;
        if (!big || d < big.d) big = { y: y, d: d, from: OACY[String(y - 1)].bronze, to: OACY[String(y)].bronze };
      }
    }
    return { html: svgLine([{ label: t("برونزي", "Bronze"), color: COLORS[2], pts: ys }],
          { y0: 2015, y1: 2025, dec: 0, zero: true, aria: t("السجلات البرونزية", "Bronze records") }) +
        figs([[t("في 2015", "In 2015"), fmt(OACY["2015"].bronze), t("سجل", "records"), "bronze"],
          [t("في 2025", "In 2025"), fmt(OACY["2025"].bronze), t("سجل", "records"), "bronze"],
          [t("أكبر هبوط", "Largest fall"), sgn(big.d), t("سجل", "records"), String(big.y)],
          [t("النسبة", "Ratio"), fmt(big.from) + " → " + fmt(big.to), "", String(big.y - 1) + "→" + big.y]]),
      f: "Δbronze(" + big.y + ") = " + fmt(big.to) + " − " + fmt(big.from) + " = " + fmt(big.d),
      as: t("الانخفاض الحاد في سنة واحدة، مع بقاء الأعداد الصغيرة بعده، شكل تغير في طريقة تصنيف اللون أو في المصادر اللي بتوفر السجلات، ومش شكل تراجع حقيقي في الوصول المفتوح.",
            "A collapse in a single year, followed by near-zero counts, is the shape of a change in how colours are assigned or in which sources supply records, not of a real fall in open access."),
      cn: t("البرونزي نزل من " + fmt(big.from) + " في " + (big.y - 1) + " لـ" + fmt(big.to) + " في " + big.y + "، وبعدها فضل قرب الصفر. أي تحليل بيستخدم اللون لازم يستثني البرونزي أو يذكره كسلسلة مقطوعة.",
            "Bronze fell from " + fmt(big.from) + " in " + (big.y - 1) + " to " + fmt(big.to) + " in " + big.y + " and stayed near zero. Any colour analysis has to set bronze aside or flag it as a broken series.") };
  }});

ana({ sec: "oacolour", inds: ["O"],
  t: ["كم سجل مفتوح بلا لون؟", "How many open records carry no colour?"],
  s: ["نسبة السجلات الملوّنة من المنشورات المفتوحة، 2015 و2025.", "The coloured share of open publications, 2015 and 2025."],
  ex: { what: ["بيقسم مجموع الألوان على عدد المنشورات المفتوحة في السنة، ويطلع نسبة التغطية.",
               "It divides the sum of the colours by the open publication count for the year, giving a coverage rate."],
        ana: ["زي ما تعدّ الكرات في صندوق وتلاقي جزء منها بدون لون: العدد الكلي صح، والتصنيف ناقص.",
              "Like counting balls in a box and finding some without a colour: the total is right, the classification is short."],
        where: ["من توزيع اللون ومن عدد المنشورات المفتوحة لنفس السنة.",
                "From the colour facet and the open publication count for the same year."],
        why: ["نسبة التغطية دي بتحدد إذا كان تحليل الألوان يمثل كل المفتوح ولا جزءاً منه.",
              "This coverage rate decides whether a colour analysis speaks for all open records or only part of them."] },
  run: function () {
    var o = OACY["2025"], sum = sumArr([o.gold, o.hybrid, o.bronze]), open = val("O", "EG", 2025);
    var a = OACY["2015"], sum15 = sumArr([a.gold, a.hybrid, a.bronze]), open15 = val("O", "EG", 2015);
    return { html: figs([[t("مفتوح 2015", "Open 2015"), fmt(open15), t("منشور", "publications"), "O"],
        [t("ملوّن 2015", "Coloured 2015"), fmt(sum15), "", pct(pctOf(sum15, open15), 1)],
        [t("مفتوح 2025", "Open 2025"), fmt(open), t("منشور", "publications"), "O"],
        [t("ملوّن 2025", "Coloured 2025"), fmt(sum), "", pct(pctOf(sum, open), 1)],
        [t("بلا لون 2025", "No colour 2025"), fmt(open - sum), t("سجل", "records"), "O − colours"]]),
      f: "التغطية = (gold + hybrid + bronze) ÷ O × 100\n2025: " + fmt(sum) + " ÷ " + fmt(open) + " × 100 = " + fmt(pctOf(sum, open), 2) + "%",
      as: t("المقارنة بين رقمين من نفس السنة ومن نفس المصدر. لو الفرق كبير، فتحليل الألوان لا يمثل كل المفتوح.",
            "Two numbers from the same year and source. A large difference means the colour analysis does not speak for all open records."),
      cn: t("في 2025 فيه " + fmt(open - sum) + " سجل مفتوح بلا لون، أي " + pct(100 - pctOf(sum, open), 1) + " من المفتوح. تحليل الألوان إذن بيحكي عن " + pct(pctOf(sum, open), 1) + " من الصورة مش كلها.",
            "In 2025 there are " + fmt(open - sum) + " open records with no colour, " + pct(100 - pctOf(sum, open), 1) + " of the open set. Colour analyses describe " + pct(pctOf(sum, open), 1) + " of the picture, not all of it.") };
  }});

ana({ sec: "oacolour", inds: ["O", "P"],
  t: ["الوصول المفتوح: مصر مقابل الست دول", "Open access: Egypt against the other five"],
  s: ["نسبة الوصول المفتوح في نافذة 2021–2025 لكل دولة من الست.", "The open-access share in the 2021–2025 window for each of the six countries."],
  ex: { what: ["بيحسب لكل دولة نسبة المنشورات المفتوحة من منشوراتها في نفس النافذة، ويرتب الست.",
               "For each country it computes open publications as a share of that country's publications in the same window, and ranks the six."],
        ana: ["زي ما تقارن نسبة الطلبة اللي بيسلموا الواجب في ست فصول: النسبة أهم من العدد لأن الفصول مختلفة الحجم.",
              "Like comparing the share of students handing in homework across six classes: the share matters because the classes differ in size."],
        where: ["من توزيع الدول للمنشورات وللمنشورات المفتوحة في نفس النافذة.",
                "From the country facets for publications and open publications in the same window."],
        why: ["العدد المطلق للمفتوح بيتبع حجم البلد؛ النسبة هي اللي بتقارن السياسة والسلوك.",
              "The absolute open count follows country size; the share is what compares policy and behaviour."] },
  run: function () {
    var list = CTC.map(function (c) { return { cty: c, v: ccval("OS", c) }; })
      .filter(function (x) { return x.v !== null; }).sort(function (a, b) { return b.v - a.v; });
    var eg = list.map(function (x) { return x.cty; }).indexOf("EG") + 1;
    return { html: svgBars(list.map(function (x) {
          return { label: cname(x.cty), v: x.v, color: x.cty === "EG" ? COLORS[1] : COLORS[0], suffix: "%" };
        }), { dec: 1, ml: 130, aria: t("نسبة الوصول المفتوح", "Open-access share") }) +
        figs([[t("مصر", "Egypt"), pct(ccval("OS", "EG"), 1), "", "O ÷ P · " + WIN],
          [t("الأعلى", "Highest"), cname(list[0].cty) + " · " + pct(list[0].v, 1), "", "—"],
          [t("الأدنى", "Lowest"), cname(list[list.length - 1].cty) + " · " + pct(list[list.length - 1].v, 1), "", "—"],
          [t("ترتيب مصر", "Egypt's place"), String(eg), t("من 6", "of 6"), "—"]]),
      f: "OS = O ÷ P × 100\nمصر: " + fmt(CC.O.EG) + " ÷ " + fmt(CC.P.EG) + " × 100 = " + fmt(ccval("OS", "EG"), 2) + "%",
      as: t("النافذة واحدة للست دول. السجلات غير المحددة حالة وصولها بتتحسب مغلقة في هذا الحساب لأنها مش مفتوحة.",
            "The window is the same for all six. Records with an unspecified access status count as not open here, because they are not open."),
      cn: t("مصر " + pct(ccval("OS", "EG"), 1) + "، والمركز " + eg + " من 6. الفرق عن الأعلى " + cname(list[0].cty) + " هو " + sgn(ccval("OS", "EG") - list[0].v, 1) + " نقطة مئوية، والفرق عن الأدنى " + sgn(ccval("OS", "EG") - list[list.length - 1].v, 1) + " نقطة.",
            "Egypt stands at " + pct(ccval("OS", "EG"), 1) + ", ranking " + eg + " of 6. That is " + sgn(ccval("OS", "EG") - list[0].v, 1) + " points from the highest and " + sgn(ccval("OS", "EG") - list[list.length - 1].v, 1) + " from the lowest.") };
  }});

ana({ sec: "oacolour", inds: ["O"],
  t: ["المفتوح والمغلق: هل اتغير الاتجاه؟", "Open and closed: did the balance change?"],
  s: ["العدد والنسبة للمفتوح والمغلق في 2015 و2025.", "Counts and shares for open and closed in 2015 and 2025."],
  ex: { what: ["بيحسب نصيب المفتوح والمغلق من كل منشورات السنة في 2015 و2025، ويقارن الاتجاه.",
               "It computes the open and closed shares of each year's publications in 2015 and 2025 and compares the direction."],
        ana: ["زي ما تقارن نسبة المدفوع والكاش في مبيعات محل بين سنتين.",
              "Like comparing the card-versus-cash split of a shop between two years."],
        where: ["من توزيع حالة الوصول لكل سنة.",
                "From the access-right facet for each year."],
        why: ["النسبة العامة للوصول المفتوح في البرنامج ممكن تتحرك لأسباب مختلفة: تغير في العدد الكلي، أو في التسجيل، أو في السياسة.",
              "The headline open-access share can move for different reasons: a change in the total, in recording, or in policy."] },
  run: function () {
    function p(y) {
      var o = OAY[String(y)], tot = sumArr(Object.keys(o).map(function (k) { return o[k]; }));
      return { open: pctOf(o["Open Access"], tot), closed: pctOf(o["Closed Access"], tot), un: pctOf(o["unspecified"] || 0, tot), tot: tot };
    }
    var a = p(2015), b = p(2025);
    return { html: tbl([t("الحالة", "State"), "2015", "2025", t("التغير", "Change")], [
          [t("مفتوح", "Open"), "num:" + pct(a.open, 2), "num:" + pct(b.open, 2), "num:" + sgn(b.open - a.open, 2)],
          [t("مغلق", "Closed"), "num:" + pct(a.closed, 2), "num:" + pct(b.closed, 2), "num:" + sgn(b.closed - a.closed, 2)],
          [t("غير محدد", "Unspecified"), "num:" + pct(a.un, 2), "num:" + pct(b.un, 2), "num:" + sgn(b.un - a.un, 2)],
          [t("المجموع", "Total"), "num:" + fmt(a.tot), "num:" + fmt(b.tot), "num:" + sgn(b.tot - a.tot)]
        ]),
      f: "نصيب مفتوح = Open Access ÷ مجموع الحالات × 100\n2015: " + fmt(OAY["2015"]["Open Access"]) + " ÷ " + fmt(a.tot) + " = " + fmt(a.open, 2) + "%\n2025: " + fmt(OAY["2025"]["Open Access"]) + " ÷ " + fmt(b.tot) + " = " + fmt(b.open, 2) + "%",
      as: t("الثلاث حالات معروضة معاً، لأن أي اثنتين منهم بيكملوا لـ100% مع الحالة غير المحددة.",
            "All three blocks are shown together, because any two of them only complete 100% with the unspecified block."),
      cn: t("نصيب المفتوح " + (b.open > a.open ? "زاد" : "نزل") + " " + sgn(b.open - a.open, 2) + " نقطة مئوية بين 2015 و2025، بينما العدد الكلي كبر " + mult(b.tot / a.tot) + ". التغير في النسبة صغير مقارنة بحجم النمو.",
            "The open share " + (b.open > a.open ? "rose" : "fell") + " by " + sgn(b.open - a.open, 2) + " points between 2015 and 2025 while the total grew " + mult(b.tot / a.tot) + ". The shift in the share is small beside the growth.") };
  }});

ana({ sec: "oacolour", inds: ["O"],
  t: ["العدد مقابل النسبة: نفس النمو، قراءتان", "Count against share: one growth, two readings"],
  s: ["نمو عدد المنشورات المفتوحة مقابل تغير نسبتها من 2015 لـ2025.", "Growth in the open count against the change in its share, 2015 to 2025."],
  ex: { what: ["بيقارن مضاعف عدد المنشورات المفتوحة بمضاعف نسبتها من المنشورات، في نفس الفترة.",
               "It compares the multiple by which open publications grew with the multiple by which their share grew over the same period."],
        ana: ["زي ما تقول عدد المفتوح اتضاعف، وفي نفس الوقت نسبته مااتغيرتش: الاتنين صح، وكل واحد بيقول حاجة مختلفة.",
              "Like saying the open count doubled while its share stayed the same: both are true and they say different things."],
        where: ["من عدد المنشورات المفتوحة ومن عدد المنشورات لكل سنة.",
                "From the open publication count and the publication count for each year."],
        why: ["القرار على النسبة مش زي القرار على العدد: واحد بيخص الحجم، والتاني بيخص السياسة.",
              "A decision on the share is not the same as one on the count: one is about volume, the other about policy."] },
  run: function () {
    var o0 = val("O", "EG", 2015), o1 = val("O", "EG", 2025), p0 = val("P", "EG", 2015), p1 = val("P", "EG", 2025);
    var s0 = pctOf(o0, p0), s1 = pctOf(o1, p1);
    return { html: figs([[t("العدد 2015", "Count 2015"), fmt(o0), t("منشور", "publications"), "O"],
        [t("العدد 2025", "Count 2025"), fmt(o1), t("منشور", "publications"), "O"],
        [t("مضاعف العدد", "Count multiple"), mult(o1 / o0), "", "O(2025) ÷ O(2015)"],
        [t("النسبة 2015", "Share 2015"), pct(s0, 2), "", "O ÷ P"],
        [t("النسبة 2025", "Share 2025"), pct(s1, 2), "", "O ÷ P"],
        [t("مضاعف النسبة", "Share multiple"), mult(s1 / s0), "", "—"]]),
      f: "مضاعف العدد = " + fmt(o1) + " ÷ " + fmt(o0) + " = " + fmt(o1 / o0, 2) + "×\nمضاعف النسبة = " + fmt(s1, 2) + " ÷ " + fmt(s0, 2) + " = " + fmt(s1 / s0, 2) + "×",
      as: t("الحسابان من نفس المصدر ونفس السنوات. الفرق بين المضاعفين هو أثر نمو المنشورات الكلي.",
            "Both calculations use the same source and years. The gap between the two multiples is the effect of overall publication growth."),
      cn: t("عدد المفتوح كبر " + mult(o1 / o0) + "، لكن نسبته كبرت " + mult(s1 / s0) + " فقط. النمو الحقيقي في العدد جه من نمو المنشورات عموماً، مش من تحول خاص نحو الوصول المفتوح.",
            "The open count grew " + mult(o1 / o0) + " while its share grew only " + mult(s1 / s0) + ". The growth in the count came from overall publication growth, not from a specific shift toward open access.") };
  }});
