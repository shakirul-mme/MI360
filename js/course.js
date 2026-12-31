// Deterministic dendrite arrival ranks and colony orientations in a polished section.
function grains127(w,h,count){
 const N=w*h,rank=new Float32Array(N),grain=new Uint8Array(N),boundary=new Float32Array(N),band=new Float32Array(N),noise=new Float32Array(N)
 let seed=127
 const r=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const seeds=[]
 for(let i=0;i<count;i++){
  let x,y
  for(let j=0;j<40;j++){x=r()*w;y=r()*h;if(seeds.every(s=>(x-s.x)**2+(y-s.y)**2>0.37*N/count))break}
  const a=r()*6.283
  seeds.push({x,y,c:Math.cos(a),s:Math.sin(a),v:.86+.3*r(),delay:r()*.14})
 }
 for(let y=0,n=0;y<h;y++)for(let x=0;x<w;x++,n++){
  let X=x+h*.012*Math.sin(y*22/h+x*8/h),Y=y+h*.014*Math.cos(x*28/h-y*9/h)
  let best=9,second=9,arrival=9
  noise[n]=r()-.5
  for(let k=0;k<count;k++){
   const s=seeds[k],dx=(X-s.x)/h,dy=(Y-s.y)/h,d=(dx*dx+dy*dy)*s.v
   if(d<best){second=best;best=d;grain[n]=k;band[n]=(dx*s.c+dy*s.s)*s.v*24+.17*Math.sin(d*98+k)}
   else if(d<second)second=d
   if(d>.86)continue
   const a=Math.abs(dx*s.c+dy*s.s),b=Math.abs(dy*s.c-dx*s.s),u=Math.max(a,b),v=Math.min(a,b)
   const m=u*18+1.5*v+k*.7,branch=Math.min(v,Math.abs(m-Math.round(m))/18)
   arrival=Math.min(arrival,s.delay+s.v*(u+1.64*v+Math.min(5*v,branch*5))+.006*noise[n])
  }
  rank[n]=arrival;boundary[n]=Math.min(1,(second-best)*240)
 }
 const order=Uint32Array.from({length:N},(_,i)=>i).sort((a,b)=>rank[a]-rank[b])
 order.forEach((i,j)=>rank[i]=(j+.5)/N)
 return {rank,grain,boundary,band,noise}
}
(() => {
  const params = new URLSearchParams(location.search);
  const code = (params.get('code') || '').replace(/\s+/g, ' ').trim().toUpperCase();
  const $ = id => document.getElementById(id);
  const root = $('courseContent'), loading = $('courseLoading'), missing = $('courseNotFound');
  let course=null, guide=null, batchGuide=null, currentLang='en', activeLab=null, updateLab=null, selectedAnswer=null;
  try{currentLang=localStorage.getItem('mi360-language')==='bn'?'bn':'en';}catch(_){}
  if(currentLang==='bn'){document.body.classList.add('lang-bn');document.documentElement.lang='bn';document.querySelectorAll('[data-en][data-bn]').forEach(n=>n.textContent=n.dataset.bn);}
  const F=96485.33212, R=8.314462618, Q=1.602176634e-19;
  const fmt=(v,d=3)=>{if(!Number.isFinite(v))return 'Not defined';const a=Math.abs(v);return a!==0&&(a<0.001||a>=1e6)?v.toExponential(Math.max(0,d-1)):new Intl.NumberFormat(undefined,{maximumFractionDigits:d}).format(v);};
  const esc=s=>String(s??'');
  const findCourse=()=>{const data=window.MI360_COURSE_DATA;if(!data?.levels)throw Error('Course data not loaded');for(const level of data.levels){const c=level.courses.find(x=>x.code.toUpperCase()===code);if(c){c.levelLabel=level.label;return c;}}return null;};
  const sourceNames118={'Part-A: Energy Conversion':'ক অংশ · শক্তির রূপান্তর','Part-B: Energy Storage':'খ অংশ · শক্তি সঞ্চয়','Part-A: Engineering Alloys':'ক অংশ · প্রকৌশলে ব্যবহৃত সংকর ধাতু','Part-B: Materials Selection':'খ অংশ · ম্যাটেরিয়ালস নির্বাচন','Read the source':'মূল সূত্র পড়ুন',"U.S. Coast Guard: Report of Structural Failure of Inspected Vessel (1944)": "মার্কিন উপকূলরক্ষী বাহিনী · জাহাজের কাঠামো ভাঙার প্রতিবেদন (১৯৪৪)", "FAA: De Havilland DH-106 Comet 1 investigation": "এফএএ · ডি হ্যাভিল্যান্ড কমেট ১ দুর্ঘটনার তদন্ত", "Foundry sand permeability and heat transfer study": "ছাঁচের বালিতে গ্যাস চলাচল ও তাপ সঞ্চালন", "NPTEL: Gating system and design goals": "এনপিটিইএল · ধাতু প্রবেশের পথের নকশা", "TU Delft Open Solid State Notes: Debye model and phonons": "ডেলফট · ডিবাই মডেল ও ফোনন", "NPTEL: PN junction energy-band diagram in equilibrium": "এনপিটিইএল · সাম্যাবস্থায় পি-এন সংযোগের শক্তিচিত্র", "Utah State University: PN junctions": "ইউটা স্টেট বিশ্ববিদ্যালয় · পি-এন সংযোগ", "NPTEL: Ferromagnetic ordering and Curie temperature": "এনপিটিইএল · চৌম্বক বিন্যাস ও কুরি তাপমাত্রা", "American Galvanizers Association: hot-dip galvanizing process": "আমেরিকান গ্যালভানাইজার্স অ্যাসোসিয়েশন · গলিত দস্তায় ডুবিয়ে প্রলেপ", "Galvanizers Association of Australia: process and coating layers": "অস্ট্রেলীয় গ্যালভানাইজার্স অ্যাসোসিয়েশন · প্রলেপের স্তর", "University of Manitoba: parabolic oxidation kinetics": "ম্যানিটোবা বিশ্ববিদ্যালয় · পরাবৃত্তীয় জারণের গতিবিদ্যা", "NIST: Rate of oxidation of nonferrous metals": "নিস্ট · অলৌহ ধাতুর জারণের হার", "Introduction to Polymer Science: specific-volume method for Tg": "আপেক্ষিক আয়তন থেকে কাচান্তর তাপমাত্রা নির্ণয়", "MIT OCW · Polymer Engineering lecture notes": "এমআইটি · পলিমার প্রকৌশলের পাঠ", "MIT OCW · Polymer Physics": "এমআইটি · পলিমারের পদার্থবিজ্ঞান", "NPTEL · Processing of Polymers and Polymer Composites": "এনপিটিইএল · পলিমার ও পলিমারভিত্তিক যৌগিক পদার্থের প্রক্রিয়াকরণ", "NPTEL · Polymer Process Engineering": "এনপিটিইএল · পলিমার প্রক্রিয়া প্রকৌশল", "MIT OCW · Polymer Engineering": "এমআইটি · পলিমার প্রকৌশল", "NPTEL · Polymer Processing and Composites": "এনপিটিইএল · পলিমারের প্রক্রিয়াকরণ ও যৌগিক পদার্থ", "NPTEL · Polymer Composites": "এনপিটিইএল · পলিমারভিত্তিক যৌগিক পদার্থ", "Polymer Engineering · MIT OpenCourseWare": "পলিমার প্রকৌশল", "Massachusetts Institute of Technology": "ম্যাসাচুসেটস ইনস্টিটিউট অব টেকনোলজি", "Polymer Physics · MIT OpenCourseWare": "পলিমারের পদার্থবিজ্ঞান", "Processing of Polymers and Polymer Composites · NPTEL": "পলিমার ও পলিমারভিত্তিক যৌগিক পদার্থের প্রক্রিয়াকরণ", "NPTEL / IIT Roorkee": "এনপিটিইএল ও আইআইটি রুরকি", "Polymer Process Engineering · NPTEL": "পলিমার প্রক্রিয়া প্রকৌশল", "NPTEL": "এনপিটিইএল", "Cambridge · Steel microstructure guide": "কেমব্রিজ · ইস্পাতের অণুগঠন", "NPTEL · CCT and transformation concepts": "এনপিটিইএল · অবিচ্ছিন্ন শীতলীকরণে রূপান্তর", "Cambridge · TTT diagram": "কেমব্রিজ · সময় ও তাপমাত্রা অনুযায়ী রূপান্তরচিত্র", "NPTEL · TTT and CCT transformations": "এনপিটিইএল · স্থির ও পরিবর্তনশীল তাপমাত্রায় রূপান্তর", "Cambridge · Steel microstructures": "কেমব্রিজ · ইস্পাতের বিভিন্ন অণুগঠন", "Cambridge · Jominy test": "কেমব্রিজ · জোমিনি পরীক্ষা", "Illinois · Jominy test": "ইলিনয় · জোমিনি পরীক্ষা", "Cambridge · Transformation diagrams": "কেমব্রিজ · রূপান্তরচিত্র", "NPTEL · CCT and diffusion concepts": "এনপিটিইএল · শীতলীকরণ ও ব্যাপন", "NPTEL · Phase transformation resources": "এনপিটিইএল · দশা রূপান্তর", "NPTEL · Phase transformation and metallurgy": "এনপিটিইএল · দশা রূপান্তর ও ধাতুবিদ্যা", "The Jominy End-Quench Test": "এক প্রান্ত দ্রুত ঠান্ডা করার জোমিনি পরীক্ষা", "University of Cambridge · H.K.D.H. Bhadeshia": "কেমব্রিজ বিশ্ববিদ্যালয় · এইচ কে ডি এইচ ভাদেশিয়া", "Schematic TTT Diagram": "সময়-তাপমাত্রা-রূপান্তর চিত্র", "University of Cambridge": "কেমব্রিজ বিশ্ববিদ্যালয়", "Continuous Cooling Transformation": "অবিচ্ছিন্ন শীতলীকরণে রূপান্তর", "Steel Microstructure Guide": "ইস্পাতের অণুগঠন", "Jominy Test Overview": "জোমিনি পরীক্ষার পরিচিতি", "University of Illinois · Materials Testing and Inspection Lab": "ইলিনয় বিশ্ববিদ্যালয়ের ম্যাটেরিয়ালস পরীক্ষাগার", "AISI · Steel production routes": "এআইএসআই · ইস্পাত উৎপাদনের পদ্ধতি", "worldsteel · Raw materials": "ওয়ার্ল্ডস্টিল · কাঁচামাল", "European Commission · Iron and steel BAT": "ইউরোপীয় কমিশন · লোহা ও ইস্পাতের উৎপাদনকৌশল", "AISI · Steel production": "এআইএসআই · ইস্পাত উৎপাদন", "NPTEL · Steel Making course outline": "এনপিটিইএল · ইস্পাত উৎপাদনের পাঠ্যসূচি", "ArcelorMittal · Manufacturing and forming processes": "আর্সেলরমিত্তাল · উৎপাদন ও আকারদান", "NPTEL · Steel Making": "এনপিটিইএল · ইস্পাত উৎপাদন", "Steel Production": "ইস্পাত উৎপাদন", "American Iron and Steel Institute (AISI)": "আমেরিকান আয়রন অ্যান্ড স্টিল ইনস্টিটিউট", "Raw Materials": "কাঁচামাল", "worldsteel": "ওয়ার্ল্ডস্টিল", "Steel Making · Course Syllabus": "ইস্পাত উৎপাদন পাঠ্যসূচি", "Manufacturing and Forming Processes": "উৎপাদন ও আকারদান", "ArcelorMittal Steel Academy": "আর্সেলরমিত্তাল স্টিল একাডেমি", "Best Available Techniques for Iron and Steel Production": "লোহা ও ইস্পাত উৎপাদনের সেরা প্রচলিত কৌশল", "European Commission Joint Research Centre": "ইউরোপীয় কমিশনের যৌথ গবেষণাকেন্দ্র", "AMPP · Corrosion Basics": "এএমপিপি · ক্ষয়ের মূল ধারণা", "AMPP · Forms of Corrosion": "এএমপিপি · ক্ষয়ের ধরন", "NPTEL · Electrochemistry of Corrosion": "এনপিটিইএল · ক্ষয়ের তড়িৎরসায়ন", "NPTEL · Aqueous Corrosion and Its Control": "এনপিটিইএল · জলীয় মাধ্যমে ক্ষয় ও প্রতিকার", "NPTEL · Environmental Degradation of Materials": "এনপিটিইএল · পরিবেশের প্রভাবে অবক্ষয়", "Corrosion Basics": "ক্ষয়ের মূল ধারণা", "AMPP": "এএমপিপি", "Forms of Corrosion": "ক্ষয়ের ধরন", "Electrochemistry of Corrosion": "ক্ষয়ের তড়িৎরসায়ন", "Aqueous Corrosion and Its Control": "জলীয় মাধ্যমে ক্ষয় ও প্রতিকার", "Environmental Degradation of Materials": "পরিবেশের প্রভাবে অবক্ষয়", "MIT OCW · Transport Phenomena lecture notes": "এমআইটি · পরিবহন প্রক্রিয়া", "MIT OCW · Heat conduction, convection and radiation notes": "এমআইটি · তাপ পরিবহন, পরিচলন ও বিকিরণ", "MIT OCW · Heat conduction and finite-difference notes": "এমআইটি · তাপ পরিবহন ও সসীম পার্থক্য পদ্ধতি", "MIT OCW · Transient heat transfer and convection": "এমআইটি · সময়ের সঙ্গে তাপ সঞ্চালন ও পরিচলন", "MIT OCW · Heat transfer lecture notes": "এমআইটি · তাপ সঞ্চালন", "MIT OCW · Radiation and heat transfer notes": "এমআইটি · বিকিরণ ও তাপ সঞ্চালন", "MIT OCW · Diffusion notes": "এমআইটি · ব্যাপন", "Transport Phenomena in Materials Engineering": "ম্যাটেরিয়ালস ইঞ্জিনিয়ারিংয়ে পরিবহন প্রক্রিয়া", "MIT OpenCourseWare": "এমআইটির উন্মুক্ত পাঠ", "Lecture notes and study materials": "বক্তৃতার নোট ও পাঠসহায়িকা", "NIST · X-ray diffraction resources": "নিস্ট · এক্স রশ্মির অপবর্তন", "Bruker · X-ray diffractometers": "ব্রুকার · এক্স রশ্মির অপবর্তন মাপার যন্ত্র", "NIST · Materials science and engineering resources": "নিস্ট · ম্যাটেরিয়ালস সায়েন্স ও ইঞ্জিনিয়ারিং", "NIST · Materials science resources": "নিস্ট · ম্যাটেরিয়ালস সায়েন্স", "NIST · Materials characterization resources": "নিস্ট · পদার্থের বৈশিষ্ট্য নির্ণয়", "NIST Materials Science and Engineering": "নিস্টের ম্যাটেরিয়ালস সায়েন্স ও ইঞ্জিনিয়ারিং বিভাগ", "NIST": "নিস্ট", "X-ray diffraction resources": "এক্স রশ্মির অপবর্তন", "X-ray diffractometer technology": "এক্স রশ্মির অপবর্তন মাপার প্রযুক্তি", "Bruker": "ব্রুকার", "TWI · Welding and joining process classification": "ঝালাই ও জোড়ার শ্রেণিবিভাগ", "TWI · Joining process classification": "জোড়া লাগানোর পদ্ধতি", "TWI · Arc welding processes": "তড়িৎচাপ ঝালাই", "TWI · MIG welding": "নিষ্ক্রিয় গ্যাসে ধাতব তড়িৎদ্বার দিয়ে ঝালাই", "TWI · Friction welding and related processes": "ঘর্ষণ ঝালাই ও সংশ্লিষ্ট পদ্ধতি", "TWI · Resistance joining": "বৈদ্যুতিক রোধের সাহায্যে জোড়া", "TWI · What is the heat-affected zone?": "তাপপ্রভাবিত অঞ্চল কী?", "TWI · Welding defects and process knowledge": "ঝালাইয়ের ত্রুটি ও প্রক্রিয়া", "TWI · Welding process classification and selection": "ঝালাই পদ্ধতি নির্বাচন", "Welding and joining process classification": "ঝালাই ও জোড়ার শ্রেণিবিভাগ", "TWI": "টিডব্লিউআই", "Heat-affected zone explained": "তাপপ্রভাবিত অঞ্চলের ব্যাখ্যা", "Friction welding": "ঘর্ষণ ঝালাই", "MIG welding": "মিগ ঝালাই", "Materials Project · Methodology overview": "ম্যাটেরিয়ালস প্রজেক্ট · পদ্ধতির পরিচয়", "LAMMPS · Official documentation": "ল্যাম্পস · মূল নির্দেশিকা", "LAMMPS · Tutorials": "ল্যাম্পস · ব্যবহারিক পাঠ", "Materials Project · Materials methodology": "ম্যাটেরিয়ালস প্রজেক্ট · গবেষণাপদ্ধতি", "VASP Wiki · The VASP manual": "ভ্যাস্প · ব্যবহার নির্দেশিকা", "Materials Project · DFT methodology": "ম্যাটেরিয়ালস প্রজেক্ট · ঘনত্ব ফাংশনাল তত্ত্ব", "Materials Project · Calculation workflows": "ম্যাটেরিয়ালস প্রজেক্ট · গণনার ধাপ", "VASP Wiki · Manual": "ভ্যাস্প · নির্দেশিকা", "Materials Project methodology": "ম্যাটেরিয়ালস প্রজেক্টের গবেষণাপদ্ধতি", "Materials Project": "ম্যাটেরিয়ালস প্রজেক্ট", "Materials Project data workflows": "উপাত্ত ব্যবহারের ধাপ", "LAMMPS documentation": "ল্যাম্পসের নির্দেশিকা", "LAMMPS": "ল্যাম্পস", "LAMMPS tutorials": "ল্যাম্পসের ব্যবহারিক পাঠ", "ASE documentation": "এএসই নির্দেশিকা", "Atomic Simulation Environment": "অ্যাটমিক সিমুলেশন এনভায়রনমেন্ট", "DOE · Photovoltaics R&D": "সৌরবিদ্যুৎ গবেষণা ও উন্নয়ন", "NLR · Perovskite solar cells": "পেরোভস্কাইট সৌরকোষ", "NLR · Hydrogen and fuel-cell research": "হাইড্রোজেন ও জ্বালানি কোষ", "NLR · Electrical energy storage": "বৈদ্যুতিক শক্তি সঞ্চয়", "Photovoltaics research and development": "সৌরবিদ্যুৎ গবেষণা ও উন্নয়ন", "U.S. Department of Energy": "মার্কিন শক্তি বিভাগ", "Perovskite solar cells": "পেরোভস্কাইট সৌরকোষ", "National Laboratory of the Rockies": "ন্যাশনাল ল্যাবরেটরি অব দ্য রকিজ", "FDA · Nanotechnology fact sheet": "এফডিএ · ন্যানোপ্রযুক্তির তথ্যপত্র", "FDA · Nanotechnology guidance documents": "এফডিএ · ন্যানোপ্রযুক্তির নির্দেশিকা", "FDA · Nanotechnology research and characterization": "এফডিএ · ন্যানোপ্রযুক্তি গবেষণা ও বৈশিষ্ট্য নির্ণয়", "FDA · Nanotechnology guidance": "এফডিএ · ন্যানোপ্রযুক্তি নির্দেশনা", "FDA · ISO 10993-1 biological evaluation guidance": "এফডিএ · আইএসও ১০৯৯৩-১ অনুযায়ী জৈব মূল্যায়ন", "FDA · Nanotechnology and drug products": "এফডিএ · ন্যানোপ্রযুক্তি ও ওষুধ", "FDA · Nanotechnology research": "এফডিএ · ন্যানোপ্রযুক্তি গবেষণা", "FDA nanotechnology guidance documents": "ন্যানোপ্রযুক্তির নির্দেশিকা", "U.S. Food and Drug Administration": "মার্কিন খাদ্য ও ওষুধ প্রশাসন", "Biological evaluation of medical devices": "চিকিৎসা সরঞ্জামের জৈব মূল্যায়ন", "NIST · Nanotechnology research": "নিস্ট · ন্যানোপ্রযুক্তি গবেষণা", "NIST nanotechnology research": "ন্যানোপ্রযুক্তি গবেষণা", "National Institute of Standards and Technology": "মার্কিন জাতীয় মান ও প্রযুক্তি ইনস্টিটিউট", "Ashby · Material and process charts": "অ্যাশবি · পদার্থ ও প্রক্রিয়ার তুলনাচিত্র", "Ansys Granta EduPack": "অ্যানসিস গ্রান্টা এডুপ্যাক", "Material and process charts": "পদার্থ ও প্রক্রিয়ার তুলনাচিত্র", "Mike Ashby": "মাইক অ্যাশবি", "Ansys": "অ্যানসিস", "ASM International": "এএসএম ইন্টারন্যাশনাল", "TWI · Manufacturing and materials knowledge": "টিডব্লিউআই · উৎপাদন ও ম্যাটেরিয়ালস", "NIST · Manufacturing research": "নিস্ট · উৎপাদন গবেষণা", "NIST · Materials science": "নিস্ট · ম্যাটেরিয়ালস সায়েন্স", "NASA · Materials research in extreme environments": "নাসা · চরম পরিবেশে ম্যাটেরিয়ালস গবেষণা", "NASA Glenn Research Center": "নাসা গ্লেন গবেষণাকেন্দ্র", "NASA · Aerospace materials characteristics": "নাসা · বিমান ও মহাকাশযানে ব্যবহৃত পদার্থের বৈশিষ্ট্য", "NASA": "নাসা", "ASNT · What is NDT?": "অবিনাশী পরীক্ষা কী?", "PNNL · Guide to NDE techniques": "অবিনাশী মূল্যায়নের কৌশল", "ASNT · NDT methods": "অবিনাশী পরীক্ষার পদ্ধতি", "IAEA · Non-destructive testing": "আন্তর্জাতিক পরমাণু শক্তি সংস্থা · অবিনাশী পরীক্ষা", "NIST · Measurement science": "নিস্ট · পরিমাপবিজ্ঞান", "American Society for Nondestructive Testing": "আমেরিকান সোসাইটি ফর ননডেস্ট্রাকটিভ টেস্টিং", "Pacific Northwest National Laboratory": "প্যাসিফিক নর্থওয়েস্ট জাতীয় গবেষণাগার", "IAEA · Nondestructive testing": "অবিনাশী পরীক্ষা", "International Atomic Energy Agency": "আন্তর্জাতিক পরমাণু শক্তি সংস্থা", "USGS · Mineral resources": "মার্কিন ভূতাত্ত্বিক জরিপ · খনিজ সম্পদ", "US EPA · Life-cycle assessment resources": "জীবনচক্র মূল্যায়নের পাঠ", "ISO 14040 · LCA principles and framework": "আইএসও ১৪০৪০ · জীবনচক্র মূল্যায়নের নীতি ও কাঠামো", "US EPA · LCA": "জীবনচক্র মূল্যায়ন", "ISO 14040": "আইএসও ১৪০৪০", "International Organization for Standardization": "আন্তর্জাতিক মান সংস্থা", "United States Environmental Protection Agency": "মার্কিন পরিবেশ সুরক্ষা সংস্থা", "United States Geological Survey": "মার্কিন ভূতাত্ত্বিক জরিপ সংস্থা", "Metso · Mining processes": "মেটসো · খননপ্রক্রিয়া", "NIT Rourkela · Metal extraction syllabus": "এনআইটি রৌরকেলা · ধাতু নিষ্কাশনের পাঠ্যসূচি", "NIT Rourkela · Introduction to Metal Extraction and Refining": "ধাতু নিষ্কাশন ও পরিশোধনের পরিচয়", "National Institute of Technology Rourkela": "জাতীয় প্রযুক্তি ইনস্টিটিউট রৌরকেলা", "USGS · National Minerals Information Center": "জাতীয় খনিজ তথ্যকেন্দ্র", "Metso · Mining": "মেটসো · খনন", "Metso": "মেটসো", "Part-A: Polymer": "ক অংশ · পলিমার", "Part-B: Composite": "খ অংশ · যৌগিক পদার্থ"};
  const localName118=x=>currentLang==="bn"?(sourceNames118[x]||x):x;
  function el(tag,cls,text){const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n;}
  const textOf=value=>value&&typeof value==='object'?(value[currentLang]??value.en??''):String(value??'');
  const setText=(id,value)=>{const n=$(id);if(n)n.textContent=textOf(value);};
  function appendEmphasis(node, value){
    const raw=String(value??'');
    const parts=raw.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
    parts.forEach(part=>{
      if(!part)return;
      if(part.startsWith('**')&&part.endsWith('**'))node.append(document.createTextNode(part.slice(2,-2)));
      else if(part.startsWith('*')&&part.endsWith('*'))node.append(el('em','',part.slice(1,-1)));
      else node.append(document.createTextNode(part));
    });
  }
  function appendPanelText(node, value){
    const raw=String(textOf(value)??'').trim();
    if(!raw)return;
    if(raw.includes('**')||/(^|\s)\*[^*]+\*/.test(raw)){appendEmphasis(node,raw);return;}
    appendEmphasis(node,raw);
  }
  function labelNode(text,className='mini-label'){return el('span',className,text);}
  function renderQuickCheck(quick){
    if(!quick)return null;
    const wrap=el('div','topic-quick-check');
    wrap.append(labelNode(currentLang==='bn'?'একটু ভেবে দেখো':'THINK ABOUT IT','quick-check-label'));
    const question=el('p','quick-check-question');appendEmphasis(question,textOf(quick.question));wrap.append(question);
    const button=el('button','show-answer-button',currentLang==='bn'?'উত্তর দেখুন':'Show answer');button.type='button';button.setAttribute('aria-expanded','false');
    const answer=el('div','quick-check-answer');answer.hidden=true;appendEmphasis(answer,textOf(quick.answer));
    button.addEventListener('click',()=>{const open=answer.hidden;answer.hidden=!open;button.setAttribute('aria-expanded',String(open));button.textContent=currentLang==='bn'?(open?'উত্তর লুকাও':'উত্তর দেখুন'):(open?'Hide answer':'Show answer');});
    wrap.append(button,answer);return wrap;
  }
  function renderCaseStudy(story){
    if(!story)return null;
    const wrap=el('article','topic-case-study');
    wrap.append(labelNode(currentLang==='bn'?'বাস্তব ঘটনার পাঠ':'FAILURE STORY','case-study-kicker'));
    const h=el('h3','',textOf(story.title));wrap.append(h);
    const p=el('p','case-study-text');appendEmphasis(p,textOf(story.text||story.body));wrap.append(p);
    const storyRefs=story.references|| (story.source?[{label:'Read the source',url:story.source}]:[]);
    storyRefs.forEach(ref=>{const a=el('a','case-study-source',localName118(ref.label)+' ↗');a.href=ref.url;a.target='_blank';a.rel='noopener noreferrer';wrap.append(a);});
    return wrap;
  }

  const extraTitles={"MME 311":["ফাউন্ড্রির পরিচিতি","ফাউন্ড্রির ব্যবহারিক পদ্ধতি","ছাঁচ তৈরির বালি","ধাতুর কঠিনীভবন","ধাতু ঢালা ও ঢালাই","ইস্পাত ও ঢালাই লোহা","ইস্পাত গলন","ঢালাই লোহার ধাতুবিদ্যা","অলৌহ সংকর ধাতুর ধাতুবিদ্যা"],"MME 313":["স্ফটিকের গঠন","ল্যাটিস কম্পন","ধাতুর ইলেকট্রনিক ধর্ম","অর্ধপরিবাহীর ইলেকট্রনিক ধর্ম","কঠিন পদার্থের ডাইইলেকট্রিক ও আলোকীয় ধর্ম","চৌম্বক ধর্ম","অতিপরিবাহিতা"],"MME 315":["পৃষ্ঠ প্রকৌশলের পরিচিতি","পৃষ্ঠে আবরণ দেওয়ার কৌশল","আবরণের পরীক্ষা ও মান নিয়ন্ত্রণ","পৃষ্ঠের জারণ প্রক্রিয়া","অন্যান্য মৌলের সঙ্গে পৃষ্ঠের বিক্রিয়া","পৃষ্ঠ সুরক্ষায় বায়ুমণ্ডল নিয়ন্ত্রণ"],"MME 317":["সিরামিক","প্রকৌশল সিরামিক ও ব্যবহার","ইলেকট্রনিক সিরামিক ও ব্যবহার","সিমেন্ট","কাচ"]};
  function renderTopics(){
    const list=$('courseTopics'); if(!list)return; const openIndexes=[...list.querySelectorAll('details')].map((n,i)=>n.open?i:-1).filter(i=>i>=0);list.replaceChildren();
    course.topics.forEach((topic,i)=>{
      const rich=batchGuide?.courseTopics?.[i];
      const old=guide?.topics?.[i]||['This topic introduces a core concept and connects it to a material system.','Use the concept to interpret processing, performance or failure in an engineering component.'];
      const d=el('details','course-topic'); if(openIndexes.includes(i))d.open=true; const s=el('summary');
      s.append(el('span','topic-index',String(topic.number).padStart(2,'0')),el('span','topic-title',currentLang==='bn'?(rich?.titleBn||extraTitles[code]?.[i]||topic.title):topic.title),el('span','topic-open','+')); d.append(s);
      const b=el('div','topic-body');
      const addPanel=(className,labelEn,labelBn,content)=>{if(!content)return;const panel=el('div',className);const p=el('p','');appendPanelText(p,content);panel.append(el('span','mini-label',currentLang==='bn'?labelBn:labelEn),p);b.append(panel);};
      if(rich){
        addPanel('topic-concept','THE CORE IDEA','মূল ধারণা',rich.concept);
        addPanel('topic-relevance','IN REAL MATERIALS','বাস্তবে এর প্রয়োগ',rich.application);
        addPanel('topic-key','KEY RELATION / IDEA','গুরুত্বপূর্ণ সম্পর্ক / ধারণা',rich.key);
        addPanel('topic-caution','COMMON TRAP','যে ভুলটি এড়িয়ে চলবেন',rich.misconception);
        addPanel('topic-deeper','GO ONE LEVEL DEEPER','আরও একটু গভীরে',rich.expanded);
      } else {
        addPanel('topic-concept','THE CORE IDEA','মূল ধারণা',{en:old[0],bn:old[1]||'এই ধারণা বাস্তব পদার্থের গঠন, প্রক্রিয়াকরণ ও কর্মক্ষমতা বুঝতে সাহায্য করে।'});
        addPanel('topic-relevance','IN REAL MATERIALS','বাস্তবে এর প্রয়োগ',{en:old[1]||'This idea helps interpret material behaviour in practice.',bn:old[1]||'এই ধারণা বাস্তব প্রয়োগে material-এর আচরণ বুঝতে সাহায্য করে।'});
      }
      if(topic.group)b.append(el('div','topic-group',localName118(topic.group)));
      b.append(el('div','topic-syllabus-label',currentLang==='bn'?'পাঠ্যসূচিতে যা আছে':'OUR SYLLABUS COVERS'));
      if(currentLang==='bn'&&rich?.syllabusBn){b.append(el('p','topic-syllabus-translation',rich.syllabusBn));}
      else {const ul=el('ul','topic-syllabus');topic.details.forEach(line=>{const clean=line.replace(/^\s*[-•]\s*/,'').trim();if(clean){const li=el('li');appendEmphasis(li,clean);ul.append(li);}});b.append(ul);}

      if(rich?.references?.length){const refs=el('div','topic-reference-list');refs.append(labelNode(currentLang==='bn'?'আরও যাচাই করে পড়ো':'FURTHER READING'));rich.references.forEach(ref=>{const a=el('a','case-study-source',localName118(ref.label)+' ↗');a.href=ref.url;a.target='_blank';a.rel='noopener noreferrer';refs.append(a);});b.append(refs);}
      if(rich?.caseStudy)b.append(renderCaseStudy(rich.caseStudy));
      const quick=renderQuickCheck(rich?.quickCheck);if(quick)b.append(quick);
      d.append(b);list.append(d);
    });
  }

  function optionOrder(count,correctIndex){
    const values=Array.from({length:count},(_,i)=>i);let seed=[...code].reduce((n,ch)=>((n*31)+ch.charCodeAt(0))>>>0,2166136261);
    const random=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};
    for(let i=values.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[values[i],values[j]]=[values[j],values[i]];}
    const preferred={'MME 121':1,'MME 211':2,'MME 223':1,'MME 225':2,'MME 311':1,'MME 313':2,'MME 315':1,'MME 317':2,'MME 321':2,'MME 323':1,'MME 325':2,'MME 327':1};
    const target=preferred[code]??(1+(seed%Math.max(1,count-1)));
    const current=values.indexOf(correctIndex);if(current!==target)[values[current],values[target]]=[values[target],values[current]];
    return values;
  }
  let openingOrder=[];
  const entry117={"MME 111": ["একই মৌল দিয়ে তৈরি দুটি পদার্থের ধর্ম এত আলাদা হয় কেন?", "পরমাণুর বিন্যাস ও বন্ধন আলাদা হতে পারে", "দুটিতে সব সময় ভিন্ন মৌল থাকে", "পার্থক্য কেবল রঙে"], "MME 121": ["একই ধরনের পরমাণু দিয়ে গড়া দুটি স্ফটিকের কঠোরতা, পরিবাহিতা ও ভাঙার ধরন আলাদা হয় কেন?", "পরমাণুর বিন্যাস, বন্ধন ও গঠনগত ত্রুটি আলাদা হতে পারে", "শুধু বাইরের রং এসব ধর্ম নির্ধারণ করে", "স্ফটিকের গঠন কখনোই পদার্থের ধর্মকে প্রভাবিত করে না"], "MME 211": ["কোনো বিক্রিয়া ঘটার অনুকূল পরিবেশ থাকলেও তা কাজে লাগানোর মতো দ্রুত ঘটে না কেন?", "তাপগতিবিদ্যা থেকে বিক্রিয়ার প্রবণতা বোঝা যায়, আর গতিবিদ্যা থেকে বোঝা যায় তার গতি", "মুক্ত শক্তির পরিবর্তন ঋণাত্মক হলেই তাৎক্ষণিক বিক্রিয়া ঘটে", "তাপমাত্রা ও সংযুতি কখনোই সাম্যাবস্থা বদলায় না"], "MME 223": ["একই সংকর ধাতু ধীরে ও দ্রুত ঠান্ডা করলে ভেতরের সূক্ষ্ম গঠন আলাদা হয় কেন?", "তাপমাত্রা কীভাবে বদলায় ও ব্যাপন কতটা সময় পায়, তার ওপর রূপান্তর নির্ভর করে", "ঠান্ডা হলেই সংকর ধাতুর মোট সংযুতি বদলায়", "শীতল করার হার সূক্ষ্ম গঠনে কোনো প্রভাব ফেলে না"], "MME 225": ["একবার বড় ভার সহ্য করেও কোনো যন্ত্রাংশ বারবার ছোট ভার নিলে ভেঙে যায় কেন?", "বারবার ভার পড়লে কম পীড়নেও ক্লান্তিজনিত ফাটল তৈরি হয়ে বাড়তে পারে", "শুধু সবচেয়ে বড় ভারটির প্রভাব থাকে", "গলে গেলেই কেবল ক্লান্তিজনিত ক্ষতি হয়"], "MME 311": ["ছাঁচ পুরো ভরার পরও ঢালাইয়ে ফাঁপা জায়গা তৈরি হয় কেন?", "জমাট বাঁধার সময় ধাতুর জোগান, গ্যাস বেরোনোর পথ ও শীতল হওয়ার হার নিয়ন্ত্রণ করতে হয়", "ছাঁচ ভরলেই ঢালাই ত্রুটিমুক্ত হয়", "ছাঁচের উপাদান ঢালাইয়ের মানে কোনো প্রভাব ফেলে না"], "MME 313": ["একই ধরনের পরমাণু দিয়ে গড়া দুটি কঠিন পদার্থের একটি বিদ্যুৎ পরিবহন করে, অন্যটি প্রায় করে না কেন?", "ইলেকট্রনের শক্তিস্তর, চার্জবাহকের সংখ্যা ও তাদের বিক্ষেপণ আলাদা হতে পারে", "সব কঠিন পদার্থের শক্তিব্যান্ড অভিন্ন", "বাইরের আকারই শুধু পরিবাহিতা নির্ধারণ করে"], "MME 315": ["এত পাতলা প্রলেপ কীভাবে বিশাল একটি যন্ত্রাংশকে রক্ষা করে?", "ঘর্ষণ ও রাসায়নিক বিক্রিয়ায় ক্ষয় পৃষ্ঠ থেকে শুরু হয়। প্রলেপ এই ক্ষয় ধীর করে", "প্রলেপ সব সময় পুরো যন্ত্রাংশের সংযুতি বদলে দেয়", "পৃষ্ঠের ধর্ম যন্ত্রাংশের আয়ুকে প্রভাবিত করে না"], "MME 317": ["সিরামিক এত কঠিন ও তাপসহ হলেও হঠাৎ ভেঙে যায় কেন?", "শক্ত বন্ধন বিকৃতি ঠেকায়, কিন্তু স্থায়ী বিকৃতির সুযোগ কম থাকায় ফাটল ছড়িয়ে পড়ে", "সিরামিক সব সময় নরম ধাতুর মতো বেঁকে যায়", "গলনাঙ্ক বেশি হলেই ফাটল ঠেকানোর ক্ষমতা বেশি হয়"], "MME 321": ["সামান্য শক্ত আঁশ যোগ করলে পলিমারের ভার বহনের ক্ষমতা এত বাড়ে কীভাবে?", "পলিমার থেকে আঁশে ভার সঞ্চারিত হয়। আঁশের দিক ও সংযোগের মান এতে গুরুত্বপূর্ণ", "আঁশ শুধু ঘনত্ব বাড়ায় আর ঘনত্ব বাড়লেই শক্তি বাড়ে", "আঁশ গলে পলিমারকে ধাতুতে পরিণত করে"], "MME 323": ["একই ইস্পাতকে গরম ও ঠান্ডা করার পদ্ধতি বদলে কীভাবে নরম, কঠিন বা আঘাতসহ করা যায়?", "তাপমাত্রার পরিবর্তনে দশা, দানার গঠন, ত্রুটি ও অধঃক্ষেপের অবস্থা বদলায়", "তাপ শুধু বাইরের রং বদলায়", "শীতল করার হার ইস্পাতের গঠন বদলায় না"], "MME 325": ["লোহা গলালেই কেন ইস্পাত তৈরির কাজ শেষ হয় না?", "সংযুতি, অপদ্রব্য, দ্রবীভূত গ্যাস, অধাতব কণা, তাপমাত্রা ও জমাট বাঁধার প্রক্রিয়া নিয়ন্ত্রণ করতে হয়", "গলিত লোহা নিজে থেকেই চাহিদামতো ইস্পাত হয়", "ঢালাইয়ের সঙ্গে ভেতরের ত্রুটি বা চূড়ান্ত ধর্মের সম্পর্ক নেই"], "MME 327": ["সমুদ্রের পানিতে পরস্পর সংযুক্ত দুটি ধাতুর ক্ষয়ের হার ভিন্ন হয় কেন?", "তড়িৎরাসায়নিক বিভব ও পৃষ্ঠের বিক্রিয়ার কারণে একটি ধাতু অ্যানোড ও অন্যটি ক্যাথোড হতে পারে", "দামি ধাতুটিই আগে ক্ষয় হয়", "লবণাক্ত পানির প্রভাব সব ধাতুতে সমান"], "MME 329": ["চুল্লির দেয়াল দিয়ে তাপ আর পদার্থের ভেতর দিয়ে গ্যাস ও পরমাণু কীভাবে চলাচল করে?", "ভরবেগ, তাপ ও ভরের সঞ্চালন নির্দিষ্ট ভৌত নিয়ম মেনে চলে", "কোনো ধরনের স্থানিক পার্থক্য ছাড়াই সব সঞ্চালন ঘটে", "শুধু কঠিন পদার্থ তাপ পরিবহন করে"], "MME 411": ["নমুনার স্ফটিক দশা, পৃষ্ঠের ত্রুটি ও রাসায়নিক সংযুতি কীভাবে শনাক্ত করা যায়?", "বিভিন্ন পরীক্ষায় পাওয়া সংকেত একে অন্যের তথ্য পূরণ করে", "একটি যন্ত্রই সব ধর্ম নিখুঁতভাবে মাপে", "শুধু ছবি দেখলেই রাসায়নিক সংযুতি জানা যায়"], "MME 413": ["ঝালাইয়ের পাশেই দুর্বল অংশ বা ফাটল তৈরি হয় কেন?", "গলিত অংশ, তাপের প্রভাব ও অবশিষ্ট পীড়ন স্থানীয় গঠন ও ধর্ম বদলায়", "জোড়া লাগালে সূক্ষ্ম গঠন কখনো বদলায় না", "শুধু জোড়া দিতে ব্যবহৃত অতিরিক্ত ধাতুই মান নির্ধারণ করে"], "MME 415": ["গবেষণাগারে নমুনা তৈরির আগেই কি পরমাণুর স্তরে কোনো ধারণা যাচাই করা যায়?", "নির্দিষ্ট অনুমানের ভিত্তিতে মডেল দিয়ে আচরণ অনুমান করা যায়", "সিমুলেশন নিজে থেকেই পরীক্ষার ফল প্রমাণ করে", "সব মডেলই নিখুঁত"], "MME 461": ["সূর্যালোক, রাসায়নিক শক্তি কিংবা গতি থেকে ব্যবহারযোগ্য শক্তি পেতে ন্যানোগঠন কীভাবে সাহায্য করে?", "ইলেকট্রনের আচরণ, তড়িৎরাসায়নিক ধর্ম ও পৃষ্ঠের বৈশিষ্ট্য শক্তি রূপান্তর ও সঞ্চয়ে সহায়তা করে", "ন্যানোম্যাটেরিয়ালস শূন্য থেকে শক্তি তৈরি করে", "শুধু স্থূল আকারের ধাতুই শক্তি সঞ্চয় করতে পারে"], "MME 463": ["ন্যানোকণা বা অতি সূক্ষ্ম পৃষ্ঠ কীভাবে কৃত্রিম অঙ্গ বা ওষুধ পৌঁছে দেওয়ার কাজে সহায়তা করে?", "আকার, পৃষ্ঠের রসায়ন ও জৈব সামঞ্জস্যের ওপর দেহের প্রতিক্রিয়া নির্ভর করে", "সব ন্যানোকণা নিরাপদ", "চিকিৎসায় ব্যবহৃত পদার্থ কখনো দেহকোষের সঙ্গে মিথস্ক্রিয়া করে না"], "MME 465": ["ন্যানোমিটার মাত্রায় গঠন বদলে কীভাবে আলো, বিদ্যুৎ বা অনুঘটনের নতুন ধর্ম পাওয়া যায়?", "আকার, পৃষ্ঠ, গঠন ও সংযোগতল পদার্থের ধর্ম বদলাতে পারে", "অতি ক্ষুদ্র কণা ও বড় নমুনা সব সময় একই আচরণ করে", "ন্যানোম্যাটেরিয়ালসের ধর্ম পরীক্ষার প্রয়োজন নেই"], "MME 421": ["হালকা, শক্ত, তাপসহ বা ক্ষয়রোধী যন্ত্রাংশের জন্য কীভাবে ম্যাটেরিয়ালস বাছবেন?", "প্রয়োজনীয় ধর্ম, সীমাবদ্ধতা, আকৃতি ও তৈরির পদ্ধতি তুলনা করব", "শুধু ঘনত্ব দেখব", "সবচেয়ে দামি পদার্থটি নেব"], "MME 423": ["একই ধাতু ঢালাই করে, চাপে গড়ে, কেটে বা স্তরে স্তরে ছাপিয়ে ভিন্ন পণ্য তৈরি হয় কীভাবে?", "প্রতিটি পদ্ধতিতে আকৃতি বদলের ভৌত প্রক্রিয়া আলাদা", "সব পদ্ধতিতেই অভিন্ন গঠন তৈরি হয়", "তৈরির পদ্ধতি কখনো ধর্ম বদলায় না"], "MME 425": ["টারবাইন, গভীর সমুদ্রের যন্ত্র, চুল্লি বা মহাকাশযানে ম্যাটেরিয়ালসকে কী সহ্য করতে হয়?", "চরম তাপমাত্রা, চাপ, পীড়ন ও রাসায়নিক পরিবেশে স্থিতিশীলতা বজায় রাখতে হয়", "সব পরিবেশে আচরণ একই", "শুধু ঘরের তাপমাত্রায় শক্তি জানাই যথেষ্ট"], "MME 471": ["যন্ত্রাংশ না কেটে ভেতরের ফাটল কীভাবে খুঁজে পাওয়া যায়?", "ত্রুটিভেদে শব্দ, ক্ষেত্র, বিকিরণ, তাপ বা আলো দিয়ে পরীক্ষা করা যায়", "সব পরীক্ষাই সমানভাবে সব ত্রুটি ধরে", "পরীক্ষার সংকেত ব্যাখ্যার প্রয়োজন নেই"], "MME 473": ["পণ্য ফেলে দেওয়ার পরও পরিবেশের ওপর তার প্রভাব কীভাবে বদলায়?", "পুরো জীবনচক্র, পুনর্ব্যবহার ও পুনঃপ্রক্রিয়াকরণের পদ্ধতি গুরুত্বপূর্ণ", "শুধু কেনার দাম গুরুত্বপূর্ণ", "পুনঃপ্রক্রিয়াকরণে কখনো পরিবেশের ওপর প্রভাব পড়ে না"], "MME 475": ["জটিল আকরিক থেকে প্রয়োজনীয় ধাতু কীভাবে আলাদা করা যায়?", "আকরিক সমৃদ্ধ করে রাসায়নিক বা তড়িৎরাসায়নিক পদ্ধতিতে ধাতু আহরণ করা যায়", "সব আকরিক একইভাবে গলানো যায়", "ধাতু আহরণে তাপগতিবিদ্যার প্রয়োজন নেই"]}, official117={"MME 111": "ম্যাটেরিয়ালস সায়েন্স ও ইঞ্জিনিয়ারিংয়ের পরিচিতি", "MME 121": "স্ফটিকবিদ্যা ও ম্যাটেরিয়ালসের গঠন", "MME 211": "ম্যাটেরিয়ালসের তাপগতিবিদ্যা", "MME 223": "দশাচিত্র ও দশা রূপান্তর", "MME 225": "ম্যাটেরিয়ালসের যান্ত্রিক আচরণ", "MME 311": "ফাউন্ড্রি ইঞ্জিনিয়ারিং", "MME 313": "ম্যাটেরিয়ালসের কার্যগত ধর্ম", "MME 315": "ম্যাটেরিয়ালসের পৃষ্ঠ প্রকৌশল", "MME 317": "সিরামিক ও কাচ প্রকৌশল", "MME 321": "পলিমার বিজ্ঞান ও কম্পোজিট ম্যাটেরিয়ালস", "MME 323": "ধাতু ও সংকর ধাতুর তাপ প্রক্রিয়াকরণ", "MME 325": "ইস্পাত উৎপাদনের ধাতুবিদ্যা", "MME 327": "ম্যাটেরিয়ালসের ক্ষয় ও অবক্ষয়", "MME 329": "ম্যাটেরিয়ালসে পরিবহন প্রক্রিয়া", "MME 411": "ম্যাটেরিয়ালসের গঠন ও বৈশিষ্ট্য নির্ণয়", "MME 413": "ধাতু সংযোজন প্রযুক্তি", "MME 415": "কম্পিউটেশনাল ম্যাটেরিয়ালস সায়েন্স", "MME 461": "শক্তি আহরণে ন্যানোম্যাটেরিয়ালস", "MME 463": "চিকিৎসাবিজ্ঞানে ন্যানোম্যাটেরিয়ালসের প্রয়োগ", "MME 465": "বিশেষ কাজে ব্যবহৃত ন্যানোম্যাটেরিয়ালস", "MME 421": "সংকর ধাতু ও ম্যাটেরিয়ালস নির্বাচন", "MME 423": "ম্যাটেরিয়ালসের উৎপাদন প্রক্রিয়া", "MME 425": "চরম পরিবেশে ম্যাটেরিয়ালস", "MME 471": "ম্যাটেরিয়ালসের অবিনাশী পরীক্ষা ও মূল্যায়ন", "MME 473": "ম্যাটেরিয়ালসের পুনর্ব্যবহার ও পরিবেশগত প্রভাব", "MME 475": "নিষ্কাশন ধাতুবিদ্যার মূলনীতি ও প্রয়োগ"}, friendly117={"MME 111": "চারপাশের জিনিস কী দিয়ে তৈরি?", "MME 121": "স্ফটিকে পরমাণু কীভাবে সাজানো থাকে?", "MME 211": "কোন অবস্থায় পদার্থ সবচেয়ে স্থিতিশীল থাকে?", "MME 223": "তাপমাত্রা বদলালে কোন দশা তৈরি হয়?", "MME 225": "কোনো বস্তু বাঁকে, আবার কোনোটি ভেঙে যায় কেন?", "MME 311": "গলিত ধাতু কীভাবে ছাঁচের আকার নেয়?", "MME 313": "তাপ, আলো ও বিদ্যুতে কীভাবে সাড়া মেলে?", "MME 315": "পাতলা আবরণ কীভাবে সুরক্ষা দেয়?", "MME 317": "মাটি আর বালি থেকে সিরামিক ও কাচ", "MME 321": "পলিমারের সঙ্গে তন্তু মেশালে কী বদলায়?", "MME 323": "তাপ দিয়ে ধাতুর ধর্ম বদলানো যায় কীভাবে?", "MME 325": "লোহা থেকে ইস্পাত তৈরি হয় কীভাবে?", "MME 327": "মরিচা ধরে কেন, ক্ষয় ঠেকাব কীভাবে?", "MME 329": "তাপ আর পদার্থ কীভাবে এক স্থান থেকে অন্য স্থানে যায়?", "MME 411": "ভেতরের গঠন জানব কীভাবে?", "MME 413": "দুই টুকরো ধাতু কীভাবে জোড়া লাগে?", "MME 415": "কম্পিউটারে পরমাণুর আচরণ দেখা যায় কীভাবে?", "MME 461": "আলো আর তাপ থেকে শক্তি আহরণ", "MME 463": "রোগ নির্ণয় ও চিকিৎসায় অতি ক্ষুদ্র কণার ভূমিকা", "MME 465": "কণা ছোট হলে তার ধর্ম বদলায় কেন?", "MME 421": "কোন কাজে কোন সংকর ধাতু বাছব?", "MME 423": "কাঁচামাল থেকে যন্ত্রাংশ তৈরি হয় কীভাবে?", "MME 425": "প্রচণ্ড তাপ বা শীতেও কীভাবে টিকে থাকা যায়?", "MME 471": "যন্ত্রাংশ অক্ষত রেখেই ত্রুটি খুঁজব কীভাবে?", "MME 473": "ফেলে দেওয়া জিনিস আবার কাজে লাগানো যায় কীভাবে?", "MME 475": "আকরিক থেকে বিশুদ্ধ ধাতু পাওয়ার উপায়"};
  function labels117(){
    const bn=currentLang==='bn', term=course.levelLabel.match(/(\d).*Term-(I+)/i)
    if(bn&&term)$('courseMeta').textContent='লেভেল '+Number(term[1]).toLocaleString('bn')+' · টার্ম '+term[2].length.toLocaleString('bn')
    $('courseOfficial').textContent=bn?official117[code]:course.officialTitle
    if(bn)$('courseFriendly').textContent=friendly117[code]||official117[code]
    if(bn)$('courseTopicCount').textContent=Number(course.topicCount).toLocaleString('bn')+'টি বিষয়'
  }
  function renderOpening(){
    labels117()
    const local=currentLang==='bn'&&entry117[code]

    const opening=batchGuide?.opening;const source=opening||course.openingQuestion;
    setText('courseQuestion',local?local[0]:opening?.question||source.question);
    if(!openingOrder.length||openingOrder.length!==source.options.length)openingOrder=optionOrder(source.options.length,source.answerIndex??0);
    const correctPosition=openingOrder.indexOf(source.answerIndex??0);
    const options=$('courseQuestionOptions');options.replaceChildren();
    openingOrder.forEach((originalIndex,displayIndex)=>{const option=source.options[originalIndex];const b=el('button','course-answer-option',local?local[originalIndex+1]:opening?textOf(option):option);b.type='button';if(selectedAnswer===displayIndex)b.classList.add('selected');b.addEventListener('click',()=>{selectedAnswer=displayIndex;renderOpening();});options.append(b);});
    const feedback=$('courseFeedback'),why=$('courseWhy'),explore=$('exploreCourseButton');
    if(selectedAnswer!==null){const correct=selectedAnswer===correctPosition;feedback.hidden=false;$('courseFeedbackMessage').textContent=currentLang==='bn'?(correct?'সঠিক! আরও গভীরভাবে জানতে এই কোর্সটি ঘুরে দেখো।':'তুমি কাছাকাছি পৌঁছেছ! ধারণা আরও মজবুত করতে কোর্সটি ঘুরে দেখো।'):(correct?'Correct! Explore this course to dive deeper.':"You're close! Explore the course to strengthen your understanding.");
      why.hidden=false;setText('courseWhyText',local&&!opening?local[1]:opening?.why||source.whyItMatters);explore.hidden=!$('courseLearningContent').hidden;
    } else {feedback.hidden=true;why.hidden=true;explore.hidden=true;}
  }
  function renderCoreContent(){
    document.querySelectorAll("#coursePhaseDiagram text[data-en]").forEach(n=>n.textContent=n.dataset[currentLang]);
    setText('courseOverview',batchGuide?.summary||guide?.summary||'Explore the topics and applications in this Materials and Metallurgical Engineering course.');
    setText('courseValue',batchGuide?.value||guide?.value||'This course develops tools used to understand materials and engineering performance.');
    const out=$('courseOutcomes');out.replaceChildren();(batchGuide?.outcomes||guide?.outcomes||[]).forEach(item=>out.append(el('li','',batchGuide?textOf(item):item)));
    const research=$('courseResearch');research.replaceChildren();(batchGuide?.research||guide?.research||[]).forEach(item=>research.append(el('li','',batchGuide?textOf(item):item)));
    renderTopics();
    renderCourseResources();
  }

  function renderCourseResources(){
    const section=$('courseResources'),grid=$('courseResourceCards');
    if(!section||!grid)return;
    const refs=Array.isArray(batchGuide?.resources)?batchGuide.resources:[];
    grid.replaceChildren();section.hidden=refs.length===0;
    refs.forEach(ref=>{
      if(!ref?.url||!/^https:\/\//i.test(ref.url))return;
      const a=el('a','course-resource-card');a.href=ref.url;a.target='_blank';a.rel='noopener noreferrer';
      a.append(el('span','course-resource-institution',localName118(ref.institution)||'Learning resource'));
      a.append(el('strong','course-resource-title',localName118(textOf(ref.title))));
      a.append(el('p','course-resource-description',textOf(ref.description)));
      a.append(el('span','course-resource-open',currentLang==='bn'?'রিসোর্স খুলে পড়ো ↗':'Open resource ↗'));
      grid.append(a);
    });
    if(!grid.children.length)section.hidden=true;
  }

  let phaseDiagramListenersBound=false;
  let relief127
  function view127(canvas,key){
    const T=window.MI3D
    if(!T&&document.readyState!=='complete'){window.addEventListener('load',()=>view127(canvas,key),{once:true});return}
    if(!T)return
    const toggle=document.createElement('button')
    toggle.type='button';toggle.id='relief127';key.after(toggle)
    toggle.style.cssText='background:#421723;color:#ffe0ac;border:1px solid #b49164;border-radius:16px;padding:8px 15px;position:sticky;left:0;cursor:pointer;font-size:11pt'
    toggle.textContent=currentLang==='bn'?'৩ডি পৃষ্ঠ দেখুন':'Inspect surface in 3D';toggle.onclick=()=>{
      if(!relief127){
        let renderer
        try{renderer=new T.WebGLRenderer({alpha:true,antialias:true})}catch{toggle.textContent=currentLang==='bn'?'থ্রিডি দেখতে WebGL প্রয়োজন':'WebGL required for 3D';return}
        const el=renderer.domElement
        el.style.cssText='width:100%;display:block;touch-action:pan-y;cursor:grab;position:sticky;left:0'
        el.tabIndex=0
        renderer.setSize(1000,460,false)
        canvas.after(el)
        const scene=new T.Scene(),cam=new T.OrthographicCamera(-4.4,4.4,2.024,-2.024,.1,40)
        cam.position.z=10
        const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace
        const slab=new T.Group()
        const body=new T.Mesh(new T.BoxGeometry(7.6,2.69,.24),new T.MeshStandardMaterial({color:0x626871,metalness:.45,roughness:.35}))
        const skin=new T.Mesh(new T.PlaneGeometry(7.6,2.69),new T.MeshStandardMaterial({map,bumpMap:map,bumpScale:.008,roughness:.54,metalness:.14}))
        skin.position.z=.121;slab.add(body,skin)
        const sun=new T.DirectionalLight(0xfff3dd,2.15)
        sun.position.set(-4,6,5);scene.add(slab,sun,new T.HemisphereLight(0xfffaff,0xa5b4d4,1.55))
        slab.rotation.set(.42,-.23,0)
        const render=()=>renderer.render(scene,cam)
        let drag
        el.onpointerdown=e=>{drag=[e.clientX,e.clientY,slab.rotation.y,slab.rotation.x];el.setPointerCapture(e.pointerId)}
        el.onlostpointercapture=()=>drag=null
        const pose=(x,y)=>{slab.rotation.set(Math.max(-.65,Math.min(.65,x)),Math.max(-.85,Math.min(.85,y)),0,'YXZ');render()}
        el.onpointermove=e=>{if(drag)pose(drag[3]+(e.clientY-drag[1])*.009,drag[2]+(e.clientX-drag[0])*.009)}
        el.onkeydown=e=>{if(e.key.startsWith('Arrow')){e.preventDefault();pose(slab.rotation.x+(e.key==='ArrowUp'?-.1:e.key==='ArrowDown'?.1:0),slab.rotation.y+(e.key==='ArrowRight'?.1:e.key==='ArrowLeft'?-.1:0))}}
        relief127={on:false,update(){map.needsUpdate=true;if(this.on)render()},el}
      }
      const r=relief127;r.on=!r.on
      canvas.style.display=r.on?'none':'block';r.el.style.display=r.on?'block':'none'
      canvas.classList.remove('zoom127')
      updatePhaseDiagram()
    }
  }
  let specimen127,paint127
  function micro99(field,fa,C){
    const card=document.querySelector('.phase-diagram-plot-card'),bn=currentLang==='bn'
    let canvas=$('micro99')
    const w=960,h=340
    if(!canvas){
      canvas=document.createElement('canvas');canvas.id='micro99';canvas.width=w;canvas.height=h
      const key=document.createElement('div');key.className='key99';key.innerHTML='<span>α</span><span>β</span><span>L</span>'
      card.append(canvas,key);view127(canvas,key)
      canvas.tabIndex=0;canvas.setAttribute('role','button')
      canvas.onclick=()=>{canvas.setAttribute('aria-pressed',canvas.classList.toggle('zoom127'));card.scrollLeft=0}
      canvas.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();canvas.click()}}
    }
    const three=field==='L + α + β',both=field==='α + β',A=C<=40
    const primary=three||both?Math.min(1,Math.abs(C-40)/(A?30:50)):field==='α + L'?fa:field==='β + L'?1-fa:0
    const key=canvas.nextElementSibling
    key.dataset.caption=three?(bn?'ইউটেকটিক বিক্রিয়ার একটি সম্ভাব্য মুহূর্ত':'One possible stage of the eutectic reaction'):(bn?'অণুগঠনের সম্ভাব্য ছেদচিত্র · রং দশা নির্দেশ করে':'Illustrative section · false colour, not measured')
    canvas.setAttribute('aria-label',key.dataset.caption+' · '+field)
    cancelAnimationFrame(paint127)
    paint127=requestAnimationFrame(()=>{
      specimen127??=grains127(w,h,38)
      const {rank,grain,boundary,band,noise}=specimen127
      const ctx=canvas.getContext('2d'),im=ctx.createImageData(w,h),d=im.data,pix=new Uint8Array(w*h)
      const lam=three?.625:Math.max(0,Math.min(1,(fa-primary*Number(A))/Math.max(1-primary,.0001)))
      for(let i=0;i<pix.length;i++){
        const stripe=band[i]+.047*noise[i],q=stripe-Math.floor(stripe)
        let t=field==='α'?1:field==='β'?2:0
        if(both||three){
          if(rank[i]<primary){
            const precip=both&&((A?1-fa:fa)>(1-primary)*(A?.375:.625))&&rank[i]>primary-(A?1-fa:fa)+(1-primary)*(A?.375:.625)
            t=A!==Boolean(precip)?1:2
          }else t=three&&rank[i]>primary+.55*(1-primary)?0:q<lam?1:2
        }else if(rank[i]<primary)t=field==='α + L'?1:2
        pix[i]=t
      }
      for(let i=0;i<pix.length;i++){
        const t=pix[i],j=4*i,x=i%w,y=i/w|0
        const edge=(x&&pix[i-1]!==t)||(y&&pix[i-w]!==t)
        let v=25*noise[i]+5*Math.sin(.31*y+.012*x)+4*Math.sin(.07*x+.18*y)
        v+=t?(grain[i]*49%29)-13-65*(1-boundary[i]):12*Math.sin(x*.034+Math.sin(y*.086)*2)+9*Math.cos(y*.061+x*.046)
        if(edge)v-=46
        else if(pix[i+1]!==t||pix[i+w]!==t)v+=26
        d[j]=(t===1?220:t===2?64:80)+v;d[j+1]=(t===1?188:t===2?121:38)+v;d[j+2]=(t===1?142:t===2?131:55)+v;d[j+3]=255
      }
      ctx.putImageData(im,0,0)
      const btn=$('relief127')
      if(btn && !btn.disabled){
       btn.textContent=relief127?.on?(bn?'২ডি ছেদচিত্রে ফিরুন':'Return to section'):(bn?'৩ডি পৃষ্ঠ দেখুন':'Inspect surface in 3D')
       if(relief127?.on){key.dataset.caption+=bn?' · ঘোরাতে টানুন। উঁচুনিচু ভাবটি প্রতীকী।':' · Drag to rotate. Relief is illustrative.';relief127.el.setAttribute('aria-label',key.dataset.caption)}
      }
      relief127?.update()
    })
  }
  function initPhaseDiagram(){
    const composition=$('coursePhaseComposition'),temperature=$('coursePhaseTemperature');
    if(!composition||!temperature)return;
    if(!phaseDiagramListenersBound){composition.addEventListener('input',updatePhaseDiagram);temperature.addEventListener('input',updatePhaseDiagram);phaseDiagramListenersBound=true;}
    updatePhaseDiagram();
  }
  function updatePhaseDiagram(){
    const composition=$('coursePhaseComposition'),temperature=$('coursePhaseTemperature');
    if(!composition||!temperature)return;
    const C=Number(composition.value),T=Number(temperature.value),Ce=40,Te=600;
    const xMap=c=>82+(Math.max(0,Math.min(100,c))*6.2);
    const yMap=t=>330-(Math.max(400,Math.min(1000,t))-400)*.5;
    const svg=$('courseEutecticDiagram');
    const marker=$('coursePhaseMarker'),label=$('coursePhaseMarkerLabel'),guide=$('coursePhasePointGuide'),tie=$('coursePhaseTie');
    const x=xMap(C),y=yMap(T);
    marker.setAttribute('cx',x);marker.setAttribute('cy',y);
    guide.setAttribute('d',`M${x} ${y}V330`);
    label.setAttribute('x',380);label.setAttribute('y',22);label.setAttribute('text-anchor','middle');
    label.textContent=currentLang==='bn'?`নির্বাচিত: ${C} wt% B, ${T} °C`:`Selected: ${C} wt% B, ${T} °C`;
    $('coursePhaseCompositionOut').textContent=`${C} wt% B`;
    $('coursePhaseTemperatureOut').textContent=`${T} °C`;

    let field='',explanation='',fractionText='',tieText='',showTie=false,ca=0,cb=100,phaseA='α',phaseB='β',fa=null,fb=null;
    if((C===0&&T===950)||(C===100&&T===850)){
      field=C===0?'α + L':'β + L';fa=.5;explanation=currentLang==='bn'?'বিশুদ্ধ উপাদানের গলনাঙ্কে তরল ও কঠিন একসঙ্গে থাকতে পারে। অনুপাত নির্দিষ্ট নয়।':'At the melting point of a pure component, the solid and liquid fractions are not fixed by temperature alone.'
    }else if(Math.abs(T-Te)<1e-9&&C>10&&C<90){
      field='L + α + β';
      explanation=currentLang==='bn'?'ইউটেকটিক তাপমাত্রায় তরল, α ও β একসঙ্গে সাম্যাবস্থায় থাকতে পারে।':'At the eutectic temperature the remaining liquid at 40 wt% B can transform into α and β together.';
      fractionText=currentLang==='bn'?'তিনটি দশা থাকতে পারে। শুধু গঠন থেকে পরিমাণ নির্ণয় করা যায় না।':'Three phases can coexist. Composition alone cannot fix their amounts.';
      tieText=currentLang==='bn'?'এখানে দুই দশার পরিমাণ নির্ণয়ের সাধারণ লিভার নিয়ম প্রযোজ্য নয়।':'The ordinary two-phase lever-rule tie line does not apply at this eutectic temperature.';
    }else if(T<Te){
      ca=Math.max(0,10-(Te-T)*.03);cb=Math.min(100,90+(Te-T)*.03);
      if(C<ca){field='α';explanation=currentLang==='bn'?'নির্বাচিত সংযুতি α দশার দ্রাব্যতার সীমার মধ্যে। এখানে শুধু α কঠিন দ্রবণ স্থিতিশীল।':'The selected composition lies within the α solid-solubility limit, so a single α solid solution is stable.';}
      else if(C>cb){field='β';explanation=currentLang==='bn'?'নির্বাচিত সংযুতি β দশার দ্রাব্যতার সীমার মধ্যে। এখানে শুধু β কঠিন দ্রবণ স্থিতিশীল।':'The selected composition lies within the β solid-solubility limit, so a single β solid solution is stable.';}
      else{
        field='α + β';showTie=true;phaseA='α';phaseB='β';
        fa=(cb-C)/(cb-ca);fb=(C-ca)/(cb-ca);
        explanation=currentLang==='bn'?'ইউটেকটিক তাপমাত্রার নিচে এই সংযুতি দুই দ্রাব্যতা সীমার মাঝখানে। তাই α ও β একসঙ্গে থাকে।':'Below the eutectic temperature, this composition lies between the two solid-solubility limits, so α and β coexist.';
        fractionText=`α ${fmt(100*fa,1)}% · β ${fmt(100*fb,1)}%`;
        tieText=currentLang==='bn'?`সংযোগরেখার দুই প্রান্তে Cα ≈ ${fmt(ca,1)} এবং Cβ ≈ ${fmt(cb,1)} wt% B।`:`Tie-line endpoints: Cα ≈ ${fmt(ca,1)} and Cβ ≈ ${fmt(cb,1)} wt% B.`;
      }
    }else if(C<Ce){
      const liquidus=950-8.75*C,solidus=950-35*C;
      if(T>=liquidus){field='L';explanation=currentLang==='bn'?'তাপমাত্রা তরলসীমার ওপরে থাকায় পুরো সংকর ধাতু তরল।':'The selected state is above the liquidus curve. The alloy is fully liquid.';}
      else if(T<=solidus){field='α';explanation=currentLang==='bn'?'কঠিনসীমার নিচে এখানে α দশা স্থিতিশীল।':'The selected state is below the solidus boundary, within the single-phase α solid-solution field.';}
      else{
        field='α + L';showTie=true;phaseA='α';phaseB='L';ca=Math.max(0,(950-T)/35);cb=Math.min(40,(950-T)/8.75);
        if(cb<=ca){showTie=false;field='α + L';fractionText=currentLang==='bn'?'দশা অঞ্চলের সীমানার খুব কাছে':'Near a phase boundary';tieText='';}
        else{fa=(cb-C)/(cb-ca);fb=(C-ca)/(cb-ca);fractionText=`α ${fmt(100*fa,1)}% · L ${fmt(100*fb,1)}%`;tieText=currentLang==='bn'?`সংযোগরেখার দুই প্রান্তে Cα ≈ ${fmt(ca,1)} এবং CL ≈ ${fmt(cb,1)} wt% B।`:`Tie-line endpoints: Cα ≈ ${fmt(ca,1)} and CL ≈ ${fmt(cb,1)} wt% B.`;}
        explanation=currentLang==='bn'?'কঠিন α ও তরল একসঙ্গে আছে। তাপমাত্রা কমলে α দশার পরিমাণ বাড়ে।':'This is the α + liquid two-phase field. On cooling, α crystals form from the remaining liquid.';
      }
    }else if(C>Ce){
      const liquidus=Te+(C-Ce)*(250/60),solidus=Te+(C-90)*25;
      if(T>=liquidus){field='L';explanation=currentLang==='bn'?'তরলসীমার ওপরে সম্পূর্ণ সংকর ধাতু তরল থাকে।':'The selected state is above the liquidus curve. The alloy is fully liquid.';}
      else if(C>=90&&T<=solidus){field='β';explanation=currentLang==='bn'?'কঠিনসীমার নিচে এখানে β দশা স্থিতিশীল।':'The selected composition is below the β solidus boundary, so a single β solid solution is stable.';}
      else{
        field='β + L';showTie=true;phaseA='L';phaseB='β';ca=Math.max(40,Ce+(T-Te)*(60/250));cb=Math.min(100,90+(T-Te)/25);
        if(cb<=ca){showTie=false;fractionText=currentLang==='bn'?'দশা অঞ্চলের সীমানার খুব কাছে':'Near a phase boundary';tieText='';}
        else{fa=(cb-C)/(cb-ca);fb=(C-ca)/(cb-ca);fractionText=`L ${fmt(100*fa,1)}% · β ${fmt(100*fb,1)}%`;tieText=currentLang==='bn'?`সংযোগরেখার দুই প্রান্তে CL ≈ ${fmt(ca,1)} এবং Cβ ≈ ${fmt(cb,1)} wt% B।`:`Tie-line endpoints: CL ≈ ${fmt(ca,1)} and Cβ ≈ ${fmt(cb,1)} wt% B.`;}
        explanation=currentLang==='bn'?'কঠিন β ও তরল একসঙ্গে আছে। ঠান্ডা করলে β দশার পরিমাণ বাড়ে।':'This is the β + liquid two-phase field. During cooling, primary β solid forms from the liquid.';
      }
    }else{field='L';explanation=currentLang==='bn'?'ইউটেকটিক সংযুতিতে ইউটেকটিক তাপমাত্রার ওপরে সংকর ধাতু সম্পূর্ণ তরল থাকে।':'At the eutectic composition, the alloy is liquid above the eutectic temperature.';}

    micro99(field,fa,C);$('coursePhaseField').textContent=field;
    $('coursePhaseExplanation').textContent=explanation;
    $('coursePhaseFractions').textContent=fractionText|| (currentLang==='bn'?'একটি দশা, সংযোগরেখার প্রয়োজন নেই':'Single phase; no tie line required');
    $('coursePhaseTieExplanation').textContent=tieText|| (currentLang==='bn'?'একটি মাত্র দশা থাকলে তার ভগ্নাংশ ১০০%।':'In a single-phase field, that phase fraction is 100%.');
    const phaseLabel={'L':currentLang==='bn'?'তরল (L)':'Liquid (L)','α':currentLang==='bn'?'আলফা (α) কঠিন দ্রবণ':'Alpha (α) solid solution','β':currentLang==='bn'?'বিটা (β) কঠিন দ্রবণ':'Beta (β) solid solution','α + β':currentLang==='bn'?'আলফা + বিটা':'Alpha + beta','α + L':currentLang==='bn'?'আলফা + তরল':'Alpha + liquid','β + L':currentLang==='bn'?'বিটা + তরল':'Beta + liquid','L + α + β':currentLang==='bn'?'তরল + আলফা + বিটা':'Liquid + alpha + beta'};
    $('coursePhaseField').title=phaseLabel[field]||field;
    tie.setAttribute('x1',xMap(ca));tie.setAttribute('x2',xMap(cb));tie.setAttribute('y1',y);tie.setAttribute('y2',y);tie.setAttribute('opacity',showTie?'1':'0');
    if(svg){svg.setAttribute('aria-label',currentLang==='bn'?`নির্বাচিত ${C} wt% B এবং ${T} ডিগ্রি সেলসিয়াস; phase field ${field}`:`Selected ${C} wt% B and ${T} degrees Celsius; phase field ${field}`);}
  }
  function render(){
    try{course=findCourse();guide=window.MI360_COURSE_GUIDES?.[code]||null;batchGuide=window.MI360_BATCH6_GUIDES?.[code]||window.MI360_BATCH5_GUIDES?.[code]||window.MI360_BATCH4_GUIDES?.[code]||window.MI360_BATCH3_GUIDES?.[code]||window.MI360_BATCH2_GUIDES?.[code]||window.MI360_BATCH1_GUIDES?.[code]||null;loading.hidden=true;if(!course){missing.hidden=false;return;}
      $('courseMeta').textContent=currentLang==='bn'?({'Level-1 Term-II':'লেভেল-১, টার্ম ২','Level-2 Term-I':'লেভেল-২, টার্ম ১','Level-2 Term-II':'লেভেল-২, টার্ম ২','Level-3 Term-I':'লেভেল-৩, টার্ম ১','Level-3 Term-II':'লেভেল-৩, টার্ম ২'}[course.levelLabel]||course.levelLabel):course.levelLabel;$('courseCode').textContent=course.code;$('courseFriendly').textContent=currentLang==='bn'?(batchGuide?.friendlyTitleBn||course.friendlyTitle):course.friendlyTitle;$('courseOfficial').textContent=course.officialTitle;$('courseTopicCount').textContent=currentLang==='bn'?`${course.topicCount}টি বিষয়`:`${course.topicCount} TOPIC MODULES`;
      openingOrder=[];selectedAnswer=null;renderOpening();renderCoreContent();$('coursePhaseDiagram').hidden=(code!=='MME 223');if(code==='MME 223')initPhaseDiagram();root.hidden=false;$('courseLearningContent').hidden=true;document.title=`${course.code} | ${course.officialTitle} | MI 360`;
    }catch(err){loading.hidden=true;console.error(`MI 360 course render failed for ${code}:`,err);}
  }
  function switchLanguage(){
    currentLang=document.body.classList.toggle('lang-bn')?'bn':'en';document.documentElement.lang=currentLang;try{localStorage.setItem('mi360-language',currentLang);}catch(_){ }
    const btn=$('courseLanguageToggle');btn?.querySelector('.lang-en')?.classList.toggle('active',currentLang==='en');btn?.querySelector('.lang-bn')?.classList.toggle('active',currentLang==='bn');
    document.querySelectorAll('[data-en][data-bn]').forEach(n=>n.textContent=currentLang==='bn'?n.dataset.bn:n.dataset.en);
    if(course){$('courseMeta').textContent=currentLang==='bn'?({'Level-1 Term-II':'লেভেল-১, টার্ম ২','Level-2 Term-I':'লেভেল-২, টার্ম ১','Level-2 Term-II':'লেভেল-২, টার্ম ২','Level-3 Term-I':'লেভেল-৩, টার্ম ১','Level-3 Term-II':'লেভেল-৩, টার্ম ২'}[course.levelLabel]||course.levelLabel):course.levelLabel;$('courseFriendly').textContent=currentLang==='bn'?(batchGuide?.friendlyTitleBn||course.friendlyTitle):course.friendlyTitle;$('courseTopicCount').textContent=currentLang==='bn'?`${course.topicCount}টি বিষয়`:`${course.topicCount} TOPIC MODULES`;renderOpening();renderCoreContent();if(code==='MME 223')updatePhaseDiagram();}
  }
  $('exploreCourseButton')?.addEventListener('click',()=>{$('courseLearningContent').hidden=false;$('exploreCourseButton').hidden=true;$('courseLearningContent').scrollIntoView({behavior:'smooth',block:'start'});});
  $('courseLanguageToggle')?.addEventListener('click',switchLanguage);
  render();
  if(course&&location.hash==='#courseLab'){
   $('courseLearningContent').hidden=false;$('exploreCourseButton').hidden=true;
   window.addEventListener('load',()=>$('courseLab').scrollIntoView({behavior:'instant'}),{once:true});
  }
})();
