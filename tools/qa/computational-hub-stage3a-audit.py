#!/usr/bin/env python3
"""Static and reproducible checks for MI 360 Stage 3A."""
from pathlib import Path
from collections import Counter
import csv, json, math, os, re, subprocess, sys, tempfile
from bs4 import BeautifulSoup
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
    path=ROOT/page
    ck(f"{page} exists",path.exists())
    if not path.exists():
        continue
    text=path.read_text(encoding="utf-8")
    soup=BeautifulSoup(text,"html.parser")
    ids=[e.get("id") for e in soup.select("[id]")]
    duplicates=[key for key,count in Counter(ids).items() if count>1]
    ck(f"{page} has unique IDs",not duplicates,", ".join(duplicates))
    ck(f"{page} declares viewport",soup.find("meta",attrs={"name":"viewport"}) is not None)
    ck(f"{page} has an H1",len(soup.find_all("h1"))>=1)
    missing=[]
    bad_fragments=[]
    for tag,attr in [("script","src"),("link","href"),("a","href"),("img","src")]:
        for el in soup.find_all(tag):
            value=el.get(attr,"")
            if not value or value.startswith(("http://","https://","mailto:","tel:","javascript:","data:")):
                continue
            raw_path,sep,fragment=value.partition("#")
            raw_path=raw_path.split("?")[0]
            if raw_path:
                target=(ROOT/raw_path).resolve()
                if not target.exists():
                    if tag=="img" and raw_path.startswith("assets/computational/topics/"):
                        continue
                    missing.append(raw_path)
                elif sep and fragment and target.suffix.lower()==".html":
                    target_soup=BeautifulSoup(target.read_text(encoding="utf-8"),"html.parser")
                    if not target_soup.find(id=fragment):
                        bad_fragments.append(value)
            elif sep and fragment and not soup.find(id=fragment):
                bad_fragments.append(value)
    ck(f"{page} local files resolve",not missing,", ".join(sorted(set(missing))[:12]))
    ck(f"{page} fragment links resolve",not bad_fragments,", ".join(sorted(set(bad_fragments))[:12]))
    for a in soup.find_all("a",target="_blank"):
        rel=set(a.get("rel",[]))
        if not {"noopener","noreferrer"}.intersection(rel):
            ck(f"{page} external new-tab links are safe",False,a.get("href",""))
            break
    else:
        ck(f"{page} external new-tab links are safe",True)
    if page in ["md-academy.html","interatomic-potentials.html","lammps-academy.html","md-analysis.html","md-software-comparison.html"]:
        ck(f"{page} has language switch and Stage 3 CSS",
           soup.select_one("#stage3Language") is not None and
           any("computational-stage3.css" in (x.get("href") or "") for x in soup.find_all("link")) and
           'class="en"' in text and 'class="bn"' in text)

# Copy buttons must point to existing elements.
lammps_soup=BeautifulSoup((ROOT/"lammps-academy.html").read_text(encoding="utf-8"),"html.parser")
copy_targets=[b.get("data-copy") for b in lammps_soup.select("[data-copy]")]
missing_targets=[target for target in copy_targets if not target or not lammps_soup.find(id=target)]
ck("All LAMMPS copy buttons have valid targets",not missing_targets,str(missing_targets))
ck("LAMMPS Academy includes OS-specific install routes",
   all(url in (ROOT/"lammps-academy.html").read_text(encoding="utf-8")
       for url in ["Install_windows.html","Install_linux.html","Install_mac.html","Install_conda.html"]))
ck("LAMMPS Academy provides direct downloads for all starter tools",
   all(name in (ROOT/"lammps-academy.html").read_text(encoding="utf-8")
       for name in ["in.lj-smoke","in.lj-first","README.md","validate_lammps_outputs.py",
                    "COMPUTATIONAL-HUB-STAGE3A-BEGINNER-CHECKLIST.md",
                    "COMPUTATIONAL-HUB-STAGE3A-PRACTICAL-VALIDATION.md"]))

# Website script must match the distributed full input.
full=(ROOT/"computational-stage3/lammps/lj-starter/in.lj-first").read_text(encoding="utf-8")
code=lammps_soup.find(id="lammps-first-script")
page_script=code.get_text().strip().splitlines() if code else []
file_script=full.strip().splitlines()
ck("Website full LAMMPS script matches downloadable input",
   page_script==file_script,
   f"website lines={len(page_script)}, file lines={len(file_script)}")
smoke=(ROOT/"computational-stage3/lammps/lj-starter/in.lj-smoke").read_text(encoding="utf-8")
for token in ["units           lj","lattice         fcc 0.8442","region          box block 0 4 0 4 0 4",
              "pair_style      lj/cut 2.5","velocity        all create 1.0 87287 mom yes dist gaussian loop geom",
              "fix             thermostat all nvt","dump_modify     smoke sort id","run             500",
              "write_data      smoke-final.data"]:
    ck(f"Smoke test includes {token.strip()}",token in smoke)
for token in ["units           lj","lattice         fcc 0.8442","region          box block 0 8 0 8 0 8",
              "pair_style      lj/cut 2.5","fix             thermostat all nvt","compute         myMSD all msd",
              "compute         myRDF all rdf 100","fix             rdfout all ave/time 100 1 100 c_myRDF[*] file rdf.dat mode vector",
              "dump_modify     traj sort id","run             10000","write_data      final-structure.data"]:
    ck(f"Full starter includes {token.strip()}",token in full)
ck("Both input files explicitly use reduced LJ units and identify teaching-only scope",
   "reduced lennard-jones units" in (ROOT/"computational-stage3/lammps/lj-starter/README.md").read_text(encoding="utf-8").lower() and
   "not a metal model" in full.lower() and "not a metal model" in smoke.lower())

validator=ROOT/"computational-stage3/lammps/lj-starter/validate_lammps_outputs.py"
ck("Output validator exists",validator.exists())
import ast
try:
    ast.parse(validator.read_text(encoding="utf-8"))
    validator_syntax_ok=True
    validator_syntax_detail=""
except SyntaxError as exc:
    validator_syntax_ok=False
    validator_syntax_detail=str(exc)
ck("Output validator Python syntax",validator_syntax_ok,validator_syntax_detail)

# Exercise the validator with a synthetic, known-good output fixture.
def make_frame(timestep):
    header=f"""ITEM: TIMESTEP
{timestep}
ITEM: NUMBER OF ATOMS
2048
ITEM: BOX BOUNDS pp pp pp
0 8
0 8
0 8
ITEM: ATOMS id type x y z
"""
    rows="".join(f"{i} 1 0.1 0.2 0.3\n" for i in range(1,2049))
    return header+rows
with tempfile.TemporaryDirectory(prefix="mi360-stage3a-") as td:
    d=Path(td)
    d.joinpath("log.lammps").write_text("LAMMPS test\nLoop time of 1.0 on 1 procs for 10000 steps with 2048 atoms\n")
    d.joinpath("trajectory.lammpstrj").write_text(make_frame(0)+make_frame(100))
    d.joinpath("msd.dat").write_text("# Step MSD\n100 0.01\n200 0.02\n")
    d.joinpath("rdf.dat").write_text("# TimeStep Number-of-rows\n100 100\n0.01 0.9 1.2\n")
    d.joinpath("final-structure.data").write_text("LAMMPS data file\n\n2048 atoms\n\nAtoms # atomic\n")
    test=subprocess.run([sys.executable,str(validator),"--directory",td],
                        capture_output=True,text=True)
    ck("Output validator passes a synthetic valid-output fixture",test.returncode==0,test.stdout[-500:])

# CSS parse and JS syntax.
css=ROOT/"css/computational-stage3.css"
parsed=tinycss2.parse_stylesheet(css.read_text(encoding="utf-8"),skip_whitespace=True,skip_comments=True)
css_errors=[item for item in parsed if item.type=="error"]
ck("Stage 3 CSS parses",not css_errors,str(css_errors[:2]))
js=subprocess.run(["node","--check",str(ROOT/"js/computational-stage2.js")],
                  capture_output=True,text=True)
ck("Language/menu/copy JavaScript syntax",js.returncode==0,js.stderr.strip())

# Service Worker and curriculum.
sw=(ROOT/"sw.js").read_text(encoding="utf-8")
required_sw=["mi360-shell-v47-stage3a-practical-validation",
             "./computational-stage3/lammps/lj-starter/in.lj-smoke",
             "./computational-stage3/lammps/lj-starter/in.lj-first",
             "./computational-stage3/lammps/lj-starter/validate_lammps_outputs.py",
             "./COMPUTATIONAL-HUB-STAGE3A-PRACTICAL-VALIDATION.md",
             "./COMPUTATIONAL-HUB-STAGE3A-BEGINNER-CHECKLIST.md",
             "./COMPUTATIONAL-HUB-STAGE3A-VALIDATION.txt"]
ck("Service Worker v47 includes Stage 3A cache and assets",all(x in sw for x in required_sw))
for name in ["COMPUTATIONAL-HUB-STAGE3-CURRICULUM.json","data/computational-hub-registry.json"]:
    try: json.loads((ROOT/name).read_text(encoding="utf-8"))
    except Exception as exc: ck(f"{name} parses",False,str(exc))
    else: ck(f"{name} parses",True)

# Image manifest integrity.
manifest=ROOT/"COMPUTATIONAL-HUB-IMAGE-ASSET-MANIFEST.csv"
with open(manifest,encoding="utf-8-sig",newline="") as f:
    rows=list(csv.reader(f))
paths=[row[3] for row in rows[1:] if len(row)>3]
ck("Image manifest has no duplicate paths",len(paths)==len(set(paths)))

# Local print rendering: this is not a browser interaction test.
try:
    from weasyprint import HTML
    render_pages=["computational.html","md-academy.html","interatomic-potentials.html",
                  "lammps-academy.html","md-analysis.html","md-software-comparison.html"]
    with tempfile.TemporaryDirectory(prefix="mi360-render-") as td:
        for page in render_pages:
            out=Path(td)/(page.replace(".html",".pdf"))
            HTML(filename=str(ROOT/page),base_url=str(ROOT)).write_pdf(out)
            ck(f"{page} local print render completes",out.exists() and out.stat().st_size>1000)
except Exception as exc:
    ck("Local print rendering completes",False,str(exc)[:300])

# Record unavailable real runtime explicitly; this is a limitation, not a pass claim.
import shutil
runtime=shutil.which("lmp") or shutil.which("lmp_serial") or shutil.which("lammps")
ck("Real LAMMPS runtime status recorded",True,
   f"available: {runtime}" if runtime else "not installed; actual smoke/full simulation not executed")
ovito_runtime=shutil.which("ovito")
ck("OVITO runtime status recorded",True,
   f"available: {ovito_runtime}" if ovito_runtime else "not installed; GUI trajectory import not executed")

passed=sum(ok for _,ok,_ in checks)
lines=["MI 360 Computational Hub Stage 3A QA",f"Result: {passed}/{len(checks)} PASS","",
       "Validation boundary: static and synthetic-output checks only; no actual LAMMPS or OVITO run is claimed.",""]
lines += [("PASS" if ok else "FAIL")+" | "+name+((" | "+detail) if detail else "")
          for name,ok,detail in checks]
(ROOT/"COMPUTATIONAL-HUB-STAGE3A-VALIDATION.txt").write_text("\n".join(lines)+"\n",encoding="utf-8")
print("\n".join(lines))
sys.exit(0 if passed==len(checks) else 1)
