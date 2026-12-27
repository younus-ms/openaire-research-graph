sec("output", "الإنتاج البحثي عبر الزمن", "Output over time");

ana({ sec: "output", inds: ["P"],
  t: ["منشورات مصر: من كام لكام", "Egypt's publications: from where to where"],
  s: ["أول رقم في 2010 وآخر رقم في 2025، والفرق، ومعدل النمو السنوي المركب.", "The 2010 and 2025 values, the change, and the compound annual growth rate."],
  ex: { what: ["بيحسب الفرق بين أول سنة وآخر سنة في السلسلة، ويحوّله لمعدل نمو سنوي مركب، وهو المعدل الثابت اللي لو اتطبق كل سنة كان هيوصل لنفس النتيجة.",
               "It computes the difference between the first and last year and turns it into a compound annual growth rate: the constant yearly rate that would produce the same end point."],
        ana: ["زي فايدة مركبة على حساب بنك: لو رصيدك كبر من 100 لـ637 في 15 سنة، معدل النمو السنوي هو الرقم اللي لو طبّقته كل سنة توصل لنفس النتيجة.",
              "Like compound interest: if a balance grows from 100 to 637 in 15 years, the annual rate is the number that, applied every year, lands on the same result."],
        why: ["المعدل السنوي بيخليك تقارن فترات مختلفة الطول، وهو الأساس لكل إسقاط في البرنامج.",
              "A yearly rate lets you compare periods of different lengths, and it is the base of every projection here."] },
  run: function () {
    var c = chg("P", "EG", 2010, 2025);
    return { html: figs([[t("في " + c.y0, "In " + c.y0), fmt(c.a), t("منشور", "publications"), "P · " + c.y0],
        [t("في " + c.y1, "In " + c.y1), fmt(c.b), t("منشور", "publications"), "P · " + c.y1],
        [t("الفرق", "Change"), sgn(c.d), t("منشور", "publications"), c.y0 + "→" + c.y1],
        [t("مرات", "Multiple"), mult(c.b / c.a), "", "P(" + c.y1 + ") ÷ P(" + c.y0 + ")"],
        [t("معدل سنوي مركب", "CAGR"), pct(c.cagr * 100, 1), t("في السنة", "per year"), "—"]]),
      f: "CAGR = (P(" + c.y1 + ") ÷ P(" + c.y0 + "))^(1 ÷ (" + c.y1 + " − " + c.y0 + ")) − 1\n     = (" + fmt(c.b) + " ÷ " + fmt(c.a) + ")^(1/15) − 1 = " + fmt(c.cagr * 100, 2) + "%",
      as: t("الرقمين عدّ سجلات من نفس المصدر بنفس الفلتر. المعدل المركب بيفترض نمو ثابت، ومش معناه إن النمو كان متساوي كل سنة.",
            "Both numbers are record counts from the same source with the same filter. The compound rate assumes steady growth; it does not mean growth was even each year."),
      cn: t("منشورات مصر زادت " + fmt(c.b / c.a, 1) + " مرة في 15 سنة، بمعدل " + pct(c.cagr * 100, 1) + " سنوياً. ده نمو حقيقي في العدّ، ومش دليل لوحده على تحسن في الجودة.",
            "Egypt's publications grew " + fmt(c.b / c.a, 1) + " times in 15 years, " + pct(c.cagr * 100, 1) + " a year. That is real growth in the count, and not by itself evidence of better quality.") };
  }});

ana({ sec: "output", inds: ["P"],
  t: ["أسرع سنة وأبطأ سنة", "The fastest and slowest year"],
  s: ["أكبر زيادة سنوية، وأكبر هبوط سنوي، ومتوسط التغير.", "The largest yearly rise, the largest yearly fall, and the average change."],
  ex: { what: ["بيحسب الفرق بين كل سنة واللي قبلها، ويطلع أكبر زيادة وأكبر هبوط ومتوسطهم.",
               "It computes the difference between each year and the one before, then reports the largest rise, the largest fall and their average."],
        ana: ["زي ما تبص على رسم القلب: مش بس المعدل، لكن كمان أكبر هبطة فيه ومتى حصلت.",
              "Like reading a heart trace: not only the average rate, but the deepest dip and when it happened."],
        why: ["السنة اللي فيها هبوط حاد تستاهل سؤال. الرقم لوحده مايجاوبش، لكنه بيقولك فين تسأل.",
              "A year with a sharp fall deserves a question. The number alone will not answer it, but it tells you where to ask."] },
  run: function () {
    var ys = years("P", "EG"), best = null, worst = null, ds = [];
    ys.forEach(function (y) {
      var p = val("P", "EG", y - 1); if (p === null) return;
      var d = val("P", "EG", y) - p; ds.push(d);
      if (!best || d > best.d) best = { y: y, d: d, from: p, to: val("P", "EG", y) };
      if (!worst || d < worst.d) worst = { y: y, d: d, from: p, to: val("P", "EG", y) };
    });
    var avg = ds.reduce(function (a, b) { return a + b; }, 0) / ds.length;
    return { html: figs([[t("أكبر زيادة", "Largest rise"), sgn(best.d), t("منشور", "publications"), t("من " + (best.y - 1) + " إلى " + best.y, "from " + (best.y - 1) + " to " + best.y)],
        [t("أكبر هبوط", "Largest fall"), sgn(worst.d), t("منشور", "publications"), t("من " + (worst.y - 1) + " إلى " + worst.y, "from " + (worst.y - 1) + " to " + worst.y)],
        [t("متوسط التغير", "Average change"), sgn(avg), t("منشور/سنة", "publications/year"), t(String(ds.length) + " " + t("سنة", "years"), String(ds.length) + " years")]]),
      f: "Δ(y) = P(y) − P(y−1)\nmax Δ = " + fmt(best.d) + " (" + best.y + ")\nmin Δ = " + fmt(worst.d) + " (" + worst.y + ")\nmean Δ = " + fmt(avg, 1),
      as: t("كل القيم منشورة سنة بسنة، ومفيش أي ملء. التفسير (سياسة نشر، تغطية قواعد بيانات، وباء) مش محسوب هنا.",
            "All values are published year by year with no filling. The explanation (publishing policy, database coverage, a pandemic) is not computed here."),
      cn: t("السلسلة مش خط مستقيم: أكبر زيادة " + fmt(best.d) + " في " + best.y + "، وأكبر هبوط " + fmt(Math.abs(worst.d)) + " في " + worst.y + ". المتوسط " + fmt(avg, 0) + " منشوراً في السنة.",
            "The series is not a straight line: the largest rise was " + fmt(best.d) + " in " + best.y + " and the largest fall " + fmt(Math.abs(worst.d)) + " in " + worst.y + ". The average is " + fmt(avg, 0) + " publications a year.") };
  }});

ana({ sec: "output", inds: ["P"],
  t: ["كام سنة عشان العدد يتضاعف؟", "How many years to double?"],
  s: ["زمن التضاعف المحسوب من معدل النمو 2010–2025.", "The doubling time computed from the 2010–2025 growth rate."],
  ex: { what: ["بيحوّل معدل النمو السنوي لعدد سنين: لو العدد بيكبر بنفس المعدل، بعد كام سنة يبقى الضعف؟",
               "It turns the yearly growth rate into a number of years: at that rate, how long until the count doubles?"],
        ana: ["زي ما تسأل: لو مدخراتك بتزيد 12% في السنة، امتى تبقى الضعف؟ الحساب نفسه بينطبق على أي حاجة بتكبر بنسبة ثابتة.",
              "Like asking how long savings growing 12% a year take to double. The same arithmetic applies to anything growing at a constant rate."],
        why: ["زمن التضاعف أسهل في الفهم من نسبة، وبيخليك تحكم إذا كان النمو سريع ولا بطيء بالنسبة لعمر مشروع أو خطة.",
              "Doubling time is easier to grasp than a percentage, and it lets you judge whether growth is fast or slow against a project or plan horizon."] },
  run: function () {
    var c = chg("P", "EG", 2010, 2025);
    var t2 = Math.log(2) / Math.log(1 + c.cagr);
    return { html: figs([[t("معدل النمو", "Growth rate"), pct(c.cagr * 100, 1), t("في السنة", "per year"), "P · 2010–2025"],
        [t("زمن التضاعف", "Doubling time"), fmt(t2, 1), t("سنة", "years"), t("محسوب", "computed")],
        [t("العدد في 2025", "Count in 2025"), fmt(c.b), t("منشور", "publications"), "P · 2025"],
        [t("لو استمر: 2050", "If it continues: 2050"), fmt(c.b * Math.pow(1 + c.cagr, 25)), t("منشور", "publications"), t("إسقاط", "projection")]]),
      f: "doubling = ln(2) ÷ ln(1 + g)\n         = 0.6931 ÷ ln(1 + " + fmt(c.cagr, 4) + ") = " + fmt(t2, 2) + " years\n2050 = " + fmt(c.b) + " × (1 + " + fmt(c.cagr, 4) + ")^25",
      as: t("الحساب بيفترض استمرار نفس المعدل 25 سنة، وده افتراض قوي جداً. الرقم بتاع 2050 إسقاط حسابي ومش منشور من أوبن إير.",
            "The calculation assumes the same rate for 25 years, which is a strong assumption. The 2050 figure is arithmetic, not an OpenAIRE publication."),
      cn: t("بالمعدل الحالي العدد بيتضاعف كل " + fmt(t2, 1) + " سنة تقريباً. أي تغيير في سياسة النشر أو في تغطية الرسم البياني بيغيّر الرقم ده.",
            "At the current rate the count doubles about every " + fmt(t2, 1) + " years. Any change in publishing policy or in the graph's coverage changes that number.") };
  }});

ana({ sec: "output", inds: ["P"],
  t: ["ثلاث فترات من خمس سنين", "Three five-year periods"],
  s: ["2010–2015 و2015–2020 و2020–2025: النمو في كل فترة على حدة.", "2010–2015, 2015–2020 and 2020–2025: growth in each period separately."],
  ex: { what: ["بيقسم السلسلة لثلاث فترات متساوية ويحسب النمو في كل واحدة، عشان يشوف إذا كان النمو بيبطأ ولا بيسرّع.",
               "It splits the series into three equal periods and computes growth in each, to see whether growth is slowing or accelerating."],
        ana: ["زي ما تقيس سرعة عربية في ثلاث دقايق متتالية: المتوسط العام ممكن يخبي إن السرعة بتزيد في الآخر.",
              "Like measuring a car's speed in three consecutive minutes: the overall average can hide that it is speeding up at the end."],
        why: ["لو النمو كله حصل في أول فترة وبعدها وقف، ده معنى مختلف تماماً عن نمو مستمر.",
              "If all the growth happened early and then stopped, that means something completely different from steady growth."] },
  run: function () {
    var per = [[2010, 2015], [2015, 2020], [2020, 2025]].map(function (p) {
      var c = chg("P", "EG", p[0], p[1]);
      return { p: p, c: c, g: c.ok && c.a > 0 ? Math.pow(c.b / c.a, 1 / c.n) - 1 : null };
    });
    return { html: figs(per.map(function (x) {
        return [x.p[0] + "→" + x.p[1], x.g === null ? "—" : pct(x.g * 100, 1), t("في السنة", "per year"),
          fmt(x.c.a) + " → " + fmt(x.c.b)];
      })),
      f: per.map(function (x) { return "g(" + x.p[0] + "–" + x.p[1] + ") = (" + fmt(x.c.b) + " ÷ " + fmt(x.c.a) + ")^(1/5) − 1 = " + fmt(x.g * 100, 2) + "%"; }).join("\n"),
      as: t("نفس المصدر ونفس الفلتر في الفترات الثلاث. الفترات خمس سنين بالظبط عشان المقارنة تبقى عادلة.",
            "Same source and filter in all three periods. Each period is exactly five years so the comparison is fair."),
      cn: t("النمو في 2010–2015 كان " + pct(per[0].g * 100, 1) + " سنوياً، وفي 2015–2020 " + pct(per[1].g * 100, 1) + "، وفي 2020–2025 " + pct(per[2].g * 100, 1) +
            ". " + (per[2].g < per[1].g ? "النمو بيبطأ في الفترة الأخيرة." : "النمو مستمر أو متسارع في الفترة الأخيرة."),
            "Growth was " + pct(per[0].g * 100, 1) + " a year in 2010–2015, " + pct(per[1].g * 100, 1) + " in 2015–2020 and " + pct(per[2].g * 100, 1) +
            " in 2020–2025. " + (per[2].g < per[1].g ? "Growth is slowing in the latest period." : "Growth is steady or accelerating in the latest period.")) };
  }});

ana({ sec: "output", inds: ["P"],
  t: ["مؤشر 2010 = 100", "Index, 2010 = 100"],
  s: ["كل سنة كنسبة من 2010، عشان تشوف حجم التراكم.", "Each year as a percentage of 2010, to show accumulated growth."],
  ex: { what: ["بيحول كل سنة لنسبة من قيمة 2010، فتبقى 2010 = 100 وأي سنة بعدها بتقول كام مرة كبرت.",
               "It turns each year into a share of the 2010 value, so 2010 = 100 and every later year says how many times bigger it is."],
        ana: ["زي ما تحوّل الأسعار لمؤشر تضخم: الأساس 100، والرقم بعد كده بيقول غلا ولا رخص من غير ما تشوف الجنيه.",
              "Like a price index: the base is 100, and later numbers say more expensive or cheaper without you reading the currency."],
        why: ["بيخلي مقارنة مصر بدولة تانية أسهل: كل واحدة بتبدأ من 100، فالفرق في السرعة يبان مش الفرق في الحجم.",
              "It makes comparing Egypt with another country easier: each starts at 100, so the difference you see is speed, not size."] },
  run: function () {
    var base = val("P", "EG", 2010);
    var pts = [2010, 2015, 2020, 2025].map(function (y) { return { y: y, v: (val("P", "EG", y) / base) * 100 }; });
    return { html: figs(pts.map(function (p) { return ["Index " + p.y, fmt(p.v, 0), "", "P · " + p.y + " ÷ P · 2010 × 100"]; })),
      f: "index(y) = P(y) ÷ P(2010) × 100\nindex(2025) = " + fmt(val("P", "EG", 2025)) + " ÷ " + fmt(base) + " × 100 = " + fmt(pts[3].v, 1),
      as: t("الأساس 2010 لأنه أول سنة في اللقطة. لو غيرت الأساس، الأرقام كلها تتغير والنسب بين السنين تفضل زي ما هي.",
            "2010 is the base because it is the first year in the snapshot. Change the base and every number changes while the ratios between years stay the same."),
      cn: t("بحلول 2025 الإنتاج بقى " + fmt(pts[3].v, 0) + "% من مستوى 2010. النمو مش خطي: من 2010 لـ2015 وصل " + fmt(pts[1].v, 0) + "، ومن 2015 لـ2020 " + fmt(pts[2].v, 0) + ".",
            "By 2025 output stood at " + fmt(pts[3].v, 0) + "% of the 2010 level. Growth is not linear: 2015 reached " + fmt(pts[1].v, 0) + " and 2020 " + fmt(pts[2].v, 0) + ".") };
  }});

ana({ sec: "output", inds: ["P", "WP"],
  t: ["نصيب مصر من منشورات العالم", "Egypt's share of world publications"],
  s: ["2010 مقابل 2025، والنصيب في كل سنة.", "2010 against 2025, and the share in every year."],
  ex: { what: ["بيقسم منشورات مصر على منشورات العالم في نفس السنة. الناتج نسبة صغيرة، لكن اتجاهها هو اللي يهم.",
               "It divides Egypt's publications by world publications in the same year. The result is a small percentage, and its direction is what matters."],
        ana: ["زي نصيبك من كيكة بتكبر: لو الكيكة كبرت الضعف ونصيبك كبر الضعف برضه، إنت مكسبتش حصة.",
              "Like your slice of a growing cake: if the cake doubles and your slice doubles too, you gained no share."],
        why: ["النمو المطلق مضلل. لو العالم كله بينشر أكتر، رقم مصر لوحده مايقولش إذا كانت مكسبتش أرض ولا لأ.",
              "Absolute growth is misleading. If the whole world publishes more, Egypt's number alone cannot say whether it gained ground."] },
  run: function () {
    var ys = years("P", "EG"), rows = [], first = null, last = null;
    ys.forEach(function (y) {
      var w = val("WP", "WORLD", y); if (!w) return;
      var s = (val("P", "EG", y) / w) * 100;
      if (!first) first = { y: y, s: s, p: val("P", "EG", y), w: w };
      last = { y: y, s: s, p: val("P", "EG", y), w: w };
    });
    return { html: figs([[t("النصيب في " + first.y, "Share in " + first.y), pct(first.s, 2), "", fmt(first.p) + " ÷ " + fmt(first.w)],
        [t("النصيب في " + last.y, "Share in " + last.y), pct(last.s, 2), "", fmt(last.p) + " ÷ " + fmt(last.w)],
        [t("مرات النمو", "Growth in share"), mult(last.s / first.s), "", "—"],
        [t("الفرق", "Difference"), sgn((last.s - first.s) * 100, 3), t("نقطة مئوية", "pp"), "—"]]),
      f: "share(y) = P_EG(y) ÷ P_world(y) × 100\nshare(" + last.y + ") = " + fmt(last.p) + " ÷ " + fmt(last.w) + " × 100 = " + fmt(last.s, 3) + "%\nshare(" + first.y + ") = " + fmt(first.s, 3) + "%",
      as: t("منشورات العالم عدّ كل السجلات من النوع publication في الرسم البياني بلا فلتر دولة. السجلات اللي ليها أكتر من دولة بتتحسب في كل دولة، فمجموع الدول مش المقام — المقام هو العدّ الكلي بلا فلتر.",
            "World publications are all records of type publication with no country filter. Records with several countries count in each country, so the sum of countries is not the denominator: the unfiltered total is."),
      cn: t("نصيب مصر كبر من " + pct(first.s, 2) + " لـ" + pct(last.s, 2) + " بين " + first.y + " و" + last.y + "، أي " + mult(last.s / first.s) + ". النمو أسرع من نمو العالم كله، وده الفرق بين «بننشر أكتر» و«حصتنا بتكبر».",
            "Egypt's share grew from " + pct(first.s, 2) + " to " + pct(last.s, 2) + " between " + first.y + " and " + last.y + ", " + mult(last.s / first.s) + ". That is faster than world growth, which is the difference between publishing more and gaining share.") };
  }});

ana({ sec: "output", inds: ["P"],
  t: ["المرتبة بين دول العالم", "The rank among countries"],
  s: ["مرتبة مصر في نافذة 2021–2025 بين الـ100 دولة اللي رجّعتهم الواجهة، والفرق عن اللي قبلها واللي بعدها.", "Egypt's rank in the 2021–2025 window among the 100 countries the API returned, and the gap to the country just above and below."],
  ex: { what: ["بيرتب الدول بالعدد الكلي للمنشورات في نافذة خمس سنين، ويقول مصر في أي مرتبة وكام الفرق عن الجيران في الترتيب.",
               "It ranks countries by total publications in a five-year window and reports Egypt's position and the gap to its neighbours in the ranking."],
        ana: ["زي ترتيب في ماراثون: المرتبة بتقول موقعك، لكن الفرق عن اللي قبلك هو اللي يقول قربك من المركز التالي.",
              "Like a marathon placing: the rank gives your position, and the gap to the runner ahead says how close the next place is."],
        why: ["المرتبة لوحدها مضللة لو الفروق صغيرة. الفرق بيقول إذا كان التقدم ممكن ولا محتاج قفزة.",
              "A rank alone misleads when gaps are small. The gap says whether moving up is plausible or needs a leap."] },
  run: function () {
    var list = ccRankAll("P"), i = -1;
    for (var k = 0; k < list.length; k++) if (list[k].cty === "EG") i = k;
    if (i < 0) return { html: note(t("مصر مش في القائمة.", "Egypt is not in the list.")) };
    var me = list[i], up = i > 0 ? list[i - 1] : null, down = i < list.length - 1 ? list[i + 1] : null;
    function nm(c) { return c === "UNKNOWN" ? t("غير محددة", "unknown") : (CTY[c] ? cname(c) : c); }
    return { html: figs([[t("مرتبة مصر", "Egypt's rank"), String(me.rank), t("من " + list.length, "of " + list.length), "P · 2021–2025"],
        [t("العدد", "Count"), fmt(me.v), t("منشور", "publications"), "P · 2021–2025"],
        [t("اللي قبلها", "Ahead"), up ? nm(up.cty) + " · " + fmt(up.v) : "—", "", up ? "+" + fmt(up.v - me.v) : ""],
        [t("اللي بعدها", "Behind"), down ? nm(down.cty) + " · " + fmt(down.v) : "—", "", down ? "−" + fmt(me.v - down.v) : ""]]),
      f: "rank = 1 + count of countries with more publications in 2021–2025\ngap to the country ahead = " + (up ? fmt(up.v) + " − " + fmt(me.v) + " = " + fmt(up.v - me.v) : "—"),
      as: t("الواجهة البرمجية بترجع 100 دولة فقط في قائمة التجميع. المرتبة محسوبة بين الـ100، ومش بين كل دول العالم.",
            "The API returns only 100 countries in the aggregation list. The rank is computed among those 100, not among every country in the world."),
      cn: t("مصر في المرتبة " + me.rank + " من " + list.length + " بعدد " + fmt(me.v) + " منشوراً في خمس سنين. الفرق عن الدولة اللي قبلها " +
            (up ? fmt(up.v - me.v) + " منشوراً" : "—") + "، وعن اللي بعدها " + (down ? fmt(me.v - down.v) : "—") + ".",
            "Egypt ranks " + me.rank + " of " + list.length + " with " + fmt(me.v) + " publications over five years. The gap to the country ahead is " +
            (up ? fmt(up.v - me.v) : "—") + " and to the one behind " + (down ? fmt(me.v - down.v) : "—") + ".") };
  }});

ana({ sec: "output", inds: ["P"],
  t: ["مصر مقابل خمس دول في 2025", "Egypt against five peers in 2025"],
  s: ["قيمة كل دولة في 2025 ومرتبتها بين الست.", "Each country's 2025 value and its rank among the six."],
  ex: { what: ["بياخد عدد المنشورات في سنة واحدة (2025) للدول الست ويرتبهم.",
               "It takes publications in a single year (2025) for the six countries and ranks them."],
        ana: ["زي ما تقارن ست عربيات بنفس موديل السنة: الفرق يبان في الحجم مش في التاريخ.",
              "Like comparing six cars of the same model year: the difference is size, not date."],
        why: ["سنة واحدة أنضف للمقارنة من نافذة مختلطة، بشرط تفتكر إن سنة واحدة فيها تقلب.",
              "A single year is cleaner than a mixed window, provided you remember one year carries noise."] },
  run: function () {
    var list = CTC.map(function (c) { return { c: c, v: CCY.P["2025"][c] }; }).sort(function (a, b) { return b.v - a.v; });
    var eg = null; list.forEach(function (r, i) { r.rank = i + 1; if (r.c === "EG") eg = r; });
    return { html: figs(list.map(function (r) { return [cname(r.c), fmt(r.v), t("منشور", "publications"), t("المرتبة " + r.rank, "rank " + r.rank) + " · 2025"]; })),
      f: "rank by P(2025)\nEG ÷ TR = " + fmt(eg.v) + " ÷ " + fmt(CCY.P["2025"].TR) + " = " + pct((eg.v / CCY.P["2025"].TR) * 100, 1),
      as: t("كل الأرقام سنة 2025، نفس الفلتر ونفس المصدر. سنة 2025 ممكن تكون غير مكتملة في بعض المصادر، والرسم البياني بيعدّ اللي وصله.",
            "All numbers are for 2025, same filter and same source. 2025 may be incomplete in some sources, and the graph counts what has arrived."),
      cn: t("في 2025 مصر " + (eg.rank === 1 ? "الأولى" : "المرتبة " + eg.rank) + " بين الست بـ" + fmt(eg.v) + " منشوراً، وتركيا الأولى بـ" + fmt(CCY.P["2025"].TR) +
            " منشوراً، أي " + fmt(CCY.P["2025"].TR / eg.v, 1) + " مرة مصر.",
            "In 2025 Egypt is " + (eg.rank === 1 ? "first" : "rank " + eg.rank) + " of the six with " + fmt(eg.v) + " publications; Türkiye leads with " + fmt(CCY.P["2025"].TR) +
            ", " + fmt(CCY.P["2025"].TR / eg.v, 1) + " times Egypt's count.") };
  }});

ana({ sec: "output", inds: ["P"],
  t: ["مين كبر أسرع بين 2015 و2025؟", "Who grew fastest between 2015 and 2025?"],
  s: ["نمو كل دولة من الست على عشر سنين، بنفس الطريقة.", "Each of the six countries' growth over ten years, computed the same way."],
  ex: { what: ["بيحسب نسبة النمو في العدد بين 2015 و2025 لكل دولة من الست، ويقارن.",
               "It computes the growth in count between 2015 and 2025 for each of the six countries and compares them."],
        ana: ["زي ما تقيس مين جرى أسرع في عشر سنين: المهم نسبة الزيادة، مش مين كان متقدم في الأول.",
              "Like seeing who ran fastest over ten years: the rate of increase matters, not who was ahead at the start."],
        why: ["الدولة اللي بدأت صغيرة وبتكبر بسرعة مختلفة عن الدولة الكبيرة اللي بتكبر ببطء، والمقارنة بالسرعة بتوضح الفرق.",
              "A small country growing fast is a different story from a large one growing slowly, and comparing rates makes that visible."] },
  run: function () {
    var rows = CTC.map(function (c) {
      var a = CCY.P["2015"][c], b = CCY.P["2025"][c];
      return { c: c, a: a, b: b, g: a > 0 ? Math.pow(b / a, 1 / 10) - 1 : null, m: a > 0 ? b / a : null };
    }).sort(function (x, y) { return y.g - x.g; });
    var eg = rows.filter(function (r) { return r.c === "EG"; })[0];
    return { html: figs(rows.map(function (r) { return [cname(r.c), pct(r.g * 100, 1), t("سنوياً", "per year"), fmt(r.a) + " → " + fmt(r.b) + " · " + mult(r.m)]; })),
      f: rows.map(function (r) { return "g(" + r.c + ") = (" + fmt(r.b) + " ÷ " + fmt(r.a) + ")^(1/10) − 1 = " + fmt(r.g * 100, 2) + "%"; }).join("\n"),
      as: t("نقطتين في الزمن، كل واحدة سنة واحدة. سنة 2015 وسنة 2025 ممكن يكون فيهم تقلب من تغطية المصادر، فالمقارنة وصفية.",
            "Two points in time, each a single year. Coverage changes can distort 2015 and 2025, so the comparison is descriptive."),
      cn: t("أسرع دولة في النمو هي " + cname(rows[0].c) + " بـ" + pct(rows[0].g * 100, 1) + " سنوياً، وأبطأها " + cname(rows[rows.length - 1].c) + " بـ" +
            pct(rows[rows.length - 1].g * 100, 1) + ". مصر " + pct(eg.g * 100, 1) + " سنوياً، ومرتبتها " + (rows.indexOf(eg) + 1) + " من 6.",
            "The fastest grower is " + cname(rows[0].c) + " at " + pct(rows[0].g * 100, 1) + " a year and the slowest " + cname(rows[rows.length - 1].c) + " at " +
            pct(rows[rows.length - 1].g * 100, 1) + ". Egypt is at " + pct(eg.g * 100, 1) + " a year, ranked " + (rows.indexOf(eg) + 1) + " of 6.") };
  }});

/* ============================================================================
   Section 2 — What kind of output: datasets, software, other (10–17)
   ========================================================================== */
