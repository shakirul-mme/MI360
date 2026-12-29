(() => {
  'use strict';
  const data = window.MI360_PHENOMENA;
  if (!data || !Array.isArray(data.items)) return;
  const items = data.items;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isBn = () => document.body.classList.contains('lang-bn');
  const esc = (value) => String(value ?? '').replace(/[&<>"']/g, (ch) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const txt = (item, key) => item[key + (isBn() ? 'Bn' : '')] || item[key] || '';
  const scopeMeta = {
    'Mechanical & Deformation': {bn:'যান্ত্রিক আচরণ ও বিকৃতি', intro:'See how materials bend, strengthen, stretch, crack and sometimes recover.', introBn:'উপাদান কীভাবে বাঁকে, শক্ত হয়, প্রসারিত হয়, ফাটে-কখনো আবার আগের অবস্থায় ফিরে আসে-তা দেখুন।', visual:'mechanical'},
    'Phase & Thermal': {bn:'ফেজ ও তাপীয় ঘটনা', intro:'Explore how heat, cooling and atomic rearrangement create new phases and patterns.', introBn:'তাপ, শীতলতা ও Atom-এর পুনর্বিন্যাস কীভাবে নতুন Phase ও গঠন তৈরি করে, তা জানুন।', visual:'phase'},
    'Electrical & Quantum': {bn:'বৈদ্যুতিক ও কোয়ান্টাম ঘটনা', intro:'Discover how electrons, electric fields and quantum effects shape material behaviour.', introBn:'Electron, Electric Field ও Quantum Effect কীভাবে উপাদানের আচরণ নিয়ন্ত্রণ করে, তা আবিষ্কার করুন।', visual:'electrical'},
    'Magnetic Phenomena': {bn:'চৌম্বকীয় ঘটনা', intro:'Uncover how magnetic moments align, interact and respond to applied fields.', introBn:'Magnetic Moment কীভাবে সাজে, পরস্পরের সঙ্গে মিথস্ক্রিয়া করে এবং বাহ্যিক Field-এ সাড়া দেয়, তা বুঝুন।', visual:'magnetic'},
    'Optical Phenomena': {bn:'আলোকীয় ঘটনা', intro:'Follow the ways materials absorb, emit, bend and structure light into striking effects.', introBn:'উপাদান কীভাবে আলো শোষণ, নির্গমন, প্রতিসরণ ও নিয়ন্ত্রণ করে আকর্ষণীয় প্রভাব তৈরি করে, তা দেখুন।', visual:'optical'},
    'Surface & Fluid Phenomena': {bn:'পৃষ্ঠ ও তরল-সংক্রান্ত ঘটনা', intro:'Explore droplets, wetting, capillary flow and the surprising physics of interfaces.', introBn:'জলবিন্দু, Wetting, Capillary Flow এবং Interface-এর বিস্ময়কর পদার্থবিজ্ঞান জানুন।', visual:'surface'},
    'Corrosion & Diffusion': {bn:'ক্ষয় ও বিসরণ', intro:'See how atoms and ions move-and how those tiny changes protect or damage materials.', introBn:'Atom ও Ion কীভাবে চলাচল করে এবং ক্ষুদ্র এই পরিবর্তন কীভাবে উপাদানকে রক্ষা বা ক্ষতিগ্রস্ত করে, তা জানুন।', visual:'diffusion'},
    'Energy & Functional Materials': {bn:'শক্তি ও কার্যকরী উপাদান', intro:'Meet materials that turn light, heat, pressure or electricity into useful responses.', introBn:'যেসব উপাদান আলো, তাপ, চাপ বা বিদ্যুৎকে কার্যকর Response-এ রূপান্তর করে, তাদের জানুন।', visual:'energy'}
  };
  const groupOrder = Object.keys(scopeMeta);
  const scopeSvg = (type, label = '') => {
    const head = `<svg class="scope-visual scope-visual-${type}" viewBox="0 0 360 170" role="img" aria-label="${esc(label || type)} scope animation" xmlns="http://www.w3.org/2000/svg">`;
    const tail = '</svg>';
    const drawings = {
      mechanical:`<path d="M64 84H296" stroke="#d7b985" stroke-opacity=".3" stroke-width="2" stroke-dasharray="4 7"/><path class="mech-specimen" d="M108 73H252L238 97H122Z" fill="#d6ad78" fill-opacity=".26" stroke="#e9c58f" stroke-width="2"/><path class="mech-arrow mech-left" d="M110 85H42m10-9-10 9 10 9" fill="none" stroke="#f2d8a8" stroke-width="3" stroke-linecap="round"/><path class="mech-arrow mech-right" d="M250 85h68m-10-9 10 9-10 9" fill="none" stroke="#f2d8a8" stroke-width="3" stroke-linecap="round"/><path d="M145 112v16m70-16v16" stroke="#b78e62" stroke-width="2"/>`,
      phase:`<rect x="40" y="38" width="280" height="94" rx="10" fill="#e4c18e" fill-opacity=".05" stroke="#d8b783" stroke-opacity=".5"/><path class="phase-front" d="M180 39V131" stroke="#f4d8a5" stroke-width="3"/><g fill="#e8bd78" fill-opacity=".85"><circle cx="66" cy="62" r="5"/><circle cx="98" cy="62" r="5"/><circle cx="130" cy="62" r="5"/><circle cx="66" cy="94" r="5"/><circle cx="98" cy="94" r="5"/><circle cx="130" cy="94" r="5"/><circle cx="66" cy="118" r="5"/><circle cx="98" cy="118" r="5"/><circle cx="130" cy="118" r="5"/></g><g class="phase-lattice" fill="#f3d9aa"><circle cx="220" cy="62" r="4"/><circle cx="252" cy="62" r="4"/><circle cx="284" cy="62" r="4"/><circle cx="220" cy="94" r="4"/><circle cx="252" cy="94" r="4"/><circle cx="284" cy="94" r="4"/><circle cx="220" cy="118" r="4"/><circle cx="252" cy="118" r="4"/><circle cx="284" cy="118" r="4"/></g><path class="phase-heat" d="M75 24q-10-12 0-20m34 20q-10-12 0-20m34 20q-10-12 0-20" fill="none" stroke="#e8bd78" stroke-width="2.5"/>`,
      electrical:`<path d="M42 86H318" stroke="#b99668" stroke-opacity=".28" stroke-dasharray="4 7"/><rect x="169" y="39" width="20" height="94" rx="4" fill="#d8b783" fill-opacity=".25" stroke="#e8bd78"/><path class="quantum-wave" d="M42 86C66 26 90 26 114 86S162 146 180 86S228 26 252 86S294 146 318 86" fill="none" stroke="#f0d6a5" stroke-width="3" stroke-linecap="round"/><circle class="quantum-packet" cx="76" cy="57" r="7" fill="#fff0ce"/>`,
      magnetic:`<rect x="135" y="64" width="90" height="42" rx="6" fill="#713e4c" stroke="#e8bd78" stroke-width="1.5"/><path d="M180 64v42" stroke="#e8bd78" stroke-opacity=".8"/><text x="153" y="91" fill="#f5e7d6" font-size="19" font-family="sans-serif">N</text><text x="193" y="91" fill="#f5e7d6" font-size="19" font-family="sans-serif">S</text><g class="magnetic-lines" fill="none" stroke="#e6c18a" stroke-width="2"><path d="M135 69C72 10 35 48 35 85s37 75 100 16"/><path d="M135 80C92 43 65 58 65 85s27 42 70 5"/><path d="M225 69c63-59 100-21 100 16s-37 75-100 16"/><path d="M225 80c43-37 70-22 70 5s-27 42-70 5"/></g>`,
      optical:`<path d="M38 84H322" stroke="#b99668" stroke-opacity=".28" stroke-dasharray="4 7"/><path d="M142 40 208 84 142 128Z" fill="#d8b783" fill-opacity=".13" stroke="#e8bd78" stroke-width="2"/><path class="light-in" d="M35 84H142" stroke="#fff0c8" stroke-width="4"/><path class="light-out light-red" d="M208 84 318 42" stroke="#e7b36f" stroke-width="3"/><path class="light-out light-blue" d="M208 84 318 84" stroke="#a8d4dc" stroke-width="3"/><path class="light-out light-violet" d="M208 84 318 126" stroke="#c4a8db" stroke-width="3"/><circle class="light-pulse" cx="70" cy="84" r="5" fill="#fff8de"/>`,
      surface:`<path d="M36 120H324" stroke="#e4c18e" stroke-width="4" stroke-linecap="round"/><path class="surface-drop" d="M180 36C165 57 135 82 135 98a45 26 0 0 0 90 0c0-16-30-41-45-62Z" fill="#8fc4cb" fill-opacity=".5" stroke="#c8e6e3" stroke-width="2"/><path class="surface-ripple" d="M104 121q76 18 152 0" fill="none" stroke="#e8bd78" stroke-width="2" stroke-dasharray="5 7"/><path d="M135 98Q180 116 225 98" fill="none" stroke="#f3d9aa" stroke-opacity=".5"/>`,
      diffusion:`<rect x="36" y="42" width="288" height="86" rx="8" fill="#b88f69" fill-opacity=".13" stroke="#d8b783"/><rect x="36" y="42" width="92" height="86" rx="8" fill="#d6a66e" fill-opacity=".18"/><path class="diffusion-front" d="M128 43V127" stroke="#f3d8a5" stroke-width="3" stroke-dasharray="5 5"/><g class="diffusion-ions" fill="#f3d8a5"><circle cx="76" cy="64" r="4"/><circle cx="96" cy="104" r="4"/><circle cx="154" cy="77" r="4"/><circle cx="190" cy="105" r="4"/><circle cx="235" cy="64" r="4"/><circle cx="278" cy="96" r="4"/></g><path class="diffusion-flow" d="M72 85H284m-10-8 10 8-10 8" fill="none" stroke="#e8bd78" stroke-width="2"/>`,
      energy:`<rect x="45" y="58" width="92" height="56" rx="8" fill="#d8b783" fill-opacity=".08" stroke="#e8bd78" stroke-width="2"/><rect x="137" y="75" width="9" height="22" rx="2" fill="#e8bd78"/><path class="energy-charge" d="M59 72H121V100H59Z" fill="#e8bd78" fill-opacity=".65"/><path class="energy-flow" d="M160 86H232m-10-8 10 8-10 8" fill="none" stroke="#f3d8a5" stroke-width="3"/><circle class="energy-pulse" cx="250" cy="86" r="19" fill="#e8bd78" fill-opacity=".12" stroke="#e8bd78"/><path d="M250 74v24m-9-12h18" stroke="#f3d8a5" stroke-width="2"/>`
    };
    return head+(drawings[type]||'')+tail;
  };

  function applyCatalogCopy() {
    const copy = {
      phenomenaKicker: isBn() ? 'বিজ্ঞানের বিস্ময়কর আচরণ' : 'SCIENCE THAT FEELS LIKE MAGIC',
      phenomenaIntro: isBn() ? 'উপাদানের বিস্ময়কর আচরণকে আটটি বৈজ্ঞানিক বিভাগে সাজানো হয়েছে। প্রতিটি বিভাগে রয়েছে সংশ্লিষ্ট ফেনোমেনাগুলোর পরিচিতি ও বিস্তারিত জানার সুযোগ।' : 'Explore surprising material behaviours through eight clear scientific scopes, each bringing related phenomena together in one focused collection.',
      phenomenaLead: isBn() ? 'আকৃতি মনে রাখা ধাতু থেকে পানি-প্রতিরোধী পৃষ্ঠ এবং আলো থেকে বিদ্যুৎ তৈরি করা উপাদান পর্যন্ত, পদার্থের অসাধারণ আচরণের পেছনের বিজ্ঞান আবিষ্কার করুন।' : 'From metals that remember their shape to water-repelling surfaces and materials that turn light into electricity, discover the science behind extraordinary material behaviour.'
    };
    Object.entries(copy).forEach(([id,value])=>{const el=document.getElementById(id);if(el)el.textContent=value;});
    const title=document.getElementById('phenomenaTitle');if(title)title.innerHTML=isBn()?'<em>ফেনোমেনাল</em>':'<em>Phenomenal</em>';
  }

  function renderScopeOverview() {
    applyCatalogCopy();
    const grid=document.getElementById('phenomenaScopeGrid'); if(!grid)return;
    const groups=groupOrder.map((category,index)=>{
      const meta=scopeMeta[category], count=items.filter(x=>x.category===category).length;
      return `<a class="phenomena-scope-card morph-card" href="phenomenon-group.html?group=${encodeURIComponent(category)}" data-scope-card style="--scope-index:${index}"><div class="scope-card-visual">${scopeSvg(meta.visual, isBn()?meta.bn:category)}<span class="scope-card-index">${String(index+1).padStart(2,'0')}</span></div><div class="scope-card-copy"><span class="phenomena-card-category">${isBn()?'বৈজ্ঞানিক বিভাগ':'SCIENTIFIC SCOPE'}</span><h3>${esc(isBn()?meta.bn:category)}</h3><p>${esc(isBn()?meta.introBn:meta.intro)}</p><div class="scope-card-foot"><span>${count} ${isBn()?'টি ফেনোমেনা':'phenomena'}</span><b>${isBn()?'গ্রুপটি দেখুন':'Explore scope'} <i>↗</i></b></div></div></a>`;
    }).join('');
    grid.innerHTML=groups;
    const count=document.getElementById('phenomenaCount');if(count)count.textContent=isBn()?`${items.length.toLocaleString("bn-BD")}টি ফেনোমেনা · ৮টি বিভাগ`:`${items.length} phenomena · 8 scopes`;
    revealCards('[data-scope-card]');
  }

  function renderGroupPage() {
    const root=document.getElementById('phenomenonGroupContent');if(!root)return;
    const category=new URLSearchParams(location.search).get('group');
    const meta=scopeMeta[category];
    if(!meta){root.innerHTML=`<div class="phenomenon-not-found"><span class="section-kicker">MI 360 / FUN PHENOMENA</span><h2>${isBn()?'বিভাগ পাওয়া যায়নি':'Collection not found'}</h2><p>${isBn()?'সব বিভাগ-এর তালিকায় ফিরে যান।':'Return to the scope overview.'}</p><a class="button button-primary" href="phenomena.html">${isBn()?'সব বিভাগ':'All scopes'} ↗</a></div>`;return;}
    const keepQuery=root.querySelector('#groupPhenomenaSearch')?.value||'';
    const list=items.filter(x=>x.category===category);
    const heading=document.getElementById('pageIntroTitle');if(heading)heading.textContent=isBn()?meta.bn:category;
    const intro=document.getElementById('pageIntroText');if(intro)intro.textContent=isBn()?meta.introBn:meta.intro;
    const kicker=document.getElementById('pageIntroKicker');if(kicker)kicker.textContent=isBn()?'MI 360 / ফেনোমেনা সংগ্রহ':'MI 360 / PHENOMENA COLLECTION';const back=document.querySelector('#pageIntro .text-link');if(back)back.textContent=isBn()?'← সব বিভাগ-এ ফিরে যান':'← Back to all scopes';
    const cardMarkup=list.map(item=>`<a class="phenomenon-title-card morph-card" href="phenomenon-detail.html?id=${encodeURIComponent(item.id)}"><h3>${esc(txt(item,'title'))}<span aria-hidden="true">↗</span></h3></a>`).join('');
    root.innerHTML=`<div class="phenomenon-group-shell"><div class="phenomenon-detail-top"><a class="phenomenon-back" href="phenomena.html">← ${isBn()?'সব বিভাগ':'All scopes'}</a><span class="phenomenon-detail-index">${list.length} ${isBn()?'টি ফেনোমেনা':'PHENOMENA'}</span></div><div class="phenomenon-group-label"><span class="phenomena-card-category">${isBn()?'এই বিভাগ-এর ফেনোমেনা':'PHENOMENA IN THIS SCOPE'}</span></div><label class="phenomena-search group-search"><span aria-hidden="true">⌕</span><input id="groupPhenomenaSearch" type="search" placeholder="${isBn()?'এই বিভাগ-এ ফেনোমেনা খুঁজুন…':'Search within this scope…'}" aria-label="Search within collection"></label><div class="phenomenon-title-grid" id="phenomenonTitleGrid">${cardMarkup}</div><p class="phenomena-empty" id="groupPhenomenaEmpty" hidden>${isBn()?'কোনো মিল পাওয়া যায়নি।':'No matching phenomenon found.'}</p></div>`;
    const search=root.querySelector('#groupPhenomenaSearch');
    search.value=keepQuery;
    search.addEventListener('input',()=>{const q=search.value.trim().toLocaleLowerCase();let shown=0;root.querySelectorAll('.phenomenon-title-card').forEach((card,i)=>{const item=list[i],hay=[item.title,item.titleBn,item.teaser,item.teaserBn].join(' ').toLocaleLowerCase();const yes=!q||hay.includes(q);card.hidden=!yes;if(yes)shown++;});root.querySelector('#groupPhenomenaEmpty').hidden=shown>0;});
    if(keepQuery)search.dispatchEvent(new Event('input'));
    document.title=`${isBn()?meta.bn:category} | Phenomenal | MI 360`;
    revealCards('.phenomenon-title-card');
  }

  function revealCards(selector='[data-phenomenon-card]') {
    const cards=document.querySelectorAll(selector);
    if (window.MI360ScrollMorph?.scan) {
      cards.forEach(card=>window.MI360ScrollMorph.scan(card));
      return;
    }
    // Safe fallback: keep cards visible, without triggering a reveal animation.
    cards.forEach(card=>card.classList.add('is-visible'));
  }

  function renderDetail() {
    const root=document.getElementById('phenomenonDetail');if(!root)return;
    const id=new URLSearchParams(location.search).get('id');
    const index=items.findIndex(item=>item.id===id),item=items[index];
    if(!item){root.innerHTML=`<div class="phenomenon-not-found"><span class="section-kicker">MI 360 / FUN PHENOMENA</span><h2>${isBn()?'ফেনোমেনাটি পাওয়া যায়নি':'Phenomenon not found'}</h2><p>${isBn()?'নিজের Scope থেকে একটি বিষয় নির্বাচন করুন।':'Choose a phenomenon from its collection.'}</p><a class="button button-primary" href="phenomena.html">${isBn()?'সব বিভাগ':'All scopes'} ↗</a></div>`;return;}
    const siblings=items.filter(x=>x.category===item.category),localIndex=siblings.findIndex(x=>x.id===item.id);
    const prev=siblings[(localIndex-1+siblings.length)%siblings.length],next=siblings[(localIndex+1)%siblings.length];
    const meta=scopeMeta[item.category];
    const scholarUrl='https://scholar.google.com/scholar?hl=en&q='+encodeURIComponent(item.researchQuery||item.title+' materials science');
    const safeUrl=(u)=>/^https:\/\//i.test(String(u||''))?String(u):'#';
    const refs=Array.isArray(item.references)?item.references:[];
    const referenceBlock=refs.length?`<section class="phenomenon-evidence-section"><div class="phenomenon-section-kicker">${isBn()?'নির্বাচিত গবেষণা ও প্রকাশনা':'SELECTED RESEARCH & PUBLICATIONS'}</div><h2>${isBn()?'নির্বাচিত Reference':'Selected references'}</h2><div class="phenomenon-reference-grid">${refs.map(r=>{const href=safeUrl(r.url||(r.doi?'https://doi.org/'+r.doi:''));return `<article class="phenomenon-reference-card"><span>${esc(isBn()?(r.kind==='Book'?'বই':'প্রকাশনা'):r.kind||'Publication')} · ${esc(r.year||'')}</span><h3><a href="${esc(href)}" target="_blank" rel="noopener noreferrer">${esc(r.title)} ↗</a></h3><p class="phenomenon-reference-authors">${esc(r.authors||'')}</p><p class="phenomenon-reference-citation">${esc([r.journal,r.volume?(r.volume+(r.issue?'('+r.issue+')':'')):'',r.pages,r.publisher,r.year].filter(Boolean).join(' · '))}</p><p>${esc(isBn()?(r.noteBn||r.noteEn||''):(r.noteEn||''))}</p>${r.doi?`<small>DOI: ${esc(r.doi)}</small>`:(r.reportNumber?`<small>Report: ${esc(r.reportNumber)}</small>`:'')}<small class="phenomenon-reference-status">${r.identityStatus==='crossref_metadata_matched'?(isBn()?'Crossref-এ প্রকাশনার পরিচয় মিলেছে। প্রতিটি দাবির প্রমাণ আলাদা করে যাচাই করুন।':'Publication details matched in Crossref. Check individual claims against the paper.'):(isBn()?'প্রকাশকের মূল নথি দেখুন।':'Consult the original publication record.')}</small><button type="button" class="action76" data-paper76="${esc(JSON.stringify({title:r.title,authors:r.authors,year:r.year,journal:r.journal,doi:r.doi||href}))}">${isBn()?'প্রজেক্টে রাখো':'Save to project'}</button></article>`;}).join('')}</div></section>`:`<a class="phenomenon-research-link" href="${scholarUrl}" target="_blank" rel="noopener noreferrer"><span class="research-link-copy"><small>${isBn()?'আরও জানুন':'GO DEEPER'}</small><strong>${isBn()?'গবেষণা ও বিস্তারিত তথ্য দেখুন':'Explore research & further details'}</strong><em>${isBn()?'বিশ্বস্ত গবেষণা ও প্রকাশনা খুঁজুন':'Find research papers and technical references'}</em></span><b aria-hidden="true">↗</b></a>`;
    const factors=item.controlFactors?`<article class="phenomenon-evidence-card"><span>${isBn()?'নিয়ন্ত্রণকারী বিষয়':'CONTROLLING FACTORS'}</span><h3>${isBn()?'কোন বিষয়গুলো আচরণ বদলায়':'What changes the response'}</h3><p>${esc(txt(item,'controlFactors'))}</p></article>`:'';
    const evidence=item.observableEvidence?`<article class="phenomenon-evidence-card"><span>${isBn()?'পর্যবেক্ষণযোগ্য প্রমাণ':'OBSERVABLE EVIDENCE'}</span><h3>${isBn()?'পরীক্ষায় কী দেখা যায়':'What can be measured'}</h3><p>${esc(txt(item,'observableEvidence'))}</p></article>`:'';
    const limits=item.limits?`<article class="phenomenon-evidence-card"><span>${isBn()?'শর্ত ও সীমাবদ্ধতা':'CONDITIONS & LIMITATIONS'}</span><h3>${isBn()?'কোথায় সতর্ক থাকতে হবে':'Where interpretation needs care'}</h3><p>${esc(txt(item,'limits'))}</p></article>`:'';
    const equation=item.equation?`<div class="phenomenon-equation"><span>${isBn()?'প্রাসঙ্গিক সম্পর্ক':'USEFUL RELATION'}</span><code>${esc(txt(item,'equation'))}</code></div>`:'';
    const evidenceBlock=(factors||evidence||limits||equation)?`<section class="phenomenon-evidence-section"><div class="phenomenon-section-kicker">${isBn()?'পরীক্ষা ও ব্যাখ্যার নির্দেশনা':'MEASUREMENT & INTERPRETATION'}</div><h2>${isBn()?'কী নিয়ন্ত্রণ করে এবং কীভাবে যাচাই করবে':'What controls it and how to verify it'}</h2>${equation}<div class="phenomenon-evidence-grid">${factors}${evidence}${limits}</div></section>`:'';
    const related=(item.relatedIds||[]).map(rid=>items.find(x=>x.id===rid)).filter(Boolean);
    const relatedBlock=related.length?`<section class="phenomenon-related-section"><div class="phenomenon-section-kicker">${isBn()?'সম্পর্কিত ফেনোমেনা':'CONNECTED PHENOMENA'}</div><h2>${isBn()?'আরও যে বিষয়গুলো দেখা যেতে পারে':'Explore connected phenomena'}</h2><div class="phenomenon-related-grid">${related.map(r=>`<a href="phenomenon-detail.html?id=${encodeURIComponent(r.id)}"><span>${esc(isBn()?r.categoryBn:r.category)}</span><strong>${esc(txt(r,'title'))}</strong><b aria-hidden="true">↗</b></a>`).join('')}</div></section>`:'';
    root.innerHTML=`<div class="phenomenon-detail-shell"><div class="phenomenon-detail-top"><a class="phenomenon-back" href="phenomenon-group.html?group=${encodeURIComponent(item.category)}">← ${isBn()?(meta?.bn||'Scope-এ ফিরুন'):(item.category+' collection')}</a><span class="phenomenon-detail-index">${String(localIndex+1).padStart(2,'0')} / ${String(siblings.length).padStart(2,'0')}</span></div><header class="phenomenon-detail-heading"><span class="phenomena-card-category">${esc(isBn()?item.categoryBn:item.category)}</span><h1 class="phenomenon-detail-title">${esc(txt(item,'title'))}</h1><p class="phenomenon-detail-lead">${esc(txt(item,'teaser'))}</p></header><div class="phenomenon-detail-grid"><article class="phenomenon-explain-card"><span class="phenomenon-explain-number">01</span><span class="phenomenon-explain-label">${isBn()?'ঘটনাটি কী':'WHAT HAPPENS'}</span><h2>${isBn()?'সহজভাবে বুঝি':'The phenomenon'}</h2><p>${esc(txt(item,'whatLong'))}</p></article><article class="phenomenon-explain-card"><span class="phenomenon-explain-number">02</span><span class="phenomenon-explain-label">${isBn()?'কেন এমন হয়':'WHY IT HAPPENS'}</span><h2>${isBn()?'ভেতরের বিজ্ঞান':'The science behind it'}</h2><p>${esc(txt(item,'whyLong'))}</p></article><article class="phenomenon-explain-card"><span class="phenomenon-explain-number">03</span><span class="phenomenon-explain-label">${isBn()?'কোথায় কাজে লাগে':'WHERE IT MATTERS'}</span><h2>${isBn()?'বাস্তব প্রয়োগ':'Where it is useful'}</h2><p>${esc(txt(item,'whereLong'))}</p></article></div>${evidenceBlock}${referenceBlock}${relatedBlock}<nav class="phenomenon-next-prev" aria-label="Browse phenomena"><a href="phenomenon-detail.html?id=${encodeURIComponent(prev.id)}"><small>${isBn()?'আগের ফেনোমেনা':'PREVIOUS'}</small><strong>← ${esc(txt(prev,'title'))}</strong></a><a href="phenomenon-detail.html?id=${encodeURIComponent(next.id)}"><small>${isBn()?'পরের ফেনোমেনা':'NEXT'}</small><strong>${esc(txt(next,'title'))} →</strong></a></nav></div>`;
    document.title=`${txt(item,'title')} | Phenomenal | MI 360`;
    const heading=document.getElementById('pageIntroTitle'),intro=document.getElementById('pageIntroText');
    if(heading)heading.textContent=isBn()?'ফেনোমেনা এক্সপ্লোরার':'Phenomenon Explorer';
    if(intro)intro.textContent=isBn()?'একটি বিস্ময়কর উপাদান-আচরণের পেছনের সহজ বিজ্ঞান বুঝে নিন।':'Discover the simple science behind a remarkable material behaviour.';
    requestAnimationFrame(()=>window.MI360ScrollMorph?.scan(root));
  }

  function init() {
    if(document.getElementById('phenomenaScopeGrid'))renderScopeOverview();
    if(document.getElementById('phenomenonGroupContent'))renderGroupPage();
    if(document.getElementById('phenomenonDetail'))renderDetail();
    window.addEventListener('mi360:language-change',()=>{
      if(document.getElementById('phenomenaScopeGrid'))renderScopeOverview();
      if(document.getElementById('phenomenonGroupContent'))renderGroupPage();
      if(document.getElementById('phenomenonDetail'))renderDetail();
    });
  }
  document.addEventListener('DOMContentLoaded',init);
})();
