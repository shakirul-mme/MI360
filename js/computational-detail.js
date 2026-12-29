(function(){
  "use strict";
  const registry=window.MI360_COMPUTATIONAL_REGISTRY;
  const tracks=window.MI360_COMPUTATIONAL_TOOL_TRACKS||{};
  const params=new URLSearchParams(location.search), id=params.get('tool');
  const item=registry?.software.find(x=>x.id===id);
  const track=item && Object.prototype.hasOwnProperty.call(tracks,id) ? tracks[id] : null;
  const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const safeExternal=u=>/^https:\/\//i.test(String(u||''))?String(u):'#';
  const safeLocal=p=>/^[a-z0-9_./-]+$/i.test(String(p||''))&&!String(p).includes('..')?String(p):'#';
  let lang='en';
  try{lang=localStorage.getItem('mi360-language')==='bn'?'bn':'en';}catch(_){}
  const t=(en,bn)=>lang==='bn'?bn:en;
  const val=(en,bn)=>lang==='bn'?bn:en;
  const list=(en,bn)=>`<ul class="ch-track-list">${(lang==='bn'?bn:en||[]).map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`;
  const block=(titleEn,titleBn,body)=>`<section class="ch-track-block"><h3>${esc(t(titleEn,titleBn))}</h3>${body}</section>`;
  const cards=(rows)=>`<div class="ch-track-cards">${rows.map((r,i)=>`<article><span>${String(i+1).padStart(2,'0')}</span><h4>${esc(val(r[0],r[1]))}</h4><p>${esc(val(r[2],r[3]))}</p></article>`).join('')}</div>`;
  function renderTrack(){
    const section=$('#chToolTrack'),root=$('#chTrackContent');
    if(!section||!root)return;
    if(!track){section.hidden=true;return;}
    section.hidden=false;
    const workflow=cards(track.workflow||[]);
    const projects=cards(track.projects||[]);
    const refs=(track.references||[]).map(r=>`<article class="ch-track-reference"><div><span>${esc(r.kind)}</span><h4><a href="${esc(safeExternal(r.url))}" target="_blank" rel="noopener noreferrer">${esc(r.title)} ↗</a></h4><p>${esc(val(r.noteEn,r.noteBn))}</p></div></article>`).join('');
    const starter=track.starter||{};
    const starterPath=safeLocal(starter.file);
    const starterLinks = [
      starter.file ? '<a class="button button-primary" download href="'+esc(starterPath)+'">'+t('Download starter ↓','স্টার্টার ডাউনলোড ↓')+'</a>' : '',
      starter.sample ? '<a class="button button-ghost" download href="'+esc(safeLocal(starter.sample))+'">'+t('Sample data ↓','নমুনা ডেটা ↓')+'</a>' : '',
      '<details class="mi-material"><summary>'+t('Read instructions','নির্দেশনা পড়ুন')+'</summary><div class="mi-reading">'+starter.instructions+'</div></details>'
    ].join('');
    root.innerHTML=`
      <div class="ch-track-heading"><span class="section-kicker">${esc(track.batch)} / ${esc(t('TOOL-SPECIFIC LEARNING TRACK','টুল-নির্দিষ্ট লার্নিং ট্র্যাক'))}</span><h2>${esc(t('A practical path from first run to defensible research','প্রথম Run থেকে নির্ভরযোগ্য Research পর্যন্ত ব্যবহারিক শেখার পথ'))}</h2><p>${esc(val(track.summaryEn,track.summaryBn))}</p></div>
      ${block('Method and scientific scope','Method ও বৈজ্ঞানিক পরিধি',`<p>${esc(val(track.methodEn,track.methodBn))}</p>`)}
      <div class="ch-track-two-col">
        ${block('Where this tool fits','কোন কাজে এই Tool উপযোগী',list(track.bestForEn,track.bestForBn))}
        ${block('Where it is not the right tool','কোন কাজে এটি উপযুক্ত নয়',list(track.notForEn,track.notForBn))}
      </div>
      <div class="ch-track-two-col">
        ${block('Prerequisites','পূর্বপ্রস্তুতি',list(track.prerequisitesEn,track.prerequisitesBn))}
        ${block('Access, installation and licence','Access, Installation ও License',`<p>${esc(val(track.accessEn,track.accessBn))}</p>`)}
      </div>
      ${block('Tool-specific learning workflow','Tool-specific শেখার Workflow',workflow)}
      <div class="ch-track-two-col">
        ${block('Numerical convergence checklist','Numerical Convergence Checklist',list(track.convergenceEn,track.convergenceBn))}
        ${block('What the software can produce','Software থেকে কী Result পাওয়া যায়',list(track.outputsEn,track.outputsBn))}
      </div>
      ${block('Verification and validation','Verification ও Validation',list(track.validationEn,track.validationBn))}
      <div class="ch-track-two-col">
        ${block('Limitations and model assumptions','সীমাবদ্ধতা ও Model Assumption',list(track.limitationsEn,track.limitationsBn))}
        ${block('Troubleshooting starting points','সমস্যা সমাধানের প্রাথমিক নির্দেশনা',list(track.troubleshootingEn,track.troubleshootingBn))}
      </div>
      ${block('Guided learning projects','Guided Learning Project',projects)}
      ${block('Starter file and reproducibility note','Starter File ও Reproducibility Note',`<div class="ch-track-starter"><div><span>${esc(t('STARTER MATERIAL','STARTER MATERIAL'))}</span><h4>${esc(val(starter.titleEn,starter.titleBn))}</h4><p>${esc(val(starter.summaryEn,starter.summaryBn))}</p></div><div class="ch-track-starter-actions">${starterLinks}</div></div>`)}
      ${block('Official documentation and references','Official Documentation ও Reference',`<div class="ch-track-references">${refs}</div>`)}
      <p class="ch-track-boundary">${esc(t('Scope note: this is a learning track and starter library. The MI 360 build environment did not execute the solver, validate a production calculation or perform experimental validation. Always use the manual matching your installed release.','Scope Note: এটি Learning Track ও Starter Library। MI 360 Build Environment-এ Solver চালানো, Production Calculation Validate করা বা Experimental Validation করা হয়নি। Installed Release-এর সঙ্গে মিলে এমন Manual ব্যবহার করতে হবে।'))}</p>`;
  }
  function paint(){
    document.documentElement.lang=lang;document.body.classList.toggle('lang-bn',lang==='bn');
    const values={
      navRoadmap:['8-Term Roadmap','৮-টার্মের রোডম্যাপ'],navResearch:['Research Arena','রিসার্চ এরিনা'],navComputational:['Computational Hub','কম্পিউটেশনাল হাব'],navApparatus:['Apparatus & Lab Decoder','যন্ত্রপাতি ও ল্যাব ডিকোডার'],navCreator:['Creator','ক্রিয়েটর'],back:['Back to Computational Hub','Computational Hub-এ ফিরে যাও'],kicker:['COMPUTATIONAL SOFTWARE PROFILE','কম্পিউটেশনাল সফটওয়্যার প্রোফাইল'],
      academyKicker:['DIRECTORY PROFILE / CONTENT STATUS','ডিরেক্টরি প্রোফাইল / কনটেন্টের অবস্থা'],academyHeading:['Profile overview and learning status','প্রোফাইল পরিচিতি ও শেখার কনটেন্টের অবস্থা'],
      academyIntro:['This is a concise directory profile, not a complete software-specific Academy. It identifies the tool’s role, method, access route and official documentation. Tool-specific lessons, reproducible input examples, validation exercises and troubleshooting guides are not yet published in this profile. Use a dedicated Academy page when one is linked from the Computational Hub.','এটি সংক্ষিপ্ত Directory Profile, পূর্ণাঙ্গ Software-specific Academy নয়। এখানে Tool-এর ভূমিকা, Method, Access Route এবং Official Documentation পরিচয় করানো হয়েছে। Tool-specific Lesson, পুনরুৎপাদনযোগ্য Input Example, Validation Exercise ও Troubleshooting Guide এখনো এই Profile-এ প্রকাশিত হয়নি। Computational Hub-এ Dedicated Academy Page যুক্ত থাকলে সেটি অনুসরণ করো।'],
      integrityTitle:['Model verification is essential','Model Verification অপরিহার্য'],integrityText:['A software package is not a substitute for scientific judgement. Check assumptions, input data, numerical settings, convergence, uncertainty and independent validation before interpreting a result.','Software বৈজ্ঞানিক বিচারবোধের বিকল্প নয়। Result ব্যাখ্যার আগে Assumption, Input Data, Numerical Setting, Convergence, Uncertainty ও Independent Validation যাচাই করো.']
    };
    $$('[data-ch-detail]').forEach(el=>{const v=values[el.dataset.chDetail];if(v)el.textContent=v[lang==='bn'?1:0];});
    if(item){
      $('#chDetailName').textContent=item.name;$('#chDetailDescription').textContent=item.description[lang];document.title=item.name+' | MI 360 Computational Hub';
      $('#chOfficialLink').href=safeExternal(item.website);$('#chDocsLink').href=safeExternal(item.documentation);
      $('#chOfficialLink').textContent=t('Official website ↗','Official Website ↗');$('#chDocsLink').textContent=t('Documentation ↗','Documentation ↗');
      const cat=registry.categories.find(c=>c.id===item.categoryId);
      $('#chDetailTags').innerHTML=`<span>${esc(cat?.[lang]||item.categoryId)}</span><span>${esc(item.method)}</span><span>${esc(item.access)}</span>`;
      if(track){
        const k=$('[data-ch-detail="academyKicker"]'),h=$('[data-ch-detail="academyHeading"]'),p=$('[data-ch-detail="academyIntro"]');
        if(k)k.textContent=t('LEARNING PATH','শেখার পথ');
        if(h)h.textContent=t('Tool-specific learning track','টুল-নির্দিষ্ট লার্নিং ট্র্যাক');
        if(p)p.textContent=val(track.summaryEn,track.summaryBn);
        $('#chDetailModules').innerHTML=(track.workflow||[]).map((m,i)=>`<article><span>${String(i+1).padStart(2,'0')}</span><strong>${esc(val(m[0],m[1]))}</strong><small>${esc(lang==='bn'?`${track.batch||'C3'}-এ প্রকাশিত`:`Published in ${track.batch||'C3'}`)}</small></article>`).join('');
      }else{
        $('#chDetailModules').innerHTML=modules.map(m=>`<article><span>${m[0]}</span><strong>${lang==='bn'?m[2]:m[1]}</strong><small>${t('Planned topic - not yet published','পরিকল্পিত বিষয় - এখনো প্রকাশিত হয়নি')}</small></article>`).join('');
      }
    }else{
      $('#chDetailName').textContent=t('Software profile not found','Software Profile পাওয়া যায়নি');$('#chDetailDescription').textContent=t('Return to the directory and choose a listed software entry.','Directory-তে ফিরে গিয়ে তালিকাভুক্ত Software নির্বাচন করো.');$('#chOfficialLink').hidden=true;$('#chDocsLink').hidden=true;
      $('#chDetailModules').innerHTML='';
    }
    renderTrack();
    if(track && document.getElementById('miModel')){
      const el=document.createElement('nav');el.className='mil-links';
      el.innerHTML='<a class="mil-primary" href="#miModel">'+t('Try the model','মডেলটি দেখুন')+'</a><a href="#chToolTrack">'+t('Read the lesson','পাঠটি পড়ুন')+'</a>';
      document.querySelector('.ch-detail-title .mil-links')?.remove();
      document.querySelector('.ch-detail-title').append(el);
    }
  }
  const modules=[['01','Introduction & purpose','পরিচিতি ও ব্যবহার'],['02','Scientific foundations','বৈজ্ঞানিক ভিত্তি'],['03','Installation & environment','ইনস্টলেশন ও পরিবেশ'],['04','Input & model preparation','Input ও Model প্রস্তুতি'],['05','Step-by-step workflow','ধাপে ধাপে Workflow'],['06','Practical learning projects','ব্যবহারিক শেখার Project'],['07','Results & interpretation','Result ও ব্যাখ্যা'],['08','Verification & validation','Verification ও Validation'],['09','Research applications','গবেষণায় প্রয়োগ'],['10','Limitations & troubleshooting','সীমাবদ্ধতা ও সমস্যা সমাধান'],['11','Automation & advanced features','Automation ও Advanced Feature'],['12','Official resources & references','Official Resource ও Reference']];
  const btn=$('#chDetailLanguage');btn.addEventListener('click',()=>{lang=lang==='en'?'bn':'en';try{localStorage.setItem('mi360-language',lang);}catch(_){}btn.querySelector('.lang-en').classList.toggle('active',lang==='en');btn.querySelector('.lang-bn').classList.toggle('active',lang==='bn');paint();});
  $('#chYear').textContent=new Date().getFullYear();paint();
})();
