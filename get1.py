#!/usr/bin/env python3
"""Fetch every number used by the app, one request at a time, and keep the raw answer.

Each request writes data/raw/<tag>.json exactly as the API returned it and appends
one line to data/requests.log: UTC time, tag, HTTP status, bytes, full URL.
Nothing is transformed here. Run:  python3 get1.py
"""
import json, os, time, urllib.request, urllib.error, datetime

BASE = "https://api.openaire.eu/graph/v4"
RAW = os.path.join(os.path.dirname(os.path.abspath(__file__)), "data", "raw")
LOG = os.path.join(os.path.dirname(os.path.abspath(__file__)), "data", "requests.log")

def rp(q):
    return BASE + "/research-products?" + q

def pj(q):
    return BASE + "/projects?" + q

SMALL = "&limit=0&page_size=1&select=id"          # count only, tiny answer
FAC = "&limit=0&page_size=1&select=id"            # facet answers are small anyway

REQS = []
def add(tag, url):
    REQS.append((tag, url))

# --- 1. publications per year for every country + world total, 2010-2025 -----
for y in range(2010, 2026):
    add("ccy_%d" % y, rp("filter=type:publication,publicationYear:%d&group_by=countries.code%s" % (y, FAC)))

# --- 2. types per year for Egypt, 2015-2025 (publication/dataset/software/other)
for y in range(2015, 2026):
    add("typy_%d" % y, rp("filter=countries.code:EG,publicationYear:%d&group_by=type%s" % (y, FAC)))

# --- 3. access right per year for Egypt, 2015-2025 ---------------------------
for y in range(2015, 2026):
    add("oay_%d" % y, rp("filter=type:publication,countries.code:EG,publicationYear:%d&group_by=accessRight%s" % (y, FAC)))

# --- 4. world types per year, 2015-2025 -------------------------------------
for y in range(2015, 2026):
    add("wty_%d" % y, rp("filter=publicationYear:%d&group_by=type%s" % (y, FAC)))

# --- 5. 2021-2025 window per indicator, every country -----------------------
add("cc_p", rp("filter=type:publication,fromPublicationYear:2021,toPublicationYear:2025&group_by=countries.code" + FAC))
add("cc_a", rp("filter=fromPublicationYear:2021,toPublicationYear:2025&group_by=countries.code" + FAC))
add("cc_d", rp("filter=type:dataset,fromPublicationYear:2021,toPublicationYear:2025&group_by=countries.code" + FAC))
add("cc_s", rp("filter=type:software,fromPublicationYear:2021,toPublicationYear:2025&group_by=countries.code" + FAC))
add("cc_o", rp("filter=type:publication,accessRight:Open%20Access,fromPublicationYear:2021,toPublicationYear:2025&group_by=countries.code" + FAC))

# --- 6. open-access colour per year, Egypt ---------------------------------
for y in range(2015, 2026):
    add("oacy_%d" % y, rp("filter=type:publication,countries.code:EG,publicationYear:%d,accessRight:Open%%20Access&group_by=openAccessColor%s" % (y, FAC)))

# --- 7. peer review per year, Egypt ----------------------------------------
for y in range(2015, 2026):
    add("peery_%d" % y, rp("filter=countries.code:EG,publicationYear:%d&group_by=isPeerReviewed%s" % (y, FAC)))

# --- 8-10. language, SDG, subject field at four points in time -------------
for y in (2015, 2018, 2021, 2025):
    add("langy_%d" % y, rp("filter=countries.code:EG,publicationYear:%d&group_by=language%s" % (y, FAC)))
for y in (2015, 2020, 2025):
    add("sdgy_%d" % y, rp("filter=countries.code:EG,publicationYear:%d&group_by=sdg%s" % (y, FAC)))
for y in (2015, 2020, 2025):
    add("fosy_%d" % y, rp("filter=countries.code:EG,publicationYear:%d&group_by=fos%s" % (y, FAC)))

# --- 11-16. all-years distributions ----------------------------------------
add("fos_EG", rp("filter=countries.code:EG&group_by=fos" + FAC))
add("fos_SA", rp("filter=countries.code:SA&group_by=fos" + FAC))
add("sdg_EG", rp("filter=countries.code:EG&group_by=sdg" + FAC))
add("lang_EG", rp("filter=countries.code:EG&group_by=language" + FAC))
add("lang_SA", rp("filter=countries.code:SA&group_by=language" + FAC))
add("lang_MA", rp("filter=countries.code:MA&group_by=language" + FAC))
add("oac_EG", rp("filter=type:publication,countries.code:EG,accessRight:Open%20Access&group_by=openAccessColor" + FAC))
add("oac_W", rp("filter=type:publication,accessRight:Open%20Access&group_by=openAccessColor" + FAC))
add("peer_EG", rp("filter=countries.code:EG&group_by=isPeerReviewed" + FAC))
add("peer_pub_EG", rp("filter=type:publication,countries.code:EG&group_by=isPeerReviewed" + FAC))
add("fstream_EG", rp("filter=countries.code:EG&group_by=fundingStreamId" + FAC))
add("repo_EG", rp("filter=type:publication,countries.code:EG,fromPublicationYear:2021,toPublicationYear:2025&group_by=collectedFrom.key" + FAC))
add("repo_D", rp("filter=type:dataset,countries.code:EG,fromPublicationYear:2021,toPublicationYear:2025&group_by=collectedFrom.key" + FAC))

# --- 17. a 1,000-record sample of Egyptian publications, for the citation view
for n in range(1, 11):
    add("top_%d" % n, rp("filter=type:publication,countries.code:EG&page_size=100&page=%d"
                         "&select=id,mainTitle,publicationDate,countries,bestAccessRight,indicators" % n))

# --- 18. the project records themselves (435) ------------------------------
for n in range(1, 6):
    add("prj_%d" % n, pj("filter=organizationCountry:EG&page_size=100&page=%d"
                         "&select=id,title,startDate,endDate,funding,granted" % n))

# --- 19. project totals for the six countries ------------------------------
for c in ("EG", "SA", "MA", "JO", "TR", "ZA"):
    add("gcc_%s" % c, pj("filter=organizationCountry:%s%s" % (c, SMALL)))

# --- 20. all projects in the graph ----------------------------------------
add("prj_world", pj("limit=0&page_size=1&select=id"))


def fetch(url):
    req = urllib.request.Request(url, headers={
        "User-Agent": "OpenAIRE-offline-snapshot/2.0 (one request at a time)",
        "Accept": "application/json"})
    with urllib.request.urlopen(req, timeout=90) as r:
        return r.status, r.read()


def main():
    os.makedirs(RAW, exist_ok=True)
    first = not os.path.exists(LOG)
    log = open(LOG, "a", encoding="utf-8")
    if first:
        log.write("# utc_time\ttag\tstatus\tbytes\turl\n")
    done = 0
    for tag, url in REQS:
        path = os.path.join(RAW, tag + ".json")
        if os.path.exists(path) and os.path.getsize(path) > 0:
            continue
        for attempt in range(4):
            try:
                status, body = fetch(url)
                break
            except urllib.error.HTTPError as e:
                status, body = e.code, e.read()
                time.sleep(3 * (attempt + 1))
            except Exception as e:
                status, body = 0, str(e).encode()
                time.sleep(3 * (attempt + 1))
        if status != 200:
            print("FAIL", tag, status, body[:200])
            log.write("%s\t%s\t%s\t0\t%s\n" % (datetime.datetime.utcnow().isoformat(timespec="seconds"), tag, status, url))
            log.flush()
            continue
        json.loads(body)                       # refuse to store a non-JSON answer
        with open(path, "wb") as f:
            f.write(body)
        log.write("%s\t%s\t200\t%d\t%s\n" % (datetime.datetime.utcnow().isoformat(timespec="seconds"), tag, len(body), url))
        log.flush()
        done += 1
        print("ok", tag, len(body))
        time.sleep(0.6)
    log.close()
    print("fetched", done, "of", len(REQS))


if __name__ == "__main__":
    main()
