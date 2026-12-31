(()=>{
'use strict'
const {tools:D,cats:C,minor:M,files,trace}=H113, $=s=>document.querySelector(s),root=$('#h113'),view=$('#view113'),lead=$('#lead113'),id=root.dataset.id,a=D[id],ids=C.flat()

const pair125=(en,bd)=>'<span class="pair125"><span lang="en">'+en+'</span><span lang="bn">'+bd+'</span></span>'
const dual125=s=>pair125(...s.split('|'))
const wording125={"CLI":"কমান্ড লিখে ব্যবহার","GUI":"মেনু থেকে ব্যবহার","CLI / GUI":"কমান্ড বা মেনু থেকে ব্যবহার","Open source":"উন্মুক্ত সোর্স কোড","Licence required":"লাইসেন্স প্রয়োজন","Academic / commercial":"শিক্ষা ও বাণিজ্যিক ব্যবহার","Commercial / Educational":"বাণিজ্যিক ও শিক্ষামূলক ব্যবহার","PV research · request":"সৌরকোষ গবেষণার জন্য আবেদন করতে হয়","Check distribution":"বিতরণের শর্ত দেখুন","Check terms":"ব্যবহারের শর্ত দেখুন","VESTA terms":"VESTA ব্যবহারের শর্ত","Standard · MPI Forum":"MPI Forum-এর মানদণ্ড","Standard · OpenMP ARB":"OpenMP ARB-এর মানদণ্ড","NVIDIA EULA":"এনভিডিয়ার ব্যবহার চুক্তি","Si · ionic relaxation":"সিলিকনে পরমাণুর সাম্যাবস্থান","Si · static energy":"সিলিকনের নির্দিষ্ট গঠনে শক্তি","Si · ground state":"সিলিকনের সর্বনিম্ন শক্তির অবস্থা","Si · single point":"সিলিকনের নির্দিষ্ট বিন্যাসে একবার গণনা","Si · local orbitals":"সিলিকনের স্থানীয় অরবিটাল","864 atoms · thermal motion":"৮৬৪টি পরমাণুর তাপীয় গতি","SPC/E water · 300 K":"৩০০ কেলভিনে পানির SPC/E মডেল","Al-Cu · binary diagram":"অ্যালুমিনিয়াম ও তামার দ্বি-উপাদান দশাচিত্র","Al-Cu · composition sweep":"অ্যালুমিনিয়াম ও তামার অনুপাতের পরিবর্তন","Ideal binary · mixing energy":"দুই উপাদানের আদর্শ মিশ্রণে শক্তির পরিবর্তন","Steel bar · tension":"ইস্পাতের দণ্ডে টান","Elastic extension":"স্থিতিস্থাপক প্রসারণ","Heated bar · expansion":"তাপে দণ্ডের প্রসারণ","Al · vacancy model":"অ্যালুমিনিয়াম স্ফটিকে শূন্যস্থান","Al · energy scan":"অ্যালুমিনিয়ামের জালক ধ্রুবক ও শক্তি","Al · missing site":"অ্যালুমিনিয়াম স্ফটিকে একটি পরমাণু অপসারণ","LJ · local order":"লেনার্ড-জোনস মডেলে স্থানীয় বিন্যাস","Al · nearest neighbours":"অ্যালুমিনিয়াম স্ফটিকে নিকটতম প্রতিবেশী","Solar cell · temperature sweep":"তাপমাত্রা বদলালে সৌরকোষের কর্মক্ষমতা","Elastic slope · synthetic data":"নমুনা তথ্য থেকে স্থিতিস্থাপক অঞ্চলের ঢাল","UPF + pw.x → forces (Ry/bohr)":"UPF + pw.x → বল (Ry/bohr)","Linux, macOS or Windows via WSL · pw.x · BLAS/LAPACK + FFT":"Linux, macOS অথবা Windows-এ WSL · pw.x · BLAS/LAPACK + FFT","Licensed Linux build · vasp_std · PAW datasets":"লাইসেন্সসহ লিনাক্স সংস্করণ · vasp_std · PAW তথ্যসেট","Linux or macOS · abinit · BLAS, FFT and NetCDF":"Linux অথবা macOS · abinit · BLAS, FFT and NetCDF","FDF + PSML → energy, forces":"FDF + PSML → শক্তি, বল","Linux · siesta · supported PBE pseudopotential":"Linux · siesta · সামঞ্জস্যপূর্ণ PBE ছদ্মবিভব","Licensed build · Linux CLI or Materials Studio module · OTFG":"লাইসেন্সযুক্ত সংস্করণ · Linux CLI অথবা Materials Studio মডিউল · OTFG","Linux, macOS or Windows · lmp · MPI optional":"Linux, macOS অথবা Windows · lmp · প্রয়োজনে MPI","Linux / macOS / WSL · Bash · gmx with oplsaa.ff and spc216.gro":"Linux / macOS / WSL · Bash · gmx সহ oplsaa.ff ও spc216.gro","Ansys Workbench · Mechanical licence":"Ansys Workbench · Mechanical-এর লাইসেন্স","Abaqus/CAE + Standard · licence":"Abaqus/CAE + Standard · লাইসেন্স","Desktop · licensed heat transfer and structural interfaces":"Desktop · তাপ সঞ্চালন ও কাঠামো বিশ্লেষণের লাইসেন্স","Database + system → phase boundaries":"তথ্যভান্ডার ও উপাদান → দশার সীমানা","Desktop · licensed or educational package + compatible database":"Desktop · লাইসেন্সযুক্ত বা শিক্ষামূলক সংস্করণ ও উপযুক্ত তথ্যভান্ডার","PanPhaseDiagram → T-X diagram":"PanPhaseDiagram → তাপমাত্রা ও সংযুতির দশাচিত্র","Windows · PanPhaseDiagram + licensed Al database":"Windows · PanPhaseDiagram + অ্যালুমিনিয়ামের লাইসেন্সযুক্ত তথ্যভান্ডার","TDB + conditions → xarray Dataset":"TDB + গণনার শর্ত → xarray Dataset","Device definition → illuminated J-V":"সৌরকোষের গঠন → আলোতে প্রবাহঘনত্ব ও বিভবের সম্পর্ক","Windows · research access by request":"Windows · গবেষণার জন্য আবেদন করতে হয়","Windows client · BIOVIA licence":"Windows client · BIOVIA-র লাইসেন্স","Atoms + EMT → energy (eV/atom)":"Atoms + EMT → শক্তি (eV/পরমাণু)","LAMMPS trajectory → particle properties":"LAMMPS থেকে কণার গতিপথ → কণার ধর্ম","Windows, Linux or macOS · OVITO Basic or Pro":"Windows, Linux অথবা macOS · OVITO Basic or Pro","Desktop · use the build for your OS":"Desktop · আপনার অপারেটিং সিস্টেমের উপযোগী সংস্করণ নিন"},check125=["শক্তির ঊর্ধ্বসীমা · সর্বোচ্চ বল","একক কোষের আয়তন · পরমাণুপ্রতি শক্তি","k-বিন্দুর ঘনত্ব · পরমাণুপ্রতি শক্তি","শক্তির ঊর্ধ্বসীমা · পরমাণুপ্রতি শক্তি","জালের সূক্ষ্মতা · বল","বিকৃতির হার · ১% বিকৃতিতে পীড়ন","পরিমাপের মধ্যবর্তী সময় · গড় তাপমাত্রা","তাপমাত্রার ধাপ · দশার সীমানা","সংযুতির ধাপ · দশার ভগ্নাংশ","সংযুতি · মোলপ্রতি গিবস শক্তি","উপাদানের মাপ · প্রতিক্রিয়া বল","জালের ঘনত্ব · দৈর্ঘ্য বৃদ্ধি","তাপমাত্রা বৃদ্ধি · সরণ","বর্ধিত কোষের আকার · শূন্যস্থানের অনুপাত","জালকের ব্যবধান · পরমাণুপ্রতি শক্তি","অবস্থানের ক্রমিক নম্বর · অবশিষ্ট অবস্থানের সংখ্যা","PTM-এর সীমা · FCC বিন্যাসের অনুপাত","বন্ধনের সর্বোচ্চ দূরত্ব · নিকটতম প্রতিবেশীর সংখ্যা","ত্রুটির ঘনত্ব · খোলা বর্তনীর বিভব","ঢাল নির্ণয়ের পরিসর · স্থিতিস্থাপক অঞ্চলের ঢাল"]
const label125=s=>bn?(wording125[s]||s):s,method125=x=>bn?x.bnMethod:x.method
let bn,chosen=-1,pane=0,section=0,stop=()=>{},filter='',group='',pair=['quantum-espresso','vasp'],answers=[0,0,5,3],flow=0
const t=(s,b)=>bn?b:s,l=s=>s.split('|')[bn?1:0]||s.split('|')[0],e=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;'),num=i=>String(i).padStart(2,'0'),p=s=>'<p>'+s+'</p>',h=s=>'<h2>'+s+'</h2>',mark=s=>'<small>'+s+'</small>',wrap=(s,cl='grid')=>'<div class="'+cl+'">'+s+'</div>',link=(url,text,cl='')=>'<a class="'+cl+'" href="'+e(url)+'" '+(url.startsWith('http')?'target="_blank" rel="noopener noreferrer"':'')+'>'+text+' ↗</a>',btn=(s,key,i,on=false)=>'<button type="button" data-'+key+'="'+i+'" aria-pressed="'+on+'">'+s+'</button>',tool=k=>link(D[k].url,D[k].name),logo=k=>'<span class="seal '+('python pandas atomsk abaqus pytorch'.split(' ').includes(k)?'dark':'')+'"><img alt="" src="assets/brands/'+k+'.png"></span>',select=(key,name,arr,val)=>'<label>'+name+'<select id="'+key+'">'+arr.map(([v,s])=>'<option value="'+v+'" '+(String(val)===String(v)?'selected':'')+'>'+s+'</option>').join('')+'</select></label>',opts=arr=>arr.map((v,i)=>[i,l(v)]),desc=x=>x.description[bn?'bn':'en'],intro=(i,s)=>mark('MI 360　/　'+i)+h(s)
const cat=['Quantum & electronic structure|কোয়ান্টাম তত্ত্ব ও ইলেকট্রন বিন্যাস','Atomistic simulation|পরমাণু ও অণুর সিমুলেশন','Computational thermodynamics|কম্পিউটেশনাল তাপগতিবিদ্যা','Mechanical & multiphysics simulation|যান্ত্রিক ও মাল্টিফিজিক্স সিমুলেশন','Materials modeling & workflow|ম্যাটেরিয়ালস মডেল তৈরি','Structure visualization & analysis|গঠন দেখা ও বিশ্লেষণ','Solar cell & semiconductor|সৌরকোষ ও অর্ধপরিবাহী','Scientific computing & programming|বৈজ্ঞানিক গণনা ও প্রোগ্রামিং']
const focus=['Predict how electrons occupy energy levels.|ইলেকট্রন কোন শক্তিস্তরে থাকে তা জানুন।','Follow motion and changes in local order.|সময়ের সঙ্গে গতি ও স্থানীয় বিন্যাস দেখুন।','Find stable phases at a chosen composition.|নির্দিষ্ট সংযুতিতে স্থিতিশীল দশা খুঁজুন।','Map loads, heat and deformation.|বল ও তাপে কীভাবে আকৃতি বদলায় দেখুন।','Build a cell, add a defect or automate a study.|কোষ তৈরি করুন, ত্রুটি যোগ করুন ও কাজ স্বয়ংক্রিয় করুন।','Inspect crystal neighbours or a sequence of frames.|প্রতিবেশী পরমাণু বা ধারাবাহিক ফ্রেম দেখুন।','Connect layer properties to device performance.|স্তরের ধর্ম কীভাবে সৌরকোষের কর্মক্ষমতা বদলায় দেখুন।','Turn tables into plots and test predictions.|সারণি থেকে গ্রাফ আঁকুন ও পূর্বাভাস যাচাই করুন।']
const goals=['Electronic properties|ইলেকট্রনিক ধর্ম','Atomic motion & molecular dynamics|পরমাণুর গতি ও আণবিক গতিবিদ্যা','Phase & thermodynamics|দশা ও তাপগতিবিদ্যা','Mechanical behaviour|যান্ত্রিক আচরণ',cat[6],'Materials data, programming & AI|ম্যাটেরিয়ালসের ডেটা, প্রোগ্রামিং ও এআই']
const tasks=['Band structure · DOS · Charge density · Electronic structure · Formation energy','Diffusion · Defect evolution · Interactions · Thermal behaviour · MD','Phase diagram · Equilibrium · Alloy design · Solidification · Thermodynamic properties','Stress-strain · Deformation · Fracture · Elasticity · Thermal coupling','J-V · Semiconductor properties · Performance · Defects · Carrier transport','Data analysis · Property prediction · Machine learning · Computing · Visualization']
const moreCat=[cat[0],cat[1],'Mechanical & FEM|বলবিদ্যা ও FEM','CFD & multiphysics|CFD ও মাল্টিফিজিক্স','Materials property prediction|ম্যাটেরিয়ালসের ধর্মের পূর্বাভাস',cat[6],cat[4],'Visualization & meshing|চিত্রায়ণ ও গণনার জাল তৈরি','Data science & ML|ডেটা সায়েন্স ও ML','Scientific computing & HPC|বৈজ্ঞানিক গণনা ও উচ্চক্ষমতার কম্পিউটিং']
const labels=['Which software should I learn?|কোন সফটওয়্যার শিখব?','Compare tools|তুলনা করুন']
const paths=['M2 12Q7 -3 12 12T22 12M2 18H22M2 6H22','M3 18Q3 5 15 5L11 2M15 5L11 9M21 6Q21 19 9 19L13 22M9 19L13 15','M3 3V21H22M3 6Q9 7 12 17Q16 5 22 4M7 10H18','M2 12H8M5 9L2 12L5 15M22 12H16M19 9L22 12L19 15M9 4H15V20H9Z','M3 9H21V21H3ZM3 15H21M9 9V21M15 9V21M12 2V6M6 3L8 6M18 3L16 6','M4 5L10 12L4 19M12 19H21','M2 7L12 2L22 7V18L12 23L2 18ZM2 7L12 12L22 7M12 12V23','M2 12Q12 -3 22 12Q12 27 2 12ZM9 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0']
const icon=i=>'<svg class="glyph" viewBox="0 0 24 24" aria-hidden="true"><path d="'+paths[i]+'"/></svg>'
const resources=x=>wrap(x.links.map((u,i)=>u&&x.links.indexOf(u)===i?link(u,l(['Website|ওয়েবসাইট','Documentation|নির্দেশিকা','Get started|ইনস্টলেশন','Learning resources|শেখার উপায়','Repository|সোর্স কোড','Research paper|গবেষণাপত্র'][i])):'').join(''),'row')
const observe116=[
'Check the largest residual force before comparing relaxed bonds.|শিথিল গঠনে বন্ধন তুলনার আগে সর্বোচ্চ অবশিষ্ট বল দেখুন।',
'Compare energies only for identical atom counts and consistent potentials.|একই সংখ্যক পরমাণু ও একই পটেনশিয়ালে শক্তি তুলনা করুন।',
'Convert Hartree and eV to one unit before comparing SCF totals.|SCF শক্তি তুলনার আগে Hartree ও eV একই এককে আনুন।',
'Change the plane-wave cutoff while holding k-point spacing fixed.|k-point ব্যবধান স্থির রেখে plane-wave cutoff বদলান।',
'A denser integration mesh does not automatically improve the orbital basis.|ইন্টিগ্রেশন গ্রিড ঘন করলেই অরবিটাল বেসিস উন্নত হয় না।',
'At 1% extension read step 500. Reverse the sign of Pxx before plotting.|১% প্রসারণের জন্য ৫০০ নম্বর ধাপ দেখুন। গ্রাফ আঁকার আগে Pxx-এর চিহ্ন উল্টান।',
'Inspect temperature over a window, not just the last frame.|শুধু শেষ ফ্রেম দেখে থামবেন না। কয়েকটি ধাপের গড় তাপমাত্রা নিন।',
'Read the phase labels on both sides of the boundary before counting phases.|সীমানার দুই পাশের দশার নাম দেখে তারপর সংখ্যা গুনুন।',
'Record whether composition is reported by mass or by mole.|সংযুতি ভর নাকি মোলের ভিত্তিতে দেওয়া হয়েছে লিখে রাখুন।',
'This single-phase teaching database illustrates mixing only. A phase diagram needs competing phases.|এই এক দশার ডেটাবেস মিশ্রণ বোঝায়। দশাচিত্রের জন্য প্রতিদ্বন্দ্বী দশা দরকার।',
'Sum support reactions. They should balance the applied static force.|সাপোর্টের প্রতিক্রিয়াগুলোর যোগফল প্রয়োগ করা স্থির বলকে সাম্য দেবে।',
'Compare the measured elongation with FL/AE for a uniform elastic bar.|সুষম স্থিতিস্থাপক দণ্ডের দৈর্ঘ্য বৃদ্ধি FL/AE-এর সঙ্গে মেলান।',
'An unconstrained heated bar expands. A fixed bar can develop stress instead.|উত্তপ্ত মুক্ত দণ্ড প্রসারিত হয়। প্রসারণ আটকে দিলে পীড়ন তৈরি হতে পারে।',
'Count sites after expanding symmetry. Removing one asymmetric site can remove several equivalents.|প্রতিসাম্য প্রসারিত করে সাইট গুনুন। একটি সাইট সরালে সমতুল্য একাধিক সাইট সরে যেতে পারে।',
'Compare eV per atom. Repeat with smaller lattice steps near the lowest energy.|পরমাণুপ্রতি শক্তি তুলনা করুন। সর্বনিম্ন শক্তির কাছে ছোট ধাপে জালক ধ্রুবক বদলান।',
'Reopen the exported CIF. Check that the supercell has exactly one site missing.|রপ্তানি করা CIF খুলে দেখুন সুপারসেলে ঠিক একটি সাইট কমেছে কি না।',
'Compare PTM labels at two tolerances before interpreting disorder.|বিশৃঙ্খলা ব্যাখ্যার আগে দুটি tolerance-এ PTM ফল তুলনা করুন।',
'Change the bond cutoff slightly. A drawn connection depends on your display rule.|বন্ধনের দূরত্বসীমা বদলে দেখুন। প্রদর্শনের নিয়মের ওপরও সংযোগরেখা নির্ভর করে।',
'Read Voc at zero current and Jsc at zero voltage. Check the sign convention.|কারেন্ট শূন্য হলে Voc আর ভোল্টেজ শূন্য হলে Jsc পড়ুন। চিহ্নের নিয়ম মিলিয়ে নিন।',
'Convert percent strain to a fraction. Fit only the linear elastic interval.|শতকরা বিকৃতিকে ভগ্নাংশে আনুন। শুধু রৈখিক স্থিতিস্থাপক অংশে রেখা ফিট করুন।']
function keep116(){
 const data=Array.from(root.querySelectorAll('#save116 textarea,#plan113 input,#plan113 textarea'),v=>v.value)
 paint()
 root.querySelectorAll('#save116 textarea,#plan113 input,#plan113 textarea').forEach((v,i)=>{if(data[i])v.value=data[i]})
 if(!a)anchor()
}

const pull=D.lammps.info
pull.splice(1,11,'in.pull + fcc.inc → log.lammps / pull.lammpstrj','LAMMPS · CPU · MPI optional','FCC · simple tensile test','in.pull','lmp -in in.pull',
'Keep both files together. Stretch a periodic FCC box along x while y and z stay fixed. No external potential file is required.',
'দুটি ফাইল একই ফোল্ডারে রাখুন। পর্যাবৃত্ত FCC বাক্সটি x বরাবর টানুন। y ও z স্থির থাকবে। আলাদা পটেনশিয়াল ফাইল লাগবে না।',
'At step 1000 the length rises from 7.74796 to 7.90292. Strain = Lx/L₀ − 1 = 2%. Tensile stress = −Pxx ≈ 1.785 in reduced LJ units.',
'১০০০ ধাপে দৈর্ঘ্য ৭.৭৪৭৯৬ থেকে ৭.৯০২৯২। বিকৃতি = Lx/L₀ − 1 = ২%। টানজনিত পীড়ন = −Pxx ≈ ১.৭৮৫, একক LJ।',
'Ideal cold lattice with constrained sides and a small initial pressure. This gives an axial response, not a free-sided Young’s modulus or fracture strength.',
'আদর্শ শীতল জালকে শুরুতে সামান্য চাপ আছে। পাশ দুটি স্থির বলে এই ফল থেকে মুক্ত পাশের ইয়ং মডুলাস বা ভাঙনের শক্তি নির্ণয় করা যাবে না।')
const pullCode='include fcc.inc\nfix pull all deform 1 x erate 0.004 remap x\nrun 1000'
const pullLinks=names=>wrap(names.map(n=>'<a download href="assets/tension/'+n+'">↓ '+n+'</a>').join(''),'row')
const sampleRun=()=>snippet('Terminal','lmp -in in.pull')+p(t('Or use two ranks with a compatible MPI build. Run one command at a time.','MPI সমর্থিত বিল্ডে বিকল্প হিসেবে দুই প্রসেসে চালান। একবারে একটি কমান্ড দিন।'))+snippet('MPI','mpiexec -np 2 lmp -in in.pull')+p(t('Replace 2 with your allocated rank count. OpenMP threads share memory within a rank. Only use an OPENMP-enabled build with supported styles. Check ranks × threads against the cores assigned by Slurm. CUDA needs compatible GPU support.','২ এর বদলে বরাদ্দকৃত প্রসেস সংখ্যা দিন। OpenMP একই প্রসেসের মেমোরি ভাগ করে। সমর্থিত বিল্ড ও style দরকার। প্রসেস × থ্রেড যেন Slurm-এর বরাদ্দ পেরিয়ে না যায়। CUDA-র জন্য উপযুক্ত GPU প্রয়োজন।'))
function tension(){
 return mark('LAMMPS · 22 Jul 2025 Update 4 · CPU / MPI × 2')+h(t('Pull a crystal by <em>2%</em>','একটি স্ফটিককে <em>২%</em> টানুন'))+p(l(pull[6]+'|'+pull[7]))+pullLinks(['tensile.zip','in.pull','fcc.inc'])+snippet('in.pull',pullCode)+
 '<details><summary>'+t('Inside fcc.inc','fcc.inc ফাইলে কী আছে?')+'</summary>'+p(t('5 × 4 × 4 conventional cells, four atoms each. Mass, ε and σ are 1. The LJ cutoff is 2.5σ. NVE integrates motion while the changing box does work. Every 100 steps, save Lx, Pxx and atom coordinates.','৫ × ৪ × ৪টি কোষে ৪টি করে পরমাণু। ভর, ε ও σ প্রতিটি ১। LJ cutoff ২.৫σ। NVE গতির সমীকরণ সমাধান করে, বাক্স প্রসারণে কাজ হয়। প্রতি ১০০ ধাপে Lx, Pxx ও স্থানাঙ্ক সংরক্ষিত হয়।'))+'</details>'+sampleRun()+p(pull[8+Number(bn)])+p(pull[10+Number(bn)])+pullLinks(['curve.csv','log.lammps','pull.lammpstrj'])
}
const art=i=>'<img class="render116" alt="" width="240" height="180" src="assets/deck116/'+i+'.webp">'
const questions=['Where are the electrons?|ইলেকট্রন কোথায় থাকে?','How do atoms move?|পরমাণু কীভাবে চলে?','Which phase survives?|কোন দশা স্থিতিশীল?','Where does stress build up?|পীড়ন কোথায় বেশি?','How does a crystal repeat?|স্ফটিকের মডেল তৈরি করবেন কীভাবে?','Who are the neighbours?|নিকটতম পরমাণু কোনগুলো?','How does light become current?|আলো থেকে বিদ্যুৎ তৈরি হয় কীভাবে?','What do the numbers tell us?|পরিমাপের তথ্য থেকে কী জানা যায়?']
const cover=i=>'<button class="cover116" data-deck="'+i+'" aria-expanded="false" aria-controls="hand116"><small>'+num(i+1)+' / '+C[i].length+' '+t(C[i].length===1?'tool':'tools','টুল')+'</small>'+art(i)+'<b>'+l(cat[i])+'</b><span>'+l(questions[i])+'</span><i aria-hidden="true">↗</i></button>'
const decks=()=>wrap(C.map((c,i)=>cover(i)).join('')+'<div id="hand116" hidden></div>','shelf116')
function openDeck(i,move){
 const hand=$('#hand116'),cards=Array.from(root.querySelectorAll('[data-deck]'))
 if(!hand)return
 cards.forEach((b,j)=>b.setAttribute('aria-expanded',i===j))
 hand.hidden=!cards[i];if(hand.hidden){hand.innerHTML='';return}
 const n=getComputedStyle(hand.parentNode).gridTemplateColumns.split(' ').length
 cards[Math.min(7,n*(Math.floor(i/n)+1)-1)].after(hand)
 hand.innerHTML=wrap(h(l(cat[i]))+btn(t('Close ×','বন্ধ ×'),'fold',i),'row')+p(l(focus[i]))+wrap(C[i].map((k,j)=>'<article style="--j:'+j+'">'+logo(k)+mark(level(D[k]))+'<h3>'+D[k].name+'</h3>'+p(l(studyQuestions[ids.indexOf(k)]))+mark(method125(D[k]))+link(D[k].url,t('Explore','দেখুন'),'cta')+'</article>').join(''),'handgrid116')
 hand.style.setProperty('--count',C[i].length)
 if(move){hand.querySelector('button').focus({preventScroll:true});hand.scrollIntoView({block:'nearest',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})}
}
const jump=()=>wrap([['major','08 · Method decks|০৮ · পদ্ধতি'],['more','45 · More tools|৪৫ · সহায়ক টুল'],['workflows','06 · Workflows|০৬ · গবেষণাপথ'],['desk','Study desk|সহায়িকা'],['memo116','My note|আমার নোট']].map(([k,s])=>link('#'+k,l(s))).join(''),'row jump116')
function minorList(list){
 const map=['quantum-espresso','gromacs','abaqus','comsol','thermo-calc','scaps-1d','ase','ovito','python','python']
 const related={mpi:'lammps',openmp:'lammps',cuda:'lammps',slurm:'lammps',vmd:'gromacs',gmsh:'comsol',salome:'comsol',paraview:'comsol',atomsk:'lammps',gpaw:'ase'}
 $('#directory').innerHTML='<output aria-live="polite">'+list.length+' / 45</output>'+btn(t('Clear filters','ফিল্টার মুছুন'),'clear',0)+M.map((arr,g)=>{
 let hits=arr.filter(k=>list.includes(k));if(!hits.length)return ''
 return '<div class="index116"><div>'+mark(num(g+1)+' / '+num(hits.length))+'<h3>'+l(moreCat[g])+'</h3></div><div>'+hits.map(k=>{
 const x=D[k],dest=related[k]||map[g]
 return '<details name="directory113" id="minor-'+k+'"><summary>'+logo(k)+'<span><b>'+x.name+'</b><br><span>'+e(method125(x))+'</span></span></summary>'+p(desc(x))+mark(label125(x.type))+p(l(uses113[M.flat().indexOf(k)]))+resources(x)+wrap(link(D[dest].url,t('Related guide · ','সম্পর্কিত পাঠ · ')+D[dest].name),'row')+'</details>'
 }).join('')+'</div></div>'
 }).join('')
}
function noteForm(){
 return '<section id="memo116">'+intro('05',t('My <em>research note</em>','আমার <em>গবেষণার নোট</em>'))+'<form id="save116">'+wrap(['I will measure|আমি যা মাপব','I chose this method because|এই পদ্ধতি বেছে নেওয়ার কারণ','Before I trust the result|ফল গ্রহণের আগে যা যাচাই করব'].map((x,i)=>'<label>'+l(x)+'<textarea name="r'+i+'" required maxlength="1800" rows="3"></textarea></label>').join(''))+'<button type="submit">'+t('Save as a new Workspace project','আমার কর্মপরিসরে নতুন প্রকল্প হিসেবে রাখুন')+'</button> <output aria-live="polite"></output></form></section>'
}
root.addEventListener('submit',async ev=>{
 if(ev.target.id!=='save116')return
 ev.preventDefault();const form=ev.target,button=form.querySelector('button'),out=form.querySelector('output'),[question,why,test]=Array.from(new FormData(form).values()).map(s=>s.trim())
 if(!question||!why||!test)return
 button.disabled=true
 try{let now=new Date().toISOString(),proj=await MI360WorkspaceStore.createProject({title:question.slice(0,100),researchQuestion:question,objective:why,notes:[{id:'hub-'+Date.now(),title:question,body:why+'\n\n'+test,createdAt:now,updatedAt:now,tags:['computational']}]})
 out.innerHTML=link('workspace.html?project='+encodeURIComponent(proj.id),t('Saved · Open project','সংরক্ষিত · প্রজেক্ট খুলুন'));form.reset()
 }catch{out.textContent=t('Storage unavailable. Copy your note before leaving.','সংরক্ষণ করা যায়নি। নোটটি কপি করে রাখুন।')}finally{button.disabled=false}
})
function goDeck(i){
 const url=i>=0?'#deck/'+i:'#major'
 if(location.hash!==url)history.pushState(null,'',url);openDeck(i,true)
}
root.addEventListener('keydown',ev=>{if(ev.key==='Escape'&&$('#hand116:not([hidden])'))fold()})
function fold(){const b=$('[data-deck][aria-expanded=true]');goDeck(-1);b?.focus()}
function savedPath(){try{let [k,s]=JSON.parse(localStorage.getItem('mi116progress'));if(ids.includes(k)&&Number.isInteger(s)&&s>0&&s<=14&&(!id||id===k))return link(D[k].url+'#module-'+s,t('Resume · ','চালিয়ে যান · ')+D[k].name+' / '+num(s),'cta')}catch{}return ''}
const checks116=[
'Cutoff · maximum force','Cell volume · energy per atom','K mesh · energy per atom','Basis cutoff · energy per atom','Mesh cutoff · forces','Strain rate · stress at 1%','Sampling interval · mean temperature','Temperature step · phase boundary','Composition step · phase fraction','Composition · molar Gibbs energy','Element size · reaction force','Mesh density · extension','Temperature increment · displacement','Supercell size · vacancy fraction','Lattice spacing · energy per atom','Site index · remaining sites','PTM threshold · FCC fraction','Bond cutoff · coordination','Defect density · Voc','Fit interval · elastic slope']
function check116(){
 let [variable,output]= (bn?check125:checks116)[ids.indexOf(id)].split(' · ')
 return h(t('One change, one observation','একটি পরিবর্তন, একটি পর্যবেক্ষণ'))+mark(variable+' → '+output)+p(t('Keep the reference settings. Change only ','মূল সেটিং রেখে শুধু এই রাশিটি বদলান: ')+variable+'. '+t('Enter two readings, in the same unit, for ','একই এককে দুইবারের মান দিন: ')+output)+wrap(['A','B'].map(q=>'<label>'+q+'<input type="number" step="any" data-trial></label>').join(''),'grid duo')+'<output id="delta116" aria-live="polite"></output>'+p(a.info[10+Number(bn)])+p(t('A difference alone cannot establish convergence. Repeat with a finer setting or independent samples.','দুটি মানের পার্থক্যই যথেষ্ট নয়। আরও সূক্ষ্ম সেটিং বা স্বাধীন নমুনা দিয়ে মিলিয়ে নিন।'))+link('computational.html#memo116',t('Record the result ↗','ফল লিখে রাখুন ↗'))
}
const transfers=[
['CIF → cell','Å · symmetry','Pseudopotential / basis','SCF → dense grid or k-path','Energy reference (eV)','DOS ≠ bands'],
['FCC · 320 sites','ID / type / mass','Serial → MPI if useful','Lx, Pxx · reduced units','Particle IDs · periodic box','ε = Lx/L₀ − 1','σxx = −Pxx'],
['Coordinate order','Force field + topology','Forces · density','ps · nm','Periodic images','Time origin','Independent replicas'],
['Mole or mass fraction','Database assessment range','K · mole fraction','Column units','Fractions sum to 1'],
['E · ν · units','Supports · load direction','Element order','Reaction balance','Path away from singularities','Refine and repeat'],
['Thickness · doping','Contacts · temperature','Voltage sign convention','A/cm² or mA/cm²','Pmax / incident power']]
function flow116(){
 let steps=pipelines[flow].slice(1)
 return '<div class="route116">'+steps.map((s,i)=>'<details name="route116" '+(!i?'open':'')+'><summary>'+mark(num(i+1))+' '+(D[s.split(' ')[0]]?s.split(' ').map(k=>D[k].name).join(' / '):s)+'</summary>'+p(t('Check · ','মিলিয়ে দেখুন · ')+transfers[flow][i])+wrap(s.split(' ').filter(k=>Object.hasOwn(D,k)).map(tool).join('')+(s==='python'?link('https://www.originlab.com/doc/Origin-Help','OriginPro'):'')+(s==='lammps'?link('learn-lammps.html#module-8','MPI / OpenMP'):'')+(s.includes('log.lammps')?link('#files','File decoder'):''),'row')+'</details>').join('')+'</div>'
}
let field=0
const investigations=[
['Electronic structure · DFT|ইলেকট্রন বিন্যাস · DFT','Why does silicon have a band gap?|সিলিকনে ব্যান্ড গ্যাপ থাকে কেন?','Start with the positions of silicon atoms in a crystal. DFT codes estimate the electron density and energy levels. Plot the bands to locate the gap, then check how the chosen functional affects its size.|সিলিকন স্ফটিকে পরমাণুগুলোর অবস্থান থেকে শুরু করুন। DFT দিয়ে ইলেকট্রনের ঘনত্ব ও শক্তিস্তর হিসাব করা যায়। ব্যান্ডের গ্রাফে ফাঁকটি খুঁজে দেখুন। ফাংশনাল বদলালে এই ব্যবধানের হিসাবও বদলাতে পারে।',0,0],
['Molecular dynamics|আণবিক গতিবিদ্যা','What happens inside a crystal as you stretch it?|টান দিলে স্ফটিকের ভেতরে কী ঘটে?','LAMMPS follows atoms as a load changes their spacing. Compare frames with the stress curve to see when the lattice rearranges. For molecules in a liquid, explore GROMACS with a suitable force field.|টান দিলে পরমাণুগুলোর দূরত্ব কীভাবে বদলায়, তা LAMMPS দিয়ে অনুসরণ করুন। পীড়নের গ্রাফের সঙ্গে একেকটি ফ্রেম মিলিয়ে দেখুন কখন বিন্যাস বদলাচ্ছে। তরলে অণুর গতি দেখতে উপযুক্ত ফোর্স ফিল্ডসহ GROMACS ব্যবহার করতে পারেন।',1,1],
['Phase equilibria · CALPHAD|দশার সাম্যাবস্থা · CALPHAD','When does an alloy begin to freeze?|কোন তাপমাত্রায় গলিত সংকর ধাতু জমতে শুরু করে?','Choose an alloy and a database that covers its elements. Calculate a phase diagram, then follow one composition down from the liquid region. The first boundary marks where a solid can coexist with the melt at equilibrium.|সংকর ধাতুর উপাদান অনুযায়ী ডেটাবেস বেছে নিয়ে দশাচিত্র তৈরি করুন। নির্দিষ্ট সংযুতিতে তরল অঞ্চল থেকে নিচে নামুন। প্রথম সীমানায় সাম্যাবস্থায় তরলের সঙ্গে কঠিন দশাও থাকতে পারে।',2,4],
['Mechanics · FEM|বলবিদ্যা · FEM','Where does a bolt hole concentrate stress?|বোল্টের ছিদ্রের পাশে কোথায় পীড়ন বেশি?','Model a plate under tension and divide it into small elements. Map stress around the hole. Use a finer mesh near the edge to check whether the peak value has settled.|ছিদ্রযুক্ত পাতের মডেলকে ছোট ছোট অংশে ভাগ করে দুই প্রান্তে টান দিন। ছিদ্রের চারপাশে পীড়নের বণ্টন দেখুন। ধার ঘেঁষে মেশ আরও সূক্ষ্ম করলেও সর্বোচ্চ মান প্রায় একই থাকে কি না যাচাই করুন।',3,2],
['Flow & multiphysics|প্রবাহ ও মাল্টিফিজিক্স','Can a cooling channel prevent a hot spot?|শীতল তরলের প্রবাহে কি অতিরিক্ত উত্তাপ কমবে?','Start with the channel geometry and coolant flow. A flow solver can track the moving fluid. Couple heat transfer in the fluid and solid to see where the wall stays hot.|নালির আকার ও শীতল তরলের প্রবাহ নির্ধারণ করুন। ফ্লুইড সলভার দিয়ে তরলের গতি হিসাব করুন। তরল আর কঠিন দেয়ালের তাপ সঞ্চালন একসঙ্গে বিবেচনা করলে কোথায় তাপ জমছে তা বোঝা যায়।',null,3],
['Structure building|গঠন তৈরি','What changes when one atom goes missing?|একটি পরমাণু সরিয়ে নিলে কী বদলায়?','Repeat a unit cell to build a larger crystal. Remove one atom and compare the two structures. Pass both to a compatible solver to study how neighbouring atoms relax.|একক কোষের পুনরাবৃত্তি করে বড় স্ফটিক তৈরি করুন। একটি পরমাণু সরিয়ে দুটি গঠন মিলিয়ে দেখুন। পাশের পরমাণুগুলোর নতুন অবস্থান জানতে উপযুক্ত সলভারে দুটো মডেলই শিথিল করুন।',4,6],
['Visualization & meshing|চিত্রায়ণ ও গণনার জাল তৈরি','Can you spot a defect among thousands of atoms?|হাজারো পরমাণুর ভিড়ে ত্রুটি চিনবেন কীভাবে?','Open a crystal file in VESTA to inspect its repeating structure. In OVITO, colour a trajectory by local atomic order. Compare nearby frames to distinguish persistent defects from thermal motion.|VESTA-তে স্ফটিকের ফাইল খুলে বিন্যাসের পুনরাবৃত্তি দেখুন। OVITO-তে স্থানীয় বিন্যাস অনুযায়ী পরমাণুতে রং দিন। পরপর কয়েকটি ফ্রেম মিলিয়ে দেখলে তাপের কারণে ক্ষণিকের নড়াচড়া আর স্থায়ী ত্রুটির পার্থক্য বোঝা সহজ হয়।',5,7],
['Solar cells & devices|সৌরকোষ ও অর্ধপরিবাহী যন্ত্র','Where does a solar cell lose voltage?|সৌরকোষের ভোল্টেজ কমে কেন?','Build the layers of a solar cell in SCAPS-1D. Vary the density of defects at one interface while keeping the light fixed. Compare the voltage where the current density falls to zero.|SCAPS-1D-তে সৌরকোষের স্তরগুলো সাজান। আলো অপরিবর্তিত রেখে দুটি স্তরের সংযোগস্থলে ত্রুটির ঘনত্ব বদলান। কারেন্ট ঘনত্ব শূন্য হলে কত ভোল্টেজ পাওয়া যায় তা তুলনা করুন।',6,5],
['Data science & AI|তথ্য বিশ্লেষণ ও কৃত্রিম বুদ্ধিমত্তা','Can composition predict strength?|উপাদানের অনুপাত থেকে কি শক্তি অনুমান করা যায়?','Collect compositions, processing conditions and measured strengths. Use Python to fit a model on part of the data. Test it on unseen alloys to find out when the prediction breaks down.|সংযুতি, প্রক্রিয়াকরণের তথ্য ও পরীক্ষায় মাপা শক্তি সংগ্রহ করুন। একাংশ দিয়ে Python-এ মডেল প্রশিক্ষণ দিন। বাকি সংকর ধাতুর ফল মিলিয়ে দেখুন কোথায় পূর্বাভাস ভুল হচ্ছে।',7,8],
['Scientific computing & HPC|বৈজ্ঞানিক গণনা ও উচ্চক্ষমতার কম্পিউটিং','Will more cores finish the same run faster?|কোর বাড়ালেই কি কাজ দ্রুত শেষ হবে?','Time the same calculation on one core and several cores. MPI connects processes while OpenMP shares work across threads. Compare elapsed times before requesting more resources through Slurm.|একই গণনা একবার একটি কোরে আরেকবার একাধিক কোরে চালান। MPI প্রসেসগুলোর মধ্যে তথ্য আদানপ্রদান করে, OpenMP থ্রেডে কাজ ভাগ করে। Slurm দিয়ে আরও রিসোর্স চাওয়ার আগে সময়ের পার্থক্য দেখুন।',null,9]
]
function finder(){
 return '<section id="find116">'+intro('02',t('What do you want to <em>calculate first?</em>','প্রথমে কী <em>গণনা করতে চান?</em>'))+wrap(wrap(investigations.map(([name],i)=>btn(mark(num(i+1))+'<span>'+l(name)+'</span>','field',i,i===field)).join(''),'topics116')+select('topic116',t('Choose a topic','বিষয় বেছে নিন'),investigations.map(([s],i)=>[i,num(i+1)+'  '+l(s)]),field)+'<div id="question116" aria-live="polite">'+question116()+'</div>','finder116')+'</section>'
}
function question116(){
 const [name,title,copy,g,m]=investigations[field]
 const links=(arr,label,minor)=>mark(label)+wrap(arr.map(k=>link(minor?'#minor-'+k:D[k].url,D[k].name)).join(''),'row')
 return '<article>'+mark(num(field+1)+'　/　'+l(name))+'<h3>'+l(title)+'</h3>'+p(l(copy))+(g===null?'':links(C[g],t('Learning guides','বিস্তারিত পাঠ')))+links(M[m],t('Supporting tools','সহায়ক টুল'),true)+'</article>'
}
function setField(i){
 field=i;$('#topic116').value=i
 root.querySelectorAll('[data-field]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.field===i))
 $('#question116').innerHTML=question116()
}

function home(){
 // The FCC canvas stays mounted while the localized copy updates.
 if(!lead.firstElementChild.hasAttribute('data-localized-lead'))lead.firstElementChild.innerHTML=mark('MI 360　 /　 '+t('COMPUTATIONAL MATERIALS SCIENCE','কম্পিউটেশনাল ম্যাটেরিয়ালস সায়েন্স'))+'<h1>'+t('COMPUTATIONAL <em>HUB</em>','কম্পিউটেশনাল <em>হাব</em>')+'</h1><strong>'+t('Simulate. Calculate. Understand. Discover.','সিমুলেশন করুন। হিসাব করুন। বুঝুন। আবিষ্কার করুন।')+'</strong>'+p(t('Explore computational tools that help predict, model and understand the behaviour of materials.','ম্যাটেরিয়ালসের আচরণ বোঝা, মডেল তৈরি ও পূর্বাভাস দেওয়ার জন্য প্রয়োজনীয় সফটওয়্যারগুলো চিনে নিন।'))+wrap([['major','20 · Major tools|২০টি প্রধান টুল'],['more','45 · More tools|আরও ৪৫টি টুল'],['desk','Study desk|শেখার সহায়িকা']].map(([k,s])=>'<a href="#'+k+'">'+l(s)+' ↓</a>').join(''),'row')

 view.innerHTML=jump()+savedPath()+'<section id="major">'+intro('01',t('Explore the <em>method decks</em>','পদ্ধতি অনুযায়ী <em>সফটওয়্যার বেছে নিন</em>'))+decks()+'</section>'+finder()+'<section id="more">'+intro('03',t('Supporting tools · <em>45</em>','আরও সফটওয়্যার ও প্রযুক্তি'))+wrap('<label>'+t('Search','খুঁজুন')+'<input id="query" type="search" placeholder="OpenFOAM, CUDA…" value="'+e(filter)+'"></label>'+select('category',t('Category','বিভাগ'),[['',t('All categories','সব বিভাগ')],...opts(moreCat)],group),'grid duo')+'<div id="directory"></div></section><section id="desk">'+intro('04',t('Study desk','শেখার সহায়িকা'))+wrap(labels.map((x,i)=>btn(l(x),'pane',i,pane===i)).join(''),'row tabs')+'<article id="panel"></article></section>'+noteForm()
 directory();desk();if(chosen>=0)recommend(false)
}
function directory(){
 let list=(group===''?M.flat():M[+group]).filter(k=>[k,D[k].name,D[k].full,D[k].method,...Object.values(D[k].description)].join(' ').toLowerCase().includes(filter.toLowerCase().trim()))
 minorList(list)



}
function recommend(quiz){
 let [m,i,s,w]=answers;if(!quiz){i=chosen;m=6;s=5;w=2}
 let mol=[2,5].includes(m)||s===1&&![0,1].includes(m)
 const sets=[['quantum-espresso','vasp','castep','abinit','siesta'],mol?['gromacs','lammps','ovito']:['lammps','ovito',...(quiz?['ase']:['gromacs'])],['thermo-calc','pandat','pycalphad'],['ansys-mechanical','abaqus','comsol'],['scaps-1d','python'],['python','pymatgen','ase']]
 let result=[...sets[i]]
 if(quiz&&i===0&&m===2)result=['siesta','quantum-espresso','vasp']
 if(quiz&&i===3&&m===4)result=['abaqus','ansys-mechanical','comsol']
 if(quiz&&w<=1)result.sort((x,y)=>Number(D[y].info[0].includes('GUI'))-Number(D[x].info[0].includes('GUI'))||0)
 if(w===1)result.sort((x,y)=>Number(D[x].info[0]==='GUI')-Number(D[y].info[0]==='GUI'))
 if(quiz&&i===1)result=sets[i]
 if(quiz&&i===3&&w===1)result=['abaqus','comsol','ansys-mechanical']
 if(quiz&&i===5)result=['python','pymatgen','ase']
 if(quiz&&i===4)result=['scaps-1d','python']
 if(quiz&&i===0&&w===0)result=['castep','quantum-espresso','vasp']
 let clash=quiz&&s!==5&&![[0],[0,1],[2,3],[2,3],[4],[0,1,2,3,4]][i].includes(s)
 const notes=['Begin with a unit cell. A band plot needs a k-path after SCF. Formation energy needs reference states.|স্ফটিকের একক কোষ দিয়ে শুরু করুন। শক্তিব্যান্ড আঁকতে প্রথমে ইলেকট্রন ঘনত্বের স্বসঙ্গত সমাধান (SCF) বের করুন। তারপর নির্দিষ্ট পথে k-বিন্দুগুলোর শক্তি গণনা করুন। গঠনশক্তি নির্ণয়ের জন্য উপাদানগুলোর তুলনামূলক অবস্থা ঠিক করতে হবে।','Use LAMMPS for a validated solid potential, GROMACS for compatible molecular force fields. OVITO inspects trajectories.|কঠিন পদার্থে যাচাই করা পটেনশিয়াল থাকলে LAMMPS, অণুর ফোর্স ফিল্ড থাকলে GROMACS নিন। OVITO-তে ফ্রেম দেখুন।','Check database coverage first. A solidification model needs more assumptions than equilibrium.|আগে ডেটাবেসে সিস্টেমটি আছে কি না দেখুন। কঠিনীভবনের জন্য বাড়তি অনুমান লাগে।','Start with a bar under tension. Fracture needs a calibrated damage or crack model.|প্রথমে একটি দণ্ডে টান দিন। ভাঙন দেখতে পরীক্ষার সঙ্গে মেলানো ক্ষতির মডেল লাগে।','SCAPS solves a layered device. Python reads exported curves. Use measured layer properties.|স্তরযুক্ত ডিভাইসের জন্য SCAPS নিন। ফলের গ্রাফ পড়ুন Python-এ। স্তরের মাপা ধর্ম ব্যবহার করুন।','Begin with a CSV in Python. Use scikit-learn for prediction and ASE or pymatgen for structure data.|Python-এ CSV দিয়ে শুরু করুন। পূর্বাভাসে scikit-learn আর গঠনের তথ্যের জন্য ASE বা pymatgen নিন।']
 const box=$(quiz?'#suggest':'#result')
 box.innerHTML='<article>'+mark(l(goals[i]))+p(l(notes[i]))+(clash?p(t('Scale mismatch. These tools address the selected question at its native scale. Reconsider the model before using them.','নির্বাচিত স্কেলটি প্রশ্নের সঙ্গে মেলে না। প্রস্তাবিত টুল ব্যবহারের আগে মডেলের স্কেল মিলিয়ে নিন।')):'')+(quiz?p(l(['Check the alloy composition and phase.','Check oxidation states and charge balance.','Check chain length and force field.','Check doping and carrier data.','Resolve interfaces and fibre direction.','Check the medium and interface.','Check the model against a measured reference.'].map((x,n)=>x+'|'+['সংকর ধাতুর সংযুতি ও দশা দেখুন।','জারণ অবস্থা ও চার্জের ভারসাম্য দেখুন।','চেইনের দৈর্ঘ্য ও ফোর্স ফিল্ড দেখুন।','ডোপিং ও বাহকের তথ্য দেখুন।','আন্তঃপৃষ্ঠ ও তন্তুর দিক দেখুন।','মাধ্যম ও আন্তঃপৃষ্ঠ দেখুন।','পরীক্ষার তথ্যের সঙ্গে মডেল মেলান।'][n])[m])):'')+wrap(result.slice(0,3).map(k=>'<div>'+tool(k)+p(desc(D[k]))+mark(label125(D[k].info[0]))+p(D[k].info[10+Number(bn)])+'</div>').join(''))+(i===5?tool('scikit-learn'):'')+'</article>'
}
const types=[
['LAMMPS','in.pull','Open this plain text driver in an editor. It includes fcc.inc, then stretches the box.|টেক্সট এডিটরে খুলুন। fcc.inc থেকে মডেল নিয়ে বাক্সে টান দেয়।'],
['LAMMPS','fcc.inc','FCC lattice, pair model, output settings. Read it together with in.pull.|জালক, পটেনশিয়াল ও আউটপুটের সেটিং। in.pull-এর সঙ্গে পড়ুন।'],
['LAMMPS','data.lammps','Box, atom types and coordinates for read_data. Inspect the Atoms section in a text editor.|read_data-এর জন্য বাক্স, ধরন ও অবস্থান। টেক্সট এডিটরে Atoms অংশ দেখুন।'],
['LAMMPS','log.lammps','Commands and thermodynamic rows. Inspect the thermo columns. For this test use Step, Lx and Pxx.|কমান্ড ও তাপগতীয় তথ্য। এই পরীক্ষায় Step, Lx ও Pxx দেখুন।'],
['LAMMPS','dump.lammpstrj','Snapshots with a box and atom fields. Import in OVITO and check particle IDs.|বাক্স ও পরমাণুর তথ্যসহ ফ্রেম। OVITO-তে খুলে আইডি দেখুন।'],
['GROMACS','.gro','Positions in nm, box and optional velocities. Open in VMD or a text editor.|nm-এ অবস্থান, বাক্স আর কখনও বেগ। VMD বা টেক্সট এডিটরে খুলুন।'],
['GROMACS','.top','Text topology. Check includes and molecule counts before grompp.|টপোলজি ফাইল। grompp-এর আগে অন্তর্ভুক্ত ফাইল ও অণুর সংখ্যা দেখুন।'],
['GROMACS','.tpr','Binary run input from grompp for mdrun. Inspect via gmx dump -s.|grompp-এর তৈরি বাইনারি ইনপুট। gmx dump -s দিয়ে দেখুন।'],
['GROMACS','.xtc','Compressed coordinates. Load with a matching structure in VMD.|সংকুচিত স্থানাঙ্ক। মিল আছে এমন গঠনসহ VMD-তে খুলুন।'],
['GROMACS','.trr','Full precision trajectory, optionally velocities and forces. Use gmx check -f.|ট্র্যাজেক্টরিতে বেগ ও বলও থাকতে পারে। gmx check -f দিয়ে দেখুন।'],
['GROMACS','.edr','Binary energy records. Extract temperature or pressure with gmx energy.|বাইনারি শক্তির রেকর্ড। gmx energy দিয়ে তাপমাত্রা বা চাপ নিন।'],
['GROMACS','.mdp','Text settings for integration and coupling. Pass to grompp -f.|সময় ধাপ ও কাপলিংয়ের নির্দেশ। grompp -f দিয়ে পড়ুন।'],
['GROMACS','.log','Text progress and warnings from mdrun. Check the final step.|mdrun-এর অগ্রগতি ও সতর্কতা। শেষ ধাপ মিলিয়ে নিন।'],
['VASP','POSCAR','Lattice and coordinates. Inspect with VESTA or ASE.|জালক ও স্থানাঙ্ক। VESTA বা ASE-তে দেখুন।'],
['VASP','CONTCAR','Final geometry. Inspect in VESTA before reuse as POSCAR.|শেষ গঠন। POSCAR করার আগে VESTA-তে দেখুন।'],
['VASP','INCAR','Text tags controlling the calculation. Verify settings in OUTCAR.|গণনার নির্দেশ। OUTCAR-এ মান মিলিয়ে নিন।'],
['VASP','KPOINTS','Reciprocal sampling mesh or path. Inspect as text.|বিপরীত জালকের গ্রিড বা পথ। টেক্সট হিসেবে দেখুন।'],
['VASP','POTCAR','Licensed datasets in species order. Check TITEL locally. Do not share.|মৌলের ক্রমানুসারে লাইসেন্সপ্রাপ্ত ডেটা। নিজের কম্পিউটারে TITEL দেখুন। বিতরণ করবেন না।'],
['VASP','OUTCAR','Text energies, forces and solver details. Search for TOTEN.|শক্তি, বল ও গণনার তথ্য। TOTEN খুঁজুন।'],
['VASP','vasprun.xml','Structured run record. Parse with pymatgen Vasprun.|গণনার কাঠামোবদ্ধ রেকর্ড। pymatgen Vasprun দিয়ে পড়ুন।'],
['Crystal','.cif','Cell, symmetry and sites from crystal databases. Open in VESTA.|স্ফটিকের কোষ, প্রতিসাম্য ও অবস্থান। VESTA-তে খুলুন।'],
['Structure','.xyz','Species and coordinates. Plain XYZ lacks a periodic cell. Read with ASE.|মৌল ও স্থানাঙ্ক। সাধারণ XYZ-এ পর্যায়বৃত্ত কোষ থাকে না। ASE-তে পড়ুন।'],
['Table','.csv','Delimited columns from exports. Check separator and units in pandas.|রপ্তানি করা কলাম। pandas-এ বিভাজক ও একক দেখুন।'],
['Text','.txt','Generic text. Read headings and identify the producing tool before plotting.|সাধারণ লেখা। গ্রাফের আগে শিরোনাম ও উৎস দেখুন।'],
['Data','.dat','Application specific. Check the producing manual for text or binary format.|ফরম্যাট সফটওয়্যারভেদে আলাদা। বাইনারি নাকি টেক্সট তা ম্যানুয়ালে দেখুন।']]
const mistakes=[
'Potential|Wrong phases can look stable. Compare a reference lattice and use a fit for the target chemistry.|ভুল দশা স্থিতিশীল দেখাতে পারে। পরিচিত জালক মিলিয়ে সঠিক সিস্টেমের পটেনশিয়াল নিন।',
'Boundary conditions|Artificial contacts distort forces. Inspect repeated images and free surfaces.|কৃত্রিম সংযোগে বল বদলায়। প্রতিলিপি ও মুক্ত তল দেখুন।',
'Convergence|A completed run can drift. Refine the grid until the target changes less than your tolerance.|গণনা শেষ হলেও মান বদলাতে পারে। গ্রিড ঘন করে পার্থক্য নির্ধারিত সীমার নিচে আনুন।',
'Timestep|Large steps destabilize motion. Halve the step and compare NVE energy drift.|বড় ধাপে গতি অস্থিতিশীল হয়। ধাপ অর্ধেক করে NVE-তে শক্তির পরিবর্তন দেখুন।',
'Units|An Å versus nm error scales distances tenfold. Check one bond before running.|Å আর nm গুলিয়ে ফেললে দূরত্ব দশ গুণ বদলায়। একটি বন্ধন মেপে দেখুন।',
'Size|A defect can interact with its own copies. Double the cell and repeat.|ত্রুটি নিজের প্রতিলিপির প্রভাব পেতে পারে। কোষ দ্বিগুণ করে দেখুন।',
'Equilibration|Initial transients bias averages. Compare successive time windows before sampling.|প্রথমের অস্থিরতা গড় বদলায়। নমুনা নেওয়ার আগে পরপর কয়েকটি সময়ের গড় মিলিয়ে নিন।',
'Mesh|Distorted elements bias stress. Inspect element quality and refine near gradients.|বিকৃত এলিমেন্টে পীড়ন ভুল হয়। মান যাচাই করে দ্রুত পরিবর্তনের স্থানে মেশ ঘন করুন।',
'Database|Missing phases alter stability. Check assessed ranges and enabled phases.|দশা বাদ পড়লে সাম্য বদলায়। ডেটাবেসের পরিসর ও সক্রিয় দশা দেখুন।',
'Machine learning|Duplicate families leak into testing. Hold out entire composition families and compare a baseline.|একই ধরনের নমুনা দুই সেটে থাকলে নির্ভুলতা বেশি দেখায়। পুরো পরিবার আলাদা রেখে সরল মডেলের সঙ্গে তুলনা করুন।',
'Licence & version|Missing modules break reproduction. Record the version, permissions and a minimal run.|মডিউল না থাকলে অন্যরা কাজটি করতে পারবেন না। সংস্করণ, অনুমতি ও ছোট পরীক্ষার ফল রাখুন।']
const pipelines=[
['DFT','Crystal','materials-studio ase pymatgen','quantum-espresso vasp castep abinit siesta','SCF → k-path / dense grid','vesta python','Bands / DOS'],
['Atomic MD','Cell','materials-studio ase atomsk','lammps','log.lammps + dump','ovito','python','Stress / strain'],
['Molecular MD','Topology + coordinates','gromacs','Minimize → NVT / NPT','Production → XTC + EDR','vmd','python','Trajectory statistics'],
['CALPHAD','Composition + database','thermo-calc pandat pycalphad','Equilibrium → phase fractions','python','Phase stability'],
['FEM','Material law','ansys-mechanical abaqus comsol','Mesh → loads → solve','Stress / strain','python','Mesh sensitivity'],
['Solar cell','Layers + defects','scaps-1d','Illuminated J-V','python','Voc / Jsc / power']]
const chart=arr=>'<ol class="flow">'+arr.map(x=>'<li>'+x+'</li>').join('')+'</ol>'
function desk(){
 let box=$('#panel');box.innerHTML='<h3>'+l(labels[pane])+'</h3>'+[
 ()=>wrap([['Material|ম্যাটেরিয়ালস','Metal / alloy,Ceramic / oxide,Polymer,Semiconductor,Composite,Biomaterial,Other'.split(',')],['Question|প্রশ্ন',goals]].map(([title,values],i)=>select('ans'+i,l(title),opts(values),answers[i])).join(''),'grid duo')+'<div id="suggest" aria-live="polite"></div>',
 ()=>wrap(pair.map((k,i)=>select('pair'+i,i?'B':'A',ids.map(x=>[x,D[x].name]),k)).join(''),'grid duo')+'<div id="compare"></div>',
 ()=>'<label>'+t('File name or extension','ফাইলের নাম বা এক্সটেনশন')+'<input id="filename" placeholder="run.xtc"></label>'+wrap(types.map((v,i)=>btn(v[1],'file',i)).join(''),'row')+'<div id="meaning" aria-live="polite"></div>',
 ()=>mistakes.map(x=>{let [k,en,bd]=x.split('|');return '<details name="mist113"><summary>'+k+'</summary>'+p(t(en,bd))+'</details>'}).join(''),
 ()=>p(t('One possible route for each question. Adapt the sequence to your model.','প্রতিটি প্রশ্নের জন্য একটি সম্ভাব্য পথ। মডেল অনুযায়ী ধাপ বদলান।'))+wrap(pipelines.map(([x],i)=>btn(x,'pipe',i,i===flow)).join(''),'row')+flow116()
 ][pane]()
 if(!pane)recommend(true)
 if(pane===1)compare()
 if(pane===2)decode(0)
}
function compare(){
 const [x,y]=pair.map(k=>D[k]),rows=['Purpose|উদ্দেশ্য','Method|পদ্ধতি','Interface|ইন্টারফেস','Access|ব্যবহারের শর্ত','Level|স্তর','Files|ফাইল','Application|প্রয়োগ','Strength|সুবিধা','Limit|সীমা','Try first|প্রথম কাজ']
 let data=pair.map(k=>{let x=D[k],v=x.info;return [desc(x),method125(x),label125(v[0]),label125(x.type),level(x),label125(v[1]),label125(v[3]),l(focus[x.g]),v[10+Number(bn)],v[6+Number(bn)]]})
 $('#compare').innerHTML=x===y?p(t('Choose two different tools.','দুটি আলাদা টুল বাছুন।')):(x.g!==y.g?p(t('Different roles. Compare their places in a project rather than ranking them.','দুটির কাজ আলাদা। প্রকল্পের কোন ধাপে কোনটি লাগবে দেখুন।')):'')+rows.map((r,i)=>'<div class="comp">'+mark(l(r))+wrap(data.map(d=>'<div>'+d[i]+'</div>').join(''),'grid duo')+'</div>').join('')
}
function decode(i){let r=types[i];$('#meaning').innerHTML=r?'<b>'+r[0]+' · '+r[1]+'</b>'+p(l(r[2])):p(t('Unknown format. Check the source program.','অপরিচিত ফরম্যাট। উৎস সফটওয়্যার দেখুন।'));root.querySelectorAll('[data-file]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.file===i))}
function level(x){return [0,1,3].includes(x.g)?t('Advanced','উচ্চতর'):[5,7].includes(x.g)?t('Beginner','প্রাথমিক'):t('Intermediate','মধ্যবর্তী')}
const terms=[
`DFT|First principles uses quantum laws to find ground state properties from electron density.|প্রথম নীতি থেকে ইলেকট্রনের ঘনত্ব ব্যবহার করে ভূমিস্তরের ধর্ম নির্ণয় করে।
SCF|Update density until input and output agree within tolerance.|ইনপুট ও আউটপুট ঘনত্বের পার্থক্য নির্ধারিত সীমার নিচে না আসা পর্যন্ত হিসাব চলে।
XC functional|Approximates exchange and correlation. Keep it consistent with the atomic data.|বিনিময় ও সহসম্পর্কের আনুমানিক মডেল। পরমাণুর ডেটার সঙ্গে মিল রাখুন।
Pseudopotential / PAW|Represents core effects or reconstructs wavefunctions. Check valence states.|কোরের প্রভাব বা তরঙ্গ ফাংশন পুনর্গঠনের জন্য লাগে। যোজ্যতা স্তর দেখুন।
Basis / cutoff|More plane waves improve flexibility at higher cost. SIESTA uses local orbitals and a separate grid.|বেশি সমতল তরঙ্গে খরচ বাড়ে। SIESTA স্থানীয় অরবিটাল ও আলাদা গ্রিড ব্যবহার করে।
k-points|Sample the Brillouin zone. Metals often need dense grids.|ব্রিলুয়াঁ অঞ্চলের নমুনা। ধাতুর জন্য প্রায়ই ঘন গ্রিড লাগে।
Relaxation|Move ions to reduce residual forces. Cell changes require a suitable stress calculation.|অবশিষ্ট বল কমাতে আয়ন সরান। কোষ বদলাতে পীড়নের হিসাব দরকার।
Bands / DOS|Bands trace energies along k. DOS counts states per energy interval on a sampled mesh.|ব্যান্ডে k বরাবর শক্তি দেখা যায়। DOS প্রতি শক্তি ব্যবধানে অবস্থার সংখ্যা দেখায়।
Charge density|Spatial electron distribution. Compare on aligned grids with equal units.|স্থানভেদে ইলেকট্রনের বিন্যাস। একই গ্রিড ও এককে তুলনা করুন।
Formation energy|Subtract stoichiometric reference energies from total energy using consistent settings.|একই সেটিংয়ে মোট শক্তি থেকে সংযুতি অনুযায়ী রেফারেন্স শক্তি বাদ দিন।`,
`MD / timestep|Forces advance coordinates in small time steps. Check accuracy with half the step.|বল থেকে ছোট ধাপে অবস্থান বদলায়। ধাপ অর্ধেক করে নির্ভুলতা দেখুন।
Boundaries|Periodic faces repeat the system. Free surfaces need a different model.|পর্যায়বৃত্ত সীমানায় প্রতিলিপি থাকে। মুক্ত তলের জন্য মডেল বদলাতে হয়।
Force field|Maps coordinates to energy and forces. Test a relevant property before transfer.|অবস্থান থেকে শক্তি ও বল দেয়। নতুন ক্ষেত্রে প্রয়োগের আগে পরিচিত ধর্ম মিলিয়ে নিন।
NVE|Fixed number, volume and total energy. Useful for drift checks.|কণা সংখ্যা, আয়তন ও মোট শক্তি স্থির। শক্তির বিচ্যুতি দেখুন।
NVT|Hold volume fixed and regulate temperature with a thermostat.|আয়তন স্থির রেখে থার্মোস্ট্যাট দিয়ে তাপমাত্রা নিয়ন্ত্রণ করুন।
NPT|A barostat lets volume change to target pressure. Useful for density equilibration.|চাপ নিয়ন্ত্রণে আয়তন বদলায়। ঘনত্ব স্থিতিশীল করতে কাজে লাগে।
Minimization|Lower potential energy to remove bad contacts before dynamics.|গতির হিসাবের আগে শক্তি কমিয়ে অস্বাভাবিক সংস্পর্শ দূর করুন।
Equilibration|Let temperature and other observables settle. Check successive windows.|তাপমাত্রা ও অন্য রাশি স্থির হতে দিন। কয়েকটি সময়সীমা মিলিয়ে দেখুন।
Production|Collect samples after equilibration. Use independent blocks to estimate uncertainty.|স্থিতিশীল হওয়ার পর নমুনা নিন। স্বাধীন ভাগ থেকে অনিশ্চয়তা মাপুন।`,
`CALPHAD|Models Gibbs energies from assessed data to predict stable phases.|যাচাই করা ডেটা থেকে গিবস শক্তি মডেল করে স্থিতিশীল দশা অনুমান করে।
Database|A TDB lists phase models and parameters with finite composition and temperature coverage.|TDB-তে নির্দিষ্ট তাপমাত্রা ও সংযুতির জন্য দশা ও প্যারামিটার থাকে।
Gibbs energy|At fixed T and P, equilibrium minimizes total G subject to mass balance.|স্থির তাপমাত্রা ও চাপে ভরের ভারসাম্য রেখে সর্বনিম্ন মোট G-তে সাম্য আসে।
Chemical potential|Change in G per mole added at fixed T, P and other amounts.|অন্য পরিমাণ, T ও P স্থির রেখে মোল বাড়ালে G যে হারে বদলায়।
Phase diagram|Sweep T and composition. For more than two components specify a section and hold other variables fixed.|তাপমাত্রা ও সংযুতি বদলান। দুইয়ের বেশি উপাদান থাকলে অন্য চলক স্থির করে একটি ছেদ নিন।
Driving force|A decrease in G favours a change but says little about its speed.|G কমলে পরিবর্তন অনুকূল হতে পারে। গতি জানতে আলাদা হিসাব লাগে।
Scheil|Idealized solidification assumes a mixed liquid and no diffusion in the solid.|আদর্শ মডেলে তরল পুরো মিশ্রিত আর কঠিনে বিসরণ নেই।`,
`FEM / mesh|Divide geometry into elements that interpolate unknowns from nodes. Refine where fields change quickly.|ক্ষুদ্র এলিমেন্টে ভাগ করে নোডের মান থেকে ভেতরের মান নির্ণয় করুন। দ্রুত পরিবর্তনের স্থানে মেশ ঘন করুন।
Loads / constraints|Loads drive motion. Constraints prevent rigid drift but excess restraint creates artificial stress.|বল গতি ঘটায়। প্রয়োজনের অতিরিক্ত বাধা কৃত্রিম পীড়ন তৈরি করে।
Constitutive model|Select a stress-strain law and assign it to the correct domain. Plasticity needs yield data.|সঠিক অঞ্চলে পীড়ন ও বিকৃতির সম্পর্ক দিন। প্লাস্টিক আচরণে ইয়েল্ড ডেটা লাগে।
Displacement / strain|Motion relative to the initial position gives displacement. Spatial gradients give strain.|আদি অবস্থান থেকে পরিবর্তন সরণ। স্থানভেদে সরণের পরিবর্তন থেকে বিকৃতি আসে।
Solver / convergence|Solve discretized equations. Check residuals and repeat with a finer mesh.|বিচ্ছিন্ন সমীকরণ সমাধান করে অবশিষ্ট ত্রুটি দেখুন। আরও সূক্ষ্ম মেশে আবার চালান।
Nonlinearity|Contact, yielding or large rotation may invalidate linear scaling.|সংস্পর্শ, স্থায়ী বিকৃতি বা বড় ঘূর্ণনে রৈখিক সম্পর্ক খাটে না।
Thermal coupling|Temperature drives expansion. Restraint converts expansion into stress.|তাপে প্রসারণ হয়। প্রসারণে বাধা দিলে পীড়ন তৈরি হয়।`,
`Unit cell|Lattice vectors and a basis describe a repeatable structure.|জালক ভেক্টর ও ভেতরের পরমাণুর বিন্যাসে পুনরাবৃত্ত কোষ তৈরি হয়।
Supercell|Repeat the cell along lattice directions. A 2 × 2 × 2 repeat gives eight times the sites.|তিন দিকে দ্বিগুণ করলে অবস্থানের সংখ্যা আট গুণ হয়।
Vacancy|Remove one site and check periodic separation. Relax before energy comparisons.|একটি পরমাণু সরিয়ে প্রতিলিপির দূরত্ব দেখুন। শক্তি তুলনার আগে গঠন শিথিল করুন।
CIF / POSCAR / XYZ|CIF stores symmetry, POSCAR the simulation lattice, plain XYZ just labels and positions.|CIF-এ প্রতিসাম্য, POSCAR-এ জালক আর সাধারণ XYZ-এ নাম ও অবস্থান থাকে।
Calculator|A structure needs an energy model before forces can be computed.|বল নির্ণয়ের জন্য গঠনের পাশাপাশি শক্তির মডেল লাগে।`,
`Unit cell / symmetry|Apply symmetry operations to the listed sites to recover the cell. Check partial occupancies.|তালিকার অবস্থানে প্রতিসাম্য প্রয়োগ করে কোষ তৈরি হয়। আংশিক দখল দেখুন।
Bonds / polyhedra|A distance rule selects neighbours. A polyhedron connects them around a central atom.|দূরত্বের নিয়মে প্রতিবেশী বাছুন। কেন্দ্রের চারপাশে তাদের যোগ করলে বহুতলক তৈরি হয়।
Boundary|Extend the display to see neighbours across the cell edge. Display copies do not add physical sites.|সীমানা বাড়িয়ে পাশের কোষ দেখুন। দৃশ্যের প্রতিলিপি নতুন পরমাণু নয়।`,
`Band gap / affinity|Gap separates band edges. Affinity locates the conduction edge relative to vacuum. Offsets affect extraction.|ব্যান্ড প্রান্তের ব্যবধানই গ্যাপ। অ্যাফিনিটি থেকে শূন্যস্তরের সাপেক্ষে পরিবহন ব্যান্ডের অবস্থান পাওয়া যায়।
Absorber / buffer|Light creates carriers in the absorber. The buffer affects interface transport.|আলোতে শোষক স্তরে বাহক তৈরি হয়। বাফার স্তর আন্তঃপৃষ্ঠে পরিবহন বদলায়।
p-n junction|Doping sets carrier concentrations. The junction field helps separate electrons and holes.|ডোপিং বাহকের ঘনত্ব বদলায়। সংযোগের ক্ষেত্র ইলেকট্রন ও হোল আলাদা করতে সাহায্য করে।
Defects|Bulk and interface traps can increase recombination. Keep capture cross sections fixed in a density sweep.|ত্রুটিতে পুনর্মিলন বাড়তে পারে। ঘনত্ব বদলালে ক্যাপচার ক্রস সেকশন স্থির রাখুন।
J-V / efficiency|Voc occurs at zero current. Jsc occurs at zero voltage. FF = Pmax / |Voc Jsc|. Efficiency = Pmax / incident power density.|শূন্য কারেন্টে Voc, শূন্য ভোল্টেজে Jsc। FF পেতে সর্বোচ্চ ক্ষমতাঘনত্বকে Voc ও Jsc-এর গুণফলের পরম মান দিয়ে ভাগ করুন। দক্ষতার জন্য আপতিত ক্ষমতাঘনত্ব দিয়ে ভাগ করুন।`.replace('|Voc Jsc|','abs(Voc Jsc)'),
`JupyterLab|Run interactive cells. Restart and run all before sharing.|ধাপে কোড চালান। ভাগ করার আগে আবার শুরু থেকে চালান।
NumPy / SciPy|Use arrays and numerical fitting. Check units and residuals.|অ্যারে ও সংখ্যাগত ফিট ব্যবহার করে একক ও ত্রুটি দেখুন।
pandas / Matplotlib|Clean labelled columns then plot them with units.|নামযুক্ত কলাম পরিষ্কার করে এককসহ গ্রাফ আঁকুন।
scikit-learn|Train only on the training split. Evaluate on unseen compositions.|শুধু প্রশিক্ষণ ডেটায় শেখান। অদেখা সংযুতিতে পরীক্ষা করুন।
ASE / pymatgen|Build atomistic models and read structure files.|পরমাণুর মডেল তৈরি ও গঠনের ফাইল পড়ুন।
matminer / MatGL|Create materials features or use graph models within their training domain.|বৈশিষ্ট্য তৈরি করুন অথবা প্রশিক্ষণের সীমায় গ্রাফ মডেল ব্যবহার করুন।`]
const potentials=`Lennard-Jones|Simple attraction and repulsion. No metallic electron environment.|সরল আকর্ষণ ও বিকর্ষণ। ধাতুর ইলেকট্রন পরিবেশ নেই।
EAM / MEAM|Embedding models for fitted metals. MEAM adds angular information. Check alloy cross terms.|ধাতুর জন্য এমবেডিং মডেল। MEAM-এ কৌণিক তথ্য থাকে। সংকর ধাতুর পারস্পরিক পদ যাচাই করুন।
Tersoff|Bond order for fitted covalent systems. Check each species combination.|সমযোজী সিস্টেমে বন্ধন ক্রমের মডেল। মৌলের প্রতিটি সমন্বয় দেখুন।
ReaxFF|Reactive models need matched parameters and appropriate charge equilibration.|বিক্রিয়ার জন্য নির্দিষ্ট প্যারামিটার ও চার্জের সাম্য দরকার।
hybrid|Select one sub-style per type pair. Splitting many-body environments can invalidate the model.|প্রতি টাইপ জোড়ায় একটি পদ্ধতি। বহু-কণা পরিবেশ ভাঙলে ভুল হতে পারে।
hybrid/overlay|Adds contributions on a pair. Check double counting explicitly.|এক জোড়ায় একাধিক অবদান যোগ হয়। একই বল দুবার গুনবেন না।`
const modifiers=`CNA|Classify local order from neighbours. Check the cutoff.|প্রতিবেশী থেকে স্থানীয় বিন্যাস চিনুন। সীমা দেখুন।
PTM|Fit templates to distinguish FCC, HCP and BCC under distortion.|বিকৃত গঠনে টেমপ্লেট মিলিয়ে FCC, HCP ও BCC আলাদা করুন।
DXA|Trace dislocation lines in supported crystals. Set the reference lattice.|সঠিক জালক দিয়ে সমর্থিত স্ফটিকে ডিসলোকেশন রেখা খুঁজুন।
Atomic strain|Compare a reference frame with the same particle IDs to locate deformation.|একই কণার আইডি দিয়ে আদি ফ্রেমের সঙ্গে বিকৃতি তুলনা করুন।
Coordination / RDF|Count neighbours and plot relative pair density versus distance to identify shells.|প্রতিবেশী গুনুন। দূরত্বভেদে জোড়ার আপেক্ষিক ঘনত্ব থেকে স্তর দেখুন।
Cluster analysis|Group connected particles. Repeat with another distance cutoff.|সংযুক্ত কণাকে দলে ভাগ করুন। দূরত্বের সীমা বদলে দেখুন।
Slice / Color coding|Expose an interior plane and map a numeric property to colour with a fixed range.|ভেতরের তল দেখুন। একই সীমায় সংখ্যার মান রঙে দেখান।`
function glossary(str){return str.split('\n').map(x=>{const [key,en,bd]=x.split('|');return '<details name="term113"><summary>'+key+'</summary>'+p(t(en,bd))+'</details>'}).join('')}
const setup113=`Install the PWscf component. Confirm pw.x is available and keep the UPF beside relax.in.|PWscf ইনস্টল করে pw.x পাওয়া যাচ্ছে কি না দেখুন। relax.in-এর পাশে UPF রাখুন।
Ask the cluster administrator for the licensed VASP module and matching PAW library. Check the version in OUTCAR.|ক্লাস্টারে লাইসেন্সপ্রাপ্ত VASP ও মিল আছে এমন PAW লাইব্রেরি নিন। OUTCAR-এ সংস্করণ দেখুন।
Select a build with NetCDF support. Check abinit --version and the PSP8 filename.|NetCDF সমর্থিত সংস্করণে abinit --version চালান। PSP8 ফাইলের নাম দেখুন।
Confirm academic eligibility or a commercial licence. Ask which executable and OTFG library are installed.|শিক্ষা বা বাণিজ্যিক লাইসেন্সের শর্ত দেখুন। কোন প্রোগ্রাম ও OTFG লাইব্রেরি আছে জেনে নিন।
Check PSML support and the exact Si label before starting the serial executable.|সিরিয়াল সংস্করণ চালানোর আগে PSML সমর্থন ও Si নামটি দেখুন।
Windows uses the official installer. For Linux use a supported package or build. On macOS check the documented package route. Run lmp -h and look for lj/cut.|Windows-এ অফিসিয়াল ইনস্টলার, Linux-এ সমর্থিত প্যাকেজ বা বিল্ড ও macOS-এ ম্যানুয়ালের প্যাকেজ নিন। lmp -h চালিয়ে lj/cut খুঁজুন।
Source GMXRC for a local installation if needed. Check gmx --version and the installed top directory. Use Bash and the thread-MPI CPU build for this example.|প্রয়োজনে GMXRC লোড করুন। gmx --version ও top ফোল্ডার দেখুন। এই উদাহরণে Bash ও thread-MPI সমর্থিত CPU সংস্করণ নিন।
Open Graphical Mode. Check that the selected database permits Al and Cu before adding a calculator.|Graphical Mode-এ ক্যালকুলেটর যোগ করার আগে ডেটাবেসে Al ও Cu আছে কি না দেখুন।
Activate PanPhaseDiagram in the Windows licence manager. Verify the Al database opens before defining axes.|Windows-এ PanPhaseDiagram লাইসেন্স চালু করুন। অক্ষ ঠিক করার আগে Al ডেটাবেস খুলে দেখুন।
Install the library in a clean environment. Check import pycalphad before loading the teaching TDB.|আলাদা পরিবেশে ইনস্টল করে import pycalphad পরীক্ষা করুন। তারপর TDB খুলুন।
On Windows start Workbench and check that Static Structural opens. Student editions limit model size.|Windows-এ Workbench খুলে Static Structural দেখুন। শিক্ষার্থী সংস্করণে মডেলের আকার সীমিত।
Install the supported CAE and Standard components. The Windows Learning Edition has size restrictions. Test a blank model database.|CAE ও Standard নিন। Windows Learning Edition-এ আকারের সীমা আছে। খালি মডেল খুলুন।
Use your COMSOL account to select the licensed OS build. Verify heat transfer and solid mechanics interfaces in Model Wizard.|অ্যাকাউন্ট থেকে নিজের সিস্টেমের জন্য প্যাকেজ নিন। Model Wizard-এ তাপ ও সলিডের ইন্টারফেস দেখুন।
Set the BIOVIA licence server on the Windows client and verify Visualizer can import CIF. Extra solvers require their own entitlement.|Windows ক্লায়েন্টে BIOVIA লাইসেন্স সার্ভার দিয়ে Visualizer-এ CIF খুলুন। আলাদা সলভারে আলাদা অনুমতি লাগে।
Install ase with its numerical dependencies. EMT is included. Test from ase.calculators.emt import EMT.|ase-এর সঙ্গে গাণিতিক লাইব্রেরি নিন। EMT প্যাকেজেই আছে। from ase.calculators.emt import EMT দিয়ে দেখুন।
Use a supported Python version and test from pymatgen.core import Structure. No API key is needed for local CIF files.|সমর্থিত Python-এ from pymatgen.core import Structure পরীক্ষা করুন। স্থানীয় CIF-এর জন্য API কী লাগে না।
Select Basic or Pro and your desktop platform. Check graphics support by opening the supplied trajectory.|ডেস্কটপের জন্য Basic বা Pro নিন। দেওয়া ট্র্যাজেক্টরি খুলে গ্রাফিক্স দেখুন।
Choose the archive for your OS. Review the usage terms, start VESTA and check that Al.cif displays four sites per cell.|নিজের সিস্টেম অনুযায়ী প্যাকেজ নিন। শর্ত পড়ে VESTA-তে Al.cif খুলে কোষে চারটি অবস্থান দেখুন।
Request access from the Ghent team. Install the supplied Windows package with example definitions. Confirm that an example loads.|ঘেন্টের দলের কাছে অনুমতি নিয়ে Windows প্যাকেজ ইনস্টল করুন। উদাহরণের ফাইল খুলে দেখুন।
Install Python 3 and check python --version or py --version on Windows. Use python3 on Unix if needed. JupyterLab is optional.|Python 3 ইনস্টল করে python --version অথবা Windows-এ py --version দেখুন। প্রয়োজনে Unix-এ python3 নিন। JupyterLab ঐচ্ছিক।`.split('\n')
const uses113=`CP2K · water on an oxide|অক্সাইডের তলে পানির অণু
GPAW + ASE · surface adsorption|ASE দিয়ে তলে অধিশোষণ
All-electron band structure · WIEN2k site unavailable at last check|সব ইলেকট্রন ধরে ব্যান্ড গণনা। যাচাইয়ের সময় WIEN2k সাইট খোলেনি।
Solvated molecular films|দ্রাবকে আণবিক ফিল্ম
Colloidal self-assembly|কলয়েড কণার স্বতঃবিন্যাস
Ionic diffusion|আয়নের বিসরণ
Elastic extension of a coupon|নমুনায় স্থিতিস্থাপক প্রসারণ
Thermal stress in a weld|ওয়েল্ডে তাপীয় পীড়ন
Cooling of castings|ঢালাই ঠান্ডা করা
Flow through a heat exchanger|হিট এক্সচেঞ্জারে প্রবাহ
Melt convection|গলিত ধাতুর পরিচলন
Heat flux on an airfoil|এয়ারফয়েলে তাপপ্রবাহ
Battery cooling|ব্যাটারি শীতল করা
Phase-field grain growth|ফেজ ফিল্ডে দানার বৃদ্ধি
Thermal stress in packaging|প্যাকেজিংয়ে তাপীয় পীড়ন
Heat conduction through layers|স্তরে তাপ পরিবহন
Predict alloy processing properties and cooling transformations for supported grades.|সমর্থিত ধাতুর প্রক্রিয়াজাতকরণ ধর্ম ও শীতল হওয়ার সময় দশা পরিবর্তন অনুমান করুন।
Thin-film J-V response|পাতলা ফিল্মের J-V
Heterojunction band alignment · historical publication|হেটারোজাংশনের ব্যান্ড বিন্যাস ও পুরোনো প্রকাশনা
Carrier transport in a junction|সংযোগে চার্জ পরিবহন
Doping profiles and device response|ডোপিংয়ের সঙ্গে ডিভাইসের আচরণ
Atomistic interfaces|পরমাণু স্তরে আন্তঃপৃষ্ঠ
Build a bicrystal for LAMMPS|LAMMPS-এর জন্য দুই দানার মডেল
Read a GROMACS trajectory|GROMACS ট্র্যাজেক্টরি দেখুন
Inspect a molecular geometry|অণুর গঠন দেখুন
Read a CFD temperature field|CFD-এর তাপমাত্রা বণ্টন দেখুন
Mesh a tensile bar|টান পরীক্ষার মেশ
Prepare a FEM geometry|FEM জ্যামিতি তৈরি
Reproduce an analysis notebook|নোটবুকের বিশ্লেষণ পুনরায় চালান
Stress arrays|পীড়নের অ্যারে
Fit an elastic slope|স্থিতিস্থাপক ঢাল ফিট করুন
Clean exported tables|রপ্তানি করা টেবিল পরিষ্কার করুন
Validate a property predictor|ধর্মের পূর্বাভাস যাচাই করুন
Fit a neural model|নিউরাল মডেল ফিট করুন
Predict from micrographs|মাইক্রোগ্রাফ থেকে পূর্বাভাস
Extract composition features|সংযুতি থেকে বৈশিষ্ট্য নিন
Graph models for crystals|স্ফটিকের গ্রাফ মডেল
Signal analysis|সংকেত বিশ্লেষণ
Fit experimental curves|পরীক্ষার রেখা ফিট করুন
Numerical diffusion model|বিসরণের সংখ্যাগত মডেল
Communication between solver processes|সলভারের প্রসেসগুলোর মধ্যে তথ্য বিনিময়
Shared-memory loops|একই মেমরিতে সমান্তরাল কাজ
Queue jobs on a cluster|ক্লাস্টারে কাজ জমা দিন
Accelerate supported kernels on NVIDIA GPUs|NVIDIA GPU-তে সমর্থিত গণনা দ্রুত করুন
Draw publication figures|গবেষণাপত্রের গ্রাফ আঁকুন`.split('\n')

const steps=['Understand the software|পরিচিতি','Installation & setup|ইনস্টলেশন','Key concepts|মূল ধারণা','Inputs & controls|ইনপুট ও নিয়ন্ত্রণ','Your first project|প্রথম প্রকল্প','Design your study|নিজের গবেষণার পরিকল্পনা','AI & repository checks|এআই ও কোড যাচাই','Run & troubleshoot|গণনা ও সমস্যা সমাধান','Read the output|ফলাফল পড়ুন','Visualize & inspect|দেখুন ও বিশ্লেষণ করুন','Python / OriginPro|পাইথন ও অরিজিনপ্রো','Complete workflow|পুরো কাজের ধাপ','Further learning|আরও জানুন']
steps.push('Check your result|ফল যাচাই করুন')
const ver={'lammps':'22 Jul 2025 Update 4 · serial + MPI × 2','gromacs':'2025.2 · CPU','ase':'3.30.0','pymatgen':'2026.10.24','pycalphad':'0.13.0',python:'Python 3.12 · pandas 3.1.2 · Matplotlib 3.11.2'}
const tips=[
'Use the same atomic dataset, cell and functional. Refine one grid at a time. Compare energy per atom, forces and occupations.|পরমাণুর ডেটা, কোষ ও ফাংশনাল স্থির রাখুন। একবারে একটি গ্রিড ঘন করুন। পরমাণুপিছু শক্তি, বল ও দখলসংখ্যা তুলনা করুন।',
'Check units, box size and model parameters before choosing a timestep. Test a shorter step at equal physical duration.|সময় ধাপ ঠিক করার আগে একক, বাক্সের আকার ও মডেলের মান দেখুন। একই সময়ের জন্য ছোট ধাপে চালান।',
'Set pressure and the composition basis. Reserve one component as balance. Suppressing a phase can create a metastable result.|চাপ ও সংযুতির একক ঠিক করুন। শেষ মৌলের পরিমাণ বাকি অংশ থেকে নিন। দশা বাদ দিলে মেটাস্টেবল ফল আসতে পারে।',
'Geometry defines the scale. Assign a material to every domain, specify loads and supports, then mesh. Verify reactions before reading peaks.|আকার দেখে প্রতিটি অঞ্চলে ম্যাটেরিয়ালস দিন। বল ও বাধা ঠিক করে মেশ করুন। সর্বোচ্চ মান পড়ার আগে প্রতিক্রিয়া বল যাচাই করুন।',
'Check cell vectors, coordinate convention, species and site count. A fractional coordinate scales with the cell.|কোষের ভেক্টর, স্থানাঙ্কের ধরন, মৌল ও সংখ্যা মিলিয়ে নিন। ভগ্নাংশের স্থানাঙ্ক কোষের সঙ্গে বদলায়।',
'Check lengths and periodicity. Display duplicates at boundaries can inflate manual counts.|দৈর্ঘ্য ও পর্যায়বৃত্ততা মিলিয়ে নিন। প্রান্তের প্রতিলিপি গুনলে সংখ্যা বেশি দেখাবে।',
'Set layer order, thickness, doping, defects and contacts. Doubling thickness affects both absorption and transport.|স্তরের ক্রম, পুরুত্ব, ডোপিং, ত্রুটি ও সংযোগ দিন। পুরুত্ব বাড়লে শোষণ ও পরিবহন দুটিই বদলায়।',
'Check column names, missing values and units. Percent strain must be divided by 100 before computing modulus.|কলামের নাম, খালি ঘর ও একক মিলিয়ে নিন। মডুলাস গণনার আগে শতকরা বিকৃতিকে ১০০ দিয়ে ভাগ করুন।']
const analysis=[
'For convergence plot cutoff against energy per atom. For DOS run a denser mesh and align the energy reference. A band path alone cannot supply a reliable DOS.|কাটঅফের বিপরীতে পরমাণুপিছু শক্তি আঁকুন। DOS-এর জন্য ঘন গ্রিডে শক্তির রেফারেন্স মেলান। শুধু ব্যান্ডের পথ যথেষ্ট নয়।',
'Plot temperature over time. For long diffusive trajectories use unwrapped positions. In isotropic 3D, divide the late linear MSD slope by six for D. Do not fit the initial ballistic region.|সময়ের বিপরীতে তাপমাত্রা আঁকুন। দীর্ঘ ট্র্যাজেক্টরিতে সীমানা পেরোনো অবস্থান ঠিক করে নিন। সমদিকীয় ত্রিমাত্রিক বিসরণে পরের রৈখিক MSD ঢালকে ৬ দিয়ে ভাগ করলে D মেলে।',
'Plot phase fraction against temperature at fixed composition. Fractions on the same basis should sum to one. For a single phase inspect G versus composition instead.|একই সংযুতিতে তাপমাত্রার সঙ্গে দশার ভগ্নাংশ দেখুন। এক ভিত্তিতে যোগফল এক হয়। এক দশায় সংযুতির বিপরীতে G দেখুন।',
'Export displacement and reaction force by increment. Divide by gauge length and initial area respectively to obtain engineering strain and stress for a tensile test.|প্রতি ধাপের সরণ ও প্রতিক্রিয়া বল নিন। টান পরীক্ষায় যথাক্রমে প্রাথমিক গেজ দৈর্ঘ্য ও ক্ষেত্রফল দিয়ে ভাগ করে বিকৃতি ও পীড়ন পান।',
'Plot neighbour distances or energy per atom against lattice spacing where energies are available. Keep the calculator fixed.|জালক দূরত্বের বিপরীতে প্রতিবেশীর দূরত্ব বা শক্তি থাকলে পরমাণুপিছু শক্তি আঁকুন। ক্যালকুলেটর অপরিবর্তিত রাখুন।',
'Compare the same neighbour cutoff across structures. Plot counts by frame or distances by shell.|একই দূরত্বে প্রতিবেশী তুলনা করুন। ফ্রেম অনুযায়ী সংখ্যা বা স্তর অনুযায়ী দূরত্ব দেখুন।',
'Plot current density against voltage. Find the greatest delivered power density using the sign convention of the export.|ভোল্টেজের বিপরীতে কারেন্ট ঘনত্ব আঁকুন। রপ্তানির চিহ্নের নিয়ম মেনে সর্বোচ্চ সরবরাহ করা ক্ষমতাঘনত্ব বের করুন।',
'Fit stress against dimensionless strain in the linear region. Inspect residuals and report the fit interval and uncertainty.|রৈখিক অংশে এককহীন বিকৃতির বিপরীতে পীড়ন ফিট করুন। অবশিষ্ট ত্রুটি, সীমা ও অনিশ্চয়তা জানান।']
const lineRules=[
[/^units/,'Choose reduced units. Changing this affects all numeric inputs.|এককের ধরন ঠিক করে। বদলালে সব মান যাচাই করুন।'],
[/^lattice/,'FCC lattice at the specified reduced number density.|নির্দিষ্ট সংখ্যাঘনত্বে FCC জালক।'],
[/^region/,'Define box bounds in lattice units. Larger bounds create more sites.|জালকের এককে সীমানা। বাড়ালে পরমাণু বাড়ে।'],
[/^create_box/,'Reserve one atom type inside the region.|বাক্সে এক ধরনের পরমাণুর জায়গা রাখে।'],
[/^create_atoms/,'Fill lattice sites with type 1.|জালকের স্থানে টাইপ ১ বসায়।'],
[/^mass/,'Set inertia for type 1.|টাইপ ১-এর ভর নির্ধারণ করে।'],
[/^pair_style/,'Choose truncated Lennard-Jones with cutoff 2.5.|২.৫ দূরত্বের সীমায় Lennard-Jones নেয়।'],
[/^pair_coeff/,'Type pair 1–1 uses unit epsilon and sigma.|একই ধরনের জোড়ায় এপসিলন ও সিগমা এক।'],
[/^velocity/,'Initialize velocities at reduced T = 1 with a random seed.|সিড দিয়ে প্রাথমিক বেগ তৈরি করে।'],
[/^fix /,'Integrate at fixed volume with an NVT thermostat. Last value sets damping time.|NVT দিয়ে গতি হিসাব করে। শেষ মানটি তাপমাত্রা নিয়ন্ত্রণের সময়মাত্রা।'],
[/^thermo/,'Print quantities every 100 steps.|১০০ ধাপ পরপর তথ্য লেখে।'],
[/^dump/,'Save ID, type and coordinates for OVITO.|OVITO-র জন্য আইডি, ধরন ও অবস্থান রাখে।'],
[/^run/,'Advance the system by the requested number of steps.|নির্দিষ্ট ধাপ পর্যন্ত চালায়।'],
[/gmx grompp/,'Compile the selected settings, structure and topology. Stop on warnings.|সেটিং, গঠন ও টপোলজি থেকে রান ফাইল তৈরি করে। সতর্কতা দেখুন।'],
[/gmx mdrun/,'Run the matching TPR on one thread.|এক থ্রেডে নির্দিষ্ট TPR চালায়।'],
[/gmx solvate/,'Fill the box with water and update molecule counts.|বাক্সে পানি ভরে অণুর সংখ্যা হালনাগাদ করে।'],
[/gmx energy/,'Extract temperature from binary records.|বাইনারি রেকর্ড থেকে তাপমাত্রা নেয়।'],
[/^#include/,'Include parameters from the installed force field.|ফোর্স ফিল্ড থেকে মান নেয়।'],
[/^#|^\$/,'Read this note before using the model.|মডেল ব্যবহারের আগে এই মন্তব্য পড়ুন।'],
[/^(from|import)/,'Load the library used later.|প্রয়োজনীয় লাইব্রেরি আনে।'],
[/plot|plt\./,'Build or save the labelled graph.|গ্রাফ তৈরি করে বা সংরক্ষণ করে।'],
[/read_csv|from_file|open\(/,'Read local data. Match the filename and column format.|স্থানীয় ফাইল পড়ে। নাম ও কলাম মিলিয়ে নিন।'],
[/^print/,'Report the calculated quantity to the terminal.|ফল টার্মিনালে দেখায়।'],
[/^for /,'Repeat the calculation for each entry.|প্রতিটি মানের জন্য কাজটি করে।'],
[/supercell|remove_sites/,'Edit periodic site count. Check the new cell before export.|পর্যায়বৃত্ত গঠনের পরমাণুর সংখ্যা বদলায়।'],
[/cutoff|ecut|ENCUT|cut_off/i,'Grid or basis resolution. Check units and convergence.|গ্রিড বা বেসিসের সূক্ষ্মতা। একক ও কনভার্জেন্স দেখুন।'],
[/kpoint|K_POINTS|ngkpt|kgrid/i,'Choose reciprocal space sampling.|বিপরীত জালকে নমুনা ঠিক করে।'],
[/^dt|nsteps|integrator/,'Choose the update rule or duration for this segment.|এই পর্বের পদ্ধতি বা সময় নির্ধারণ করে।']]
function inspectLine(name,i,r){
if(name==='in.pull')return l(['Build the periodic FCC crystal and prepare the log and dump.|পর্যায়বৃত্ত FCC জালক, লগ ও ডাম্প প্রস্তুত করুন।','Every step, increase x at a constant engineering strain rate and move sites with the box.|প্রতি ধাপে নির্দিষ্ট হারে x বাড়ান এবং বাক্সের সঙ্গে পরমাণু সরান।','1000 × 0.005 × 0.004 = 0.02 strain.|১০০০ × ০.০০৫ × ০.০০৪ = ০.০২ বিকৃতি।'][i])
if(name==='Run')return t('Run this in the folder containing all required inputs. Check your local executable name.','সব ইনপুট ফাইলের ফোল্ডারে চালান। আপনার সিস্টেমের executable-এর নাম মিলিয়ে নিন।')
if(['Terminal','MPI'].includes(name))return t('Run from the extracted folder. -in selects the input script.','ফোল্ডারটি খুলে চালান। -in দিয়ে ইনপুট ফাইল বাছাই করা হয়।')
const keyed={
'water.sh':`Stop on errors or unset variables.|ত্রুটি বা অনির্ধারিত চলকে থামুন।
Start writing a topology in this empty folder.|খালি ফোল্ডারে টপোলজি লেখা শুরু।
Load OPLS atom and interaction definitions.|OPLS পরমাণু ও মিথস্ক্রিয়ার তথ্য নিন।
Add the compatible SPC/E water molecule.|সামঞ্জস্যপূর্ণ SPC/E পানির মডেল নিন।
Introduce the system title.|সিস্টেমের নামের অংশ।
Name this system.|সিস্টেমটির নাম।
Reserve molecule counts for solvate.|solvate অণুর সংখ্যা লিখবে।
Finish the topology file.|টপোলজি ফাইল শেষ।
Fill the box and update the water count.|বাক্সে পানি ভরে অণুর সংখ্যা লিখুন।
Start minimization settings.|শক্তি কমানোর সেটিং শুরু।
Use steepest descent along the forces.|বলের দিকে শক্তি কমান।
Stop below this maximum force in kJ/mol/nm.|সর্বোচ্চ বল এই মানের নিচে গেলে থামুন।
Cap the number of minimization steps.|ধাপের ঊর্ধ্বসীমা।
Use particle mesh Ewald for electrostatics.|তড়িৎ বলের জন্য PME নিন।
Specify the direct Coulomb cutoff in nm.|সরাসরি কুলম্ব গণনার সীমা nm এককে।
Specify the van der Waals cutoff in nm.|ভ্যান ডার ওয়ালস বলের সীমা nm এককে।
End the minimization input.|শক্তি কমানোর ইনপুট শেষ।
Build the first run from water coordinates.|পানির স্থানাঙ্ক থেকে প্রথম রান তৈরি।
Minimize and write em.gro and em.log.|শক্তি কমিয়ে গঠন ও লগ রাখুন।
Start fixed-volume dynamics settings.|স্থির আয়তনে গতির সেটিং শুরু।
Choose leapfrog molecular dynamics.|লিপফ্রগ পদ্ধতি নিন।
Advance 0.002 ps per step.|প্রতি ধাপে ০.০০২ ps এগোন।
1000 steps cover 2 ps.|১০০০ ধাপে ২ ps।
Keep PME for the MD segment.|গতির জন্যও PME রাখুন।
Match the electrostatic cutoff.|তড়িৎ বলের সীমা মিলিয়ে নিন।
Match the dispersion cutoff.|বিচ্ছুরণ বলের সীমা মিলিয়ে নিন।
Regulate temperature by stochastic velocity rescaling.|বেগ পুনর্বিন্যাস করে তাপমাত্রা নিয়ন্ত্রণ করুন।
Couple all water as one group.|সব পানিকে এক দলে নিন।
Set thermostat time scale in ps.|থার্মোস্ট্যাটের সময়মাত্রা ps এককে।
Target 300 K on average.|গড় লক্ষ্য ৩০০ K।
Generate initial velocities only for this segment.|শুধু এই পর্বে নতুন বেগ তৈরি।
Sample velocities at 300 K.|৩০০ K ধরে বেগ নিন।
Fix the initial velocity seed.|প্রাথমিক বেগের সিড ঠিক করুন।
Save compressed coordinates every 100 steps.|প্রতি ১০০ ধাপে স্থানাঙ্ক রাখুন।
Write energy records every 100 steps.|প্রতি ১০০ ধাপে শক্তি রাখুন।
Finish the MDP file.|MDP ফাইল শেষ।
Start from the minimized coordinates.|শক্তি কমানো গঠন থেকে শুরু।
Run the short NVT preparation.|ছোট NVT প্রস্তুতি চালান।
Reuse velocities in the next segment.|পরের পর্বে পুরোনো বেগ নিন।
Continue constraints from the previous state.|আগের অবস্থা থেকে বাধা বজায় রাখুন।
Read coordinates and velocities from the NVT checkpoint.|NVT চেকপয়েন্ট থেকে অবস্থান ও বেগ পড়ুন।
Record a short sample after preparation.|প্রস্তুতির পর ছোট নমুনা নিন।
Extract the temperature series in K.|তাপমাত্রার ধারা কেলভিনে নিন।`,
'trace.py':`Import plotting functions.|গ্রাফের ফাংশন নিন।
Create paired lists.|দুটি খালি তালিকা নিন।
Open this exercise’s log.|এই অনুশীলনের লগ খুলুন।
Read one line at a time.|একটি করে লাইন পড়ুন।
Split into whitespace-separated fields.|ফাঁক দিয়ে কলাম ভাগ করুন।
Select this demo’s six-column numeric records only.|এই উদাহরণের ছয় কলামের রেকর্ড নিন।
Keep step numbers.|ধাপের সংখ্যা রাখুন।
Keep reduced temperatures.|এককহীন তাপমাত্রা রাখুন।
Connect samples with markers.|বিন্দু যোগ করুন।
Label the horizontal axis.|অনুভূমিক অক্ষের নাম।
Label the temperature scale.|তাপমাত্রার স্কেল দেখান।
Export the image.|ছবি সংরক্ষণ করুন।`,
'stress.py':`Read tabular data with pandas.|সারণি পড়তে pandas নিন।
Load Matplotlib.|গ্রাফের জন্য Matplotlib নিন।
Drop incomplete rows and order by strain.|অসম্পূর্ণ সারি বাদ দিয়ে বিকৃতি অনুসারে সাজান।
Evaluate the endpoint ratio for this synthetic line through zero.|এই মূলবিন্দুগামী রেখার শেষ বিন্দুতে অনুপাত নিন।
Plot stress against strain.|বিকৃতির বিপরীতে পীড়ন আঁকুন।
Label the pressure unit.|পীড়নের একক দেখান।
Write stress.png to this folder.|এই ফোল্ডারে ছবি রাখুন।`,
'phase.py':`Load the database reader, solver and variables.|ডেটাবেস পাঠক, সলভার ও চলক নিন।
Read the ideal phase model.|আদর্শ দশার মডেল পড়ুন।
Allow only MIX and Al and Ni.|শুধু MIX দশায় Al ও Ni নিন।
Set pressure, temperature, amount and Ni fraction.|চাপ, তাপমাত্রা, পরিমাণ ও Ni ভগ্নাংশ দিন।
Read molar Gibbs energy.|মোলার গিবস শক্তি পড়ুন।`,
'scan.py':`Load the crystal builder.|স্ফটিক তৈরির ফাংশন নিন।
Load the effective medium model.|EMT মডেল নিন।
Test three lattice constants in Å.|তিনটি জালক ধ্রুবক পরীক্ষা করুন।
Construct primitive FCC aluminium.|আদিম FCC অ্যালুমিনিয়াম কোষ বানান।
Attach the energy model.|শক্তির মডেল যোগ করুন।
Report lattice constant and eV per atom.|জালক ধ্রুবক ও পরমাণুপিছু শক্তি দেখান।`,
'vacancy.py':`Import the periodic structure class.|পর্যায়বৃত্ত গঠনের ক্লাস নিন।
Parse the four sites.|চারটি অবস্থান পড়ুন।
Replicate to 32 sites.|৩২টি অবস্থানে বাড়ান।
Delete the first site by index.|প্রথম অবস্থান বাদ দিন।
Verify 31 remain.|৩১টি আছে কি না দেখুন।
Export the vacancy geometry.|শূন্যস্থানসহ গঠনটি সংরক্ষণ করুন।`}
if(keyed[name])return l(keyed[name].split('\n')[i])
const rules=[
[/^&|^%|^\/$/,'Start or close an input section. Match the solver syntax.|ইনপুটের অংশ শুরু বা শেষ। সলভারের নিয়ম মেলান।'],
[/calculation=/,'Relax ions and define the working paths.|আয়ন শিথিল করুন ও কাজের পথ দিন।'],
[/ibrav/,'Choose FCC, length in bohr, two sites and cutoffs in Ry.|FCC, বোর এককে দৈর্ঘ্য, দুটি অবস্থান ও Ry এককে কাটঅফ।'],
[/^conv_thr|^EDIFF|^tolvrs/,'Tighten electronic convergence by reducing this value.|মান কমিয়ে ইলেকট্রনিক সমাধানের সহনসীমা কমান।'],
[/^ion_dynamics/,'BFGS updates the ionic coordinates.|BFGS আয়নের স্থানাঙ্ক বদলায়।'],
[/Si\.UPF|psp8/,'Supply the matching Si potential in this folder.|উপযুক্ত Si পটেনশিয়াল একই ফোল্ডারে নিন।'],
[/^ISMEAR|^SIGMA/,'Set occupation smearing method or width in eV.|দখলসংখ্যার স্মিয়ারিং পদ্ধতি বা প্রস্থ eV এককে।'],
[/^NSW/,'Zero ionic steps keeps coordinates fixed.|শূন্য ধাপে আয়নের স্থানাঙ্ক স্থির।'],
[/^PAO/,'Choose a double-zeta basis plus polarization.|পোলারাইজেশনসহ ডাবল জেটা বেসিস নিন।'],
[/^(xc|XC)/,'Use the selected exchange-correlation approximation.|এক্সচেঞ্জ ও করেলেশনের মডেল ঠিক করুন।'],
[/^_cell_length|^LatticeConstant/,'Cell size in Å.|কোষের দৈর্ঘ্য Å এককে।'],
[/^_cell_angle/,'Angle in degrees.|কোণ ডিগ্রি এককে।'],
[/^Al\d|^Si |^xred|^ATOMIC_POSITIONS/,'Fractional position in lattice coordinates.|জালক বরাবর ভগ্নাংশের স্থানাঙ্ক।'],
[/^ELEMENT|^CONSTITUENT|^PHASE|^TYPE/,'Declare elements and allowed phase constituents.|মৌল ও দশার অনুমোদিত উপাদান ঠিক করুন।'],
[/^PARAMETER/,'Assign a zero reference energy within the stated temperature range.|এই তাপমাত্রার সীমায় রেফারেন্স শক্তি শূন্য নিন।']]
let field=rules.concat(lineRules).find(([re])=>re.test(r))
if(field)return l(field[1])
if(name==='KPOINTS')return l(['Mesh title|গ্রিডের নাম','Automatic generation|স্বয়ংক্রিয় গ্রিড','Gamma-centred grid|গামা কেন্দ্রীক গ্রিড','Divisions along three axes|তিন অক্ষে বিভাজন','No additional shift|বাড়তি সরণ নেই'][i])
if(name==='POSCAR')return l(['Cell title|কোষের নাম','Lattice scale in Å|জালকের স্কেল','Lattice vector a|জালক ভেক্টর a','Lattice vector b|জালক ভেক্টর b','Lattice vector c|জালক ভেক্টর c','Species|মৌল','Site count|পরমাণুর সংখ্যা','Fractional coordinates|ভগ্নাংশের স্থানাঙ্ক','First site|প্রথম অবস্থান','Second site|দ্বিতীয় অবস্থান'][i])
if(name==='load.csv')return t('Dimensionless strain and its paired stress in MPa.','এককহীন বিকৃতি এবং সংশ্লিষ্ট পীড়ন MPa এককে।')
return r+' · '+l(tips[a.g])
}

function snippet(f,code,txt=false){
 const rows=code.split('\n')
 return '<div class="code"><div class="row">'+mark(e(f))+(files[f]?.trim().split('\n').length>8?mark(t('Excerpt only','আংশিক')):btn(t('Copy','কপি'),'copy',0))+'</div><pre>'+rows.map((r,i)=>'<button type="button" data-line="'+i+'"><i aria-hidden="true">'+num(i+1)+'</i><code>'+e(r).replace(/^(\s*)(\S+)/,'$1<strong>$2</strong>').replace(/\b(\d+(?:\.\d+)?)\b/g,'<u>$1</u>')+'</code></button>').join('')+'</pre><p aria-live="polite">'+t('Select a line to inspect it.','ব্যাখ্যার জন্য লাইন বাছুন।')+'</p></div>'
}
const download=f=>'<a download href="assets/lab113/'+f+'">↓ '+f+'</a>'
const navGuide=()=>'<nav class="row">'+link('computational.html#major',t('← Computational Hub','← কম্পিউটেশনাল হাব'))+select('switch',t('Software','সফটওয়্যার'),ids.map(k=>[k,D[k].name]),id)+'</nav>'
function welcome(){
 const v=a.info,i=ids.indexOf(id)
 lead.innerHTML='<div>'+mark(pair125(...cat[a.g].split('|').map(z=>num(i+1)+'　/　'+z)))+'<h1>'+a.name+'</h1>'+(a.name===a.full?'':'<strong>'+a.full+'</strong>')+p(pair125(a.description.en,a.description.bn))+wrap(mark(pair125(a.type,wording125[a.type]||a.type))+mark(dual125([0,1,3].includes(a.g)?'Advanced|উচ্চতর':[5,7].includes(a.g)?'Beginner|প্রাথমিক':'Intermediate|মধ্যবর্তী'))+mark(pair125(v[0],wording125[v[0]]||v[0])),'row')+wrap('<a class="cta" href="#module-1">'+pair125('Start learning','শেখা শুরু করুন')+' →</a>'+link('#module-5',pair125('First project','প্রথম প্রকল্প'))+savedPath(),'row jump116')+'</div>'+logo(id)
 view.innerHTML=navGuide()+'<section class="brief116"><div>'+mark(t('Research question','গবেষণার প্রশ্ন'))+h(l(studyQuestions[i]))+p(l(observe116[i]))+link('#module-5',label125(v[3]))+'</div>'+art(a.g)+'</section>'+wrap([['Key capabilities|কী করা যায়',method125(a)+' · '+label125(v[1]),4],['Setup|যা লাগবে',label125(v[2]),2],['Limitations|সীমাবদ্ধতা',v[10+Number(bn)],1]].map(([title,text,n])=>'<article><h3>'+l(title)+'</h3>'+p(text)+link('#module-'+n,l(steps[n-1]))+'</article>').join(''),'facts116')+'<section>'+h(t('Learning <em>path</em>','<em>পাঠের</em> ধাপ'))+wrap([[1,3,'Foundations|ভিত্তি'],[4,7,'Build a model|মডেল তৈরি'],[8,11,'Run & analyse|গণনা ও বিশ্লেষণ'],[12,14,'Review|পর্যালোচনা']].map(([x,y,label])=>'<div>'+mark(l(label))+steps.slice(x-1,y).map((s,j)=>'<a href="#module-'+(x+j)+'"><span>'+num(x+j)+'</span>'+l(s)+'</a>').join('')+'</div>').join(''),'path116')+'</section><section>'+h(t('Useful links','প্রয়োজনীয় লিংক'))+resources(a)+'</section>'
}
function setup(){
 const v=a.info,py=v[0]==='Python',gui=v[0]==='GUI'
 return chart([label125(v[2]),l(setup113[ids.indexOf(id)]),label125(a.type)+' · '+(a.links[2]?link(a.links[2],t('Installation','ইনস্টলেশন')):resources(a)),py?t('Create a virtual environment with python -m venv lab. Use lab/Scripts/python.exe on Windows or lab/bin/python on Linux and macOS in place of python below.','python -m venv lab দিয়ে আলাদা পরিবেশ তৈরি করুন। নিচে python-এর বদলে Windows-এ lab/Scripts/python.exe আর Linux বা macOS-এ lab/bin/python দিন।'):gui?t('Choose your supported OS and edition. Install from the vendor. Connect the campus licence if required and open the project workspace.','সমর্থিত সিস্টেম ও সংস্করণ নিন। নির্মাতার প্যাকেজ ইনস্টল করে প্রয়োজনে প্রতিষ্ঠানের লাইসেন্স যুক্ত করুন। প্রকল্পের উইন্ডো খুলুন।'):t('Use the project binary or cluster module. For a source build follow the listed compiler and library requirements. Use WSL only where a Linux build is supported.','প্রকল্পের বাইনারি বা ক্লাস্টার মডিউল নিন। নিজে তৈরি করলে নির্দেশিকার কম্পাইলার ও লাইব্রেরি নিন। Linux সমর্থিত হলেই WSL-এর কথা ভাবুন।'),py?'python -m pip install '+(id==='python'?'pandas matplotlib':id):gui?v[5]:v[5].split(' ')[0]+' · '+t('Check the executable in PATH and run the smallest supplied example in its own folder.','PATH-এ প্রোগ্রামটি আছে কি না দেখে ছোট উদাহরণ আলাদা ফোল্ডারে চালান।'),t('Verify the first result','প্রথম ফল যাচাই করুন')+' · '+v[8+Number(bn)]])
}
function first(){
 if(id==='lammps')return tension()
 const v=a.info,k=v[4].split(' ').filter(Boolean)
 return mark(t('MI 360 teaching exercise','MI 360 অনুশীলন')+' · ')+mark(ver[id]?t('Run checked','চালিয়ে দেখা হয়েছে')+' · '+ver[id]:t('Guided exercise · not run here. Match the manual for your release.','অনুশীলনটি এখানে চালানো হয়নি। নিজের সংস্করণের নির্দেশিকা মেলান।'))+'<h3>'+label125(v[3])+'</h3>'+p(v[6+Number(bn)])+(a.g===0?p(t('Starting settings only. Match the potential to its functional and recommended cutoff. Obtain atom data separately.','শুরুর মান দেওয়া হয়েছে। পটেনশিয়ালের সঙ্গে ফাংশনাল ও কাটঅফ মেলান। পরমাণুর ডেটা আলাদা সংগ্রহ করুন।')+' '+({'quantum-espresso':link('https://www.quantum-espresso.org/pseudopotentials/','UPF'),vasp:link('https://www.vasp.at/wiki/index.php/POTCAR','POTCAR'),abinit:link('https://www.pseudo-dojo.org/','PSP8'),siesta:link('https://www.pseudo-dojo.org/','PSML') }[id]||'')):'')+wrap(k.map(download).join(''),'row')+(id==='lammps'?p(download('atoms.lammpstrj')+' · '+download('log.lammps')):'')+k.map(f=>files[f]?'<details name="code113"><summary>'+f+(files[f].trim().split('\n').length>8?t(' · Preview',' · নমুনা'):'')+'</summary>'+(files[f].trim().split('\n').length>8?snippet(f,files[f].trim().split('\n').slice(0,5).join('\n'))+p(t('Preview only. Download the complete file above to run.','শুধু প্রথম অংশ। চালাতে উপরের সম্পূর্ণ ফাইল ডাউনলোড করুন।')):snippet(f,files[f].trim()))+'</details>':'').join('')+(k.length&&v[0]!=='GUI'?snippet(t('Run','চালানোর নির্দেশ'),v[5]):p('<b>'+t('Run','চালান')+'</b> · '+e(v[5])))+p(v[8+Number(bn)])+p(v[10+Number(bn)])
}
const studyQuestions=[
'How small must the final forces be for the Si bond length to stop changing?|কত ছোট অবশিষ্ট বলে Si বন্ধনের দৈর্ঘ্য আর উল্লেখযোগ্যভাবে বদলায় না?',
'How sensitive is Si energy per atom to k-point spacing?|k-পয়েন্টের ব্যবধানে Si-এর পরমাণুপিছু শক্তি কতটা বদলায়?',
'Does the silicon total energy converge as the cutoff rises?|কাটঅফ বাড়ালে সিলিকনের মোট শক্তি কি স্থির হয়?',
'How does the basis size affect the energy of silicon?|বেসিসের আকারে সিলিকনের শক্তি কতটা বদলায়?',
'What changes when the numerical integration mesh is refined?|ইন্টিগ্রেশন গ্রিড ঘন হলে কী বদলায়?',
'How does axial stress change as the crystal stretches?|স্ফটিক টানলে অক্ষীয় পীড়ন কীভাবে বদলায়?',
'Does the mean water temperature stay near the thermostat target?|পানির গড় তাপমাত্রা কি নির্ধারিত মানের কাছে থাকে?',
'Which phases are stable at the chosen Cu content?|নির্দিষ্ট তামার পরিমাণে কোন দশা স্থিতিশীল?',
'How does copper content change the liquidus temperature?|তামার পরিমাণের সঙ্গে লিকুইডাস তাপমাত্রা কীভাবে বদলায়?',
'Where is ideal mixing most favourable at fixed temperature?|নির্দিষ্ট তাপমাত্রায় কোন সংযুতিতে আদর্শ মিশ্রণ সবচেয়ে অনুকূল?',
'Does the central stress match force divided by area?|দণ্ডের মাঝে পীড়ন কি বল ও ক্ষেত্রফলের অনুপাতের সমান?',
'Does doubling the extension double the reaction force?|প্রসারণ দ্বিগুণ করলে প্রতিক্রিয়া বলও কি দ্বিগুণ হয়?',
'What is the free-end displacement after heating?|তাপ দিলে মুক্ত প্রান্ত কতটা সরে?',
'How many neighbours remain next to a vacancy?|একটি শূন্যস্থানের পাশের পরমাণুর কতটি প্রতিবেশী থাকে?',
'Which trial lattice spacing gives the lowest EMT energy?|কোন জালক ব্যবধানে EMT শক্তি সবচেয়ে কম?',
'Is the vacancy preserved after exporting the structure?|ফাইল রপ্তানির পরও কি শূন্যস্থানটি থাকে?',
'How sensitive is the FCC count to the RMSD threshold?|RMSD সীমা বদলালে FCC সংখ্যা কতটা বদলায়?',
'Which distance isolates just the first coordination shell?|কোন দূরত্ব নিলে শুধু প্রথম প্রতিবেশী স্তরটি পাওয়া যায়?',
'How does temperature affect open-circuit voltage?|তাপমাত্রার সঙ্গে মুক্ত বর্তনীর ভোল্টেজ কীভাবে বদলায়?',
'What elastic modulus follows from the stress data?|পীড়নের তথ্য থেকে স্থিতিস্থাপকতার মডুলাস কত পাওয়া যায়?']
function planner(){
 const v=a.info,n=ids.indexOf(id)
 return '<form id="plan113">'+[t('Research question','গবেষণার প্রশ্ন'),t('Material and model','ম্যাটেরিয়ালস ও মডেল'),t('One variable and two settings','একটি চলক ও দুটি মান'),t('Conditions held fixed','অপরিবর্তিত শর্ত'),t('What would make this result trustworthy?','ফল নির্ভরযোগ্য কি না কীভাবে বুঝবেন?')].map((k,i)=>'<label>'+k+'<textarea rows="2" name="v'+i+'" required>'+e([l(studyQuestions[n]),label125(v[3]),'','',v[8+Number(bn)]][i])+'</textarea></label>').join('')+'<button class="cta" type="submit">'+t('Prepare my study plan','কাজের পরিকল্পনা তৈরি করুন')+'</button></form><div id="planResult" aria-live="polite"></div>'
}
root.addEventListener('submit',ev=>{
 if(ev.target.id!=='plan113')return
 ev.preventDefault()
 const data=Array.from(new FormData(ev.target).values()).map(s=>s.trim())
 if(!data.every(Boolean))return
 const v=a.info
 const prompt=['Objective: '+data[0], 'Model: '+data[1], 'Study: '+a.name+' [state version], '+a.method, 'Vary only: '+data[2], 'Hold fixed: '+data[3], 'I/O: '+v[1], 'Check: '+data[4], 'Ask for any missing units, boundary conditions, model parameters, access or dependencies. Explain the smallest input and a comparison plot. Cite official documentation. Never invent results.'].join('\n')
 $('#planResult').innerHTML=chart([e(data[0]),e(data[1]),e(method125(a)),e(data[2]),e(data[3]),e(label125(v[1])),e(data[4])])+snippet('AI prompt',prompt)
 aim($('#planResult'))
})

function lesson(){
 const g=a.g,v=a.info,b=Number(bn),pr=v[6+b],out=v[8+b],limit=v[10+b],title=label125(v[3]),file=label125(v[1]),cmd=e(v[5])
 const inspect=l(observe116[ids.indexOf(id)])
 const custom=id==='lammps'?snippet('in.pull',pullCode)+p(t('The included file sets the FCC lattice, LJ attraction and repulsion, and output. The timestep is 0.005. The strain rate is 0.004 per unit time.','সহায়ক ফাইলটি FCC জালক, LJ আকর্ষণ ও বিকর্ষণ এবং আউটপুট ঠিক করে। সময়ের ধাপ ০.০০৫। প্রতি একক সময়ে বিকৃতির হার ০.০০৪।'))+pullLinks(['tensile.zip']):id==='gromacs'?p(t('The water template supplies coordinates. The topology includes SPC/E constraints and parameters. Each MDP sets one stage. Use an NPT stage when density must relax at controlled pressure. Continue only after checking density and temperature.','পানির টেমপ্লেট থেকে স্থানাঙ্ক, টপোলজি থেকে SPC/E প্যারামিটার ও বাধা নিন। প্রতি MDP একটি পর্বের জন্য। নির্দিষ্ট চাপে ঘনত্ব স্থির করতে NPT পর্ব যোগ করুন। ঘনত্ব ও তাপমাত্রা দেখে এগোন।')):''
 const viz=['Compare the original and relaxed structures in VESTA after converting to CIF. Check forces alongside visible displacements.|CIF-এ রূপান্তর করে VESTA-তে আদি ও শিথিল গঠন দেখুন। সরণের সঙ্গে বল মিলিয়ে নিন।','Use the same box and particle identifiers across frames.|প্রতি ফ্রেমে একই কণার আইডি মেলান।','Label phase fields and check a tie line against equilibrium compositions.|দশা চিহ্নিত করে টাই লাইনের প্রান্তে সংযুতি মেলান।','Overlay the original and deformed mesh. Report the displacement scale and probe away from supports.|মূল ও বিকৃত মেশ একসঙ্গে দেখুন। সরণের স্কেল লিখুন ও বাধা থেকে দূরে মান নিন।','Compare original and modified cells in VESTA. For ASE inspect each trial spacing.|VESTA-তে দুই কোষ তুলনা করুন। ASE-তে প্রতি দূরত্ব দেখুন।','Inspect neighbours with fixed display settings.|একই সেটিংয়ে প্রতিবেশী দেখুন।','Overlay illuminated curves on the same axes. Change only one layer property for the next sweep.|একই অক্ষে আলোকিত অবস্থার গ্রাফ আঁকুন। পরের বার স্তরের একটি ধর্ম বদলান।','Show markers for actual rows and a separate line for any fit.|ডেটার বিন্দু ও ফিটের রেখা আলাদা রাখুন।']
 const recipe=[l(studyQuestions[ids.indexOf(id)]),title,method125(a),pr,file,t('Verify input units and source data.','ইনপুটের একক ও উৎস যাচাই করুন।'),cmd,out,l(viz[g]),(id==='lammps'?inspect:l(analysis[g])),limit,t('Report settings, uncertainty and comparison with a reference.','সেটিং, অনিশ্চয়তা ও রেফারেন্সের সঙ্গে তুলনা লিখুন।')]
 const gl=id==='ovito'?modifiers:terms[g]+(id==='lammps'?'\n'+potentials+'\nDump / log|Dump stores snapshots, log records the thermodynamic history. A data file initializes a system.|ডাম্পে পরমাণুর ফ্রেম, লগে তাপগতীয় ইতিহাস আর ডেটা ফাইলে প্রাথমিক গঠন থাকে।':id==='gromacs'?'\nTopology / MDP|Topology defines molecules and includes force-field data. MDP chooses the numerical experiment. grompp checks their consistency with the coordinates.|টপোলজি অণুর গঠন ও বলের তথ্য দেয়। MDP গণনার ধরন ঠিক করে। grompp স্থানাঙ্কের সঙ্গে মিল দেখে।':'')
 const body=[
 ()=>p(a.full)+p(desc(a))+p(l(focus[g]))+h(l(studyQuestions[ids.indexOf(id)]))+p(pr)+p(limit),
 setup,()=>glossary(gl),
 ()=>mark(file)+p(l(tips[g]))+p(pr)+custom+p(t('These controls apply to this exercise. Defaults and required fields vary by model.','নিয়ন্ত্রণগুলো এই অনুশীলনের জন্য। মডেলভেদে ডিফল্ট মান ও প্রয়োজনীয় ইনপুট বদলায়।')),
 first,
 ()=>p(t('Replace the example with one measurable question. Choose a baseline and a second case that changes just one quantity.','উদাহরণের জায়গায় এমন একটি প্রশ্ন নিন যার ফল মাপা যায়। একটি মূল মডেল ও একটি মাত্র মান বদলানো আরেকটি মডেল নিন।'))+planner()+p((id==='lammps'?inspect:l(analysis[g]))),
 ()=>p(t('Replace the brackets first. Verify commands in the manual and reproduce a small baseline. When debugging share the first error, version and smallest non-private input.','আগে বন্ধনীর তথ্য পূরণ করুন। ম্যানুয়ালে কমান্ড মিলিয়ে ছোট উদাহরণ চালান। সমস্যা হলে প্রথম ত্রুটি, সংস্করণ ও গোপন তথ্যবিহীন ছোট ইনপুট দিন।'))+snippet(t('Prompt','এআইকে দেওয়ার নির্দেশনা'),`Help me reproduce ${title} in ${a.name} [version].\nObjective and target observable: [quantity, units]. Method: ${a.method}.\nSystem: [composition, geometry]. Model: [validated parameters and source].\nConstraints: [boundaries, temperature, pressure or applicable settings].\nInputs and outputs: ${file}. Explain every choice.\nAsk for missing information. Cite the manual and propose one validation check.\nSuggest an analysis and report limitations. Never invent data.`)+p(t('Search by software and example name. Read README, licence, release tag and linked paper. Check the source of parameters separately. Save the commit, input, environment and original output before editing.','সফটওয়্যার ও উদাহরণের নামে খুঁজুন। README, লাইসেন্স, রিলিজ ও গবেষণাপত্র পড়ুন। প্যারামিটারের উৎস যাচাই করুন। পরিবর্তনের আগে কমিট, ইনপুট, পরিবেশ ও মূল ফল রাখুন।'))+resources(a),
 ()=>id==='lammps'?sampleRun()+p(out):p(cmd)+p(pr)+p(t('Start on CPU unless the workflow specifies otherwise. GPU and MPI require compatible builds. Watch the first warning and last completed step. Compare with the serial result within numerical tolerance before scaling up.','বিশেষ নির্দেশ না থাকলে CPU দিয়ে শুরু করুন। GPU ও MPI-এর জন্য সমর্থিত সংস্করণ লাগে। প্রথম সতর্কতা ও শেষ ধাপ দেখুন। প্রসেস বাড়ানোর আগে এক প্রসেসের ফলের সঙ্গে নির্দিষ্ট সহনসীমায় মেলান।'))+p(out),
 ()=>mark(file)+p(out)+p(inspect)+types.filter(r=>r[0].toLowerCase()===id).map(r=>'<details name="files113"><summary>'+r[1]+'</summary>'+p(l(r[2]))+'</details>').join(''),
 ()=>p(l(viz[g]))+(['ovito','lammps'].includes(id)?p(tool('ovito')+' · '+t('Install Basic first. Import the trajectory, scrub time, add one modifier and inspect the data table before export. Pro adds features such as integrated Python scripting. Confirm availability for your edition.','প্রথমে Basic নিন। ট্র্যাজেক্টরি খুলে সময় বদলান। একটি মডিফায়ার যোগ করে সারণি দেখে রপ্তানি করুন। Pro-তে সরাসরি Python স্ক্রিপ্টের মতো বাড়তি সুবিধা আছে। সংস্করণ মিলিয়ে নিন।'))+download('atoms.lammpstrj')+glossary(modifiers):id==='gromacs'?p('VMD · md.gro → md.xtc · '+download('temperature.xvg')+' · '+download('md.gro')+' · '+download('md.xtc')):p(out))+p(limit),
 ()=>id==='lammps'?p(t('Read Step, Lx and Pxx from the log. Plot strain (%) against tensile stress with strain on X. In OriginPro import curve.csv as X,Y. In Python run plot.py with NumPy and Matplotlib.','লগ থেকে Step, Lx ও Pxx নিন। X অক্ষে বিকৃতি (%) ও Y অক্ষে টানজনিত পীড়ন রাখুন। OriginPro-তে curve.csv খুলুন বা NumPy ও Matplotlib দিয়ে plot.py চালান।'))+pullLinks(['curve.csv','plot.py'])+p(out):p((id==='lammps'?inspect:l(analysis[g])))+p(t('Export two columns with units. In pandas check missing rows and sort by X. Use Matplotlib for the plot and SciPy for fits. In OriginPro import the text, designate X and Y, plot points and inspect fit residuals. Compare repeat runs with error bars.','এককসহ দুই কলাম নিন। pandas-এ খালি ঘর দেখে X অনুসারে সাজান। Matplotlib-এ গ্রাফ ও SciPy-তে ফিট করুন। OriginPro-তে ফাইল খুলে X ও Y বেছে বিন্দু আঁকুন। ফিটের ত্রুটি দেখুন। একাধিক রানের ফল ত্রুটিসীমাসহ তুলনা করুন।'))+(['lammps','ovito'].includes(id)?wrap(download('trace.py')+'<a download href="assets/lab113/log.lammps">↓ log.lammps</a>','row'):'')+wrap(tool('python')+link('https://www.originlab.com/doc/Origin-Help','OriginPro'),'row'),
 ()=>chart(recipe),
 ()=>resources(a)+wrap(({lammps:[['https://docs.lammps.org/fix_deform.html','Fix deform'],['https://docs.lammps.org/pair_hybrid.html','Hybrid'],['https://docs.lammps.org/fix_nh.html','NVT / NPT']],ovito:[['https://www.ovito.org/docs/current/reference/pipelines/modifiers/index.html','Modifiers'],['https://www.ovito.org/about/ovito-pro/','Basic / Pro']], 'quantum-espresso':[['https://github.com/QEF/q-e/tree/develop/PW/examples','PW examples']]}[id]||[]).map(x=>link(...x)).join(''),'row')]
 body.push(check116);try{localStorage.setItem('mi116progress',JSON.stringify([id,section+1]))}catch{}
 lead.innerHTML='<div>'+mark(a.name+'　 /　'+t(num(section+1)+' of 14','১৪টির মধ্যে পাঠ '+(section+1).toLocaleString('bn-BD')))+'<h1>'+dual125(steps[section])+'</h1>'+p(pair125(v[3],wording125[v[3]]))+'</div>'+logo(id)
 view.innerHTML='<nav class="row"><a href="#welcome">← '+a.name+'</a>'+link('computational.html',t('Hub','হাব'))+'</nav>'+wrap(wrap(steps.map((s,i)=>({0:mark(t('Understand','বোঝা')),3:mark(t('Build','মডেল তৈরি')),5:mark(t('Investigate','অনুসন্ধান')),8:mark(t('Interpret','বিশ্লেষণ'))}[i]||'')+'<a href="#module-'+(i+1)+'" '+(section===i?'aria-current="step"':'')+'>'+num(i+1)+'　'+l(s)+'</a>').join(''),'rail')+'<article><div class="meter116" style="--pct:'+((section+1)/14*100)+'%"></div>'+select('chapter',t('Jump to a module','ধাপ বেছে নিন'),opts(steps),section)+body[section]()+([2,4,9,10].includes(section)?'<div id="experiment"></div>':'')+wrap('<a href="'+(section?'#module-'+section:'#welcome')+'">← '+t('Back','পেছনে')+'</a><a class="cta" href="'+(section<13?'#module-'+(section+2):'computational.html#major')+'">'+(section<13?t('Next','পরের ধাপ'):t('All tools','সব টুল'))+' →</a>','row pager')+'</article>','course')
 if($('#experiment'))stop=window.lab113($('#experiment'),id,g,t,trace)
}
function paint(){
 stop();stop=()=>{};bn=document.documentElement.lang==='bn'
 const m=location.hash.match(/^#module-(\d+)$/)
 if(a){if(m&&+m[1]>=1&&+m[1]<=14){section=+m[1]-1;lesson()}else welcome()}
 else{home()}
 document.title=(a?a.name:t('Computational Hub','কম্পিউটেশনাল হাব'))+' | MI 360'
}
function aim(el){el.scrollIntoView({block:'nearest',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'})}
root.addEventListener('click',async ev=>{
 if(ev.target.closest('a')?.hash===location.hash&&location.hash.startsWith('#minor-'))anchor()
 const q=ev.target.closest('button');if(!q)return;const z=q.dataset
 if('deck'in z){goDeck(q.getAttribute('aria-expanded')==='true'?-1:+z.deck);return}if('fold'in z){fold();return}if('clear'in z){filter=group=$('#query').value=$('#category').value='';directory();$('#query').focus();return}
 if('field'in z){setField(+z.field);return}
 if('goal'in z){chosen=+z.goal;answers[1]=chosen;if(!pane)desk();root.querySelectorAll('[data-goal]').forEach(b=>b.setAttribute('aria-pressed',b===q));recommend(false);aim($('#result'))}
 if('pane'in z){pane=+z.pane;root.querySelectorAll('[data-pane]').forEach(b=>b.setAttribute('aria-pressed',b===q));desk();aim($('#panel h3'))}
 if('file'in z){$('#filename').value=types[+z.file][1];decode(+z.file);aim($('#meaning'))}
 if('pipe'in z){flow=+z.pipe;desk();$('[data-pipe="'+flow+'"]').focus({preventScroll:true})}
 if('line'in z){
 const r=q.querySelector('code').textContent.trim(),parent=q.closest('.code'),rule=lineRules.find(([re])=>re.test(r))
 parent.querySelectorAll('pre button').forEach(b=>b.setAttribute('aria-pressed',b===q));parent.querySelector('p').textContent=inspectLine(parent.querySelector('small').textContent,+z.line,r)
 }
 if('copy'in z){
 const text=[...q.closest('.code').querySelectorAll('code')].map(x=>x.textContent).join('\n')
 try{await navigator.clipboard.writeText(text);q.textContent=t('Copied','কপি হয়েছে')}catch{let el=document.createElement('textarea');el.value=text;q.closest('.code').append(el);el.select();if(document.execCommand('copy')){q.textContent=t('Copied','কপি হয়েছে');el.remove()}}
 }
})
root.addEventListener('input',({target:x})=>{
 if(x.hasAttribute('data-trial')){let [u,v]=Array.from(root.querySelectorAll('[data-trial]'),n=>n.valueAsNumber);$('#delta116').textContent=Number.isFinite(u+v)?'Δ = '+Number((v-u).toPrecision(5))+(u?' · '+Number((100*(v-u)/Math.abs(u)).toPrecision(4))+'%':''):''}
 if(x.id==='query'){filter=x.value;directory()}
 if(x.id==='filename'){let s=x.value.toLowerCase().trim();if(s==='pull.lammpstrj')s='dump.lammpstrj';decode(types.findIndex(r=>s===r[1].toLowerCase()||r[1].startsWith('.')&&s.endsWith(r[1])||r[1]==='dump.lammpstrj'&&s.endsWith('.lammpstrj')))}
})
root.addEventListener('change',({target:x})=>{
 if(x.id==='topic116')setField(+x.value)
 if(x.id==='category'){group=x.value;directory()}
 if(x.id.startsWith('ans')){answers[+x.id.slice(-1)]=+x.value;recommend(true)}
 if(x.id.startsWith('pair')){pair[+x.id.slice(-1)]=x.value;compare()}
 if(x.id==='switch')location.href=D[x.value].url
 if(x.id==='chapter')location.hash='module-'+(+x.value+1)
})
function anchor(){
 if(a)return
 if(location.hash.startsWith('#minor-')&&M.flat().includes(location.hash.slice(7))){
 if(filter||group){filter=group=$('#query').value=$('#category').value='';directory()}
 const d=document.getElementById(location.hash.slice(1))
 d.open=true;d.querySelector('summary').focus({preventScroll:true});d.scrollIntoView({block:'start'});return
 }
 const match=location.hash.match(/^#deck\/([0-7])$/);openDeck(match?+match[1]:-1,!!match);if(match)return
 if(['#tools111','#research-route-guide'].includes(location.hash))return location.replace('methods113.html'+location.hash)
 const el=document.getElementById(['#files','#workflows'].includes(location.hash)?'desk':location.hash.slice(1))
 if(el)el.scrollIntoView()
}
window.addEventListener('hashchange',()=>{if(a){paint();window.scrollTo(0,0)}else if(['#files','#workflows'].includes(location.hash)){pane=0;desk();root.querySelectorAll('[data-pane]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.pane===pane));anchor()}else anchor()})
new MutationObserver(()=>{if(bn!==(document.documentElement.lang==='bn'))keep116()}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})
paint();anchor()
})()
