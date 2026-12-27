sec("topics", "الموضوعات وأهداف التنمية واللغة", "Subjects, SDGs and language");

function fosTop(list) {
  return list.filter(function (x) { return /^\d\d [a-z]/.test(x[0]); })
    .map(function (x) { return { k: x[0], v: x[1], label: x[0].replace(/^\d\d /, "") }; })
    .sort(function (a, b) { return b.v - a.v; });
}
function sdgList() { return SDG.EG.map(function (x) { return { k: x[0], v: x[1] }; }).sort(function (a, b) { return b.v - a.v; }); }
function langGet(c, name) { var r = (LNG[c] || []).filter(function (x) { return x[0] === name; })[0]; return r ? r[1] : 0; }
var PUBA = 756362;

ana({ sec: "topics", inds: ["P"],
  t: ["مجالات البحث: الخمسة الكبار", "Fields of research: the top five"],
  s: ["توزيع منشورات مصر على مجالات العلوم (تصنيف OECD) وكل السنوات.", "Egypt's publications by field of science (OECD classification), all years."],
  ex: { what: ["بيعرض أكبر خمسة مجالات في تصنيف مجالات العلوم، وعدد المنشورات اللي متصنّفة تحت كل مجال.",
               "It shows the five largest fields in the fields-of-science classification and how many publications carry each."],
        ana: ["زي ما تصنّف مكتبة بأقسام: الطب، الهندسة، العلوم الطبيعية. الكتاب ممكن يتحط في أكتر من قسم لو محتواه بينهم.",
              "Like shelving a library by section: medicine, engineering, natural sciences. A book can sit in more than one section if its content spans them."],
        why: ["التوزيع بيقول إيه اللي البلد بتبني عليه قدرتها البحثية، وفين ممكن تكون مراكز قوة حقيقية.",
              "The distribution says what the country's research capacity rests on, and where real strengths may lie."] },
  run: function () {
    var f = fosTop(FOS.EG).slice(0, 5), sum = f.reduce(function (a, x) { return a + x.v; }, 0);
    return { html: figs(f.map(function (x) { return [x.label, fmt(x.v), t("منشور", "publications"), pct((x.v / PUBA) * 100, 1) + t(" من السجلات", " of records")]; })),
      f: "share(field) = count(field) ÷ " + fmt(PUBA) + " × 100\n" + f.map(function (x) { return x.label + ": " + fmt(x.v) + " ÷ " + fmt(PUBA) + " = " + fmt((x.v / PUBA) * 100, 1) + "%"; }).join("\n"),
      as: t("السجل ممكن يتحمل أكتر من مجال، فالمجموع بيزيد عن 100%. النسب هنا «نصيب السجلات اللي فيها المجال ده»، مش حصص متنافية.",
            "A record can carry more than one field, so the total exceeds 100%. These are shares of records carrying the field, not mutually exclusive shares."),
      cn: t("أكبر مجال هو " + f[0].label + " بـ" + fmt(f[0].v) + " سجل (" + pct((f[0].v / PUBA) * 100, 1) + ")، يليه " + f[1].label + " (" + pct((f[1].v / PUBA) * 100, 1) + ").",
            "The largest field is " + f[0].label + " with " + fmt(f[0].v) + " records (" + pct((f[0].v / PUBA) * 100, 1) + "), followed by " + f[1].label + " (" + pct((f[1].v / PUBA) * 100, 1) + ").") };
  }});

ana({ sec: "topics", inds: ["P"],
  t: ["الطب مقابل الهندسة في مصر", "Medicine against engineering in Egypt"],
  s: ["نصيب المجالين الأساسيين، والفرق بينهم.", "The share of the two leading fields and the gap between them."],
  ex: { what: ["بيقارن عدد سجلات الطب بعدد سجلات الهندسة في منشورات مصر.",
               "It compares the number of medical records with engineering records in Egypt's publications."],
        ana: ["زي ما تقارن عدد الأطباء بعدد المهندسين في بلد: الرقمين بيوصفوا شكل سوق العمل، مش أهميتهم.",
              "Like comparing the number of doctors with engineers in a country: the numbers describe the shape of the workforce, not importance."],
        why: ["الفرق بيقول على إيه البلد بتبني سمعتها البحثية، وفين ممكن تتعاون دولياً.", "The gap says what the country's research reputation rests on and where international collaboration may fit."] },
  run: function () {
    var f = fosTop(FOS.EG), med = f.filter(function (x) { return /medical/.test(x.k); })[0] || { v: 0, label: "medical" };
    var eng = f.filter(function (x) { return /engineering/.test(x.k); })[0] || { v: 0, label: "engineering" };
    return { html: figs([[t("الطب", "Medicine"), fmt(med.v), t("سجل", "records"), pct((med.v / PUBA) * 100, 1)],
        [t("الهندسة", "Engineering"), fmt(eng.v), t("سجل", "records"), pct((eng.v / PUBA) * 100, 1)],
        [t("الفرق", "Gap"), fmt(med.v - eng.v), t("سجل", "records"), fmt(med.v / eng.v, 2) + "×"],
        [t("كل السجلات", "All records"), fmt(PUBA), "", t("كل السنوات", "all years")]]),
      f: "medicine ÷ engineering = " + fmt(med.v) + " ÷ " + fmt(eng.v) + " = " + fmt(med.v / eng.v, 2) + "\nmedicine share = " + fmt((med.v / PUBA) * 100, 1) + "%",
      as: t("الفرق في العدّ مش في التأثير. المجال اللي عنده سجلات أقل ممكن يكون أعلى تأثيراً لو استشهاداته أعلى، والاستشهادات مش متاحة لكل السجلات.",
            "The difference is in counts, not impact. A field with fewer records can have more influence if its citation rate is higher, and citations are not available for every record."),
      cn: t("الطب أكبر من الهندسة بـ" + fmt(med.v / eng.v, 1) + " مرة في سجلات مصر (" + fmt(med.v) + " مقابل " + fmt(eng.v) + "). الملف البحثي المصري في الرسم البياني طبي أساساً.",
            "Medicine is " + fmt(med.v / eng.v, 1) + " times engineering in Egypt's records (" + fmt(med.v) + " against " + fmt(eng.v) + "). Egypt's research profile in the graph is mainly medical.") };
  }});

ana({ sec: "topics", inds: ["P"],
  t: ["مصر والسعودية: ملفان مختلفان", "Egypt and Saudi Arabia: two different profiles"],
  s: ["ترتيب المجالات في البلدين، والفرق في المجال الأول.", "The order of fields in the two countries and the difference at the top."],
  ex: { what: ["بيرتب المجالات في مصر والسعودية ويقارن مين الأول في كل واحدة.",
               "It ranks the fields in Egypt and in Saudi Arabia and compares which comes first in each."],
        ana: ["زي ما تقارن تخصصين في جامعتين: واحدة بتتقدم في الطب والتانية في الهندسة.",
              "Like comparing two universities' specialisms: one leads in medicine, the other in engineering."],
        why: ["الدولتين في نفس المنطقة وبينهم تعاون، والفرق في الملف بيقول فين التكامل.", "The two countries are in the same region and collaborate, and the difference in profile says where they complement each other."] },
  run: function () {
    var eg = fosTop(FOS.EG), sa = fosTop(FOS.SA);
    return { html: figs([[t("أول مجال في مصر", "Egypt's top field"), eg[0].label, "", pct((eg[0].v / PUBA) * 100, 1)],
        [t("أول مجال في السعودية", "Saudi top field"), sa[0].label, "", pct((sa[0].v / 723541) * 100, 1)],
        [t("الطب في مصر", "Medicine in Egypt"), fmt(eg[0].v), t("سجل", "records"), "—"],
        [t("الهندسة في السعودية", "Engineering in Saudi"), fmt(sa[0].v), t("سجل", "records"), "—"]]),
      f: "EG top: " + eg[0].label + " = " + fmt(eg[0].v) + " (" + fmt((eg[0].v / PUBA) * 100, 1) + "%)\nSA top: " + sa[0].label + " = " + fmt(sa[0].v) + " (" + fmt((sa[0].v / 723541) * 100, 1) + "%)",
      as: t("نفس التصنيف ونفس المصدر، ومقام كل دولة هو كل سجلاتها (756,362 لمصر و723,541 للسعودية).",
            "Same classification and source; each country's denominator is all its records (756,362 for Egypt, 723,541 for Saudi Arabia)."),
      cn: t("مصر الأولى في " + eg[0].label + " والسعودية الأولى في " + sa[0].label + ". الملفان مختلفان، وده أساس مقارنة مفيدة مش ترتيب بسيط.",
            "Egypt leads with " + eg[0].label + " and Saudi Arabia with " + sa[0].label + ". The profiles differ, which is the basis of a useful comparison rather than a simple ranking.") };
  }});

ana({ sec: "topics", inds: ["P"],
  t: ["أهداف التنمية المستدامة: الخمسة الأوائل", "Sustainable Development Goals: the top five"],
  s: ["توزيع منشورات مصر على أهداف التنمية، كل السنوات.", "Egypt's publications across the SDGs, all years."],
  ex: { what: ["بيعرض أكبر خمسة أهداف تنمية مرتبطة بمنشورات مصر وعدد المنشورات في كل هدف.",
               "It shows the five SDGs most linked to Egypt's publications and the count in each."],
        ana: ["زي ما تربط كل بحث بهدف من أهداف الأمم المتحدة: البحث ممكن يخدم أكتر من هدف.",
              "Like tagging each paper with a UN goal: a paper can serve more than one."],
        why: ["بيوضح أي جزء من البحث المصري مربوط بأجندة التنمية، وده اللي بيتابعه الممولون الدوليون.",
              "It shows how much of Egypt's research ties to the development agenda, which international funders track."] },
  run: function () {
    var s = sdgList().slice(0, 5);
    return { html: figs(s.map(function (x) { return [x.k, fmt(x.v), t("منشور", "publications"), pct((x.v / PUBA) * 100, 1) + t(" من السجلات", " of records")]; })),
      f: "share(goal) = count(goal) ÷ " + fmt(PUBA) + " × 100\n" + s.map(function (x) { return x.k + ": " + fmt(x.v) + " = " + fmt((x.v / PUBA) * 100, 1) + "%"; }).join("\n"),
      as: t("التصنيف آلي (نموذج تصنيف) على الميتاداتا، ومسجّل في الرسم البياني. السجل ممكن يتحمل أكتر من هدف.",
            "The classification is automatic (a classification model) on metadata and is recorded in the graph. A record can carry more than one goal."),
      cn: t("الهدف الأول هو " + s[0].k + " بـ" + fmt(s[0].v) + " سجل (" + pct((s[0].v / PUBA) * 100, 1) + ")، وده متسق مع الملف الطبي للبلد.",
            "The leading goal is " + s[0].k + " with " + fmt(s[0].v) + " records (" + pct((s[0].v / PUBA) * 100, 1) + "), consistent with the country's medical profile.") };
  }});

ana({ sec: "topics", inds: ["P"],
  t: ["هدف الصحة مقابل مجال الطب: تصنيفان مختلفان", "Health goal against medical field: two different classifications"],
  s: ["مقارنة عدد السجلات تحت هدف الصحة بعدد السجلات في مجال الطب.", "Comparing records under the health goal with records in the medical field."],
  ex: { what: ["بيقارن نتيجتين لتصنيفين مستقلين على نفس السجلات: هدف التنمية 3 (الصحة) ومجال الطب.",
               "It compares two independent classifications of the same records: SDG 3 (health) and the medical field."],
        ana: ["زي ما تسأل نفس الشخص سؤالين مختلفين عن شغله: الإجابتين مش لازم يتطابقوا، والفرق نفسه معلومة.",
              "Like asking the same person two different questions about their work: the answers need not match, and the difference is information."],
        why: ["لو التصنيفين اتفقوا تماماً، يبقى واحد منهم مكرر. الاختلاف بيقول إن كل تصنيف بيقيس حاجة مختلفة.",
              "If the two matched exactly, one would be redundant. The difference says each measures something else."] },
  run: function () {
    var med = fosTop(FOS.EG).filter(function (x) { return /medical/.test(x.k); })[0].v;
    var s3 = SDG.EG.filter(function (x) { return /Good health/.test(x[0]); })[0];
    return { html: figs([[t("هدف الصحة (SDG 3)", "Health goal (SDG 3)"), fmt(s3[1]), t("سجل", "records"), pct((s3[1] / PUBA) * 100, 1)],
        [t("مجال الطب (FOS 03)", "Medical field (FOS 03)"), fmt(med), t("سجل", "records"), pct((med / PUBA) * 100, 1)],
        [t("الفرق", "Difference"), fmt(med - s3[1]), t("سجل", "records"), pct(((med - s3[1]) / med) * 100, 1) + t(" من مجال الطب", " of the medical field")]]),
      f: "medical field = " + fmt(med) + " records\nSDG 3 = " + fmt(s3[1]) + " records\ndifference = " + fmt(med - s3[1]) + " (" + fmt(((med - s3[1]) / med) * 100, 1) + "% of the field)",
      as: t("التصنيفان مش متطابقين في التعريف: مجال الطب بيشمل بحث أساسي مش بالضرورة صحي تنموي، وهدف الصحة بيشمل صحة عامة وسياسات مش بالضرورة طب.",
            "The definitions differ: the medical field includes basic research that is not necessarily development health work, and the health goal includes public health and policy work that is not necessarily medicine."),
      cn: t("هدف الصحة بيغطي " + pct((s3[1] / med) * 100, 1) + " من سجلات مجال الطب. الفرق مش خطأ في البيانات، لكنه فرق في السؤال اللي كل تصنيف بيجاوب عليه.",
            "The health goal covers " + pct((s3[1] / med) * 100, 1) + " of the medical field's records. The gap is not a data error but a difference in the question each classification answers.") };
  }});

ana({ sec: "topics", inds: ["P"],
  t: ["لغة النشر", "The language of publication"],
  s: ["توزيع منشورات مصر على اللغات المسجّلة.", "Egypt's publications across the recorded languages."],
  ex: { what: ["بيعرض أكثر اللغات المسجّلة في سجلات منشورات مصر، ونصيب كل لغة.",
               "It shows the languages most recorded in Egypt's publication records and each one's share."],
        ana: ["زي ما تسأل مكتبة بأي لغة مكتوبة كتبها: الرقم بيوصف السوق، مش قيمة الكتاب.",
              "Like asking a library what language its books are in: the number describes the market, not the value of a book."],
        why: ["لغة النشر بتحدد مين يقدر يقرا البحث، وبتحمل تكلفة فرصة للبحث المحلي.",
              "The language decides who can read the research, and it carries an opportunity cost for local scholarship."] },
  run: function () {
    var rows = LNG.EG.slice(0, 6);
    return { html: figs(rows.map(function (x) { return [x[0], fmt(x[1]), t("سجل", "records"), pct((x[1] / PUBA) * 100, 1)]; })),
      f: "share(language) = count ÷ " + fmt(PUBA) + " × 100\nEnglish: " + fmt(langGet("EG", "English")) + " = " + fmt((langGet("EG", "English") / PUBA) * 100, 1) + "%\nArabic: " + fmt(langGet("EG", "Arabic")) + " = " + fmt((langGet("EG", "Arabic") / PUBA) * 100, 2) + "%",
      as: t("اللغة مسجّلة في الميتاداتا، وكثير من السجلات مالهاش لغة محددة (Undetermined). الجزء ده مش موزّع على اللغات.",
            "Language comes from the metadata, and many records carry no definite language (Undetermined). That part is not spread across languages."),
      cn: t("الإنجليزية هي لغة " + pct((langGet("EG", "English") / PUBA) * 100, 1) + " من السجلات، والعربية " + pct((langGet("EG", "Arabic") / PUBA) * 100, 2) +
            " فقط. البحث المصري في الرسم البياني بيتكلم إنجليزي بالكامل تقريباً.",
            "English is the language of " + pct((langGet("EG", "English") / PUBA) * 100, 1) + " of records and Arabic only " + pct((langGet("EG", "Arabic") / PUBA) * 100, 2) +
            ". Egypt's research in the graph speaks almost entirely English.") };
  }});

ana({ sec: "topics", inds: ["P"],
  t: ["المنشورات بالعربية: مصر مقابل السعودية والمغرب", "Arabic-language output: Egypt against Saudi Arabia and Morocco"],
  s: ["عدد ونسبة السجلات العربية في البلدان الثلاثة.", "The count and share of Arabic records in the three countries."],
  ex: { what: ["بيقارن عدد السجلات المكتوبة بالعربي ونسبتها في مصر والسعودية والمغرب.",
               "It compares the number and share of Arabic-language records in Egypt, Saudi Arabia and Morocco."],
        ana: ["زي ما تقارن عدد الكتب المطبوعة بالعربي في ثلاث مكتبات وطنية.",
              "Like comparing the Arabic-language holdings of three national libraries."],
        why: ["مصر عندها أكبر عدد، والنسبة في الثلاثة صغيرة جداً، وده سؤال سياسة نشر مش سؤال إنتاج.",
              "Egypt has the largest count, and the share is tiny in all three, which is a publishing-policy question rather than an output question."] },
  run: function () {
    var eg = langGet("EG", "Arabic"), sa = langGet("SA", "Arabic"), ma = langGet("MA", "Arabic");
    var egp = PUBA, sap = 723541, map = 227209;
    return { html: figs([[t("مصر", "Egypt"), fmt(eg), t("سجل", "records"), pct((eg / egp) * 100, 2) + t(" من " + fmt(egp), " of " + fmt(egp))],
        [t("السعودية", "Saudi Arabia"), fmt(sa), "", pct((sa / sap) * 100, 2)],
        [t("المغرب", "Morocco"), fmt(ma), "", pct((ma / map) * 100, 2)],
        [t("الفرنسية في المغرب", "French in Morocco"), fmt(langGet("MA", "French")), "", pct((langGet("MA", "French") / map) * 100, 1)]]),
      f: "EG Arabic = " + fmt(eg) + " ÷ " + fmt(egp) + " = " + fmt((eg / egp) * 100, 2) + "%\nSA Arabic = " + fmt(sa) + " ÷ " + fmt(sap) + " = " + fmt((sa / sap) * 100, 2) + "%\nMA Arabic = " + fmt(ma) + " ÷ " + fmt(map) + " = " + fmt((ma / map) * 100, 2) + "%",
      as: t("نفس التصنيف ونفس المصدر. المغرب بيظهر فيه الفرنسية بنسبة أعلى من العربية، وده متسق مع تاريخ النشر هناك.",
            "Same classification and source. French appears in Morocco at a higher share than Arabic, consistent with publishing history there."),
      cn: t("مصر عندها أعلى عدد سجلات عربية (" + fmt(eg) + ") وأعلى نسبة (" + pct((eg / egp) * 100, 2) + ") بين الثلاثة، لكن النسبة نفسها صغيرة جداً في الكل.",
            "Egypt has the highest Arabic count (" + fmt(eg) + ") and the highest share (" + pct((eg / egp) * 100, 2) + ") of the three, but the share itself is tiny everywhere.") };
  }});

ana({ sec: "topics", inds: ["P"],
  t: ["اللغة غير المحددة: حدود التحليل اللغوي", "Undetermined language: the limit of any language analysis"],
  s: ["نصيب السجلات اللي مالهاش لغة محددة في كل بلد.", "The share of records with no definite language in each country."],
  ex: { what: ["بيحسب نسبة السجلات اللي اللغة فيها غير محددة، ويقارنها بنسبة العربية.",
               "It computes the share of records whose language is undetermined and compares it with the Arabic share."],
        ana: ["زي ما تسأل عن لغة كتاب وناس تقول «مش عارف»: نسبة «مش عارف» الكبيرة بتخلي أي استنتاج لغوي ضعيف.",
              "Like asking a book's language and being told “not sure”: a large not-sure share weakens any language conclusion."],
        why: ["لازم تعرف حجم المجهول قبل ما تقرر إن العربية «قليلة» أو «كتيرة» في البحث.", "You need the size of the unknown before deciding Arabic is rare or common in research."] },
  run: function () {
    var u = langGet("EG", "Undetermined"), a = langGet("EG", "Arabic");
    return { html: figs([[t("غير محددة", "Undetermined"), fmt(u), "", pct((u / PUBA) * 100, 1)],
        [t("العربية", "Arabic"), fmt(a), "", pct((a / PUBA) * 100, 2)],
        [t("غير المحددة ÷ العربية", "Undetermined ÷ Arabic"), fmt(u / a, 0) + "×", "", "—"],
        [t("الإنجليزية", "English"), fmt(langGet("EG", "English")), "", pct((langGet("EG", "English") / PUBA) * 100, 1)]]),
      f: "undetermined = " + fmt(u) + " (" + fmt((u / PUBA) * 100, 1) + "%)\nArabic = " + fmt(a) + " (" + fmt((a / PUBA) * 100, 2) + "%)\nratio = " + fmt(u / a, 0),
      as: t("«غير محددة» مش لغة خامسة، لكن غياب معلومة. لو جزء كبير منها عربي فعلاً، فنسبة العربية الحقيقية أعلى من المسجّل.",
            "“Undetermined” is not a fifth language but missing information. If much of it is actually Arabic, the true Arabic share is higher than recorded."),
      cn: t("السجلات غير المحددة اللغة أكبر " + fmt(u / a, 0) + " مرة من السجلات العربية. أي استنتاج عن «العربية قليلة» لازم يتحفظ بالحجم ده.",
            "Records with no definite language outnumber Arabic records " + fmt(u / a, 0) + " times. Any conclusion that Arabic is rare has to be qualified by that.") };
  }});

/* ============================================================================
   Section 5 — Grants and funded projects (34–41)
   ========================================================================== */
