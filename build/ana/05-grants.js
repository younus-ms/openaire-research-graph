sec("grants", "التمويل والمشاريع", "Funding and projects");

ana({ sec: "grants", inds: ["G"],
  t: ["المشاريع المرتبطة بمصر ونصيبها من مشاريع العالم", "Egypt-linked projects and their share of the world"],
  s: ["عدد المشاريع، ونصيبها من كل مشاريع الرسم البياني.", "The number of projects and their share of every project in the graph."],
  ex: { what: ["بيعدّ المشاريع اللي ليها منظمة مشاركة في مصر، ويقارنها بكل المشاريع في الرسم البياني.",
               "It counts projects with a participating organisation in Egypt and compares them with all projects in the graph."],
        ana: ["زي ما تعدّ العقود اللي فيها طرف مصري من إجمالي العقود المسجّلة في غرفة تجارية.",
              "Like counting contracts with an Egyptian party out of all contracts registered at a chamber of commerce."],
        why: ["النسبة بتقول حجم الحضور في خرائط التمويل الدولية، ومش حجم التمويل البحثي في البلد.",
              "The share says how visible Egypt is in international funding maps, not the size of research funding in the country."] },
  run: function () {
    var sh = (PROJ.total / PROJ.world_total) * 100;
    return { html: figs([[t("مشاريع بمشاركة مصرية", "Projects with Egypt"), fmt(PROJ.total), t("مشروع", "projects"), "G · " + t("كل السنوات", "all years")],
        [t("كل مشاريع الرسم البياني", "All projects in the graph"), fmt(PROJ.world_total), t("مشروع", "projects"), "—"],
        [t("النصيب", "Share"), pct(sh, 3), "", "—"],
        [t("المقارنة", "For scale"), fmt(GCC.TR), t("تركيا", "Türkiye"), "—"]]),
      f: "share = " + fmt(PROJ.total) + " ÷ " + fmt(PROJ.world_total) + " × 100 = " + fmt(sh, 4) + "%",
      as: t("المشروع بيتحسب لمصر لو فيه منظمة مشاركة مصرية مربوطة في الرسم البياني. الربط ده غير مكتمل، فالعدد حد أدنى.",
            "A project counts for Egypt when an Egyptian participating organisation is linked in the graph. Those links are incomplete, so the count is a lower bound."),
      cn: t("مصر في " + fmt(PROJ.total) + " مشروع فقط من " + fmt(PROJ.world_total) + " في الرسم البياني (" + pct(sh, 3) +
            "). الرقم مش مقياس لتمويل البحث في مصر، لكنه مقياس لحضورها في قاعدة بيانات التمويل الدولية.",
            "Egypt appears in only " + fmt(PROJ.total) + " of " + fmt(PROJ.world_total) + " projects in the graph (" + pct(sh, 3) +
            "). That is not a measure of Egyptian research funding but of its presence in an international funding database.") };
  }});

ana({ sec: "grants", inds: ["G"],
  t: ["المشاريع بسنة البداية", "Projects by start year"],
  s: ["توزيع الـ435 مشروع على سنوات البداية.", "The distribution of the 435 projects across start years."],
  ex: { what: ["بيوزع المشاريع على سنة البداية، ويحدد أكبر سنة وأحدث سنة فيها مشاريع.",
               "It distributes the projects by start year and finds the largest year and the most recent years with projects."],
        ana: ["زي ما ترتب عقود في ملف حسب تاريخ التوقيع: الشكل بيقول فترات النشاط وفترات الهدوء.",
              "Like filing contracts by signature date: the shape shows active and quiet periods."],
        why: ["لو المشاريع كلها قديمة، فالحضور الحالي أضعف مما يبدو من العدد الكلي.",
              "If the projects are all old, current engagement is weaker than the total suggests."] },
  run: function () {
    var ys = Object.keys(SER.G.EG).map(Number).sort(function (a, b) { return a - b; });
    var recent = ys.filter(function (y) { return y >= 2015; }).map(function (y) { return SER.G.EG[y]; }).reduce(function (a, b) { return a + b; }, 0);
    var old = PROJ.total - recent;
    var best = ys.map(function (y) { return { y: y, v: SER.G.EG[y] }; }).sort(function (a, b) { return b.v - a.v; })[0];
    return { html: figs([[t("من 2015 وأحدث", "2015 and later"), fmt(recent), t("مشروع", "projects"), pct((recent / PROJ.total) * 100, 1)],
        [t("قبل 2015", "Before 2015"), fmt(old), t("مشروع", "projects"), pct((old / PROJ.total) * 100, 1)],
        [t("أكبر سنة", "Largest year"), String(best.y), fmt(best.v) + t(" مشروع", " projects"), "—"],
        [t("أول سنة", "First year"), String(ys[0]), fmt(SER.G.EG[ys[0]]) + t(" مشروع", " projects"), "—"]]),
      f: "recent = Σ G(y) for y ≥ 2015 = " + fmt(recent) + "\nbefore 2015 = " + fmt(PROJ.total) + " − " + fmt(recent) + " = " + fmt(old),
      as: t("السنوات القديمة (1976–2007) فيها مشاريع قليلة جداً، وده مش معناه إن مفيش تمويل، لكن إن الرسم البياني مش بيغطيها.",
            "The early years (1976–2007) hold very few projects, which does not mean no funding existed but that the graph does not cover it."),
      cn: t(pct((recent / PROJ.total) * 100, 1) + " من المشاريع بدأت من 2015 وأحدث. الحضور في الرسم البياني حديث أساساً، وأكبر سنة هي " + best.y + " بـ" + best.v + " مشروع.",
            pct((recent / PROJ.total) * 100, 1) + " of projects started in 2015 or later. The graph's coverage is mostly recent, and the largest year is " + best.y + " with " + best.v + " projects.") };
  }});

ana({ sec: "grants", inds: ["G"],
  t: ["مين بيموّل المشاريع المصرية؟", "Who funds Egypt-linked projects?"],
  s: ["توزيع المشاريع على الممولين والتركيز.", "The split across funders and how concentrated it is."],
  ex: { what: ["بيعرض عدد المشاريع لكل ممول، ويحسب نصيب أكبر ممول من الإجمالي.",
               "It shows the number of projects per funder and computes the largest funder's share of the total."],
        ana: ["زي ما تشوف مين بيدفع في مشروع مشترك: ممول واحد ممكن يكون أغلبية، والباقي شركاء صغار.",
              "Like seeing who pays in a joint project: one funder can be the majority while the rest are small partners."],
        why: ["التركيز معناه اعتماد على مصدر واحد، وده مخاطرة لو السياسة اتغيرت.", "Concentration means dependence on one source, a risk if policy changes."] },
  run: function () {
    var f = PROJ.funders, top = f[0], sh = (top[1] / PROJ.total) * 100;
    var hhi = f.reduce(function (a, x) { return a + Math.pow(x[1] / PROJ.total, 2); }, 0) * 10000;
    return { html: figs(f.slice(0, 4).map(function (x) { return [x[0], fmt(x[1]), t("مشروع", "projects"), pct((x[1] / PROJ.total) * 100, 1)]; }).concat([
        [t("تركيز (HHI)", "Concentration (HHI)"), fmt(hhi, 0), t("من 10000", "of 10,000"), t("أعلى = أكثر تركيزاً", "higher = more concentrated")]])),
      f: "EC share = " + fmt(top[1]) + " ÷ " + fmt(PROJ.total) + " × 100 = " + fmt(sh, 1) + "%\nHHI = Σ(share_i²) × 10000 = " + fmt(hhi, 0),
      as: t("الممول المسجّل هو صاحب المشروع في الرسم البياني، ومش بالضرورة مصدر كل فلوسه. المشاريع المشتركة بين أكتر من ممول بتتحسب على الممول المسجّل.",
            "The recorded funder is the one in the graph, not necessarily the source of all the money. Jointly funded projects count under the recorded funder."),
      cn: t("المفوضية الأوروبية بتمول " + pct(sh, 1) + " من المشاريع المرتبطة بمصر (" + fmt(top[1]) + " من " + fmt(PROJ.total) +
            ")، والتركيز عالي. ده اعتماد واضح على مصدر واحد.",
            "The European Commission funds " + pct(sh, 1) + " of Egypt-linked projects (" + fmt(top[1]) + " of " + fmt(PROJ.total) +
            "), a high concentration. That is clear dependence on one source.") };
  }});

ana({ sec: "grants", inds: ["P"],
  t: ["أكبر برامج التمويل في سجلات المنشورات", "The largest funding programmes in the publication records"],
  s: ["أكبر عشرة برامج تمويل مرتبطة بمنشورات مصر.", "The ten largest funding programmes linked to Egypt's publications."],
  ex: { what: ["بيعرض أكتر برامج تمويل ظهوراً في سجلات منشورات مصر، من حقل fundingStreamId.",
               "It shows the funding programmes that appear most in Egypt's publication records, from the fundingStreamId field."],
        ana: ["زي ما تشوف أي جهة ذكرها أكثر في قسم الشكر في الأبحاث: مش تمويل كامل، لكن إشارة قوية.",
              "Like seeing which body is thanked most in a paper's acknowledgements: not full funding, but a strong signal."],
        why: ["بيوضح الروابط بين البحث المصري والبرامج الأوروبية والأمريكية على مستوى المنشور، مش المشروع.",
              "It shows links between Egyptian research and European and American programmes at publication level, not project level."] },
  run: function () {
    var f = FST.slice(0, 8), tot = f.reduce(function (a, x) { return a + x[1]; }, 0);
    return { html: figs(f.slice(0, 4).map(function (x) { return [x[0], fmt(x[1]), t("منشور", "publications"), "—"]; })),
      f: "top programme = " + f[0][0] + " with " + fmt(f[0][1]) + " publications\ntop eight together = " + fmt(tot),
      as: t("الظهور في حقل التمويل معناه إن السجل بيربط المنشور ببرنامج، ومش معناه إن البرنامج مولاه بالكامل. البرامج الوطنية غير الأوروبية تظهر بأسماء مؤسسات.",
            "Appearing in the funding field means the record links the publication to a programme; it does not mean the programme funded it fully. Non-European national programmes appear under institution names."),
      cn: t("أكبر برنامج هو " + f[0][0] + " بـ" + fmt(f[0][1]) + " منشوراً، يليه " + f[1][0] + " بـ" + fmt(f[1][1]) + ". البرامج الأوروبية (H2020 وHE وFP7) هي الأكثر ظهوراً.",
            "The largest programme is " + f[0][0] + " with " + fmt(f[0][1]) + " publications, followed by " + f[1][0] + " with " + fmt(f[1][1]) + ". European programmes (H2020, HE, FP7) appear most.") };
  }});

ana({ sec: "grants", inds: ["G", "P"],
  t: ["المشاريع لكل 1000 منشور", "Projects per 1,000 publications"],
  s: ["مقارنة الست دول بعد تطبيع الحجم.", "The six countries compared after normalising for size."],
  ex: { what: ["بيقسم عدد المشاريع المرتبطة بكل دولة على منشوراتها في النافذة، ويضرب في 1000.",
               "It divides each country's linked projects by its publications in the window and multiplies by 1,000."],
        ana: ["زي ما تقارن عدد المنح لكل باحث: الدولة الكبيرة بعدد منح قليل بتكون نسبة منحها ضعيفة.",
              "Like grants per researcher: a large country with few grants has a weak grants rate."],
        why: ["العدد المطلق بيظلم الدول الصغيرة أو بيكافئ الكبيرة. التطبيع بيساوي الحجم.", "Absolute counts punish small countries or reward large ones; normalising removes size."] },
  run: function () {
    var rows = CTC.map(function (c) { return { c: c, g: GCC[c], p: CC.P[c], r: (GCC[c] / CC.P[c]) * 1000 }; })
      .sort(function (a, b) { return b.r - a.r; });
    var eg = rows.filter(function (r) { return r.c === "EG"; })[0];
    return { html: figs(rows.map(function (r) { return [cname(r.c), fmt(r.r, 2), t("لكل 1000 منشور", "per 1,000 publications"), fmt(r.g) + " ÷ " + fmt(r.p)]; })),
      f: rows.map(function (r) { return r.c + ": " + fmt(r.g) + " ÷ " + fmt(r.p) + " × 1000 = " + fmt(r.r, 2); }).join("\n"),
      as: t("المقام منشورات نافذة 2021–2025، والبسط كل مشاريع الرسم البياني لكل دولة. المقارنة غير عادلة بطبيعتها لأن تغطية الصناديق الوطنية غير متساوية: تركيا عندها صندوق وطني مغطّى، ومصر لأ.",
            "The denominator is 2021–2025 publications and the numerator every project in the graph for the country. The comparison is inherently unfair because national-funder coverage is uneven: Türkiye has a covered national funder, Egypt does not."),
      cn: t("أعلى نسبة " + cname(rows[0].c) + " (" + fmt(rows[0].r, 1) + " مشروع لكل 1000 منشور) وأقلها " + cname(rows[rows.length - 1].c) + " (" + fmt(rows[rows.length - 1].r, 2) +
            "). مصر " + fmt(eg.r, 2) + "، والفرق بين تركيا ومصر بيرجع أساساً لتغطية الصندوق الوطني التركي في الرسم البياني.",
            "The highest rate is " + cname(rows[0].c) + " (" + fmt(rows[0].r, 1) + " projects per 1,000 publications) and the lowest " + cname(rows[rows.length - 1].c) + " (" + fmt(rows[rows.length - 1].r, 2) +
            "). Egypt is at " + fmt(eg.r, 2) + ", and the gap to Türkiye comes mainly from the Turkish national funder being covered in the graph.") };
  }});

ana({ sec: "grants", inds: ["G"],
  t: ["المبالغ المسجّلة: 706 مليون يورو لمشاريع كاملة", "Recorded amounts: €706 million for whole projects"],
  s: ["عدد المشاريع اللي ليها مبلغ، وإجمالي المبالغ باليورو.", "How many projects carry an amount, and the total in euros."],
  ex: { what: ["بيعدّ المشاريع اللي فيها مبلغ مسجّل، ويجمع المبالغ باليورو، ويوضح إن ده ميزانية المشروع كله.",
               "It counts projects with a recorded amount, sums the euro amounts and states that these are whole-project budgets."],
        ana: ["زي ما تلاقي سعر العقد الكامل في ملف، ومفيش فيه نصيب شريكك. الرقم بيقول حجم المشروع، مش نصيبك.",
              "Like finding the full contract value in a file with no split between partners. The number gives the project size, not your share."],
        why: ["ده الفرق بين رقم يبان كبير ورقم مفيد: من غير نصيب مصر، المبلغ مايقولش حاجة عن التمويل المصري.",
              "This is the difference between a number that looks big and one that is useful: without Egypt's share, the amount says nothing about Egyptian funding."] },
  run: function () {
    return { html: figs([[t("مشاريع بمبلغ", "Projects with an amount"), fmt(PROJ.n_with_amount), t("من " + fmt(PROJ.total), "of " + fmt(PROJ.total)), pct((PROJ.n_with_amount / PROJ.total) * 100, 1)],
        [t("باليورو", "In euros"), fmt(PROJ.amount_currencies.EUR || 0), t("مشروع", "projects"), "—"],
        [t("بالإسترليني", "In pounds"), fmt(PROJ.amount_currencies.GBP || 0), t("مشروع", "projects"), "—"],
        [t("إجمالي اليورو", "Euro total"), fmt(PROJ.eur_total / 1e6, 1), t("مليون يورو", "€ million"), t("ميزانية المشروع كله", "whole project budget")]]),
      f: "covered = " + fmt(PROJ.n_with_amount) + " ÷ " + fmt(PROJ.total) + " = " + fmt((PROJ.n_with_amount / PROJ.total) * 100, 1) + "%\nΣ fundedAmount (EUR) = " + fmt(PROJ.eur_total) + " EUR",
      as: t("المبلغ المسجّل هو ميزانية المشروع كله زي ما الممول نشرها، ومش نصيب مصر فيه. مفيش في الرسم البياني تفصيل لنصيب كل شريك.",
            "The recorded amount is the whole project budget as published by the funder, not Egypt's share. The graph has no per-partner split."),
      cn: t("المبالغ موجودة في " + pct((PROJ.n_with_amount / PROJ.total) * 100, 1) + " من المشاريع فقط، ومجموع اليورو " + fmt(PROJ.eur_total / 1e6, 1) +
            " مليون. الرقم ده مش تمويل مصر البحثي، ومستحيل يستخدم كمؤشر تمويل بدون نصيب الشريك.",
            "Amounts exist for only " + pct((PROJ.n_with_amount / PROJ.total) * 100, 1) + " of projects, and the euro total is €" + fmt(PROJ.eur_total / 1e6, 1) +
            " million. That is not Egypt's research funding and cannot be used as a funding indicator without the partner share.") };
  }});

ana({ sec: "grants", inds: ["G"],
  t: ["مدة المشاريع", "Project duration"],
  s: ["الوسيط والمتوسط لعدد المشاريع اللي ليها تاريخ بداية ونهاية.", "Median and mean duration for projects with both dates."],
  ex: { what: ["بيحسب مدة كل مشروع من تاريخ البداية للنهاية، ويطلع الوسيط والمتوسط.",
               "It computes each project's duration from start to end date and reports the median and the mean."],
        ana: ["زي ما تحسب متوسط مدة الإيجار: الوسيط أدق من المتوسط لما فيه عقود طويلة جداً أو قصيرة جداً.",
              "Like average tenancy length: the median is more robust than the mean when there are very long or very short contracts."],
        why: ["المدة بتقول شكل الدورة: منح قصيرة الأمد بتخلق ضغط تقديم تقارير، والطويلة بتحتاج استمرارية.",
              "Duration shows the shape of the cycle: short grants create reporting pressure, long ones need continuity."] },
  run: function () {
    return { html: figs([[t("الوسيط", "Median"), fmt(PROJ.dur_median, 2), t("سنة", "years"), t("n = " + PROJ.n_durations, "n = " + PROJ.n_durations)],
        [t("المتوسط", "Mean"), fmt(PROJ.dur_mean, 2), t("سنة", "years"), "—"],
        [t("مشاريع بتاريخين", "Projects with both dates"), fmt(PROJ.n_durations), t("من " + fmt(PROJ.total), "of " + fmt(PROJ.total)), pct((PROJ.n_durations / PROJ.total) * 100, 1)]]),
      f: "median duration = " + fmt(PROJ.dur_median, 2) + " years over " + fmt(PROJ.n_durations) + " projects\nmean = " + fmt(PROJ.dur_mean, 2) + " years",
      as: t("محسوبة فقط على المشاريع اللي ليها تاريخ بداية ونهاية (من " + fmt(PROJ.total) + "). الباقي بدون تواريخ أو بتاريخ ناقص.",
            "Computed only for projects with both a start and an end date (out of " + fmt(PROJ.total) + "). The rest have missing or partial dates."),
      cn: t("نص مدة المشروع " + fmt(PROJ.dur_median, 2) + " سنة، والمتوسط " + fmt(PROJ.dur_mean, 2) + ". المتوسط أقل من الوسيط، معناه إن فيه مشاريع قصيرة كتير بتسحب المتوسط لتحت.",
            "Half of projects run " + fmt(PROJ.dur_median, 2) + " years or less and the mean is " + fmt(PROJ.dur_mean, 2) + ". The mean below the median means many short projects pull it down.") };
  }});

ana({ sec: "grants", inds: ["G", "P"],
  t: ["إيه اللي بيانات التمويل مش بتقوله", "What the funding data do not say"],
  s: ["تحقق من الفجوة بين عدد المشاريع وحجم الإنتاج البحثي.", "A check of the gap between project counts and research output."],
  ex: { what: ["بيقارن عدد المشاريع المرتبطة بمصر بعدد منشوراتها، ويشرح ليه الرقمين مش متناسبين.",
               "It compares Egypt-linked project counts with publication volume and explains why the two do not scale."],
        ana: ["زي ما تقارن عدد العقود بعدد المنتجات في مصنع: مفيش عقد معناه إن المصنع مابينتجش، وممكن معناه إن العقود مسجّلة في مكان تاني.",
              "Like comparing contract counts with factory output: no contracts does not mean no production, it may mean the contracts are registered elsewhere."],
        why: ["أخطر غلطة هي قراءة رقم التمويل كأنه مقياس أداء. الرقم بيقيس تغطية قاعدة بيانات.", "The dangerous mistake is reading a funding count as a performance measure. It measures database coverage."] },
  run: function () {
    var egPubs = CC.P.EG, ratio = PROJ.total / egPubs * 1000;
    var ma = GCC.MA / CC.P.MA * 1000;
    return { html: figs([[t("منشورات مصر", "Egypt's publications"), fmt(egPubs), "", WIN],
        [t("مشاريع مصر", "Egypt's projects"), fmt(PROJ.total), "", t("كل السنوات", "all years")],
        [t("لكل 1000 منشور", "Per 1,000 publications"), fmt(ratio, 2), "", "—"],
        [t("المغرب للمقارنة", "Morocco for comparison"), fmt(ma, 2), "", "—"]]),
      f: "Egypt: " + fmt(PROJ.total) + " ÷ " + fmt(egPubs) + " × 1000 = " + fmt(ratio, 2) + "\nMorocco: " + fmt(GCC.MA) + " ÷ " + fmt(CC.P.MA) + " × 1000 = " + fmt(ma, 2),
      as: t("المغرب عندها تقريباً نفس عدد المشاريع بثلث منشورات مصر، لأن مشاريعها مرتبطة ببرامج فرنسية مغطّاة بشكل أفضل في الرسم البياني.",
            "Morocco has roughly the same number of projects with a third of Egypt's publications, because its projects link to French programmes that are better covered in the graph."),
      cn: t("مصر عندها " + fmt(ratio, 2) + " مشروع لكل 1000 منشور، والمغرب " + fmt(ma, 2) + " — بنفس العدد المطلق تقريباً. الفرق مش في النشاط، لكن في أي صناديق بترصدها أوبن إير.",
            "Egypt has " + fmt(ratio, 2) + " projects per 1,000 publications and Morocco " + fmt(ma, 2) + ", with almost the same absolute count. The difference is not activity but which funders OpenAIRE tracks.") };
  }});

/* ============================================================================
   Section 6 — Regional position and forward-looking checks (42–50)
   ========================================================================== */
