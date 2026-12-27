#!/usr/bin/env python3
"""data/snapshot.json + build/shell.html + build/app.js + build/ana/*.js -> app/OpenAIRE-Research-Graph.html

One file, no network, no libraries. The analyses are concatenated in filename
order, so their numbers stay in the order the sections declare.
Run:  python3 build/build.py
"""
import glob, json, os, re

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
OUT = os.path.join(ROOT, "app", "OpenAIRE-Research-Graph.html")

shell = open(os.path.join(HERE, "shell.html"), encoding="utf-8").read()
snap = open(os.path.join(ROOT, "data", "snapshot.json"), encoding="utf-8").read()
app = open(os.path.join(HERE, "app.js"), encoding="utf-8").read()

parts = []
for f in sorted(glob.glob(os.path.join(HERE, "ana", "*.js"))):
    parts.append("/* ---- %s ---- */\n" % os.path.basename(f) + open(f, encoding="utf-8").read().rstrip() + "\n")
js = app.replace("@@ANA@@", "\n".join(parts))

json.loads(snap)                      # refuse to ship a broken snapshot
out = shell.replace("@@DATA@@", snap).replace("@@JS@@", js)
os.makedirs(os.path.dirname(OUT), exist_ok=True)
with open(OUT, "w", encoding="utf-8") as f:
    f.write(out)

n_ana = len(re.findall(r"\nana\(\{", "\n".join(parts)))
n_sec = len(re.findall(r"\nsec\(", "\n".join(parts)))
print("wrote %s  %d bytes  analyses %d  sections %d" % (OUT, len(out.encode()), n_ana, n_sec))
