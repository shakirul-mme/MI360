from pathlib import Path
from collections import Counter
from bs4 import BeautifulSoup
import json, re, subprocess, sys
import tinycss2
ROOT=Path(__file__).resolve().parents[2]
checks=[]
def record(name, ok, detail=''):
    checks.append((name,bool(ok),detail))
registry=json.loads((ROOT/'data/computational-hub-registry.json').read_text(encoding='utf-8'))
ids=[s['id'] for s in registry['software']]
record('Registry JSON parses',True)
jsdata=(ROOT/'js/computational-data.js').read_text(encoding='utf-8')
mirror_match=re.search(r'window\.MI360_COMPUTATIONAL_REGISTRY = (.*);\s*$',jsdata,re.S)
record('JSON registry and browser JS mirror match',bool(mirror_match) and json.loads(mirror_match.group(1))==registry)
record('Exactly 10 computational categories',len(registry['categories'])==10,str(len(registry['categories'])))
record('Software IDs are unique',len(ids)==len(set(ids)),f'{len(ids)} entries')
all_category_ids=[sid for c in registry['categories'] for sid in c['software']]
record('Every software is mapped exactly once',Counter(all_category_ids)==Counter(ids),f'{len(all_category_ids)} mappings / {len(ids)} entries')
record('Every category mapping resolves',set(all_category_ids)==set(ids))
record('Every registry image path is exact and PNG',all(s['image'].startswith('assets/computational/software/') and s['image'].endswith('.png') for s in registry['software']))
record('Every official and documentation link is HTTPS',all(s['website'].startswith('https://') and s['documentation'].startswith('https://') for s in registry['software']))
record('Every software has profile route',all((s['detailUrl']=='software.html?tool='+s['id']) or (s['id']=='quantum-espresso' and s['detailUrl']=='qe-academy.html') for s in registry['software']))
record('Software directory is populated',len(registry['software']) >= 60,f"{len(registry['software'])} software entries")
record('Registry has bilingual descriptions',all('en' in s['description'] and 'bn' in s['description'] for s in registry['software']))
record('No software images bundled',not list((ROOT/'assets/computational/software').glob('*.png')))
record('No topic images bundled',not list((ROOT/'assets/computational/topics').rglob('*.png')))
for fn in ['computational.html','software.html']:
    soup=BeautifulSoup((ROOT/fn).read_text(encoding='utf-8'),'html.parser')
    all_ids=[e.get('id') for e in soup.select('[id]')]
    dup=[k for k,v in Counter(all_ids).items() if v>1]
    record(f'{fn}: no duplicate HTML IDs',not dup,', '.join(dup[:10]))
    record(f'{fn}: has viewport meta',soup.find('meta',attrs={'name':'viewport'}) is not None)
    record(f'{fn}: has Computational Hub stylesheet',any('computational-hub.css' in (l.get('href') or '') for l in soup.find_all('link')))
    if fn=='computational.html':
        record('Landing page has category, method and software grids',all(soup.find(id=x) for x in ['chCategoryGrid','chMethodFamilyGrid','chSoftwareGrid']))
        record('Landing page has bilingual language control',soup.find(id='languageToggle') is not None)
        script_srcs=[x.get('src','') for x in soup.find_all('script')]
        record('Landing page loads computational registry before hub renderer', 'js/computational-data.js' in script_srcs and 'js/computational-hub.js' in script_srcs and script_srcs.index('js/computational-data.js') < script_srcs.index('js/computational-hub.js'))
    else:
        record('Software profile template has topic placeholders',soup.find(id='chTopicPlaceholders') is not None)
        record('Software profile template has query-driven identity',soup.find(id='chDetailName') is not None)
# Local file references in new pages.
for fn in ['computational.html','software.html']:
    soup=BeautifulSoup((ROOT/fn).read_text(encoding='utf-8'),'html.parser')
    missing=[]
    for tag,attr in [('script','src'),('link','href')]:
        for el in soup.find_all(tag):
            val=el.get(attr,'')
            if not val or val.startswith(('http:','https:','//','#','data:','mailto:')): continue
            local=val.split('?')[0].split('#')[0]
            if local and not (ROOT/local).exists(): missing.append(local)
    record(f'{fn}: local CSS/JS references exist',not missing,', '.join(sorted(set(missing))))
# Service worker includes all new application assets.
sw=(ROOT/'sw.js').read_text(encoding='utf-8')
newassets=['./software.html','./data/computational-hub-registry.json','./css/computational-hub.css','./js/computational-data.js','./js/computational-hub.js','./js/computational-detail.js']
record('Service worker cache v44', 'mi360-shell-v53-research-arena-quality' in sw)
record('Service worker precaches all new app assets',all(a in sw for a in newassets))
record('Service worker caches future computational PNGs',"path.startsWith('assets/computational/software/')" in sw and "path.startsWith('assets/computational/topics/')" in sw)
# Responsive and square placeholder requirements.
css=(ROOT/'css/computational-hub.css').read_text(encoding='utf-8')
record('Square image placeholders use 1:1 aspect ratio','aspect-ratio:1/1' in css)
record('Responsive breakpoints include tablet and mobile','@media(max-width:1100px)' in css and '@media(max-width:720px)' in css and '@media(max-width:390px)' in css)
record('Reduced motion preference supported','prefers-reduced-motion:reduce' in css)
css_errors=[t for t in tinycss2.parse_stylesheet(css,skip_whitespace=True,skip_comments=True) if t.type=='error']
record('Computational Hub CSS parses without errors',not css_errors, '; '.join(getattr(e,'message','') for e in css_errors))
# JS syntax checks.
for fn in ['js/computational-data.js','js/computational-hub.js','js/computational-detail.js','js/app.js','sw.js','tools/qa/worker.cjs','tools/qa/computational-hub-render-smoke.cjs']:
    res=subprocess.run(['node','--check',str(ROOT/fn)],capture_output=True,text=True)
    record(f'JavaScript syntax: {fn}',res.returncode==0,res.stderr.strip())
# Existing cumulative Research Arena validators and service-worker simulation.
validator_files=['tools/validate-research-arena.js','tools/validate-research-arena-batch3b.js','tools/validate-research-arena-batch3c.js']+[f'tools/validate-research-arena-batch3d-group{i}.js' for i in range(1,11)]
validator_failures=[]
for rel in validator_files:
    res=subprocess.run(['node',str(ROOT/rel)],capture_output=True,text=True,cwd=ROOT)
    if res.returncode!=0: validator_failures.append(rel+': '+(res.stderr.strip() or res.stdout.strip())[-500:])
record('Cumulative Research Arena validators',not validator_failures,f'{len(validator_files)-len(validator_failures)}/{len(validator_files)} passed'+(('; '+' | '.join(validator_failures)) if validator_failures else ''))
worker=subprocess.run(['node',str(ROOT/'tools/qa/worker.cjs')],capture_output=True,text=True,cwd=ROOT)
record('Service worker simulation',worker.returncode==0,worker.stdout.strip().replace('\n','; '))
renderer=subprocess.run(['node',str(ROOT/'tools/qa/computational-hub-render-smoke.cjs')],capture_output=True,text=True,cwd=ROOT)
record('Computational Hub renderer smoke test',renderer.returncode==0,renderer.stdout.strip().replace('\n','; '))
# Image asset manifest covers software cards, method tiles and Stage 2 topic visuals.
import csv
with (ROOT/'COMPUTATIONAL-HUB-IMAGE-ASSET-MANIFEST.csv').open(encoding='utf-8-sig',newline='') as f: asset_rows=list(csv.DictReader(f))
record('Image asset manifest covers all software and method tiles',len(asset_rows)==len(registry['software'])+8+3,f'{len(asset_rows)} paths')
# Em dash check in all new page files.

newfiles=['computational.html','software.html','dft-academy.html','qe-academy.html','css/computational-hub.css','css/computational-stage2.css','js/computational-data.js','js/computational-hub.js','js/computational-detail.js','js/computational-stage2.js','data/computational-hub-registry.json','COMPUTATIONAL-HUB-STAGE1-README.md','COMPUTATIONAL-HUB-STAGE1-SOURCE-REGISTER.md','COMPUTATIONAL-HUB-STAGE1-RELEASE-NOTES.md','COMPUTATIONAL-HUB-STAGE2-RELEASE-NOTES.md']
found=[]
for fn in newfiles:
    txt=(ROOT/fn).read_text(encoding='utf-8')
    if '-' in txt: found.append(fn)
record('No em dash in new Computational Hub files',not found,', '.join(found))
# Stage 2 academy checks.
dft=(ROOT/'dft-academy.html').read_text(encoding='utf-8')
qe=(ROOT/'qe-academy.html').read_text(encoding='utf-8')
stage2js=(ROOT/'js/computational-stage2.js').read_text(encoding='utf-8')
stage2css=(ROOT/'css/computational-stage2.css').read_text(encoding='utf-8')
record('DFT Academy page and core sections exist',all(x in dft for x in ['id="foundations"','id="ks"','id="xc"','id="basis"','id="pseudopotentials"','id="validation"','id="projects"']))
record('QE Academy page and core sections exist',all(x in qe for x in ['id="setup"','id="first-input"','id="convergence"','id="relax"','id="bands"','id="advanced"','id="reporting"']))
record('Stage 2 pages load shared bilingual controller and CSS',all('js/computational-stage2.js' in x and 'css/computational-stage2.css' in x for x in [dft,qe]))
record('DFT and QE pages include English and Bengali learning content',all('class="en"' in x and 'class="bn"' in x for x in [dft,qe]))
record('QE starter input is packaged', (ROOT/'computational-stage2/quantum-espresso/examples/silicon/si.scf.in').exists())
record('DFT method family links to Academy', "location.href='dft-academy.html'" in (ROOT/'js/computational-hub.js').read_text())
record('Quantum ESPRESSO card links to Academy', next(s for s in registry['software'] if s['id']=='quantum-espresso')['detailUrl']=='qe-academy.html')
record('Main Hub exposes Stage 2 entry points', 'dft-academy.html' in (ROOT/'computational.html').read_text() and 'qe-academy.html' in (ROOT/'computational.html').read_text())
record('Stage 2 Service Worker cache and pages are precached', all(x in (ROOT/'sw.js').read_text() for x in ['mi360-shell-v53-research-arena-quality','./dft-academy.html','./qe-academy.html','./css/computational-stage2.css','./js/computational-stage2.js']))
# Output report.
passed=sum(ok for _,ok,_ in checks)
lines=['MI 360 Computational Hub Stage 1 Static Audit','Date: 2026-12-13','',f'Result: {passed}/{len(checks)} PASS','']
for name,ok,detail in checks:
    lines.append(('PASS' if ok else 'FAIL')+' | '+name+((' | '+detail) if detail else ''))
report='\n'.join(lines)+'\n'
(ROOT/'COMPUTATIONAL-HUB-STAGE1-VALIDATION.txt').write_text(report,encoding='utf-8')
print(report)
if passed!=len(checks): sys.exit(1)
