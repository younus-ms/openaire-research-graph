/* ============================================================================
   أوبن إير — خريطة البحث العلمي · OpenAIRE research graph
   Single-file offline app built from an OpenAIRE Graph API v4 snapshot.
   Part 1: data, language, formatting, series access, fragments.
   ========================================================================== */
(function () {
"use strict";

var D = JSON.parse(document.getElementById("oa-data").textContent);
var META = D.meta, SER = D.series, CC = D.cc, CCY = D.ccy, GCC = D.gcc, FOS = D.fos, SDG = D.sdg,
    LNG = D.lang, OAC = D.oacolor, PEER = D.peer, FST = D.fstream, PROJ = D.proj, TOP = D.top,
    ORGS = D.orgs, CHK = D.checks, TOTALS = D.totals,
    TYPY = D.typy, OAY = D.oay, OACY = D.oacy, PEERY = D.peery, LANGY = D.langy, SDGY = D.sdgy,
    FOSY = D.fosy, REPO = D.repo, REPOD = D.repoD, SAMPLE = D.sample, WTY = D.wty;
var IND = {}, CODES = [], CTY = {}, CTC = [];
META.indicators.forEach(function (i) { IND[i.code] = i; CODES.push(i.code); });
META.countries.forEach(function (c) { CTY[c.code] = c; CTC.push(c.code); });
IND.OS = { code: "OS", ar: "نسبة الوصول المفتوح", en: "Open-access share", unit_ar: "%", unit_en: "%",
  dec: 1, y0: 2015, y1: 2025, kind: "share",
  note_ar: "المنشورات المفتوحة ÷ كل المنشورات، في نفس السنة، × 100.",
  note_en: "Open-access publications ÷ all publications in the same year, × 100." };
IND.WP = { code: "WP", ar: "منشورات العالم", en: "World publications", unit_ar: "منشور", unit_en: "publications",
  dec: 0, y0: 2010, y1: 2025, kind: "count",
  note_ar: "كل المنشورات في الرسم البياني لكل الدول، سنة بسنة. تُستخدم كمقام لنصيب مصر.",
  note_en: "All publications in the graph for every country, year by year. Used as the denominator for Egypt's share." };
IND.WA = { code: "WA", ar: "كل مخرجات العالم", en: "World all outputs", unit_ar: "سجل", unit_en: "records",
  dec: 0, y0: 2015, y1: 2025, kind: "count",
  note_ar: "كل الأنواع في العالم، سنة بسنة. غير مستقرة سنة بسنة بسبب سجلات البيانات، ولا تُستخدم كمقام.",
  note_en: "Every type worldwide, year by year. Unstable across years because of dataset records, and never used as a denominator." };
var SERIES_CODES = ["P", "A", "D", "S", "O", "OS", "G"];
var COMPARE_CODES = ["P", "A", "D", "S", "O", "OS", "G"];
var SIM_CODES = ["P", "D", "O", "OS", "G"];
var WIN = "2021–2025";

/* ---------- language ---------- */
var LS = window.localStorage;
function lsGet(k, d) { try { var v = LS.getItem(k); return v === null ? d : v; } catch (e) { return d; } }
function lsSet(k, v) { try { LS.setItem(k, v); } catch (e) {} }
var DEFLANG = lsGet("oa.deflang", "ar") === "en" ? "en" : "ar";
var LANG = lsGet("oa.lang", DEFLANG) === "en" ? "en" : "ar";
function isAr() { return LANG === "ar"; }
function t(a, b) { return LANG === "ar" ? a : b; }
function cname(c) { if (c === "WORLD") return t("العالم", "World"); var x = CTY[c]; return x ? (LANG === "ar" ? x.ar : x.en) : c; }
function iname(code) { var i = IND[code]; return i ? (LANG === "ar" ? i.ar : i.en) : code; }
function iunit(code) { var i = IND[code]; return LANG === "ar" ? i.unit_ar : i.unit_en; }
function idec(code) { return IND[code].dec; }

/* ---------- DOM ---------- */
function el(id) { return document.getElementById(id); }
function esc(s) {
  return String(s === null || s === undefined ? "" : s)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function nd(s) { return '<bdi class="nd">' + s + "</bdi>"; }

/* ---------- numbers ---------- */
function fmt(v, dec) {
  if (v === null || v === undefined || (typeof v === "number" && !isFinite(v))) return "—";
  var d = dec === undefined ? 0 : dec;
  var x = Number(v), a = Math.abs(x);
  if (a >= 1000 && d === 0) d = 0;
  return x.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
}
function sgn(v, dec) {
  if (v === null || v === undefined || !isFinite(v)) return "—";
  return (v > 0 ? "+" : v < 0 ? "−" : "") + fmt(Math.abs(v), dec);
}
function pct(v, dec) { return v === null || v === undefined || !isFinite(v) ? "—" : fmt(v, dec === undefined ? 1 : dec) + "%"; }
function mult(v) { return v === null || !isFinite(v) ? "—" : fmt(v, v < 10 ? 1 : 0) + "×"; }

/* ---------- series access ---------- */
function raw(code, cty) { return (SER[code] && SER[code][cty]) || null; }
function ser(code, cty) {
  if (code === "OS") {
    var o = raw("O", cty), p = raw("P", cty);
    if (!o || !p) return null;
    var out = {};
    Object.keys(o).forEach(function (y) { if (p[y]) out[y] = (o[y] / p[y]) * 100; });
    return out;
  }
  return raw(code, cty);
}
function years(code, cty) {
  var o = ser(code, cty); if (!o) return [];
  return Object.keys(o).map(Number).sort(function (a, b) { return a - b; });
}
function val(code, cty, y) {
  var o = ser(code, cty); if (!o) return null;
  var v = o[y]; return v === undefined ? null : v;
}
function latest(code, cty) {
  var ys = years(code, cty); if (!ys.length) return null;
  var y = ys[ys.length - 1];
  return { y: y, v: val(code, cty, y) };
}
function first(code, cty) {
  var ys = years(code, cty); if (!ys.length) return null;
  var y = ys[0];
  return { y: y, v: val(code, cty, y) };
}
function coverage(code, cty) {
  var ys = years(code, cty), span = [];
  if (!ys.length) return { y0: null, y1: null, n: 0, missing: [], zeros: [] };
  for (var y = ys[0]; y <= ys[ys.length - 1]; y++) if (val(code, cty, y) === null) span.push(y);
  var zeros = ys.filter(function (y) { return val(code, cty, y) === 0; });
  return { y0: ys[0], y1: ys[ys.length - 1], n: ys.length, missing: span, zeros: zeros };
}
function chg(code, cty, y0, y1) {
  var a = val(code, cty, y0), b = val(code, cty, y1);
  if (a === null || b === null || !y0 || !y1) return { ok: false };
  var n = y1 - y0, d = b - a;
  return { ok: true, y0: y0, y1: y1, a: a, b: b, d: d, n: n,
    rel: a ? d / a : null, cagr: a > 0 && b > 0 && n > 0 ? Math.pow(b / a, 1 / n) - 1 : null };
}
function median(arr) {
  var a = arr.filter(function (x) { return x !== null && isFinite(x); }).sort(function (x, y) { return x - y; });
  if (!a.length) return null;
  var m = Math.floor(a.length / 2);
  return a.length % 2 ? a[m] : (a[m - 1] + a[m]) / 2;
}
function pearson(pairs) {
  var n = pairs.length; if (n < 3) return null;
  var sx = 0, sy = 0, sxx = 0, syy = 0, sxy = 0;
  pairs.forEach(function (p) { sx += p[0]; sy += p[1]; sxx += p[0] * p[0]; syy += p[1] * p[1]; sxy += p[0] * p[1]; });
  var c = n * sxy - sx * sy, d = Math.sqrt((n * sxx - sx * sx) * (n * syy - sy * sy));
  return d ? c / d : null;
}

/* ---------- small arithmetic used by the analyses ---------- */
function sumArr(a) { var s = 0; for (var i = 0; i < a.length; i++) s += (a[i] || 0); return s; }
function pctOf(a, b) { return (a === null || b === null || !b) ? null : (a / b) * 100; }
function sharesOf(list) {
  var tot = sumArr(list.map(function (x) { return x[1]; }));
  return list.map(function (x) { return { k: x[0], v: x[1], s: tot ? (x[1] / tot) * 100 : 0 }; });
}
function hhi(list) {                       /* 0..10000, sum of squared percentage shares */
  var h = 0; sharesOf(list).forEach(function (x) { h += x.s * x.s; });
  return h;
}
function topShare(list, n) {
  var s = sharesOf(list), t = 0;
  for (var i = 0; i < Math.min(n, s.length); i++) t += s[i].s;
  return t;
}
function getIn(obj, k) { return obj && obj[k] !== undefined ? obj[k] : null; }
function seriesOf(obj, years) { return years.map(function (y) { return [y, getIn(obj, String(y))]; }); }
function ccySeries(cty) {                  /* publications of one country, year by year, from the yearly country facets */
  var out = {};
  Object.keys(CCY.P).forEach(function (y) { var v = CCY.P[y][cty]; if (v !== undefined) out[y] = v; });
  return out;
}
function ccyRank(cty, y) {                 /* rank of a country among the countries the API returned that year */
  var f = CCY.P[String(y)] || {};
  var list = Object.keys(f).map(function (c) { return { cty: c, v: f[c] }; }).sort(function (a, b) { return b.v - a.v; });
  for (var i = 0; i < list.length; i++) if (list[i].cty === cty) return { rank: i + 1, of: list.length, v: list[i].v };
  return null;
}
function worldShareP(y) { return pctOf(val("P", "EG", y), val("WP", "WORLD", y)); }
function medianOf(a) { return median(a); }

/* ---------- cross-country (2021–2025 window) ---------- */
function ccval(code, cty) {
  if (code === "G") return GCC[cty] === undefined ? null : GCC[cty];
  if (code === "OS") {
    var o = CC.O[cty], p = CC.P[cty];
    return o === undefined || !p ? null : (o / p) * 100;
  }
  return CC[code] && CC[code][cty] !== undefined ? CC[code][cty] : null;
}
function ccRank(code) {
  var list = CTC.filter(function (c) { return ccval(code, c) !== null; })
    .map(function (c) { return { cty: c, v: ccval(code, c) }; })
    .sort(function (a, b) { return b.v - a.v; });
  list.forEach(function (r, i) { r.rank = i + 1; });
  return list;
}
function ccRankAll(code) {
  var src = CC[code] || {};
  var list = Object.keys(src).map(function (c) { return { cty: c, v: src[c] }; })
    .filter(function (r) { return r.v > 0; })
    .sort(function (a, b) { return b.v - a.v; });
  list.forEach(function (r, i) { r.rank = i + 1; });
  return list;
}
function worldRank(code, cty) {
  var list = ccRankAll(code);
  for (var i = 0; i < list.length; i++) if (list[i].cty === cty) return { rank: i + 1, of: list.length, v: list[i].v };
  return null;
}

/* ---------- fragments ---------- */
function prov(code, y, extra) {
  var lbl = IND[code] ? (LANG === "ar" ? IND[code].ar : IND[code].en) : code;
  return '<div class="prov"><code>' + esc(code) + "</code> · " + esc(lbl) + (y ? " · " + y : "") +
    (extra ? " · " + esc(extra) : "") + " · " + esc(t(META.publisher_ar, META.publisher_en)) + "</div>";
}
function figs(items) {
  return '<div class="figs">' + items.map(function (it) {
    return '<div class="fig"><div class="fl">' + it[0] + '</div><div class="fv">' + it[1] +
      (it[2] ? '<span class="fu">' + it[2] + "</span>" : "") + "</div>" +
      (it[3] ? '<div class="fn">' + esc(it[3]) + "</div>" : "") + "</div>";
  }).join("") + "</div>";
}
function formula(txt) { return '<div class="formula">' + esc(txt) + "</div>"; }
function note(txt, cls) { return '<div class="note' + (cls ? " " + cls : "") + '">' + txt + "</div>"; }
function concl(txt) { return '<div class="concl"><span class="cl">' + t("الخلاصة", "Conclusion") + "</span>" + txt + "</div>"; }
function cap(txt) { return '<div class="cap">' + txt + "</div>"; }
function tbl(headers, rows, cls) {
  var h = '<div class="scroll' + (cls ? " " + cls : "") + '"><table><thead><tr>' +
    headers.map(function (x) { return "<th>" + x + "</th>"; }).join("") + "</tr></thead><tbody>";
  rows.forEach(function (r) {
    h += "<tr>" + r.map(function (c) { return c && c.charAt && /^num:/.test(c) ? '<td class="num">' + c.slice(4) + "</td>" : "<td>" + c + "</td>"; }).join("") + "</tr>";
  });
  return h + "</tbody></table></div>";
}
function toast(msg) {
  var box = el("toast"); if (!box) return;
  box.textContent = msg; box.classList.add("on");
  clearTimeout(toast._t);
  toast._t = setTimeout(function () { box.classList.remove("on"); }, 2600);
}
function csvDownload(name, rows) {
  var out = rows.map(function (r) {
    return r.map(function (c) {
      var s = c === null || c === undefined ? "" : String(c);
      return /[",\r\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
    }).join(",");
  }).join("\r\n");
  var blob = new Blob(["\ufeff" + out], { type: "text/csv;charset=utf-8" });
  var a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = name;
  document.body.appendChild(a);
  a.click();
  setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
  toast(t("تم تنزيل الملف: ", "File downloaded: ") + name);
}

/* ============================================================================
   Part 2: plain explanations, charts (inline SVG, no libraries)
   ========================================================================== */
var EX = {
 "screen:overview": {
  what: ["الصفحة دي بتعرض آخر سنة كاملة من البيانات لكل مؤشر رئيسي، لمصر، وتحتها جدول يقول كل مؤشر من أي سنة لأي سنة وكام سنة فيها رقم.",
         "This screen shows the latest complete year for each headline indicator for Egypt, and under it a table that says which years each indicator covers and how many carry a number."],
  ana: ["زي لوحة مطار: كل شاشة صغيرة بتقول رحلة واحدة، وتحتها المصدر ووقت آخر تحديث. مش رقم واحد مبهم في النص.",
        "Like an airport board: each small panel is one flight, and under it the source and the last update. Not a mysterious number in the middle."],
  where: ["كل الأرقام عدّ سجلات من الرسم البياني البحثي لأوبن إير، محسوبة بفلتر صريح مكتوب في صفحة المصادر. تاريخ السحب محفوظ جوه الملف.",
          "Every number is a record count from the OpenAIRE research graph, computed with an explicit filter written on the sources screen. The download date is stored inside the file."],
  why: ["عشان تاخد صورة سريعة عن حضور مصر البحثي، وفي نفس الوقت تقدر تتأكد من أي رقم بنفسك في صفحة المصادر.",
        "So you get a quick picture of Egypt's research presence while still being able to check any number yourself on the sources screen."]
 },
 "screen:series": {
  what: ["الصفحة دي بتعرض المؤشر اللي تختاره سنة بسنة لمصر. الرسم بيوضح الشكل، والجدول بيعرض كل سنة برقمها.",
         "This screen shows the indicator you pick year by year for Egypt. The chart shows the shape; the table shows every year with its number."],
  ana: ["زي كشف حساب: الرسم بيوريك الاتجاه، والجدول بيوريك كل حركة بتاريخها. الاتنين من نفس البيانات.",
        "Like a bank statement: the chart shows the trend, the table shows every entry with its date. Both come from the same data."],
  where: ["من الرسم البياني لأوبن إير مباشرة، بلا أي تعديل. السنة اللي مش في اللقطة تبقى «—» والخط يقف عندها.",
          "Straight from the OpenAIRE graph, unadjusted. A year not in the snapshot shows a dash and the line stops there."],
  why: ["الاتجاه أهم من رقم سنة واحدة، والسؤال الحقيقي: هل النمو مستمر ولا وقف؟",
        "The trend matters more than one year, and the real question is whether growth continues or has stalled."]
 },
 "screen:compare": {
  what: ["نفس المؤشر في ست دول جانب بعض، في نافذة واحدة (2021–2025) أو لكل السنوات للمشاريع. الرسم أفقى عشان الأسماء تتقرأ.",
         "The same indicator for six countries side by side, in one window (2021–2025) or all years for projects. The chart is horizontal so the names are readable."],
  ana: ["زي ما تحط ست عربيات على ميزان واحد، كل واحدة بنفس مدة القياس. لو المدة مختلفة، المقارنة تبقى ظلم.",
        "Like putting six cars on one scale for the same length of time. Different durations would make the comparison unfair."],
  where: ["من أوبن إير، عدّ سجلات في نفس النافذة الزمنية لكل الدول الست.",
          "From OpenAIRE, counting records in the same time window for all six countries."],
  why: ["عشان تعرف موقع مصر الحقيقي بالنسبة لدول شبهها، بدل ما تشوف رقمها لوحده.",
        "So you see where Egypt really stands next to comparable countries instead of reading its number alone."]
 },
 "screen:simulate": {
  what: ["القسم ده بياخد آخر رقم مقاس ويطبّق عليه معدل تغيير تختاره أنت. مش بيانات: ده حساب ظاهر بالمعادلة، ومكتوب عليه «إسقاط».",
         "This section takes the latest measured value and applies a rate you choose. It is not data: it is arithmetic with the formula shown, labelled a projection."],
  ana: ["زي ما تحسب ميعاد وصولك لو مشيت بنفس السرعة: مفيد للتخطيط، ومش وعد.",
        "Like working out your arrival time at your current speed: useful for planning, not a promise."],
  where: ["نقطة البداية عدّ حقيقي من أوبن إير (مؤشر وسنة مكتوبين). كل رقم بعدها حساب البرنامج من المعدل اللي اخترته.",
          "The starting point is a real OpenAIRE count (indicator and year named). Every later number is this app's arithmetic from your rate."],
  why: ["عشان تشوف أثر معدل معين، وتعرف إيه المعدل المطلوب للوصول لهدف.",
        "So you see what a given rate does, and what rate a target would need."]
 },
 "screen:analyses": {
  what: ["الصفحة دي فيها التحليلات المرقّمة: كل واحد بيحسب أرقامه من اللقطة المخزّنة، ويكتب المعادلة والافتراض والخلاصة.",
         "This screen holds the numbered analyses: each computes its figures from the stored snapshot and writes the formula, the assumption and the conclusion."],
  ana: ["زي تقرير طبيب: قياس، ثم شرح إزاي اتقاس، ثم جملة واحدة معناها إيه.",
        "Like a doctor's note: a measurement, how it was measured, then one sentence on what it means."],
  where: ["من نفس اللقطة المخزّنة. كل تحليل بيسمّي المؤشر والسنة جوه أرقامه.",
          "From the same stored snapshot. Every analysis names the indicator and the year inside its figures."],
  why: ["عشان تعرف مش بس الرقم، لكن إيه اللي بيقوله وإيه اللي مايقولهوش.",
        "So you get not just the number but what it does and does not say."]
 },
 "screen:sources": {
  what: ["الصفحة دي بتقول المصدر بالظبط: مين نشر البيانات، بأي ترخيص، إزاي البرنامج سحبها، وإيه حدودها.",
         "This screen states the source exactly: who published the data, under which licence, how the app downloaded it, and what its limits are."],
  ana: ["زي الملصق على علبة دواء: المادة، الجرعة، والتحذيرات.",
        "Like the label on a medicine box: the ingredient, the dose, the warnings."],
  where: ["فيها رابط كل طلب اتوجه للواجهة البرمجية وتاريخه، والفلتر المستخدم بالحرف.",
          "It lists the link of every request sent to the API with its date, and the exact filter used."],
  why: ["عشان أي حد يقدر يعيد نفس الأرقام بنفسه، ويعرف إيه اللي البرنامج ماعندهوش إجابة عليه.",
        "So anyone can reproduce the same numbers and know what this app does not answer."]
 },
 "chart:overview": {
  what: ["خط واحد لمصر: عدد المنشورات سنة بسنة من 2010 لـ2025.",
         "One line for Egypt: publications year by year from 2010 to 2025."],
  ana: ["زي ما ترسم طول الطفل كل عيد ميلاد: النقطة بتاعة كل سنة، والخط بينهم بيوضح إذا كان بيكبر بسرعة ولا واقف.",
        "Like plotting a child's height every birthday: one point per year, and the line shows fast growth or a plateau."],
  where: ["مؤشر <code>publication</code> من أوبن إير، سنة النشر، لدولة مصر، بلا أي ملء للفراغات.",
          "The <code>publication</code> type from OpenAIRE, by publication year, for Egypt, with no gap filling."],
  why: ["أقصر مؤشر يلخص حجم الإنتاج البحثي، ومقارنته بالسنة اللي قبلها بتقول هل النمو مستمر.",
        "The shortest summary of research volume; comparing each year to the one before says whether growth continues."]
 },
 "chart:series": {
  what: ["خط للمؤشر المختار لمصر سنة بسنة. لو سنة ناقصة، الخط بيقف عندها ويكمل بعدها.",
         "One line for the chosen indicator for Egypt year by year. If a year is missing, the line stops and resumes after it."],
  ana: ["زي صورة فيها جزء مقطوع: بنشوف الجزء الموجود، وبنسيب الفراغ فاضي.",
        "Like a photo with a torn strip: you see what exists and leave the gap empty."],
  where: ["البيانات المخزّنة من أوبن إير. الفراغ معناه «مفيش رقم في اللقطة»، ومش معناه صفر.",
          "The stored OpenAIRE data. A gap means no number in the snapshot, not zero."],
  why: ["عشان ماتقارنش نقطتين بينهم فراغ كأنهم متصلين.",
        "So you do not read two points across a gap as if they were connected."]
 },
 "chart:share": {
  what: ["خط بيوضح نصيب مصر من منشورات العالم في المئة، سنة بسنة.",
         "A line showing Egypt's share of world publications in percent, year by year."],
  ana: ["زي نصيبك من كيكة كبيرة: الكيكة بتكبر، والسؤال هل نصيبك كبر بنفس السرعة ولا أسرع.",
        "Like your slice of a growing cake: the cake grows, and the question is whether your slice grew as fast or faster."],
  where: ["منشورات مصر (مؤشر P) مقسومة على منشورات العالم (مؤشر WP) لنفس السنة، × 100.",
          "Egypt's publications (P) divided by world publications (WP) for the same year, × 100."],
  why: ["النمو المطلق مضلل: لو العالم كله بيزيد، لازم تشوف النصيب النسبي.",
        "Absolute growth is misleading: if the whole world grows, you need the relative share."]
 },
 "chart:compare": {
  what: ["أعمدة أفقية: طول العمود هو قيمة المؤشر في النافذة، وكل عمود مكتوب جنبه الرقم.",
         "Horizontal bars: the bar length is the indicator value in the window, and each bar is labelled with its number."],
  ana: ["زي ما تصفّ ست مساطر جنب بعض على حيطة واحدة.",
        "Like six rulers lined up on one wall."],
  where: ["أوبن إير، نفس النافذة الزمنية لكل دولة.",
          "OpenAIRE, the same time window for every country."],
  why: ["المقارنة البصرية أسرع من جدول بشرط إنك تفضل شايف الأرقام.",
        "Visual comparison is faster than a table, provided the numbers stay visible."]
 },
 "chart:sim": {
  what: ["الجزء المتصل هو التاريخ المقاس، والجزء المتقطع هو الإسقاط المحسوب من المعدل اللي اخترته.",
         "The solid part is measured history; the dashed part is the projection computed from your rate."],
  ana: ["زي خط الرسم على الأرض: اللي اتخط بلون، واللي متوقع بخط متقطع.",
        "Like a line drawn on the floor: what was walked is solid, the expected continuation is dashed."],
  where: ["نقطة البداية رقم منشور من أوبن إير؛ كل ما بعدها حساب البرنامج.",
          "The starting point is a published OpenAIRE count; everything after is this app's arithmetic."],
  why: ["عشان تفرّق بالعين بين اللي اتقاس واللي اتوقع.",
        "So your eye separates measured from projected."]
 },
 "table:coverage": {
  what: ["جدول بيقول لكل مؤشر: أول سنة، آخر سنة، عدد السنوات اللي فيها رقم، والسنوات الناقصة أو الأصفار.",
         "A table that says, for each indicator: first year, last year, years with a number, and missing or zero years."],
  ana: ["زي كشف حضور: مش بس الدرجات، لكن كام حصة اتسجلت وكام فاضية.",
        "Like an attendance sheet: not only the marks, but how many sessions were recorded and how many are blank."],
  where: ["محسوب من اللقطة المخزّنة نفسها، مؤشر بمؤشر، لمصر.",
          "Computed from the stored snapshot itself, indicator by indicator, for Egypt."],
  why: ["عشان تعرف قبل ما تبني على مؤشر: بياناته كاملة ولا فيها فراغات؟",
        "So you know before relying on an indicator whether its data is complete."]
 },
 "table:series": {
  what: ["كل صف سنة، والخلية فيها الرقم أو «—» لو مفيش رقم في اللقطة.",
         "Each row is a year, and each cell holds the number or a dash when the snapshot has none."],
  ana: ["زي جدول مباريات: التقاطع بين الفريق والسنة بيقول النتيجة.",
        "Like a fixture table: the crossing of team and year gives the result."],
  where: ["اللقطة المخزّنة من أوبن إير بلا تعديل.",
          "The stored OpenAIRE snapshot, unmodified."],
  why: ["عشان تنقل رقم محدد بدقته، وتعرف السنة اللي بتتكلم عنها موجودة أصلاً.",
        "So you can quote a specific number precisely and know the year exists."]
 },
 "table:compare": {
  what: ["لكل دولة: القيمة في النافذة، الترتيب بين الست، والفرق عن الأعلى.",
         "For each country: the value in the window, the rank among the six, and the gap to the top."],
  ana: ["زي ترتيب في مسابقة بنفس المسافة لكل متسابق.",
        "Like a race ranking where every runner covered the same distance."],
  where: ["أوبن إير، وكل رقم بنافذته.",
          "OpenAIRE, every number with its window."],
  why: ["عشان المقارنة تبقى عادلة وواضحة: مين أعلى، بكم.",
        "So the comparison is fair and clear: who is higher, by how much."]
 },
 "ctl:lang": {
  what: ["زرار بيغيّر لغة العرض بين العربي والإنجليزي، والقائمة اللي جنبه بتحدد لغة الفتح في المرة الجاية.",
         "A button that switches the display language, and a list beside it that sets the language the app opens with next time."],
  ana: ["زي ما تختار لغة القائمة في التلفزيون: التغيير فوري، والاختيار محفوظ.",
        "Like choosing the TV menu language: the change is instant and the choice is remembered."],
  where: ["إعداد محلي على جهازك، محفوظ في المتصفح، ومش بيتبعت لأي مكان.",
          "A local setting on your device, stored by the browser, not sent anywhere."],
  why: ["عشان تفتح البرنامج باللغة اللي تريحك وتغيّرها في أي لحظة.",
        "So you can open the app in the language you prefer and switch at any moment."]
 },
 "ctl:indicator": {
  what: ["قائمة فيها المؤشرات المتاحة، بتسميتها ووحدتها.",
         "A list of the available indicators with their names and units."],
  ana: ["زي اختيار القناة: كل قناة محتوى مختلف، لكن نفس الشاشة.",
        "Like changing the channel: different content, same screen."],
  where: ["أسماء المؤشرات مكتوبة هنا بالعربي والإنجليزي، وكل واحد مربوط بفلتر في الواجهة البرمجية.",
          "Indicator names are written here in Arabic and English, each tied to an API filter."],
  why: ["عشان تتنقل بين المؤشرات بسرعة وتقارن بينهم على نفس الشكل.",
        "So you can move between indicators quickly and compare them in the same layout."]
 },
 "ctl:countries": {
  what: ["أزرار بتختار الدول الست اللي تظهر في المقارنة. مصر موجودة دايماً كمرجع.",
         "Buttons that choose which of the six countries appear in the comparison. Egypt is always the reference."],
  ana: ["زي ما تختار مين يقف في الصورة.",
        "Like choosing who stands in the photo."],
  where: ["قائمة الدول جزء من البرنامج؛ البيانات لكل دولة من أوبن إير.",
          "The country list is part of the app; each country's data comes from OpenAIRE."],
  why: ["عشان ماتزحمش الرسم بست أعمدة لما تكون مهتم بدولتين.",
        "So you are not crowding the chart with six bars when you care about two."]
 },
 "ctl:export": {
  what: ["زرار بيحمّل البيانات اللي على الشاشة كملف CSV يفتح في Excel، بكل رقم وسنته.",
         "A button that downloads the data on screen as a CSV file that opens in Excel, with every number and its year."],
  ana: ["زي ما تصوّر الصفحة، لكن بدل صورة بتاخد الجدول نفسه قابل للتعديل.",
        "Like photographing the page, except you get the table itself, editable."],
  where: ["من نفس اللقطة المخزّنة، بدون أي تعديل. الملف بيتنزل على جهازك.",
          "From the same stored snapshot, unadjusted. The file downloads to your device."],
  why: ["عشان تكمل شغلك في Excel أو تبعت الأرقام لحد يتحقق منها.",
        "So you can continue in Excel or send the numbers to someone to check."]
 },
 "method:source": {
  what: ["المصدر هو الرسم البياني البحثي لأوبن إير، وواجهته البرمجية المفتوحة (Graph API v4).",
         "The source is the OpenAIRE Research Graph and its open Graph API v4."],
  ana: ["زي ما تاخد الماء من الحنفية الرئيسية بدل ما تشتريه في زجاجات.",
        "Like taking water from the mains instead of buying bottles."],
  where: ["رابط كل طلب مكتوب في صفحة المصادر، وتاريخ السحب محفوظ داخل الملف.",
          "Every request link is written on the sources screen, and the download date is stored inside the file."],
  why: ["عشان أي حد يعيد نفس الأرقام بنفسه في أي وقت.",
        "So anyone can reproduce the same numbers at any time."]
 },
 "method:limits": {
  what: ["حدود الاستخدام: العدّ بيعتمد على الروابط اللي أوبن إير جمعها، والدول بتتحسب من الانتماءات المؤسسية، والسجلات ممكن تكون ليها أكتر من دولة.",
         "The limits: counts depend on the links OpenAIRE collected, countries come from institutional affiliations, and a record can carry more than one country."],
  ana: ["زي ما تعدّ الناس في محطة قطار من تذاكر بيعت: اللي اشترى تذكرة وماركبش بيتحسب، واللي ركب ببلاش مايتحسبش.",
        "Like counting train passengers from tickets sold: someone who bought a ticket and did not travel is counted, someone who travelled without one is not."],
  where: ["كل مؤشر مكتوب جنبه الفلتر المستخدم بالحرف، وتقدر تعيده في المتصفح.",
          "Each indicator shows the exact filter used, and you can repeat it in a browser."],
  why: ["عشان ماتبنيش قرار كبير على عدّ ناقص كأنه إحصاء كامل.",
        "So you do not build a big decision on an incomplete count as if it were a full census."]
 },
 "method:formula": {
  what: ["كل معادلة مستخدمة مكتوبة نصاً تحت التحليل اللي بيستخدمها، بنفس الرموز.",
         "Every formula used is written out under the analysis that uses it, with the same symbols."],
  ana: ["زي وصفة طبخ مكتوبة: تقدر تعيدها بنفسك.",
        "Like a written recipe: you can repeat it yourself."],
  where: ["المعادلات مكتوبة في البرنامج، وبتشتغل على الأرقام المخزّنة فقط.",
          "The formulas live in the app and operate only on the stored numbers."],
  why: ["عشان ماتكونش مضطر تثق في رقم من غير ما تعرف إزاي اتولد.",
        "So you never have to trust a number without knowing how it was produced."]
 }
};
var INDEX = {};

/* ---------- charts ---------- */
function niceTicks(min, max, count) {
  var span = max - min; if (span <= 0) span = Math.abs(max) || 1;
  var step = Math.pow(10, Math.floor(Math.log(span / count) / Math.LN10));
  var err = (span / count) / step;
  if (err >= 7.5) step *= 10; else if (err >= 3.5) step *= 5; else if (err >= 1.5) step *= 2;
  var out = [], v = Math.ceil(min / step) * step;
  for (; v <= max + step * 0.001; v += step) out.push(Math.round(v * 1e6) / 1e6);
  return out;
}
function svgLine(lines, opts) {
  opts = opts || {};
  var W = 940, H = opts.height || 330, ml = 62, mr = 16, mt = 14, mb = 34;
  var y0 = opts.y0, y1 = opts.y1, dec = opts.dec === undefined ? 0 : opts.dec;
  var all = [];
  lines.forEach(function (L) { L.pts.forEach(function (p) { if (p[1] !== null) all.push(p[1]); }); });
  if (!all.length) return '<div class="note">' + t("لا توجد بيانات للرسم.", "No data to plot.") + "</div>";
  var lo = Math.min.apply(null, all), hi = Math.max.apply(null, all);
  var pad = (hi - lo) * 0.08 || Math.abs(hi) * 0.08 || 1;
  lo = opts.zero ? 0 : Math.max(0, lo - pad); hi = hi + pad;
  var ticks = niceTicks(lo, hi, 5);
  lo = Math.min(lo, ticks[0]); hi = Math.max(hi, ticks[ticks.length - 1]);
  function X(y) { return ml + ((y - y0) / (y1 - y0)) * (W - ml - mr); }
  function Y(v) { return mt + (1 - (v - lo) / (hi - lo)) * (H - mt - mb); }
  var s = '<svg class="chart" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' + esc(opts.aria || "") + '">';
  ticks.forEach(function (v) {
    s += '<line x1="' + ml + '" x2="' + (W - mr) + '" y1="' + Y(v).toFixed(1) + '" y2="' + Y(v).toFixed(1) + '" stroke="#e4e9ec" stroke-width="1"/>';
    s += '<text x="' + (ml - 8) + '" y="' + (Y(v) + 4).toFixed(1) + '" text-anchor="end" font-size="11" fill="#5a6a76">' + fmt(v, Math.abs(v) < 10 ? 1 : 0) + "</text>";
  });
  var steps = [1, 2, 5, 10, 20, 25, 50], step = steps[steps.length - 1];
  for (var si = 0; si < steps.length; si++) { if ((y1 - y0) / steps[si] <= 8) { step = steps[si]; break; } }
  for (var yy = y0; yy <= y1; yy += step) {
    s += '<text x="' + X(yy).toFixed(1) + '" y="' + (H - mb + 18) + '" text-anchor="middle" font-size="11" fill="#5a6a76">' + yy + "</text>";
  }
  lines.forEach(function (L) {
    var d = "", open = false;
    L.pts.forEach(function (p) {
      if (p[1] === null) { open = false; return; }
      d += (open ? "L" : "M") + X(p[0]).toFixed(1) + " " + Y(p[1]).toFixed(1) + " "; open = true;
    });
    s += '<path d="' + d + '" fill="none" stroke="' + L.color + '" stroke-width="' + (L.width || 2.2) + '"' +
      (L.dash ? ' stroke-dasharray="6 5"' : "") + ' stroke-linejoin="round" stroke-linecap="round"/>';
    L.pts.forEach(function (p) {
      if (p[1] === null) return;
      s += '<circle cx="' + X(p[0]).toFixed(1) + '" cy="' + Y(p[1]).toFixed(1) + '" r="' + (L.dot === false ? 0 : 2.4) + '" fill="' + L.color + '"><title>' +
        esc(L.label + " · " + p[0] + ": " + fmt(p[1], dec)) + "</title></circle>";
    });
  });
  s += '<line x1="' + ml + '" x2="' + (W - mr) + '" y1="' + (H - mb) + '" y2="' + (H - mb) + '" stroke="#d5dde2"/>';
  return s + "</svg>";
}
function legend(lines) {
  var h = '<div class="legend">';
  lines.forEach(function (L) {
    h += '<span><i style="background:' + L.color + (L.dash ? ";background:repeating-linear-gradient(90deg," + L.color + " 0 5px,transparent 5px 9px)" : "") + '"></i>' + esc(L.label) + "</span>";
  });
  return h + "</div>";
}
var COLORS = ["#1d4e89", "#a9551a", "#2b7a3d", "#6b4c9a", "#8c2f39", "#1f6f8b"];
function ctyColor(c) { var i = CTC.indexOf(c); return COLORS[i < 0 ? 0 : i % COLORS.length]; }
function svgBars(items, opts) {
  opts = opts || {};
  var dec = opts.dec === undefined ? 0 : opts.dec;
  var W = 940, rowH = 34, ml = opts.ml || 160, mr = opts.mr || 175, mt = 8, mb = 26;
  var H = mt + items.length * rowH + mb;
  var hi = Math.max.apply(null, items.map(function (x) { return x.v; })) || 1;
  var s = '<svg class="chart" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' + esc(opts.aria || "") + '">';
  items.forEach(function (it, i) {
    var y = mt + i * rowH + 8, w = Math.max(1, (it.v / hi) * (W - ml - mr));
    s += '<text x="' + (ml - 10) + '" y="' + (y + 15) + '" text-anchor="end" font-size="12" fill="#0f1d26">' + esc(it.label) + "</text>";
    s += '<rect x="' + ml + '" y="' + y + '" width="' + w.toFixed(1) + '" height="20" rx="3" fill="' + it.color + '"><title>' +
      esc(it.label + ": " + fmt(it.v, dec)) + "</title></rect>";
    s += '<text x="' + (ml + w + 8).toFixed(1) + '" y="' + (y + 15) + '" font-size="12" fill="#2f404b">' + fmt(it.v, dec) +
      (it.suffix ? ' <tspan fill="#5a6a76" font-size="10.5">' + esc(it.suffix) + "</tspan>" : "") + "</text>";
  });
  s += '<line x1="' + ml + '" x2="' + ml + '" y1="' + mt + '" y2="' + (H - mb) + '" stroke="#d5dde2"/>';
  return s + "</svg>";
}
function explainHtml(e) {
  if (!e) return "";
  return '<details class="explain"><summary>' + t("شرح مبسط", "Plain explanation") + '</summary><div class="ex-body">' +
    '<p><span class="ex-l">' + t("ما الذي يقيسه", "What it measures") + "</span>" + t(e.what[0], e.what[1]) + "</p>" +
    '<p><span class="ex-l">' + t("مثال من الحياة", "An everyday analogy") + "</span>" + t(e.ana[0], e.ana[1]) + "</p>" +
    '<p><span class="ex-l">' + t("من أين تأتي الأرقام", "Where the numbers come from") + "</span>" + t(e.where[0], e.where[1]) + "</p>" +
    '<p><span class="ex-l">' + t("لماذا يهم", "Why it matters") + "</span>" + t(e.why[0], e.why[1]) + "</p>" +
    "</div></details>";
}
function ex(key) { return explainHtml(EX[key]); }
function indEx(code) { return explainHtml(INDEX[code]); }

/* ============================================================================
   Part 3: what each indicator measures, in plain words
   ========================================================================== */
INDEX.P = {
 what: ["عدد السجلات المصنفة «منشور» في الرسم البياني لأوبن إير واللي ليها مؤسسة تابعة لمصر، في سنة نشر معينة. الرقم عدّ سجلات، مش عدّ أبحاث مختلفة بالضرورة: نفس البحث ممكن يظهر في أكتر من مصدر.",
        "The number of records typed “publication” in the OpenAIRE graph that carry an Egyptian affiliation, in a given publication year. It counts records, not necessarily distinct pieces of research: the same work can appear from more than one source."],
 ana: ["زي عدّ الكتب اللي على الرف: الرقم بيقول عندك كام كتاب، ومش بيقول كام منهم نسخة تانية من نفس الكتاب.",
       "Like counting the books on a shelf: the number says how many books you have, not how many are a second copy of the same book."],
 where: ["الواجهة البرمجية لأوبن إير، فلتر <code>countries.code:EG</code> و<code>type:publication</code> و<code>publicationYear</code>، وقراءة العدد الكلي من رد الـAPI. مفيش أي تعديل.",
         "The OpenAIRE API, filtering <code>countries.code:EG</code>, <code>type:publication</code> and <code>publicationYear</code>, reading the total from the API response. Nothing is adjusted."],
 why: ["أساس كل مقارنة في البرنامج. لو الرقم ده غلط، كل اللي بعده غلط، فمكتوب جنبه الفلتر بالحرف عشان تقدر تعيده.",
       "It is the base of every comparison here. If it were wrong everything after it would be wrong, so the exact filter is written next to it and you can repeat it."]
};
INDEX.A = {
 what: ["كل السجلات في الرسم البياني لمصر في سنة معينة، بكل الأنواع: منشورات + بيانات + برمجيات + أخرى.",
        "Every record in the graph for Egypt in a year, across all types: publications + datasets + software + other."],
 ana: ["زي ما تعدّ كل حاجة في المخزن: مش الكتب بس، كمان الصناديق والأجهزة.",
       "Like counting everything in a storeroom: not only books, but boxes and instruments too."],
 where: ["فلتر <code>countries.code:EG</code> و<code>publicationYear</code> بدون تحديد نوع.",
         "Filter <code>countries.code:EG</code> and <code>publicationYear</code> with no type restriction."],
 why: ["بيوضح إن «البحث» في الرسم البياني مش منشورات بس. البرنامج بيتحقق إن المجموع = مجموع الأنواع بالحرف.",
       "It shows that “research” in the graph is not only publications. The app checks that the total equals the sum of the types exactly."]
};
INDEX.D = {
 what: ["سجلات النوع «مجموعة بيانات» لمصر بسنة نشر معينة.",
        "Records of type “dataset” for Egypt in a given publication year."],
 ana: ["زي عدّ الصناديق اللي فيها العينات الأصلية وراء كل بحث.",
       "Like counting the boxes that hold the raw samples behind each study."],
 where: ["فلتر <code>type:dataset</code> مع مصر والسنة. العدد صغير جداً مقارنة بالمنشورات، وده نفسه نتيجة.",
         "Filter <code>type:dataset</code> with Egypt and the year. The count is very small next to publications, and that is itself a finding."],
 why: ["البيانات المفتوحة هي اللي بتخلي البحث قابل للتحقق. دولة بتنشر أبحاث كتير وبيانات قليلة بتكون صعبة المراجعة.",
       "Open data is what makes research checkable. A country publishing many papers and few datasets is hard to audit."]
};
INDEX.S = {
 what: ["سجلات النوع «برمجيات» لمصر بسنة معينة. أعداد صغيرة جداً على مستوى العالم كله.",
        "Records of type “software” for Egypt in a year. Counts are very small across the entire graph."],
 ana: ["زي عدّ العدد اللي حد سجّلها في الجراج: قليلين، ومش معناهم إن مفيش عربيات.",
       "Like counting the tools someone logged in the garage: few, and that does not mean there are no cars."],
 where: ["فلتر <code>type:software</code> مع مصر والسنة. صفر في 2017 مسجّل كصفر لأن العدّ ممكن يكون صفر فعلاً.",
         "Filter <code>type:software</code> with Egypt and the year. The zero in 2017 is kept as a zero because a record count can genuinely be zero."],
 why: ["مؤشر على ثقافة توثيق الكود، ومش مقياس لإنتاج البرمجيات في البلد.",
       "An indicator of code-documentation habits, not a measure of software production in the country."]
};
INDEX.O = {
 what: ["منشورات مصر اللي حالة وصولها «مفتوح» (Open Access) بسنة النشر.",
        "Egypt's publications whose access right is “Open Access”, by publication year."],
 ana: ["زي عدّ الكتب اللي بابها مفتوح للكل في مكتبة عامة.",
       "Like counting the books in a public library whose door is open to everyone."],
 where: ["فلتر <code>accessRight:Open Access</code> مع مصر والنوع والسنة.",
         "Filter <code>accessRight:Open Access</code> with Egypt, the type and the year."],
 why: ["الوصول المفتوح معناه إن أي حد يقدر يقرا البحث من غير ما يدفع، وده بيوسّع اللي بيستفيد منه.",
       "Open access means anyone can read the paper without paying, which widens who benefits from it."]
};
INDEX.OS = {
 what: ["نسبة المنشورات المفتوحة لكل المنشورات في نفس السنة. مش عدد، لكن نسبة.",
        "Open-access publications as a share of all publications in the same year. A ratio, not a count."],
 ana: ["زي نسبة الطلبة اللي نجحوا: العدد ممكن يزيد لأن عدد الطلبة زاد، والنسبة هي اللي بتقول التحسن الحقيقي.",
       "Like a pass rate: the count can rise because more students sat, and the rate is what shows real improvement."],
 where: ["مؤشر O مقسوم على مؤشر P لنفس السنة × 100. الاتنين من نفس المصدر.",
         "Indicator O divided by indicator P for the same year × 100. Both from the same source."],
 why: ["عشان ماتتلخبطش بين نمو العدد ونمو النسبة: دولة بتنشر أكتر ومفتوح أقل بتتراجع فعلياً.",
       "So you do not confuse a rising count with a rising rate: a country publishing more but opening less is going backwards."]
};
INDEX.G = {
 what: ["مشاريع في الرسم البياني ليها منظمة مشاركة في مصر، بسنة بداية المشروع.",
        "Projects in the graph with a participating organisation in Egypt, by project start year."],
 ana: ["زي عدّ العقود اللي فيها طرف مصري، مش عدّ الأبحاث نفسها.",
       "Like counting contracts with an Egyptian party, not the research itself."],
 where: ["واجهة المشاريع بفلتر <code>organizationCountry:EG</code>. الأعداد صغيرة لأن روابط المشاريع بمؤسساتها غير مكتملة في الرسم البياني.",
         "The projects endpoint filtered by <code>organizationCountry:EG</code>. Counts are small because project-to-organisation links are incomplete in the graph."],
 why: ["بيوضح حجم المشاركة الممولة دولياً، ومش مقياس لإجمالي التمويل البحثي في مصر.",
       "It shows the scale of internationally funded participation, not Egypt's total research funding."]
};
INDEX.WP = {
 what: ["كل المنشورات في الرسم البياني لكل دول العالم في سنة معينة.",
        "Every publication in the graph for every country in a given year."],
 ana: ["زي حجم الكيكة الكلية قبل ما تقيس نصيبك منها.",
       "Like the whole cake before measuring your slice."],
 where: ["فلتر <code>type:publication</code> و<code>publicationYear</code> بدون أي دولة.",
         "Filter <code>type:publication</code> and <code>publicationYear</code> with no country."],
 why: ["لازم كمقام لنصيب مصر. من غيره، رقم مصر لوحده مايقولش إذا كان كبر ولا السوق كله كبر.",
       "It is the denominator for Egypt's share. Without it Egypt's number alone cannot say whether it grew or the whole field grew."]
};

/* ============================================================================
   Part 4: shell (tabs, header, language, routing)
   ========================================================================== */
var TABS = [
 { id: "overview", ar: "نظرة عامة", en: "Overview" },
 { id: "series", ar: "السلاسل الزمنية", en: "Series" },
 { id: "compare", ar: "مقارنة الدول", en: "Country comparison" },
 { id: "simulate", ar: "محاكاة", en: "Simulation" },
 { id: "analyses", ar: "التحليلات", en: "Analyses" },
 { id: "sources", ar: "المصادر والمنهج", en: "Sources & method" }
];
var state = {
 screen: "overview", ind: "P", sel: { EG: true, SA: true, MA: true, JO: true, TR: true, ZA: true },
 sim: { ind: "P", horizon: 2030, rate: null, target: null }, anaQ: "", from: 2010, jump: null
};
function setHash() {
  var h = "#" + state.screen;
  if (state.screen === "series" || state.screen === "compare") h += "/" + state.ind;
  try { history.replaceState(null, "", h); } catch (e) {}
}
function readHash() {
  var h = (location.hash || "").replace(/^#/, "");
  if (!h) return;
  var parts = h.split("/");
  if (parts[0] === "a" && parts[1]) { state.screen = "analyses"; state.jump = Number(parts[1]); return; }
  for (var i = 0; i < TABS.length; i++) if (TABS[i].id === parts[0]) state.screen = parts[0];
  if (parts[1] && IND[parts[1]]) state.ind = parts[1];
}
function renderTabs() {
  var box = el("tabs"); if (!box) return;
  box.innerHTML = TABS.map(function (x) {
    return '<button type="button" role="tab" id="tab-' + x.id + '" data-tab="' + x.id + '" aria-selected="' +
      (state.screen === x.id ? "true" : "false") + '">' + esc(t(x.ar, x.en)) + "</button>";
  }).join("");
}
function renderHead() {
  document.documentElement.lang = LANG;
  document.documentElement.dir = isAr() ? "rtl" : "ltr";
  document.title = t("أوبن إير — خريطة البحث العلمي", "OpenAIRE research graph");
  var ti = el("appTitle"); if (ti) ti.textContent = t("أوبن إير — خريطة البحث العلمي", "OpenAIRE research graph");
  var sub = el("appSub");
  if (sub) sub.textContent = t("الرسم البياني البحثي لأوبن إير · لقطة " + META.retrieved_utc.slice(0, 10),
    "OpenAIRE Research Graph · snapshot " + META.retrieved_utc.slice(0, 10));
  var lbl = el("lblDefault"); if (lbl) lbl.textContent = t("اللغة الافتراضية", "Default language");
  document.querySelectorAll("[data-lang]").forEach(function (b) {
    b.setAttribute("aria-pressed", b.getAttribute("data-lang") === LANG ? "true" : "false");
  });
  var dl = document.querySelector("[data-deflang]"); if (dl) dl.value = DEFLANG;
}
function setLang(l) { LANG = l === "en" ? "en" : "ar"; lsSet("oa.lang", LANG); render(); }
function setDefLang(l) { DEFLANG = l === "en" ? "en" : "ar"; lsSet("oa.deflang", DEFLANG); setLang(DEFLANG); }
function renderFoot() {
  var f = el("foot"); if (!f) return;
  f.innerHTML = '<div class="foot-in">' + t(
    "المصدر: أوبن إير — الرسم البياني البحثي (OpenAIRE Graph)، ترخيص CC BY مع نسبة العمل للمصدر. اللقطة: " + META.retrieved_utc.slice(0, 10) +
    ". البرنامج يعمل بالكامل بدون إنترنت من بيانات مخزّنة داخله، وكل رقم فيه يحمل اسم مؤشره وسنته.",
    "Source: OpenAIRE Research Graph, licence CC BY with attribution. Snapshot: " + META.retrieved_utc.slice(0, 10) +
    ". The app runs fully offline from data stored inside it, and every figure names its indicator and year.") + "</div>";
}

/* ============================================================================
   Part 5: screens — overview, series
   ========================================================================== */
function kpiCard(label, value, unit, provText, exHtml) {
  return '<div class="card kpi"><div class="n">' + label + '</div><div class="v">' + value +
    (unit ? '<span class="u">' + esc(unit) + "</span>" : "") + "</div>" +
    (provText ? '<div class="prov">' + provText + "</div>" : "") + (exHtml || "") + "</div>";
}
function overviewFacts() {
  var items = [];
  var g = chg("P", "EG", 2010, 2025);
  if (g.ok) items.push(t(
    "منشورات مصر زادت من " + fmt(g.a) + " (" + g.y0 + ") لـ" + fmt(g.b) + " (" + g.y1 + ")، أي " + mult(g.b / g.a) +
      " في 15 سنة، بمعدل نمو سنوي مركب " + pct(g.cagr * 100, 1) + ".",
    "Egypt's publications rose from " + fmt(g.a) + " (" + g.y0 + ") to " + fmt(g.b) + " (" + g.y1 + "), " + mult(g.b / g.a) +
      " in 15 years, a compound annual growth rate of " + pct(g.cagr * 100, 1) + "."));
  var s0 = (val("P", "EG", 2010) / val("WP", "WORLD", 2010)) * 100;
  var s1 = (val("P", "EG", 2025) / val("WP", "WORLD", 2025)) * 100;
  items.push(t(
    "نصيب مصر من منشورات العالم زاد من " + pct(s0, 2) + " في 2010 لـ" + pct(s1, 2) + " في 2025؛ أي إن نصيبها كبر " + mult(s1 / s0) + ".",
    "Egypt's share of world publications rose from " + pct(s0, 2) + " in 2010 to " + pct(s1, 2) + " in 2025, so its share grew " + mult(s1 / s0) + "."));
  var o21 = val("OS", "EG", 2021), o25 = val("OS", "EG", 2025);
  items.push(t(
    "نسبة الوصول المفتوح وصلت أعلى قيمة في 2021 (" + pct(o21) + ") وبعدها نزلت لـ" + pct(o25) + " في 2025، رغم إن عدد المنشورات زاد في نفس الفترة.",
    "The open-access share peaked in 2021 (" + pct(o21) + ") and then fell to " + pct(o25) + " in 2025, even though publication volume grew over the same period."));
  var d = chg("D", "EG", 2015, 2025);
  items.push(t(
    "مجموعات البيانات زادت من " + fmt(d.a) + " (" + d.y0 + ") لـ" + fmt(d.b) + " (" + d.y1 + ")، أي " + mult(d.b / d.a) +
      "، لكنها لسه " + pct((d.b / val("P", "EG", 2025)) * 100, 1) + " من عدد المنشورات في 2025.",
    "Datasets rose from " + fmt(d.a) + " (" + d.y0 + ") to " + fmt(d.b) + " (" + d.y1 + "), " + mult(d.b / d.a) +
      ", but are still " + pct((d.b / val("P", "EG", 2025)) * 100, 1) + " of the number of publications in 2025."));
  var r = worldRank("P", "EG");
  if (r) items.push(t(
    "في نافذة 2021–2025 مصر في المرتبة " + r.rank + " من " + r.of + " دولة رجّعتهم الواجهة البرمجية، بعدد " + fmt(r.v) + " منشوراً؛ السعودية " + fmt(CC.P.SA) + " وتركيا " + fmt(CC.P.TR) + ".",
    "In the 2021–2025 window Egypt ranks " + r.rank + " of the " + r.of + " countries the API returned, with " + fmt(r.v) +
      " publications; Saudi Arabia has " + fmt(CC.P.SA) + " and Türkiye " + fmt(CC.P.TR) + "."));
  items.push(t(
    "عدد المشاريع الممولة اللي ليها منظمة مشاركة في مصر " + fmt(PROJ.total) + " مشروع فقط، مقابل " + fmt(GCC.TR) + " لتركيا و" + fmt(GCC.MA) + " للمغرب — فرق بيرجع لتغطية الرسم البياني للصناديق الوطنية، مش لحجم التمويل.",
    "Only " + fmt(PROJ.total) + " funded projects list a participating organisation in Egypt, against " + fmt(GCC.TR) +
      " for Türkiye and " + fmt(GCC.MA) + " for Morocco. That gap reflects how well the graph covers national funders, not the size of research funding."));
  var ar = LNG.EG.filter(function (x) { return x[0] === "Arabic"; })[0];
  var tot = TOTALS.pub_all;
  items.push(t(
    "من كل منشورات مصر في الرسم البياني (" + fmt(tot) + " سجل، كل السنوات) " + fmt(ar ? ar[1] : 0) + " فقط مكتوبة بالعربي، أي " + pct(((ar ? ar[1] : 0) / tot) * 100, 2) + ".",
    "Of all Egypt's publications in the graph (" + fmt(tot) + " records, all years) only " + fmt(ar ? ar[1] : 0) +
      " are in Arabic, " + pct(((ar ? ar[1] : 0) / tot) * 100, 2) + "."));
  return items;
}
function viewOverview() {
  var h = "<h2>" + t("نظرة عامة", "Overview") + "</h2>" +
    '<p class="lede">' + t("حضور مصر البحثي في الرسم البياني لأوبن إير: آخر سنة، والاتجاه، والنصيب من العالم.",
      "Egypt's research presence in the OpenAIRE graph: the latest year, the trend, and the share of the world.") + "</p>" + ex("screen:overview");
  var g = chg("P", "EG", 2010, 2025);
  var L = latest("P", "EG"), DL = latest("D", "EG"), OL = latest("O", "EG"), GL = latest("G", "EG");
  var r = worldRank("P", "EG");
  var sh = (L.v / val("WP", "WORLD", L.y)) * 100;
  var ar = LNG.EG.filter(function (x) { return x[0] === "Arabic"; })[0];
  var cards = [];
  cards.push(kpiCard(esc(t("المنشورات", "Publications")) + " · " + L.y, fmt(L.v), t("منشور", "publications"),
    nd("P") + " · " + esc(t("مصر", "Egypt")) + " · " + esc(t(META.publisher_ar, META.publisher_en)), indEx("P")));
  cards.push(kpiCard(esc(t("النمو من 2010", "Growth since 2010")), mult(g.b / g.a), t("مرة", "×"),
    "P · 2010→2025 · " + pct(g.cagr * 100, 1) + t(" في السنة", " per year"), indEx("P")));
  cards.push(kpiCard(esc(t("نصيب مصر من منشورات العالم", "Egypt's share of world publications")) + " · " + L.y, pct(sh, 2), "",
    "P÷WP · " + L.y + " · " + fmt(L.v) + " ÷ " + fmt(val("WP", "WORLD", L.y)), indEx("WP")));
  cards.push(kpiCard(esc(t("نسبة الوصول المفتوح", "Open-access share")) + " · " + OL.y, pct(val("OS", "EG", OL.y)), "",
    "O÷P · " + OL.y + " · " + fmt(OL.v) + " ÷ " + fmt(val("P", "EG", OL.y)), indEx("OS")));
  cards.push(kpiCard(esc(t("مجموعات البيانات", "Datasets")) + " · " + DL.y, fmt(DL.v), t("سجل", "records"),
    nd("D") + " · " + DL.y + " · " + pct((DL.v / L.v) * 100, 1) + t(" من المنشورات", " of publications"), indEx("D")));
  cards.push(kpiCard(esc(t("المرتبة بين دول العالم", "Rank among countries")), r ? fmt(r.rank) : "—", r ? t("من " + r.of, "of " + r.of) : "",
    t("نافذة 2021–2025", "window 2021–2025") + " · P", indEx("P")));
  cards.push(kpiCard(esc(t("مشاريع ممولة بمشاركة مصرية", "Funded projects with Egypt")), fmt(PROJ.total), t("مشروع", "projects"),
    nd("G") + " · " + esc(t("كل السنوات", "all years")) + " · " + esc(t("من " + fmt(PROJ.world_total) + " في الرسم البياني", "of " + fmt(PROJ.world_total) + " in the graph")), indEx("G")));
  cards.push(kpiCard(esc(t("منشورات بالعربية", "Publications in Arabic")), fmt(ar ? ar[1] : 0), "",
    t("كل السنوات · ", "all years · ") + pct(((ar ? ar[1] : 0) / TOTALS.pub_all) * 100, 2), indEx("P")));
  h += '<div class="grid g4">' + cards.join("") + "</div>";

  h += '<div class="card"><h3>' + t("خمس جمل محسوبة من الأرقام", "Six sentences computed from the numbers") + "</h3>" +
    '<ul class="plain">' + overviewFacts().map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul>" +
    cap(t("كل جملة مبنية على أرقام محسوبة في نفس اللحظة من اللقطة المخزّنة، ومكتوب تحتها في باقي الصفحات من أين جاء كل رقم.",
      "Every sentence is built from numbers computed at render time from the stored snapshot, and the rest of the app shows where each number comes from.")) + "</div>";

  var ys = years("P", "EG");
  h += '<div class="card"><h3>' + t("منشورات مصر سنة بسنة", "Egypt's publications year by year") + "</h3>" +
    svgLine([{ label: t("منشورات مصر", "Egypt publications"), color: COLORS[0], pts: ys.map(function (y) { return [y, val("P", "EG", y)]; }) }],
      { y0: ys[0], y1: ys[ys.length - 1], dec: 0, zero: true, aria: t("منشورات مصر", "Egypt publications") }) +
    cap(t("المحور الرأسي يبدأ من صفر عشان الفرق يبان بحجمه الحقيقي. كل نقطة عليها اسمها وسنتها لو وقفت عليها بالماوس.",
      "The vertical axis starts at zero so differences show at their true size. Hovering a point shows its year and value.")) + ex("chart:overview") + "</div>";

  var shp = ys.map(function (y) { var w = val("WP", "WORLD", y); return [y, w ? (val("P", "EG", y) / w) * 100 : null]; });
  h += '<div class="card"><h3>' + t("نصيب مصر من منشورات العالم", "Egypt's share of world publications") + "</h3>" +
    svgLine([{ label: t("النصيب %", "Share %"), color: COLORS[1], pts: shp }],
      { y0: ys[0], y1: ys[ys.length - 1], dec: 2, zero: true, height: 260, aria: t("نصيب مصر من منشورات العالم", "Egypt's share of world publications") }) +
    cap(t("النصيب = منشورات مصر ÷ منشورات العالم × 100، لنفس السنة. المحور من صفر.",
      "Share = Egypt's publications ÷ world publications × 100, same year. The axis starts at zero.")) + ex("chart:share") + "</div>";

  var rows = SERIES_CODES.map(function (code) {
    var cv = coverage(code, "EG");
    return [esc(iname(code)), '<span class="num">' + (cv.y0 || "—") + "</span>", '<span class="num">' + (cv.y1 || "—") + "</span>",
      '<span class="num">' + cv.n + "</span>",
      cv.missing.length ? esc(cv.missing.join(", ")) : t("لا يوجد", "none"),
      cv.zeros.length ? esc(cv.zeros.join(", ")) : t("لا يوجد", "none")];
  });
  h += '<div class="card"><h3>' + t("تغطية البيانات", "Data coverage") + "</h3>" +
    tbl([t("المؤشر", "Indicator"), t("أول سنة", "First year"), t("آخر سنة", "Last year"), t("سنوات فيها رقم", "Years with a number"),
      t("سنوات ناقصة", "Missing years"), t("سنوات بصفر", "Zero years")], rows) +
    cap(t("«ناقص» معناه إن السنة مش في اللقطة أصلاً؛ «صفر» معناه إن الرسم البياني رجّع صفر سجل فعلاً. الاتنين مش نفس الحاجة.",
      "“Missing” means the year is not in the snapshot at all; “zero” means the graph actually returned zero records. They are not the same thing.")) + ex("table:coverage") + "</div>";
  return h;
}

/* ---------------- series ---------------- */
function viewSeries() {
  var code = state.ind, ys = years(code, "EG");
  var from = state.from || (ys.length ? ys[0] : 2010);
  var use = ys.filter(function (y) { return y >= from; });
  var h = "<h2>" + t("السلاسل الزمنية", "Series") + "</h2>" +
    '<p class="lede">' + t("مؤشر واحد لمصر، سنة بسنة، بلا أي ملء للفراغات.", "One indicator for Egypt, year by year, with no gap filling.") + "</p>" + ex("screen:series");
  h += '<div class="card"><div class="controls"><div class="ctl-h"><span class="ctl-i">◷</span>' +
    t("اختر المؤشر والسنة", "Choose the indicator and the start year") + "</div>" +
    '<div class="ctl-row"><div class="fld"><label for="indSel">' + t("المؤشر", "Indicator") + "</label><select id=\"indSel\">" +
    SERIES_CODES.map(function (c) { return '<option value="' + c + '"' + (c === code ? " selected" : "") + ">" + esc(iname(c)) + "</option>"; }).join("") +
    "</select></div>" +
    '<div class="fld"><label for="fromSel">' + t("من سنة", "From year") + '</label><select id="fromSel">' +
    ys.map(function (y) { return '<option value="' + y + '"' + (y === from ? " selected" : "") + ">" + y + "</option>"; }).join("") +
    "</select></div>" +
    '<button type="button" class="dl" data-csv="series">' + t("تنزيل CSV", "Download CSV") + "</button></div>" +
    '<div class="ctl-notes">' + ex("ctl:indicator") + ex("ctl:export") + "</div></div>" +
    prov(code, null, t("مصر", "Egypt")) + indEx(code) + "</div>";

  var pts = use.map(function (y) { return [y, val(code, "EG", y)]; });
  h += '<div class="card"><h3>' + esc(iname(code)) + " · " + esc(t("مصر", "Egypt")) + "</h3>" +
    svgLine([{ label: iname(code), color: COLORS[0], pts: pts }],
      { y0: use[0], y1: use[use.length - 1], dec: idec(code), zero: true, aria: iname(code) }) +
    legend([{ label: iname(code), color: COLORS[0] }]) + ex("chart:series") + "</div>";

  if (code === "P") {
    var shp = use.map(function (y) { var w = val("WP", "WORLD", y); return [y, w ? (val("P", "EG", y) / w) * 100 : null]; });
    h += '<div class="card"><h3>' + t("نصيب مصر من منشورات العالم", "Egypt's share of world publications") + "</h3>" +
      svgLine([{ label: t("النصيب %", "Share %"), color: COLORS[1], pts: shp }],
        { y0: use[0], y1: use[use.length - 1], dec: 2, zero: true, height: 260, aria: t("النصيب", "Share") }) +
      cap(t("محسوب من نفس اللقطة: منشورات مصر ÷ منشورات العالم × 100.", "Computed from the same snapshot: Egypt's publications ÷ world publications × 100.")) + ex("chart:share") + "</div>";
  }
  var rows = use.map(function (y) {
    var v = val(code, "EG", y), p = code === "OS" ? val("P", "EG", y) : null, o = code === "OS" ? val("O", "EG", y) : null;
    return ['<span class="num">' + y + "</span>", v === null ? '<span class="muted">—</span>' : '<span class="num">' + fmt(v, idec(code)) + "</span>",
      '<span class="num">' + (p ? fmt(o) + " ÷ " + fmt(p) : "") + "</span>"];
  });
  h += '<div class="card"><h3>' + t("الجدول", "The table") + "</h3>" +
    tbl([t("السنة", "Year"), t("القيمة", "Value"), code === "OS" ? t("الحساب", "Computation") : ""], rows) +
    ex("table:series");
  var cv = coverage(code, "EG");
  if (cv.missing.length) h += note(t("سنوات ناقصة في اللقطة: " + cv.missing.join(", ") + ". مش صفر، ومش مقدّرة.", "Years missing from the snapshot: " + cv.missing.join(", ") + ". Not zero, and not estimated."));
  if (cv.zeros.length) h += note(t("سنوات رجّعت صفر سجل فعلاً: " + cv.zeros.join(", ") + ". العدّ ممكن يكون صفر، فمسجّل كصفر ومعلّم هنا.", "Years where the graph returned zero records: " + cv.zeros.join(", ") + ". A record count can genuinely be zero, so it is kept as zero and flagged here."));
  h += "</div>";
  return h;
}

/* ---------------- compare ---------------- */
function winLabel(code) { return code === "G" ? t("كل السنوات", "all years") : WIN; }
function viewCompare() {
  var code = state.ind;
  var h = "<h2>" + t("مقارنة الدول", "Country comparison") + "</h2>" +
    '<p class="lede">' + t("نفس المؤشر في ست دول، في نفس النافذة الزمنية، عشان المقارنة تبقى عادلة.",
      "The same indicator for six countries in the same time window, so the comparison is fair.") + "</p>" + ex("screen:compare");
  h += '<div class="card"><div class="controls"><div class="ctl-h"><span class="ctl-i">◷</span>' + t("اختر المؤشر والدول", "Choose the indicator and the countries") + "</div>" +
    '<div class="ctl-row"><div class="fld"><label for="indSelC">' + t("المؤشر", "Indicator") + '</label><select id="indSelC">' +
    COMPARE_CODES.map(function (c) { return '<option value="' + c + '"' + (c === code ? " selected" : "") + ">" + esc(iname(c)) + "</option>"; }).join("") +
    "</select></div>" +
    '<button type="button" class="dl" data-csv="compare">' + t("تنزيل CSV", "Download CSV") + "</button></div>" +
    '<div class="ctl-row"><div class="chips">' + CTC.map(function (c) {
      return '<button type="button" class="chip" data-cty="' + c + '" aria-pressed="' + (state.sel[c] ? "true" : "false") + '">' + esc(cname(c)) + "</button>";
    }).join("") + "</div></div>" +
    '<div class="ctl-notes">' + ex("ctl:countries") + ex("ctl:export") + "</div></div>" +
    prov(code, null, winLabel(code)) + indEx(code) + "</div>";

  var list = ccRank(code).filter(function (r) { return state.sel[r.cty] || r.cty === "EG"; });
  var items = list.map(function (r) { return { label: cname(r.cty), v: r.v, color: ctyColor(r.cty), suffix: winLabel(code) }; });
  h += '<div class="card"><h3>' + esc(iname(code)) + " · " + esc(winLabel(code)) + "</h3>" +
    svgBars(items, { dec: idec(code), aria: iname(code) }) + ex("chart:compare") + "</div>";

  var top = list[0], eg = null;
  list.forEach(function (r) { if (r.cty === "EG") eg = r; });
  var rows = list.map(function (r) {
    return ["<b>" + esc(cname(r.cty)) + "</b>", '<span class="num">' + fmt(r.v, idec(code)) + "</span>",
      '<span class="num">' + r.rank + " / " + list.length + "</span>",
      '<span class="num">' + (top && top.v ? sgn(r.v - top.v, idec(code)) : "—") + "</span>",
      '<span class="num">' + (eg && eg.v ? sgn(r.v - eg.v, idec(code)) : "—") + "</span>"];
  });
  h += '<div class="card"><h3>' + t("الجدول والفرق عن مصر", "Table and the gap to Egypt") + "</h3>" +
    tbl([t("الدولة", "Country"), t("القيمة", "Value"), t("الترتيب", "Rank"), t("الفرق عن الأعلى", "Gap to top"),
      t("الفرق عن مصر", "Gap to Egypt")], rows) + ex("table:compare") + "</div>";

  if (code === "P") {
    var trows = CTC.map(function (c) {
      var a = CCY.P["2015"][c], b = CCY.P["2020"][c], d = CCY.P["2025"][c];
      return ["<b>" + esc(cname(c)) + "</b>", '<span class="num">' + fmt(a) + "</span>", '<span class="num">' + fmt(b) + "</span>",
        '<span class="num">' + fmt(d) + "</span>", '<span class="num">' + mult(d / a) + "</span>"];
    });
    h += '<div class="card"><h3>' + t("ثلاث نقاط في الزمن: 2015 و2020 و2025", "Three points in time: 2015, 2020, 2025") + "</h3>" +
      tbl([t("الدولة", "Country"), "2015", "2020", "2025", t("النمو", "Growth")], trows) +
      cap(t("كل رقم سنة واحدة، مش نافذة. مقارنة سنة بسنة أنظف من مقارنة نافذة بخمس سنوات بسنة واحدة، لكن سنة واحدة فيها تقلب.",
        "Each number is a single year, not a window. A single year is cleaner than comparing a five-year window with a single year, but one year carries noise.")) +
      ex("table:compare") + "</div>";
  }
  return h;
}

/* ---------------- simulate ---------------- */
function simBase(code) {
  var L = latest(code, "EG");
  var ys = years(code, "EG").filter(function (y) { return y >= 2015; });
  var a = val(code, "EG", ys[0]), b = L.v, n = L.y - ys[0];
  var g = a > 0 && b > 0 && n > 0 ? Math.pow(b / a, 1 / n) - 1 : 0;
  return { L: L, g: g, y0: ys[0], a: a, n: n };
}
function project(code, horizon, rate) {
  var base = simBase(code), L = base.L, pts = [];
  years(code, "EG").forEach(function (y) { pts.push([y, val(code, "EG", y)]); });
  var share = IND[code].kind === "share";
  for (var y = L.y + 1; y <= horizon; y++) {
    var prev = pts[pts.length - 1][1];
    var v = share ? Math.min(100, Math.max(0, prev + rate)) : prev * (1 + rate);
    pts.push([y, v]);
  }
  return { pts: pts, base: base, share: share };
}
function rateToTarget(code, target, horizon) {
  var base = simBase(code), L = base.L, n = horizon - L.y;
  if (n <= 0 || !target) return null;
  if (IND[code].kind === "share") return (target - L.v) / n;
  return Math.pow(target / L.v, 1 / n) - 1;
}
function viewSimulate() {
  var code = state.sim.ind, hz = state.sim.horizon;
  var base = simBase(code);
  var rate = state.sim.rate === null || state.sim.rate === undefined ? base.g : state.sim.rate;
  var pr = project(code, hz, rate);
  var share = IND[code].kind === "share";
  var h = "<h2>" + t("محاكاة وإسقاط", "Simulation and projection") + "</h2>" +
    '<p class="lede">' + t("آخر رقم مقاس + معدل تختاره = إسقاط بمعادلة ظاهرة. مش بيانات، ومكتوب عليه إسقاط.",
      "The latest measured value plus a rate you choose gives a projection with the formula shown. Not data, and labelled a projection.") + "</p>" + ex("screen:simulate");
  h += '<div class="card"><div class="controls"><div class="ctl-h"><span class="ctl-i">◷</span>' + t("اختر المؤشر والأفق والمعدل", "Choose the indicator, the horizon and the rate") + "</div>" +
    '<div class="ctl-row"><div class="fld"><label for="simInd">' + t("المؤشر", "Indicator") + '</label><select id="simInd">' +
    SIM_CODES.map(function (c) { return '<option value="' + c + '"' + (c === code ? " selected" : "") + ">" + esc(iname(c)) + "</option>"; }).join("") + "</select></div>" +
    '<div class="fld"><label for="simHz">' + t("حتى سنة", "Until year") + '</label><select id="simHz">' +
    [2028, 2030, 2035, 2040].map(function (y) { return '<option value="' + y + '"' + (y === hz ? " selected" : "") + ">" + y + "</option>"; }).join("") + "</select></div>" +
    '<div class="fld"><label for="simRate">' + (share ? t("نقطة مئوية في السنة", "percentage points per year") : t("% نمو في السنة", "% growth per year")) +
    '</label><input id="simRate" type="number" step="' + (share ? "0.5" : "0.1") + '" value="' + (share ? (rate * 100).toFixed(2) : (rate * 100).toFixed(2)) + '" style="width:110px"></div>' +
    '<div class="fld"><label for="simTarget">' + t("هدف (اختياري)", "Target (optional)") + '</label><input id="simTarget" type="number" step="1" value="' +
    (state.sim.target === null ? "" : state.sim.target) + '" style="width:120px"></div>' +
    '<button type="button" class="dl" data-csv="sim">' + t("تنزيل CSV", "Download CSV") + "</button></div>" +
    '<div class="ctl-notes">' + ex("ctl:export") + "</div></div>" + indEx(code) + "</div>";

  var L = base.L;
  var end = pr.pts[pr.pts.length - 1];
  var rows = [[t("آخر قيمة مقاسة", "Latest measured value"), fmt(L.v, idec(code)), String(L.y) + " · " + t("مقاس", "measured")],
    [t("المعدل المستخدم", "Rate used"), share ? sgn(rate * 100, 2) + t(" نقطة/سنة", " pp/year") : sgn(rate * 100, 2) + "%",
      state.sim.rate === null ? t("محسوب من 2015 إلى " + L.y, "computed 2015 to " + L.y) : t("اللي اخترته", "yours")],
    [t("القيمة في " + hz, "Value in " + hz), fmt(end[1], idec(code)), t("إسقاط", "projection")]];
  h += '<div class="card"><h3>' + t("النتيجة", "The result") + "</h3>" + figs(rows) +
    formula(share
      ? "share(" + hz + ") = share(" + L.y + ") + rate × (" + hz + " − " + L.y + ")\n          = " + fmt(L.v, 1) + " + " + fmt(rate * 100, 2) + " × " + (hz - L.y) + " = " + fmt(end[1], 1) + " %"
      : "value(" + hz + ") = value(" + L.y + ") × (1 + rate)^(" + hz + " − " + L.y + ")\n          = " + fmt(L.v) + " × (1 + " + fmt(rate, 4) + ")^" + (hz - L.y) + " = " + fmt(end[1]) ) +
    cap(t("الافتراض: المعدل يفضل ثابت لحد " + hz + ". ده افتراض للعرض، ومش تنبؤ. لو المعدل اتغير، النتيجة تتغير.",
      "Assumption: the rate stays constant until " + hz + ". That is a display assumption, not a forecast. If the rate changes, the result changes.")) + "</div>";

  h += '<div class="card"><h3>' + t("المقاس والإسقاط على نفس الرسم", "Measured and projected on one chart") + "</h3>" +
    svgLine([
      { label: t("مقاس", "Measured"), color: COLORS[0], pts: pr.pts.filter(function (p) { return p[0] <= L.y; }) },
      { label: t("إسقاط", "Projection"), color: COLORS[1], dash: true, pts: pr.pts.filter(function (p) { return p[0] >= L.y; }) }
    ], { y0: pr.pts[0][0], y1: hz, dec: idec(code), zero: true, aria: iname(code) }) +
    legend([{ label: t("مقاس", "Measured"), color: COLORS[0] }, { label: t("إسقاط", "Projection"), color: COLORS[1], dash: true }]) +
    ex("chart:sim") + "</div>";

  if (state.sim.target) {
    var rr = rateToTarget(code, state.sim.target, hz);
    h += '<div class="card"><h3>' + t("الحساب العكسي: إيه المعدل المطلوب؟", "Reverse: what rate would reach the target?") + "</h3>" +
      figs([[t("الهدف في " + hz, "Target in " + hz), fmt(state.sim.target, idec(code)), iunit(code), "—"],
        [t("المعدل المطلوب", "Rate needed"), rr === null ? "—" : (share ? sgn(rr * 100, 2) + t(" نقطة/سنة", " pp/year") : sgn(rr * 100, 2) + "%"),
          "", t("من " + L.y + " لـ" + hz, "from " + L.y + " to " + hz)]]) +
      formula(share
        ? "rate = (target − share(" + L.y + ")) ÷ (" + hz + " − " + L.y + ")\n     = (" + fmt(state.sim.target, 1) + " − " + fmt(L.v, 1) + ") ÷ " + (hz - L.y) + " = " + fmt(rr * 100, 2) + " pp/year"
        : "rate = (target ÷ value(" + L.y + "))^(1/(" + hz + " − " + L.y + ")) − 1\n     = (" + fmt(state.sim.target) + " ÷ " + fmt(L.v) + ")^(1/" + (hz - L.y) + ") − 1 = " + fmt(rr * 100, 2) + "%/year") +
      cap(t("ده حساب رياضي، مش تقدير لقدرة البلد. مفيش أي ضمان إن المعدل ده ممكن أو مستدام.",
        "This is arithmetic, not an estimate of what the country can do. Nothing guarantees that rate is possible or sustainable.")) + "</div>";
  }

  /* ---------- simulation 2: share of the world ---------- */
  if (code === "P") {
    var w0 = val("WP", "WORLD", 2015), w1 = val("WP", "WORLD", 2025);
    var gw = Math.pow(w1 / w0, 1 / 10) - 1;
    var shareNow = pctOf(L.v, val("WP", "WORLD", L.y));
    var egEnd = L.v * Math.pow(1 + rate, hz - L.y);
    var wEnd = val("WP", "WORLD", L.y) * Math.pow(1 + gw, hz - L.y);
    var shareEnd = pctOf(egEnd, wEnd);
    var shareTarget = shareNow * 2;
    var rateForShare = Math.pow((shareTarget / 100) * wEnd / L.v, 1 / (hz - L.y)) - 1;
    h += '<div class="card"><h3>' + t("محاكاة ثانية: النصيب من منشورات العالم", "Simulation 2: the share of world publications") + "</h3>" +
      '<p class="lede">' + t("مصر بتنمو بالمعدل اللي اخترته، والعالم بينمو بمعدله المحسوب من 2015 لـ" + L.y + ". النصيب نتيجة الحسابين مع بعض، مش نتيجة حساب مصر لوحدها.",
        "Egypt grows at your rate while the world grows at its own rate computed from 2015 to " + L.y + ". The share is the result of both, not of Egypt alone.") + "</p>" +
      figs([[t("نصيب مصر الآن", "Egypt's share now"), pct(shareNow, 3), "", "P ÷ WP · " + L.y],
        [t("معدل العالم", "World rate"), pct(gw * 100, 2), t("في السنة", "per year"), "WP · 2015–" + L.y],
        [t("نصيب مصر في " + hz, "Egypt's share in " + hz), pct(shareEnd, 3), "", t("إسقاط", "projection")],
        [t("مضاعف النصيب", "Share multiple"), mult(shareEnd / shareNow), "", "—"]]) +
      formula("share(" + hz + ") = [P(" + L.y + ") × (1 + " + fmt(rate, 4) + ")^" + (hz - L.y) + "] ÷ [WP(" + L.y + ") × (1 + " + fmt(gw, 4) + ")^" + (hz - L.y) + "] × 100\n" +
        "            = [" + fmt(L.v) + " × " + fmt(Math.pow(1 + rate, hz - L.y), 2) + "] ÷ [" + fmt(val("WP", "WORLD", L.y)) + " × " + fmt(Math.pow(1 + gw, hz - L.y), 2) + "] × 100 = " + fmt(shareEnd, 3) + "%") +
      cap(t("الافتراض: المعدلان ثابتان حتى " + hz + ". لو معدل مصر أقل من معدل العالم، النصيب ينزل حتى لو العدد زاد.",
        "Assumption: both rates hold until " + hz + ". If Egypt's rate is below the world's, the share falls even while the count grows.")) +
      '<h3 style="margin-top:18px">' + t("الحساب العكسي: إيه المعدل الذي يضاعف النصيب؟", "Reverse: what rate would double the share?") + "</h3>" +
      figs([[t("النصيب المستهدف", "Target share"), pct(shareTarget, 3), "", "2 × " + pct(shareNow, 3)],
        [t("المعدل المطلوب", "Rate needed"), sgn(rateForShare * 100, 2), t("% في السنة", "% per year"), t("من " + L.y + " لـ" + hz, "from " + L.y + " to " + hz)]]) +
      formula("rate = ((target ÷ 100) × WP(" + hz + ") ÷ P(" + L.y + "))^(1 ÷ " + (hz - L.y) + ") − 1\n     = ((" + fmt(shareTarget, 3) + " ÷ 100) × " + fmt(wEnd) + " ÷ " + fmt(L.v) + ")^(1/" + (hz - L.y) + ") − 1 = " + fmt(rateForShare * 100, 2) + "%") +
      "</div>";
  }

  /* ---------- simulation 3: catching the country just above ---------- */
  var f25 = CCY.P["2025"] || {};
  var rankList = Object.keys(f25).map(function (c) { return { c: c, v: f25[c] }; }).sort(function (a, b) { return b.v - a.v; });
  var idx = rankList.map(function (x) { return x.c; }).indexOf("EG");
  if (code === "P" && idx > 0) {
    var peer = rankList[idx - 1];
    var pA = getIn(CCY.P["2015"], peer.c), gp = pA ? Math.pow(peer.v / pA, 1 / 10) - 1 : null;
    var yrs = (gp !== null && rate > gp) ? Math.log(peer.v / L.v) / Math.log((1 + rate) / (1 + gp)) : null;
    var rateToPass = gp === null ? null : Math.pow(peer.v / L.v, 1 / (hz - L.y)) * (1 + gp) - 1;
    h += '<div class="card"><h3>' + t("محاكاة ثالثة: اللحاق بالدولة التي فوق مصر", "Simulation 3: catching the country just above Egypt") + "</h3>" +
      '<p class="lede">' + t("الدولة التي فوق مصر في 2025 هي " + cname(peer.c) + " بعدد " + fmt(peer.v) + " منشوراً. الحساب بيستخدم معدل مصر اللي اخترته ومعدلها المحسوب من 2015 لـ2025.",
        "The country just above Egypt in 2025 is " + cname(peer.c) + " with " + fmt(peer.v) + " publications. The calculation uses Egypt's chosen rate and the other country's rate computed from 2015 to 2025.") + "</p>" +
      figs([[t("الدولة", "Country"), cname(peer.c), "", fmt(peer.v)],
        [t("معدلها", "Its rate"), gp === null ? "—" : pct(gp * 100, 2), t("في السنة", "per year"), "2015–2025"],
        [t("السنوات للتعادل", "Years to draw level"), yrs === null ? t("لا يحدث", "never") : fmt(yrs, 1), t("سنة", "years"), t("إسقاط", "projection")],
        [t("معدل مصر للتعادل حتى " + hz, "Egypt's rate to draw level by " + hz), rateToPass === null ? "—" : sgn(rateToPass * 100, 2), t("% في السنة", "% per year"), t("حساب عكسي", "reverse")]]) +
      formula("years = ln(V(" + cname(peer.c) + ") ÷ V(EG)) ÷ ln((1 + gEG) ÷ (1 + g" + cname(peer.c) + "))\n" +
        "      = ln(" + fmt(peer.v) + " ÷ " + fmt(L.v) + ") ÷ ln(" + fmt((1 + rate) / (1 + (gp || 0)), 4) + ") = " + (yrs === null ? t("غير ممكن", "not possible") : fmt(yrs, 2)) + "\n" +
        "g(EG to " + hz + ") = (V ÷ V(EG))^(1/" + (hz - L.y) + ") × (1 + g" + cname(peer.c) + ") − 1 = " + (rateToPass === null ? "—" : fmt(rateToPass * 100, 2) + "%")) +
      cap(t("الحساب يفترض أن معدل الدولة الأخرى ثابت كما كان في 2015–2025، وهو افتراض قوي. النتيجة إسقاط حسابي لا توقع.",
        "The calculation assumes the other country's rate stays as it was in 2015–2025, which is a strong assumption. The result is arithmetic, not a forecast.")) + "</div>";
  }

  /* ---------- simulation 4: three scenarios side by side ---------- */
  if (IND[code].kind !== "share") {
    var rs = [rate / 2, rate, rate * 1.5], srows = [];
    rs.forEach(function (r) {
      srows.push([sgn(r * 100, 2) + "%", "num:" + fmt(L.v * Math.pow(1 + r, hz - L.y)), "num:" + mult(Math.pow(1 + r, hz - L.y))]);
    });
    h += '<div class="card"><h3>' + t("محاكاة رابعة: ثلاث حالات جنب بعض", "Simulation 4: three scenarios side by side") + "</h3>" +
      '<p class="lede">' + t("نفس نقطة البداية، وثلاثة معدلات: نصف المعدل، والمعدل، ومعدل أعلى بالنصف. الفرق بينهم هو أثر المعدل وحده.",
        "Same starting point and three rates: half, the rate itself, and half again above it. The gap between them is the effect of the rate alone.") + "</p>" +
      tbl([t("المعدل", "Rate"), t("القيمة في " + hz, "Value in " + hz), t("المضاعف", "Multiple")], srows) +
      formula("value(" + hz + ") = " + fmt(L.v) + " × (1 + rate)^" + (hz - L.y) + "\n" + rs.map(function (r) {
        return "rate = " + fmt(r, 4) + " → " + fmt(L.v * Math.pow(1 + r, hz - L.y));
      }).join("\n") +
        "\n" + t("الفرق بين نصف المعدل والمعدل الأعلى = ", "Gap between half and one-and-a-half = ") + fmt(L.v * Math.pow(1 + rs[2], hz - L.y) - L.v * Math.pow(1 + rs[0], hz - L.y))) +
      cap(t("الحالات الثلاث كلها إسقاط من نفس الرقم المقاس، وليست بيانات. الفرق بينها يقيس حساسية النتيجة للمعدل، وهي كبيرة عادة.",
        "All three are projections from the same measured number, not data. The gap between them measures how sensitive the result is to the rate, which is usually large.")) + "</div>";
  }
  return h;
}

/* ============================================================================
   Part 6: the numbered analyses, sources screen, wiring
   ========================================================================== */
var SECS = [], ANA = [];
function sec(id, ar, en) { SECS.push({ id: id, ar: ar, en: en }); }
function ana(o) { o.n = ANA.length + 1; ANA.push(o); return o; }
function secName(id) { for (var i = 0; i < SECS.length; i++) if (SECS[i].id === id) return t(SECS[i].ar, SECS[i].en); return ""; }

@@ANA@@
function anaBody(a) {
  var r = a.run();
  var h = r.html || "";
  if (r.f) h += formula(r.f);
  if (r.as) h += cap("<b>" + t("الافتراض", "Assumption") + ":</b> " + r.as);
  if (r.cn) h += concl(r.cn);
  return h;
}
function anaExplain(a) {
  var e = a.ex;
  if (!e) return "";
  return '<details class="explain"><summary>' + t("شرح مبسط", "Plain explanation") + '</summary><div class="ex-body">' +
    '<p><span class="ex-l">' + t("ما الذي يقيسه", "What it measures") + "</span>" + t(e.what[0], e.what[1]) + "</p>" +
    '<p><span class="ex-l">' + t("مثال من الحياة", "An everyday analogy") + "</span>" + t(e.ana[0], e.ana[1]) + "</p>" +
    '<p><span class="ex-l">' + t("من أين تأتي الأرقام", "Where the numbers come from") + "</span>" +
      (e.where ? t(e.where[0], e.where[1]) : provInline(a.inds)) + "</p>" +
    '<p><span class="ex-l">' + t("لماذا يهم", "Why it matters") + "</span>" + t(e.why[0], e.why[1]) + "</p>" +
    "</div></details>";
}
function provInline(inds) {
  if (!inds || !inds.length) return "";
  return inds.map(function (c) {
    var L = latest(c, "EG");
    return nd(c) + " (" + esc(iname(c)) + (L ? ", " + t("آخر سنة ", "latest ") + L.y : "") + ")";
  }).join(" · ") + " · " + esc(t(META.publisher_ar, META.publisher_en));
}
function anaCard(a) {
  var lbl = t("نسخ رابط التحليل ", "Copy link to analysis ");
  return '<section class="ana" id="a' + a.n + '" data-n="' + a.n + '" data-sec="' + a.sec + '">' +
    '<div class="ana-h"><span class="ana-n" aria-hidden="true">' + a.n + "</span>" +
    '<div class="ana-ht"><div class="ana-t">' + esc(t(a.t[0], a.t[1])) + "</div>" +
    '<div class="ana-s">' + esc(t(a.s[0], a.s[1])) + "</div></div>" +
    '<button type="button" class="ana-link" data-copy="' + a.n + '" title="' + esc(lbl + a.n) + '" aria-label="' + esc(lbl + a.n) + '">' +
    t("رابط", "Link") + "</button></div>" +
    '<div class="ana-b">' + anaBody(a) + "</div>" + anaExplain(a) + "</section>";
}
function normQ(s) {
  return String(s || "").toLowerCase()
    .replace(/[\u064B-\u065F\u0670\u0640]/g, "").replace(/[أإآٱ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه")
    .replace(/\s+/g, " ").trim();
}
function viewAnalyses() {
  var h = "<h2>" + t("التحليلات المرقّمة", "Numbered analyses") + "</h2>" +
    '<p class="lede">' + t("كل تحليل بيحسب أرقامه من اللقطة المخزّنة، وبيعرض المعادلة والافتراض والخلاصة. مفيش استنتاج عن الأسباب.",
      "Each analysis computes its figures from the stored snapshot and shows the formula, the assumption and the conclusion. None of them infers causes.") + "</p>" + ex("screen:analyses");
  h += '<div class="card"><div class="controls"><div class="ctl-row"><div class="fld" style="flex:1 1 320px">' +
    '<label for="anaQ">' + t("ابحث في التحليلات", "Search the analyses") + '</label>' +
    '<input id="anaQ" type="search" value="' + esc(state.anaQ) + '" placeholder="' +
    esc(t("مثال: بيانات، وصول مفتوح، 12", "e.g. datasets, open access, 12")) + '" style="width:100%"></div></div>' +
    '<div class="ctl-notes">' + ex("ctl:export") + "</div></div>";
  h += '<div class="toc">';
  SECS.forEach(function (s) {
    var list = ANA.filter(function (a) { return a.sec === s.id; });
    if (!list.length) return;
    h += '<div class="toc-s"><div class="toc-h">' + esc(t(s.ar, s.en)) + " · " + list.length + '</div><div class="toc-l">' +
      list.map(function (a) { return '<a href="#a' + a.n + '" data-goto="' + a.n + '"><span class="toc-n">' + a.n + "</span>" + esc(t(a.t[0], a.t[1])) + "</a>"; }).join("") +
      "</div></div>";
  });
  h += "</div></div>";
  SECS.forEach(function (s) {
    var list = ANA.filter(function (a) { return a.sec === s.id; });
    if (!list.length) return;
    h += '<div class="sec-h"><h3>' + esc(t(s.ar, s.en)) + "</h3><span><bdi>" + list[0].n + "–" + list[list.length - 1].n + "</bdi></span></div>";
    list.forEach(function (a) {
      a._q = normQ([a.n, a.t[0], a.t[1], a.s[0], a.s[1], (a.inds || []).join(" ")].join(" "));
      h += anaCard(a);
    });
  });
  return h;
}
function applyAnaFilter() {
  var q = normQ(state.anaQ);
  ANA.forEach(function (a) {
    var card = el("a" + a.n); if (!card) return;
    var show = !q || (a._q && a._q.indexOf(q) >= 0);
    card.style.display = show ? "" : "none";
  });
  document.querySelectorAll(".sec-h").forEach(function (sh) {
    var nx = sh.nextElementSibling, any = false;
    while (nx && nx.classList && nx.classList.contains("ana")) {
      if (nx.style.display !== "none") any = true;
      nx = nx.nextElementSibling;
    }
    sh.style.display = any ? "" : "none";
  });
}

/* ---------------- sources & method ---------------- */
function viewSources() {
  var h = "<h2>" + t("المصادر والمنهج", "Sources and method") + "</h2>" +
    '<p class="lede">' + t("مين نشر البيانات، إزاي اتسحبت، وإيه اللي هي مش بتقوله.", "Who published the data, how it was downloaded, and what it does not say.") + "</p>" + ex("screen:sources");
  h += '<div class="card"><h3>' + t("المصدر", "The source") + "</h3>" +
    '<ul class="assump">' +
    '<li><span class="k">' + t("الناشر", "Publisher") + '</span><span class="val">' + esc(t(META.publisher_ar, META.publisher_en)) + "</span></li>" +
    '<li><span class="k">' + t("البوابة", "Portal") + '</span><span class="val"><a href="' + esc(META.portal) + '" target="_blank" rel="noopener">' + esc(META.portal) + "</a></span></li>" +
    '<li><span class="k">' + t("الواجهة البرمجية", "API") + '</span><span class="val">' + esc(META.api) + " — " + esc(META.api_version) + "</span></li>" +
    '<li><span class="k">' + t("الترخيص كما تعلنه أوبن إير", "Licence as OpenAIRE states it") + '</span><span class="val">' + esc(META.licence) + "</span></li>" +
    '<li><span class="k">' + t("بيانات الرسم البياني الكاملة", "Full graph dataset") + '</span><span class="val">' + esc(META.dataset_doi) + "</span></li>" +
    '<li><span class="k">' + t("تاريخ سحب اللقطة", "Snapshot downloaded") + '</span><span class="val">' + esc(META.retrieved_utc) + "</span></li>" +
    '<li><span class="k">' + t("عدد الطلبات", "Requests sent") + '</span><span class="val">' + fmt(META.requests) + " " + t("طلباً، واحداً بعد الآخر", "requests, one after another") + "</span></li>" +
    "</ul>" + ex("method:source") +
    note(t("<b>الترخيص CC BY</b> معناه: الاستخدام مسموح تجارياً وغير تجاري بشرط نسبة العمل لأوبن إير كمصدر. لكن الرسم البياني بيجمع بيانات من مستودعات كتير لكل واحدة ترخيصها، فالترخيص هنا على الميتاداتا المجمّعة، ومش بديل عن ترخيص النص الكامل لأي ورقة.",
           "<b>The CC BY licence</b> allows commercial and non-commercial reuse as long as OpenAIRE is acknowledged as the source. But the graph aggregates metadata from many repositories with their own licences, so this covers the aggregated metadata, not the full text of any individual paper.")) + "</div>";

  var list = SERIES_CODES.concat(["WP"]).map(function (c) {
    var i = IND[c], cv = coverage(c, c === "WP" ? "WORLD" : "EG");
    return '<div class="ind-row"><div><b>' + esc(i.en) + '</b><div class="prov">' + nd(c) + " · " + esc(i.unit_en) +
      '</div><div class="prov">' + esc(i.ar) + "</div></div>" +
      '<div class="prov">' + t("السنوات", "Years") + ": " + (cv.y0 || "—") + "–" + (cv.y1 || "—") + "<br>" +
      t("قيم", "Values") + ": " + cv.n + "<br>" +
      t("سنوات ناقصة", "Missing years") + ": " + (cv.missing.length ? cv.missing.join(", ") : t("لا يوجد", "none")) + "</div>" +
      '<div class="prov">' + esc(t(i.note_ar, i.note_en)) + "</div></div>";
  }).join("");
  h += '<div class="card"><h3>' + t("المؤشرات المستخدمة", "The indicators used") + "</h3>" +
    '<div class="ind-list">' + list + "</div>" + ex("method:formula") + "</div>";

  h += '<div class="card"><h3>' + t("إزاي اتسحبت البيانات", "How the data were downloaded") + "</h3>" +
    "<p>" + t("كل رقم في البرنامج جه من طلب واحد للواجهة البرمجية، والعدد الكلي اتقرأ من <code>header.numFound</code> في الرد. مفيش أي طلب شبكة وقت التشغيل، ومفيش أي حساب خارج الملف.",
      "Every number in the app came from one API request, reading the total from <code>header.numFound</code> in the response. There is no network request at run time and no computation outside the file.") + "</p>" +
    formula("GET " + META.api + "research-products?filter=countries.code:EG,type:publication,publicationYear:2025\n\nGET " + META.api + "research-products?filter=type:publication,fromPublicationYear:2021,toPublicationYear:2025&group_by=countries.code\n\nGET " + META.api + "projects?filter=organizationCountry:EG&select=id,startDate,endDate,funding,granted&page_size=100") +
    cap(t("الأول: عدّ سنة واحدة. التاني: عدّ نافذة لكل الدول مرة واحدة. التالت: سجلات المشاريع الـ435 نفسها.",
      "First: a single-year count. Second: a window count for every country in one request. Third: the 435 project records themselves.")) + "</div>";

  h += '<div class="card"><h3>' + t("أخطاء وتنبيهات في البيانات نفسها", "Data problems found and flagged") + "</h3>" +
    '<ul class="plain">' +
    "<li>" + t("<b>مجموع الأنواع = الكل:</b> تحقق 2024: " + fmt(CHK.type_identity_2024.pub) + " + " + fmt(CHK.type_identity_2024.data) + " + " +
      fmt(CHK.type_identity_2024.soft) + " + " + fmt(CHK.type_identity_2024.other) + " = " + fmt(CHK.type_identity_2024.sum) + "، وهو نفس مجموع «كل المخرجات» بالحرف.",
      "<b>Types add up to the total:</b> 2024 check: " + fmt(CHK.type_identity_2024.pub) + " + " + fmt(CHK.type_identity_2024.data) + " + " +
      fmt(CHK.type_identity_2024.soft) + " + " + fmt(CHK.type_identity_2024.other) + " = " + fmt(CHK.type_identity_2024.sum) + ", exactly the all-types total.") + "</li>" +
    "<li>" + t("<b>سجلات البيانات في العالم غير مستقرة سنة بسنة:</b> " + fmt(CHK.world_dataset_jump["2017"]) + " في 2017 مقابل " +
      fmt(CHK.world_dataset_jump["2018"]) + " في 2018. لذلك البرنامج <b>لا</b> يحسب نصيب مصر من مخرجات العالم لكل الأنواع، ويستخدم المنشورات فقط كمقام.",
      "<b>World dataset records swing year to year:</b> " + fmt(CHK.world_dataset_jump["2017"]) + " in 2017 against " +
      fmt(CHK.world_dataset_jump["2018"]) + " in 2018. So the app does <b>not</b> compute Egypt's share of all-type world output, and uses publications only as the denominator.") + "</li>" +
    "<li>" + t("<b>ألوان الوصول المفتوح ناقصة لبعض السجلات:</b> " + fmt(TOTALS.oa_all) + " منشوراً مفتوحاً في كل السنوات، منهم " +
      fmt(TOTALS.oa_colour_sum) + " لهم لون مصنّف، أي " + pct(100 - (TOTALS.oa_colour_sum / TOTALS.oa_all) * 100, 1) + " بدون لون. التحليل بيقول ده صراحة.",
      "<b>Open-access colours are missing for some records:</b> " + fmt(TOTALS.oa_all) + " open publications across all years, of which " +
      fmt(TOTALS.oa_colour_sum) + " carry a classified colour, so " + pct(100 - (TOTALS.oa_colour_sum / TOTALS.oa_all) * 100, 1) + " have none. The analysis says so.") + "</li>" +
    "<li>" + t("<b>صفر البرمجيات في 2017</b> بين 8 في 2016 و3 في 2018: عدّ سجلات ممكن يكون صفر فعلاً، فمسجّل صفر ومعلّم، ومش مستبدل بتقدير.",
      "<b>The software zero in 2017</b> between 8 in 2016 and 3 in 2018: a record count can genuinely be zero, so it is kept and flagged, not replaced by an estimate.") + "</li>" +
    "<li>" + t("<b>قوائم الدول في الرد محدودة بـ100 دولة:</b> ترتيب مصر محسوب بين الـ100 اللي رجّعتهم الواجهة، ومش بين كل دول العالم. البرنامج بيقول «من 100» في كل مكان.",
      "<b>Country facet lists are capped at 100:</b> Egypt's rank is computed among the 100 countries the API returned, not all countries. The app says “of 100” everywhere.") + "</li>" +
    "<li>" + t("<b>روابط المشاريع ناقصة:</b> المشروع بيتحسب لمصر لو فيه منظمة مشاركة مصرية في الرسم البياني. تغطية الصناديق الوطنية غير متساوية، فالمقارنة بين الدول في المشاريع غير عادلة بطبيعتها.",
      "<b>Project links are incomplete:</b> a project counts for Egypt when an Egyptian participating organisation is linked in the graph. Coverage of national funders is uneven, so cross-country project comparisons are inherently unfair.") + "</li>" +
    "</ul>" + ex("method:limits") + "</div>";

  h += '<div class="card"><h3>' + t("إيه اللي البيانات مش بتقوله", "What the data do not say") + "</h3>" +
    '<ul class="plain">' +
    "<li>" + t("جودة البحث مش موجودة: عدّ السجلات مابيقولش إذا كان البحث قوي ولا ضعيف. الاستشهادات موجودة لسجلات قليلة فقط.", "Research quality is absent: a record count says nothing about how good the work is, and citations exist for only some records.") + "</li>" +
    "<li>" + t("مفيش أرقام فلوس لمصر: مبالغ المشاريع المسجلة هي ميزانية المشروع كله، ومش نصيب مصر فيه.", "No money for Egypt: recorded project amounts are the whole project budget, not Egypt's share.") + "</li>" +
    "<li>" + t("الانتماء المؤسسي ممكن يكون ناقص أو غلط في السجل الأصلي، وأوبن إير بينقل اللي لقاه.", "Institutional affiliation can be missing or wrong in the original record, and OpenAIRE carries what it found.") + "</li>" +
    "<li>" + t("نفس البحث ممكن يتحسب أكتر من مرة لو جاي من أكتر من مصدر؛ الرسم البياني بيحاول يدمج، ومش دايماً بينجح.", "The same work can be counted more than once when it comes from several sources; the graph de-duplicates and does not always succeed.") + "</li>" +
    "<li>" + t("مفيش تفصيل داخل مصر (محافظات أو جامعات) في هذه اللقطة.", "There is no sub-national breakdown (governorates or universities) in this snapshot.") + "</li>" +
    "</ul>" + "</div>";

  h += '<div class="card"><h3>' + t("تحقق بنفسك", "Check it yourself") + "</h3>" +
    "<p>" + t("أي رقم في البرنامج تقدر تتأكد منه في دقيقة: افتح رابط الطلب المكتوب تحت المؤشر، شوف <code>header.numFound</code>، وقارن.",
      "Any number here can be checked in a minute: open the request link shown under the indicator, read <code>header.numFound</code>, and compare.") + "</p>" +
    '<div class="ctl-notes"><button type="button" class="dl" data-csv="sources">' + t("تنزيل كل البيانات CSV", "Download all data as CSV") + "</button></div></div>";
  return h;
}

/* ---------------- CSV builders ---------------- */
function csvRows(which) {
  var rows = [];
  if (which === "overview" || which === "sources") {
    rows.push(["indicator_code", "indicator_ar", "indicator_en", "unit_en", "country", "year", "value"]);
    SERIES_CODES.forEach(function (c) {
      var cty = "EG";
      years(c, cty).forEach(function (y) { rows.push([c, IND[c].ar, IND[c].en, IND[c].unit_en, cty, y, val(c, cty, y)]); });
    });
    years("WP", "WORLD").forEach(function (y) { rows.push(["WP", IND.WP.ar, IND.WP.en, IND.WP.unit_en, "WORLD", y, val("WP", "WORLD", y)]); });
    if (which === "overview") {
      var out = [["indicator_code", "indicator_en", "first_year", "last_year", "years_with_value", "missing_years", "zero_years"]];
      SERIES_CODES.forEach(function (c) {
        var cv = coverage(c, "EG");
        out.push([c, IND[c].en, cv.y0, cv.y1, cv.n, cv.missing.join(" "), cv.zeros.join(" ")]);
      });
      return out;
    }
    return rows;
  }
  if (which === "series") {
    rows.push(["indicator_code", "indicator_en", "country", "year", "value"]);
    years(state.ind, "EG").forEach(function (y) { if (y >= (state.from || 0)) rows.push([state.ind, IND[state.ind].en, "EG", y, val(state.ind, "EG", y)]); });
    return rows;
  }
  if (which === "compare") {
    rows.push(["indicator_code", "indicator_en", "country", "window", "value", "rank_among_six"]);
    ccRank(state.ind).forEach(function (r) { rows.push([state.ind, IND[state.ind].en, r.cty, winLabel(state.ind), r.v, r.rank]); });
    return rows;
  }
  if (which === "sim") {
    var code = state.sim.ind, base = simBase(code);
    var rate = state.sim.rate === null || state.sim.rate === undefined ? base.g : state.sim.rate;
    var pr = project(code, state.sim.horizon, rate);
    rows.push(["indicator_code", "indicator_en", "year", "measured", "projection", "rate_per_year"]);
    pr.pts.forEach(function (p) {
      rows.push([code, IND[code].en, p[0], p[0] <= base.L.y ? val(code, "EG", p[0]) : "", p[0] > base.L.y ? p[1] : "",
        IND[code].kind === "share" ? rate * 100 : rate]);
    });
    return rows;
  }
  return rows;
}
function view() {
  switch (state.screen) {
    case "series": return viewSeries();
    case "compare": return viewCompare();
    case "simulate": return viewSimulate();
    case "analyses": return viewAnalyses();
    case "sources": return viewSources();
    default: return viewOverview();
  }
}
var ERRORS = [];
window.addEventListener("error", function (e) { ERRORS.push(String(e.message || e.error || "error")); });

function render() {
  renderHead(); renderTabs();
  var v = el("view");
  v.innerHTML = view();
  renderFoot();
  var posbar = el("posbar");
  if (posbar) posbar.classList.toggle("on", state.screen === "analyses");
  if (state.screen === "analyses") {
    applyAnaFilter();
    var q = el("anaQ");
    if (q) q.addEventListener("input", function () { state.anaQ = q.value; applyAnaFilter(); });
    if (state.jump) {
      var card = el("a" + state.jump);
      if (card) setTimeout(function () { card.scrollIntoView({ block: "start" }); }, 30);
      state.jump = null;
    }
  }
  setHash();
}

/* ---------------- events ---------------- */
document.addEventListener("click", function (ev) {
  var b = ev.target.closest ? ev.target.closest("[data-tab],[data-lang],[data-cty],[data-csv],[data-goto],[data-copy]") : null;
  if (!b) return;
  if (b.hasAttribute("data-tab")) { state.screen = b.getAttribute("data-tab"); render(); window.scrollTo(0, 0); return; }
  if (b.hasAttribute("data-lang")) { setLang(b.getAttribute("data-lang")); return; }
  if (b.hasAttribute("data-cty")) {
    var c = b.getAttribute("data-cty");
    if (c === "EG") { state.sel.EG = true; } else state.sel[c] = !state.sel[c];
    var any = CTC.some(function (k) { return k !== "EG" && state.sel[k]; });
    if (!any) state.sel.EG = true;
    render(); return;
  }
  if (b.hasAttribute("data-csv")) {
    var w = b.getAttribute("data-csv");
    csvDownload("openaire-" + w + "-" + new Date().toISOString().slice(0, 10) + ".csv", csvRows(w));
    return;
  }
  if (b.hasAttribute("data-goto")) {
    var n = b.getAttribute("data-goto"), c2 = el("a" + n);
    if (c2) c2.scrollIntoView({ block: "start" });
    return;
  }
  if (b.hasAttribute("data-copy")) {
    var nn = b.getAttribute("data-copy");
    var url = location.href.split("#")[0] + "#a" + nn;
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(function () { toast(t("تم نسخ الرابط", "Link copied")); }, function () { toast(url); });
    else toast(url);
    return;
  }
});
document.addEventListener("change", function (ev) {
  var x = ev.target;
  if (x.id === "indSel") { state.ind = x.value; state.from = undefined; render(); return; }
  if (x.id === "indSelC") { state.ind = x.value; render(); return; }
  if (x.id === "fromSel") { state.from = Number(x.value); render(); return; }
  if (x.id === "simInd") { state.sim.ind = x.value; state.sim.rate = null; state.sim.target = null; render(); return; }
  if (x.id === "simHz") { state.sim.horizon = Number(x.value); render(); return; }
  if (x.id === "simRate") { state.sim.rate = Number(x.value) / 100; render(); return; }
  if (x.id === "simTarget") { state.sim.target = x.value === "" ? null : Number(x.value); render(); return; }
  if (x.hasAttribute("data-deflang")) { setDefLang(x.value); return; }
});

/* ---------------- boot ---------------- */
function boot() {
  var m = /[?&]lang=(ar|en)/.exec(location.search);
  if (m) { LANG = m[1]; lsSet("oa.lang", LANG); }
  readHash();
  render();
  if (/[?&]selftest=1/.test(location.search)) selfTest();
}
function selfTest() {
  var rep = { errors: [], steps: 0, langs: {} };
  var tabIds = TABS.map(function (x) { return x.id; });
  ["ar", "en"].forEach(function (lg) {
    LANG = lg; render();
    var r = { screens: {}, analyses: 0, details: 0, charts: 0, tables: 0 };
    tabIds.forEach(function (id) {
      state.screen = id; render();
      var v = el("view");
      r.screens[id] = { chars: (v.textContent || "").length, charts: v.querySelectorAll("svg.chart").length,
        tables: v.querySelectorAll("table").length, expl: v.querySelectorAll("details.explain").length };
      r.charts += v.querySelectorAll("svg.chart").length;
      r.tables += v.querySelectorAll("table").length;
      rep.steps++;
    });
    state.screen = "analyses"; render();
    ANA.forEach(function (a) {
      var card = el("a" + a.n);
      if (card && (card.textContent || "").length > 120) r.analyses++;
      if (card) r.details += card.querySelectorAll("details.explain").length;
    });
    document.querySelectorAll("details.explain").forEach(function (x) { x.open = true; rep.steps++; });
    var q = el("anaQ"); if (q) { q.value = "بيانات"; q.dispatchEvent(new Event("input", { bubbles: true })); rep.steps++; }
    state.screen = "series"; state.ind = "P"; render();
    var s = el("indSel"); if (s) { s.value = "D"; s.dispatchEvent(new Event("change", { bubbles: true })); rep.steps++; }
    var fs = el("fromSel"); if (fs) { fs.value = fs.options[Math.min(2, fs.options.length - 1)].value; fs.dispatchEvent(new Event("change", { bubbles: true })); rep.steps++; }
    state.screen = "compare"; state.ind = "OS"; render();
    var chip = document.querySelector('[data-cty="TR"]'); if (chip) { chip.click(); rep.steps++; }
    var sc = el("indSelC"); if (sc) { sc.value = "D"; sc.dispatchEvent(new Event("change", { bubbles: true })); rep.steps++; }
    state.screen = "simulate"; render();
    ["simHz", "simInd"].forEach(function (id) {
      var x = el(id); if (x) { x.value = x.options[x.options.length - 1].value; x.dispatchEvent(new Event("change", { bubbles: true })); rep.steps++; }
    });
    var rr = el("simRate"); if (rr) { rr.value = "5"; rr.dispatchEvent(new Event("change", { bubbles: true })); rep.steps++; }
    var tg = el("simTarget"); if (tg) { tg.value = "100000"; tg.dispatchEvent(new Event("change", { bubbles: true })); rep.steps++; }
    rep.langs[lg] = r;
  });
  rep.errors = ERRORS.slice();
  rep.counts = { analyses: ANA.length, sections: SECS.length, indicators: SERIES_CODES.length, countries: CTC.length };
  var pre = document.createElement("pre");
  pre.id = "selftest";
  pre.textContent = "SELFTEST " + JSON.stringify(rep);
  document.body.appendChild(pre);
  window.__SELFTEST__ = rep;
}
boot();
})();
