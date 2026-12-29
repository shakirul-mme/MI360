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
    const button=el('button','show-answer-button',currentLang==='bn'?'উত্তর দেখাও':'Show answer');button.type='button';button.setAttribute('aria-expanded','false');
    const answer=el('div','quick-check-answer');answer.hidden=true;appendEmphasis(answer,textOf(quick.answer));
    button.addEventListener('click',()=>{const open=answer.hidden;answer.hidden=!open;button.setAttribute('aria-expanded',String(open));button.textContent=currentLang==='bn'?(open?'উত্তর লুকাও':'উত্তর দেখাও'):(open?'Hide answer':'Show answer');});
    wrap.append(button,answer);return wrap;
  }
  function renderCaseStudy(story){
    if(!story)return null;
    const wrap=el('article','topic-case-study');
    wrap.append(labelNode(currentLang==='bn'?'বাস্তব ঘটনার পাঠ':'FAILURE STORY','case-study-kicker'));
    const h=el('h3','',textOf(story.title));wrap.append(h);
    const p=el('p','case-study-text');appendEmphasis(p,textOf(story.text||story.body));wrap.append(p);
    const storyRefs=story.references|| (story.source?[{label:'Read the source',url:story.source}]:[]);
    storyRefs.forEach(ref=>{const a=el('a','case-study-source',ref.label+' ↗');a.href=ref.url;a.target='_blank';a.rel='noopener noreferrer';wrap.append(a);});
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
        addPanel('topic-relevance','IN REAL MATERIALS','বাস্তব material-এ প্রয়োগ',rich.application);
        addPanel('topic-key','KEY RELATION / IDEA','গুরুত্বপূর্ণ সম্পর্ক / ধারণা',rich.key);
        addPanel('topic-caution','COMMON TRAP','যে ভুলটি এড়াবে',rich.misconception);
        addPanel('topic-deeper','GO ONE LEVEL DEEPER','আরও একটু গভীরে',rich.expanded);
      } else {
        addPanel('topic-concept','THE CORE IDEA','মূল ধারণা',{en:old[0],bn:old[1]||'এই ধারণা বাস্তব পদার্থের গঠন, প্রক্রিয়াকরণ ও কর্মক্ষমতা বুঝতে সাহায্য করে।'});
        addPanel('topic-relevance','IN REAL MATERIALS','বাস্তব material-এ প্রয়োগ',{en:old[1]||'This idea helps interpret material behaviour in practice.',bn:old[1]||'এই ধারণা বাস্তব প্রয়োগে material-এর আচরণ বুঝতে সাহায্য করে।'});
      }
      if(topic.group)b.append(el('div','topic-group',topic.group));
      b.append(el('div','topic-syllabus-label',currentLang==='bn'?'আমাদের syllabus-এ রয়েছে':'OUR SYLLABUS COVERS'));
      if(currentLang==='bn'&&rich?.syllabusBn){b.append(el('p','topic-syllabus-translation',rich.syllabusBn));}
      else {const ul=el('ul','topic-syllabus');topic.details.forEach(line=>{const clean=line.replace(/^\s*[-•]\s*/,'').trim();if(clean){const li=el('li');appendEmphasis(li,clean);ul.append(li);}});b.append(ul);}

      if(rich?.references?.length){const refs=el('div','topic-reference-list');refs.append(labelNode(currentLang==='bn'?'আরও যাচাই করে পড়ো':'FURTHER READING'));rich.references.forEach(ref=>{const a=el('a','case-study-source',ref.label+' ↗');a.href=ref.url;a.target='_blank';a.rel='noopener noreferrer';refs.append(a);});b.append(refs);}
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
  function renderOpening(){
    const opening=batchGuide?.opening;const source=opening||course.openingQuestion;
    setText('courseQuestion',opening?.question||source.question);
    if(!openingOrder.length||openingOrder.length!==source.options.length)openingOrder=optionOrder(source.options.length,source.answerIndex??0);
    const correctPosition=openingOrder.indexOf(source.answerIndex??0);
    const options=$('courseQuestionOptions');options.replaceChildren();
    openingOrder.forEach((originalIndex,displayIndex)=>{const option=source.options[originalIndex];const b=el('button','course-answer-option',opening?textOf(option):option);b.type='button';if(selectedAnswer===displayIndex)b.classList.add('selected');b.addEventListener('click',()=>{selectedAnswer=displayIndex;renderOpening();});options.append(b);});
    const feedback=$('courseFeedback'),why=$('courseWhy'),explore=$('exploreCourseButton');
    if(selectedAnswer!==null){const correct=selectedAnswer===correctPosition;feedback.hidden=false;$('courseFeedbackMessage').textContent=currentLang==='bn'?(correct?'সঠিক! আরও গভীরভাবে জানতে এই কোর্সটি ঘুরে দেখো।':'তুমি কাছাকাছি পৌঁছেছ! ধারণা আরও মজবুত করতে কোর্সটি ঘুরে দেখো।'):(correct?'Correct! Explore this course to dive deeper.':"You're close! Explore the course to strengthen your understanding.");
      why.hidden=false;setText('courseWhyText',opening?.why||source.whyItMatters);explore.hidden=!$('courseLearningContent').hidden;
    } else {feedback.hidden=true;why.hidden=true;explore.hidden=true;}
  }
  function renderCoreContent(){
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
      a.append(el('span','course-resource-institution',ref.institution||'Learning resource'));
      a.append(el('strong','course-resource-title',textOf(ref.title)));
      a.append(el('p','course-resource-description',textOf(ref.description)));
      a.append(el('span','course-resource-open',currentLang==='bn'?'রিসোর্স খুলে পড়ো ↗':'Open resource ↗'));
      grid.append(a);
    });
    if(!grid.children.length)section.hidden=true;
  }

  let phaseDiagramListenersBound=false;
  function micro99(field,fa,C){
    const card=document.querySelector('.phase-diagram-plot-card');
    let canvas=$('micro99');
    if(!canvas){
      canvas=document.createElement('canvas');canvas.id='micro99';canvas.width=720;canvas.height=210;
      const key=document.createElement('div');key.className='key99';key.innerHTML='<span>α</span><span>β</span><span>L</span>';
      card.append(canvas,key)
    }
    canvas.setAttribute('aria-label',(currentLang==='bn'?'মাইক্রোস্ট্রাকচার · ':'Microstructure · ')+field);
    const ctx=canvas.getContext('2d'),a='#e4b071',b='#63c8c5',l='#502843',solid=!field.includes('L'),eut=field==='L + α + β';
    const primary=C<40?a:b;
    ctx.fillStyle=field==='α'?a:field==='β'?b:l;ctx.fillRect(0,0,720,210);
    if(field==='α + β'||eut){
      const fraction=eut ? .625 : Math.min(.98,Math.max(.02,fa));
      for(let j=0;j<3;j++)for(let i=0;i<9;i++){
        ctx.save();ctx.beginPath();
        for(const [a,b] of [[i,j],[i+1,j],[i+1,j+1],[i,j+1]]){
          ctx.lineTo(a*80+(a>0&&a<9?19*Math.sin(7*a+3*b):0),b*70+(b>0&&b<3?17*Math.cos(6*a+4*b):0));
        }
        ctx.closePath();ctx.clip();ctx.translate(i*80+40,j*70+35);ctx.rotate(Math.sin(i*32+j*19)*1.6);
        ctx.fillStyle=b;ctx.fillRect(-90,-90,180,180);ctx.fillStyle=a;
        for(let n=-90;n<90;n+=9)ctx.fillRect(n,-90,9*fraction,180);
        ctx.restore()
      }
    }
    const f=eut ? .36 : solid?(field==='α + β'?Math.min(.85,Math.abs(C-40)/55):0):field==='L'?0:field==='α + L'?fa:1-fa;
    for(let n=0;n<48;n++){
      const x=30+n%12*60+19*Math.sin(n*4.37),y=25+Math.floor(n/12)*54+18*Math.cos(n*17.2);
      if(f>0){
        ctx.save();ctx.translate(x,y);ctx.rotate(n*2.45);const radius=Math.sqrt(f)*(1+.36*Math.sin(n*78.5));ctx.scale(radius,radius);ctx.fillStyle=primary;ctx.strokeStyle='#26162655';ctx.lineWidth=.8;
        for(let k=0;k<4;k++){
          ctx.rotate(Math.PI/2);ctx.beginPath();ctx.moveTo(-9,0);
          for(let m=0;m<5;m++){ctx.lineTo(-16+m*2,-8-m*7);ctx.lineTo(-6+m,-6-m*7)}
          ctx.lineTo(0,-44);ctx.lineTo(9,0);ctx.closePath();ctx.fill();ctx.stroke()
        }
        ctx.restore()
      }
      if(!solid){ctx.fillStyle='#f6d9ba66';ctx.beginPath();ctx.arc(x+9,y+13,1.4,0,Math.PI*2);ctx.fill()}
    }
    if(eut){ctx.fillStyle=l;for(let i=0;i<8;i++){ctx.beginPath();ctx.ellipse(40+i*89,97+51*Math.sin(i*5),23,11,i,0,Math.PI*2);ctx.fill()}}
    const key=canvas.nextElementSibling;key.dataset.caption=currentLang==='bn'?'দশার ধারণাচিত্র · পরিমাণ আনুপাতিক নয়':'Illustrative microstructure · not quantitative';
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
    label.setAttribute('x',x>590?x-12:x+12);label.setAttribute('y',Math.max(43,y-12));label.setAttribute('text-anchor',x>590?'end':'start');
    label.textContent=currentLang==='bn'?`নির্বাচিত: ${C} wt% B, ${T} °C`:`Selected: ${C} wt% B, ${T} °C`;
    $('coursePhaseCompositionOut').textContent=`${C} wt% B`;
    $('coursePhaseTemperatureOut').textContent=`${T} °C`;

    let field='',explanation='',fractionText='',tieText='',showTie=false,ca=0,cb=100,phaseA='α',phaseB='β',fa=null,fb=null;
    if(Math.abs(T-Te)<1e-9&&C>10&&C<90){
      field='L + α + β';
      explanation=currentLang==='bn'?'ইউটেকটিক তাপমাত্রায় ৪০ wt% B-যুক্ত অবশিষ্ট তরল একসঙ্গে α ও β দশায় রূপান্তরিত হতে পারে।':'At the eutectic temperature the remaining liquid at 40 wt% B can transform into α and β together.';
      fractionText=currentLang==='bn'?'তিনটি দশা থাকতে পারে। শুধু গঠন থেকে পরিমাণ নির্ণয় করা যায় না।':'Three phases can coexist. Composition alone cannot fix their amounts.';
      tieText=currentLang==='bn'?'এখানে সাধারণ two-phase lever-rule tie-line প্রযোজ্য নয়।':'The ordinary two-phase lever-rule tie line does not apply at this eutectic temperature.';
    }else if(T<Te){
      ca=Math.max(0,10-(Te-T)*.03);cb=Math.min(100,90+(Te-T)*.03);
      if(C<ca){field='α';explanation=currentLang==='bn'?'নির্বাচিত composition α-এর solid-solubility limit-এর ভেতরে। তাই এখানে একটি α solid solution স্থিতিশীল।':'The selected composition lies within the α solid-solubility limit, so a single α solid solution is stable.';}
      else if(C>cb){field='β';explanation=currentLang==='bn'?'নির্বাচিত composition β-এর solid-solubility limit-এর ভেতরে। তাই এখানে একটি β solid solution স্থিতিশীল।':'The selected composition lies within the β solid-solubility limit, so a single β solid solution is stable.';}
      else{
        field='α + β';showTie=true;phaseA='α';phaseB='β';
        fa=(cb-C)/(cb-ca);fb=(C-ca)/(cb-ca);
        explanation=currentLang==='bn'?'Eutectic temperature-এর নিচে composition দুই solid-solubility limit-এর মাঝখানে। তাই α ও β phase একসঙ্গে থাকে।':'Below the eutectic temperature, this composition lies between the two solid-solubility limits, so α and β coexist.';
        fractionText=`α ${fmt(100*fa,1)}% · β ${fmt(100*fb,1)}%`;
        tieText=currentLang==='bn'?`Tie-line endpoints: Cα ≈ ${fmt(ca,1)} এবং Cβ ≈ ${fmt(cb,1)} wt% B।`:`Tie-line endpoints: Cα ≈ ${fmt(ca,1)} and Cβ ≈ ${fmt(cb,1)} wt% B.`;
      }
    }else if(C<Ce){
      const liquidus=950-8.75*C,solidus=950-35*C;
      if(T>liquidus){field='L';explanation=currentLang==='bn'?'নির্বাচিত অবস্থা liquidus curve-এর ওপরে। Alloy সম্পূর্ণ liquid।':'The selected state is above the liquidus curve. The alloy is fully liquid.';}
      else if(T<solidus){field='α';explanation=currentLang==='bn'?'নির্বাচিত অবস্থা solidus boundary-এর নিচে। এখানে একক α solid solution থাকে।':'The selected state is below the solidus boundary, within the single-phase α solid-solution field.';}
      else{
        field='α + L';showTie=true;phaseA='α';phaseB='L';ca=Math.max(0,(950-T)/35);cb=Math.min(40,(950-T)/8.75);
        if(cb<=ca){showTie=false;field='α + L';fractionText=currentLang==='bn'?'Phase boundary-এর খুব কাছে':'Near a phase boundary';tieText='';}
        else{fa=(cb-C)/(cb-ca);fb=(C-ca)/(cb-ca);fractionText=`α ${fmt(100*fa,1)}% · L ${fmt(100*fb,1)}%`;tieText=currentLang==='bn'?`Tie-line endpoints: Cα ≈ ${fmt(ca,1)} এবং CL ≈ ${fmt(cb,1)} wt% B।`:`Tie-line endpoints: Cα ≈ ${fmt(ca,1)} and CL ≈ ${fmt(cb,1)} wt% B.`;}
        explanation=currentLang==='bn'?'এটি α + liquid দুই-phase field। তাপমাত্রা কমলে liquid থেকে α crystal তৈরি হতে থাকে।':'This is the α + liquid two-phase field. On cooling, α crystals form from the remaining liquid.';
      }
    }else if(C>Ce){
      const liquidus=Te+(C-Ce)*(250/60),solidus=Te+(C-90)*25;
      if(T>liquidus){field='L';explanation=currentLang==='bn'?'নির্বাচিত অবস্থা liquidus curve-এর ওপরে। Alloy সম্পূর্ণ liquid।':'The selected state is above the liquidus curve. The alloy is fully liquid.';}
      else if(C>90&&T<solidus){field='β';explanation=currentLang==='bn'?'নির্বাচিত composition β solidus boundary-এর নিচে, তাই একক β solid solution স্থিতিশীল।':'The selected composition is below the β solidus boundary, so a single β solid solution is stable.';}
      else{
        field='β + L';showTie=true;phaseA='L';phaseB='β';ca=Math.max(40,Ce+(T-Te)*(60/250));cb=Math.min(100,90+(T-Te)/25);
        if(cb<=ca){showTie=false;fractionText=currentLang==='bn'?'Phase boundary-এর খুব কাছে':'Near a phase boundary';tieText='';}
        else{fa=(cb-C)/(cb-ca);fb=(C-ca)/(cb-ca);fractionText=`L ${fmt(100*fa,1)}% · β ${fmt(100*fb,1)}%`;tieText=currentLang==='bn'?`Tie-line endpoints: CL ≈ ${fmt(ca,1)} এবং Cβ ≈ ${fmt(cb,1)} wt% B।`:`Tie-line endpoints: CL ≈ ${fmt(ca,1)} and Cβ ≈ ${fmt(cb,1)} wt% B.`;}
        explanation=currentLang==='bn'?'এটি β + liquid দুই-phase field। Cooling-এর সময় liquid থেকে β primary solid গঠিত হয়।':'This is the β + liquid two-phase field. During cooling, primary β solid forms from the liquid.';
      }
    }else{field='L';explanation=currentLang==='bn'?'Eutectic composition-এ eutectic temperature-এর ওপরে alloy liquid অবস্থায় থাকে।':'At the eutectic composition, the alloy is liquid above the eutectic temperature.';}

    micro99(field,fa,C);$('coursePhaseField').textContent=field;
    $('coursePhaseExplanation').textContent=explanation;
    $('coursePhaseFractions').textContent=fractionText|| (currentLang==='bn'?'একটি phase; tie-line প্রয়োজন নেই':'Single phase; no tie line required');
    $('coursePhaseTieExplanation').textContent=tieText|| (currentLang==='bn'?'Single-phase field-এ phase fraction ১০০%।':'In a single-phase field, that phase fraction is 100%.');
    const phaseLabel={'L':currentLang==='bn'?'তরল (L)':'Liquid (L)','α':currentLang==='bn'?'আলফা (α) solid solution':'Alpha (α) solid solution','β':currentLang==='bn'?'বিটা (β) solid solution':'Beta (β) solid solution','α + β':currentLang==='bn'?'আলফা + বিটা':'Alpha + beta','α + L':currentLang==='bn'?'আলফা + তরল':'Alpha + liquid','β + L':currentLang==='bn'?'বিটা + তরল':'Beta + liquid','L + α + β':currentLang==='bn'?'তরল + আলফা + বিটা':'Liquid + alpha + beta'};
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
