"""Offline screen style comparison for static DOM snapshots. No JS or browser."""
import sys,re,pathlib,logging,tinycss2,fitz,hashlib,json
from weasyprint import HTML,CSS
logging.disable(logging.CRITICAL)
label=sys.argv[1]
site=pathlib.Path(sys.argv[2])
snap=pathlib.Path('snapshots')/label
out=pathlib.Path('visual2')/label
out.mkdir(exist_ok=True,parents=True)
source='\n'.join((site/'css'/i).read_text() for i in ['style.css','batch4.css','batch5.css','research-arena.css','research-arena-experience.css'])
rules=tinycss2.parse_stylesheet(source,skip_whitespace=True,skip_comments=True)
def screen(width):
 css='button{width:auto;height:auto;white-space:normal}'
 for r in rules:
  if r.type=='at-rule' and r.at_keyword=='media':
   m=re.fullmatch(r'\(\s*(max|min)-width\s*:\s*(\d+)px\s*\)',tinycss2.serialize(r.prelude).strip())
   if m and (width<=int(m[2]) if m[1]=='max' else width>=int(m[2])):css+=tinycss2.serialize(r.content)
  elif r.type=='qualified-rule':css+=r.serialize()
 css=re.sub(r'(\d+(?:\.\d+)?)vw',lambda m:str(float(m[1])*width/100)+'px',css)
 css+='\n@page{margin:0;size:%dpx 30000px} #research{padding-block:0!important} #research .rax-tabs{display:none!important} #research .rax-panel{animation:none!important} body{background:#210810!important}'%width
 return css
def run(width,view):
 text=(snap/(view+'.html')).read_text()
 if width:
  css=screen(width)
  if view!='overview':css+='#research .rax-hero{display:none!important}'
  if view.startswith('guide'):css+='#research .rax-section-intro,#research .rax-scope-toolbar,#research .rax-scope-simple-note{display:none!important}'
 else:css=source
 doc=HTML(string=text.replace('<body','<style>'+css+'</style><body',1),media_type='screen' if width else 'print').render()
 boxes=[b for p in doc.pages for b in p._page_box.descendants() if getattr(b,'text','').strip() and b.style.get('visibility')=='visible']
 overflow=[b.text[:50] for b in boxes if width and (b.position_x< -1 or b.position_x+b.width>width+1)]
 name=f'{width}-{view}'
 pdf=doc.write_pdf()
 area=fitz.open(stream=pdf,filetype='pdf')
 if width:
  pix=area[0].get_pixmap(matrix=fitz.Matrix(4/3,4/3),clip=fitz.Rect(0,0,width*.75,900))
  pix.save(str(out/(name+'.png')))
 else:(out/(name+'.pdf')).write_bytes(pdf)
 print(json.dumps({'width':width,'view':view,'pages':len(area),'textRuns':len(boxes),'offEdge':len(overflow),'sample':overflow[:3],'previewHash':hashlib.sha256(pix.samples).hexdigest() if width else None},ensure_ascii=False),flush=True)
for width in [390,768,320,1024,1440]:
 for view in (['overview','selection','question','passport','guide-bn'] if width>520 else ['overview','narrow','question','passport-bn','guide']):
  run(width,view)
for view in ['passport','passport-bn']:run(0,view)
