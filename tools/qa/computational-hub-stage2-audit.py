#!/usr/bin/env python3
from pathlib import Path
from bs4 import BeautifulSoup
from collections import Counter
import json, subprocess, sys, re, csv
import tinycss2

ROOT = Path(__file__).resolve().parents[2]
checks=[]

def ck(name, ok, detail=""):
    checks.append((name, bool(ok), detail))

pages = [
 "computational.html", "md-academy.html", "interatomic-potentials.html",
 "lammps-academy.html", "md-analysis.html", "md-software-comparison.html",
 "dft-academy.html"
]
for page in pages:
    p=ROOT/page
    ck(f"{page} exists", p.exists())
    if not p.exists(): continue
    txt=p.read_text(encoding="utf-8")
    soup=BeautifulSoup(txt,"html.parser")
    ids=[e.get("id") for e in soup.select("[id]")]
    dup=[k for k,v in Counter(ids).items() if v>1]
    ck(f"{page} unique IDs", not dup, ", ".join(dup))
    ck(f"{page} responsive viewport", soup.find("meta",attrs={"name":"viewport"}) is not None)
    missing=[]
    for tag,attr in [("script","src"),("link","href"),("a","href"),("img","src")]:
        for el in soup.find_all(tag):
            val=el.get(attr,"")
            if not val or val.startswith(("http://","https://","mailto:","#","javascript:")):
                continue
            path=val.split("?")[0].split("#")[0]
            if path and not (ROOT/path).exists():
                if tag=="img" and path.startswith("assets/computational/topics/"):
                    continue
                missing.append(path)
    ck(f"{page} local links and assets resolve", not missing, ", ".join(sorted(set(missing))[:10]))
    if page in ("md-academy.html","interatomic-potentials.html","lammps-academy.html","md-analysis.html","md-software-comparison.html"):
        ck(f"{page} loads Stage 3 CSS and language switch",
           any("computational-stage3.css" in (x.get("href") or "") for x in soup.find_all("link"))
           and soup.select_one("#stage3Language") is not None
           and 'class="en"' in txt and 'class="bn"' in txt)

reg=json.loads((ROOT/"data/computational-hub-registry.json").read_text(encoding="utf-8"))
by_id={x["id"]:x for x in reg["software"]}
ck("LAMMPS registry routes to Academy",by_id["lammps"]["detailUrl"]=="lammps-academy.html")
ck("OVITO registry routes to MD analysis",by_id["ovito"]["detailUrl"]=="md-analysis.html")
hub=(ROOT/"computational.html").read_text(encoding="utf-8")
ck("Computational Hub links all five Stage 3 guides",
   all(f'href="{x}"' in hub for x in ["md-academy.html","interatomic-potentials.html","lammps-academy.html","md-analysis.html","md-software-comparison.html"]))
ck("Computational Hub loads Stage 3 CSS and bilingual block",
   'href="css/computational-stage3.css"' in hub and
   'class="en"' in hub[hub.find('chStage3Title'):hub.find('id="softwareDirectory"')] and
   'class="bn"' in hub[hub.find('chStage3Title'):hub.find('id="softwareDirectory"')])
dft=(ROOT/"dft-academy.html").read_text(encoding="utf-8")
ck("DFT Academy links forward to Stage 3","md-academy.html" in dft)

curr=json.loads((ROOT/"COMPUTATIONAL-HUB-STAGE3-CURRICULUM.json").read_text(encoding="utf-8"))
ck("Stage 3 curriculum includes five pages",len(curr.get("pages",{}))==5)
ck("Stage 3 curriculum contains scientific safeguards",len(curr.get("researchIntegrity",[]))>=5)

sample=ROOT/"computational-stage3/lammps/lj-starter/in.lj-first"
readme=ROOT/"computational-stage3/lammps/lj-starter/README.md"
ck("LAMMPS starter input and README exist",sample.exists() and readme.exists())
script=sample.read_text(encoding="utf-8") if sample.exists() else ""
for token in ["units           lj","lattice         fcc 0.8442","pair_style      lj/cut 2.5","fix             thermostat all nvt","compute         myMSD all msd","compute         myRDF all rdf 100","dump            traj all custom","run             10000","write_data      final-structure.data"]:
    ck(f"Starter input includes {token.strip()}",token in script)
ck("Starter explicitly labels LJ as teaching-only and not a metal model",
   "not a metal model" in script.lower() and "not a validated model" in readme.read_text(encoding="utf-8").lower())

lammps_page=BeautifulSoup((ROOT/"lammps-academy.html").read_text(encoding="utf-8"),"html.parser")
code=lammps_page.find(id="lammps-first-script")
sample_lines=[x.rstrip() for x in script.strip().splitlines()]
page_lines=[x.rstrip() for x in code.get_text().strip().splitlines()] if code else []
ck("Website script matches bundled starter input",sample_lines==page_lines)

sw=(ROOT/"sw.js").read_text(encoding="utf-8")
required=["mi360-shell-v46-molecular-dynamics","./md-academy.html","./interatomic-potentials.html",
 "./lammps-academy.html","./md-analysis.html","./md-software-comparison.html",
 "./css/computational-stage3.css","./COMPUTATIONAL-HUB-STAGE3-CURRICULUM.json",
 "./computational-stage3/lammps/lj-starter/in.lj-first"]
ck("Service Worker v46 precaches all Stage 3 assets",all(x in sw for x in required))

css=(ROOT/"css/computational-stage3.css").read_text(encoding="utf-8")
errors=[x for x in tinycss2.parse_stylesheet(css,skip_whitespace=True,skip_comments=True) if x.type=="error"]
ck("Stage 3 CSS parses",not errors,str(errors[:2]))
js=(ROOT/"js/computational-stage2.js")
r=subprocess.run(["node","--check",str(js)],capture_output=True,text=True)
ck("Shared language/menu/copy JavaScript syntax",r.returncode==0,r.stderr.strip())

for file in ["COMPUTATIONAL-HUB-STAGE3-CURRICULUM.json","data/computational-hub-registry.json"]:
    try: json.loads((ROOT/file).read_text(encoding="utf-8"))
    except Exception as e: ck(f"{file} JSON parses",False,str(e))
    else: ck(f"{file} JSON parses",True)

manifest=ROOT/"COMPUTATIONAL-HUB-IMAGE-ASSET-MANIFEST.csv"
with open(manifest,encoding="utf-8-sig",newline="") as f: rows=list(csv.reader(f))
paths=[r[3] for r in rows[1:] if len(r)>3]
ck("Image manifest has no duplicate asset paths",len(paths)==len(set(paths)))
stage3_images=[x for x in paths if "/molecular-dynamics/" in x or "/lammps/" in x]
ck("Five Stage 3 square visual placeholders are registered",len(stage3_images)>=5 and all(x.endswith(".png") for x in stage3_images))
ck("No Stage 3 image files bundled",not any((ROOT/x).exists() for x in stage3_images))

ck("No POTCAR or licensed potential data bundled",
   not list(ROOT.rglob("POTCAR")) and not list(ROOT.rglob("*.pot")))
# Runtime availability is informational, not a pass/fail simulation result.
import shutil
runtime=shutil.which("lmp") or shutil.which("lmp_serial") or shutil.which("lammps")
ck("LAMMPS runtime availability recorded (not required for static release)",True,
   "available: "+runtime if runtime else "not installed in this build environment; actual simulation not executed")

passed=sum(ok for _,ok,_ in checks)
out=["MI 360 Computational Hub Stage 3 QA",f"Result: {passed}/{len(checks)} PASS",""]
out += [("PASS" if ok else "FAIL")+" | "+name+((" | "+detail) if detail else "") for name,ok,detail in checks]
(ROOT/"COMPUTATIONAL-HUB-STAGE3-VALIDATION.txt").write_text("\n".join(out)+"\n",encoding="utf-8")
print("\n".join(out))
sys.exit(0 if passed==len(checks) else 1)
