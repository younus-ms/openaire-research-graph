/* ============================================================================
   Section 11 — where the records come from (84–90)
   ========================================================================== */
sec("sources", "مصادر السجلات: التركّز", "Where the records come from");

ana({ sec: "sources", inds: ["P"],
  t: ["مصدر واحد يغذي معظم السجلات", "One source supplies most of the records"],
  s: ["نصيب أكبر مصدر، وأعلى عشرة مصادر، ومؤشر التركّز، في نافذة 2021–2025.", "The largest source's share, the top ten share, and the concentration index, in the 2021–2025 window."],
  ex: { what: ["بيرتب المصادر اللي جابت السجلات المصرية، ويطلع نصيب أكبر مصدر وأعلى عشرة، ويحسب مؤشر تركّز.",
               "It ranks the sources that supplied the Egyptian records, gives the largest and top-ten shares, and computes a concentration index."],
        ana: ["زي ما تعرف إن تسعة من كل عشرة أرقام في تقرير جايين من نفس المكتب: التقرير صح، لكنه مش مستقل.",
              "Like knowing nine in ten figures in a report came from one office: the report is correct but not independent."],
        where: ["من توزيع المصادر لمنشورات مصر في نافذة 2021–2025، طلب واحد.",
                "From the source facet for Egypt's publications in the 2021–2025 window, one request."],
        why: ["لو مصدر واحد مسيطر، فأي خطأ أو تأخر فيه بيتحول لخطأ في كل الأرقام، و«عدد المصادر» بيبقى شكل مش تنوع.",
              "If one source dominates, its errors or delays become errors in every figure, and a count of many sources becomes cosmetic."] },
  run: function () {
    var tot = sumArr(REPO.map(function (x) { return x[1]; }));
    var top1 = REPO[0][1], s1 = pctOf(top1, tot);
    return { html: figs([[t("عدد المصادر", "Sources listed"), String(REPO.length), "", "2021–2025"],
        [t("أكبر مصدر", "Largest source"), pct(s1, 1), "", "top1 ÷ total"],
        [t("أعلى 10 مصادر", "Top 10 sources"), pct(topShare(REPO, 10), 1), "", "top10 ÷ total"],
        [t("مؤشر التركّز", "Concentration"), fmt(hhi(REPO), 0), t("من 10000", "of 10,000"), "HHI"],
        [t("مجموع السجلات", "Records covered"), fmt(tot), t("سجل", "records"), "P"]]),
      f: "نصيب أكبر مصدر = " + fmt(top1) + " ÷ " + fmt(tot) + " × 100 = " + fmt(s1, 2) + "%\nHHI = Σ (نصيب المصدر)² = " + fmt(hhi(REPO), 0),
      as: t("معرّفات المصادر في الرد رموز غير مقروءة، فالبرنامج بيعرض الأنصبة بدون أسماء. القائمة نفسها محدودة بـ100 مصدر.",
            "Source identifiers in the answer are opaque codes, so the app reports shares without names. The list itself is capped at 100 sources."),
      cn: t("مصدر واحد بيوفر " + pct(s1, 1) + " من سجلات مصر، وأعلى عشرة " + pct(topShare(REPO, 10), 1) + ". الرقم المصري كله تقريباً بيمر من قناة واحدة، وده أهم من أي تفصيل عن المصادر نفسها.",
            "One source supplies " + pct(s1, 1) + " of Egypt's records and the top ten supply " + pct(topShare(REPO, 10), 1) + ". Almost the whole Egyptian count passes through a single channel, which matters more than any detail about the sources.") };
  }});

ana({ sec: "sources", inds: ["P"],
  t: ["عدد المصادر: مئة في القائمة", "How many sources: one hundred in the list"],
  s: ["أصغر مصدر في القائمة، ونصيبه، وعدد السجلات اللي بيضيفها القاع.", "The smallest source in the list, its share, and what the tail contributes."],
  ex: { what: ["بيقرا آخر عشرة مصادر في القائمة، ويطلع مجموع نصيبهم مقابل أعلى مصدر.",
               "It reads the last ten sources in the list and compares their combined share with the largest source."],
        ana: ["زي ما تلاقي مية متبرع، واحد فيهم بيدفع معظم المبلغ: العدد مش دليل على التوزيع.",
              "Like finding a hundred donors where one gives most of the money: the count is not evidence about the spread."],
        where: ["من نفس توزيع المصادر في نافذة 2021–2025.",
                "From the same source facet for the 2021–2025 window."],
        why: ["عدد المصادر بيتستخدم كدليل على التنوع، والرقم هنا بيقول إن الدليل ده ضعيف.",
              "A count of sources is used as evidence of diversity; the number here says that evidence is weak."] },
  run: function () {
    var tot = sumArr(REPO.map(function (x) { return x[1]; }));
    var tail = REPO.slice(-10), tailSum = sumArr(tail.map(function (x) { return x[1]; }));
    return { html: figs([[t("أكبر مصدر", "Largest"), fmt(REPO[0][1]), t("سجل", "records"), pct(pctOf(REPO[0][1], tot), 1)],
        [t("أصغر مصدر", "Smallest"), fmt(tail[tail.length - 1][1]), t("سجل", "records"), pct(pctOf(tail[tail.length - 1][1], tot), 4)],
        [t("آخر عشرة معاً", "Last ten together"), fmt(tailSum), t("سجل", "records"), pct(pctOf(tailSum, tot), 3)],
        [t("نسبة أكبر مصدر إلى آخر عشرة", "Largest ÷ last ten"), mult(REPO[0][1] / (tailSum || 1)), "", "—"]]),
      f: "نصيب آخر عشرة = " + fmt(tailSum) + " ÷ " + fmt(tot) + " × 100 = " + fmt(pctOf(tailSum, tot), 3) + "%\nأكبر مصدر ÷ آخر عشرة = " + fmt(REPO[0][1]) + " ÷ " + fmt(tailSum) + " = " + fmt(REPO[0][1] / (tailSum || 1), 0) + "×",
      as: t("القائمة محدودة بـ100، فمصادر تانية أصغر مش ظاهرة. القاع الحقيقي أطول من اللي في القائمة.",
            "The list is capped at 100, so smaller sources are invisible. The real tail is longer than the one shown."),
      cn: t("أكبر مصدر بيضيف " + mult(REPO[0][1] / (tailSum || 1)) + " آخر عشرة مصادر معاً. وجود مئة مصدر في القائمة مايعنيش توزيعاً واسعاً.",
            "The largest source contributes " + mult(REPO[0][1] / (tailSum || 1)) + " the last ten sources combined. A hundred sources in the list does not mean a wide spread.") };
  }});

ana({ sec: "sources", inds: ["D"],
  t: ["مصادر البيانات: تركّز أعلى", "Dataset sources: even more concentrated"],
  s: ["نصيب أكبر مصدر لسجلات البيانات، وعدد المصادر، مقابل المنشورات.", "The largest dataset source's share, the source count, and the comparison with publications."],
  ex: { what: ["بيعمل نفس حساب التركّز على سجلات البيانات، ويقارنه بالمنشورات.",
               "It repeats the concentration calculation on dataset records and compares it with publications."],
        ana: ["زي ما تلاقي كل فواتيرك من محل واحد: مريح، وهش في نفس الوقت.",
              "Like having all your bills from one shop: convenient and fragile at once."],
        where: ["من توزيع المصادر لسجلات البيانات في نافذة 2021–2025.",
                "From the source facet for dataset records in the 2021–2025 window."],
        why: ["البيانات ممكن تكون صورة مشوهة عن الواقع لو مصدر واحد بيصنعها.",
              "Dataset records can be a distorted picture of reality when a single source produces them."] },
  run: function () {
    var tot = sumArr(REPOD.map(function (x) { return x[1]; }));
    var s1 = pctOf(REPOD[0][1], tot);
    var ptot = sumArr(REPO.map(function (x) { return x[1]; }));
    return { html: figs([[t("عدد مصادر البيانات", "Dataset sources"), String(REPOD.length), "", "2021–2025"],
        [t("أكبر مصدر بيانات", "Largest dataset source"), pct(s1, 1), "", "top1 ÷ total"],
        [t("التركّز", "Concentration"), fmt(hhi(REPOD), 0), t("من 10000", "of 10,000"), "HHI"],
        [t("تركّز المنشورات", "Publication concentration"), fmt(hhi(REPO), 0), t("من 10000", "of 10,000"), "HHI"]]),
      f: "نصيب أكبر مصدر = " + fmt(REPOD[0][1]) + " ÷ " + fmt(tot) + " × 100 = " + fmt(s1, 2) + "%\nHHI بيانات = " + fmt(hhi(REPOD), 0) + " مقابل " + fmt(hhi(REPO), 0) + " للمنشورات",
      as: t("عدد سجلات البيانات أصغر بكثير، فتركّزها بيتأثر بعدد قليل من السجلات أكثر من تركّز المنشورات.",
            "Dataset records are far fewer, so their concentration is more sensitive to a handful of records than publication concentration."),
      cn: t("بيانات مصر في الرسم البياني جاية من " + REPOD.length + " مصدراً، وأكبرها واخد " + pct(s1, 1) + ". تحليل البيانات هنا بيوصف مصدراً واحداً تقريباً، ولازم يتقرا كده.",
            "Egypt's dataset records come from " + REPOD.length + " sources and the largest holds " + pct(s1, 1) + ". The dataset analysis here describes essentially one source and has to be read that way.") };
  }});

ana({ sec: "sources", inds: ["P"],
  t: ["برامج التمويل: أوروبا في المقدمة", "Funding programmes: Europe first"],
  s: ["أنصبة أكبر برامج التمويل المرتبطة بالسجلات المصرية.", "Shares of the largest funding programmes linked to Egyptian records."],
  ex: { what: ["بيجمع السجلات المرتبطة بكل برنامج تمويل، ويطلع أنصبة أكبر ثلاثة، ومجموع البرامج الأوروبية.",
               "It totals the records linked to each funding programme and gives the shares of the top three and the European programmes together."],
        ana: ["زي ما تعرف إن أغلب تمويل مشروعك جاي من جهة واحدة: ده بيحدد أولوياتك أكتر من أي كلام عن التنوع.",
              "Like knowing most of a project's money comes from one funder: that sets your priorities more than any talk of diversity."],
        where: ["من توزيع برامج التمويل للسجلات المصرية، طلب واحد على كل السنوات.",
                "From the funding-stream facet for Egyptian records, one request across all years."],
        why: ["لو التمويل المرتبط بالإنتاج مركز في برامج أوروبية، فالتغير في سياسة تلك البرامج بيظهر في الأرقام المصرية بعد سنة أو سنتين.",
              "If the funding linked to output sits in European programmes, a policy change there shows up in Egyptian figures a year or two later."] },
  run: function () {
    var tot = sumArr(FST.map(function (x) { return x[1]; }));
    var eu = FST.filter(function (x) { return ["H2020", "HE", "FP7", "Horizon 2020", "Horizon Europe"].indexOf(x[0]) >= 0; });
    var euSum = sumArr(eu.map(function (x) { return x[1]; }));
    return { html: svgBars(FST.slice(0, 8).map(function (x, i) {
          return { label: x[0].length > 28 ? x[0].slice(0, 27) + "…" : x[0], v: x[1], color: COLORS[i % COLORS.length], suffix: t("سجل", "rec") };
        }), { dec: 0, ml: 240, aria: t("برامج التمويل", "Funding programmes") }) +
        figs([[t("H2020", "H2020"), fmt(getIn(Object.fromEntries(FST), "H2020") || 0), t("سجل", "records"), "fstream"],
          [t("FP7", "FP7"), fmt(getIn(Object.fromEntries(FST), "FP7") || 0), t("سجل", "records"), "fstream"],
          [t("HE", "HE"), fmt(getIn(Object.fromEntries(FST), "HE") || 0), t("سجل", "records"), "fstream"],
          [t("البرامج الأوروبية معاً", "European programmes together"), pct(pctOf(euSum, tot), 1), "", "÷ كل السجلات المرتبطة"]]),
      f: "نصيب = سجلات البرنامج ÷ مجموع السجلات المرتبطة ببرنامج × 100\nأوروبا: " + fmt(euSum) + " ÷ " + fmt(tot) + " = " + fmt(pctOf(euSum, tot), 2) + "%",
      as: t("السجل ممكن يكون مرتبطاً بأكثر من برنامج، فالمجموع أكبر من عدد السجلات، والأنصبة على الروابط لا على السجلات.",
            "A record can be linked to more than one programme, so the total exceeds the record count and shares are of links, not records."),
      cn: t("البرامج الأوروبية الثلاثة معاً واخدة " + pct(pctOf(euSum, tot), 1) + " من كل الروابط، وH2020 لوحده " + pct(pctOf(getIn(Object.fromEntries(FST), "H2020") || 0, tot), 1) + ". التمويل المرتبط بالإنتاج المصري أوروبي الطابع بالأساس.",
            "The three European programmes together hold " + pct(pctOf(euSum, tot), 1) + " of all links, with H2020 alone at " + pct(pctOf(getIn(Object.fromEntries(FST), "H2020") || 0, tot), 1) + ". The funding linked to Egyptian output is mainly European.") };
  }});

ana({ sec: "sources", inds: ["P"],
  t: ["المعاهد الأمريكية: حضور ثانٍ", "The American institutes: a second presence"],
  s: ["مجموع أنصبة المعاهد الوطنية الأمريكية المرتبطة بالسجلات المصرية.", "The combined share of the American national institutes linked to Egyptian records."],
  ex: { what: ["بيجمع كل البرامج اللي اسمها معهد وطني أمريكي، ويطلع نصيبها مجتمعة، ويقارنها بالبرامج الأوروبية.",
               "It adds every programme whose name is an American national institute, gives their combined share, and compares it with the European programmes."],
        ana: ["زي ما تلاقي مصاريفك جاية من ثلاث مصادر صغيرة كل واحدة بتحسبها لوحدها: مجموعهم بيبان أهم من أي واحدة.",
              "Like finding your spending comes from three small sources you count separately: together they matter more than any one."],
        where: ["من توزيع برامج التمويل، وتجميع الأسماء اللي بتبدأ بـNATIONAL.",
                "From the funding-stream facet, grouping the names that begin with NATIONAL."],
        why: ["التجميع بيكشف تمويلاً حقيقياً كان مخفي في عشرات البنود الصغيرة.",
              "Grouping exposes real funding hidden across dozens of small lines."] },
  run: function () {
    var tot = sumArr(FST.map(function (x) { return x[1]; }));
    var nih = FST.filter(function (x) { return /^NATIONAL/i.test(x[0]); });
    var nihSum = sumArr(nih.map(function (x) { return x[1]; }));
    var eu = FST.filter(function (x) { return ["H2020", "HE", "FP7"].indexOf(x[0]) >= 0; });
    var euSum = sumArr(eu.map(function (x) { return x[1]; }));
    return { html: figs([[t("عدد معاهد أمريكية في القائمة", "American institutes listed"), String(nih.length), "", "fstream"],
        [t("مجموعها", "Combined"), fmt(nihSum), t("سجل", "records"), pct(pctOf(nihSum, tot), 1)],
        [t("البرامج الأوروبية", "European programmes"), fmt(euSum), t("سجل", "records"), pct(pctOf(euSum, tot), 1)],
        [t("النسبة بينهما", "Ratio"), mult(euSum / (nihSum || 1)), "", "EU ÷ US"]]),
      f: "مجموع المعاهد = Σ سجلات الأسماء التي تبدأ بـNATIONAL = " + fmt(nihSum) + " = " + fmt(pctOf(nihSum, tot), 2) + "% من الروابط",
      as: t("التجميع مبني على اسم البرنامج كما ترجعه الواجهة، وممكن يكون فيه اسم معهد غير أمريكي بنفس الصيغة.",
            "The grouping is based on the programme name as the API returns it, and a non-American institute could share the pattern."),
      cn: t("المعاهد الأمريكية مجتمعة " + pct(pctOf(nihSum, tot), 1) + " من الروابط، أي " + mult(euSum / (nihSum || 1)) + " البرامج الأوروبية. التمويل المرتبط بالإنتاج المصري مش أوروبي فقط، لكنه أوروبي بالأساس.",
            "The American institutes together hold " + pct(pctOf(nihSum, tot), 1) + " of links, " + mult(euSum / (nihSum || 1)) + " the European programmes. The funding linked to Egyptian output is not only European, but mainly so.") };
  }});

ana({ sec: "sources", inds: ["P"],
  t: ["أعلى عشرة برامج: نصيبهم مجتمعين", "The top ten programmes together"],
  s: ["نصيب أعلى عشرة برامج تمويل من كل الروابط، ومؤشر التركّز.", "The top ten programmes' share of all links, and the concentration index."],
  ex: { what: ["بيجمع أنصبة أعلى عشرة برامج، ويحسب مؤشر تركّز على كل البرامج.",
               "It adds the top ten programmes' shares and computes a concentration index over all programmes."],
        ana: ["زي ما تعدّ بساتين في قرية وتلاقي عشرة منهم بيملكوا أغلب الأرض.",
              "Like counting orchards in a village and finding ten of them own most of the land."],
        where: ["من توزيع برامج التمويل، والقائمة محدودة بـ100 برنامج.",
                "From the funding-stream facet, with the list capped at 100 programmes."],
        why: ["لو التركّز عالي، فأي تغير في برنامج واحد بيبان في الإحصاء الوطني كأنه تغير عام.",
              "High concentration means a change in one programme shows up in national statistics as a general change."] },
  run: function () {
    var tot = sumArr(FST.map(function (x) { return x[1]; }));
    return { html: figs([[t("أعلى 10", "Top 10"), pct(topShare(FST, 10), 1), "", "fstream"],
        [t("أعلى 3", "Top 3"), pct(topShare(FST, 3), 1), "", "fstream"],
        [t("مؤشر التركّز", "Concentration"), fmt(hhi(FST), 0), t("من 10000", "of 10,000"), "HHI"],
        [t("عدد البرامج في القائمة", "Programmes listed"), String(FST.length), "", "fstream"]]),
      f: "top10 = مجموع أنصبة أعلى عشرة برامج = " + fmt(topShare(FST, 10), 2) + "%\nHHI = " + fmt(hhi(FST), 0),
      as: t("القائمة محدودة، فالتركّز الحقيقي أعلى من المحسوب هنا.",
            "The list is capped, so true concentration is higher than computed here."),
      cn: t("أعلى عشرة برامج واخدين " + pct(topShare(FST, 10), 1) + " من الروابط، والتركّز " + fmt(hhi(FST), 0) + " من 10000. ده تركّز متوسط إلى عالٍ: التمويل المرتبط بالإنتاج المصري مش موزع على برامج كثيرة بالتساوي.",
            "The top ten programmes hold " + pct(topShare(FST, 10), 1) + " of links, with a concentration of " + fmt(hhi(FST), 0) + " of 10,000. That is medium to high: the funding linked to Egyptian output is not spread evenly across many programmes.") };
  }});

ana({ sec: "sources", inds: ["P", "D"],
  t: ["تركّز المصادر مقابل تركّز التمويل", "Source concentration against funding concentration"],
  s: ["مؤشر التركّز للمصادر والبرامج، ونصيب الأكبر في كل منهما.", "The concentration index for sources and for programmes, and the largest share in each."],
  ex: { what: ["بيحسب مؤشر تركّز واحد للمصادر وواحد لبرامج التمويل، ويقارنهما.",
               "It computes one concentration index for sources and one for funding programmes, then compares them."],
        ana: ["زي ما تقارن تركّز مورديك بتركّز عملائك: الاتنين مخاطر، لكن من جهتين مختلفتين.",
              "Like comparing how concentrated your suppliers are with how concentrated your customers are: both are risks, from different sides."],
        where: ["من توزيع المصادر وتوزيع برامج التمويل، كل واحد طلب مستقل.",
                "From the source facet and the funding-stream facet, one request each."],
        why: ["المصدر بيتحكم في وصول الرقم، والتمويل بيتحكم في وجود البحث أصلاً. المخاطرة مختلفة.",
              "The source controls whether a number arrives; the funder controls whether the research exists. Different risks."] },
  run: function () {
    var sTot = sumArr(REPO.map(function (x) { return x[1]; }));
    var fTot = sumArr(FST.map(function (x) { return x[1]; }));
    return { html: figs([[t("تركّز المصادر", "Source concentration"), fmt(hhi(REPO), 0), t("من 10000", "of 10,000"), "HHI"],
        [t("تركّز التمويل", "Funding concentration"), fmt(hhi(FST), 0), t("من 10000", "of 10,000"), "HHI"],
        [t("أكبر مصدر", "Largest source"), pct(pctOf(REPO[0][1], sTot), 1), "", "top1"],
        [t("أكبر برنامج", "Largest programme"), pct(pctOf(FST[0][1], fTot), 1), "", "top1"]]),
      f: "HHI المصادر = " + fmt(hhi(REPO), 0) + "\nHHI التمويل = " + fmt(hhi(FST), 0) + "\nالنسبة = " + fmt(hhi(REPO) / (hhi(FST) || 1), 1) + "×",
      as: t("المؤشران محسوبان على قائمتين مختلفتي الطول (100 مصدر و100 برنامج)، والمقارنة بينهما ترتيبية فقط.",
            "The two indices are computed on lists of different composition (100 sources, 100 programmes), so the comparison is ordinal only."),
      cn: t("تركّز المصادر " + mult(hhi(REPO) / (hhi(FST) || 1)) + " تركّز التمويل. وصول الرقم أكتر هشاشة من وجود البحث نفسه: لو المصدر تعطّل، الرقم يختفي والبحث يفضل موجوداً.",
            "Source concentration is " + mult(hhi(REPO) / (hhi(FST) || 1)) + " funding concentration. The arrival of a number is more fragile than the research itself: if the source fails, the number disappears while the work remains.") };
  }});
