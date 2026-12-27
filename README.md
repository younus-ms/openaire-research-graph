# أوبن إير — خريطة البحث العلمي · OpenAIRE research graph

![لقطة من البرنامج / Screenshot](shots/overview-ar.png)

**أسئلة يجيبها:** من يمول البحث؟ وكم منه مفتوح الوصول فعلًا؟
**Questions it answers:** Who funds the research, and how much of it is genuinely open access?


تطبيق واحد يعمل بدون إنترنت، مبني من الرسم البياني البحثي لأوبن إير (OpenAIRE Research Graph).
A single offline app built from the OpenAIRE Research Graph.

- ملف واحد: `OpenAIRE-Research-Graph.html` — افتحه بالنقر المزدوج، بدون تركيب وبدون إنترنت.
  One file: open it by double-click. No install, no internet.
- **106 تحليلاً مرقّماً** في 13 قسماً، كل واحد يحسب أرقامه من اللقطة المخزّنة ويعرض المعادلة والافتراض والخلاصة.
  **106 numbered analyses** in 13 sections; each computes its figures from the stored snapshot and shows the formula, the assumption and the conclusion.
- **4 محاكاة**: إسقاط مؤشر مع حساب عكسي للهدف، إسقاط النصيب من العالم مع حساب عكسي، اللحاق بالدولة التي فوق مصر مع حساب عكسي، وجدول ثلاث حالات.
  **4 simulations**, each with its formula, measured and projected kept apart, and a reverse calculation where a target exists.
- عربي/إنجليزي مع لغة افتراضية محفوظة، واتجاه كامل من اليمين لليسار.
  Arabic/English with a remembered default language and full RTL.
- «شرح مبسط» على كل شاشة وكل رسم وكل تحليل.
  A plain explanation on every screen, chart and analysis.

## المصدر · Source
- الناشر: أوبن إير — الرسم البياني البحثي. Publisher: OpenAIRE Research Graph.
- البوابة: https://explore.openaire.eu/
- الواجهة البرمجية: https://api.openaire.eu/graph/v4/ (V4، نسخة تجريبية؛ V3 هو الخط المستقر).
- الترخيص كما تعلنه أوبن إير: CC BY — نسبة العمل للمصدر مطلوبة، وإعادة الاستخدام التجاري مسموحة.
  Licence as OpenAIRE states it: CC BY — attribution required, commercial reuse permitted.
- بيانات الرسم البياني الكاملة: https://doi.org/10.5281/zenodo.3516917
- تاريخ السحب محفوظ داخل الملف نفسه، وكل رقم يحمل اسم مؤشره وسنته.

## الأرقام · The numbers
- كل رقم عدّ سجلات من الواجهة البرمجية، مقروءاً من `header.numFound` أو من توزيع (facet) في نفس الرد.
- النسب والنمو والمقارنات تُحسب داخل التطبيق من هذه العدّادات، فلا يمكن أن تنفصل عن مصدرها.
- السنوات الناقصة تبقى فراغاً، والأصفار تبقى أصفاراً معلّمة، ولا يوجد أي ملء أو استيفاء.
  Missing years stay gaps, zeros stay zeros and are flagged; nothing is filled in.

## كيف تتحقق بنفسك · Check it yourself
كل مؤشر مكتوب جنبه الفلتر المستخدم بالحرف. افتح رابط الطلب، واقرأ `header.numFound`، وقارن.
أو أعد تشغيل `python3 verify.py` في مجلد المصدر: يعيد حساب 41 رقماً من ردود الواجهة الخام ويقارنها بما يعرضه الصفحة في متصفح حقيقي.

## ما لا تقوله البيانات · What the data do not say
- العدّ سجلات لا أعمالاً مختلفة: نفس البحث يمكن أن يظهر من أكثر من مصدر.
- الدولة من الانتماء المؤسسي في السجل الأصلي، وقد يكون ناقصاً أو خاطئاً.
- بيانات وبرمجيات: أعداد صغيرة وحسّاسة لسجلات فردية، ومصدر واحد يغذي معظم سجلات البيانات.
- لا يوجد تفصيل داخل مصر (محافظات أو جامعات)، ولا مبالغ تمويل منسوبة لمصر: المبالغ المسجلة هي ميزانية المشروع كله.
- الاستشهادات غير قابلة للاستخدام من الواجهة: ردود القوائم ترجع صفراً، والترتيب بالاستشهادات يُتجاهل، ونقطة السجل المفرد ترجع 405.
- لائحة الدول في الرد محدودة بـ100 دولة، فكل ترتيب في التطبيق هو ترتيب داخل هذه المئة ويقول ذلك.

## محتويات مجلد المصدر · What is in the source folder
```
OpenAIRE-Research-Graph.html   التطبيق النهائي، ملف واحد
data/raw/*.json                كل رد من الواجهة البرمجية كما وصل
data/requests.log              كل طلب: الوقت، الوسم، الحالة، الرابط الكامل
data/snapshot.json             العدّادات المستخرجة من الردود
get1.py                        السحب: طلب واحد في المرة، بلا أي تحويل
build_snapshot.py              ردود → لقطة (عدّادات فقط)
build/shell.html               الهيكل + التنسيق + مكان البيانات
build/app.js                   المحرك: اللغة، السلاسل، الرسوم، الشاشات، المحاكاة، الاختبار الذاتي
build/ana/*.js                 التحليلات الـ106 في 13 ملفاً، تُحمّل بترتيب الاسم
build/build.py                 لقطة + هيكل + محرك + تحليلات → الملف الواحد
verify.py                      إعادة حساب مستقلة من الردود + مقارنة بالصفحة المعروضة
```

## التشغيل من المصدر · Rebuild from source
```
python3 get1.py          # يسحب الردود (اختياري: الردود موجودة بالفعل)
python3 build_snapshot.py
python3 build/build.py   # يكتب app/OpenAIRE-Research-Graph.html
python3 verify.py        # يعيد الحساب ويقارن بالصفحة
```
الاختبار الذاتي: افتح الملف وأضف `?selftest=1` إلى الرابط. يمر على كل شاشة وكل تحكم وكل تحليل في اللغتين ويكتب تقريراً في الصفحة.

## لينكس / Linux

```bash
bash run.sh
# ثم افتح http://localhost:8000/OpenAIRE-Research-Graph.html في المتصفح
```

نفس الخطوات من شِل: السكربت يبدأ سيرفر محلي على المنفذ 8000 (غيّره بـ `PORT=9000 bash run.sh`).

```bash
bash run.sh
# then open http://localhost:8000/OpenAIRE-Research-Graph.html in the browser
```

The same steps from a shell: the script starts a local server on port 8000 (change it with `PORT=9000 bash run.sh`).
