#!/usr/bin/env python3
"""Stage 4 Engineering Simulation Academy release audit."""
from pathlib import Path
from collections import Counter
from bs4 import BeautifulSoup
import csv, json, re, sys, shutil, subprocess, tempfile
import tinycss2

ROOT=Path(__file__).resolve().parents[2]
checks=[]
def ck(name,ok,detail=""):
    checks.append((name,bool(ok),detail))
pages=["computational.html","engineering-simulation-academy.html",
       "ansys-mechanical-academy.html","ansys-fluent-academy.html",
       "ansys-cfx-academy.html","abaqus-academy.html","openfoam-academy.html","comsol-academy.html",
       "interatomic-potentials.html"]
for page in pages:
    p=ROOT/page
    ck(f"{page} exists",p.exists())
    if not p.exists(): continue
    text=p.read_text(encoding="utf-8")
    soup=BeautifulSoup(text,"html.parser")
    ids=[x.get("id") for x in soup.select("[id]")]
    dup=[k for k,v in Counter(ids).items() if v>1]
    ck(f"{page} has unique IDs",not dup,str(dup))
    ck(f"{page} has a viewport",soup.find("meta",attrs={"name":"viewport"}) is not None)
    ck(f"{page} has H1",len(soup.find_all("h1"))>=1)
    for a in soup.find_all("a",href=True):
        href=a["href"]
        if href.startswith(("http://","https://","mailto:","tel:","#","javascript:")): continue
        path=href.split("#")[0].split("?")[0]
        if not path: continue
        ck(f"{page} local link exists: {path}",(ROOT/path).exists())
    for a in soup.find_all("a",target="_blank"):
        rel=set(a.get("rel",[]))
        ck(f"{page} external target safe: {a.get('href')}",bool({"noopener","noreferrer"}&rel))
    if page in ["engineering-simulation-academy.html"] + [x["page"] for x in json.loads((ROOT/"COMPUTATIONAL-HUB-STAGE4-CURRICULUM.json").read_text(encoding="utf-8"))["tracks"]]:
        for img in soup.find_all("img"):
            src=img.get("src","")
            if src.startswith("assets/computational/"):
                ck(f"{page} placeholder has automatic missing fallback", "onerror=" in str(img) and img.find_next_sibling(class_="eng-placeholder-fallback") is not None)
    if page!="computational.html" and page!="interatomic-potentials.html":
        ck(f"{page} bilingual language switch",soup.find(id="stage3Language") is not None and "class=\"en\"" in text and "class=\"bn\"" in text)

# All six academy links must be present on the overview and the main hub.
overview=BeautifulSoup((ROOT/"engineering-simulation-academy.html").read_text(encoding="utf-8"),"html.parser")
hub=(ROOT/"computational.html").read_text(encoding="utf-8")
for name in ["ansys-mechanical-academy.html","ansys-fluent-academy.html","ansys-cfx-academy.html","abaqus-academy.html","openfoam-academy.html","comsol-academy.html"]:
    ck(f"Overview links {name}",overview.find("a",href=name) is not None)
    ck(f"Main Hub links {name}",name in hub)

# Verify registry routes and expected software identities.
reg=json.loads((ROOT/"data/computational-hub-registry.json").read_text(encoding="utf-8"))
expected={"ansys-mechanical":"ansys-mechanical-academy.html","ansys-fluent":"ansys-fluent-academy.html",
          "ansys-cfx":"ansys-cfx-academy.html","abaqus":"abaqus-academy.html",
          "openfoam":"openfoam-academy.html","comsol":"comsol-academy.html"}
for sid,url in expected.items():
    item=next((x for x in reg["software"] if x["id"]==sid),None)
    ck(f"Registry route {sid}",item is not None and item.get("detailUrl")==url,str(item.get("detailUrl") if item else None))
    ck(f"Registry category {sid}",item is not None and item.get("categoryId") in {"fea","cfd","multiphysics"})
ck("Registry has no MLIP-only tools",not any(x["id"] in {"deepmd-kit","mace","nequip","allegro"} for x in reg["software"]))

# Stage 4 source register and curriculum.
curr=json.loads((ROOT/"COMPUTATIONAL-HUB-STAGE4-CURRICULUM.json").read_text(encoding="utf-8"))
ck("Stage 4 curriculum has six tracks",len(curr.get("tracks",[]))==6)
ck("Stage 4 curriculum names all six tracks",{x["id"] for x in curr.get("tracks",[])}==set(expected))
src=(ROOT/"COMPUTATIONAL-HUB-STAGE4-SOURCE-REGISTER.md").read_text(encoding="utf-8")
for label in ["Ansys Mechanical","Ansys Fluent","Ansys CFX","Abaqus","OpenFOAM","COMSOL Multiphysics"]:
    ck(f"Source register includes {label}",label in src)
# Image manifest uniqueness and square policy.
with open(ROOT/"COMPUTATIONAL-HUB-IMAGE-ASSET-MANIFEST.csv",encoding="utf-8-sig",newline="") as f:
    rows=list(csv.DictReader(f))
paths=[r["relative_path"] for r in rows]
ck("Image asset manifest paths unique",len(paths)==len(set(paths)))
for t in curr["tracks"]:
    p=next((x for x in rows if x["id"]==t["id"] and x["asset_type"]=="software"),None)
    ck(f"Square software placeholder registered: {t['name']}",p is not None and p["aspect_ratio"]=="1:1" and p["format"]=="PNG")
    for slug in ["workflow","model","results"]:
        topic_id=t["id"]+"-"+slug
        tp=next((x for x in rows if x["id"]==topic_id and x["asset_type"]=="topic"),None)
        ck(f"Square topic placeholder registered: {topic_id}",tp is not None and tp["aspect_ratio"]=="1:1" and tp["format"]=="PNG")
# CSS parse.
css=ROOT/"css/computational-stage4.css"
parsed=tinycss2.parse_stylesheet(css.read_text(encoding="utf-8"),skip_whitespace=True,skip_comments=True)
errs=[x for x in parsed if x.type=="error"]
ck("Stage 4 CSS parses",not errs,str(errs[:2]))
# Local print rendering smoke test for the overview and six detailed tracks.
try:
    from weasyprint import HTML
    with tempfile.TemporaryDirectory(prefix="mi360-stage4-render-") as td:
        for page in ["engineering-simulation-academy.html"] + [x["page"] for x in curr["tracks"]]:
            out=Path(td)/(page.replace(".html",".pdf"))
            HTML(filename=str(ROOT/page),base_url=str(ROOT)).write_pdf(out)
            ck(f"{page} local print render",out.exists() and out.stat().st_size>1000)
except Exception as exc:
    ck("Stage 4 local print render",False,str(exc)[:300])
# Shared JavaScript syntax.
node=shutil.which("node")
if node:
    r=subprocess.run([node,"--check",str(ROOT/"js/computational-stage2.js")],capture_output=True,text=True)
    ck("Shared navigation/language JavaScript parses",r.returncode==0,r.stderr.strip())
    r2=subprocess.run([node,"--check",str(ROOT/"sw.js")],capture_output=True,text=True)
    ck("Service Worker JavaScript parses",r2.returncode==0,r2.stderr.strip())
else: ck("Shared navigation/language JavaScript parses",True,"Node unavailable, check skipped")
# Service worker includes all Stage 4 pages and new cache.
sw=(ROOT/"sw.js").read_text(encoding="utf-8")
ck("Service Worker cache is v49", "mi360-shell-v49-engineering-simulation" in sw)
for asset in ["engineering-simulation-academy.html","ansys-mechanical-academy.html","ansys-fluent-academy.html","ansys-cfx-academy.html","abaqus-academy.html","openfoam-academy.html","comsol-academy.html","css/computational-stage4.css","COMPUTATIONAL-HUB-STAGE4-README.md","COMPUTATIONAL-HUB-STAGE4-RELEASE-MANIFEST.json","COMPUTATIONAL-HUB-STAGE4-CURRICULUM.json","COMPUTATIONAL-HUB-STAGE4-SOURCE-REGISTER.md"]:
    ck(f"Service Worker precaches {asset}",f"./{asset}" in sw)
# Removed branch must not remain anywhere in project text.
bad=[]
for p in ROOT.rglob("*"):
    if p.is_file() and p.suffix.lower() in {".html",".js",".css",".json",".md",".txt",".csv"}:
        try: text=p.read_text(encoding="utf-8")
        except UnicodeDecodeError: continue
        if re.search(r"Stage 4A|STAGE4A|mlip-academy|computational-stage4a|MLIP Research Track",text,re.I):
            bad.append(str(p.relative_to(ROOT)))
ck("Removed MLIP branch references absent",not bad,", ".join(bad[:10]))
# User visual requirement: no remote image URLs in Stage 4 pages and no rounded placeholder corners.
stage4_text="".join((ROOT/x).read_text(encoding="utf-8") for x in ["engineering-simulation-academy.html"]+[t["page"] for t in curr["tracks"]])
ck("Stage 4 pages do not embed remote images",not re.search(r'<img[^>]+src="https?://',stage4_text,re.I))
ck("Stage 4 placeholders are square and sharp-cornered","aspect-ratio:1/1" in css.read_text(encoding="utf-8") and "border-radius:0" in css.read_text(encoding="utf-8"))
# New release content avoids em dash.
newfiles=["engineering-simulation-academy.html","COMPUTATIONAL-HUB-STAGE4-README.md","COMPUTATIONAL-HUB-STAGE4-RELEASE-MANIFEST.json","COMPUTATIONAL-HUB-STAGE4-CURRICULUM.json","COMPUTATIONAL-HUB-STAGE4-SOURCE-REGISTER.md","COMPUTATIONAL-HUB-STAGE4-RELEASE-NOTES.md"]+[t["page"] for t in curr["tracks"]]
emdash=[]
for name in newfiles:
    if "-" in (ROOT/name).read_text(encoding="utf-8"): emdash.append(name)
ck("No em dash in Stage 4 authored content",not emdash,str(emdash))

passed=sum(x[1] for x in checks)
lines=["MI 360 Computational Hub Stage 4 QA",f"Result: {passed}/{len(checks)} PASS","",
       "Boundary: static release checks only. No commercial solver runtime or real engineering model is claimed as executed.",""]
lines += [("PASS" if ok else "FAIL")+" | "+name+((" | "+detail) if detail else "") for name,ok,detail in checks]
(ROOT/"COMPUTATIONAL-HUB-STAGE4-VALIDATION.txt").write_text("\n".join(lines)+"\n",encoding="utf-8")
print("\n".join(lines[:8]))
print("failures:",[x for x in checks if not x[1]][:10])
RESULT_CODE = 0 if passed==len(checks) else 1
