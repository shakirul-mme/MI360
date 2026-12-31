(()=>{
'use strict';
const courses={"MME 111": 7, "MME 121": 7, "MME 211": 5, "MME 223": 7, "MME 225": 7, "MME 311": 9, "MME 313": 7, "MME 315": 6, "MME 317": 5, "MME 321": 8, "MME 323": 6, "MME 325": 4, "MME 327": 6, "MME 329": 7, "MME 411": 5, "MME 413": 8, "MME 415": 4, "MME 461": 8, "MME 463": 9, "MME 465": 8, "MME 421": 5, "MME 423": 7, "MME 425": 4, "MME 471": 7, "MME 473": 6, "MME 475": 3},labs={"Abaqus": "abaqus-academy.html", "ANSYS-CFX": "ansys-cfx-academy.html", "ANSYS-Fluent": "ansys-fluent-academy.html", "ANSYS-Mechanical": "ansys-mechanical-academy.html", "ASE-pymatgen": "ase-pymatgen-academy.html", "CALPHAD-Fundamentals": "calphad-fundamentals-academy.html", "CASTEP": "castep-academy.html", "Supporting-Tools-Advanced-Computing": "computational-research-toolkit-academy.html", "COMSOL": "comsol-academy.html", "DFT": "dft-academy.html", "DFT-Comparison": "dft-comparison.html", "Engineering-Simulation-Academy": "engineering-simulation-academy.html", "Gmsh-SALOME": "gmsh-salome-academy.html", "HPC-Computing": "hpc-academy.html", "Interatomic-Potentials": "interatomic-potentials.html", "JMatPro": "jmatpro-academy.html", "LAMMPS": "lammps-academy.html", "Materials-Machine-Learning": "materials-machine-learning-academy.html", "Materials-Thermodynamics-Devices-Academy": "materials-thermodynamics-devices-academy.html", "Molecular-Dynamics": "md-academy.html", "MD-Analysis": "md-analysis.html", "MD-Software-Comparison": "md-software-comparison.html", "OpenFOAM": "openfoam-academy.html", "Pandat": "pandat-academy.html", "pycalphad": "pycalphad-academy.html", "Python-Jupyter": "python-jupyter-academy.html", "Quantum-ESPRESSO": "qe-academy.html", "SCAPS-1D": "scaps-1d-academy.html", "Scientific-Visualization": "scientific-visualization-academy.html", "Semiconductor-Device-Physics": "semiconductor-device-physics-academy.html", "Synopsys-Sentaurus-TCAD": "sentaurus-tcad-academy.html", "Silvaco-ATLAS": "silvaco-atlas-academy.html", "Thermo-Calc": "thermo-calc-academy.html", "VASP": "vasp-academy.html", "wxAMPS": "wxamps-academy.html"},first='MME 111',legacy='mi360-mme111-progress',key='mi360-study-v1',q=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],T=(a,b)=>document.documentElement.lang==='bn'?b:a;
const read=(k,f)=>{try{return JSON.parse(localStorage.getItem(k))??f}catch{return f}};
function clean(raw){
 const done={};
 for(const [k,n] of Object.entries(courses)) done[k]=Array.from({length:n},(_,i)=>String(i+1)).filter(i=>Array.isArray(raw?.done?.[k])&&raw.done[k].includes(i));
 return {done,models:Object.keys(labs).filter(k=>Array.isArray(raw?.models)&&raw.models.includes(k)),last:Object.hasOwn(courses,raw?.last)?raw.last:''};
}
function get(){
 const data=read(key,{});return clean({...data,done:{...data.done,[first]:read(legacy,[])}});
}
function write(data){localStorage.setItem(key,JSON.stringify(data))}
window.MIStudy={get,merge(raw){
 const a=get(),b=clean(raw);
 for(const k in courses)a.done[k]=[...new Set([...a.done[k],...b.done[k]])];
 a.models=[...new Set([...a.models,...b.models])];a.last=a.last||b.last;
 localStorage.setItem(legacy,JSON.stringify(a.done[first]));write(a);refresh();
}};
const target=(k,i)=>k===first?'mme111.html#'+["history", "atomic", "defects", "phases", "properties", "strengthening", "composites"][i-1]:'course.html?code='+encodeURIComponent(k)+'#mi-topic-'+i;
function next(k,a){return Array.from({length:courses[k]},(_,j)=>j+1).find(i=>!a.done[k].includes(String(i)))}
function panel(anchor,cls,after=false){
 const e=document.createElement('section');e.className='learn76 '+cls;after?anchor.after(e):anchor.before(e);return e
}
let dashboard,local,model,located=false;
const code=(new URLSearchParams(location.search).get('code')||'').trim().toUpperCase().replace(/\s+/g,' ');
function meter(d,n,label){
 return '<div class="row76"><strong>'+label+'</strong><b>'+d+' / '+n+' · '+Math.round(d/n*100)+'%</b></div><progress aria-label="'+label+'" value="'+d+'" max="'+n+'"></progress>'
}
function refresh(){
 const a=get(),keys=Object.keys(courses);
 if(dashboard){
 const open=dashboard.querySelector('details')?.open;
 const k=(a.last&&next(a.last,a)?a.last:keys.find(x=>next(x,a))),i=k&&next(k,a);
 const n=Object.values(courses).reduce((u,v)=>u+v,0),d=Object.values(a.done).reduce((u,v)=>u+v.length,0);
 dashboard.innerHTML=meter(d,n,T('Learning progress · Topics','পড়াশোনার অগ্রগতি · সম্পন্ন বিষয়'))+
 '<div class="row76"><span>'+keys.filter(x=>!next(x,a)).length+' / '+keys.length+' '+T('courses complete','কোর্স শেষ')+' · '+a.models.length+' / '+Object.keys(labs).length+' '+T('models explored','মডেল দেখা হয়েছে')+'</span>'+
 (k?'<a class="action76" href="'+target(k,i)+'">'+T(d?'Continue':'Start',d?'চালিয়ে যান':'শুরু করুন')+' · '+k+' / '+i+' →</a>':'✓')+'</div>'+
 '<details '+(open?'open':'')+'><summary>'+T('Course and model breakdown','কোর্স ও মডেল অনুযায়ী অগ্রগতি')+'</summary><div class="grid76">'+keys.map(x=>'<a href="'+target(x,next(x,a)||1)+'">'+x+' · '+a.done[x].length+'/'+courses[x]+'</a>').join('')+'</div><div class="grid76">'+Object.entries(labs).map(([x,file])=>'<a href="'+file+'#miModel">'+(a.models.includes(x)?'✓ ':'○ ')+(document.documentElement.lang==='bn'?({'CALPHAD-Fundamentals':'ক্যালফ্যাডের মূল ধারণা','Supporting-Tools-Advanced-Computing':'সহায়ক সফটওয়্যার ও উন্নত গণনা','DFT-Comparison':'ডিএফটি পদ্ধতির তুলনা','Engineering-Simulation-Academy':'প্রকৌশল সিমুলেশন','HPC-Computing':'উচ্চক্ষমতার কম্পিউটিং','Interatomic-Potentials':'আন্তঃপরমাণু বিভব','Materials-Machine-Learning':'ম্যাটেরিয়ালসে মেশিন লার্নিং','Materials-Thermodynamics-Devices-Academy':'ম্যাটেরিয়ালস, তাপগতিবিদ্যা ও ডিভাইস','Molecular-Dynamics':'আণবিক গতিবিদ্যা','MD-Analysis':'আণবিক গতিবিদ্যার ফল বিশ্লেষণ','MD-Software-Comparison':'আণবিক গতিবিদ্যার সফটওয়্যার তুলনা','Scientific-Visualization':'বৈজ্ঞানিক তথ্যের দৃশ্যায়ন','Semiconductor-Device-Physics':'অর্ধপরিবাহী যন্ত্রের পদার্থবিজ্ঞান'}[x]||x.replaceAll('-',' ')):x.replaceAll('-',' '))+'</a>').join('')+'</div></details>'+
 '<small>'+T('Saved on this device. Use the full Workspace backup to transfer progress.','আপনার অগ্রগতি এই ডিভাইসে সংরক্ষিত আছে। অন্য ডিভাইসে নিতে কর্মপরিসর থেকে সম্পূর্ণ ব্যাকআপ নিন।')+'</small>';
 if(q('#termGrid')&&document.documentElement.lang==='bn'){
 const digits112=x=>x.replace(/[0-9]/g,n=>'০১২৩৪৫৬৭৮৯'[n])
 dashboard.querySelectorAll('b,span,a').forEach(el=>{el.textContent=el.textContent.replace(/MME [0-9]{3}|[0-9]+/g,x=>x.startsWith('MME')?x:digits112(x))})
 }
 all('#termGrid .course-item').forEach(el=>{
 const k=el.querySelector('.course-code')?.textContent;if(!a.done[k])return;
 let tag=el.querySelector('.badge76');if(!tag){tag=document.createElement('small');tag.className='badge76';el.append(tag)}
 tag.textContent=(next(k,a)?'':'✓ ')+a.done[k].length+'/'+courses[k]+' '+T('topics','বিষয়');if(document.documentElement.lang==='bn')tag.textContent=tag.textContent.replace(/\d/g,n=>'০১২৩৪৫৬৭৮৯'[n]);
 });
 }
 if(local){
 const count=a.done[code].length;
 local.innerHTML=meter(count,courses[code],code+' · '+T('Topics complete','টপিক শেষ'));
 all('#courseTopics > details.course-topic').forEach((el,j)=>{
 const i=String(j+1),done=a.done[code].includes(i);el.id='mi-topic-'+i;
 let btn=el.querySelector('.action76');
 if(!btn){btn=document.createElement('button');btn.type='button';btn.className='action76';el.querySelector('.topic-body').append(btn);
 btn.onclick=()=>{const s=get(),list=s.done[code];list.includes(i)?list.splice(list.indexOf(i),1):list.push(i);s.last=code;
 try{write(s);refresh()}catch{btn.textContent=T('Storage unavailable','সংরক্ষণ করা যায়নি')}}}
 btn.setAttribute('aria-pressed',done);btn.textContent=done?T('✓ Completed · Undo','✓ শেষ · চিহ্ন সরাও'):T('Mark topic complete','টপিক শেষ করেছি');
 el.classList.toggle('done76',done);
 });
 }
 if(model){
 let btn=model.querySelector('button'),id=q('#miModel').dataset.miLab;
 const done=a.models.includes(id);
 btn.textContent=done?T('✓ Model explored · Undo','✓ মডেল দেখা হয়েছে · চিহ্ন সরাও'):T('Mark model as explored','মডেল দেখা হয়েছে');
 btn.setAttribute('aria-pressed',done);model.querySelector('a').textContent=T('Learning progress →','শেখার অগ্রগতি →');
 btn.onclick=()=>{const s=get();s.models=s.models.includes(id)?s.models.filter(x=>x!==id):[...s.models,id];try{write(s);refresh()}catch{btn.textContent=T('Storage unavailable','সংরক্ষণ করা যায়নি')}};
 }
}
function locate(){
 const el=/^#mi-topic-\d+$/.test(location.hash)&&q(location.hash);if(!el||located)return;
 located=true;q('#courseLearningContent').hidden=false;q('#exploreCourseButton').hidden=true;el.open=true;
 requestAnimationFrame(()=>el.scrollIntoView({block:'start',behavior:'instant'}));
}
document.addEventListener('DOMContentLoaded',()=>{
 const anchor=q('.roadmap-controls,.ws-stats'),list=q('#courseTopics');
 if(anchor&&!q('.workspace-body')){dashboard=panel(anchor,'summary76',anchor.matches('.ws-stats'));dashboard.id='study-progress'}
 if(q('#termGrid'))new MutationObserver(refresh).observe(q('#termGrid'),{childList:true});
 if(list&&Object.hasOwn(courses,code)){local=panel(list,'');new MutationObserver(()=>{refresh();locate()}).observe(list,{childList:true});setTimeout(locate,50)}
 if(q('#miModel')){model=panel(q('#miModel'),'row76 model76',true);model.innerHTML='<button type="button" class="action76"></button><a href="roadmap.html#study-progress"></a>'}
 if(q('.mi111-lesson'))document.addEventListener('click',e=>{if(e.target.closest('.mi111-done,.mi111-done-text'))try{write({...get(),last:first})}catch{}});
 new MutationObserver(refresh).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
 addEventListener('pageshow',refresh);addEventListener('storage',refresh);refresh()
});
})();

;(()=>{
 if(!/(?:roadmap|course|mme111)\.html$/i.test(location.pathname))return
 const style=document.createElement('style')
 style.textContent=`
 html body main .plot77 text{font-size:15px!important}
 html body main .bench77 :is(.top77,.cap77,.foot77,.legend77,.cap114,.bar114 button){font-size:max(10pt,.9rem)}
 html body main .phase-diagram-plot-card .key99:before{font-size:10pt}

 html body main .key99{font-size:10pt!important}
 html body main .key99 span:first-child:before{background:#dcbc8e}
 html body main .key99 span:nth-child(2):before{background:#407983}
 html body main .key99 span:nth-child(3):before{background:#502637}
 #coursePhaseDiagram .phase-diagram-plot-card{overflow-x:auto}
 #coursePhaseDiagram #courseEutecticDiagram{width:100%;min-width:580px;max-width:none}
 #courseEutecticDiagram text{font-size:18px!important}
 #coursePhaseDiagram #micro99{position:sticky;left:0;cursor:zoom-in}
 #coursePhaseDiagram #micro99.zoom127{width:960px;max-width:none;position:relative;cursor:zoom-out}
 #coursePhaseDiagram .key99{position:sticky;left:0}
 `
 document.head.append(style)
 function init(){
  let scheduled=false
  const main=document.querySelector('main')
  if(!main)return
  const scan=()=>{
   scheduled=false
   const small=[]
   for(const el of main.querySelectorAll('*')){
    if(el.closest('svg')||!Array.from(el.childNodes).some(n=>n.nodeType===3&&n.data.trim()))continue
    const size=parseFloat(getComputedStyle(el).fontSize)
    if(size>0&&size<13.33)small.push(el)
   }
   for(const el of small)el.style.setProperty('font-size','10pt','important')
  }
  const queue=()=>{if(!scheduled){scheduled=true;requestAnimationFrame(scan)}}
  new MutationObserver(ms=>{if(ms.some(m=>m.target.nodeType===1&&!m.target.closest('svg,.cap114,output')&&[...m.addedNodes].some(n=>n.nodeType===1)))queue()}).observe(main,{childList:true,subtree:true})
  window.addEventListener('resize',queue)
  window.addEventListener('mi360:language-change',queue)
  queue()
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init()
})()
