/* ============================================================================
   Section 10 — subjects, language and peer review (76–83)
   ========================================================================== */
sec("subjects", "الموضوعات واللغة والتحكيم", "Subjects, language and peer review");

ana({ sec: "subjects", inds: ["P"],
  t: ["الطب يهيمن على الإنتاج", "Medicine dominates the output"],
  s: ["نصيب الطب من كل التصنيفات الموضوعية، 2015 مقابل 2025.", "Medicine's share of all subject tags, 2015 against 2025."],
  ex: { what: ["بيقسم عدد سجلات الطب على مجموع كل التصنيفات في نفس السنة، ويقارن النصيب بين سنتين.",
               "It divides the medical record count by the total of all subject tags for that year and compares the share across two years."],
        ana: ["زي ما تعدّ صفحات جريدة وتلاقي نصفها رياضة: مش معناها إن الرياضة أهم، لكنها واخدة أكبر مساحة.",
              "Like counting the pages of a newspaper and finding half are sport: not that sport matters most, but that it takes the most space."],
        where: ["من توزيع التخصصات لكل سنة من 2015 و2020 و2025.",
                "From the subject facet for 2015, 2020 and 2025."],
        why: ["لو تخصص واحد واخد نصيب أكبر من غيره، فترتيب مصر في العالم بيتحدد بيه أكتر من أي حاجة.",
              "If one field takes the largest share, Egypt's world position is decided by it more than by anything else."] },
  run: function () {
    function med(y) {
      var list = FOSY[String(y)], tot = sumArr(list.map(function (x) { return x[1]; }));
      var m = list.filter(function (x) { return x[0].indexOf("03 medical") === 0; })[0];
      return { v: m ? m[1] : 0, s: pctOf(m ? m[1] : 0, tot), tot: tot };
    }
    var a = med(2015), b = med(2025);
    return { html: figs([[t("الطب 2015", "Medicine 2015"), fmt(a.v), t("سجل", "records"), pct(a.s, 1) + " " + t("من التصنيفات", "of tags")],
        [t("الطب 2025", "Medicine 2025"), fmt(b.v), t("سجل", "records"), pct(b.s, 1) + " " + t("من التصنيفات", "of tags")],
        [t("التغير", "Change"), sgn(b.s - a.s, 1), t("نقطة مئوية", "percentage points"), "—"],
        [t("مضاعف العدد", "Count multiple"), mult(b.v / a.v), "", "—"]]),
      f: "نصيب الطب = سجلات 03 medical ÷ مجموع التصنيفات × 100\n2025: " + fmt(b.v) + " ÷ " + fmt(b.tot) + " × 100 = " + fmt(b.s, 2) + "%",
      as: t("السجل الواحد ممكن يتحمل أكثر من تصنيف موضوعي، فالمجموع أكبر من عدد المنشورات، والنصيب محسوب على التصنيفات لا على السجلات.",
            "One record can carry more than one subject tag, so the total exceeds the record count and the share is of tags, not of records."),
      cn: t("الطب " + (b.s > a.s ? "كبر" : "نزل") + " من " + pct(a.s, 1) + " إلى " + pct(b.s, 1) + " من التصنيفات، وعدده كبر " + mult(b.v / a.v) + ". " +
            (b.s >= 30 ? "تخصص واحد بيحمل ثلث الإنتاج تقريباً، وده بيحدد شكل أي مقارنة دولية." : "التوزيع بقى أوسع، والطب مش واخد النصيب الأكبر بنفس القوة."),
            "Medicine " + (b.s > a.s ? "rose" : "fell") + " from " + pct(a.s, 1) + " to " + pct(b.s, 1) + " of tags while its count grew " + mult(b.v / a.v) + ".") };
  }});

ana({ sec: "subjects", inds: ["P"],
  t: ["الهندسة تسبق العلوم الطبيعية", "Engineering overtakes the natural sciences"],
  s: ["عدد ونصيب الهندسة والعلوم الطبيعية في 2015 و2025.", "Engineering and natural-science counts and shares in 2015 and 2025."],
  ex: { what: ["بيقرا التصنيفين من توزيع كل سنة، ويقارن أيهما أكبر، ويطلع متى انقلب الترتيب.",
               "It reads both fields from each year's facet, compares which is larger, and finds when the order flipped."],
        ana: ["زي ما تلاحظ إن قسم الهندسة بقى أكبر من قسم العلوم في كلية: التغير ده بيأثر على التمويل والوظائف بعد سنين.",
              "Like noticing the engineering department outgrew the science department: that shift moves money and jobs years later."],
        where: ["من توزيع التخصصات في 2015 و2020 و2025.",
                "From the subject facet in 2015, 2020 and 2025."],
        why: ["التحول بين تخصصين كبيرين بيفسر تغيرات في المخرجات والتمويل أكتر من أي رقم إجمالي.",
              "A shift between two large fields explains changes in output and funding better than any total."] },
  run: function () {
    function get(y, key) {
      var l = FOSY[String(y)].filter(function (x) { return x[0].indexOf(key) === 0; })[0];
      return l ? l[1] : 0;
    }
    var rows = [], flip = null;
    [2015, 2020, 2025].forEach(function (y) {
      var eng = get(y, "02 engineering"), nat = get(y, "01 natural");
      rows.push([String(y), "num:" + fmt(eng), "num:" + fmt(nat), "num:" + sgn(eng - nat)]);
      if (eng > nat && !flip) flip = y;
    });
    return { html: tbl([t("السنة", "Year"), t("الهندسة", "Engineering"), t("العلوم الطبيعية", "Natural sciences"), t("الفرق", "Difference")], rows) +
        figs([[t("الهندسة 2025", "Engineering 2025"), fmt(get(2025, "02 engineering")), t("سجل", "records"), "fos"],
          [t("العلوم الطبيعية 2025", "Natural sciences 2025"), fmt(get(2025, "01 natural")), t("سجل", "records"), "fos"],
          [t("أول سنة للانقلاب", "First flip year"), flip ? String(flip) : t("لم يحدث", "none"), "", "—"]]),
      f: "الفرق(y) = engineering(y) − natural(y)\n2025: " + fmt(get(2025, "02 engineering")) + " − " + fmt(get(2025, "01 natural")) + " = " + fmt(get(2025, "02 engineering") - get(2025, "01 natural")),
      as: t("التصنيفات من أوبن إير ومبنية على تصنيف مجالات بحثية معياري، والسجل ممكن يتحمل أكثر من تصنيف.",
            "Tags are OpenAIRE's, built on a standard field-of-science classification, and one record can carry more than one."),
      cn: t("الهندسة " + (get(2025, "02 engineering") > get(2025, "01 natural") ? "سبقت" : "لسه خلف") + " العلوم الطبيعية في 2025، بفرق " + fmt(Math.abs(get(2025, "02 engineering") - get(2025, "01 natural"))) + " سجل. الترتيب بين التخصصين اتغير خلال عشر سنين، وده مش تفصيل صغير في خريطة الإنتاج.",
            "Engineering " + (get(2025, "02 engineering") > get(2025, "01 natural") ? "leads" : "still trails") + " the natural sciences in 2025 by " + fmt(Math.abs(get(2025, "02 engineering") - get(2025, "01 natural"))) + " records. The order of the two fields changed within ten years.") };
  }});

ana({ sec: "subjects", inds: ["P"],
  t: ["تركّز التخصصات: أعلى خمسة", "Concentration across fields: the top five"],
  s: ["نصيب أعلى 5 تخصصات من كل التصنيفات، ومؤشر التركّز، في 2015 و2025.", "The top five fields' share of all tags, and the concentration index, in 2015 and 2025."],
  ex: { what: ["بيجمع أنصبة أعلى خمسة تخصصات في كل سنة، ويحسب مؤشر تركّز على كل التصنيفات.",
               "It sums the top five fields' shares in each year and computes a concentration index over all tags."],
        ana: ["زي ما تقيس إذا كان النشاط في مدينة مركز في خمس شوارع ولا موزع على كل الأحياء.",
              "Like measuring whether a city's activity sits in five streets or spreads across every district."],
        where: ["من توزيع التخصصات في 2015 و2025.",
                "From the subject facet in 2015 and 2025."],
        why: ["التركّز بيفسر الهشاشة: لو خمس تخصصات واخدين أغلب الإنتاج، أي تغير في واحد منهم بيحرك الرقم الكلي.",
              "Concentration explains fragility: if five fields hold most of the output, a change in one moves the total."] },
  run: function () {
    function pack(y) { var l = FOSY[String(y)]; return { top5: topShare(l, 5), hhi: hhi(l), n: l.length }; }
    var a = pack(2015), b = pack(2025);
    return { html: figs([[t("أعلى 5 في 2015", "Top 5 in 2015"), pct(a.top5, 1), "", "fos · 2015"],
        [t("أعلى 5 في 2025", "Top 5 in 2025"), pct(b.top5, 1), "", "fos · 2025"],
        [t("التركّز 2015", "Concentration 2015"), fmt(a.hhi, 0), t("من 10000", "of 10,000"), "HHI"],
        [t("التركّز 2025", "Concentration 2025"), fmt(b.hhi, 0), t("من 10000", "of 10,000"), "HHI"],
        [t("عدد التخصصات", "Fields listed"), a.n + " → " + b.n, "", "fos"]]),
      f: "HHI = Σ (نصيب التخصص)²\n2015: " + fmt(a.hhi, 0) + "   2025: " + fmt(b.hhi, 0) + "\ntop5: " + fmt(a.top5, 1) + "% → " + fmt(b.top5, 1) + "%",
      as: t("التصنيفات متعددة لكل سجل، فالأنصبة مجموعها 100% على التصنيفات لا على السجلات.",
            "Tags are multiple per record, so shares add to 100% over tags, not over records."),
      cn: t("أعلى خمسة تخصصات واخدين " + pct(b.top5, 1) + " من التصنيفات في 2025 مقابل " + pct(a.top5, 1) + " في 2015، والتركّز " + (b.hhi < a.hhi ? "قل" : "زاد") + ". " +
            (b.hhi < a.hhi ? "الإنتاج بقى موزعاً على تخصصات أكثر، وده يقلل أثر أي تخصص واحد." : "الإنتاج بقى أكثر تركّزاً، وده يزيد أثر أي تخصص واحد."),
            "The top five fields hold " + pct(b.top5, 1) + " of tags in 2025 against " + pct(a.top5, 1) + " in 2015, and concentration " + (b.hhi < a.hhi ? "fell" : "rose") + ".") };
  }});

ana({ sec: "subjects", inds: ["P"],
  t: ["أهداف التنمية: العدّاد توقف", "The SDG counter stopped"],
  s: ["مجموع التصنيفات لأهداف التنمية في 2015 و2020 و2025، مقابل عدد المنشورات في نفس السنة.", "The sum of SDG tags in 2015, 2020 and 2025 against the publication count of the same year."],
  ex: { what: ["بيجمع كل تصنيفات أهداف التنمية في كل سنة، ويقارنها بعدد المنشورات في نفس السنة.",
               "It adds all SDG tags for each year and compares that with the publication count of the same year."],
        ana: ["زي ما تلاقي خانة «متعلق بالهدف الفلاني» اتسابت فاضية في نص الاستمارات من سنة معينة: العدد نزل مش لأن الشغل قل، لكن لأن الترميز وقف.",
              "Like finding a checkbox went unmarked in most forms from a certain year: the count fell not because the work stopped but because tagging did."],
        where: ["من توزيع أهداف التنمية لكل سنة من 2015 و2020 و2025، وعدد المنشورات من نفس اللقطة.",
                "From the SDG facet for 2015, 2020 and 2025, with publications from the same snapshot."],
        why: ["كل تحليل بيقارن أهداف التنمية بين سنين لازم يتأكد إن الترميز شغال في السنتين، وإلا بيقارن غياب بيانات بوجودها.",
              "Any year-on-year SDG comparison has to establish that tagging was active in both years, or it compares missing data with present data."] },
  run: function () {
    var rows = [], ratio = [];
    [2015, 2020, 2025].forEach(function (y) {
      var l = SDGY[String(y)], s = sumArr(l.map(function (x) { return x[1]; })), p = val("P", "EG", y);
      rows.push([String(y), "num:" + fmt(s), "num:" + fmt(p), "num:" + fmt((s / p) * 100, 2)]);
      ratio.push([y, (s / p) * 100]);
    });
    return { html: tbl([t("السنة", "Year"), t("مجموع تصنيفات الأهداف", "SDG tags"), t("منشورات", "Publications"), t("لكل 100 منشور", "per 100 publications")], rows) +
        figs([[t("2015", "2015"), fmt(sumArr(SDGY["2015"].map(function (x) { return x[1]; }))), t("تصنيفاً", "tags"), "sdg"],
          [t("2025", "2025"), fmt(sumArr(SDGY["2025"].map(function (x) { return x[1]; }))), t("تصنيفاً", "tags"), "sdg"],
          [t("النسبة بينهما", "Ratio"), mult(ratio[0][1] / ratio[2][1]), "", "2015 ÷ 2025"]]),
      f: "(مجموع تصنيفات الأهداف ÷ المنشورات) × 100\n2015: " + fmt(sumArr(SDGY["2015"].map(function (x) { return x[1]; }))) + " ÷ " + fmt(val("P", "EG", 2015)) + " × 100 = " + fmt(ratio[0][1], 2) + "\n2025: " + fmt(sumArr(SDGY["2025"].map(function (x) { return x[1]; }))) + " ÷ " + fmt(val("P", "EG", 2025)) + " × 100 = " + fmt(ratio[2][1], 2),
      as: t("لا يوجد افتراض على الواقع هنا: المقارنة بين رقمين من نفس المصدر. الانخفاض الحاد يعني أن الترميز بالأهداف لم يعد يُنتج للسجلات الحديثة.",
            "No assumption about the world is made here: it compares two numbers from the same source. The sharp fall means SDG tagging is no longer produced for recent records."),
      cn: t("في 2015 كان فيه " + fmt(ratio[0][1], 1) + " تصنيف هدف لكل 100 منشور، وفي 2025 بقى " + fmt(ratio[2][1], 2) + ". أي مقارنة لأهداف التنمية بين السنتين غير صالحة، والبرنامج بيقول ده بدل ما يعرض الاتجاه كأنه حقيقي.",
            "In 2015 there were " + fmt(ratio[0][1], 1) + " SDG tags per 100 publications; in 2025 there are " + fmt(ratio[2][1], 2) + ". Any SDG comparison between those years is invalid, and the app says so instead of drawing a trend.") };
  }});

ana({ sec: "subjects", inds: ["P"],
  t: ["العربية: نصيب صغير بيكبر", "Arabic: a small share that is growing"],
  s: ["عدد ونصيب المنشورات المكتوبة بالعربية، 2015 و2018 و2021 و2025.", "The count and share of Arabic-language publications, 2015, 2018, 2021 and 2025."],
  ex: { what: ["بيطلع عدد السجلات المكتوبة بالعربية ونصيبها من كل منشورات السنة، في أربع سنوات.",
               "It reads the Arabic record count and its share of that year's publications in four years."],
        ana: ["زي ما تلاحظ إن كتب بلدك بلغتها الأم بتزيد في مكتبة عالمية أغلبها بلغة واحدة: النصيب صغير، لكن اتجاهه بيقول حاجة.",
              "Like noticing your country's books in its own language growing inside a mostly single-language world library: the share is small, but its direction says something."],
        where: ["من توزيع اللغة لمنشورات مصر في السنوات الأربع.",
                "From the language facet for Egypt's publications in the four years."],
        why: ["النشر بالعربية بيفرق في الوصول المحلي، وتغير نسبته بيقول إذا كان ده بيزيد ولا بيتراجع.",
              "Publishing in Arabic matters for local reach, and the change in its share says whether that is growing or receding."] },
  run: function () {
    var rows = [], first = null, last = null;
    [2015, 2018, 2021, 2025].forEach(function (y) {
      var l = LANGY[String(y)], tot = sumArr(l.map(function (x) { return x[1]; }));
      var ar = l.filter(function (x) { return x[0] === "Arabic"; })[0];
      var v = ar ? ar[1] : 0, s = pctOf(v, tot);
      rows.push([String(y), "num:" + fmt(v), "num:" + fmt(tot), "num:" + pct(s, 2)]);
      if (!first) first = { y: y, v: v, s: s };
      last = { y: y, v: v, s: s };
    });
    return { html: tbl([t("السنة", "Year"), t("بالعربية", "Arabic"), t("كل اللغات المحددة", "All tagged"), t("النصيب", "Share")], rows) +
        figs([[t("2015", "2015"), fmt(first.v), "", pct(first.s, 2)],
          [t("2025", "2025"), fmt(last.v), "", pct(last.s, 2)],
          [t("مضاعف العدد", "Count multiple"), mult(last.v / first.v), "", "—"],
          [t("التغير في النصيب", "Share change"), sgn(last.s - first.s, 2), t("نقطة مئوية", "percentage points"), "—"]]),
      f: "نصيب العربية = السجلات العربية ÷ مجموع السجلات المحددة اللغة × 100\n2025: " + fmt(last.v) + " ÷ " + fmt(sumArr(LANGY["2025"].map(function (x) { return x[1]; }))) + " = " + fmt(last.s, 2) + "%",
      as: t("السجلات غير المحددة اللغة مستبعدة من المقام، لأنها مش لغة معروفة. لو دخلت في المقام، الأنصبة كلها تنزل.",
            "Records with an undetermined language are left out of the denominator because they are not a known language. Including them would lower every share."),
      cn: t("العربية كبرت من " + fmt(first.v) + " إلى " + fmt(last.v) + " سجلاً، ونصيبها من " + pct(first.s, 2) + " إلى " + pct(last.s, 2) + ". النمو حقيقي في العدد، لكن النصيب لسه صغير جداً بالنسبة لإنتاج البلد.",
            "Arabic grew from " + fmt(first.v) + " to " + fmt(last.v) + " records and its share from " + pct(first.s, 2) + " to " + pct(last.s, 2) + ". The growth is real, but the share remains very small for the country's output.") };
  }});

ana({ sec: "subjects", inds: ["P"],
  t: ["اللغة غير المحددة: ثلث الصورة تقريباً", "Undetermined language: nearly a third of the picture"],
  s: ["نصيب السجلات التي لم تُحدد لغتها، 2015 مقابل 2025.", "The share of records with no determined language, 2015 against 2025."],
  ex: { what: ["بيحسب نسبة السجلات غير المحددة اللغة من كل منشورات السنة في سنتين.",
               "It computes the undetermined-language share of each year's publications in two years."],
        ana: ["زي ما تلاقي جزءاً من الكتب في المكتبة بدون لغة مسجلة: مش بلغة أجنبية، لكن بدون بيانات.",
              "Like finding books in a library with no language recorded: not foreign, just unlabelled."],
        where: ["من توزيع اللغة لمنشورات مصر في 2015 و2025.",
                "From the language facet for Egypt's publications in 2015 and 2025."],
        why: ["الحجم ده بيحدد مدى الثقة في أي تحليل لغوي، وبيقلل معنى الأنصبة اللغوية كلها.",
              "This block sets the confidence in any language analysis and weakens every language share."] },
  run: function () {
    function un(y) {
      var l = LANGY[String(y)], tot = sumArr(l.map(function (x) { return x[1]; }));
      var u = l.filter(function (x) { return x[0] === "Undetermined"; })[0];
      return { v: u ? u[1] : 0, s: pctOf(u ? u[1] : 0, tot), tot: tot };
    }
    var a = un(2015), b = un(2025);
    return { html: figs([[t("2015", "2015"), fmt(a.v), t("سجل", "records"), pct(a.s, 2)],
        [t("2025", "2025"), fmt(b.v), t("سجل", "records"), pct(b.s, 2)],
        [t("التغير", "Change"), sgn(b.s - a.s, 2), t("نقطة مئوية", "percentage points"), "—"],
        [t("من كل ثلاثة سجلات", "Out of every three records"), fmt(3 * b.s / 100, 2), t("غير محدد", "undetermined"), "2025"]]),
      f: "نسبة غير المحدد = undetermined ÷ مجموع اللغات × 100\n2025: " + fmt(b.v) + " ÷ " + fmt(b.tot) + " × 100 = " + fmt(b.s, 2) + "%",
      as: t("«غير محدد» ليست لغة، ولذلك تُعرض وحدها ولا تُدمج مع أي لغة أخرى.",
            "Undetermined is not a language, so it is reported alone and merged with nothing."),
      cn: t("حوالي " + pct(b.s, 0) + " من السجلات بدون لغة محددة في 2025، و" + (b.s > a.s ? "النسبة زادت" : "النسبة نزلت") + " عن 2015. أي تحليل لغوي بيغطي الباقي فقط، والبرنامج بيقول ده في كل مرة.",
            "About " + pct(b.s, 0) + " of records carry no determined language in 2025, and the share " + (b.s > a.s ? "rose" : "fell") + " from 2015. Any language analysis covers only the rest, and the app says so each time.") };
  }});

ana({ sec: "subjects", inds: ["P"],
  t: ["نسبة المحكَّم: 96% ونازلة شوية", "Peer-reviewed share: 96% and drifting down"],
  s: ["نصيب السجلات المحكَّمة سنة بسنة، وأعلى سنة وأقل سنة.", "The peer-reviewed share year by year, with the highest and lowest years."],
  ex: { what: ["بيقسم السجلات المحكَّمة على كل المنشورات في كل سنة، ويطلع أعلى وأقل نسبة.",
               "It divides peer-reviewed records by all publications each year and finds the highest and lowest share."],
        ana: ["زي ما تقيس نسبة المنتجات اللي عدّت الفحص في مصنع: النسبة أهم من العدد لأن الإنتاج بيتغير.",
              "Like measuring the share of products passing inspection in a factory: the share matters more than the count because output changes."],
        where: ["من توزيع التحكيم لكل سنة من 2015 لـ2025.",
                "From the peer-review facet for each year, 2015 to 2025."],
        why: ["لو النسبة نزلت، جزء من النمو في العدد ممكن يكون سجلات غير محكَّمة، وده يغير معنى المقارنة الدولية.",
              "If the share falls, part of the growth may be non-reviewed records, which changes what an international comparison means."] },
  run: function () {
    var ys = [], hi = null, lo = null;
    for (var y = 2015; y <= 2025; y++) {
      var o = PEERY[String(y)], tot = o.true + o.false, s = pctOf(o.true, tot);
      ys.push([y, s]);
      if (!hi || s > hi.s) hi = { y: y, s: s };
      if (!lo || s < lo.s) lo = { y: y, s: s };
    }
    var a = ys[0], b = ys[ys.length - 1];
    return { html: svgLine([{ label: t("محكَّم", "Peer reviewed"), color: COLORS[4], pts: ys }],
          { y0: 2015, y1: 2025, dec: 1, aria: t("نسبة المحكم", "Peer-reviewed share") }) +
        figs([[t("في " + a[0], "In " + a[0]), pct(a[1], 2), "", "isPeerReviewed"],
          [t("في " + b[0], "In " + b[0]), pct(b[1], 2), "", "isPeerReviewed"],
          [t("أعلى سنة", "Highest"), hi.y + " · " + pct(hi.s, 2), "", "—"],
          [t("أقل سنة", "Lowest"), lo.y + " · " + pct(lo.s, 2), "", "—"]]),
      f: "النسبة = true ÷ (true + false) × 100\n2025: " + fmt(PEERY["2025"].true) + " ÷ (" + fmt(PEERY["2025"].true) + " + " + fmt(PEERY["2025"].false) + ") = " + fmt(b[1], 2) + "%",
      as: t("التحكيم مسجّل في السجل نفسه. السجل ممكن يكون محكَّماً فعلاً وغير مسجّل، والعكس، فالرقم بيقيس التسجيل بقدر ما بيقيس الواقع.",
            "Peer review is recorded in the record itself. A record can be reviewed but unrecorded, or the reverse, so the figure measures recording as much as reality."),
      cn: t("نسبة المحكَّم " + pct(b[1], 2) + " في " + b[0] + " مقابل " + pct(a[1], 2) + " في " + a[0] + "، بأقل قيمة " + pct(lo.s, 2) + " في " + lo.y + ". النسبة عالية ومستقرة نسبياً، والانخفاض الصغير معناه أن جزءاً من النمو جاء من سجلات غير محكَّمة.",
            "The peer-reviewed share is " + pct(b[1], 2) + " in " + b[0] + " against " + pct(a[1], 2) + " in " + a[0] + ", with its low of " + pct(lo.s, 2) + " in " + lo.y + ". The share is high and fairly stable; the small fall means part of the growth came from non-reviewed records.") };
  }});

ana({ sec: "subjects", inds: ["P"],
  t: ["غير المحكم: رقم صغير بيكبر بسرعة", "Not peer reviewed: a small block growing fast"],
  s: ["عدد ونصيب السجلات غير المحكَّمة، 2015 مقابل 2025.", "The count and share of non-reviewed records, 2015 against 2025."],
  ex: { what: ["بيطلع عدد السجلات غير المحكَّمة ونصيبها في سنتين، ويقارن معدل نموها بمعدل نمو المحكَّمة.",
               "It reads the non-reviewed count and share in two years and compares its growth with the reviewed block."],
        ana: ["زي ما تلاحظ إن الشكاوى في خدمة كبرت أسرع من عدد العملاء: مش مشكلة حجم، دي مشكلة اتجاه.",
              "Like noticing complaints about a service grew faster than its customers: not a size problem, a direction one."],
        where: ["من توزيع التحكيم لكل سنة.",
                "From the peer-review facet for each year."],
        why: ["غير المحكَّم بيدخل في العدّ الكلي، وأي مقارنة دولية بتفترض ضمنياً إن كل السجلات قابلة للمقارنة.",
              "Non-reviewed records enter the total count, and every international comparison implicitly assumes all records are comparable."] },
  run: function () {
    var f0 = PEERY["2015"].false, f1 = PEERY["2025"].false, t0 = PEERY["2015"].true, t1 = PEERY["2025"].true;
    var s0 = pctOf(f0, f0 + t0), s1 = pctOf(f1, f1 + t1);
    return { html: figs([[t("غير المحكم 2015", "Not reviewed 2015"), fmt(f0), t("سجل", "records"), pct(s0, 2)],
        [t("غير المحكم 2025", "Not reviewed 2025"), fmt(f1), t("سجل", "records"), pct(s1, 2)],
        [t("نمو غير المحكم", "Growth, not reviewed"), mult(f1 / f0), "", "2015→2025"],
        [t("نمو المحكم", "Growth, reviewed"), mult(t1 / t0), "", "2015→2025"]]),
      f: "نمو = 2025 ÷ 2015\nغير المحكم: " + fmt(f1) + " ÷ " + fmt(f0) + " = " + fmt(f1 / f0, 2) + "×\nالمحكم: " + fmt(t1) + " ÷ " + fmt(t0) + " = " + fmt(t1 / t0, 2) + "×",
      as: t("الفئتان من نفس التوزيع في نفس السنة، ومجموعهما يساوي عدد المنشورات.",
            "Both blocks come from the same facet in the same year, and together they equal the publication count."),
      cn: t("غير المحكَّم كبر " + mult(f1 / f0) + " مقابل " + mult(t1 / t0) + " للمحكَّم. الفئة الصغيرة بتنمو أسرع " + mult((f1 / f0) / (t1 / t0)) + " من الفئة الكبيرة، وده بيفسر جزءاً من الانخفاض البسيط في نسبة التحكيم.",
            "Non-reviewed records grew " + mult(f1 / f0) + " against " + mult(t1 / t0) + " for reviewed ones. The small block grows " + mult((f1 / f0) / (t1 / t0)) + " faster than the large one, which explains part of the slight fall in the reviewed share.") };
  }});
