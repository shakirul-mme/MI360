(() => {
  const $ = (id) => document.getElementById(id);
  const K_B = 8.617333262e-5; // Boltzmann constant in eV/K
  const NAVOGADRO = 6.02214076e23;
  const langButton = $('miLanguageToggle');
  let language = 'en';
  try { language = localStorage.getItem('mi360-language') === 'bn' ? 'bn' : 'en'; } catch (_) {}

  const translations = {
    en: {
      correct: 'Exactly. Material behaviour is linked to composition, atomic bonding, crystal structure, defects and processing. This course gives you the foundation to explain why different materials behave differently.',
      wrong: 'Not quite. Shape and appearance matter in design, but the response of a material is strongly controlled by its composition, atomic bonding, structure, defects and deformation mechanisms.',
      moduleDone: 'Mark module as explored', moduleUndone: 'Mark module as not explored',
      family: {
        metals: 'Metals and alloys are widely used for frames, tools, wires and machines because their electrons support electrical and thermal conduction, while many metallic structures allow plastic deformation.',
        ceramics: 'Ceramics and glasses are used for tiles, refractories, windows, insulators and cutting tools. Strong ionic or covalent bonds often give high hardness and heat resistance, while limited plastic deformation can make many ceramics brittle.',
        polymers: 'Polymers are made from long molecular chains. Their low density, flexibility and processability make them useful in packaging, pipes, coatings, medical devices and lightweight components.',
        composites: 'Composites combine a matrix with a reinforcement. The combination can deliver a useful balance of stiffness, strength, density, wear resistance or thermal behaviour.',
        semiconductors: 'Semiconductors have electrical behaviour that can be controlled by doping, temperature, light and electric fields. They are essential to diodes, transistors, sensors and solar cells.',
        advanced: 'Advanced materials are designed for demanding or specialized functions. Examples include biomaterials, shape-memory alloys, high-entropy alloys, nanomaterials, smart materials and materials for extreme environments.'
      },
      mission: {
        aircraft: 'Aircraft structures often use aluminium alloys, titanium alloys or fibre composites. The choice balances density, strength, fatigue, temperature, cost and manufacturing.',
        window: 'A window needs optical transparency, weather resistance and adequate mechanical strength. Glass is common; transparent polymers can be selected when low weight or impact resistance is important.',
        wire: 'Electrical cables commonly use copper or aluminium because they combine high electrical conductivity with practical ductility and manufacturability. Insulation is selected separately.',
        implant: 'A hip implant needs biocompatibility, corrosion resistance, wear resistance and suitable mechanical behaviour. Titanium alloys, cobalt-chromium alloys and selected ceramics are used in different components.',
        solar: 'A solar cell uses a semiconductor absorber and carefully designed interfaces and contacts. Silicon dominates commercial photovoltaics, while perovskites and tandem structures are active research areas.'
      }
    },
    bn: {
      correct: 'ঠিক। উপাদানের আচরণ composition, atomic bonding, crystal structure, defects এবং processing-এর সঙ্গে সম্পর্কিত। ভিন্ন উপাদান কেন ভিন্ন আচরণ করে, এই কোর্স তার ভিত্তি তৈরি করে।',
      wrong: 'পুরোপুরি ঠিক নয়। Design-এর ক্ষেত্রে আকৃতি ও চেহারা গুরুত্বপূর্ণ, তবে material-এর আচরণ মূলত composition, atomic bonding, structure, defects এবং deformation mechanism দ্বারা নিয়ন্ত্রিত হয়।',
      moduleDone: 'মডিউলটি দেখা হয়েছে হিসেবে চিহ্নিত করুন', moduleUndone: 'দেখা হয়নি হিসেবে চিহ্নিত করুন',
      family: {
        metals: 'ধাতু ও alloy frame, tool, wire ও machine-এ ব্যবহৃত হয়। এদের mobile electron বিদ্যুৎ ও তাপ পরিবহনে সাহায্য করে এবং অনেক metallic structure plastic deformation সম্ভব করে।',
        ceramics: 'Ceramic ও glass tile, refractory, window, insulator এবং cutting tool-এ ব্যবহৃত হয়। শক্ত ionic বা covalent bond এগুলোকে কঠিন ও তাপসহনশীল করতে পারে, তবে plastic deformation সীমিত হওয়ায় অনেক ceramic ভঙ্গুর।',
        polymers: 'Polymer দীর্ঘ molecular chain দিয়ে গঠিত। কম density, নমনীয়তা ও সহজ processing-এর কারণে packaging, pipe, coating, medical device এবং lightweight component-এ ব্যবহৃত হয়।',
        composites: 'Composite-এ matrix-এর সঙ্গে reinforcement যুক্ত থাকে। এর ফলে stiffness, strength, density, wear resistance বা thermal behaviour-এর কাঙ্ক্ষিত সমন্বয় পাওয়া যায়।',
        semiconductors: 'Doping, temperature, light ও electric field দিয়ে semiconductor-এর electrical behaviour নিয়ন্ত্রণ করা যায়। Diode, transistor, sensor ও solar cell-এ এগুলো অপরিহার্য।',
        advanced: 'Advanced materials বিশেষ বা কঠিন পরিবেশে নির্দিষ্ট কাজের জন্য ডিজাইন করা হয়। উদাহরণ: biomaterial, shape-memory alloy, high-entropy alloy, nanomaterial, smart material এবং extreme-environment material।'
      },
      mission: {
        aircraft: 'Aircraft structure-এ aluminium alloy, titanium alloy বা fibre composite ব্যবহৃত হতে পারে। নির্বাচন করতে density, strength, fatigue, temperature, cost এবং manufacturing বিবেচনা করতে হয়।',
        window: 'Window-এর জন্য optical transparency, আবহাওয়া সহনশীলতা ও যথেষ্ট mechanical strength দরকার। সাধারণত glass ব্যবহৃত হয়; কম ওজন বা impact resistance জরুরি হলে transparent polymer বিবেচনা করা যায়।',
        wire: 'Electrical cable-এ copper বা aluminium ব্যবহৃত হয়, কারণ এদের electrical conductivity বেশি এবং practical ductility ও manufacturing সুবিধা আছে। Insulation আলাদাভাবে নির্বাচন করা হয়।',
        implant: 'Hip implant-এর জন্য biocompatibility, corrosion resistance, wear resistance এবং উপযুক্ত mechanical behaviour প্রয়োজন। বিভিন্ন অংশে titanium alloy, cobalt-chromium alloy ও কিছু ceramic ব্যবহৃত হয়।',
        solar: 'Solar cell-এ semiconductor absorber, interface এবং electrical contact থাকে। Commercial photovoltaics-এ silicon প্রধান, আর perovskite ও tandem structure সক্রিয় গবেষণার ক্ষেত্র।'
      }
    }
  };

  function setLanguage(next) {
    language = next === 'bn' ? 'bn' : 'en';
    try { localStorage.setItem('mi360-language', language); } catch (_) {}
    document.documentElement.lang = language;
    document.body.classList.toggle('lang-bn', language === 'bn');
    document.querySelectorAll('[data-en][data-bn]').forEach(el => {
      el.textContent = el.dataset[language];
    });
    langButton?.querySelector('.lang-en')?.classList.toggle('active', language === 'en');
    langButton?.querySelector('.lang-bn')?.classList.toggle('active', language === 'bn');
    document.querySelectorAll('.mi111-done-text').forEach(btn => {
      const done = btn.dataset.done === 'true';
      btn.textContent = done ? translations[language].moduleUndone : translations[language].moduleDone;
    });
  }
  setLanguage(language);
  langButton?.addEventListener('click', () => setLanguage(language === 'en' ? 'bn' : 'en'));

  // Opening question and the material-family/application explorers.
  $('openingAnswers')?.querySelectorAll('button').forEach(btn => btn.addEventListener('click', () => {
    $('openingAnswers').querySelectorAll('button').forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
    const key = btn.dataset.answer === 'correct' ? 'correct' : 'wrong';
    $('openingFeedback').textContent = translations[language][key];
    $('openingFeedback').hidden = false;
  }));
  $('familyGrid')?.querySelectorAll('button').forEach(btn => btn.addEventListener('click', () => {
    $('familyGrid').querySelectorAll('button').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    $('familyOutput').textContent = translations[language].family[btn.dataset.family];
  }));
  $('missionSelect')?.addEventListener('change', e => { $('missionOutput').textContent = translations[language].mission[e.target.value]; });


  // Theoretical crystal density from conventional unit-cell geometry.
  const crystalType=$('crystalType');
  function updateDensity() {
    if(!crystalType)return;
    const type=crystalType.value, A=Number($('atomicWeight').value), aPm=Number($('latticeA').value), ratio=Number($('hcpRatio').value);
    $('hcpRatioWrap').hidden=type!=='hcp';
    const n={sc:1,bcc:2,fcc:4,hcp:6}[type];
    const a=aPm*1e-10; // pm to cm
    const volume=type==='hcp' ? (3*Math.sqrt(3)/2)*a*a*(a*ratio) : a*a*a;
    const rho=(A>0&&a>0&&volume>0&&Number.isFinite(volume)) ? n*A/(NAVOGADRO*volume) : NaN;
    $('densityResult').textContent=Number.isFinite(rho)?rho.toFixed(3):'Check inputs';
    $('densityFormula').textContent=type==='hcp'?'ρ = 6A / [Nₐ(3√3/2)a²c]':'ρ = nA / (Nₐa³)';
  }
  [crystalType,$('atomicWeight'),$('latticeA'),$('hcpRatio')].forEach(el=>el?.addEventListener('input',updateDensity)); updateDensity();

  // Simple plane-intercept to Miller-index helper.
  function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){const t=b;b=a%b;a=t;}return a||1;}
  function updateMiller(){
    const vals=[$('millX'),$('millY'),$('millZ')].map(el=>Number(el.value));
    if(vals.some(v=>!Number.isFinite(v)) || vals.every(v=>v===0)){$('millerResult').textContent='Check inputs';return;}
    const reciprocals=vals.map(v=>v===0?0:1/v);
    const scaled=reciprocals.map(v=>Math.round(v*1000));
    const common=scaled.reduce((g,v)=>gcd(g,v),0)||1;
    const indices=scaled.map(v=>v/common);
    $('millerResult').textContent=`(${indices.map(v=>v<0?`\u0305${Math.abs(v)}`:v).join(' ')})`;
  }
  ['millX','millY','millZ'].forEach(id=>$(id)?.addEventListener('input',updateMiller)); updateMiller();


  // Schematic eutectic teaching diagram and phase-field calculator.
  const phaseC=$('phaseComposition'), phaseT=$('phaseTemperature');
  function updatePhase() {
    if(!phaseC||!phaseT)return;
    const C=Number(phaseC.value), T=Number(phaseT.value);
    $('phaseCompositionOut').textContent=`${C} wt% B`; $('phaseTemperatureOut').textContent=`${T}°C (schematic)`;
    let field='L', explanation='The alloy is above its liquidus in this schematic model.', phaseA=null, phaseB=null, fractionText='Single phase: liquid';
    const liquidus = C<=40 ? 900-10*C : 500+5*(C-40);
    if(T===500&&C>10&&C<90){field='L + α + β';explanation='Three phases can coexist at the eutectic temperature. Composition alone does not determine all three amounts.';fractionText='L → α + β';phaseA=10;phaseB=90;}
    else if(T<500) {
      if(C<10){field='α';explanation='A single alpha solid solution is predicted below the alpha solvus.';fractionText='Single phase: α';}
      else if(C>90){field='β';explanation='A single beta solid solution is predicted below the beta solvus.';fractionText='Single phase: β';}
      else {field='α + β';explanation='Two solid phases coexist below the eutectic temperature. Their idealized compositions are about 10 and 90 wt% B.';const fA=(90-C)/80, fB=(C-10)/80;fractionText=`α ${(100*fA).toFixed(1)}% · β ${(100*fB).toFixed(1)}%`;phaseA=10;phaseB=90;}
    } else if(T>liquidus) {
      field='L'; explanation='The selected state lies above the liquidus, so the model predicts a fully liquid field.'; fractionText='Single phase: liquid';
    } else if(C<40) {
      const alphaSolidus = C<10 ? 900-40*C : 500;
      if(T<alphaSolidus){field='α';explanation='The selected state is below the alpha solidus, so the model predicts a single alpha solid solution.';fractionText='Single phase: α';}
      else {
      field='α + L'; explanation='Liquid and alpha solid coexist. A horizontal tie-line gives the compositions of the two phases.';
      const cA=Math.max(0,Math.min(10,(900-T)/40));
      const cL=Math.max(0,Math.min(40,(900-T)/10));
      if(Math.abs(cL-cA)>1e-6){const fA=Math.max(0,Math.min(1,(cL-C)/(cL-cA)));const fL=1-fA;fractionText=`α ${(100*fA).toFixed(1)}% · L ${(100*fL).toFixed(1)}%`;phaseA=cA;phaseB=cL;} else fractionText='Near a phase boundary';
      }
    } else if(C>40) {
      const betaSolidus = C>90 ? 500+30*(C-90) : 500;
      if(T<betaSolidus){field='β';explanation='The selected state is below the beta solidus, so the model predicts a single beta solid solution.';fractionText='Single phase: β';}
      else {
      field='β + L'; explanation='Liquid and beta solid coexist. A horizontal tie-line gives the compositions of the two phases.';
      const cL=40+(T-500)/5, cB=Math.min(100,90+(T-500)/30);
      if(Math.abs(cB-cL)>1e-6){const fB=Math.max(0,Math.min(1,(C-cL)/(cB-cL)));const fL=1-fB;fractionText=`β ${(100*fB).toFixed(1)}% · L ${(100*fL).toFixed(1)}%`;phaseA=cL;phaseB=cB;} else fractionText='Near a phase boundary';
      }
    } else {field='L + α + β';explanation='At the eutectic point, liquid transforms into two solid phases at the same temperature.';fractionText='Eutectic reaction: L → α + β';phaseA=10;phaseB=90;}
    if(language==='bn'){
      explanation=field==='L + α + β'?'ইউটেকটিক তাপমাত্রায় তিনটি দশা একসঙ্গে থাকতে পারে। শুধু গঠন থেকে তাদের সবার পরিমাণ জানা যায় না।':field.includes('+')?'অনুভূমিক রেখার দুই প্রান্তে দশাগুলোর গঠন দেখো। বিপরীত বাহুর দৈর্ঘ্য থেকে ভরের ভগ্নাংশ পাওয়া যায়।':'এখানে একটি দশা আছে।';
      if(!field.includes('+'))fractionText=field+' 100%';
    }
    $('phaseField').textContent=field; $('phaseExplanation').textContent=explanation; $('phaseFractions').textContent=fractionText;
    const x=72+560*C/100, y=335-310*(T-350)/600;
    $('phaseMarker').setAttribute('cx',x); $('phaseMarker').setAttribute('cy',y);
    $('phaseMarkerLabel').setAttribute('x',Math.min(555,x+10)); $('phaseMarkerLabel').setAttribute('y',Math.max(38,y-11));
    const tie=$('phaseTieLine');
    if(phaseA!==null&&phaseB!==null){tie.setAttribute('x1',72+560*phaseA/100);tie.setAttribute('x2',72+560*phaseB/100);tie.setAttribute('y1',y);tie.setAttribute('y2',y);tie.style.display='block';}
    else tie.style.display='none';
  }
  phaseC?.addEventListener('input',updatePhase); phaseT?.addEventListener('input',updatePhase); updatePhase();new MutationObserver(updatePhase).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});


  // Property tab system.
  document.querySelectorAll('.mi111-property-tabs button').forEach(btn=>btn.addEventListener('click',()=>{
    document.querySelectorAll('.mi111-property-tabs button').forEach(b=>b.classList.toggle('active',b===btn));
    document.querySelectorAll('.mi111-property-panel').forEach(panel=>panel.hidden=panel.id!==`property${btn.dataset.property[0].toUpperCase()}${btn.dataset.property.slice(1)}`);
  }));
  function updateResistance(){const rho=Number($('resistivity').value)*1e-6, L=Number($('wireLength').value)*1e-3, A=Number($('wireArea').value)*1e-6;const R=rho*L/A;$('resistanceResult').textContent=Number.isFinite(R)?R.toPrecision(4):'Check inputs';}
  ['resistivity','wireLength','wireArea'].forEach(id=>$(id)?.addEventListener('input',updateResistance));updateResistance();
  function updateHeat(){const k=Number($('thermalK').value),A=Number($('thermalArea').value),L=Number($('thermalThickness').value)/1000,dT=Number($('thermalDelta').value);$('thermalDeltaOut').textContent=`${dT} K`;$('heatRate').textContent=`${(k*A*dT/L).toPrecision(4)} W`;}
  ['thermalK','thermalArea','thermalThickness','thermalDelta'].forEach(id=>$(id)?.addEventListener('input',updateHeat));updateHeat();


  // Composite rule-of-mixtures bounds.
  function updateComposite(){const vf=Number($('fibreFraction').value)/100,vm=1-vf,Ef=70,Em=3;const e1=vf*Ef+vm*Em;const e2=1/(vf/Ef+vm/Em);$('fibreFractionOut').textContent=`${(vf*100).toFixed(0)}%`;$('compositeModulus').textContent=`${e1.toFixed(1)} GPa`;$('compositeTransverse').textContent=`${e2.toFixed(1)} GPa`;if($('compositeStrength')) $('compositeStrength').textContent='Not estimated';
    const box=$('compositeMatrix');
    let panel=box.querySelector('canvas');
    if(!panel){panel=document.createElement('canvas');panel.width=1440;panel.height=720;panel.setAttribute('aria-hidden','true');box.replaceChildren(panel)}
    cancelAnimationFrame(box.frame992);
    const from=box.vf992??vf,start=performance.now();
    function frame(now){
     let f=matchMedia('(prefers-reduced-motion:reduce)').matches||from===vf?1:Math.min(1,(now-start)/310);
     box.vf992=from+(vf-from)*(1-(1-f)**3);
     window.studio992(panel,111,box.vf992);
     if(f<1)box.frame992=requestAnimationFrame(frame)
    }
    frame(start)
  }
  $('fibreFraction')?.addEventListener('input',updateComposite);updateComposite();

  // Module progress is kept in local storage for this browser only.
  let savedProgress=[]; try { savedProgress=JSON.parse(localStorage.getItem('mi360-mme111-progress')||'[]'); } catch (error) { savedProgress=[]; } const completed=new Set(savedProgress);
  function syncProgress(){document.querySelectorAll('.mi111-lesson').forEach(section=>{const id=section.dataset.module;const done=completed.has(id);section.querySelector('.mi111-done')?.classList.toggle('is-done',done);const btn=section.querySelector('.mi111-done-text');if(btn){btn.dataset.done=String(done);btn.textContent=done?translations[language].moduleUndone:translations[language].moduleDone;}});$('moduleCount').textContent=`${completed.size} / 7`;$('moduleProgress').style.width=`${completed.size/7*100}%`;try { localStorage.setItem('mi360-mme111-progress',JSON.stringify([...completed])); } catch (error) { /* Progress still works for the current page session. */ }}
  document.querySelectorAll('.mi111-lesson').forEach(section=>{const id=section.dataset.module;const toggle=()=>{completed.has(id)?completed.delete(id):completed.add(id);syncProgress();};section.querySelector('.mi111-done')?.addEventListener('click',toggle);section.querySelector('.mi111-done-text')?.addEventListener('click',toggle);});
  syncProgress();

  // Subtle heading reveal, reading progress and local-only service worker when served securely.
  // Heading and card reveals are handled by the shared downward-scroll-only controller in controls.js.
  function updateScroll(){const scrollable=document.documentElement.scrollHeight-window.innerHeight;const progress=scrollable>0?window.scrollY/scrollable*100:0;$('miScrollProgress').style.width=`${progress}%`;}
  window.addEventListener('scroll',updateScroll,{passive:true});updateScroll();
  if($('miYear')) $('miYear').textContent=new Date().getFullYear();

})();
