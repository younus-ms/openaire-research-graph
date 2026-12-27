/* ============================================================================
   Section 12 — projects and funding in detail (91–98)
   ========================================================================== */
sec("projects", "المشاريع والتمويل: التفصيل", "Projects and funding in detail");

ana({ sec: "projects", inds: ["G"],
  t: ["المشاريع بسنة البداية: القمة والانحدار", "Projects by start year: the peak and the slide"],
  s: ["عدد المشاريع المصرية في الرسم البياني لكل سنة بداية، وأعلى سنة، وآخر سنة كاملة.", "The number of Egyptian projects in the graph for each start year, the peak year, and the last full year."],
  ex: { what: ["بيعدّ المشاريع الـ435 بسنة بدايتها، ويطلع أعلى سنة، ويقارن آخر سنة كاملة بالقمة.",
               "It counts the 435 project records by start year, finds the peak year, and compares the last full year with the peak."],
        ana: ["زي ما تعدّ تعيينات جديدة في شركة سنة بسنة: الرقم بيقول إذا كانت الشركة بتكبر ولا بتقف.",
              "Like counting new hires in a company year by year: the number says whether it is growing or stalling."],
        where: ["من سجلات المشاريع الـ435 نفسها، تاريخ البداية في كل سجل.",
                "From the 435 project records themselves, using each record's start date."],
        why: ["سلسلة المشاريع هي الأساس لأي كلام عن التمويل، ولو هي نفسها متقطعة فكل ما بعدها محدود.",
              "The project series underlies any statement about funding, and if it is itself broken, everything after it is limited."] },
  run: function () {
    var by = PROJ.by_year, ys = Object.keys(by).map(Number).sort(function (a, b) { return a - b; });
    var peak = ys.reduce(function (a, b) { return by[b] > by[a] ? b : a; }, ys[0]);
    var last = 2025, v2025 = by[last] || 0;
    return { html: svgLine([{ label: t("مشاريع", "Projects"), color: COLORS[0], pts: ys.map(function (y) { return [y, by[y]]; }) }],
          { y0: 2008, y1: 2027, dec: 0, zero: true, aria: t("مشاريع بسنة البداية", "Projects by start year") }) +
        figs([[t("القمة", "Peak"), peak + " · " + fmt(by[peak]), t("مشروع", "projects"), "G"],
          [t("2025", "2025"), fmt(v2025), t("مشروع", "projects"), "G"],
          [t("النسبة إلى القمة", "Against the peak"), pct(pctOf(v2025, by[peak]), 1), "", "—"],
          [t("سجلات بلا تاريخ بداية", "Records without a start date"), fmt(PROJ.total - CHK.records_with_start_date), t("سجل", "records"), "—"]]),
      f: "G(y) = عدد السجلات التي تاريخ بدايتها في y\nالقمة: " + peak + " بـ" + fmt(by[peak]) + " مشروعاً\n2025: " + fmt(v2025),
      as: t("السلسلة محسوبة من سجلات المشاريع، ومش من عدّ الواجهة لكل سنة. السجلات اللي بلا تاريخ بداية مستبعدة من السلسلة، وعددها مذكور.",
            "The series is counted from the project records, not from a per-year API count. Records without a start date are left out of the series and their number is stated."),
      cn: t("أعلى سنة بداية " + peak + " بـ" + fmt(by[peak]) + " مشروعاً، و2025 فيها " + fmt(v2025) + " فقط، أي " + pct(pctOf(v2025, by[peak]), 0) + " من القمة. السلسلة مش نمواً، دي سلسلة متقطعة بتعتمد على ما التقطه الرسم البياني.",
            "The peak start year is " + peak + " with " + fmt(by[peak]) + " projects, and 2025 has only " + fmt(v2025) + ", " + pct(pctOf(v2025, by[peak]), 0) + " of the peak. This is not a growth curve but a patchy record of what the graph captured.") };
  }});

ana({ sec: "projects", inds: ["G"],
  t: ["سبعة ممولين فقط", "Only seven funders"],
  s: ["عدد الممولين المختلفين، ونصيب أعلى ثلاثة، والعدد الكلي.", "The number of distinct funders, the top three share, and the total."],
  ex: { what: ["بيعدّ الممولين المختلفين في السجلات، ويطلع نصيب أعلى ثلاثة من كل السجلات.",
               "It counts the distinct funders in the records and gives the top three's share of all records."],
        ana: ["زي ما تفتح دفتر تبرعات وتلاقي سبعة أسماء بس: الصورة مش صورة تمويل متنوع.",
              "Like opening a donation book and finding only seven names: the picture is not one of diversified funding."],
        where: ["من سجلات المشاريع، اسم الصندوق في كل سجل.",
                "From the project records, the funder name in each record."],
        why: ["قلة عدد الممولين معناها أن الرسم البياني لا يمثل تمويل البحث في مصر، بل يمثل قناة واحدة أو اثنتين.",
              "Few funders means the graph does not represent research funding in Egypt but one or two channels."] },
  run: function () {
    var tot = sumArr(PROJ.funders.map(function (x) { return x[1]; }));
    return { html: svgBars(PROJ.funders.slice(0, 7).map(function (x, i) {
          return { label: x[0].length > 30 ? x[0].slice(0, 29) + "…" : x[0], v: x[1], color: COLORS[i % COLORS.length], suffix: t("مشروع", "proj") };
        }), { dec: 0, ml: 300, aria: t("الممولون", "Funders") }) +
        figs([[t("عدد الممولين", "Funders"), String(PROJ.n_funders), "", "—"],
          [t("أعلى 3", "Top 3"), pct(topShare(PROJ.funders, 3), 1), "", "÷ " + fmt(tot)],
          [t("أعلى ممول", "Largest"), pct(topShare(PROJ.funders, 1), 1), "", "European Commission"],
          [t("سجلات مرتبطة بممول", "Records with a funder"), fmt(tot), t("من 435", "of 435"), "—"]]),
      f: "نصيب أعلى 3 = مجموع الثلاثة ÷ مجموع السجلات المرتبطة بممول × 100\n= " + fmt(sumArr(PROJ.funders.slice(0, 3).map(function (x) { return x[1]; }))) + " ÷ " + fmt(tot) + " = " + fmt(topShare(PROJ.funders, 3), 2) + "%",
      as: t("الممولون المسجلون في السجلات هم من أوبن إير، ومش قائمة بكل ممولي البحث في مصر. غياب صندوق وطني من القائمة معناه غيابه عن الرسم البياني.",
            "Funders are those recorded in the records by OpenAIRE, not a list of every research funder in Egypt. A national funder missing from the list is missing from the graph."),
      cn: t("الممولون " + PROJ.n_funders + " فقط، وأعلى ثلاثة واخدين " + pct(topShare(PROJ.funders, 3), 1) + " من السجلات. الرقم لا يوصف كتمويل بحث مصري، بل كتمويل مرتبط بمشاريع ظهرت في الرسم البياني.",
            "There are only " + PROJ.n_funders + " funders, and the top three hold " + pct(topShare(PROJ.funders, 3), 1) + " of records. This is not Egyptian research funding; it is the funding attached to projects that appear in the graph.") };
  }});

ana({ sec: "projects", inds: ["G"],
  t: ["الجهاز الأوروبي: 319 من 435", "The European Commission: 319 of 435"],
  s: ["نصيب المفوضية الأوروبية من سجلات المشاريع، ومقارنته بالباقي.", "The European Commission's share of project records, against all others."],
  ex: { what: ["بيقسم سجلات المفوضية الأوروبية على كل السجلات، ويطلع كم مرة تكبر باقي الممولين.",
               "It divides European Commission records by all records and gives how many times it exceeds all other funders together."],
        ana: ["زي ما تلاقي تسعة من كل عشرة موظفين جايين من وكالة واحدة: ده بيحدد شكل المؤسسة كلها.",
              "Like finding nine in ten staff came through one agency: that shapes the whole institution."],
        where: ["من سجلات المشاريع، اسم الصندوق في كل سجل.",
                "From the project records, the funder name in each record."],
        why: ["لو التمويل مرتبط بمصدر واحد، فالتغير في قواعد ذلك المصدر بيغيّر السلسلة كلها في سنة.",
              "Funding tied to one source means a rule change there moves the whole series within a year."] },
  run: function () {
    var ec = PROJ.funders.filter(function (x) { return x[0] === "European Commission"; })[0];
    var ecv = ec ? ec[1] : 0;
    var tot = sumArr(PROJ.funders.map(function (x) { return x[1]; }));
    return { html: figs([[t("المفوضية", "Commission"), fmt(ecv), t("مشروع", "projects"), "of " + fmt(tot)],
        [t("نصيبها", "Its share"), pct(pctOf(ecv, tot), 1), "", "EC ÷ all"],
        [t("الباقي", "Everyone else"), fmt(tot - ecv), t("مشروع", "projects"), "—"],
        [t("النسبة", "Ratio"), mult(ecv / (tot - ecv || 1)), "", "EC ÷ others"]]),
      f: "نصيب المفوضية = " + fmt(ecv) + " ÷ " + fmt(tot) + " × 100 = " + fmt(pctOf(ecv, tot), 2) + "%",
      as: t("النسبة محسوبة على السجلات المرتبطة بممول، ومش على الـ435 كلهم، لأن بعض السجلات بلا ممول مسجّل.",
            "The share is of records with a funder, not all 435, because some records carry no funder."),
      cn: t("المفوضية الأوروبية واخدة " + pct(pctOf(ecv, tot), 1) + " من السجلات المرتبطة بممول، أي " + mult(ecv / (tot - ecv || 1)) + " كل الممولين الآخرين. السلسلة المصرية للمشاريع هي في الواقع سلسلة مشاريع أوروبية تشترك فيها منظمات مصرية.",
            "The European Commission holds " + pct(pctOf(ecv, tot), 1) + " of funded records, " + mult(ecv / (tot - ecv || 1)) + " all other funders combined. Egypt's project series is in effect a series of European projects with Egyptian participation.") };
  }});

ana({ sec: "projects", inds: ["G"],
  t: ["المبالغ: 287 مشروعاً باليورو", "Amounts: 287 projects in euro"],
  s: ["عدد المشاريع بمبلغ مسجل، والمجموع، والمتوسط، والوسيط.", "How many projects carry a recorded amount, the total, the mean and the median."],
  ex: { what: ["بيجمع المبالغ المسجلة باليورو، ويطلع المتوسط والوسيط، ويقارن عدد المشاريع بمبلغ بعددها الكلي.",
               "It adds the recorded euro amounts, gives the mean and median, and compares how many projects carry an amount with the total."],
        ana: ["زي ما تحسب متوسط فاتورة في مطعم: لو فيه واحدة كبيرة، المتوسط بيطلع أعلى من اللي كل واحد بيدفعه فعلاً، والوسيط بيصحح ده.",
              "Like averaging a restaurant bill: one large table lifts the mean above what everyone actually pays, and the median corrects for it."],
        where: ["من سجلات المشاريع، حقل المبلغ والعملة في كل سجل.",
                "From the project records, the amount and currency fields of each record."],
        why: ["الفرق بين المتوسط والوسيط بيقول إذا كان المجموع محكوماً بمشروع واحد كبير.",
              "The gap between mean and median says whether one large project dominates the total."] },
  run: function () {
    var mean = PROJ.eur_total / (PROJ.eur_n || 1);
    var med = median(PROJ.eur_amounts);
    return { html: figs([[t("مشاريع بمبلغ باليورو", "Projects in euro"), fmt(PROJ.eur_n), t("من " + fmt(PROJ.total), "of " + fmt(PROJ.total)), "—"],
        [t("المجموع", "Total"), fmt(PROJ.eur_total / 1e6, 1), t("مليون يورو", "million EUR"), "—"],
        [t("المتوسط", "Mean"), fmt(mean / 1e6, 2), t("مليون يورو", "million EUR"), "—"],
        [t("الوسيط", "Median"), fmt(med / 1e6, 2), t("مليون يورو", "million EUR"), "—"],
        [t("المتوسط ÷ الوسيط", "Mean ÷ median"), mult(mean / med), "", "—"]]),
      f: "المتوسط = " + fmt(PROJ.eur_total, 0) + " ÷ " + fmt(PROJ.eur_n) + " = " + fmt(mean, 0) + " يورو\nالوسيط = " + fmt(med, 0) + " يورو",
      as: t("المبالغ المسجلة هي ميزانية المشروع كله، ومش نصيب مصر فيه. 135 مشروعاً بلا مبلغ مسجل أو بعملة غير اليورو مستبعدة من المجموع.",
            "Recorded amounts are whole-project budgets, not Egypt's share. 135 projects with no recorded amount or a non-euro currency are left out of the total."),
      cn: t("المتوسط " + fmt(mean / 1e6, 2) + " مليون يورو والوسيط " + fmt(med / 1e6, 2) + "، أي أن المتوسط " + mult(mean / med) + " الوسيط. المجموع محكوم بعدد قليل من المشاريع الكبيرة، ومش بمشروع نموذجي.",
            "The mean is " + fmt(mean / 1e6, 2) + " million euro and the median " + fmt(med / 1e6, 2) + ", so the mean is " + mult(mean / med) + " the median. A few large projects set the total, not the typical one.") };
  }});

ana({ sec: "projects", inds: ["G"],
  t: ["تركّز المبالغ: مشروع واحد يحكم المجموع", "Concentration of money: one project sets the total"],
  s: ["نصيب أكبر مشروع، وأعلى خمسة، من مجموع المبالغ باليورو.", "The largest project's share, and the top five's, of the euro total."],
  ex: { what: ["بيرتب المبالغ تنازلياً، ويطلع نصيب أكبر مشروع وأعلى خمسة من المجموع.",
               "It sorts the amounts high to low and gives the largest project's share and the top five's of the total."],
        ana: ["زي ما تلاقي ميزانية عيلة معظمها مصروف في بند واحد: أي تغير في البند ده بيقلب الميزانية.",
              "Like a household budget mostly spent on one item: a change there flips the budget."],
        where: ["من المبالغ المسجلة باليورو في سجلات المشاريع.",
                "From the recorded euro amounts in the project records."],
        why: ["التركّز العالي معناه أن مقارنة متوسطات التمويل بين الدول ممكن تتحرك بمشروع واحد.",
              "High concentration means average funding comparisons between countries can move on a single project."] },
  run: function () {
    var a = PROJ.eur_amounts, tot = sumArr(a);
    var top1 = pctOf(a[0], tot), top5 = pctOf(sumArr(a.slice(0, 5)), tot);
    return { html: figs([[t("أكبر مشروع", "Largest project"), fmt(a[0] / 1e6, 1), t("مليون يورو", "million EUR"), pct(top1, 1)],
        [t("أعلى 5", "Top 5"), fmt(sumArr(a.slice(0, 5)) / 1e6, 1), t("مليون يورو", "million EUR"), pct(top5, 1)],
        [t("المجموع", "Total"), fmt(tot / 1e6, 1), t("مليون يورو", "million EUR"), "—"],
        [t("عدد المشاريع", "Projects"), fmt(a.length), "", "—"]]),
      f: "نصيب أكبر مشروع = " + fmt(a[0], 0) + " ÷ " + fmt(tot, 0) + " × 100 = " + fmt(top1, 2) + "%\nأعلى 5 = " + fmt(sumArr(a.slice(0, 5)), 0) + " ÷ " + fmt(tot, 0) + " = " + fmt(top5, 2) + "%",
      as: t("المبالغ كما سجلتها المصادر، بدون تحقق من صحتها ولا تحويل للعملات الأخرى.",
            "Amounts are as the sources recorded them, without verification and without converting other currencies."),
      cn: t("مشروع واحد واخد " + pct(top1, 1) + " من كل المبالغ، وأعلى خمسة " + pct(top5, 1) + ". أي حديث عن «متوسط تمويل المشروع» في مصر هنا بيوصف مشروعاً واحداً كبيراً وليس نمطاً.",
            "One project holds " + pct(top1, 1) + " of all amounts and the top five hold " + pct(top5, 1) + ". Any talk of an average Egyptian project budget here describes one large project, not a pattern.") };
  }});

ana({ sec: "projects", inds: ["G"],
  t: ["المدد: وسيط ثلاث سنوات ونصف", "Durations: a median of three and a half years"],
  s: ["الوسيط والمتوسط، ونصيب المشاريع القصيرة والطويلة.", "The median and mean, and the share of short and long projects."],
  ex: { what: ["بيحسب مدة كل مشروع من تاريخ البداية للنهاية، ويطلع الوسيط والمتوسط، ونسبة المشاريع تحت سنتين وفوق خمس.",
               "It computes each project's length from start to end, then the median, the mean, and the share under two years and over five."],
        ana: ["زي ما تحسب مدة إيجار شقة: الوسيط بيقول المدة المعتادة، والمتوسط بيتأثر بالإيجارات الطويلة.",
              "Like measuring how long flats are rented: the median gives the usual length, the mean is pulled by long ones."],
        where: ["من تاريخي البداية والنهاية في كل سجل مشروع.",
                "From the start and end dates in each project record."],
        why: ["مدة المشروع بتحدد إذا كان التمويل بيبني قدرات ولا بيمول أنشطة قصيرة.",
              "Project length decides whether funding builds capacity or pays for short activities."] },
  run: function () {
    var short = PROJ.n_durations ? null : null;
    var dur = PROJ;
    var rows = [[t("الوسيط", "Median"), "num:" + fmt(dur.dur_median, 2) + " " + t("سنة", "years")],
      [t("المتوسط", "Mean"), "num:" + fmt(dur.dur_mean, 2) + " " + t("سنة", "years")],
      [t("عدد المشاريع بتاريخين", "Projects with both dates"), "num:" + fmt(dur.n_durations) + " / " + fmt(dur.total)]];
    return { html: tbl([t("القياس", "Measure"), t("القيمة", "Value")], rows) +
        figs([[t("الوسيط", "Median"), fmt(dur.dur_median, 2), t("سنة", "years"), "—"],
          [t("المتوسط", "Mean"), fmt(dur.dur_mean, 2), t("سنة", "years"), "—"],
          [t("الفرق", "Difference"), fmt(dur.dur_median - dur.dur_mean, 2), t("سنة", "years"), "—"],
          [t("بتاريخين", "With both dates"), fmt(dur.n_durations), t("من " + fmt(dur.total), "of " + fmt(dur.total)), "—"]]),
      f: "المدة = (تاريخ النهاية − تاريخ البداية) ÷ 365.25\nالوسيط = " + fmt(dur.dur_median, 2) + "   المتوسط = " + fmt(dur.dur_mean, 2),
      as: t("المدة محسوبة من التواريخ المسجلة كما هي، بدون تعديل لمدد التمديد غير المسجلة. " + fmt(PROJ.total - PROJ.n_durations) + " مشروعاً بلا تاريخين كاملين مستبعد.",
            "Lengths come from the recorded dates as they are, with no adjustment for unrecorded extensions. " + fmt(PROJ.total - PROJ.n_durations) + " projects without both dates are excluded."),
      cn: t("وسيط المدة " + fmt(dur.dur_median, 2) + " سنة، والمتوسط " + fmt(dur.dur_mean, 2) + ". المتوسط أقل من الوسيط، أي أن هناك مشاريع قصيرة كثيرة تسحب المتوسط لأسفل، والتمويل هنا أقرب لأنشطة محددة المدة من بناء قدرات طويل.",
            "The median length is " + fmt(dur.dur_median, 2) + " years and the mean " + fmt(dur.dur_mean, 2) + ". The mean sits below the median, so many short projects pull it down and the funding here looks closer to fixed-term activity than long capacity building.") };
  }});

ana({ sec: "projects", inds: ["G"],
  t: ["العملات: 13 مشروعاً بالجنيه الإسترليني", "Currencies: 13 projects in sterling"],
  s: ["توزيع المبالغ المسجلة على العملات، وعدد المشاريع بلا عملة.", "How recorded amounts split by currency, and how many projects have none."],
  ex: { what: ["بيعدّ المبالغ حسب العملة، ويطلع عدد المشاريع اللي مالهاش مبلغ أو عملة.",
               "It counts amounts by currency and gives the number of projects with no amount or currency."],
        ana: ["زي ما تجمع فواتير بعملات مختلفة وتلاقي نفسك مش قادر تجمعهم في رقم واحد قبل ما تحوّل.",
              "Like collecting bills in different currencies and finding you cannot add them before converting."],
        where: ["من حقل المبلغ والعملة في كل سجل مشروع.",
                "From the amount and currency fields in each project record."],
        why: ["أي مجموع باليورو لازم يقول إنه استبعد مبالغ بعملات أخرى، وإلا يبقى ناقصاً بصمت.",
              "Any euro total has to say it excluded other currencies, or it is silently short."] },
  run: function () {
    var c = PROJ.amount_currencies, keys = Object.keys(c);
    var rows = keys.map(function (k) { return [k === "none" ? t("بلا عملة", "no currency") : k, "num:" + fmt(c[k]), "num:" + pct(pctOf(c[k], sumArr(keys.map(function (x) { return c[x]; }))), 1)]; });
    return { html: tbl([t("العملة", "Currency"), t("عدد المشاريع", "Projects"), t("النصيب", "Share")], rows) +
        figs([[t("باليورو", "In euro"), fmt(c.EUR || 0), "", pct(pctOf(c.EUR || 0, PROJ.total), 1)],
          [t("بالإسترليني", "In sterling"), fmt(c.GBP || 0), "", pct(pctOf(c.GBP || 0, PROJ.total), 1)],
          [t("بلا مبلغ", "No amount"), fmt(PROJ.total - PROJ.n_with_amount), "", pct(pctOf(PROJ.total - PROJ.n_with_amount, PROJ.total), 1)]]),
      f: "النصيب = عدد المشاريع بالعملة ÷ 435 × 100\nEUR: " + fmt(c.EUR || 0) + " ÷ " + fmt(PROJ.total) + " = " + fmt(pctOf(c.EUR || 0, PROJ.total), 1) + "%",
      as: t("مفيش تحويل عملات في البرنامج. المبالغ بالإسترليني معروضة بعددها وبدون دمجها في مجموع اليورو.",
            "There is no currency conversion in the app. Sterling amounts are reported by count and never merged into the euro total."),
      cn: t(fmt(PROJ.total - PROJ.n_with_amount) + " مشروعاً بلا مبلغ مسجل، و" + fmt(c.GBP || 0) + " بالإسترليني. أي مجموع مالي في البرنامج مبني على " + fmt(c.EUR || 0) + " مشروعاً فقط، وده حد أقصى لما يمكن قوله.",
            fmt(PROJ.total - PROJ.n_with_amount) + " projects carry no recorded amount and " + fmt(c.GBP || 0) + " are in sterling. Any financial total here rests on " + fmt(c.EUR || 0) + " projects only, which is the ceiling of what can be said.") };
  }});

ana({ sec: "projects", inds: ["G", "P"],
  t: ["مشروع لكل كام منشور؟", "How many publications per project?"],
  s: ["نسبة المنشورات إلى المشاريع، ومقارنة عدد مشاريع مصر بعدد مشاريع تركيا.", "The publication-to-project ratio, and Egypt's project count against Türkiye's."],
  ex: { what: ["بيقسم منشورات مصر على عدد مشاريعها، ويقارن عدد مشاريعها بعدد مشاريع تركيا في نفس اللقطة.",
               "It divides Egypt's publications by its project count and compares its project count with Türkiye's in the same snapshot."],
        ana: ["زي ما تقارن عدد المنتجات بعدد خطوط الإنتاج: النسبة بتقول إذا كان الإنتاج جاي من خطوط قليلة ولا كثيرة.",
              "Like comparing output with production lines: the ratio says whether the output comes from few lines or many."],
        where: ["من عدد المشاريع المسجلة ومن سلسلة المنشورات في نفس اللقطة.",
                "From the recorded project count and the publication series in the same snapshot."],
        why: ["الرقم ده بيبين إن المشاريع في الرسم البياني مش هي مصدر الإنتاج البحثي المصري، وإنما جزء صغير موثق منه.",
              "This shows that the projects in the graph are not the source of Egypt's research output but a small documented part of it."] },
  run: function () {
    var p = val("P", "EG", 2025), g = PROJ.total;
    var ratio = p / g;
    return { html: figs([[t("منشورات 2025", "Publications 2025"), fmt(p), "", "P"],
        [t("مشاريع مسجلة", "Recorded projects"), fmt(g), "", "G"],
        [t("منشور لكل مشروع", "Publications per project"), fmt(ratio), "", "P ÷ G"],
        [t("مشاريع تركيا", "Türkiye's projects"), fmt(GCC.TR), "", "—"],
        [t("النسبة إلى تركيا", "Egypt ÷ Türkiye"), pct(pctOf(g, GCC.TR), 1), "", "—"]]),
      f: "منشور لكل مشروع = " + fmt(p) + " ÷ " + fmt(g) + " = " + fmt(ratio, 1) + "\nمشاريع مصر ÷ مشاريع تركيا = " + fmt(g) + " ÷ " + fmt(GCC.TR) + " = " + fmt(pctOf(g, GCC.TR), 2) + "%",
      as: t("المشاريع المسجلة مش كل المشاريع الممولة في مصر، والقسمة دي مش معدل إنتاجية. هي قياس لمدى تغطية الرسم البياني فقط.",
            "Recorded projects are not all funded projects in Egypt, and this division is not a productivity rate. It measures how much the graph covers."),
      cn: t("فيه " + fmt(ratio, 0) + " منشوراً لكل مشروع مسجل، ومشاريع مصر " + pct(pctOf(g, GCC.TR), 1) + " مشاريع تركيا. التغطية هي الفرق، مش الإنتاجية: مشاريع مصر في الرسم البياني قناة واحدة، ومشاريع تركيا تغطي صندوقها الوطني.",
            "There are " + fmt(ratio, 0) + " publications per recorded project, and Egypt's projects are " + pct(pctOf(g, GCC.TR), 1) + " of Türkiye's. The difference is coverage, not productivity: Egypt's projects come through one channel, while Türkiye's include its national funder.") };
  }});
