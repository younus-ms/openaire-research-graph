#!/usr/bin/env python3
"""data/raw/*.json  ->  data/snapshot.json

Counts only. No modelling, no filling, no estimates: every number here is either
header.numFound or one facet value from one raw answer. Anything the app derives
(open-access share, ratios, projections) is derived inside the app from these
counts, so a figure can never drift from its source.

Run:  python3 build_snapshot.py
"""
import json, os, statistics, datetime, collections

HERE = os.path.dirname(os.path.abspath(__file__))
RAW = os.path.join(HERE, "data", "raw")
OUT = os.path.join(HERE, "data", "snapshot.json")

CACHE = {}
def raw(tag):
    if tag not in CACHE:
        with open(os.path.join(RAW, tag + ".json"), encoding="utf-8") as f:
            CACHE[tag] = json.load(f)
    return CACHE[tag]

def nf(tag):
    """header.numFound of one answer."""
    return raw(tag)["header"]["numFound"]

def facet(tag, name):
    """one facet block of one answer, as {value: count}."""
    return (raw(tag).get("facets") or {}).get(name) or {}

def pairs(tag, name):
    """one facet block as [[value, count], ...] sorted by count, biggest first."""
    return sorted(facet(tag, name).items(), key=lambda kv: -kv[1])

COUNTRIES = [("EG", "مصر", "Egypt"), ("SA", "السعودية", "Saudi Arabia"), ("MA", "المغرب", "Morocco"),
             ("JO", "الأردن", "Jordan"), ("TR", "تركيا", "Türkiye"), ("ZA", "جنوب أفريقيا", "South Africa")]

snap = {}

# ---------------------------------------------------------------- meta
retrieved = max(os.path.getmtime(os.path.join(RAW, f)) for f in os.listdir(RAW))
nreq = 0
log = os.path.join(HERE, "data", "requests.log")
if os.path.exists(log):
    with open(log, encoding="utf-8") as f:
        nreq = sum(1 for line in f if line.strip() and not line.startswith("#"))

snap["meta"] = {
    "app_ar": "أوبن إير — خريطة البحث العلمي",
    "app_en": "OpenAIRE research graph",
    "publisher_ar": "أوبن إير (OpenAIRE) — الرسم البياني البحثي",
    "publisher_en": "OpenAIRE — the OpenAIRE Research Graph",
    "portal": "https://explore.openaire.eu/",
    "api": "https://api.openaire.eu/graph/v4/",
    "api_version": "Graph API v4 (filter-based queries, beta); V3 is the stable line",
    "licence": "CC BY — attribution to OpenAIRE required; commercial reuse permitted",
    "licence_url": "https://graph.openaire.eu/docs/apis/terms",
    "dataset_doi": "https://doi.org/10.5281/zenodo.3516917",
    "retrieved_utc": datetime.datetime.utcfromtimestamp(retrieved).strftime("%Y-%m-%dT%H:%M:%SZ"),
    "requests": nreq,
    "countries": [{"code": c, "ar": a, "en": e} for c, a, e in COUNTRIES],
    "indicators": [
        {"code": "P", "ar": "المنشورات", "en": "Publications", "unit_ar": "منشور", "unit_en": "publications",
         "dec": 0, "y0": 2010, "y1": 2025,
         "note_ar": "عدد سجلات النوع publication في الرسم البياني، سنة النشر، لدولة مصر (أو العالم في السلسلة العالمية).",
         "note_en": "Count of records typed publication in the graph, by publication year, for Egypt (or the world in the world series)."},
        {"code": "A", "ar": "كل مخرجات البحث", "en": "All research products", "unit_ar": "سجل", "unit_en": "records",
         "dec": 0, "y0": 2015, "y1": 2025,
         "note_ar": "كل الأنواع: منشورات + بيانات + برمجيات + أخرى، من توزيع النوع في نفس السنة.",
         "note_en": "Every type: publications + datasets + software + other, from the type facet for the same year."},
        {"code": "D", "ar": "مجموعات البيانات", "en": "Datasets", "unit_ar": "سجل", "unit_en": "records",
         "dec": 0, "y0": 2015, "y1": 2025,
         "note_ar": "سجلات النوع dataset فقط.", "note_en": "Records of type dataset only."},
        {"code": "S", "ar": "البرمجيات", "en": "Software", "unit_ar": "سجل", "unit_en": "records",
         "dec": 0, "y0": 2015, "y1": 2025,
         "note_ar": "سجلات النوع software فقط. أعداد صغيرة جداً في الرسم البياني كله.",
         "note_en": "Records of type software only. Very small counts across the whole graph."},
        {"code": "O", "ar": "المنشورات المفتوحة", "en": "Open-access publications", "unit_ar": "منشور", "unit_en": "publications",
         "dec": 0, "y0": 2015, "y1": 2025,
         "note_ar": "منشورات بحالة وصول مفتوح (accessRight = Open Access)، من توزيع حالة الوصول لنفس السنة.",
         "note_en": "Publications with accessRight = Open Access, from the access-right facet for the same year."},
        {"code": "G", "ar": "المشاريع الممولة", "en": "Funded projects", "unit_ar": "مشروع", "unit_en": "projects",
         "dec": 0, "y0": 2008, "y1": 2027,
         "note_ar": "مشاريع في الرسم البياني لها منظمة مشاركة في مصر، بسنة البداية، محسوبة من سجلات المشاريع نفسها (435 سجلاً).",
         "note_en": "Projects in the graph with a participating organisation in Egypt, by start year, counted from the 435 project records themselves."}
    ]
}

# ---------------------------------------------------------------- series
P, WP, A, D, S, O, WA = {}, {}, {}, {}, {}, {}, {}
typy, oay, wty, oacy, peery = {}, {}, {}, {}, {}
for y in range(2010, 2026):
    t = "ccy_%d" % y
    ccf = facet(t, "countries.code")
    if "EG" in ccf:
        P[str(y)] = ccf["EG"]
    WP[str(y)] = nf(t)
for y in range(2015, 2026):
    ty = facet("typy_%d" % y, "type")
    typy[str(y)] = {"publication": ty.get("publication", 0), "dataset": ty.get("dataset", 0),
                    "software": ty.get("software", 0), "other": ty.get("other", 0)}
    D[str(y)] = ty.get("dataset", 0)
    S[str(y)] = ty.get("software", 0)
    A[str(y)] = sum(ty.values())
    ar = facet("oay_%d" % y, "accessRight")
    oay[str(y)] = dict(sorted(ar.items(), key=lambda kv: -kv[1]))
    O[str(y)] = ar.get("Open Access", 0)
    wt = facet("wty_%d" % y, "type")
    wty[str(y)] = {"publication": wt.get("publication", 0), "dataset": wt.get("dataset", 0),
                   "software": wt.get("software", 0), "other": wt.get("other", 0)}
    WA[str(y)] = nf("wty_%d" % y)
    oc = facet("oacy_%d" % y, "openAccessColor")
    oacy[str(y)] = {"gold": oc.get("gold", 0), "hybrid": oc.get("hybrid", 0), "bronze": oc.get("bronze", 0)}
    pr = facet("peery_%d" % y, "isPeerReviewed")
    peery[str(y)] = {"true": pr.get("true", 0), "false": pr.get("false", 0)}

# projects by start year, counted from the records
recs = []
for n in range(1, 6):
    recs += raw("prj_%d" % n)["results"]
G = collections.Counter()
for r in recs:
    y = (r.get("startDate") or "")[:4]
    if y.isdigit():
        G[str(int(y))] += 1

snap["series"] = {"P": {"EG": P}, "A": {"EG": A}, "D": {"EG": D}, "S": {"EG": S},
                  "O": {"EG": O}, "WP": {"WORLD": WP}, "WA": {"WORLD": WA}, "G": {"EG": dict(sorted(G.items()))}}

# ---------------------------------------------------------------- cross-country
snap["cc"] = {
    "P": dict(facet("cc_p", "countries.code")),
    "A": dict(facet("cc_a", "countries.code")),
    "D": dict(facet("cc_d", "countries.code")),
    "S": dict(facet("cc_s", "countries.code")),
    "O": dict(facet("cc_o", "countries.code")),
}
snap["ccy"] = {"P": {str(y): dict(facet("ccy_%d" % y, "countries.code")) for y in range(2010, 2026)}}
snap["gcc"] = {c: nf("gcc_%s" % c) for c, _, _ in COUNTRIES}

# ---------------------------------------------------------------- distributions
snap["fos"] = {"EG": pairs("fos_EG", "fos"), "SA": pairs("fos_SA", "fos")}
snap["fosy"] = {str(y): pairs("fosy_%d" % y, "fos") for y in (2015, 2020, 2025)}
snap["sdg"] = {"EG": pairs("sdg_EG", "sdg")}
snap["sdgy"] = {str(y): pairs("sdgy_%d" % y, "sdg") for y in (2015, 2020, 2025)}
snap["lang"] = {"EG": pairs("lang_EG", "language"), "SA": pairs("lang_SA", "language"), "MA": pairs("lang_MA", "language")}
snap["langy"] = {str(y): pairs("langy_%d" % y, "language") for y in (2015, 2018, 2021, 2025)}
oac = facet("oac_EG", "openAccessColor")
snap["oacolor"] = {"gold": oac.get("gold", 0), "hybrid": oac.get("hybrid", 0), "bronze": oac.get("bronze", 0)}
snap["oacy"] = oacy
peer = facet("peer_EG", "isPeerReviewed")
snap["peer"] = {"true": peer.get("true", 0), "false": peer.get("false", 0)}
snap["peery"] = peery
snap["fstream"] = pairs("fstream_EG", "fundingStreamId")
snap["repo"] = pairs("repo_EG", "collectedFrom.key")
snap["repoD"] = pairs("repo_D", "collectedFrom.key")
snap["typy"] = typy
snap["wty"] = wty
snap["oay"] = oay

# ---------------------------------------------------------------- projects
amounts_eur, amounts_other, currencies, funders, durations, by_year = [], [], collections.Counter(), collections.Counter(), [], collections.Counter()
for r in recs:
    f = (r.get("funding") or {}).get("funder") or {}
    if f.get("name"):
        funders[f["name"]] += 1
    g = r.get("granted") or {}
    cur, amt = g.get("currency"), g.get("fundedAmount") or 0
    if amt:
        currencies[cur or "none"] += 1
        if cur == "EUR":
            amounts_eur.append(amt)
        elif cur:
            amounts_other.append([cur, amt])
    elif cur is None:
        currencies["none"] += 0
    sd, ed = r.get("startDate"), r.get("endDate")
    if sd and ed:
        try:
            d0 = datetime.date.fromisoformat(sd[:10]); d1 = datetime.date.fromisoformat(ed[:10])
            durations.append((d1 - d0).days / 365.25)
        except ValueError:
            pass
    if sd and sd[:4].isdigit():
        by_year[int(sd[:4])] += 1

snap["proj"] = {
    "total": len(recs),
    "funders": funders.most_common(20),
    "n_funders": len(funders),
    "n_with_amount": len(amounts_eur) + len(amounts_other),
    "amount_currencies": dict(currencies),
    "eur_total": round(sum(amounts_eur), 2),
    "eur_n": len(amounts_eur),
    "other_amounts": amounts_other,
    "eur_amounts": sorted(amounts_eur, reverse=True),
    "n_durations": len(durations),
    "dur_median": round(statistics.median(durations), 2) if durations else None,
    "dur_mean": round(statistics.fmean(durations), 2) if durations else None,
    "by_year": dict(sorted(by_year.items())),
    "world_total": nf("prj_world"),
}

# ---------------------------------------------------------------- 1,000-record citation sample
sample = []
for n in range(1, 11):
    sample += raw("top_%d" % n)["results"]
seen, rows = set(), []
for r in sample:
    if r["id"] in seen:
        continue
    seen.add(r["id"])
    cit = (((r.get("indicators") or {}).get("citationImpact") or {}).get("citationCount")) or 0
    rows.append({"t": r.get("mainTitle") or "", "d": (r.get("publicationDate") or "")[:10],
                 "c": [x["code"] for x in (r.get("countries") or [])], "n": len(r.get("countries") or []),
                 "cit": float(cit),
                 "oa": ((r.get("bestAccessRight") or {}).get("label") or "") != "CLOSED"})
rows.sort(key=lambda x: -x["cit"])
snap["top"] = rows[:50]
snap["sample"] = {"n": len(rows), "cited_any": sum(1 for r in rows if r["cit"] > 0),
                  "median_cit": statistics.median([r["cit"] for r in rows]) if rows else 0}

# ---------------------------------------------------------------- totals & checks
snap["totals"] = {"pub_all": nf("peer_pub_EG"),
                  "oa_all": nf("oac_EG"),
                  "oa_colour_sum": sum(snap["oacolor"].values())}

t24 = typy["2024"]
snap["checks"] = {
    "type_identity_2024": {"all": A["2024"], "pub": t24["publication"], "data": t24["dataset"],
                           "soft": t24["software"], "other": t24["other"], "sum": sum(t24.values())},
    "window_vs_years_pub": {"facet_2021_2025": snap["cc"]["P"].get("EG"),
                            "sum_of_years": sum(P[str(y)] for y in range(2021, 2026))},
    "world_dataset_jump": {str(y): wty[str(y)]["dataset"] for y in (2017, 2018)},
    "world_all_series": {str(y): WA[str(y)] for y in range(2015, 2026)},
    "world_pub_series": {str(y): WP[str(y)] for y in range(2010, 2026)},
    "pub_all_years_sum": sum(P.values()),
    "records_with_start_date": sum(G.values()),
    "window_totals": {"p": nf("cc_p"), "o": nf("cc_o"), "d": nf("cc_d"), "s": nf("cc_s")},
}

with open(OUT, "w", encoding="utf-8") as f:
    json.dump(snap, f, ensure_ascii=False, separators=(",", ":"))
print("snapshot written", os.path.getsize(OUT), "bytes; requests", nreq, "retrieved", snap["meta"]["retrieved_utc"])
print("P 2010/2025", P["2010"], P["2025"], "WP", WP["2010"], WP["2025"])
print("checks", json.dumps(snap["checks"]["type_identity_2024"]), json.dumps(snap["checks"]["window_vs_years_pub"]))
print("proj", snap["proj"]["total"], snap["proj"]["n_with_amount"], snap["proj"]["eur_total"], snap["proj"]["n_durations"])
print("top50 first", snap["top"][0]["cit"] if snap["top"] else None, "sample", snap["sample"])
