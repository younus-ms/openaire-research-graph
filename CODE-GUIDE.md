# CODE-GUIDE — كيف بُني تطبيق أوبن إير وكيف يُعدَّل

## الشكل
```
data/raw/*.json     ملف لكل طلب، كما ردّت الواجهة البرمجية
data/requests.log   كل طلب: الوقت UTC، الوسم، الحالة، الحجم، الرابط الكامل
data/snapshot.json  العدّادات المستخرجة (بلا أي نمذجة)
get1.py             السحب: طلب واحد في المرة، بلا تحويل
build_snapshot.py   ردود → لقطة
build/shell.html    الهيكل + كل CSS + مكان البيانات والكود
build/app.js        المحرك: اللغة، السلاسل، الشرائح، الرسوم، الشاشات، المحاكاة، CSV، الاختبار الذاتي
build/ana/*.js      التحليلات الـ106 في 13 ملفاً، تُحمّل بترتيب اسم الملف
build/build.py      لقطة + هيكل + محرك + تحليلات → app/OpenAIRE-Research-Graph.html
verify.py           إعادة حساب مستقلة من الردود + مقارنة بما تعرضه الصفحة
```

## مسار البيانات
1. get1.py يرسل طلباً واحداً إلى https://api.openaire.eu/graph/v4/ ويكتب الجسم إلى data/raw/<tag>.json ويسطر سطراً في requests.log. لا يحوّل شيئاً.
2. build_snapshot.py يقرأ الردود ويكتب data/snapshot.json:
   - series — للمنشورات P، كل المخرجات A، البيانات D، البرمجيات S، المفتوح O، منشورات العالم WP، كل مخرجات العالم WA، والمشاريع G (من سجلات المشاريع).
   - cc — توزيع الدول لكل مؤشر في نافذة 2021–2025.
   - ccy — توزيع الدول للمنشورات في كل سنة 2010–2025 (مصدر سلاسل الدول والترتيب).
   - typy, oay, oacy, peery — النوع وحالة الوصول واللون والتحكيم لكل سنة، لمصر.
   - langy, sdgy, fosy — اللغة وأهداف التنمية والتخصصات في نقاط زمنية.
   - repo, repoD — توزيع المصادر للمنشورات والبيانات. fstream — برامج التمويل. proj — المشاريع والمبالغ والمدد.
   - totals, checks — مجاميع وفحوص تُعرض في التطبيق.
3. build/build.py يدمج اللقطة والمحرك والتحليلات في shell.html ويكتب الملف الواحد. لا شيء يُسحب وقت التشغيل.

## المحرك (build/app.js)
- SER, CC, CCY, TYPY, OAY, OACY, PEERY, LANGY, SDGY, FOSY, REPO, PROJ, TOP تُقرأ من JSON المضمّن في script id=oa-data.
- val, years, latest, chg, coverage, worldShareP, ccySeries, ccyRank, ccRank, ccval — ما تحتاجه التحليلات.
- sumArr, pctOf, sharesOf, hhi, topShare, median, pearson — الحساب الصغير المشترك.
- figs, formula, note, concl, cap, tbl, svgLine, svgBars, legend — شرائح العرض.
- t(ar, en) تختار اللغة؛ render() ترسم الشاشة؛ readHash/setHash تحفظ الشاشة والمؤشر ورقم التحليل.
- viewSimulate() فيها أربع محاكاة، كل واحدة بمعادلتها وتفريق المقاس عن الإسقاط وحساب عكسي حيث يوجد هدف.
- selfTest() على ?selftest=1 يمشي على كل شاشة في اللغتين، يفتح كل details، يجرب كل تحكم، ويكتب تقريراً JSON في الصفحة.

## إضافة تحليل
```js
ana({ sec: "closing", inds: ["P"],
  t: ["العنوان بالعربي", "Title in English"],
  s: ["سطر فرعي", "Subtitle"],
  ex: { what: ["…", "…"], ana: ["…", "…"], where: ["…", "…"], why: ["…", "…"] },
  run: function () {
    var c = chg("P", "EG", 2010, 2025);
    return { html: figs([["label", fmt(c.b), "unit", "P · 2025"]]),
             f: "formula with real numbers substituted",
             as: t("الافتراض", "Assumption"),
             cn: t("الخلاصة", "Conclusion") };
  }});
```
الأرقام تُحسب داخل run() من اللقطة فقط: لا رقم مكتوب بخط اليد، فلا تنفصل الخلاصة عن البيانات.
ضع الملف في build/ana/ بترتيب اسمي يحفظ تسلسل الأقسام، ثم python3 build/build.py ثم python3 verify.py.

## إضافة مؤشر
أضف سلسلته في build_snapshot.py (مع الفلتر في تعليق)، وبياناته إلى meta.indicators، وشرحه إلى INDEX.<code> في build/app.js، وأدرجه في SERIES_CODES / COMPARE_CODES / SIM_CODES حسب الحاجة.

## قواعد الكود
- كل رقم يذكر مؤشره وسنته في سطر prov تحته.
- السنوات الناقصة فراغ، والأصفار محفوظة ومعلّمة، ولا استيفاء.
- الإسقاطات تُحسب بدالة صريحة وتُعلَّم «إسقاط»، والحساب العكسي مكتوب كمعادلة بأرقامها.
- لا ادعاء سببية: التحليلات تصف وتحسب.
- verify.py والاختبار الذاتي يجب أن يمرا قبل أي تسليم.
