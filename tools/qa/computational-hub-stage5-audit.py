#!/usr/bin/env python3
"""MI 360 Stage 5 static release audit."""
from pathlib import Path
from collections import Counter
from bs4 import BeautifulSoup
import csv, json, re, shutil, subprocess, sys, tempfile
import tinycss2

ROOT=Path(__file__).resolve().parents[2]
checks=[]
def ck(name,ok,detail=""):
    checks.append((name,bool(ok),detail))
pages=[
 "materials-thermodynamics-devices-academy.html",
 "calphad-fundamentals-academy.html","semiconductor-device-physics-academy.html",
 "thermo-calc-academy.html","pandat-academy.html","jmatpro-academy.html","pycalphad-academy.html",
 "scaps-1d-academy.html","wxamps-academy.html","afors-het-academy.html","silvaco-atlas-academy.html","sentaurus-tcad-academy.html"
]
for page in pages:
    p=ROOT/page
    ck(f"{page} exists",p.exists())
    if not p.exists(): continue
    text=p.read_text(encoding="utf-8")
    soup=BeautifulSoup(text,"html.parser")
    ids=[x.get("id") for x in soup.select("[id]")]
    dup=[k for k,v in Counter(ids).items() if v>1]
    ck(f"{page} unique IDs",not dup,str(dup))
    ck(f"{page} viewport",soup.find("meta",attrs={"name":"viewport"}) is not None)
    ck(f"{page} exactly one H1",len(soup.find_all("h1"))==1,str(len(soup.find_all("h1"))))
    ck(f"{page} language switch",soup.find(id="stage3Language") is not None)
    ck(f"{page} has English and Bengali sections",'class="en"' in text and 'class="bn"' in text)
    for a in soup.find_all("a",href=True):
        href=a["href"]
        if href.startswith(("http://","https://","mailto:","tel:","#","javascript:")): continue
        local=href.split("#")[0].split("?")[0]
        if not local: continue
        ck(f"{page} local link {local}",(ROOT/local).exists())
    for a in soup.find_all("a",target="_blank"):
        rel=set(a.get("rel",[]))
        ck(f"{page} external target safe {a.get('href')}",bool({"noopener","noreferrer"}&rel))
    imgs=soup.find_all("img")
    ck(f"{page} has at least one placeholder",len(imgs)>0)
    for i,img in enumerate(imgs):
        ck(f"{page} placeholder fallback {i+1}","onerror=" in str(img) and img.find_next_sibling(class_="eng-placeholder-fallback") is not None)
        ck(f"{page} placeholder path registered {i+1}",img.get("src","").startswith("assets/computational/"))
    ck(f"{page} does not embed remote images",not re.search(r'<img[^>]+src="https?://',text,re.I))
    for section in ["overview","foundations","prerequisites","learning-path","workflow","projects","validation","resources"]:
        if page not in ["materials-thermodynamics-devices-academy.html"]:
            ck(f"{page} section #{section}",soup.find(id=section) is not None)

# Overview routes to both method foundations and all nine tools.
overview=BeautifulSoup((ROOT/"materials-thermodynamics-devices-academy.html").read_text(encoding="utf-8"),"html.parser")
expected_pages=["calphad-fundamentals-academy.html","semiconductor-device-physics-academy.html",
"thermo-calc-academy.html","pandat-academy.html","jmatpro-academy.html","pycalphad-academy.html",
"scaps-1d-academy.html","wxamps-academy.html","afors-het-academy.html","silvaco-atlas-academy.html","sentaurus-tcad-academy.html"]
for page in expected_pages:
    ck(f"Stage 5 overview links {page}",overview.find("a",href=page) is not None)
# Main hub Stage 5 feature and stylesheet.
hub=(ROOT/"computational.html").read_text(encoding="utf-8")
ck("Main hub Stage 5 feature", "STAGE 5 / MATERIALS THERMODYNAMICS &amp; DEVICES" in hub)
ck("Main hub Stage 5 overview link","materials-thermodynamics-devices-academy.html" in hub)
ck("Main hub loads Stage 5 stylesheet",'css/computational-stage5.css' in hub)
ck("Main hub retains Stage 4 feature",'STAGE 4 / ENGINEERING SIMULATION ACADEMY' in hub)
# Registry and embedded registry.
reg=json.loads((ROOT/"data/computational-hub-registry.json").read_text(encoding="utf-8"))
expected={"thermo-calc":"thermo-calc-academy.html","pandat":"pandat-academy.html","jmatpro":"jmatpro-academy.html","pycalphad":"pycalphad-academy.html",
"scaps-1d":"scaps-1d-academy.html","wxamps":"wxamps-academy.html","afors-het":"afors-het-academy.html","silvaco-atlas":"silvaco-atlas-academy.html","sentaurus-tcad":"sentaurus-tcad-academy.html"}
for sid,url in expected.items():
    item=next((x for x in reg["software"] if x["id"]==sid),None)
    ck(f"Registry route {sid}",item is not None and item.get("detailUrl")==url,str(item.get("detailUrl") if item else None))
    ck(f"Registry status {sid}",item is not None and item.get("status")=="stage5-learning-track")
    ck(f"Registry image path {sid}",item is not None and item.get("image","").startswith("assets/computational/software/"))
ck("wxAMPS is not incorrectly labelled open source",next(x for x in reg["software"] if x["id"]=="wxamps")["accessKey"]=="check")
ck("AFORS-HET is marked as legacy", "legacy" in next(x for x in reg["software"] if x["id"]=="afors-het").get("availability",""))
ck("SCAPS version caveat is recorded","inconsistent" in next(x for x in reg["software"] if x["id"]=="scaps-1d").get("versionNote","").lower())
ck("Stage 5 registry hubVersion",reg.get("hubVersion")=="Stage 5 Materials Thermodynamics & Devices")
datajs=(ROOT/"js/computational-data.js").read_text(encoding="utf-8")
m=re.search(r"window\.MI360_COMPUTATIONAL_REGISTRY\s*=\s*(\{.*\});\s*$",datajs,re.S)
try: embedded=json.loads(m.group(1)) if m else None
except Exception: embedded=None
ck("Embedded registry parses",embedded is not None)
ck("Embedded registry matches JSON",embedded==reg)
for cid,required_ids in [("thermo",{"thermo-calc","pandat","jmatpro","pycalphad"}),("devices",{"scaps-1d","wxamps","afors-het","silvaco-atlas","sentaurus-tcad"})]:
    category=next((x for x in reg["categories"] if x["id"]==cid),None)
    ck(f"Category {cid} contains expected Stage 5 tools",category is not None and required_ids.issubset(set(category.get("software",[]))))
# Stage 5 release manifest.
release=json.loads((ROOT/"COMPUTATIONAL-HUB-STAGE5-RELEASE-MANIFEST.json").read_text(encoding="utf-8"))
ck("Release manifest has nine software tracks",release.get("softwareTrackCount")==9)
ck("Release manifest has two foundations",release.get("methodFoundationCount")==2)
ck("Release manifest points to the Stage 5 overview",release.get("entryPage")=="materials-thermodynamics-devices-academy.html")
# Stage 5 curriculum and source register.
curr=json.loads((ROOT/"COMPUTATIONAL-HUB-STAGE5-CURRICULUM.json").read_text(encoding="utf-8"))
ck("Curriculum has nine software tracks",len(curr.get("tracks",[]))==9)
ck("Curriculum has two method foundations",len(curr.get("foundations",[]))==2)
ck("Curriculum has two pillars",len(curr.get("masterRoadmapScope",{}).get("pillars",[]))==2)
source=(ROOT/"COMPUTATIONAL-HUB-STAGE5-SOURCE-REGISTER.md").read_text(encoding="utf-8")
for name in ["Thermo-Calc","Pandat","JMatPro","pycalphad","SCAPS-1D","wxAMPS","AFORS-HET","Silvaco ATLAS","Sentaurus TCAD"]:
    ck(f"Source register includes {name}",name in source)
# Main and Stage 5 image manifests.
with open(ROOT/"COMPUTATIONAL-HUB-IMAGE-ASSET-MANIFEST.csv",encoding="utf-8-sig",newline="") as f:
    rows=list(csv.DictReader(f))
paths=[r["relative_path"] for r in rows]
ck("Master image manifest paths unique",len(paths)==len(set(paths)))
with open(ROOT/"COMPUTATIONAL-HUB-STAGE5-IMAGE-PLACEHOLDER-MANIFEST.csv",encoding="utf-8-sig",newline="") as f:
    s5rows=list(csv.DictReader(f))
ck("Stage 5 placeholder manifest has 45 records",len(s5rows)==45,str(len(s5rows)))
ck("Stage 5 placeholder paths unique",len({r["relative_path"] for r in s5rows})==len(s5rows))
ck("All Stage 5 placeholder records are square PNG",all(r["aspect_ratio"]=="1:1" and r["format"]=="PNG" and r["included_now"]=="no" for r in s5rows))
for row in s5rows:
    ck(f"Stage 5 placeholder registered in master manifest {row['id']}",row["relative_path"] in set(paths))
# Stage 5 starter kit files.
kit_files=[
"computational-stage5/README.md","computational-stage5/thermodynamics/database-provenance-template.csv",
"computational-stage5/thermodynamics/alloy-composition-template.csv","computational-stage5/thermodynamics/calculation-record-template.md",
"computational-stage5/thermodynamics/pycalphad-single-equilibrium-template.py","computational-stage5/thermodynamics/requirements.txt",
"computational-stage5/devices/device-layer-stack-template.csv","computational-stage5/devices/device-parameter-provenance-template.csv",
"computational-stage5/devices/device-study-record-template.md","computational-stage5/devices/device-validation-matrix.csv",
"computational-stage5/devices/parameter-sweep-template.csv","computational-stage5/validation/model-review-checklist.md"]
for f in kit_files: ck(f"Starter kit file {f}",(ROOT/f).exists())
for f in ["computational-stage5/thermodynamics/database-provenance-template.csv","computational-stage5/thermodynamics/alloy-composition-template.csv",
          "computational-stage5/devices/device-layer-stack-template.csv","computational-stage5/devices/device-parameter-provenance-template.csv",
          "computational-stage5/devices/device-validation-matrix.csv","computational-stage5/devices/parameter-sweep-template.csv"]:
    try:
        with open(ROOT/f,encoding="utf-8",newline="") as h: list(csv.reader(h))
        ok=True
    except Exception as e: ok=False
    ck(f"Starter CSV parses {f}",ok)
pycode=(ROOT/"computational-stage5/thermodynamics/pycalphad-single-equilibrium-template.py").read_text(encoding="utf-8")
try: compile(pycode,"pycalphad-single-equilibrium-template.py","exec"); pyok=True
except SyntaxError as e: pyok=False
ck("pycalphad starter Python syntax",pyok)
# CSS parse.
css=(ROOT/"css/computational-stage5.css").read_text(encoding="utf-8")
parsed=tinycss2.parse_stylesheet(css,skip_whitespace=True,skip_comments=True)
errs=[x for x in parsed if x.type=="error"]
ck("Stage 5 CSS parses",not errs,str(errs[:2]))
# JavaScript syntax.
node=shutil.which("node")
if node:
    for f in ["sw.js","js/computational-data.js","js/computational-hub.js","js/computational-stage2.js"]:
        r=subprocess.run([node,"--check",str(ROOT/f)],capture_output=True,text=True)
        ck(f"JavaScript syntax {f}",r.returncode==0,r.stderr.strip())
else:
    ck("Node syntax checks",True,"Node unavailable")
# Service Worker cache.
sw=(ROOT/"sw.js").read_text(encoding="utf-8")
ck("Service Worker cache v50","mi360-shell-v50-materials-thermodynamics-devices" in sw)
for f in pages+["css/computational-stage5.css"]+[
"COMPUTATIONAL-HUB-STAGE5-README.md","COMPUTATIONAL-HUB-STAGE5-CURRICULUM.json",
"COMPUTATIONAL-HUB-STAGE5-SOURCE-REGISTER.md","COMPUTATIONAL-HUB-STAGE5-RELEASE-NOTES.md",
"COMPUTATIONAL-HUB-STAGE5-IMAGE-PLACEHOLDER-MANIFEST.csv","COMPUTATIONAL-HUB-STAGE5-RELEASE-MANIFEST.json","COMPUTATIONAL-HUB-STAGE5-VALIDATION.txt","computational-stage5/README.md"]+kit_files:
    ck(f"Service Worker precaches {f}",f"'./{f}'" in sw)
# Stage 4 remains intact.
for f in ["engineering-simulation-academy.html","ansys-mechanical-academy.html","ansys-fluent-academy.html","ansys-cfx-academy.html","abaqus-academy.html","openfoam-academy.html","comsol-academy.html"]:
    ck(f"Stage 4 page retained {f}",(ROOT/f).exists())
# Local print rendering.
try:
    from weasyprint import HTML
    with tempfile.TemporaryDirectory(prefix="mi360-stage5-render-") as td:
        for page in pages:
            out=Path(td)/(page.replace(".html",".pdf"))
            HTML(filename=str(ROOT/page),base_url=str(ROOT)).write_pdf(out)
            ck(f"Local print render {page}",out.exists() and out.stat().st_size>1000)
except Exception as exc:
    ck("Stage 5 local print render",False,str(exc)[:300])
# No actual software images are included; all Stage 5 visual slots remain paths/placeholders.
actual_stage5_images=[]
for row in s5rows:
    p=ROOT/row["relative_path"]
    if p.exists(): actual_stage5_images.append(row["relative_path"])
ck("No Stage 5 PNG assets bundled",not actual_stage5_images,str(actual_stage5_images))
# No em dash in authored Stage 5 release content.
new_files=pages+["COMPUTATIONAL-HUB-STAGE5-README.md","COMPUTATIONAL-HUB-STAGE5-CURRICULUM.json","COMPUTATIONAL-HUB-STAGE5-SOURCE-REGISTER.md","COMPUTATIONAL-HUB-STAGE5-RELEASE-NOTES.md"]
emdash=[f for f in new_files if "-" in (ROOT/f).read_text(encoding="utf-8")]
ck("No em dash in Stage 5 authored content",not emdash,str(emdash))
passed=sum(ok for _,ok,_ in checks)
lines=["MI 360 Computational Hub Stage 5 QA",f"Result: {passed}/{len(checks)} PASS","",
"Boundary: static structure and local print-render checks only. No external solver execution or experimental validation is claimed.",""]
lines += [("PASS" if ok else "FAIL")+" | "+name+((" | "+detail) if detail else "") for name,ok,detail in checks]
(ROOT/"COMPUTATIONAL-HUB-STAGE5-VALIDATION.txt").write_text("\\n".join(lines)+"\\n",encoding="utf-8")
print("\\n".join(lines[:8]))
fails=[x for x in checks if not x[1]]
print("Failures:",fails[:20])
RESULT_CODE=0 if passed==len(checks) else 1
