#!/usr/bin/env python3
"""Independent recomputation of figures from data/raw/*.json, compared with what
the rendered page prints in a real browser.

No shared code with build_snapshot.py or the app: the numbers here are recomputed
from the raw API answers with this file's own helpers, then the app is rendered
in headless Chrome and each expected figure is looked for inside the card that
claims it.

Run:  python3 verify.py        (writes data/verification.json)
"""
import json, os, re, subprocess, html, sys

HERE = os.path.dirname(os.path.abspath(__file__))
RAW = os.path.join(HERE, "data", "raw")
APP = os.path.join(HERE, "app", "OpenAIRE-Research-Graph.html")
OUT = os.path.join(HERE, "data", "verification.json")
CHROME = "google-chrome"

_cache = {}
def raw(tag):
    if tag not in _cache:
        with open(os.path.join(RAW, tag + ".json"), encoding="utf-8") as f:
            _cache[tag] = json.load(f)
    return _cache[tag]

def total(tag):
    return raw(tag)["header"]["numFound"]

def fac(tag, name):
    return (raw(tag).get("facets") or {}).get(name) or {}

def f0(v):  return "{:,.0f}".format(round(v))
def f1(v):  return "{:,.1f}".format(v)
def f2(v):  return "{:,.2f}".format(v)
def p1(v):  return "{:.1f}%".format(v)
def p2(v):  return "{:.2f}%".format(v)
def p3(v):  return "{:.3f}%".format(v)
def mult(v): return ("{:.1f}×".format(v) if v < 10 else "{:.0f}×".format(v))
def sgn(v, dec=0):
    return ("+" if v > 0 else "\u2212" if v < 0 else "") + "{:,.{d}f}".format(abs(v), d=dec)

# ---------------------------------------------------------------- figures
def build():
    ch = []          # (card, description, expected token)
    page = {}        # page-level tokens

    p10, p25 = fac("ccy_2010", "countries.code")["EG"], fac("ccy_2025", "countries.code")["EG"]
    w10, w25 = total("ccy_2010"), total("ccy_2025")
    ch.append((52, "Egypt share of world publications, 2010", p2(p10 / w10 * 100)))
    ch.append((52, "Egypt share of world publications, 2025", p2(p25 / w25 * 100)))
    ch.append((51, "Egypt publications 2010", f0(p10)))
    ch.append((51, "Egypt publications 2025", f0(p25)))

    # rank in 2010 and 2025 among the returned countries
    def rank(y, cty="EG"):
        f = fac("ccy_%d" % y, "countries.code")
        vals = sorted(f.values(), reverse=True)
        return vals.index(f[cty]) + 1 if f[cty] in vals else None
    ch.append((51, "Egypt rank 2010", str(rank(2010))))
    ch.append((51, "Egypt rank 2025", str(rank(2025))))

    # CAGR of publications 2015-2025
    p15 = fac("ccy_2015", "countries.code")["EG"]
    ch.append((55, "Egypt publication CAGR 2015-2025", p2(((p25 / p15) ** 0.1 - 1) * 100)))

    # Türkiye ratio
    tr10 = fac("ccy_2010", "countries.code")["TR"]
    tr25 = fac("ccy_2025", "countries.code")["TR"]
    ch.append((54, "Egypt as % of Türkiye in 2025", p1(p25 / tr25 * 100)))

    # type mix
    t25 = fac("typy_2025", "type")
    tot25 = sum(t25.values())
    ch.append((60, "Dataset share of 2025 output", p2(t25["dataset"] / tot25 * 100)))
    d15, d25 = fac("typy_2015", "type")["dataset"], t25["dataset"]
    ch.append((61, "Dataset CAGR 2015-2025", p1(((d25 / d15) ** 0.1 - 1) * 100)))
    ch.append((62, "Dataset records per 1,000 publications, 2025", f1(d25 / t25["publication"] * 1000)))
    ch.append((64, "Other share of 2025 output", p2(t25["other"] / tot25 * 100)))

    # world datasets
    jp = fac("cc_d", "countries.code")["JP"]
    dsum = sum(fac("cc_d", "countries.code").values())
    ch.append((66, "Japan share of world dataset records", p1(jp / dsum * 100)))
    ch.append((102, "Japan share of world dataset records (closing)", p1(jp / dsum * 100)))
    ch.append((67, "Egypt dataset share of the 100", p3(fac("cc_d", "countries.code")["EG"] / dsum * 100)))

    # access
    a25 = fac("oay_2025", "accessRight")
    at = sum(a25.values())
    ch.append((68, "Open-access share 2025", p2(a25["Open Access"] / at * 100)))
    ch.append((69, "Unspecified access share 2025", p2(a25["unspecified"] / at * 100)))
    c25 = fac("oacy_2025", "openAccessColor")
    ct25 = sum(c25.values())
    ch.append((70, "Gold share of coloured open records 2025", p1(c25["gold"] / ct25 * 100)))
    b21, b22 = fac("oacy_2021", "openAccessColor")["bronze"], fac("oacy_2022", "openAccessColor")["bronze"]
    ch.append((71, "Bronze fall 2021 to 2022", sgn(b22 - b21)))
    ch.append((72, "Open records with no colour 2025", f0(a25["Open Access"] - ct25)))
    oo, op = fac("cc_o", "countries.code"), fac("cc_p", "countries.code")
    ch.append((73, "Egypt open-access share in the window", p2(oo["EG"] / op["EG"] * 100)))
    ch.append((101, "World open-access share in the window", p2(total("cc_o") / total("cc_p") * 100)))

    # subjects, language, peer review
    med = [v for k, v in fac("fosy_2025", "fos").items() if k.startswith("03 medical")][0]
    fsum = sum(fac("fosy_2025", "fos").values())
    ch.append((76, "Medicine share of 2025 subject tags", p2(med / fsum * 100)))
    top5 = sum(sorted(fac("fosy_2025", "fos").values(), reverse=True)[:5])
    ch.append((78, "Top-5 field share 2025", p1(top5 / fsum * 100)))
    sdg25 = sum(fac("sdgy_2025", "sdg").values())
    ch.append((79, "SDG tags per 100 publications, 2025", f2(sdg25 / t25["publication"] * 100)))
    lg = fac("langy_2025", "language")
    lgt = sum(lg.values())
    ch.append((80, "Arabic share of tagged languages 2025", p2(lg.get("Arabic", 0) / lgt * 100)))
    pr = fac("peery_2025", "isPeerReviewed")
    ch.append((82, "Peer-reviewed share 2025", p2(pr["true"] / (pr["true"] + pr["false"]) * 100)))
    ch.append((83, "Non-reviewed growth 2015-2025", mult(fac("peery_2025", "isPeerReviewed")["false"] / fac("peery_2015", "isPeerReviewed")["false"])))

    # sources and funding
    repo = fac("repo_EG", "collectedFrom.key")
    rt = sum(repo.values())
    ch.append((84, "Largest source share of Egyptian records", p2(max(repo.values()) / rt * 100)))
    repod = fac("repo_D", "collectedFrom.key")
    ch.append((86, "Largest dataset source share", p2(max(repod.values()) / sum(repod.values()) * 100)))
    fs = fac("fstream_EG", "fundingStreamId")
    eu = sum(v for k, v in fs.items() if k in ("H2020", "HE", "FP7"))
    ch.append((87, "European programme share of funding links", p2(eu / sum(fs.values()) * 100)))
    ch.append((89, "Top-10 programme share", p1(sum(sorted(fs.values(), reverse=True)[:10]) / sum(fs.values()) * 100)))

    # projects
    recs = []
    for n in range(1, 6):
        recs += raw("prj_%d" % n)["results"]
    amounts = [r["granted"]["fundedAmount"] for r in recs
               if (r.get("granted") or {}).get("currency") == "EUR" and (r["granted"].get("fundedAmount") or 0)]
    ch.append((93, "European Commission share of funded records",
               p2(sum(1 for r in recs if ((r.get("funding") or {}).get("funder") or {}).get("name") == "European Commission") / len(recs) * 100)))
    ch.append((94, "Mean euro amount, millions", f2(sum(amounts) / len(amounts) / 1e6)))
    ch.append((95, "Largest project share of euro total", p2(max(amounts) / sum(amounts) * 100)))
    durs = []
    for r in recs:
        sd, ed = r.get("startDate"), r.get("endDate")
        if sd and ed:
            import datetime as dt
            d0 = dt.date.fromisoformat(sd[:10]); d1 = dt.date.fromisoformat(ed[:10])
            durs.append((d1 - d0).days / 365.25)
    durs.sort()
    m = len(durs) // 2
    med_dur = durs[m] if len(durs) % 2 else (durs[m - 1] + durs[m]) / 2
    ch.append((96, "Median project duration", f2(med_dur)))
    ch.append((104, "Projects without a start date", f0(len(recs) - sum(1 for r in recs if (r.get("startDate") or "")[:4].isdigit()))))
    ch.append((104, "Missing start date share",
               p1((len(recs) - sum(1 for r in recs if (r.get("startDate") or "")[:4].isdigit())) / len(recs) * 100)))

    # audits and closing
    ch.append((103, "Sum of 2021-2025 publications", f0(sum(fac("ccy_%d" % y, "countries.code")["EG"] for y in range(2021, 2026)))))
    ch.append((99, "Median publications of the 100 countries", f0(sorted(op.values())[len(op) // 2] if len(op) % 2 else (sorted(op.values())[len(op) // 2 - 1] + sorted(op.values())[len(op) // 2]) / 2)))
    wa17 = total("wty_2017")
    ch.append((106, "Largest value in the snapshot", f0(wa17)))
    return ch

# ---------------------------------------------------------------- render
def text_of(page_html):
    t = re.sub(r"<[^>]+>", " ", page_html)
    return html.unescape(re.sub(r"\s+", " ", t))

def render(url):
    out = subprocess.run([CHROME, "--headless=new", "--disable-gpu", "--no-sandbox",
                          "--virtual-time-budget=9000", "--dump-dom", url],
                         capture_output=True, text=True, timeout=120)
    return out.stdout

def cards(dom):
    got = {}
    for m in re.finditer(r'<section class="ana" id="a(\d+)".*?</section>', dom, re.S):
        got[int(m.group(1))] = text_of(m.group(0))
    return got

def main():
    checks = build()
    dom = render("file://" + APP + "?lang=en#analyses")
    got = cards(dom)
    rows, ok = [], 0
    for n, desc, token in checks:
        txt = got.get(n, "")
        hit = token in txt
        ok += 1 if hit else 0
        rows.append({"analysis": n, "figure": desc, "expected": token, "found": hit,
                     "card_chars": len(txt)})
        if not hit:
            print("MISS", n, "|", desc, "| expected", token, "| card chars", len(txt))
    # one page-level check: the simulation screen must carry its formulas
    sim = text_of(render("file://" + APP + "?lang=en#simulate"))
    sim_ok = ("Simulation 2" in sim) and ("Simulation 3" in sim) and ("Simulation 4" in sim) and ("Reverse:" in sim)
    report = {"checked": len(checks), "matched": ok, "failed": len(checks) - ok,
              "analyses_rendered": len(got), "simulation_blocks": sim_ok, "rows": rows}
    with open(OUT, "w", encoding="utf-8") as f:
        json.dump(report, f, ensure_ascii=False, indent=1)
    print("figures checked %d, matched %d, failed %d, cards rendered %d, simulation blocks %s"
          % (len(checks), ok, len(checks) - ok, len(got), sim_ok))
    return 0 if ok == len(checks) and sim_ok else 1

if __name__ == "__main__":
    sys.exit(main())
