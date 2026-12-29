#!/usr/bin/env python3
from pathlib import Path
from bs4 import BeautifulSoup
from collections import Counter
import json, re, subprocess, sys
import tinycss2

ROOT = Path(__file__).resolve().parents[2]
checks = []

def ck(name, ok, detail=""):
    checks.append((name, bool(ok), detail))

pages = [
    "computational.html", "dft-academy.html", "qe-academy.html",
    "vasp-academy.html", "castep-academy.html", "dft-comparison.html"
]
for page in pages:
    p = ROOT / page
    ck(f"{page} exists", p.exists())
    if not p.exists():
        continue
    text = p.read_text(encoding="utf-8")
    soup = BeautifulSoup(text, "html.parser")
    ids = [e.get("id") for e in soup.select("[id]")]
    duplicates = [k for k, v in Counter(ids).items() if v > 1]
    ck(f"{page} unique IDs", not duplicates, ", ".join(duplicates))
    ck(f"{page} viewport metadata", soup.find("meta", attrs={"name":"viewport"}) is not None)
    if page != "computational.html":
        ck(f"{page} language switch and shared CSS/JS",
           soup.select_one("#stage2Language") is not None
           and any("computational-stage2.css" in (x.get("href") or "") for x in soup.find_all("link"))
           and any("computational-stage2.js" in (x.get("src") or "") for x in soup.find_all("script")))
        ck(f"{page} bilingual content", 'class="en"' in text and 'class="bn"' in text)
    missing = []
    for tag, attr in [("script","src"),("link","href"),("a","href"),("img","src")]:
        for el in soup.find_all(tag):
            val = el.get(attr, "")
            if not val or val.startswith(("http://","https://","mailto:","#","javascript:")):
                continue
            path = val.split("?")[0].split("#")[0]
            if path and not (ROOT / path).exists():
                # Image placeholders are intentionally absent, not broken dependencies.
                if tag == "img" and path.startswith("assets/computational/topics/"):
                    continue
                missing.append(path)
    ck(f"{page} local references resolve", not missing, ", ".join(sorted(set(missing))[:12]))
    if page in ("vasp-academy.html","castep-academy.html","dft-comparison.html"):
        ck(f"{page} has square placeholder", "1:1 SQUARE PNG" in text)

reg = json.loads((ROOT/"data/computational-hub-registry.json").read_text(encoding="utf-8"))
by_id = {x["id"]: x for x in reg["software"]}
ck("QE directory routes to QE Academy", by_id["quantum-espresso"]["detailUrl"] == "qe-academy.html")
ck("VASP directory routes to VASP Academy", by_id["vasp"]["detailUrl"] == "vasp-academy.html")
ck("CASTEP directory routes to CASTEP Academy", by_id["castep"]["detailUrl"] == "castep-academy.html")
hub = (ROOT/"computational.html").read_text(encoding="utf-8")
ck("Hub features all three software tracks",
   all(f'href="{x}"' in hub for x in ["qe-academy.html","vasp-academy.html","castep-academy.html","dft-comparison.html"]))
dft = (ROOT/"dft-academy.html").read_text(encoding="utf-8")
ck("DFT page links all three software tracks",
   all(f'href="{x}"' in dft for x in ["qe-academy.html","vasp-academy.html","castep-academy.html","dft-comparison.html"]))
qe = (ROOT/"qe-academy.html").read_text(encoding="utf-8")
ck("QE page links VASP and CASTEP guides", "vasp-academy.html" in qe and "castep-academy.html" in qe)

samples = [
 "computational-stage2/quantum-espresso/examples/silicon/si.scf.in",
 "computational-stage2/vasp/examples/silicon/POSCAR",
 "computational-stage2/castep/examples/silicon/si.cell",
 "computational-stage2/castep/examples/silicon/si.param"
]
ck("All starter examples and READMEs exist",
   all((ROOT/x).exists() for x in samples) and
   (ROOT/"computational-stage2/vasp/examples/silicon/README.md").exists() and
   (ROOT/"computational-stage2/castep/examples/silicon/README.md").exists())
ck("No POTCAR or licensed data bundled",
   not list(ROOT.rglob("POTCAR")) and not list(ROOT.rglob("*.pot")))
ck("No computational images bundled",
   not list((ROOT/"assets/computational/topics").rglob("*.png")) and
   not list((ROOT/"assets/computational/software").glob("*.png")))

sw = (ROOT/"sw.js").read_text(encoding="utf-8")
required = [
 "mi360-shell-v45-dft-vasp-castep", "./vasp-academy.html",
 "./castep-academy.html", "./dft-comparison.html",
 "./computational-stage2/vasp/examples/silicon/POSCAR",
 "./computational-stage2/castep/examples/silicon/si.cell",
 "./computational-stage2/castep/examples/silicon/si.param"
]
ck("Service worker v45 precaches all expansion pages and examples",
   all(x in sw for x in required))

css = (ROOT/"css/computational-stage2.css").read_text(encoding="utf-8")
errors = [x for x in tinycss2.parse_stylesheet(css, skip_whitespace=True, skip_comments=True) if x.type=="error"]
ck("Stage 2 CSS parses", not errors, str(errors[:2]))
js = ROOT/"js/computational-stage2.js"
r = subprocess.run(["node","--check",str(js)],capture_output=True,text=True)
ck("Stage 2 JavaScript syntax", r.returncode == 0, r.stderr.strip())

new_files = [
 "vasp-academy.html","castep-academy.html","dft-comparison.html",
 "COMPUTATIONAL-HUB-STAGE2-EXPANSION-README.md",
 "COMPUTATIONAL-HUB-STAGE2-SOURCE-REGISTER.md"
]
emdash = [x for x in new_files if "-" in (ROOT/x).read_text(encoding="utf-8")]
ck("No em dash in new expansion documents", not emdash, ", ".join(emdash))

passed = sum(ok for _,ok,_ in checks)
out = ["MI 360 Computational Hub Stage 2 Expansion QA",
       f"Result: {passed}/{len(checks)} PASS", ""]
out += [("PASS" if ok else "FAIL") + " | " + name + ((" | " + detail) if detail else "")
        for name,ok,detail in checks]
(ROOT/"COMPUTATIONAL-HUB-STAGE2-EXPANSION-VALIDATION.txt").write_text("\n".join(out)+"\n",encoding="utf-8")
print("\n".join(out))
sys.exit(0 if passed == len(checks) else 1)
