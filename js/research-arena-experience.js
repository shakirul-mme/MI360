/* MATERIALS infinity | Research Arena Discovery & Learning Experience
   Modular, rule-based explorer. Suggestions are exploratory, not a validated psychometric test. */
(() => {
  'use strict';
  const BASE = window.MI360_RESEARCH_DATA;
  const J = window.MI360_RA_JOURNEY;
  const B1 = window.MI360_RA_BATCH1;
  const B2 = window.MI360_RA_BATCH2;
  const B3 = window.MI360_RA_BATCH3;
  const NICHE_RECOMMENDATIONS = window.MI360_RA_NICHE_RECOMMENDATIONS || {genericSignalMap:{},spacecraftHeat:{}};
  const NICHE_MAPPING_BATCH3C = window.MI360_RA_NICHE_MAPPING_BATCH3C || {routes:{}};
  const NICHE_GUIDES_BATCH3D_GROUP1 = window.MI360_RA_NICHE_GUIDES_BATCH3D || {profiles:{}};
  const NICHE_GUIDES_BATCH3D_GROUP2 = window.MI360_RA_NICHE_GUIDES_BATCH3D_GROUP2 || {profiles:{}};
  const NICHE_GUIDES_BATCH3D_GROUP3 = window.MI360_RA_NICHE_GUIDES_BATCH3D_GROUP3 || {profiles:{}};
  const NICHE_GUIDES_BATCH3D_GROUP4 = window.MI360_RA_NICHE_GUIDES_BATCH3D_GROUP4 || {profiles:{}};
  const NICHE_GUIDES_BATCH3D_GROUP5 = window.MI360_RA_NICHE_GUIDES_BATCH3D_GROUP5 || {profiles:{}};
  const NICHE_GUIDES_BATCH3D_GROUP6 = window.MI360_RA_NICHE_GUIDES_BATCH3D_GROUP6 || {profiles:{}};
  const NICHE_GUIDES_BATCH3D_GROUP7 = window.MI360_RA_NICHE_GUIDES_BATCH3D_GROUP7 || {profiles:{}};
  const NICHE_GUIDES_BATCH3D_GROUP8 = window.MI360_RA_NICHE_GUIDES_BATCH3D_GROUP8 || {profiles:{}};
  const NICHE_GUIDES_BATCH3D_GROUP9 = window.MI360_RA_NICHE_GUIDES_BATCH3D_GROUP9 || {profiles:{}};
  const NICHE_GUIDES_BATCH3D_GROUP10 = window.MI360_RA_NICHE_GUIDES_BATCH3D_GROUP10 || {profiles:{}};
  const NICHE_GUIDES_BATCH3D = {
    ...NICHE_GUIDES_BATCH3D_GROUP1,
    profiles: {
      ...(NICHE_GUIDES_BATCH3D_GROUP1.profiles || {}),
      ...(NICHE_GUIDES_BATCH3D_GROUP2.profiles || {}),
      ...(NICHE_GUIDES_BATCH3D_GROUP3.profiles || {}),
      ...(NICHE_GUIDES_BATCH3D_GROUP4.profiles || {}),
      ...(NICHE_GUIDES_BATCH3D_GROUP5.profiles || {}),
      ...(NICHE_GUIDES_BATCH3D_GROUP6.profiles || {}),
      ...(NICHE_GUIDES_BATCH3D_GROUP7.profiles || {}),
      ...(NICHE_GUIDES_BATCH3D_GROUP8.profiles || {}),
      ...(NICHE_GUIDES_BATCH3D_GROUP9.profiles || {}),
      ...(NICHE_GUIDES_BATCH3D_GROUP10.profiles || {})
    },
    groups: [
      ...(NICHE_GUIDES_BATCH3D_GROUP1.groups || []),
      ...(NICHE_GUIDES_BATCH3D_GROUP2.groups || [NICHE_GUIDES_BATCH3D_GROUP2.scope].filter(Boolean)),
      ...(NICHE_GUIDES_BATCH3D_GROUP3.groups || [NICHE_GUIDES_BATCH3D_GROUP3.scope].filter(Boolean)),
      ...(NICHE_GUIDES_BATCH3D_GROUP4.groups || [NICHE_GUIDES_BATCH3D_GROUP4.scope].filter(Boolean)),
      ...(NICHE_GUIDES_BATCH3D_GROUP5.groups || [NICHE_GUIDES_BATCH3D_GROUP5.scope].filter(Boolean)),
      ...(NICHE_GUIDES_BATCH3D_GROUP6.groups || [NICHE_GUIDES_BATCH3D_GROUP6.scope].filter(Boolean)),
      ...(NICHE_GUIDES_BATCH3D_GROUP7.groups || [NICHE_GUIDES_BATCH3D_GROUP7.scope].filter(Boolean)),
      ...(NICHE_GUIDES_BATCH3D_GROUP8.groups || [NICHE_GUIDES_BATCH3D_GROUP8.scope].filter(Boolean)),
      ...(NICHE_GUIDES_BATCH3D_GROUP9.groups || [NICHE_GUIDES_BATCH3D_GROUP9.scope].filter(Boolean)),
      ...(NICHE_GUIDES_BATCH3D_GROUP10.groups || [NICHE_GUIDES_BATCH3D_GROUP10.scope].filter(Boolean))
    ]
  };
  const root = document.getElementById('researchArenaRoot');
  if (!BASE || !J || !root) return;

  const $ = (id) => document.getElementById(id);
  const esc = (value) => String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  let language = document.body.classList.contains('lang-bn') ? 'bn' : 'en';
  const L = (obj) => {
    if (obj == null) return '';
    if (typeof obj === 'string' || typeof obj === 'number') return String(obj);
    if (Array.isArray(obj)) return obj.map(L).filter(Boolean).join('; ');
    if (typeof obj === 'object') {
      const selected = obj[language] ?? obj.en ?? obj.bn ?? obj.text ?? obj.label ?? obj.title ?? obj.name ?? obj.description ?? obj.value ?? obj.content;
      return selected == null || selected === obj ? '' : L(selected);
    }
    return '';
  };
  const LANG = (en,bn) => language === 'bn' ? bn : en;
  const RAX_KICKER_BN = Object.freeze({
    'MI 360 / RESEARCH ARENA':'MI 360 / রিসার্চ এরিনা',
    'THE JOURNEY':'গবেষণার যাত্রা',
    'THE CORE RULE':'মূল নীতি',
    'YOUR PATH':'আপনার গবেষণার পথ',
    '01 / WHY RESEARCH?':'০১ / গবেষণা কেন প্রয়োজন?',
    'DISCOVER YOUR RESEARCH INTEREST':'নিজের গবেষণার আগ্রহ খুঁজে নিন',
    'SCOPE WITH MATERIALS':'ম্যাটেরিয়ালসকে কেন্দ্র করে গবেষণার ক্ষেত্র',
    '02 / RESEARCH METHODS':'০২ / গবেষণার পদ্ধতি',
    '03 / RESEARCH LAUNCHPAD':'০৩ / গবেষণা শুরুর নির্দেশিকা',
    '04 / ETHICAL AI IN RESEARCH':'০৪ / গবেষণায় এআইয়ের নৈতিক ব্যবহার',
    '05 / JOURNAL SUBMISSION':'০৫ / জার্নালে গবেষণাপত্র জমা',
    '06 / BANGLADESH-BASED RESEARCH':'০৬ / বাংলাদেশভিত্তিক গবেষণা',
    '07 / MY RESEARCH PASSPORT':'০৭ / আমার গবেষণার পরিচিতি',
    '08 / PERSONAL RESEARCH WORKSPACE':'০৮ / ব্যক্তিগত গবেষণা কর্মপরিসর',
    'EXPLORE THE UNIVERSE OF MATERIALS':'ম্যাটেরিয়ালসের গবেষণার ক্ষেত্র ঘুরে দেখুন',
    'READ A RESEARCH PAPER':'গবেষণাপত্র পড়ার কৌশল',
    'RESEARCH GAP CHECK':'সম্ভাব্য গবেষণায় অনিষ্পন্ন প্রশ্ন যাচাই',
    'RESEARCH IN NUMBERS':'গবেষণার সংক্ষিপ্ত পরিসংখ্যান',
    'TRUSTED STARTING POINTS':'নির্ভরযোগ্য প্রাথমিক উৎস',
    'THE BIGGER PICTURE':'বড় পরিসরে ম্যাটেরিয়ালস সায়েন্স',
    'THE VIRTUAL LAB':'ভার্চুয়াল ল্যাব',
    'WHY THE WORLD INVESTS':'বিশ্ব কেন গবেষণায় বিনিয়োগ করে',
    'YOUR LEARNING UNIVERSE':'আপনার শেখার জগৎ',
    'INSIDE THE LAB':'ল্যাবরেটরির ভেতরে',
    'MI 360 / EXPLORE':'MI 360 / অনুসন্ধান',
    'THE PERSON BEHIND THE PROJECT':'এই উদ্যোগের পেছনের মানুষ',
    'SCIENCE THAT FEELS LIKE MAGIC':'বিস্ময়কর বৈজ্ঞানিক ঘটনা',
    'BEGINNER FEASIBILITY':'শুরুর পর্যায়ে বাস্তবতা যাচাই',
    'VERIFIED STARTING REFERENCES':'যাচাইকৃত প্রাথমিক তথ্যসূত্র',
    'GAP CANDIDATES TO VERIFY':'যাচাই করার সম্ভাব্য গবেষণায় অনিষ্পন্ন প্রশ্ন',
    'ESTABLISHED AND ACTIVE DIRECTIONS':'প্রতিষ্ঠিত ও চলমান গবেষণার দিক',
    'POSSIBLE RESEARCH EXTENSIONS':'গবেষণা সম্প্রসারণের সম্ভাবনা',
    'SAFETY AND ACCESS':'নিরাপত্তা ও প্রয়োজনীয় সুবিধা',
    'PHASE 3 / RESEARCH READINESS':'পর্যায় ৩ / গবেষণার প্রস্তুতি',
    'BEFORE SUBMISSION':'জমা দেওয়ার আগে',
    'EXAMPLE / AI USE DISCLOSURE':'উদাহরণ / এআই ব্যবহারের ঘোষণা',
    'POLICY AND DATA STEWARDSHIP REFERENCES':'নীতি ও উপাত্ত ব্যবস্থাপনা-এর তথ্যসূত্র',
    'SUPERVISOR-READY CONCEPT NOTE':'তত্ত্বাবধায়কের সঙ্গে আলোচনার প্রাথমিক প্রস্তাব',
    'YOUR ANSWERS / POSSIBLE RESEARCH INTERESTS':'আপনার উত্তর / সম্ভাব্য গবেষণার আগ্রহ',
    'MI 360 / PERSONAL RESEARCH MAP':'MI 360 / ব্যক্তিগত গবেষণা মানচিত্র',
    "MI 360 / RESEARCHER'S FIELD NOTES":'MI 360 / গবেষকের ক্ষেত্র Notes',
    'TOPIC-SPECIFIC RESEARCH STARTER GUIDE':'বিষয়ভিত্তিক গবেষণা শুরুর নির্দেশিকা',
    '01 / PRACTICAL FEASIBILITY':'০১ / বাস্তবসম্মততা যাচাই',
    '02 / YOUR FIRST 90 DAYS':'০২ / প্রথম ৯০ দিনের পরিকল্পনা',
    'PRACTICAL STARTING CONDITIONS':'শুরু করার বাস্তব প্রস্তুতি ও সুযোগ',
    '05 / PRACTICAL RESEARCH PLAYBOOK':'০৫ / গবেষণা শুরুর ব্যবহারিক নির্দেশিকা'
  });
  const STORAGE_KEY = 'mi360-research-passport-v1';
  const HISTORY_KEY = '__mi360ResearchArena';
  const currentInterestGroups = () => J.interestGroups;
  const STEPS = [
    {en:'Everyday curiosity',bn:'দৈনন্দিন কৌতূহল'},
    {en:'Choose your priority',bn:'প্রধান আগ্রহ বেছে নিন'},
    {en:'Choose the part that interests you',bn:'কোন দিকটি আপনাকে আকর্ষণ করে'},
    {en:'Place it in a real-world setting',bn:'বাস্তব জীবনের প্রেক্ষাপট বেছে নিন'},
    {en:'Decide what you want to understand',bn:'কী জানতে চান তা নির্দিষ্ট করুন'},
    {en:'Choose how you would explore it',bn:'কীভাবে অনুসন্ধান করতে চান'},
    {en:'Define a useful outcome',bn:'কেমন ফলাফল পেতে চান'},
    {en:'Research methods',bn:'গবেষণা পদ্ধতি'},
    {en:'Practical starting conditions',bn:'বাস্তব প্রস্তুতি ও সুযোগ'}
  ];
  const LEGACY_STEPS = [
    {en:'Everyday curiosity',bn:'দৈনন্দিন কৌতূহল'},
    {en:'Choose your priority',bn:'প্রধান আগ্রহ বেছে নিন'},
    {en:'Find the specific fascination',bn:'কোন দিকটি আপনাকে টানে'},
    {en:'Go one level deeper',bn:'আরও নির্দিষ্টভাবে ভাবুন'},
    {en:'Choose the kind of problem',bn:'কেমন সমস্যা সমাধান করতে চান'},
    {en:'Choose how you would investigate',bn:'কীভাবে অনুসন্ধান করতে চান'},
    {en:'Practical starting conditions',bn:'বাস্তব প্রস্তুতি ও সুযোগ'}
  ];
  const defaults = () => ({
    signals:[], otherInterest:'', unsure:false, primarySignal:null, branchId:null,
    focusId:null, detailId:null, orientationId:null, focusOther:'', detailOther:'', orientationOther:'',
    methods:[], methodNone:false, deepOtherAnswers:[],
    readiness:{skills:'beginner',lab:'unknown',compute:'unknown',budget:'unknown',timeline:'flexible'},
    selectedNicheId:null, scopeAnchorId:null, deepAnswers:[]
  });
  const state = {
    tab:'deck', step:0, answers:defaults(),
    signalSearch:'', openGroups:[], scopeMode:'families', scopeSearch:'',
    passportBuilt:false, passport:null, openNicheId:null, passportNicheEntries:[]
  };
  let historyRestoring = false;
  let scrollSnapshotPending = false;

  function resetDiscoveryState() {
    state.answers=defaults(); state.passport=null; state.step=0; state.passportBuilt=false;
    state.signalSearch=''; state.openGroups=[]; state.openNicheId=null; state.passportNicheEntries=[];
  }
  // Drafts live in memory. Only the explicit Save action writes a completed record.
  const cloneAnswers=value=>JSON.parse(JSON.stringify(value));
  let stored=null, storageIssue=false;
  function loadSaved(){
    try {
      const raw=localStorage.getItem(STORAGE_KEY);
      if(raw===null)return null;
      const data=JSON.parse(raw),a=data?.answers;
      if(data?.version!==1||!a||typeof a!=='object')throw Error('Wrong version');
      const model=defaults();
      for(const [k,value] of Object.entries(model)){
        const item=a[k];
        const ok=Array.isArray(value)?Array.isArray(item)&&item.every(x=>typeof x==='string'):
          value===null?(item===null||typeof item==='string'):value&&typeof value==='object'?
          Object.keys(value).every(key=>typeof item?.[key]==='string'):typeof value===typeof item;
        if(!ok)throw Error('Invalid answer');
        model[k]=item;
      }
      const ids=new Set(currentInterestGroups().flatMap(g=>g.items.map(i=>i.id)));
      if(a.signals.length>12||a.signals.some(id=>!ids.has(id))||a.deepAnswers.length>5||
         a.methods.length>4||a.methods.some(id=>!methodById(id)))throw Error('Invalid choices');
      const primary=a.primarySignal;
      if(primary){
        if(primary==='explore-broad'||primary==='custom:other'||primary.startsWith('group:')){
          if(!J.branches[a.branchId]||!a.focusId||!a.detailId||!a.orientationId)throw Error('Incomplete route');
          if(primary==='custom:other'&&!a.otherInterest.trim())throw Error('Missing topic');
          if(primary.startsWith('group:')&&!currentInterestGroups().some(g=>'group:'+g.id===primary))throw Error('Unknown group');
        }else if(!a.signals.includes(primary)||a.deepAnswers.length!==5)throw Error('Unknown priority');
      } else if(!a.scopeAnchorId||!a.selectedNicheId)throw Error('No direction');
      if(a.scopeAnchorId&&!allNiches().some(n=>n.id===a.scopeAnchorId))throw Error('Unknown scope');
      return model;
    } catch(_){storageIssue=true;return null;}
  }
  function useSaved(){
    resetDiscoveryState();
    state.answers=cloneAnswers(stored);
    state.passport=cloneAnswers(stored);
    state.passportBuilt=true;
  }
  function setPin(id,anchor){
    const a=state.passport || defaults();
    a.selectedNicheId=id;
    a.scopeAnchorId=anchor;
    state.passport=a;
    state.passportBuilt=Boolean(a.primarySignal||id);
    if(!state.passportBuilt)state.passport=null;
    if(state.answers.primarySignal===a.primarySignal){
      state.answers.selectedNicheId=id;
      state.answers.scopeAnchorId=anchor;
    }
  }
  function passportTools(holder){
    const a=state.passport;
    const same=stored&&JSON.stringify(stored)===JSON.stringify(a);
    const label=storageIssue?LANG('Saved data is unavailable. You can still print your Passport.','সংরক্ষিত কপি পাওয়া যায়নি। গবেষণার পরিচিতি প্রিন্ট করতে পারো।'):
      same?LANG('Saved in this browser.','এই ব্রাউজারে সংরক্ষিত আছে।'):
      stored?LANG('A previous copy is saved in this browser.','এই ব্রাউজারে আগের একটি কপি সংরক্ষিত আছে।'):
      LANG('Save only on a private device. This copy stays in this browser.','শুধু নিজের ডিভাইসে সেভ করুন। কপি এই ব্রাউজারেই থাকবে।');
    const bar=document.createElement('div');
    bar.className='rax-local-tools';
    const pin=a?.selectedNicheId&&state.passportNicheEntries.find(n=>n.id===a.selectedNicheId);
    bar.innerHTML=(pin?'<p class="rax-pinned">'+esc(LANG('Chosen niche','নির্বাচিত গবেষণার বিষয়'))+' · <strong>'+esc(L(pin.niche))+'</strong></p>':'')+
      '<p id="raxSaveStatus" role="status" aria-live="polite">'+esc(label)+'</p>';
    const button=(id,title,handler,primary=false)=>{
      const el=document.createElement('button');
      el.type='button';el.id=id;el.className='button button-small '+(primary?'button-primary':'button-ghost');
      el.textContent=title;el.addEventListener('click',handler);bar.append(el);
    };
    const error=()=>{$('raxSaveStatus').textContent=LANG('The browser did not allow this change. Check storage settings or use Print.','ব্রাউজার এই পরিবর্তন অনুমোদন করেনি। স্টোরেজ সেটিংস দেখুন অথবা প্রিন্ট করুন।');};
    if(a&&!same)button('raxSaveLocal',stored?LANG('Update saved Passport','সংরক্ষিত গবেষণার পরিচিতি আপডেট করুন'):LANG('Save in this browser','এই ব্রাউজারে সেভ করুন'),()=>{
      if(stored&&!window.confirm(LANG('Replace your saved Passport with this version?','এই কপি দিয়ে আগের সংরক্ষিত গবেষণার পরিচিতি বদলে ফেলবে?')))return;
      try{
        localStorage.setItem(STORAGE_KEY,JSON.stringify({version:1,answers:a}));
      }catch(_){error();return;}
      stored=cloneAnswers(a);storageIssue=false;renderPassport();
    },true);
    if(a)button('raxEditAnswers',LANG('Edit answers','উত্তর পরিবর্তন'),()=>{
      state.answers=cloneAnswers(a);state.step=0;state.signalSearch='';
      const group=currentInterestGroups().find(g=>g.items.some(i=>i.id===a.primarySignal));
      state.openGroups=group?[group.id]:[];goTab('discover');
    });
    if(pin)button('raxRemoveNiche',LANG('Remove chosen niche','নির্বাচিত বিষয় সরাও'),()=>{
      setPin(null,null);renderPassport();
    });
    if(stored&&!same)button('raxRestoreLocal',LANG('Open saved Passport','সংরক্ষিত গবেষণার পরিচিতি খুলুন'),()=>{
      useSaved();renderPassport();
    });
    if(stored||storageIssue)button('raxDeleteLocal',LANG('Remove saved Passport','সংরক্ষিত গবেষণার পরিচিতি মুছো'),()=>{
      if(!window.confirm(LANG('Remove the saved Passport from this browser?','এই ব্রাউজারের সংরক্ষিত গবেষণার পরিচিতি মুছে ফেলবে?')))return;
      try{localStorage.removeItem(STORAGE_KEY);}catch(_){error();return;}
      stored=null;storageIssue=false;
      if(same)resetDiscoveryState();
      renderPassport();
    });
    if(a||stored||storageIssue)holder.prepend(bar);
  }
  function resetPriority(){
    Object.assign(state.answers,{primarySignal:null,branchId:null,deepAnswers:[],deepOtherAnswers:[],selectedNicheId:null,scopeAnchorId:null});
    resetAfter(1);
  }
  function syncProgress(){
    updateStepProgress();
    const kicker=$('raxQuestion').querySelector('.rax-question-kicker');
    if(kicker)kicker.textContent=stepKicker(state.step);
  }
  function applyKickerTranslations() {
    root.querySelectorAll('.section-kicker').forEach((element) => {
      if (element.children.length) return;
      const english = element.dataset.raxEn || element.textContent.trim();
      if (!english) return;
      const bangla = element.dataset.raxBn || RAX_KICKER_BN[english];
      if (!bangla) return;
      element.dataset.raxEn = english;
      element.dataset.raxBn = bangla;
      const next = language === 'bn' ? bangla : english;
      if (element.textContent !== next) element.textContent = next;
    });
  }
  function syncTabAccessibility() {
    const tablist = root.querySelector('.rax-tabs');
    if (tablist) tablist.setAttribute('aria-label', LANG('Research Arena sections','গবেষণা বিভাগের অংশসমূহ'));
    root.querySelectorAll('[data-rax-tab]').forEach((tab) => {
      const name = tab.dataset.raxTab;
      const panel = root.querySelector(`[data-rax-panel="${name}"]`);
      if (!panel) return;
      tab.id = `rax-tab-${name}`;
      panel.id = `rax-panel-${name}`;
      tab.setAttribute('aria-controls', panel.id);
      panel.setAttribute('aria-labelledby', tab.id);
      panel.setAttribute('tabindex', '0');
      tab.tabIndex = tab.classList.contains('active') ? 0 : -1;
    });
  }
  function applyStaticTranslations() {
    root.querySelectorAll('[data-rax-en][data-rax-bn]').forEach((element) => {
      const text = element.getAttribute(`data-rax-${language}`) || element.getAttribute('data-rax-en') || '';
      if (element.children.length === 0 && element.textContent !== text) element.textContent = text;
    });
    applyKickerTranslations();
    syncTabAccessibility();
    const scopeSearch=$('raxScopeSearch');
    if (scopeSearch) {
      scopeSearch.placeholder=LANG('Search materials, fields or niche topics…','ম্যাটেরিয়ালস, গবেষণার ক্ষেত্র বা বিশেষায়িত বিষয় খুঁজে দেখুন…');
      scopeSearch.setAttribute('aria-label',LANG('Search materials research','ম্যাটেরিয়ালস নিয়ে গবেষণা খুঁজে দেখুন'));
    }
    document.documentElement.lang = language;
  }
  function viewSnapshot() {
    return {spread:!$('rdHand').hidden,tab:state.tab,openNicheId:state.openNicheId || null,scrollY:window.scrollY || 0};
  }
  function updateCurrentHistoryEntry() {
    const current=window.history.state || {};
    const meta=current[HISTORY_KEY];
    if (!meta) return;
    window.history.replaceState({...current,[HISTORY_KEY]:{...meta,...viewSnapshot()}},'');
  }
  function pushViewHistory(target) {
    if (historyRestoring) return;
    updateCurrentHistoryEntry();
    const current=window.history.state || {};
    const currentMeta=current[HISTORY_KEY] || {index:0};
    window.history.pushState({...current,[HISTORY_KEY]:{index:(currentMeta.index||0)+1,...target}},'');
  }
  function arrange119(tab) {
    const dock=$('rdDock'),grid=root.querySelector('.rdGrid');
    dock.querySelectorAll('.inTransit').forEach(b=>b.getAnimations({subtree:true}).forEach(a=>a.cancel()))
    dock.querySelectorAll('.inTransit').forEach(b=>b.classList.remove('inTransit'))
    dock.querySelectorAll('.rdFace').forEach(b=>b.remove())
    const active=grid.querySelector('[data-rax-go="'+tab+'"]')
    if(active){
      dock.hidden=false;
      if(grid.parentNode!==dock)dock.append(grid);
      for(const card of grid.children)card.setAttribute('aria-current',card===active?'page':'false');
      dock.scrollLeft=active.offsetLeft-(dock.clientWidth-active.offsetWidth)/2;
    }else{
      if(grid.parentNode!==$('rdHand'))$('rdHand').append(grid)
      dock.hidden=true;
      for(const card of grid.children)card.removeAttribute('aria-current')
    }
  }
  function setActiveTab(tab) {
    arrange119(tab);
    state.tab=tab;
    root.querySelectorAll('[data-rax-tab]').forEach(button => {
      const active=button.dataset.raxTab===tab;
      button.classList.toggle('active',active);
      button.setAttribute('aria-selected',String(active));
      button.tabIndex = active ? 0 : -1;
      if(active){
        const strip=button.parentElement;
        if(strip.scrollWidth>strip.clientWidth)strip.scrollLeft=button.offsetLeft-(strip.clientWidth-button.offsetWidth)/2;
      }
    });
    root.querySelectorAll('[data-rax-panel]').forEach(panel => {
      const active=panel.dataset.raxPanel===tab;
      panel.hidden=!active;
      panel.classList.toggle('active',active);
    });
    syncBackControls();
  }
  function goTab(tab, options = {}) {
    if (!root.querySelector(`[data-rax-panel="${tab}"]`)) return;
    const targetOpenNiche=tab==='scope' && options.openNicheId ? options.openNicheId : null;
    const sameView=state.tab===tab && (state.openNicheId||null)===targetOpenNiche;
    if (!sameView && options.history!==false) {
      pushViewHistory({tab,openNicheId:targetOpenNiche,scrollY:0});
    }
    if (options.reset) resetDiscoveryState();
    state.openNicheId=targetOpenNiche;
    setActiveTab(tab);
    if (tab==='discover') renderQuestion();
    if (tab==='scope') {
      renderScope();
      if (targetOpenNiche) {
        const entry=findNicheEntry(targetOpenNiche);
        if (entry) renderNicheGuide(entry,{scroll:options.scroll!==false,history:false});
      } else $('raxNicheGuide').hidden=true;
    }
    if (tab==='passport') renderPassport();
    if (options.scroll!==false) {
      const panel=root.querySelector(`[data-rax-panel="${tab}"]`);
      panel?.scrollIntoView({behavior:'smooth',block:'start'});
    }
  }
  function navigateToNiche(entry, options = {}) {
    if (!entry) return;
    pushViewHistory({tab:'scope',openNicheId:entry.id,scrollY:0});
    state.tab='scope';
    state.openNicheId=entry.id;
    setActiveTab('scope');
    renderNicheGuide(entry,{scroll:options.scroll!==false,history:false});
    syncBackControls();
  }
  function goBackWithinArena() {
    const meta=(window.history.state||{})[HISTORY_KEY];
    if (meta && (meta.index||0)>0) { window.history.back(); return; }
    if(state.tab!=='deck'){goTab('deck',{history:false});updateCurrentHistoryEntry();return;}
    if (window.history.length>1) { window.history.back(); return; }
    window.location.href='index.html';
  }
  function restoreHistoryView(meta) {
    if (!meta || !root.querySelector(`[data-rax-panel="${meta.tab}"]`)) return;
    historyRestoring=true;
    state.openNicheId=meta.tab==='scope'?(meta.openNicheId||null):null;
    if(meta.tab==='deck')showHand(Boolean(meta.spread),false);
    setActiveTab(meta.tab);
    if (meta.tab==='discover') renderQuestion();
    if (meta.tab==='scope') {
      renderScope();
      if (state.openNicheId) {
        const entry=findNicheEntry(state.openNicheId);
        if (entry) renderNicheGuide(entry,{scroll:false,history:false});
        else {state.openNicheId=null;$('raxNicheGuide').hidden=true;}
      } else $('raxNicheGuide').hidden=true;
    }
    if (meta.tab==='passport') renderPassport();
    syncBackControls();
    historyRestoring=false;
    requestAnimationFrame(()=>{
      if(state.tab===meta.tab && (window.history.state?.[HISTORY_KEY]?.index===meta.index))
        window.scrollTo({top:Number(meta.scrollY)||0,behavior:'instant'});
    });
  }
  function initNavigationHistory() {
    if ('scrollRestoration' in window.history) window.history.scrollRestoration='manual';
    const current=window.history.state||{};
    if (!current[HISTORY_KEY]) {
      window.history.replaceState({...current,[HISTORY_KEY]:{index:0,tab:state.tab,openNicheId:null,scrollY:window.scrollY||0}},'');
    }
    window.addEventListener('popstate',event=>{
      const meta=event.state && event.state[HISTORY_KEY];
      if (meta) restoreHistoryView(meta);
    });
    const saveScroll=()=>{if(!historyRestoring)updateCurrentHistoryEntry();};
    window.addEventListener('scroll',()=>{
      if (scrollSnapshotPending) return;
      scrollSnapshotPending=true;
      requestAnimationFrame(()=>{
        const meta=(window.history.state||{})[HISTORY_KEY];
        if (meta && Math.abs((window.scrollY||0)-(Number(meta.scrollY)||0))>=24) saveScroll();
        scrollSnapshotPending=false;
      });
    },{passive:true});
    window.addEventListener('scrollend',saveScroll,{passive:true});
  }
  function addPanelBackControls() {
    root.querySelectorAll('[data-rax-panel]').forEach(panel=>{
      if (['discover','deck'].includes(panel.dataset.raxPanel)) return;
      const makeRow=(position)=>{
        const row=document.createElement('div');
        row.className=`rax-panel-back-row rax-panel-back-${position}`;
        const button=document.createElement('button');
        button.type='button';button.className='rax-panel-back-button';
        button.innerHTML='<span aria-hidden="true">←</span><span data-rax-en="Back to previous page" data-rax-bn="আগের পাতায় ফিরুন">Back to previous page</span>';
        button.addEventListener('click',goBackWithinArena);
        row.append(button);return row;
      };
      panel.prepend(makeRow('top'));
      panel.append(makeRow('bottom'));
    });
    syncBackControls();
  }
  function syncBackControls() {
    const detail=state.tab==='scope'&&Boolean(state.openNicheId);
    root.querySelectorAll('[data-rax-panel="scope"] > :not(.rax-panel-back-row):not(#raxNicheGuide)').forEach(node=>node.hidden=detail);
    root.querySelectorAll('.rax-panel-back-row').forEach(row=>{
      const panel=row.closest('[data-rax-panel]');
      row.hidden=panel?.dataset.raxPanel==='scope' && Boolean(state.openNicheId);
    });
  }
  function showHand(open,move=true){
    const cover=root.querySelector('.rdCover'), hand=$('rdHand');
    cover.hidden=open;hand.hidden=!open;
    cover.setAttribute('aria-expanded',String(open));
    if(!move)return;
    updateCurrentHistoryEntry();
    const target=open?hand:cover;
    (open?hand.querySelector('.rdChoice'):cover).focus({preventScroll:true});
    if(target.getBoundingClientRect().bottom>innerHeight || target.getBoundingClientRect().top<95)
      target.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  }
  function initTabs() {
    for(const key of ['discover','scope']){
      const start=document.createElement('button')
      start.type='button';start.className='button button-primary rdStart'
      start.dataset.raxEn='Explore Research Arena ↗';start.dataset.raxBn='রিসার্চ এরিনা ঘুরে দেখুন ↗'
      start.onclick=()=>{
        goTab('deck',{scroll:false});showHand(false);
        root.querySelector('.rdCover').scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
      }
      $('rax-panel-'+key).prepend(start)
    }
    root.querySelector('.rdCover').onclick=()=>showHand(true);
    root.querySelector('.rdFold').onclick=()=>showHand(false);
    $('rdHand').onkeydown=e=>{if(e.key==='Escape')showHand(false)};
    root.querySelectorAll('.rdChoice').forEach(b=>{
      const panel=root.querySelector('[data-rax-panel="'+b.dataset.raxGo+'"]');
      panel.id='rax-panel-'+b.dataset.raxGo;
      panel.tabIndex=-1;
      b.setAttribute('aria-controls',panel.id);
      b.id='rax-tab-'+b.dataset.raxGo;panel.setAttribute('aria-labelledby',b.id)
    });

    // Discovery and Scope remain standalone destinations reached by the two hero actions,
    // rather than duplicate entries in the main Research Arena tab strip.
    root.querySelectorAll('[data-rax-go="discover"], [data-rax-go="scope"]').forEach((button) => {
      button.setAttribute('aria-controls', `rax-panel-${button.dataset.raxGo}`);
    });
    root.addEventListener('click', (event) => {
      const tab=event.target.closest('[data-rax-tab]');
      if (tab) goTab(tab.dataset.raxTab);
      const go=event.target.closest('[data-rax-go]');
      if(go){
        if(!go.matches('.rdChoice')){goTab(go.dataset.raxGo);return}
        const rail=$('rdDock'),items=[...go.parentNode.children],deal=rail.hidden
        const start=items.map(b=>b.getBoundingClientRect())
        const titles=items.map(b=>b.querySelector('b').getBoundingClientRect())
        const faces=deal?items.map(b=>{
          const face=document.createElement('span')
          face.className='rdFace'
          face.setAttribute('aria-hidden','true')
          for(const child of b.children)face.append(child.cloneNode(true))
          return face
        }):[]
        goTab(go.dataset.raxGo,{scroll:false})
        const panel=$(go.getAttribute('aria-controls'))
        panel.focus({preventScroll:true})
        const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
        rail.scrollIntoView({block:'start',behavior:'instant'})
        if(deal&&!reduce){
          const end=items.map(b=>b.getBoundingClientRect())
          const finalTitles=items.map(b=>b.querySelector('b').getBoundingClientRect())
          rail.classList.add('dealing')
          const anims=items.map((b,i)=>{
            const a=start[i],z=end[i],dx=a.left-z.left,dy=a.top-z.top
            const w=z.width,h=z.height
            const options={duration:560,delay:i*54,easing:'cubic-bezier(.22,.72,.27,1)',fill:'backwards'}
            b.style.setProperty('--slot',w+'px')
            b.classList.add('inTransit')
            const face=faces[i]
            face.style.cssText='width:'+a.width+'px;height:'+a.height+'px;transform:scale('+w/a.width+','+h/a.height+')'
            b.append(face)
            face.animate([{opacity:1},{opacity:0,offset:.45},{opacity:0}],options).finished.then(()=>face.remove(),()=>face.remove())
            const title=b.querySelector('b'),q=titles[i],f=finalTitles[i]
            title.animate([{transform:'translate('+(q.x-f.x-dx)+'px,'+(q.y-f.y-dy)+'px) scale('+w/a.width+','+h/a.height+')',opacity:0},
              {opacity:0,offset:.28},{opacity:1,transform:'none'}],options)
            const anim=b.animate([{transform:'translate('+dx+'px,'+dy+'px) scale('+a.width/w+','+a.height/h+')',borderRadius:'8px'},
              {transform:'translate('+dx*.42+'px,'+dy*.43+'px) scale(1.16,1.45)',offset:.56},
              {transform:'none'}],options)
            anim.finished.then(()=>b.classList.remove('inTransit'),()=>b.classList.remove('inTransit'))
            return anim.finished
          })
          Promise.allSettled(anims).then(()=>rail.classList.remove('dealing'))
        }
      }
    });
    root.addEventListener('keydown', (event) => {
      const current=event.target.closest('[data-rax-tab]');
      if (!current) return;
      const tabs=[...root.querySelectorAll('[data-rax-tab]')];
      const index=tabs.indexOf(current);
      let nextIndex=index;
      if (event.key==='ArrowRight' || event.key==='ArrowDown') nextIndex=(index+1)%tabs.length;
      else if (event.key==='ArrowLeft' || event.key==='ArrowUp') nextIndex=(index-1+tabs.length)%tabs.length;
      else if (event.key==='Home') nextIndex=0;
      else if (event.key==='End') nextIndex=tabs.length-1;
      else return;
      event.preventDefault();
      const next=tabs[nextIndex];
      next.focus();
      goTab(next.dataset.raxTab);
    });
  }
  function familyById(id) { return BASE.families.find(f => f.id === id); }
  function methodById(id) { return BASE.methods.find(m => m.id === id); }
  function contextSource(context) { return BASE.sources.find(s => s.id === context.source); }
  function selectedSignals() {
    return J.interestGroups.flatMap(group => group.items.filter(entry => state.answers.signals.includes(entry.id)));
  }
  function getPrimarySignal() {
    if (!state.answers.primarySignal) return null;
    if (state.answers.primarySignal==='explore-broad')return {id:'explore-broad',en:'Broad interdisciplinary exploration',bn:'বিস্তৃত আন্তঃবিষয়ক অনুসন্ধান'};
    if (state.answers.primarySignal === 'custom:other') return {id:'custom:other',en:state.answers.otherInterest,bn:state.answers.otherInterest,desc:{en:'Your own topic entered above.',bn:'আপনার লেখা নিজস্ব বিষয়।'}};
    const selected=selectedSignals().find(signal => signal.id === state.answers.primarySignal);
    if(selected)return selected;
    if(state.answers.primarySignal.startsWith('group:')){
      const group=J.interestGroups.find(item=>item.id===state.answers.primarySignal.slice(6));
      if(group)return {id:state.answers.primarySignal,en:group.en,bn:group.bn,desc:{en:`Explore questions connected to ${group.en.toLowerCase()}.`,bn:`${group.bn} বিষয়ে গবেষণার প্রশ্ন ঘুরে দেখো।`}};
    }
    return null;
  }
  function getBranch() { return J.branches[state.answers.branchId] || null; }
  function getFocus() {
    const option=getBranch()?.options.find(option => option.id === state.answers.focusId) || null;
    if(option?.id==='none-of-these' && state.answers.focusOther.trim()) return {...option,en:state.answers.focusOther.trim(),bn:state.answers.focusOther.trim()};
    return option;
  }
  function getDetailTemplate() { return J.detailTemplates[getFocus()?.type] || J.detailTemplates.structural; }
  function getDetail() {
    const option=getDetailTemplate()?.options.find(option => option.id === state.answers.detailId) || null;
    if(option?.id==='none-of-these' && state.answers.detailOther.trim()) return {...option,en:state.answers.detailOther.trim(),bn:state.answers.detailOther.trim()};
    return option;
  }
  function getOrientationOptions() { return J.specializedOrientations?.[state.answers.detailId] || J.orientations; }
  function getOrientation() {
    const option=getOrientationOptions().find(option => option.id === state.answers.orientationId) || null;
    if(option?.id==='none-of-these' && state.answers.orientationOther.trim()) return {...option,en:state.answers.orientationOther.trim(),bn:state.answers.orientationOther.trim()};
    return option;
  }
  function methodLabel(method) { return method ? (method[language] || method.en) : ''; }

  /* ----------------------------- OVERVIEW -------------------------------- */
  function renderStats() {
    const nicheCount = BASE.families.reduce((sum,f)=>sum+(f.niches||[]).length,0) + J.featuredNiches.length;
    $('raxStatStrip').innerHTML = [
      [String(BASE.families.length).padStart(2,'0'),LANG('Core research families','গবেষণার প্রধান ক্ষেত্রসমূহ')],
      [String(nicheCount),LANG('Niche directions to explore','অনুসন্ধানের বিশেষায়িত গবেষণার দিক')],
      [String(BASE.methods.length).padStart(2,'0'),LANG('Research methodologies','Research Methodology')],
      [String(BASE.contexts.length).padStart(2,'0'),LANG('Bangladesh problem contexts','বাংলাদেশ-প্রাসঙ্গিক ক্ষেত্র')]
    ].map(([value,label])=>`<div><b>${esc(value)}</b><span>${esc(label)}</span></div>`).join('');
  }
  function renderImpactStories() {
    $('raxImpactGrid').innerHTML = J.impactStories.map((story,index)=>`<article class="rax-impact-card"><div class="rax-impact-number">0${index+1}</div><div><span class="rax-impact-category">${esc(L(story.material))}</span><h4>${esc(L(story.headline))}</h4><h5>${esc(L({en:story.en,bn:story.bn}))}</h5><p>${esc(L(story.body))}</p></div></article>`).join('');
  }

  /* -------------------------- DISCOVERY ENGINE --------------------------- */
  function updateStepProgress() {
    const flow=activeStepIds();
    const position=Math.max(0,flow.indexOf(state.step));
    $('raxProgress').textContent = `${String(position+1).padStart(2,'0')} / ${String(flow.length).padStart(2,'0')}`;
    $('raxProgressFill').style.width = `${((position+1)/flow.length)*100}%`;
    $('raxStepList').innerHTML = flow.map((stepId,index)=>`<li class="${stepId===state.step?'active':index<position?'done':''}"><span>${String(index+1).padStart(2,'0')}</span><b>${esc(stepLabel(stepId))}</b></li>`).join('');
    $('raxBack').disabled = position === 0;
    $('raxNext').textContent = state.step === flow[flow.length-1] ? LANG('Build my Research Passport','আমার গবেষণার পরিচিতি তৈরি করুন') : LANG('Continue','এগিয়ে যান');
  }
  function selectedSignalCount() { return state.answers.signals.length; }
  function routeBundle() {
    const primary=state.answers.primarySignal;
    if (primary && B3?.routes?.[primary]) return B3;
    if (primary && B1?.routes?.[primary]) return B1;
    if (primary && B2?.routes?.[primary]) return B2;
    return null;
  }
  function batch1Route() {
    const bundle=routeBundle();
    const primary=state.answers.primarySignal;
    return bundle && primary ? bundle.routes[primary] : null;
  }
  function routeLandscape() {
    const route=batch1Route(); const bundle=routeBundle();
    if(route?.guide?.landscape) return route.guide.landscape;
    if(route && state.answers.primarySignal==='spacecraft-heat') return pairValue('Spacecraft thermal-protection research spans low-density ablative heat shields for atmospheric entry, reusable ceramic or CMC protection and its joints, oxidation-resistant coatings on exposed hot surfaces, and creep/durability of load-bearing hot structures. These are related but distinct regimes; the mission, atmosphere, heat load and component must be identified before comparing materials.','Spacecraft তাপীয়-protection গবেষণার মধ্যে রয়েছে Atmospheric Entry-এর জন্য কম-ঘনত্ব Ablative তাপ Shield, Reusable সিরামিক বা CMC Protection ও তার Joint, উত্তপ্ত বাইরের পৃষ্ঠের Oxidation-resistant আবরণ এবং ভার-bearing Hot গঠনের Creep ও স্থায়িত্ব। ক্ষেত্রগুলো সম্পর্কিত হলেও এক নয়; ম্যাটেরিয়ালস তুলনার আগে Mission, Atmosphere, তাপ ভার ও অংশ নির্দিষ্ট করতে হবে।');
    return route && bundle ? bundle.landscape?.[route.family] || null : null;
  }
  function routeReferences() {
    const route=batch1Route(); const bundle=routeBundle();
    if (route?.guide?.references?.length) {
      return route.guide.references
        .map(source => [guideText(source.title || source.label || source), source.url])
        .filter(([title,url]) => title && url);
    }
    if(route && state.answers.primarySignal==='spacecraft-heat') {
      const profiles=NICHE_RECOMMENDATIONS.spacecraftHeat||{};
      const selected=[profiles['spacecraft-lightweight-ablative-tps']?.sources?.[0],profiles['spacecraft-reusable-tps-durability']?.sources?.[0],profiles['spacecraft-oxidation-coatings']?.sources?.[0]];
      if(hasCreepInterest('spacecraft-heat')) selected.push(profiles['aerospace-creep-stress-rupture']?.sources?.[0],profiles['aerospace-creep-stress-rupture']?.sources?.[1]);
      const seen=new Set();
      return selected.filter(Boolean).filter(source=>{if(seen.has(source.url))return false;seen.add(source.url);return true;}).map(source=>[guideText(source.title),source.url]);
    }
    return route && bundle ? bundle.references?.[route.family] || [] : [];
  }
  function guideText(value) {
    if (value == null) return '';
    if (typeof value === 'string' || typeof value === 'number') return String(value);
    if (Array.isArray(value)) return value.map(guideText).filter(Boolean).join('; ');
    if (typeof value === 'object') {
      const selected=value[language] ?? value.en ?? value.bn ?? value.text ?? value.label ?? value.title ?? value.name ?? value.description ?? value.value ?? value.content;
      return selected == null || selected === value ? '' : guideText(selected);
    }
    return '';
  }
  function isBatch1Route() { return Boolean(batch1Route()); }
  function stepLabel(stepId) { return L(activeStepIds().includes(8) ? STEPS[stepId] : (LEGACY_STEPS[stepId] || STEPS[stepId])); }
  function deepChoice(stage) {
    const route=batch1Route(); if(!route) return null;
    const source=routeStageData(route,stage).options || [];
    const id=state.answers.deepAnswers?.[stage];
    const item=source.find(option=>(Array.isArray(option)?option[0]:option.id)===id);
    if (!item) return null;
    return Array.isArray(item) ? {id:item[0],en:item[1],bn:item[2]} : item;
  }
  function deepChoiceLabel(stage) {
    const choice=deepChoice(stage);
    if(!choice)return '';
    if(choice.id==='none-of-these')return state.answers.deepOtherAnswers?.[stage]?.trim() || L(choice);
    return L(choice);
  }
  function hasSingleClearSignal() {
    return selectedSignals().length === 1 && !state.answers.otherInterest.trim() && !state.answers.unsure;
  }
  function activeStepIds() {
    const id=state.answers.primarySignal;
    if(isBatch1Route() || (!id && (state.answers.signals.length || (!state.answers.unsure && !state.answers.otherInterest.trim())))) return hasSingleClearSignal() ? [0,2,3,4,5,6,7,8] : [0,1,2,3,4,5,6,7,8];
    return hasSingleClearSignal() ? [0,2,3,4,5,6] : [0,1,2,3,4,5,6];
  }
  function stepKicker(stepId) {
    const flow=activeStepIds();
    const position=Math.max(0,flow.indexOf(stepId));
    return `${String(position+1).padStart(2,'0')} / ${String(flow.length).padStart(2,'0')} · ${esc(stepLabel(stepId))}`;
  }
  function normalizeStep() {
    const flow=activeStepIds();
    if (!flow.includes(state.step)) {
      if (state.step===1 && hasSingleClearSignal()) {
        const signal=selectedSignals()[0];
        state.answers.primarySignal=signal.id;
        state.answers.branchId=signal.branch;
        state.answers.focusId=null; state.answers.detailId=null; state.answers.orientationId=null; state.answers.focusOther='';state.answers.detailOther='';state.answers.orientationOther='';state.answers.deepAnswers=[];state.answers.deepOtherAnswers=[];
        state.step=2;
      } else state.step=flow[0];
    }
  }
  function renderSignalQuestion() {
    const query = state.signalSearch.trim().toLowerCase();
    const solarAlias = /^(সৌর|সোলার)( সেল)?$/.test(query);
    const rendered = currentInterestGroups().map((group,index)=>{
      const filtered = group.items.filter(item => !query || (solarAlias&&item.tags?.includes('solar')) || `${item.en} ${item.bn} ${(item.tags||[]).join(' ')} ${item.desc?.en||''} ${item.desc?.bn||''} ${group.en} ${group.bn}`.toLowerCase().includes(query));
      if (!filtered.length) return null;
      const open = Boolean(query) || state.openGroups.includes(group.id);
      const html=`<details class="rax-interest-group" data-rax-group="${esc(group.id)}" ${open?'open':''}><summary><span>${String(index+1).padStart(2,'0')}</span><b>${esc(L(group))}</b><i>${filtered.length} ${LANG('options','টি অপশন')}</i></summary><div class="rax-interest-options">${filtered.map(item=>{
        const checked=state.answers.signals.includes(item.id);
        return `<button type="button" class="rax-interest-option ${checked?'selected':''}" data-rax-signal="${esc(item.id)}" aria-pressed="${checked}"><span class="rax-check">${checked?'✓':'+'}</span><b>${esc(L(item))}</b><small>${esc(L(item.desc))}</small></button>`;
      }).join('')}</div></details>`;
      return {index,html};
    }).filter(Boolean);
    const narrow=window.matchMedia?.('(max-width: 520px)').matches;
    const left=rendered.filter((item,index)=>narrow?true:index%2===0).map(item=>item.html).join('');
    const right=narrow?'':rendered.filter((item,index)=>index%2===1).map(item=>item.html).join('');
    const groupsMarkup=narrow
      ? `<div class="rax-interest-column">${left}</div>`
      : `<div class="rax-interest-column">${left}</div><div class="rax-interest-column">${right}</div>`;
    $('raxQuestion').innerHTML = `<div class="rax-question-kicker">${stepKicker(0)}</div><h4>${esc(L({en:'When you look at the world around you, what naturally catches your attention?',bn:'চারপাশের পৃথিবীর কোন বিষয়গুলো স্বাভাবিকভাবেই আপনার মনোযোগ কাড়ে?' }))}</h4><p class="rax-question-intro">${esc(L({en:'Select as many as genuinely interest you. You do not need to understand the science yet. These are everyday starting points, not research-field labels.',bn:'যেগুলো সত্যিই আপনাকে আকর্ষণ করে, একাধিক বেছে নিন। এখনই এর বিজ্ঞান বুঝতে হবে না। এগুলো দৈনন্দিন জীবনের সূচনা,গবেষণার ক্ষেত্রের নাম নয়।'}))}</p>
      <div class="rax-question-tools"><input type="search" id="raxSignalSearch" aria-label="${esc(LANG('Search interests','আগ্রহ খুঁজে দেখুন'))}" value="${esc(state.signalSearch)}" placeholder="${esc(L({en:'Search things that catch your curiosity…',bn:'আপনার কৌতূহলের বিষয় খুঁজে দেখুন…'}))}"><span id="raxSignalCount">${selectedSignalCount()} ${esc(LANG('selected','নির্বাচিত'))}</span></div>
      <div class="rax-interest-groups">${rendered.length ? groupsMarkup : `<p class="rax-empty-state">${esc(LANG('No matching curiosity yet. Try a broader word.','মিল পাওয়া যায়নি। আরও সাধারণ শব্দ দিয়ে খুঁজে দেখুন।'))}</p>`}</div>
      <div class="rax-own-interest"><label for="raxOtherInterest">${esc(LANG('Something else that fascinates me','অন্য কোনো বিষয় আমাকে ভাবায়'))}</label><textarea id="raxOtherInterest" placeholder="${esc(LANG('Describe it in a few words…','কয়েকটি শব্দে বিষয়টি লিখুন…'))}">${esc(state.answers.otherInterest)}</textarea></div>
      <button type="button" class="rax-unsure-button ${state.answers.unsure?'selected':''}" data-rax-unsure aria-pressed="${state.answers.unsure}"><span>${state.answers.unsure?'✓':'○'}</span><b>${esc(LANG('None of these describe me yet, help me explore broadly.','এগুলোর কোনোটিই আমার আগ্রহ বোঝায় না, আমাকে বিস্তৃতভাবে Explore করতে সাহায্য করুন।'))}</b></button>
      <p class="rax-small-note">${esc(LANG('There is no correct answer. It is normal to have several interests,or not to know yet.','এখানে সঠিক বা ভুল উত্তর নেই। একাধিক আগ্রহ থাকা কিংবা এখনো নিশ্চিত না হওয়া,দুটিই স্বাভাবিক।'))}</p>`;
    const updateSearch=event=>{
      if(event.isComposing||!event.target.isConnected)return;
      state.signalSearch=event.target.value;
      const cursor = event.target.selectionStart;
      renderSignalQuestion();
      const input=$('raxSignalSearch'); input.focus({preventScroll:true}); input.setSelectionRange(cursor,cursor);
    };
    $('raxSignalSearch').addEventListener('input',updateSearch);
    $('raxSignalSearch').addEventListener('compositionend',updateSearch);
    $('raxOtherInterest').addEventListener('input',event=>{
      state.answers.otherInterest=event.target.value;
      if(state.answers.primarySignal==='custom:other'&&!state.answers.otherInterest.trim())resetPriority();
      syncProgress();
    });
    $('raxQuestion').querySelectorAll('[data-rax-signal]').forEach(button=>button.addEventListener('click',()=>{
      const id=button.dataset.raxSignal;
      const selected=state.answers.signals.includes(id);
      if(selected) state.answers.signals=state.answers.signals.filter(x=>x!==id);
      else if(state.answers.signals.length<12) state.answers.signals.push(id);
      else { $('raxQuestionHint').textContent=LANG('You can select up to 12 starting interests.','সর্বোচ্চ ১২টি প্রাথমিক আগ্রহ বেছে নিতে পারো।'); return; }
      resetPriority();state.answers.unsure=false;syncProgress();
      $('raxQuestionHint').textContent=LANG('You can go back and change your choices.','আগের ধাপে ফিরে উত্তর পরিবর্তন করতে পারবেন।');
      const unsureButton=$('raxQuestion').querySelector('[data-rax-unsure]');
      if(unsureButton){unsureButton.classList.remove('selected');unsureButton.setAttribute('aria-pressed','false');unsureButton.querySelector('span').textContent='○';}
      button.classList.toggle('selected',!selected);
      button.setAttribute('aria-pressed',String(!selected));
      button.querySelector('.rax-check').textContent=selected?'+':'✓';
      $('raxSignalCount').textContent=`${selectedSignalCount()} ${LANG('selected','নির্বাচিত')}`;
    }));
    $('raxQuestion').querySelectorAll('[data-rax-group]').forEach(details=>details.addEventListener('toggle',()=>{
      if(!details.isConnected||state.signalSearch.trim())return;
      const id=details.dataset.raxGroup;
      if(details.open){
        state.openGroups=[id];
        $('raxQuestion').querySelectorAll('[data-rax-group]').forEach(other=>{ if(other!==details && other.open) other.open=false; });
      } else state.openGroups=state.openGroups.filter(x=>x!==id);
    }));
    $('raxQuestion').querySelector('[data-rax-unsure]').addEventListener('click',()=>{
      resetPriority();
      state.answers.unsure=!state.answers.unsure;
      if(state.answers.unsure){
        state.answers.signals=[];state.answers.primarySignal=null;state.answers.branchId=null;
        $('raxQuestion').querySelectorAll('[data-rax-signal]').forEach(option=>{option.classList.remove('selected');option.setAttribute('aria-pressed','false');option.querySelector('.rax-check').textContent='+';});
      }
      syncProgress();
      const button=$('raxQuestion').querySelector('[data-rax-unsure]');
      button.classList.toggle('selected',state.answers.unsure);button.setAttribute('aria-pressed',String(state.answers.unsure));button.querySelector('span').textContent=state.answers.unsure?'✓':'○';
      $('raxSignalCount').textContent=`${selectedSignalCount()} ${LANG('selected','নির্বাচিত')}`;

    });
  }
  function renderPrimaryQuestion() {
    const signals=selectedSignals();
    const options=(signals.length||(!state.answers.unsure&&state.answers.otherInterest.trim())) ? [...signals] : currentInterestGroups().map(group=>({id:`group:${group.id}`,branch:group.items[0].branch,en:group.en,bn:group.bn,desc:{en:`Explore research questions connected to ${group.en.toLowerCase()}.`,bn:`${group.bn} বিষয়ে Research Question ঘুরে দেখো।`},branch:group.items[0].branch}));
    if(state.answers.otherInterest.trim()) options.push({id:'custom:other',branch:'innovation',en:`My other interest: ${state.answers.otherInterest.trim()}`,bn:`আমার অন্য আগ্রহ: ${state.answers.otherInterest.trim()}`,desc:{en:'Use the topic you described as the main starting point.',bn:'আপনার লেখা বিষয়টিকে প্রধান সূচনা হিসেবে ব্যবহার করুন।'}});
    const cards=options.map(option=>{
      const selected=state.answers.primarySignal===option.id;
      const branchId=option.branch || (option.id.startsWith('branch:')?option.id.slice(7):'');
      return `<button type="button" class="rax-choice ${selected?'selected':''}" data-rax-primary="${esc(option.id)}" data-rax-branch="${esc(branchId)}" aria-pressed="${selected}"><span class="rax-choice-mark">${selected?'✓':'○'}</span><b>${esc(L(option))}</b><small>${esc(L(option.desc))}</small></button>`;
    }).join('');
    const priorityCount=signals.length + (state.answers.otherInterest.trim()?1:0);
    const heading=priorityCount>1
      ? {en:'You have several starting interests. Which one should lead this journey?',bn:'আপনার কয়েকটি প্রাথমিক আগ্রহ আছে। কোনটি এই Journey-র প্রধান পথ হবে?'}
      : priorityCount===1
        ? {en:'You have one clear starting interest. Would you like to explore it first?',bn:'আপনার একটি নির্দিষ্ট প্রাথমিক আগ্রহ আছে। সেটি দিয়েই কি শুরু করতে চান?'}
        : {en:'You are still exploring. Which broad area would you like to start with?',bn:'আপনি এখনো অনুসন্ধান করছ। কোন বিস্তৃত ক্ষেত্র দিয়ে শুরু করতে চান?'};
    const intro=priorityCount>1
      ? {en:'Choose one priority for this journey. Your other interests remain saved and may appear later as interdisciplinary directions.',bn:'এই Journey-র জন্য একটি প্রধান আগ্রহ বেছে নিন। অন্য আগ্রহগুলো সংরক্ষিত থাকবে এবং পরে Interdisciplinary দিক হিসেবে আসতে পারে।'}
      : {en:'Choose the starting point that feels most natural. You can change it later.',bn:'যে বিষয়টি দিয়ে শুরু করতে স্বাচ্ছন্দ্য বোধ করুন, সেটি বেছে নিন। পরে চাইলে পরিবর্তন করতে পারবেন।'};
    $('raxQuestion').innerHTML = `<div class="rax-question-kicker">${stepKicker(1)}</div><h4>${esc(L(heading))}</h4><p class="rax-question-intro">${esc(L(intro))}</p><div class="rax-choice-grid">${cards}</div><div class="rax-own-interest rax-own-inline"><label>${esc(LANG('Or keep exploring without a fixed priority','অথবা নির্দিষ্ট অগ্রাধিকার ছাড়াই Explore করুন'))}</label><button type="button" class="rax-soft-choice ${state.answers.primarySignal==='explore-broad'?'selected':''}" aria-pressed="${state.answers.primarySignal==='explore-broad'}" data-rax-primary="explore-broad" data-rax-branch="innovation">${esc(LANG('None of these is my priority; show me a broad interdisciplinary path.','এগুলোর কোনোটিই আমার প্রধান অগ্রাধিকার নয়; আমাকে একটি বিস্তৃত Interdisciplinary Path দেখাও।'))}</button></div>`;
    $('raxQuestion').querySelectorAll('[data-rax-primary]').forEach(button=>button.addEventListener('click',()=>{
      if(state.answers.primarySignal!==button.dataset.raxPrimary)resetPriority();
      state.answers.primarySignal=button.dataset.raxPrimary;
      state.answers.branchId=button.dataset.raxBranch;
      syncProgress();
      $('raxQuestion').querySelectorAll('[data-rax-primary]').forEach(b=>{const on=b===button;b.classList.toggle('selected',on);b.setAttribute('aria-pressed',String(on));const mark=b.querySelector('.rax-choice-mark');if(mark)mark.textContent=on?'✓':'○';});
    }));
  }
  function renderFocusQuestion() {
    const branch=getBranch();
    if(!branch){state.answers.branchId='innovation';return renderFocusQuestion();}
    const cards=branch.options.map(option=>{
      const selected=state.answers.focusId===option.id;
      return `<button type="button" class="rax-choice ${selected?'selected':''}" data-rax-focus="${esc(option.id)}" aria-pressed="${selected}"><span class="rax-choice-mark">${selected?'✓':'○'}</span><b>${esc(L(option))}</b><small>${esc(L(option.desc))}</small></button>`;
    }).join('');
    const noneSelected=state.answers.focusId==='none-of-these';
    $('raxQuestion').innerHTML=`<div class="rax-question-kicker">${stepKicker(2)}</div><span class="rax-context-pill">${esc(L(branch))}</span><h4>${esc(L(branch.question))}</h4><p class="rax-question-intro">${esc(L({en:'Choose the part that makes you most curious. The next question will narrow this exact topic rather than switching to an unrelated subject.',bn:'যে দিকটি আপনাকে সবচেয়ে বেশি কৌতূহলী করে সেটি বেছে নিন। পরের প্রশ্ন এই বিষয়টিকেই আরও নির্দিষ্ট করবেন; অন্য কোনো সম্পর্কহীন বিষয়ে যাবেন না।'}))}</p><div class="rax-choice-grid">${cards}</div><div class="rax-deep-other" data-rax-generic-other-wrap ${noneSelected?'':'hidden'}><label for="raxFocusOther">${esc(LANG('What were you thinking about? (optional)','আপনি আসলে কী ভাবছিলে? (ঐচ্ছিক)'))}</label><textarea id="raxFocusOther" data-rax-generic-other="focus" rows="2">${esc(state.answers.focusOther)}</textarea></div>`;
    $('raxQuestion').querySelectorAll('[data-rax-focus]').forEach(button=>button.addEventListener('click',()=>{
      if(state.answers.focusId!==button.dataset.raxFocus)resetAfter(2);
      state.answers.focusId=button.dataset.raxFocus;
      if(state.answers.focusId!=='none-of-these')state.answers.focusOther='';
      $('raxQuestion').querySelectorAll('[data-rax-focus]').forEach(b=>{const on=b===button;b.classList.toggle('selected',on);b.setAttribute('aria-pressed',String(on));const mark=b.querySelector('.rax-choice-mark');if(mark)mark.textContent=on?'✓':'○';});
      const wrap=$('raxQuestion').querySelector('[data-rax-generic-other-wrap]');if(wrap)wrap.hidden=state.answers.focusId!=='none-of-these';
      if(state.answers.focusId==='none-of-these')$('raxFocusOther')?.focus();
    }));
    $('raxQuestion').querySelector('[data-rax-generic-other="focus"]')?.addEventListener('input',event=>{state.answers.focusOther=event.target.value;});
  }
  function renderDetailQuestion() {
    const branch=getBranch();
    if(!getFocus()){state.answers.focusId=branch?.options[0]?.id || null;}
    const focus=getFocus();const template=getDetailTemplate();
    const prompt=L(template).replace('{focus}',L(focus));
    const cards=template.options.map(option=>{
      const selected=state.answers.detailId===option.id;
      return `<button type="button" class="rax-choice ${selected?'selected':''}" data-rax-detail="${esc(option.id)}" aria-pressed="${selected}"><span class="rax-choice-mark">${selected?'✓':'○'}</span><b>${esc(L(option))}</b><small>${esc(L(option.desc))}</small></button>`;
    }).join('');
    const noneSelected=state.answers.detailId==='none-of-these';
    $('raxQuestion').innerHTML=`<div class="rax-question-kicker">${stepKicker(3)}</div><span class="rax-context-pill">${esc(L(focus))}</span><h4>${esc(prompt)}</h4><p class="rax-question-intro">${esc(L({en:'This step connects your curiosity to a scientific mechanism, measurable property or engineering challenge.',bn:'এই ধাপ আপনার কৌতূহলকে একটি বৈজ্ঞানিক কার্যপ্রক্রিয়া, পরিমাপযোগ্য ধর্ম বা প্রকৌশল Challenge-এর সঙ্গে যুক্ত করবেন।'}))}</p><div class="rax-choice-grid">${cards}</div><div class="rax-deep-other" data-rax-generic-other-wrap ${noneSelected?'':'hidden'}><label for="raxDetailOther">${esc(LANG('What specific angle did we miss? (optional)','কোন নির্দিষ্ট দিকটি বাদ পড়েছে? (ঐচ্ছিক)'))}</label><textarea id="raxDetailOther" data-rax-generic-other="detail" rows="2">${esc(state.answers.detailOther)}</textarea></div>`;
    $('raxQuestion').querySelectorAll('[data-rax-detail]').forEach(button=>button.addEventListener('click',()=>{
      if(state.answers.detailId!==button.dataset.raxDetail)resetAfter(3);
      state.answers.detailId=button.dataset.raxDetail;
      if(state.answers.detailId!=='none-of-these')state.answers.detailOther='';
      $('raxQuestion').querySelectorAll('[data-rax-detail]').forEach(b=>{const on=b===button;b.classList.toggle('selected',on);b.setAttribute('aria-pressed',String(on));const mark=b.querySelector('.rax-choice-mark');if(mark)mark.textContent=on?'✓':'○';});
      const wrap=$('raxQuestion').querySelector('[data-rax-generic-other-wrap]');if(wrap)wrap.hidden=state.answers.detailId!=='none-of-these';
      if(state.answers.detailId==='none-of-these')$('raxDetailOther')?.focus();
    }));
    $('raxQuestion').querySelector('[data-rax-generic-other="detail"]')?.addEventListener('input',event=>{state.answers.detailOther=event.target.value;});
  }
  function renderOrientationQuestion() {
    const options=getOrientationOptions();
    const prompt=J.orientationPrompts?.[state.answers.detailId] || {en:'What kind of research activity or problem within this topic would interest you most?',bn:'এই বিষয়ের মধ্যে কোন ধরনের গবেষণার কাজ বা সমস্যা আপনাকে বেশি আকর্ষণ করে?'};
    const cards=options.map(option=>{
      const selected=state.answers.orientationId===option.id;
      return `<button type="button" class="rax-choice ${selected?'selected':''}" data-rax-orientation="${esc(option.id)}" aria-pressed="${selected}"><span class="rax-choice-mark">${selected?'✓':'○'}</span><b>${esc(L(option))}</b>${option.desc?`<small>${esc(L(option.desc))}</small>`:''}</button>`;
    }).join('');
    const noneSelected=state.answers.orientationId==='none-of-these';
    $('raxQuestion').innerHTML=`<div class="rax-question-kicker">${stepKicker(4)}</div><span class="rax-context-pill">${esc(L(getDetail()) || L(getFocus()))}</span><h4>${esc(L(prompt))}</h4><p class="rax-question-intro">${esc(L({en:'Pick the research activity that feels most interesting. The previous choices stay connected to this step.',bn:'যে গবেষণার কাজ আপনার কাছে সবচেয়ে আকর্ষণীয় মনে হয় সেটি বেছে নিন। আগের উত্তরগুলোর সঙ্গে এই ধাপের সম্পর্ক বজায় থাকবে।'}))}</p><div class="rax-choice-grid">${cards}</div><div class="rax-deep-other" data-rax-generic-other-wrap ${noneSelected?'':'hidden'}><label for="raxOrientationOther">${esc(LANG('What kind of work did you have in mind? (optional)','কী ধরনের কাজের কথা ভাবছিলে? (ঐচ্ছিক)'))}</label><textarea id="raxOrientationOther" data-rax-generic-other="orientation" rows="2">${esc(state.answers.orientationOther)}</textarea></div>`;
    $('raxQuestion').querySelectorAll('[data-rax-orientation]').forEach(button=>button.addEventListener('click',()=>{
      state.answers.orientationId=button.dataset.raxOrientation;
      if(state.answers.orientationId!=='none-of-these')state.answers.orientationOther='';
      $('raxQuestion').querySelectorAll('[data-rax-orientation]').forEach(b=>{const on=b===button;b.classList.toggle('selected',on);b.setAttribute('aria-pressed',String(on));const mark=b.querySelector('.rax-choice-mark');if(mark)mark.textContent=on?'✓':'○';});
      const wrap=$('raxQuestion').querySelector('[data-rax-generic-other-wrap]');if(wrap)wrap.hidden=state.answers.orientationId!=='none-of-these';
      if(state.answers.orientationId==='none-of-these')$('raxOrientationOther')?.focus();
    }));
    $('raxQuestion').querySelector('[data-rax-generic-other="orientation"]')?.addEventListener('input',event=>{state.answers.orientationOther=event.target.value;});
  }
  function renderMethodsQuestion(stepId=5) {
    const cards=BASE.methods.map(method=>{
      const detail=J.methodsDetail[method.id];const selected=state.answers.methods.includes(method.id);
      return `<button type="button" class="rax-choice rax-method-choice ${selected?'selected':''}" data-rax-method="${esc(method.id)}" aria-pressed="${selected}"><span class="rax-choice-mark">${selected?'✓':'+'}</span><b>${esc(methodLabel(method))}</b><small>${esc(L(method.desc))}</small><span class="rax-method-tools">${esc(language==='bn'?(METHOD_TOOLS_BN[method.id]||detail?.tools||''):(detail?.tools||''))}</span></button>`;
    }).join('');
    const noneSelected=Boolean(state.answers.methodNone);
    const methodPath=isBatch1Route()?[0,1,2,3,4].map(i=>deepChoiceLabel(i)).filter(Boolean):[L(getFocus()),L(getDetail()),L(getOrientation())].filter(Boolean);
    const methodPathMarkup=methodPath.length?`<div class="rax-previous-answer"><small>${esc(LANG('YOUR RESEARCH PATH SO FAR','এ পর্যন্ত আপনার গবেষণা Path'))}</small><div class="rax-path-chips">${methodPath.map(label=>`<span>${esc(label)}</span>`).join('')}</div></div>`:'';
    $('raxQuestion').innerHTML=`<div class="rax-question-kicker">${stepKicker(stepId)}</div><h4>${esc(L({en:'How would you enjoy investigating this question?',bn:'এই প্রশ্নটি কোন পদ্ধতিতে অনুসন্ধান করতে আপনার ভালো লাগবে?'}))}</h4><p class="rax-question-intro">${esc(L({en:'You may choose more than one. Experimental and computational work can be combined. If you are unsure, choose the final option or leave the selection open.',bn:'একাধিক পদ্ধতি বেছে নিতে পারো। পরীক্ষানির্ভর ও গণনাভিত্তিক কাজ একসঙ্গে করা সম্ভব। নিশ্চিত না হলে শেষের Option বেছে নিন অথবা নির্বাচন ফাঁকা রাখতে পারো।'}))}</p>${methodPathMarkup}<div class="rax-choice-grid">${cards}<button type="button" class="rax-choice rax-method-choice ${noneSelected?'selected':''}" data-rax-method-none aria-pressed="${noneSelected}"><span class="rax-choice-mark">${noneSelected?'✓':'○'}</span><b>${esc(LANG('None of these / I am not sure yet','এগুলোর কোনোটিই নয় / এখনো নিশ্চিত নই'))}</b><small>${esc(LANG('You can decide on a method after narrowing your research question.','গবেষণার প্রশ্ন আরও নির্দিষ্ট করার পর গবেষণাপদ্ধতি ঠিক করতে পারো।'))}</small></button></div>`;
    $('raxQuestion').querySelectorAll('[data-rax-method]').forEach(button=>button.addEventListener('click',()=>{
      const id=button.dataset.raxMethod;const selected=state.answers.methods.includes(id);
      state.answers.methodNone=false;
      $('raxQuestionHint').textContent=LANG('You can go back and change your choices.','আগের ধাপে ফিরে উত্তর পরিবর্তন করতে পারবেন।');
      if(selected)state.answers.methods=state.answers.methods.filter(x=>x!==id);else if(state.answers.methods.length<4)state.answers.methods.push(id);else {$('raxQuestionHint').textContent=LANG('Choose up to four methods to keep the path focused.','Journey-কে নির্দিষ্ট রাখতে সর্বোচ্চ চারটি পদ্ধতি বেছে নিন।');return;}
      button.classList.toggle('selected',!selected);button.setAttribute('aria-pressed',String(!selected));button.querySelector('.rax-choice-mark').textContent=selected?'+':'✓';
      const noneButton=$('raxQuestion').querySelector('[data-rax-method-none]');noneButton?.classList.remove('selected');noneButton?.setAttribute('aria-pressed','false');if(noneButton)noneButton.querySelector('.rax-choice-mark').textContent='○';
    }));
    $('raxQuestion').querySelector('[data-rax-method-none]')?.addEventListener('click',()=>{
      state.answers.methodNone=!state.answers.methodNone;
      if(state.answers.methodNone)state.answers.methods=[];
      renderMethodsQuestion(stepId);
    });
  }
  function renderProfileQuestion(stepId=6) {
    const a=state.answers;
    const selectOptions=(name,value,options)=>`<select data-rax-readiness="${name}">${options.map(([key,label])=>`<option value="${key}" ${value===key?'selected':''}>${esc(label)}</option>`).join('')}</select>`;
    const profilePath=isBatch1Route()?[0,1,2,3,4].map(i=>deepChoiceLabel(i)).filter(Boolean):[L(getFocus()),L(getDetail()),L(getOrientation())].filter(Boolean);
    const profilePathMarkup=profilePath.length?`<div class="rax-previous-answer"><small>${esc(LANG('THE DIRECTION YOU ARE EXPLORING','আপনি যে দিক অনুসন্ধান করছ'))}</small><div class="rax-path-chips">${profilePath.map(label=>`<span>${esc(label)}</span>`).join('')}</div></div>`:'';
    $('raxQuestion').innerHTML=`<div class="rax-question-kicker">${stepKicker(stepId)}</div><h4>${esc(L({en:'What resources or experience do you currently have?',bn:'বর্তমানে আপনার কী ধরনের সুযোগ বা অভিজ্ঞতা আছে?'}))}</h4><p class="rax-question-intro">${esc(L({en:'You may skip any field. These answers only help estimate a practical starting route; they do not change the value of your interest or limit the research directions shown.',bn:'যেকোনো ঘর ফাঁকা রাখতে পারো। এই উত্তরগুলো শুধু বাস্তবসম্মত শুরুর পথ বুঝতে সাহায্য করবেন; এগুলো আপনার আগ্রহের মূল্য বা সম্ভাব্য গবেষণার দিক কমাবে না।'}))}</p>${profilePathMarkup}
      <div class="rax-readiness-block"><div><span class="section-kicker">PRACTICAL STARTING CONDITIONS</span><h5>${esc(LANG('What resources or experience do you currently have?','বর্তমানে কী ধরনের সুযোগ বা অভিজ্ঞতা আছে?'))}</h5><p>${esc(LANG('You may skip any field. Feasibility changes the route or project size,not the value of your interest.','যেকোনো ঘর ফাঁকা রাখতে পারো। বাস্তবায়নের সম্ভাবনা কাজের পথ বা প্রকল্পের পরিসর বদলায়,আপনার আগ্রহের মূল্য নয়।'))}</p></div><div class="rax-readiness-grid">
        <label>${esc(LANG('Current knowledge','বর্তমান জ্ঞান'))}${selectOptions('skills',a.readiness.skills,[['beginner',LANG('Beginner / exploring','শিক্ষানবিশ / শিখছি')],['some',LANG('Some relevant coursework','কিছু প্রাসঙ্গিক Coursework')],['confident',LANG('Comfortable with the basics','মৌলিক বিষয়ে স্বচ্ছন্দ')],['unknown',LANG('Not sure','নিশ্চিত নই')]])}</label>
        <label>${esc(LANG('Laboratory / instrument access','Laboratory / Instrument Access'))}${selectOptions('lab',a.readiness.lab,[['available',LANG('May be available through my department','Department-এ পাওয়া যেতে পারে')],['shared',LANG('Possible through collaboration','সহযোগিতায় সম্ভব')],['none',LANG('No clear access yet','এখনো প্রবেশাধিকার জানা নেই')],['unknown',LANG('Not sure','নিশ্চিত নই')]])}</label>
        <label>${esc(LANG('Computing access','Computing Access'))}${selectOptions('compute',a.readiness.compute,[['basic',LANG('Basic laptop / computer','সাধারণ Laptop / Computer')],['workstation',LANG('Scientific workstation / software','Scientific Workstation / Software')],['data',LANG('Prefer open data and literature first','প্রথমে Open উপাত্ত ও প্রকাশিত গবেষণা')],['unknown',LANG('Not sure','নিশ্চিত নই')]])}</label>
        <label>${esc(LANG('Budget situation','বাজেট পরিস্থিতি'))}${selectOptions('budget',a.readiness.budget,[['limited',LANG('Prefer low-cost route','কম খরচের পথ চাই')],['some',LANG('Some support may be possible','কিছু সহায়তা পাওয়া যেতে পারে')],['supported',LANG('A supported project may be possible','Supported প্রকল্প সম্ভব হতে পারে')],['unknown',LANG('Not sure','নিশ্চিত নই')]])}</label>
        <label>${esc(LANG('Time horizon','সম্ভাব্য সময়'))}${selectOptions('timeline',a.readiness.timeline,[['term',LANG('One academic term','এক শিক্ষাবিষয়ক পরিভাষা')],['halfyear',LANG('Around 6–12 months','প্রায় ৬–১২ মাস')],['long',LANG('Longer-term','দীর্ঘমেয়াদি')],['flexible',LANG('Flexible / undecided','নমনীয় / এখনো ঠিক করিনি')]])}</label>
      </div></div>`;
    $('raxQuestion').querySelectorAll('[data-rax-readiness]').forEach(select=>select.addEventListener('change',()=>{state.answers.readiness[select.dataset.raxReadiness]=select.value;}));
  }
  function rankDeepChoicesByPath(choices,stage) {
    if(stage===0)return choices;
    const stop=new Set(['this','that','with','from','into','about','which','what','when','where','why','how','does','can','could','would','should','the','and','for','your','their','some','many','part','real','world','material','materials','research','study','work','under','over','during','using','use','one','two','also','into','inside','outside','এবং','কীভাবে','কেন','কোন','কোনো','একটি','এই','সেই','জন্য','থেকে','নিয়ে','করে','হয়','হতে','যে','তার']);
    const tokenise=text=>String(text||'').toLowerCase().match(/[a-z0-9\u0980-\u09ff]+/g)?.filter(word=>word.length>2&&!stop.has(word))||[];
    const contexts=Array.from({length:stage},(_,index)=>({tokens:new Set(tokenise(deepChoiceLabel(index))),weight:index+1}));
    const noneChoice=choices.find(option=>option[0]==='none-of-these');
    const ranked=choices.filter(option=>option[0]!=='none-of-these').map((option,index)=>{
      const words=new Set(tokenise(`${option[1]} ${option[2]}`));
      const score=contexts.reduce((sum,context)=>sum+[...context.tokens].reduce((part,word)=>part+(words.has(word)?context.weight:0),0),0);
      return {option,index,score};
    }).sort((a,b)=>b.score-a.score||a.index-b.index).map(item=>item.option);
    return noneChoice?[...ranked,noneChoice]:ranked;
  }
  function renderBatch1DeepQuestion(stage) {
    const route=batch1Route(); if(!route) return;
    const stageData=routeStageData(route,stage);
    const rawChoices=stageData.options || [];
    const choices=rankDeepChoicesByPath(rawChoices,stage);
    const priorContext=Array.from({length:stage},(_,index)=>deepChoiceLabel(index)).join(' ').toLowerCase();
    const has=(...terms)=>terms.some(term=>priorContext.includes(term));
    const adaptivePrompts=[
      {en:`Which part of ${route.title.en} interests you most?`,bn:`${route.title.bn}–এর কোন দিকটি তোমাকে সবচেয়ে বেশি আগ্রহী করে?`},
      {en:'Where would you like to look more closely?',bn:'কোন জায়গা বা অংশটি আরও ভালোভাবে দেখতে চান?'},
      {en:'What would you most like to find out?',bn:'কোন বিষয়টি সম্পর্কে আপনি সবচেয়ে বেশি জানতে চান?'},
      {en:'What kind of research work would you enjoy doing?',bn:'কী ধরনের গবেষণার কাজ করতে আপনার ভালো লাগবে?'},
      {en:'What would you like your research to help you understand or improve?',bn:'আপনার গবেষণার মাধ্যমে কী বুঝতে বা উন্নত করতে চান?'}
    ];
    const intros=[
      {en:'Choose what catches your attention. You do not need to know the technical terms yet.',bn:'যে বিষয়টি আপনার মনোযোগ কাড়ে সেটি বেছে নিন। এখনই কারিগরি পরিভাষা জানা জরুরি নয়।'},
      {en:'Think of a real part, place or situation where you would like to explore it.',bn:'বাস্তবের কোন অংশ, জায়গা বা পরিস্থিতিতে বিষয়টি অনুসন্ধান করতে চান, তা ভাবুন।'},
      {en:'Choose the question you would genuinely like to understand. Pick the closest one if you are unsure.',bn:'যে প্রশ্নটির উত্তর সত্যিই জানতে চান সেটি বেছে নিন। নিশ্চিত না হলে সবচেয়ে কাছেরটি বেছে নিন।'},
      {en:'Choose the kind of work that sounds interesting. You can learn the tools later.',bn:'যে ধরনের কাজ আপনার কাছে ভালো লাগে সেটি বেছে নিন। প্রয়োজনীয় সরঞ্জাম পরে শিখতে পারবেন।'},
      {en:'Choose the result you would find useful. It can be an explanation, comparison, model or improvement.',bn:'যে ফলাফলটি আপনার কাছে উপকারী মনে হয় সেটি বেছে নিন। সেটি ব্যাখ্যা, তুলনা, মডেল বা উন্নয়ন হতে পারে।'}
    ];
    const question=stageData.prompt ? L(stageData.prompt) : (language==='bn'?adaptivePrompts[stage].bn:adaptivePrompts[stage].en);
    const intro=stageData.intro ? L(stageData.intro) : (language==='bn'?intros[stage].bn:intros[stage].en);
    const selectedId=state.answers.deepAnswers[stage];
    const noneSelected=selectedId==='none-of-these';
    const htmlOptions=choices.map(([id,en,bn])=>{
      const selected=selectedId===id;
      return `<button type="button" class="rax-choice rax-deep-choice ${selected?'selected':''}" data-rax-deep-choice="${esc(id)}" aria-pressed="${selected}"><span class="rax-choice-mark">${selected?'✓':'○'}</span><b>${esc(language==='bn'?bn:en)}</b></button>`;
    }).join('');
    const noneOption=choices.some(x=>x[0]==='none-of-these')?'':`<button type="button" class="rax-choice rax-deep-choice ${noneSelected?'selected':''}" data-rax-deep-choice="none-of-these" aria-pressed="${noneSelected}"><span class="rax-choice-mark">${noneSelected?'✓':'○'}</span><b>${esc(LANG('None of these, I have something else in mind','এগুলোর কোনোটিই নয়, আমার অন্য একটি ধারণা আছে'))}</b><small>${esc(LANG('Choose this if the listed options do not match what you are thinking about.','আপনার ভাবনার সঙ্গে কোনো Option না মিললে এটি বেছে নিন।'))}</small></button>`;
    const otherValue=state.answers.deepOtherAnswers?.[stage]||'';
    $('raxQuestion').innerHTML=`<div class="rax-question-kicker">${stepKicker(stage+2)} · ${String(stage+1).padStart(2,'0')} / 05</div><div class="rax-deep-topic"><span>${esc(L(route.title))}</span><small>${esc(LANG('YOUR SELECTED STARTING TOPIC','আপনার নির্বাচিত প্রাথমিক বিষয়'))}</small></div><h4>${esc(question)}</h4><p class="rax-question-intro">${esc(intro)}</p>${stage>0?`<div class="rax-previous-answer"><small>${esc(LANG('YOUR PATH SO FAR','এ পর্যন্ত আপনার নির্বাচিত পথ'))}</small><div class="rax-path-chips">${Array.from({length:stage},(_,index)=>deepChoiceLabel(index)).filter(Boolean).map(label=>`<span>${esc(label)}</span>`).join('')}</div></div>`:''}<div class="rax-choice-grid">${htmlOptions}${noneOption}</div><div class="rax-deep-other" data-rax-deep-other-wrap ${noneSelected?'':'hidden'}><label for="raxDeepOther">${esc(LANG('What were you thinking about? (optional)','আপনি আসলে কী ভাবছিলে? (ঐচ্ছিক)'))}</label><textarea id="raxDeepOther" data-rax-deep-other="${stage}" rows="2" placeholder="${esc(LANG('Describe the missing idea in a few words…','যে বিষয়টি তালিকায় নেই, কয়েকটি শব্দে লিখুন…'))}">${esc(otherValue)}</textarea></div>`;
    $('raxQuestion').querySelectorAll('[data-rax-deep-choice]').forEach(button=>button.addEventListener('click',()=>{
      const id=button.dataset.raxDeepChoice;
      if(state.answers.deepAnswers[stage]===id){
        if(id==='none-of-these')$('raxDeepOther')?.focus();
        return;
      }
      state.answers.deepAnswers[stage]=id;
      state.answers.deepAnswers=state.answers.deepAnswers.slice(0,stage+1);
      state.answers.deepOtherAnswers=state.answers.deepOtherAnswers.slice(0,stage+1);
      state.answers.deepOtherAnswers[stage]=id==='none-of-these'?($('raxDeepOther')?.value||''):'';
      $('raxQuestion').querySelectorAll('[data-rax-deep-choice]').forEach(other=>{
        const on=other===button;other.classList.toggle('selected',on);other.setAttribute('aria-pressed',String(on));other.querySelector('.rax-choice-mark').textContent=on?'✓':'○';
      });
      const wrap=$('raxQuestion').querySelector('[data-rax-deep-other-wrap]');
      if(wrap)wrap.hidden=id!=='none-of-these';
      if(id==='none-of-these')$('raxDeepOther')?.focus();
    }));
    $('raxQuestion').querySelector('[data-rax-deep-other]')?.addEventListener('input',event=>{
      state.answers.deepAnswers=state.answers.deepAnswers.slice(0,stage+1);
      state.answers.deepOtherAnswers=state.answers.deepOtherAnswers.slice(0,stage+1);
      state.answers.deepOtherAnswers[stage]=event.target.value;
    });
  }
  function renderQuestion() {
    normalizeStep();
    applyStaticTranslations();updateStepProgress();
    $('raxQuestionHint').textContent=LANG('You can go back and change your choices.','আগের ধাপে ফিরে উত্তর পরিবর্তন করতে পারবেন।');
    if(state.step===0)renderSignalQuestion();
    else if(state.step===1)renderPrimaryQuestion();
    else if(isBatch1Route() && state.step>=2 && state.step<=6)renderBatch1DeepQuestion(state.step-2);
    else if(isBatch1Route() && state.step===7)renderMethodsQuestion(7);
    else if(isBatch1Route() && state.step===8)renderProfileQuestion(8);
    else if(state.step===2)renderFocusQuestion();
    else if(state.step===3)renderDetailQuestion();
    else if(state.step===4)renderOrientationQuestion();
    else if(state.step===5)renderMethodsQuestion(5);
    else renderProfileQuestion(6);
  }

  function resetAfter(step) {
    if(step<=1){state.answers.focusId=null;state.answers.detailId=null;state.answers.orientationId=null;state.answers.focusOther='';state.answers.detailOther='';state.answers.orientationOther='';}
    if(step<=2){state.answers.detailId=null;state.answers.orientationId=null;state.answers.detailOther='';state.answers.orientationOther='';}
    if(step<=3){state.answers.orientationId=null;state.answers.orientationOther='';}
  }
  function advanceQuestion() {
    if(isBatch1Route() && state.step>=2 && state.step<=6){
      const stage=state.step-2;
      if(!state.answers.deepAnswers[stage]){
        $('raxQuestionHint').textContent=LANG('Choose one answer to continue.','এগিয়ে যেতে একটি উত্তর বেছে নিন।');return;
      }
      const flow=activeStepIds();const position=flow.indexOf(state.step);
      state.step=flow[position+1];renderQuestion();$('raxQuestion').scrollIntoView({behavior:'smooth',block:'start'});return;
    }
    if(state.step===0 && !state.answers.signals.length && !state.answers.otherInterest.trim() && !state.answers.unsure){
      $('raxQuestionHint').textContent=LANG('Choose an interest, write your own or ask for broad exploration.','একটি আগ্রহ বেছে নিন, নিজের বিষয় লেখো অথবা Broad Exploration বেছে নিন।');return;
    }
    if(state.step===0){
      if(hasSingleClearSignal()){
        const signal=selectedSignals()[0];
        if(state.answers.primarySignal!==signal.id)resetPriority();
        state.answers.primarySignal=signal.id;state.answers.branchId=signal.branch;
        state.step=2;
      } else state.step=1;
      renderQuestion();$('raxQuestion').scrollIntoView({behavior:'smooth',block:'start'});return;
    }
    if(state.step===1 && !state.answers.primarySignal){
      $('raxQuestionHint').textContent=LANG('Choose the interest you want to explore first.','যে আগ্রহটি আগে অনুসন্ধান করতে চান সেটি বেছে নিন।');return;
    }
    if(!isBatch1Route() && state.step===2 && !state.answers.focusId){
      $('raxQuestionHint').textContent=LANG('Choose the part that makes you most curious.','যে দিকটি আপনাকে সবচেয়ে কৌতূহলী করে সেটি বেছে নিন।');return;
    }
    if(!isBatch1Route() && state.step===3 && !state.answers.detailId){
      $('raxQuestionHint').textContent=LANG('Choose one specific angle, even if you are only curious about it.','একটি নির্দিষ্ট দিক বেছে নিন,শুধু কৌতূহল থাকলেও হবে।');return;
    }
    if(!isBatch1Route() && state.step===4 && !state.answers.orientationId){
      $('raxQuestionHint').textContent=LANG('Choose the part you would most like to explore.','যে দিকটি সবচেয়ে বেশি অনুসন্ধান করতে চান সেটি বেছে নিন।');return;
    }
    const flow=activeStepIds();
    const position=flow.indexOf(state.step);
    if(position>=0 && position<flow.length-1){state.step=flow[position+1];renderQuestion();$('raxQuestion').scrollIntoView({behavior:'smooth',block:'start'});}
    else {
      state.passportBuilt=true;state.passport=cloneAnswers(state.answers);
      goTab('passport');
    }
  }
  function bindDiscoveryControls() {
    $('raxBack').addEventListener('click',()=>{
      const flow=activeStepIds();const position=flow.indexOf(state.step);
      if(position>0){state.step=flow[position-1];renderQuestion();$('raxQuestion').scrollIntoView({block:'start'});}
    });
    $('raxNext').addEventListener('click',advanceQuestion);
  }

  /* ------------------------- MATCHING + PASSPORT ------------------------- */
  function feasibilitySummary() {
    const r=state.answers.readiness;const methodIds=state.answers.methods;
    const needsLab=methodIds.some(id=>['experimental','characterization','process','performance','failure'].includes(id));
    const needsCompute=methodIds.some(id=>['computational','data'].includes(id));
    const messages=[];
    if(needsLab && ['none','unknown'].includes(r.lab))messages.push(LANG('Laboratory access is not yet clear. Consider shared facilities, collaboration or a literature/data-led first project.','গবেষণাগার প্রবেশাধিকার এখনো নিশ্চিত নয়। Shared সুবিধা, সহযোগিতা অথবা প্রকাশিত গবেষণা/উপাত্ত-ভিত্তিক ছোট প্রকল্প বিবেচনা করুন।'));
    if(needsCompute && ['basic','unknown'].includes(r.compute))messages.push(LANG('Check software and computing requirements; start with a small or open-data workflow where appropriate.','সফটওয়্যার ও Computing Requirement যাচাই করুন; উপযুক্ত ক্ষেত্রে ছোট বা Open-উপাত্ত কাজের ধাপ দিয়ে শুরু করুন।'));
    if(r.budget==='limited')messages.push(LANG('Prefer a narrow, low-cost pilot and verify all sample, instrument and access costs before committing.','ছোট ও কম খরচের Pilot বেছে নিন; নমুনা, যন্ত্র ও প্রবেশাধিকার Cost আগে যাচাই করুন।'));
    if(!messages.length)messages.push(LANG('Your answers suggest a possible starting route, but the actual scope still needs supervisor discussion and resource verification.','আপনার উত্তর থেকে একটি সম্ভাব্য শুরুর পথ পাওয়া যাচ্ছে; তবে পরিসর চূড়ান্ত করার আগে তত্ত্বাবধায়কের সঙ্গে আলোচনা ও প্রয়োজনীয় সুযোগ-সুবিধা যাচাই করা দরকার।'));
    return messages;
  }
  function allNiches() {
    const list=[];
    BASE.families.forEach(family=>(family.niches||[]).forEach((niche,index)=>list.push({id:`${family.id}--${index}`,family,niche,featured:null})));
    J.featuredNiches.forEach(featured=>{
      const family=familyById(featured.family);
      if(family)list.push({id:featured.id,family,niche:{en:featured.title.en,bn:featured.title.bn},featured});
    });
    return list;
  }
  function familyNicheEntries(family) {
    const base=(family.niches||[]).map((niche,index)=>({id:`${family.id}--${index}`,family,niche,featured:null}));
    const extra=J.featuredNiches.filter(featured=>featured.family===family.id).map(featured=>({id:featured.id,family,niche:{en:featured.title.en,bn:featured.title.bn},featured}));
    return [...base,...extra];
  }
  function findNicheEntry(id) {
    if (!id) return null;
    return (state.passportNicheEntries||[]).find(entry=>entry.id===id) || allNiches().find(entry=>entry.id===id) || null;
  }
  function pairValue(value, fallbackBn='') {
    if (value && typeof value==='object' && ('en' in value || 'bn' in value)) return {en:value.en||value.bn||'',bn:value.bn||value.en||''};
    const text=String(value??'');
    return {en:text,bn:fallbackBn||text};
  }
  function routeStageData(route,stage) {
    if (typeof route?.resolveStage === 'function') {
      const resolved=route.resolveStage(stage,{
        deepAnswers:[...(state.answers.deepAnswers||[])],
        deepOtherAnswers:[...(state.answers.deepOtherAnswers||[])],
        signals:selectedSignals()
      });
      if (resolved && Array.isArray(resolved.options)) return resolved;
    }
    const list=stage===0?route?.focus:stage===1?route?.where:stage===2?route?.question:stage===3?route?.activity:route?.outcome;
    return {options:list||[],prompt:null,intro:null};
  }
  function routeActivityOptions(route) {
    if (typeof route?.resolveStage === 'function') return routeStageData(route,3).options;
    if (Array.isArray(route?.activity) && route.activity.length) return route.activity;
    const familyMethods=routeBundle()?.familyMethods?.[route?.family];
    if (Array.isArray(familyMethods)) return familyMethods;
    if (Array.isArray(familyMethods?.en)) {
      return familyMethods.en.map((label,index)=>[
        `${route?.family||'route'}-activity-${index+1}`,
        String(label ?? ''),
        String(familyMethods.bn?.[index] ?? label ?? '')
      ]);
    }
    return [];
  }
  function routeChoiceOptions(route, stage) {
    const list=routeStageData(route,stage).options || [];
    return (list||[]).filter(option=>(Array.isArray(option)?option[0]:option.id)!=='none-of-these');
  }
  function familyScoreForScope(familyId, contextText, signal) {
    const family=familyById(familyId); if(!family) return -1;
    const text=String(contextText||'').toLowerCase().replace(/[-_/]+/g,' ');
    let score=0;
    for(const tag of family.tags||[]){
      const term=String(tag).toLowerCase().replace(/[-_/]+/g,' ');
      if(term.length>2 && text.includes(term)) score+=3;
    }
    for(const niche of family.niches||[]){
      const words=String(niche.en||'').toLowerCase().match(/[a-z0-9]+/g)||[];
      score+=words.filter(word=>word.length>3&&text.includes(word)).length*.35;
    }
    const links={
      'creep':['mechanical-metallurgy','ceramics'],'stress rupture':['mechanical-metallurgy','ceramics'],'creep fatigue':['mechanical-metallurgy','ceramics'],
      'ablation':['composites','ceramics','surface-thin-films'],'heat shield':['composites','ceramics'],'thermal shock':['ceramics','composites'],'thermal protection':['ceramics','composites','surface-thin-films'],
      'oxidation':['surface-thin-films','ceramics','corrosion'],'coating':['surface-thin-films'],'surface':['surface-thin-films','corrosion'],'low mass':['composites','physical-metallurgy'],'lightweight':['composites','physical-metallurgy'],
      'fatigue':['mechanical-metallurgy','failure-nde'],'fracture':['mechanical-metallurgy','failure-nde'],'crack':['failure-nde','mechanical-metallurgy'],'wear':['tribology'],'friction':['tribology'],
      'battery':['energy-materials'],'solar':['energy-materials','semiconductors-functional'],'charge':['semiconductors-functional','energy-materials'],'semiconductor':['semiconductors-functional'],'dft':['computational'],'simulation':['computational'],'machine learning':['ai-informatics'],
      'adsorption':['environment-water','nanomaterials'],'membrane':['environment-water'],'water':['environment-water'],'textile':['polymers','composites','smart-materials'],'fibre':['composites','polymers'],'fiber':['composites','polymers'],
      'weld':['joining-forming','failure-nde'],'casting':['casting'],'3d print':['additive-manufacturing'],'concrete':['construction'],'chloride':['corrosion','construction'],'glass':['glass'],'piezo':['smart-materials','semiconductors-functional','ceramics'],
      'magnetic':['semiconductors-functional','advanced-interdisciplinary'],'optical':['glass','semiconductors-functional'],'bio':['biomaterials','polymers'],'waste':['sustainability-recycling','extractive']
    };
    for(const [term,ids] of Object.entries(links)) if(text.includes(term)&&ids.includes(familyId)) score+=4;
    if(signal?.families?.[0]===familyId) score+=1;
    return score;
  }
  function relevantFamilyIds(signal, contextText, fallbackIds=[]) {
    const allowed=[...new Set([...(signal?.families||[]),...(fallbackIds||[])])].filter(id=>familyById(id));
    const ranked=allowed.map(id=>({id,score:familyScoreForScope(id,contextText,signal)})).sort((a,b)=>b.score-a.score||allowed.indexOf(a.id)-allowed.indexOf(b.id));
    return ranked.slice(0,Math.min(2,ranked.length)).map(item=>item.id);
  }
  function makePassportNicheEntry({id,title,scope,familyIds,featured,reason}) {
    const relatedIds=[...new Set((familyIds||[]).filter(id=>familyById(id)))].slice(0,2);
    const familyId=relatedIds[0]||'advanced-interdisciplinary';
    const baseFamily=familyById(familyId)||BASE.families[0];
    const family={...baseFamily,desc:scope,niches:[{en:title.en,bn:title.bn}]};
    const featuredData={...(featured||{}),id,title,overview:scope,customPassportNiche:true};
    return {id,family,niche:title,featured:featuredData,scope,reason:reason||pairValue('This scope is linked to your selected answers.','এই পরিসর আপনার নির্বাচিত উত্তরগুলোর সঙ্গে সম্পর্কিত।'),relatedFamilies:relatedIds.map(familyById).filter(Boolean)};
  }
  function hasCreepInterest(primaryId) {
    const secondary=selectedSignals().filter(signal=>signal.id!==primaryId);
    const secondaryText=secondary.map(signal=>`${signal.id} ${signal.en||''} ${signal.desc?.en||''} ${(signal.tags||[]).join(' ')}`).join(' ').toLowerCase();
    const selectedPath=[0,1,2,3,4].map(index=>deepChoiceLabel(index)).join(' ').toLowerCase();
    return /creep|stress.?rupture|time.?dependent deformation/.test(`${secondaryText} ${selectedPath} ${state.answers.otherInterest||''}`) || secondary.some(signal=>signal.id==='jet-engine');
  }
  function buildSpacecraftHeatEntries(route, signal) {
    const profiles=NICHE_RECOMMENDATIONS.spacecraftHeat||{};
    const focusId=deepChoice(0)?.id, whereId=deepChoice(1)?.id, questionId=deepChoice(2)?.id, activityId=deepChoice(3)?.id, outcomeId=deepChoice(4)?.id;
    const pathText=[0,1,2,3,4].map(index=>deepChoiceLabel(index)).join(' ').toLowerCase();
    const creepSelected=hasCreepInterest('spacecraft-heat') || focusId==='load-bearing-hot-part' || ['creep-under-heat-load','creep-resistance'].includes(questionId) || activityId==='study-creep-oxidation-cycles' || outcomeId==='assess-hot-part-shape';
    const scoring={
      'spacecraft-lightweight-ablative-tps':2+(whereId==='heat-shield'?4:0)+(focusId==='reentry-heat'?3:0)+(questionId==='weight-protection'?4:0)+(questionId==='heat-block'?2:0)+(outcomeId==='compare-insulation'?1:0)+(/heat shield|atmospheric entry|low mass|lightweight|without excessive weight/.test(pathText)?3:0),
      'spacecraft-oxidation-coatings':2+(focusId==='surface-protection'?4:0)+(questionId==='heat-release'?2:0)+(questionId==='oxidation-resistance'?4:0)+(whereId==='heat-shield'?1:0)+(activityId==='spacecraft-survival-3'?1:0)+(/outer surface|coating|oxidation|erosion|surface loss/.test(pathText)?4:0),
      'spacecraft-reusable-tps-durability':2+(focusId==='thermal-shock'?3:0)+(questionId==='cracking'?4:0)+(outcomeId==='study-cycling'?4:0)+(whereId==='orbit-cycle'?2:0)+(focusId==='insulation'?2:0)+(/thermal cycle|repeated heating|crack|joint|ceramic tile|blanket/.test(pathText)?3:0),
      'aerospace-creep-stress-rupture':creepSelected?10:0
    };
    const ids=Object.keys(profiles).filter(id=>id!=='aerospace-creep-stress-rupture'||creepSelected).sort((a,b)=>scoring[b]-scoring[a]);
    return ids.slice(0,4).map(id=>{
      const profile=profiles[id];
      const reason=id==='spacecraft-lightweight-ablative-tps'
        ? pairValue(questionId==='weight-protection'?'Directly addresses your question about providing strong protection without adding excessive mass.':'A relevant direction for studying how a heat shield protects a spacecraft during atmospheric entry.','অতিরিক্ত ওজন না বাড়িয়ে কার্যকর সুরক্ষা দেওয়ার বিষয়ে আপনার প্রশ্নটির সঙ্গে সরাসরি সম্পর্কিত।')
        : id==='spacecraft-oxidation-coatings'
          ? pairValue('Matches your interest in the exposed outer surface and how it can resist oxidation, erosion or surface loss.','কঠিন পরিবেশের মুখোমুখি বাইরের পৃষ্ঠকে Oxidation, Erosion ও পৃষ্ঠ Loss থেকে রক্ষার আগ্রহের সঙ্গে মেলে।')
          : id==='spacecraft-reusable-tps-durability'
            ? pairValue('Connects the protective system with cracking, thermal cycling, joints and long-term durability.','Protective ব্যবস্থার সঙ্গে Cracking, বারবার উত্তপ্ত ও শীতল করা, Joint ও দীর্ঘমেয়াদি স্থায়িত্বের সম্পর্ক তুলে ধরে।')
            : pairValue('Included because your additional answers/interests point to creep resistance. This applies to load-bearing hot structures, not automatically to every ablative heat shield.','আপনার অতিরিক্ত উত্তর/আগ্রহে Creep প্রতিরোধক্ষমতা এসেছে বলে এটি যুক্ত করা হয়েছে। এটি ভার-bearing Hot গঠনের জন্য প্রাসঙ্গিক; প্রতিটি Ablative তাপ Shield-এর জন্য স্বয়ংক্রিয়ভাবে নয়।');
      const related=id==='spacecraft-lightweight-ablative-tps'?['composites','ceramics','mechanical-metallurgy']:
        id==='spacecraft-oxidation-coatings'?['surface-thin-films','ceramics','composites']:
        id==='spacecraft-reusable-tps-durability'?['ceramics','composites','failure-nde']:
        ['mechanical-metallurgy','ceramics'];
      const guideProfile={...profile,relatedContexts:[pairValue('Atmospheric-entry vehicles and heat shields','Atmospheric-entry Vehicle ও তাপ Shield'),pairValue('Reusable spacecraft thermal-protection panels and blankets','Reusable Spacecraft তাপীয়-protection Panel ও Blanket'),pairValue('Hypersonic leading edges and high-temperature aerospace structures','Hypersonic Leading Edge ও উচ্চ-তাপমাত্রা বিমান ও মহাকাশ গঠন')]};
      return makePassportNicheEntry({id,title:profile.title,scope:profile.scope,familyIds:related,featured:guideProfile,reason});
    });
  }
  function routeQuestionScore(option, contextText, selectedId) {
    const text=`${option[1]} ${option[2]}`.toLowerCase().replace(/[-_/]+/g,' ');
    const context=String(contextText||'').toLowerCase().replace(/[-_/]+/g,' ');
    const words=text.match(/[a-z0-9\u0980-\u09ff]+/g)||[];
    let score=option[0]===selectedId?100:0;
    for(const word of words) if(word.length>3&&context.includes(word)) score+=2;
    if(/creep|stress.?rupture/.test(context)&&/creep|stress.?rupture|deform/.test(text))score+=8;
    if(/weight|mass|lightweight/.test(context)&&/weight|mass|lightweight|density/.test(text))score+=5;
    if(/surface|coating|oxidation/.test(context)&&/surface|coating|oxidation|erosion/.test(text))score+=5;
    if(/crack|thermal.?cycle|shock/.test(context)&&/crack|cycle|shock|damage/.test(text))score+=5;
    return score;
  }
  function routeGuidePair(value, bnFallback='') {
    if(value&&typeof value==='object'&&('en' in value||'bn' in value))return {en:value.en||value.bn||'',bn:value.bn||value.en||''};
    const text=String(value??'');
    return {en:text,bn:bnFallback||text};
  }
  function deepChoicePair(index, fallbackEn='', fallbackBn='') {
    const choice=deepChoice(index);
    if(!choice) return {en:fallbackEn,bn:fallbackBn||fallbackEn};
    if(choice.id==='none-of-these') { const text=(state.answers.deepOtherAnswers?.[index]||'').trim(); return {en:text||'still exploring',bn:text||'এখনো অনুসন্ধান করছি'}; }
    return {en:choice.en||fallbackEn,bn:choice.bn||fallbackBn||choice.en||fallbackEn};
  }
  function routeGuideSources(route) {
    return routeReferences().map(([title,url])=>({title:{en:title,bn:title},url,note:{en:'Starting reference for this research direction. Read the original source and check its mission, test conditions and publication date.',bn:'এই গবেষণার দিক বোঝার প্রাথমিক তথ্যসূত্র। মূল উৎস খুলে Mission, পরীক্ষার শর্ত ও প্রকাশের তারিখ যাচাই করুন।'}}));
  }
  function buildPilotNicheEntries(route, signal) {
    const ranked=B3?.rankNiches?.(route,{
      deepAnswers:[...(state.answers.deepAnswers||[])],
      deepOtherAnswers:[...(state.answers.deepOtherAnswers||[])],
      signals:selectedSignals()
    }) || [];
    const pathLabelsEn=[0,1,2,3,4].map(index=>{
      const choice=deepChoice(index);
      return choice?.id==='none-of-these' ? (state.answers.deepOtherAnswers?.[index]?.trim()||choice.en) : choice?.en;
    }).filter(Boolean);
    const pathLabelsBn=[0,1,2,3,4].map(index=>{
      const choice=deepChoice(index);
      return choice?.id==='none-of-these' ? (state.answers.deepOtherAnswers?.[index]?.trim()||choice.bn) : choice?.bn;
    }).filter(Boolean);
    return ranked.map(({profile,score},index)=>{
      // Keep the pilot answer graph and ranking. Show the cumulative guide for that ID.
      const guide={...profile.guide,...NICHE_GUIDES_BATCH3D.profiles[profile.id]};
      const title=profile.title;
      const scope=pairValue(
        `${profile.scope.en} In your case, this direction is anchored in: ${pathLabelsEn.join(' → ')}.`,
        `${profile.scope.bn} তোমার ক্ষেত্রে এই গবেষণার দিকটি নির্ভর করছে: ${pathLabelsBn.join(' → ')}।`
      );
      const matched=pairValue(
        `${profile.reason.en} Your selected answers: ${pathLabelsEn.join('; ')}.`,
        `${profile.reason.bn} তোমার নির্বাচিত উত্তর: ${pathLabelsBn.join('; ')}।`
      );
      const featured={
        ...guide,
        id:profile.id,
        title,
        overview:scope,
        customPassportNiche:true,
        status:guide.status||pairValue('Curated research direction. Novelty and feasibility must be checked against current literature and available methods.','Curated গবেষণার দিক। Novelty ও বাস্তবায়নের সম্ভাবনা বর্তমান প্রকাশিত গবেষণা এবং উপলভ্য পদ্ধতি দিয়ে যাচাই করতে হবে।'),
        questions:guide.questions||[],
        foundations:guide.foundations||[],
        foundationsBn:guide.foundationsBn||[],
        tools:guide.tools||[],
        toolsBn:guide.toolsBn||[],
        methods:guide.methods||['literature','data'],
        keywords:guide.keywords||[],
        sources:guide.sources||[],
        materials:guide.materials||[],
        variables:guide.variables||null,
        limits:guide.limits||null,
        starter:guide.starter||null,
        relatedContexts:guide.relatedContexts||[]
      };
      const familyIds=[profile.family].filter(id=>familyById(id));
      const reason=matched;
      return makePassportNicheEntry({id:profile.id,title,scope,familyIds,featured,reason});
    }).slice(0,4);
  }
  function buildRouteNicheEntries(route, signal) {
    const primaryId=state.answers.primarySignal;
    if(primaryId==='spacecraft-heat') return buildSpacecraftHeatEntries(route,signal);
    const focus=deepChoice(0),where=deepChoice(1),selectedQuestion=deepChoice(2),activity=deepChoice(3),outcome=deepChoice(4);
    const questionOptions=routeChoiceOptions(route,2);
    const pathText=[signal?.en||'',signal?.desc?.en||'',deepChoiceLabel(0),deepChoiceLabel(1),deepChoiceLabel(3),deepChoiceLabel(4),selectedSignals().filter(item=>item.id!==primaryId).map(item=>`${item.en} ${(item.tags||[]).join(' ')}`).join(' ')].join(' ');
    let ranked=questionOptions.map((option,index)=>({option,index,score:routeQuestionScore(option,pathText,selectedQuestion?.id)})).sort((a,b)=>b.score-a.score||a.index-b.index).map(item=>item.option);
    const customQuestion=selectedQuestion?.id==='none-of-these'?(state.answers.deepOtherAnswers?.[2]||'').trim():'';
    if(selectedQuestion && selectedQuestion.id!=='none-of-these') ranked=[questionOptions.find(option=>option[0]===selectedQuestion.id),...ranked.filter(option=>option[0]!==selectedQuestion.id)].filter(Boolean);
    const questionSet=ranked.slice(0,3);
    if(customQuestion) questionSet.unshift(['custom-answer',customQuestion,customQuestion]);
    const methodFamilyIds=relevantFamilyIds(signal,`${pathText} ${deepChoiceLabel(2)}`,signal?.families||[]);
    const methods=[...new Set(methodFamilyIds.flatMap(id=>familyById(id)?.methods||[]))]
      .filter((id,index,array)=>methodById(id)&&array.indexOf(id)===index).slice(0,6);
    const foundations=(route.guide?.foundation||[]).map(item=>routeGuidePair(item));
    const foundationEn=foundations.map(item=>item.en).filter(Boolean);
    const foundationBn=foundations.map(item=>item.bn).filter(Boolean);
    const tools=(route.guide?.tools||[]).map(item=>routeGuidePair(item));
    const toolsEn=tools.map(item=>item.en).filter(Boolean);
    const toolsBn=tools.map(item=>item.bn).filter(Boolean);
    const rawGuideQuestions=route.guide?.questions||[];
    const guideQuestions=rawGuideQuestions.length && rawGuideQuestions.every(item=>item&&typeof item==='object'&&('en' in item||'bn' in item))
      ? rawGuideQuestions.map(item=>routeGuidePair(item))
      : questionOptions.map(item=>pairValue(item[1],item[2]));
    const guideKeywords=(route.guide?.keywords||[]).slice();
    return questionSet.map((option,index)=>{
      const qEn=option[1],qBn=option[2]||option[1];
      const focusPair=deepChoicePair(0,signal?.en||route.title.en,signal?.bn||route.title.bn);
      const wherePair=deepChoicePair(1,route.title.en,route.title.bn);
      const activityPair=deepChoicePair(3,'review relevant published studies','প্রাসঙ্গিক প্রকাশিত গবেষণা পর্যালোচনা');
      const outcomePair=deepChoicePair(4,'a measurable research result','একটি পরিমাপযোগ্য গবেষণার ফলাফল');
      const focusEn=focusPair.en,focusBn=focusPair.bn,whereEn=wherePair.en,whereBn=wherePair.bn,activityEn=activityPair.en,activityBn=activityPair.bn,outcomeEn=outcomePair.en,outcomeBn=outcomePair.bn;
      const scope=pairValue(
        `For ${route.title.en}, focus on ${focusEn||route.title.en} in ${whereEn||'the selected real-world setting'}. Investigate: ${qEn}. Carry out this activity: ${activityEn||'a suitable research approach'}. The intended outcome is: ${outcomeEn||'a clearly defined result'}. Narrow the work to one material or component, one service or processing condition, and one measurable response.`,
        `${route.title.bn}–এর ক্ষেত্রে ${whereBn||route.title.bn} প্রেক্ষাপটে ${focusBn||route.title.bn} নিয়ে কাজ করো। অনুসন্ধানের প্রশ্ন: ${qBn}। এই কাজটি করো: ${activityBn||'উপযুক্ত গবেষণাপদ্ধতি'}। কাঙ্ক্ষিত ফলাফল: ${outcomeBn||'একটি নির্দিষ্ট ফলাফল'}। কাজটি নির্দিষ্ট করতে একটি Material বা Component, একটি Service/Processing Condition এবং একটি পরিমাপযোগ্য Response ঠিক করো।`
      );
      const title=pairValue(qEn,qBn);
      const familyIds=relevantFamilyIds(signal,`${pathText} ${qEn} ${focusEn} ${whereEn} ${outcomeEn}`);
      const family=familyIds[0]||signal?.families?.[0]||'advanced-interdisciplinary';
      const reason=pairValue(
        index===0?'This is the closest match to your selected question and the context, activity and outcome you chose.':'This is a closely related direction from the same research context. Treat it as an alternative to compare, not as an equally strong match.',
        index===0?'আপনার নির্বাচিত প্রশ্ন, বাস্তব প্রেক্ষাপট, কাজের ধরন ও কাঙ্ক্ষিত ফলাফলের সঙ্গে এটিই সবচেয়ে সরাসরি মেলে।':'একই গবেষণা প্রেক্ষাপট-এর একটি কাছাকাছি বিকল্প দিক। এটিকে তুলনা করার বিকল্প হিসেবে দেখুন, সমান শক্তিশালী Match হিসেবে নয়।'
      );
      const sources=routeGuideSources(route);
      const landscape=routeLandscape();
      const featured={
        id:`passport-${primaryId}-${option[0]}`,title,overview:scope,status:pairValue('Exploratory starting scope generated from your complete answer path. Verify the exact material, operating condition and current literature before treating it as a project topic.','আপনার সম্পূর্ণ উত্তরপথ থেকে তৈরি Exploratory Starting পরিসর। প্রকল্প বিষয় হিসেবে নেওয়ার আগে নির্দিষ্ট ম্যাটেরিয়ালস, কাজের পরিবেশ ও সাম্প্রতিক প্রকাশিত গবেষণা যাচাই করুন।'),
        currentResearch:routeGuidePair(route.guide?.bridge||landscape),questions:guideQuestions.length?guideQuestions:questionOptions.slice(0,4).map(item=>pairValue(item[1],item[2])),
        foundations:foundationEn,foundationBn,tools:toolsEn,toolsBn,methods,keywords:guideKeywords.length?guideKeywords:[`${qEn} materials research`,`${route.title.en} materials review`],sources,
        variables:Array.isArray(route.guide?.variables)?pairValue(route.guide.variables.map(item=>guideText(item)).join('; '),route.guide.variables.map(item=>item?.bn||item?.en||String(item)).join('؛ ')):routeGuidePair(route.guide?.variables||'Define the material, processing or service condition, and measurable response.'),
        limits:pairValue('A route-level match is a starting hypothesis, not proof of novelty or feasibility. Check whether the proposed question has already been answered and whether the method is accessible.','পথ-স্তর Match কেবল শুরুর ধারণা; এটি Novelty বা বাস্তবায়নের সম্ভাবনা-এর প্রমাণ নয়। প্রশ্নটির উত্তর আগে থেকেই পাওয়া গেছে কি না এবং পদ্ধতি বাস্তবে করা সম্ভব কি না যাচাই করুন।'),
        starter:routeGuidePair(route.guide?.starter||'Read a recent review, select one material system and define one measurable question.'),note:pairValue('Keep the chosen question connected to the material and service condition; avoid broad comparisons without compatible test data.','নির্বাচিত প্রশ্নকে ম্যাটেরিয়ালস ও ব্যবহারের পরিবেশের সঙ্গে যুক্ত রাখুন; তুলনাযোগ্য পরীক্ষা উপাত্ত ছাড়া বিস্তৃত তুলনা করুন না.')
      };
      const secondary=selectedSignals().filter(item=>item.id!==primaryId);
      const secondaryEn=secondary.map(item=>item.en).filter(Boolean),secondaryBn=secondary.map(item=>item.bn||item.en).filter(Boolean);
      if(secondaryEn.length) featured.note=pairValue(`${featured.note.en} Secondary interests considered: ${secondaryEn.join('; ')}. They are included only where a scientific connection is clear.`,`${featured.note.bn} অতিরিক্ত আগ্রহ বিবেচনা করা হয়েছে: ${secondaryBn.join('; ')}। বৈজ্ঞানিক সম্পর্ক স্পষ্ট হলেই সেগুলো যুক্ত করা হয়েছে।`);
      return makePassportNicheEntry({id:featured.id,title,scope,familyIds:[family,...familyIds.slice(1)],featured,reason});
    });
  }
  function buildMappedRouteNicheEntries(signal, route) {
    const routeMap=NICHE_MAPPING_BATCH3C.routes?.[signal?.id];
    const mapped=routeMap?.candidates || NICHE_RECOMMENDATIONS.genericSignalMap?.[signal?.id] || [];
    if(!mapped.length) return buildRouteNicheEntries(route,signal);
    const focus=deepChoice(0),where=deepChoice(1),question=deepChoice(2),activity=deepChoice(3),outcome=deepChoice(4);
    const focusPair=deepChoicePair(0,signal.en,signal.bn||signal.en),wherePair=deepChoicePair(1,route.title.en,route.title.bn),questionPair=deepChoicePair(2,'a focused material-science question','একটি নির্দিষ্ট ম্যাটেরিয়ালস সায়েন্স প্রশ্ন'),activityPair=deepChoicePair(3,'a suitable research method','উপযুক্ত গবেষণাপদ্ধতি'),outcomePair=deepChoicePair(4,'a measurable result','একটি পরিমাপযোগ্য ফলাফল');
    const focusEn=focusPair.en,focusBn=focusPair.bn,whereEn=wherePair.en,whereBn=wherePair.bn,questionEn=questionPair.en,questionBn=questionPair.bn,activityEn=activityPair.en,activityBn=activityPair.bn,outcomeEn=outcomePair.en,outcomeBn=outcomePair.bn;
    const secondary=selectedSignals().filter(item=>item.id!==signal.id);
    const secondaryEn=secondary.map(item=>item.en).filter(Boolean),secondaryBn=secondary.map(item=>item.bn||item.en).filter(Boolean);
    const pathText=[signal.en,signal.desc?.en,focusEn,whereEn,questionEn,activityEn,outcomeEn,secondaryEn.join(' ')].join(' ').toLowerCase();
    const stageChoices=[
      {key:'focus',choice:focus,labelEn:'focus',labelBn:'Focus',weight:5},
      {key:'context',choice:where,labelEn:'real-world context',labelBn:'বাস্তব প্রেক্ষাপট',weight:5},
      {key:'question',choice:question,labelEn:'scientific question',labelBn:'বৈজ্ঞানিক প্রশ্ন',weight:6},
      {key:'activity',choice:activity,labelEn:'investigation approach',labelBn:'অনুসন্ধানের পদ্ধতি',weight:3},
      {key:'outcome',choice:outcome,labelEn:'desired outcome',labelBn:'কাঙ্ক্ষিত ফলাফল',weight:3}
    ];
    const ranked=mapped.map((item,index)=>{
      const exact=[],soft=[];
      let score=familyScoreForScope(item.family,pathText,signal);
      for(const stage of stageChoices){
        if(!stage.choice) continue;
        const ids=item.match?.[stage.key]||[];
        if(ids.includes(stage.choice.id)){
          score+=stage.weight;
          exact.push(stage);
          continue;
        }
        const text=String(stage.choice.en||'').toLowerCase();
        const terms=(item.matchTerms||[]).filter(term=>term.length>3&&text.includes(term));
        if(terms.length){
          score+=Math.min(2,terms.length*.5);
          soft.push(stage);
        }
      }
      const relationshipBonus=item.relationship==='primary'?1.2:item.relationship==='adjacent'?.5:0;
      score+=relationshipBonus;
      return {item,index,score,exact,soft};
    }).sort((a,b)=>b.score-a.score||(a.item.rankOrder||a.index)-(b.item.rankOrder||b.index)).slice(0,3);
    return ranked.map(({item,index,exact,soft})=>{
      const family=familyById(item.family); if(!family) return null;
      const title=item.title;
      const secondaryLine=secondaryEn.length?` Your other selected interests (${secondaryEn.join(', ')}) are considered only where they share a material, mechanism or service condition.`:'';
      const secondaryLineBn=secondaryBn.length?` তোমার অন্য নির্বাচিত আগ্রহ (${secondaryBn.join(', ')}) কেবল Material, Mechanism বা Service Condition-এর বৈজ্ঞানিক সম্পর্ক থাকলেই যুক্ত হবে।`:'';
      const scope=pairValue(
        `For your interest in ${signal.en}, explore ${title.en}. Your selected focus is ${focusEn}; place it in the real-world setting ${whereEn} and investigate: ${questionEn}. Carry out this activity: ${activityEn}. The intended outcome is: ${outcomeEn}. Narrow the first study to one material system, one defined condition and one measurable response.${secondaryLine}`,
        `${signal.bn||signal.en} বিষয়ে তোমার আগ্রহের জন্য ${title.bn} একটি নির্দিষ্ট Research Scope হতে পারে। তোমার নির্বাচিত কৌতূহলের দিক ${focusBn}; বাস্তব প্রেক্ষাপট ${whereBn} এবং অনুসন্ধানের প্রশ্ন: ${questionBn}। এই কাজটি করো: ${activityBn}। কাঙ্ক্ষিত ফলাফল: ${outcomeBn}। প্রথম কাজটি একটি Material System, একটি নির্দিষ্ট Condition ও একটি পরিমাপযোগ্য Response-এর মধ্যে সীমিত রাখো।${secondaryLineBn}`
      );
      const relationEn=item.relationship==='primary'?'This is a primary direction for the selected interest.':item.relationship==='adjacent'?'This is a closely related direction, but it focuses on a neighbouring material system or mechanism.':'This is an interdisciplinary extension; retain it only if the material or mechanism connection is explicit.';
      const relationBn=item.relationship==='primary'?'এটি নির্বাচিত আগ্রহের একটি প্রাথমিক গবেষণার দিক।':item.relationship==='adjacent'?'এটি ঘনিষ্ঠভাবে সম্পর্কিত দিক, তবে পাশের নির্বাচিত ম্যাটেরিয়ালস বা কার্যপ্রক্রিয়ায় ফোকাস করে।':'এটি Interdisciplinary সম্প্রসারণ; ম্যাটেরিয়ালস বা কার্যপ্রক্রিয়ার সম্পর্ক স্পষ্ট হলেই এটি রাখবে।';
      const matchedEn=exact.map(stage=>`${stage.labelEn} (“${stage.choice.en}”)`);
      const matchedBn=exact.map(stage=>`${stage.labelBn} (“${stage.choice.bn||stage.choice.en}”)`);
      const matchLineEn=matchedEn.length?`Exact answer-rule matches: ${matchedEn.join('; ')}.`:'No predefined answer rule matched this scope exactly. Your selected/custom answers are retained in the scope text rather than being forced into an unrelated category.';
      const matchLineBn=matchedBn.length?`নির্বাচিত উত্তরের সঙ্গে সরাসরি মিলে যাওয়া Rule: ${matchedBn.join('; ')}।`:'এই পরিসরের সঙ্গে কোনো Predefined Answer নিয়ম সরাসরি মেলেনি। আপনার নির্বাচিত/নিজস্ব উত্তর পরিসর লেখায় রাখা হয়েছে; জোর করে অন্য শ্রেণিতে ফেলা হয়নি।';
      const reason=pairValue(`${relationEn} ${matchLineEn} ${item.include?.en||''}`,`${relationBn} ${matchLineBn} ${item.include?.bn||''}`);
      const detailedGuide=NICHE_GUIDES_BATCH3D.profiles?.[item.id]||null;
      const guideQuestions=(detailedGuide?.questions||route.guide?.questions||[]).map(value=>routeGuidePair(value));
      const foundationEn=detailedGuide?.foundations||route.guide?.foundation||getNicheFoundations(family)||[];
      const foundationBn=detailedGuide?.foundationsBn||foundationEn.map(value=>routeGuidePair(value).bn);
      const toolEn=detailedGuide?.tools||route.guide?.tools||getToolsForFamily(family)||[];
      const toolBn=detailedGuide?.toolsBn||toolEn.map(value=>routeGuidePair(value).bn);
      const methods=[...new Set((detailedGuide?.methods?.length?detailedGuide.methods:(item.methods?.length?item.methods:[...(family.methods||[]),...(signal?.families||[]).flatMap(id=>familyById(id)?.methods||[])]))
        .filter(id=>methodById(id)))].slice(0,6);
      const variablesRaw=detailedGuide?.variables||route.guide?.variables;
      const variables=Array.isArray(variablesRaw)?pairValue(variablesRaw.map(value=>guideText(value)).join('; '),variablesRaw.map(value=>value?.bn||value?.en||String(value)).join('؛ ')):routeGuidePair(variablesRaw||'Define one material, one condition and one measurable response.');
      const boundaryEn=[item.include?.en,item.exclude?.en].filter(Boolean).join(' '),boundaryBn=[item.include?.bn,item.exclude?.bn].filter(Boolean).join(' ');
      const detailedLimits=detailedGuide?.limits;
      const limitEn=[detailedLimits?.en,boundaryEn,'Novelty and feasibility still require current-paper review, standards checks, method validation and confirmation of material/facility access.'].filter(Boolean).join(' ');
      const limitBn=[detailedLimits?.bn,boundaryBn,'Novelty ও বাস্তবায়নের সম্ভাবনা-এর জন্য সাম্প্রতিক গবেষণাপত্র পর্যালোচনা, মানদণ্ড যাচাই, পদ্ধতি যথার্থতা যাচাই এবং ম্যাটেরিয়ালস/গবেষণার সুবিধা যাচাই করতে হবে।'].filter(Boolean).join(' ');
      const featured={
        id:item.id||`passport-${signal.id}-${index+1}`,title,overview:scope,customPassportNiche:true,relationship:item.relationship||'primary',
        definition:detailedGuide?.definition||null,
        status:pairValue(`${relationEn} This is a curated starting scope, not a verified research gap or proof of feasibility.` ,`${relationBn} এটি Curated Starting Scope; যাচাইকৃত Research Gap বা Feasibility-এর প্রমাণ নয়।`),
        currentResearch:detailedGuide?.currentResearch||routeGuidePair(route.guide?.bridge||routeLandscape()||family.desc),
        researchDirections:detailedGuide?.researchDirections||[],possibleExtensions:detailedGuide?.possibleExtensions||[],gapCandidates:detailedGuide?.gapCandidates||[],
        questions:guideQuestions.length?guideQuestions:(family.questions||[]).map(value=>routeGuidePair(value)),
        materials:detailedGuide?.materials||[],feasibility:detailedGuide?.feasibility||null,safety:detailedGuide?.safety||null,
        evidencePolicy:detailedGuide?.evidencePolicy||null,literatureReviewDate:detailedGuide?.literatureReviewDate||null,
        foundations:foundationEn.map(value=>typeof value==='string'?value:routeGuidePair(value).en),foundationBn:foundationBn,
        tools:toolEn.map(value=>typeof value==='string'?value:routeGuidePair(value).en),toolsBn:toolBn,methods,
        keywords:detailedGuide?.keywords?.length?detailedGuide.keywords:[title.en,`${title.en} materials science review`,`${title.en} mechanism and properties`,`${title.en} experimental characterization`,`${title.en} computational modelling`,...(route.guide?.keywords||[])].slice(0,8),
        sources:detailedGuide?.sources?.length?detailedGuide.sources:routeGuideSources(route),variables,
        limits:pairValue(limitEn,limitBn),starter:detailedGuide?.starter||routeGuidePair(route.guide?.starter||'Read one review and two recent primary papers, then build a small literature matrix for one material and one measurable property.'),
        relatedContexts:detailedGuide?.relatedContexts?.length?detailedGuide.relatedContexts:BASE.contexts.filter(context=>(family.contexts||[]).includes(context.id)).slice(0,4)
      };
      return makePassportNicheEntry({id:featured.id,title,scope,familyIds:[item.family],featured,reason});
    }).filter(Boolean);
  }

  function buildGenericNicheEntries(signal) {
    const routeMap=NICHE_MAPPING_BATCH3C.routes?.[signal?.id];
    const mapped=routeMap?.candidates || NICHE_RECOMMENDATIONS.genericSignalMap?.[signal?.id]||[];
    const focus=getFocus(),detail=getDetail(),orientation=getOrientation();
    const focusText=L(focus)||signal.en;
    const detailText=L(detail)||'a clearly defined material property or mechanism';
    const activityText=L(orientation)||'a suitable experimental, computational or literature-based method';
    const selectedText=`${focusText} ${detailText} ${activityText}`.toLowerCase();
    const ranked=mapped.map((item,index)=>{
      const family=familyById(item.family); if(!family)return null;
      const terms=item.matchTerms||[];
      const focusOverlap=terms.filter(term=>String(focusText).toLowerCase().includes(term)).length;
      const detailOverlap=terms.filter(term=>String(detailText).toLowerCase().includes(term)).length;
      const orientationOverlap=terms.filter(term=>String(activityText).toLowerCase().includes(term)).length;
      const focusFamily=Boolean(focus?.families?.includes(item.family));
      const detailFamily=Boolean(detail?.families?.includes(item.family));
      const orientationFamily=Boolean(orientation?.families?.includes(item.family));
      const orientationMatch=Boolean(item.orientationIds?.includes(orientation?.id));
      const score=familyScoreForScope(item.family,`${signal.en} ${selectedText}`,signal)
        +focusOverlap*1.5+detailOverlap*1.8+orientationOverlap
        +(focusFamily?3:0)+(detailFamily?4:0)+(orientationFamily?4:0)+(orientationMatch?5:0)
        +(item.relationship==='primary'?1.2:item.relationship==='adjacent'?.5:0);
      return {item,index,score,focusFamily,detailFamily,orientationFamily,orientationMatch};
    }).filter(Boolean).sort((a,b)=>b.score-a.score||(a.item.rankOrder||a.index)-(b.item.rankOrder||b.index)).slice(0,3);
    return ranked.map(({item,index,focusFamily,detailFamily,orientationFamily,orientationMatch})=>{
      const family=familyById(item.family); if(!family)return null;
      const title=item.title;
      const scope=pairValue(
        `In the context of “${signal.en}”, explore ${title.en}. Use “${focusText}” as the main angle and “${detailText}” to narrow the scientific question. Select one material system, one condition and one measurable response; then use ${activityText} to investigate it.`,
        `“${signal.en}” বিষয়ে তোমার আগ্রহের প্রেক্ষিতে ${title.bn} নিয়ে কাজ করা যেতে পারে। “${focusText}” হবে মূল দিক এবং “${detailText}” দিয়ে বৈজ্ঞানিক প্রশ্নটি আরও নির্দিষ্ট করো। একটি Material System, একটি Condition ও একটি পরিমাপযোগ্য Response বেছে নিয়ে ${activityText} পদ্ধতিতে অনুসন্ধান করো।`
      );
      const relationEn=item.relationship==='primary'?'Primary direction for this interest.':item.relationship==='adjacent'?'Closely related direction in a neighbouring material family.':'Interdisciplinary extension; retain only when the material or mechanism link is explicit.';
      const relationBn=item.relationship==='primary'?'এই আগ্রহের প্রাথমিক গবেষণার দিক।':item.relationship==='adjacent'?'পাশের ম্যাটেরিয়ালসের শ্রেণির সঙ্গে ঘনিষ্ঠভাবে সম্পর্কিত দিক।':'Interdisciplinary সম্প্রসারণ; ম্যাটেরিয়ালস বা কার্যপ্রক্রিয়ার সম্পর্ক স্পষ্ট হলেই এটি রাখবে।';
      const matchedEn=[focusFamily?'your selected focus':null,detailFamily?'your selected context/detail':null,orientationFamily||orientationMatch?'your selected investigation approach':null].filter(Boolean);
      const matchedBn=[focusFamily?'নির্বাচিত মূল বিষয়':null,detailFamily?'নির্বাচিত প্রেক্ষাপট/Detail':null,orientationFamily||orientationMatch?'নির্বাচিত অনুসন্ধান পন্থা':null].filter(Boolean);
      const reason=pairValue(
        `${relationEn} ${matchedEn.length?`Your answers align through ${matchedEn.join(', ')}.`:'No exact family rule matched the selected detail; this remains a route-level starting scope, not a forced classification.'} ${item.include?.en||''}`,
        `${relationBn} ${matchedBn.length?`তোমার উত্তর ${matchedBn.join(', ')}–এর মাধ্যমে এই Direction-এর সঙ্গে মেলে।`:'নির্বাচিত Detail-এর সঙ্গে কোনো Exact Family নিয়ম মেলেনি; এটি Route-স্তর Starting Scope, জোর করে নির্ধারিত Classification নয়।'} ${item.include?.bn||''}`
      );
      const methods=[...new Set((item.methods?.length?item.methods:family.methods||[]).filter(id=>methodById(id)))].slice(0,6);
      const boundaryEn=[item.include?.en,item.exclude?.en].filter(Boolean).join(' ');
      const boundaryBn=[item.include?.bn,item.exclude?.bn].filter(Boolean).join(' ');
      const featured={
        id:item.id||`passport-${signal.id}-${index+1}`,title,overview:scope,customPassportNiche:true,relationship:item.relationship||'primary',
        status:pairValue(`${relationEn} Curated exploratory scope; not a confirmed research gap or proof of feasibility.`,`${relationBn} Curated Exploratory Scope; নিশ্চিত Research Gap বা Feasibility-এর প্রমাণ নয়।`),
        questions:(family.questions||[]).map(value=>routeGuidePair(value)),
        foundations:getNicheFoundations(family),tools:getToolsForFamily(family),methods,
        keywords:[title.en,`${title.en} materials science review`,`${title.en} mechanism and properties`,`${title.en} experimental characterization`,`${title.en} computational modelling`],
        sources:[],
        variables:pairValue('Choose one material/composition, one processing or service condition, and one measurable property or response.','একটি ম্যাটেরিয়ালস/সংযুতি, একটি প্রক্রিয়াকরণ বা ব্যবহারের পরিবেশ এবং একটি পরিমাপযোগ্য ধর্ম বা প্রতিক্রিয়া নির্ধারণ করুন।'),
        limits:pairValue(`${boundaryEn} Verify current papers, standards, method limits and actual access before claiming novelty or proposing a laboratory study.`,`${boundaryBn} Novelty দাবি বা Laboratory Study প্রস্তাবের আগে সাম্প্রতিক Paper, Standard, Method-এর সীমা ও বাস্তব Access যাচাই করো।`),
        starter:pairValue(`Read one review and two recent primary papers on ${title.en}. Record the material, method, conditions, measured property and limitations in a small literature matrix.`,` ${title.bn} বিষয়ে একটি Review ও দুটি সাম্প্রতিক Primary Paper পড়ো। Material, Method, Condition, পরিমাপ করা Property ও Limitation নিয়ে ছোট Literature Matrix তৈরি করো।`),
        relatedContexts:BASE.contexts.filter(context=>(family.contexts||[]).includes(context.id)).slice(0,4)
      };
      return makePassportNicheEntry({id:featured.id,title,scope,familyIds:[item.family],featured,reason});
    }).filter(Boolean);
  }

  function buildSelectedNicheLenses(selected) {
    if(selected.featured?.customPassportNiche) return [selected];
    const family=selected.family;
    const title=selected.niche;
    const baseScope=pairValue(selected.featured?.overview||family.desc);
    const base={...selected,scope:baseScope,reason:pairValue('You explicitly selected this scope in the Scope Explorer.','পরিসর Explorer-এ আপনি নিজে এই পরিসর নির্বাচন করেছ।'),relatedFamilies:[family]};
    const mechanismTitle=pairValue(`Mechanism and microstructure behind ${title.en}`,`${title.bn}–এর পেছনের Mechanism ও Microstructure`);
    const mechanismScope=pairValue(`Starting from ${title.en}, investigate how composition, phases, microstructure, defects or interfaces control the behaviour that matters in this field. Select one mechanism and one measurable material response; do not assume every mechanism applies to every material.`,` ${title.bn} থেকে শুরু করে Composition, Phase, Microstructure, Defect বা Interface কীভাবে এই Field-এর গুরুত্বপূর্ণ আচরণ নিয়ন্ত্রণ করে তা অনুসন্ধান করো। একটি Mechanism ও একটি পরিমাপযোগ্য Material Response বেছে নাও; সব Mechanism সব Material-এ প্রযোজ্য ধরে নিও না।`);
    const performanceTitle=pairValue(`Performance and durability of ${title.en} in service`,`${title.bn}–এর বাস্তব ব্যবহারে Performance ও Durability`);
    const performanceScope=pairValue(`Choose one real application for ${title.en}. Define the service environment, the property that matters and a suitable measurement or published dataset. Compare results only when material condition, geometry, exposure and test method are compatible.`,` ${title.bn}–এর একটি বাস্তব Application বেছে নাও। Service Environment, গুরুত্বপূর্ণ Property এবং উপযুক্ত Measurement বা Published Dataset নির্দিষ্ট করো। Material Condition, Geometry, Exposure ও Test Method সামঞ্জস্যপূর্ণ হলেই Result তুলনা করো।`);
    const commonFeatured={methods:family.methods||[],questions:(family.questions||[]).map(item=>routeGuidePair(item)),foundations:getNicheFoundations(family),tools:getToolsForFamily(family),keywords:[title.en,`${title.en} materials science review`,`${title.en} mechanism`,`${title.en} durability`],limits:pairValue('These are exploration lenses, not separate claims of novelty. Narrow each one against current literature and available methods.','এগুলো অনুসন্ধানের আলাদা দৃষ্টিকোণ; Novelty-এর দাবি নয়। সাম্প্রতিক প্রকাশিত গবেষণা ও প্রাপ্য পদ্ধতি বিবেচনা করে প্রতিটিকে নির্দিষ্ট করুন।'),starter:pairValue('Read one review paper and two recent primary studies; record their materials, methods, conditions, measured properties and limitations.','একটি পর্যালোচনা প্রবন্ধ ও দুটি সাম্প্রতিক মূল গবেষণা পড়ুন; ম্যাটেরিয়ালস, পদ্ধতি, শর্ত, মাপা ধর্ম ও সীমাবদ্ধতা নথিবদ্ধ করুন।')};
    return [base,
      makePassportNicheEntry({id:`${selected.id}-mechanism-lens`,title:mechanismTitle,scope:mechanismScope,familyIds:[family.id],featured:{...commonFeatured,id:`${selected.id}-mechanism-lens`,title:mechanismTitle,overview:mechanismScope,customPassportNiche:true},reason:pairValue('A closely related way to study the selected niche through its underlying mechanism.','নির্বাচিত বিশেষায়িত বিষয়-টিকে তার অন্তর্নিহিত কার্যপ্রক্রিয়ার মাধ্যমে অনুসন্ধানের একটি ঘনিষ্ঠভাবে সম্পর্কিত পথ।')}),
      makePassportNicheEntry({id:`${selected.id}-performance-lens`,title:performanceTitle,scope:performanceScope,familyIds:[family.id],featured:{...commonFeatured,id:`${selected.id}-performance-lens`,title:performanceTitle,overview:performanceScope,customPassportNiche:true},reason:pairValue('A related direction focused on real-world performance and service durability.','বাস্তব ব্যবহারে কার্যক্ষমতা ও ব্যবহার স্থায়িত্ব-কেন্দ্রিক একটি সম্পর্কিত গবেষণার দিক।')})
    ];
  }
  function buildPassportNicheEntries() {
    const primary=getPrimarySignal();
    const primaryId=state.answers.primarySignal;
    const route=batch1Route();
    let generated=[];
    if(route&&primary){
      generated=route.pilotBatch3B?buildPilotNicheEntries(route,primary):
        (primaryId==='spacecraft-heat'?buildSpacecraftHeatEntries(route,primary):
        (['answer-conditioned-route','generic-adaptive'].includes(NICHE_MAPPING_BATCH3C.routes?.[primaryId]?.mode)||NICHE_RECOMMENDATIONS.genericSignalMap?.[primaryId]?buildMappedRouteNicheEntries(primary,route):buildRouteNicheEntries(route,primary)));
    } else if(primary?.id==='explore-broad'||primary?.id.startsWith('group:')) {
      // Broad choices are suggestions from the chosen focus, not canonical matches.
      const families=getFocus()?.families||[];
      const detail=new Set([...(getDetail()?.families||[]),...(getOrientation()?.families||[])]);
      const options=families.map(familyById).filter(Boolean).sort((a,b)=>Number(detail.has(b.id))-Number(detail.has(a.id)));
      for(const family of options.slice(0,3)){
        const entry=familyNicheEntries(family)[0];
        if(entry)generated.push({...entry,scope:family.desc,relatedFamilies:[family],reason:pairValue(
          'Example from a family linked to your broad focus. Select a specific interest for a closer match.',
          'আপনার বিস্তৃত আগ্রহের সঙ্গে যুক্ত একটি শাখা থেকে উদাহরণ। আরও নির্দিষ্ট ফলের জন্য একটি আগ্রহ বেছে নিন।')});
      }
    } else if(primary && primary.id!=='custom:other') {
      generated=buildGenericNicheEntries(primary);
    } else if(primary?.id==='custom:other' || state.answers.otherInterest.trim()) {
      const own=state.answers.otherInterest.trim()||primary?.en||'';
      if(own){
        const lenses=[
          {id:'mechanism',title:pairValue(`Understand the mechanism behind: ${own}`,`${own}–এর পেছনের Mechanism বোঝা`),scope:pairValue(`Start from your own observation: “${own}”. Identify the material or component involved, then investigate the physical, chemical or biological mechanism that produces the behaviour. A first study should define one mechanism and one measurable response.`,`তোমার নিজের পর্যবেক্ষণ “${own}” থেকে শুরু করো। কোন Material বা Component জড়িত তা শনাক্ত করে এর আচরণের পেছনের Physical, Chemical বা Biological Mechanism অনুসন্ধান করো। প্রথম Study-তে একটি Mechanism ও একটি পরিমাপযোগ্য Response নির্দিষ্ট করো।`)},
          {id:'performance',title:pairValue(`Evaluate real-world performance of: ${own}`,`${own}–এর বাস্তব Performance মূল্যায়ন`),scope:pairValue(`Use “${own}” as the real-world context. Define the service environment, the property that matters (for example strength, heat response, electrical behaviour, durability or chemical stability) and how it can be measured. Compare published results only when their conditions are compatible.`,`“${own}”–কে বাস্তব প্রেক্ষাপট হিসেবে ধরো। Service Environment, গুরুত্বপূর্ণ Property (যেমন Strength, Heat Response, Electrical Behaviour, Durability বা Chemical Stability) এবং তা কীভাবে মাপবে,এসব নির্দিষ্ট করো। সামঞ্জস্যপূর্ণ Condition ছাড়া প্রকাশিত Result তুলনা করো না।`)},
          {id:'design-process',title:pairValue(`Explore material design or processing routes for: ${own}`,`${own}–এর জন্য Material Design বা Processing-এর পথ খোঁজা`),scope:pairValue(`Investigate whether composition, processing, microstructure, surface treatment or component design could improve the behaviour described in “${own}”. Choose one controllable variable and one target property; check the required equipment and safety before proposing an experiment.`,`“${own}”–এ বর্ণিত আচরণ Composition, Processing, Microstructure, Surface Treatment বা Component Design দিয়ে উন্নত করা যায় কি না অনুসন্ধান করো। একটি নিয়ন্ত্রণযোগ্য Variable ও একটি Target Property বেছে নাও; Experiment প্রস্তাবের আগে Equipment ও Safety যাচাই করো।`)}
        ];
        generated.push(...lenses.map((lens,index)=>makePassportNicheEntry({id:`passport-custom-interest-${lens.id}`,title:lens.title,scope:lens.scope,familyIds:['advanced-interdisciplinary'],featured:{methods:['literature','data','theoretical'],questions:[lens.scope],foundations:['Materials science fundamentals relevant to the described system','How to define a measurable research question'],tools:['Google Scholar and review papers','A literature matrix and transparent source notes'],keywords:[own,`${own} materials science research`,`${own} material mechanism`,`${own} performance study`],starter:pairValue('Search the exact phrase, identify the material system and collect three reliable sources before narrowing the topic.','হুবহু বাক্যাংশ দিয়ে অনুসন্ধান করুন, নির্বাচিত ম্যাটেরিয়ালস শনাক্ত করুন এবং বিষয় সংকুচিত করার আগে তিনটি নির্ভরযোগ্য উৎস সংগ্রহ করুন।')},reason:pairValue(index===0?'This keeps your own idea intact and explores it through the underlying mechanism.':index===1?'This keeps your own idea intact and narrows it to measurable real-world performance.':'This keeps your own idea intact and explores a possible material-design or processing route.','আপনার নিজের ধারণা অক্ষুণ্ণ রেখে এই দিক-টি আলাদা একটি বৈজ্ঞানিক দৃষ্টিকোণ থেকে অনুসন্ধান করে।')})));
      }
    }
    const chosen=state.answers.selectedNicheId;
    if(chosen){
      const anchor=allNiches().find(item=>item.id===state.answers.scopeAnchorId);
      const extra=anchor?buildSelectedNicheLenses(anchor):[];
      const selected=generated.find(item=>item.id===chosen)||extra.find(item=>item.id===chosen);
      if(selected){
        if(!generated.length)generated.push(...extra);
        generated.unshift(selected);
      }else{
        state.answers.selectedNicheId=null;state.answers.scopeAnchorId=null;
      }
    }
    const unique=[]; const seen=new Set();
    for(const entry of generated){if(entry&&!seen.has(entry.id)){seen.add(entry.id);unique.push(entry);}}
    return unique.slice(0,4);
  }
  function renderNicheStartingSummary(entries) {
    if(!entries.length) return `<section class="rax-passport-niche-summary"><span class="section-kicker">YOUR ANSWERS / POSSIBLE RESEARCH INTERESTS</span><h4>${esc(LANG('Your possible research interests','আপনার সম্ভাব্য গবেষণার আগ্রহ'))}</h4><p>${esc(LANG('There is not enough specific information to recommend a focused scope yet. Keep exploring rather than accepting an unrelated suggestion.','এখনো নির্দিষ্ট গবেষণার পরিসর প্রস্তাব করার মতো তথ্য পাওয়া যায়নি। অপ্রাসঙ্গিক Suggestion গ্রহণ না করে অনুসন্ধান চালিয়ে যাও।'))}</p></section>`;
    return `<section class="rax-passport-niche-summary"><div class="rax-passport-niche-summary-head"><span class="section-kicker">YOUR ANSWERS / POSSIBLE RESEARCH INTERESTS</span><h4>${esc(LANG('Based on all your answers, these research scopes may fit your curiosity','আপনার দেওয়া সব উত্তরের ভিত্তিতে যেসব গবেষণার পরিসর আপনার কৌতূহলের সঙ্গে মেলে'))}</h4><p>${esc(LANG('The match considers your main interest, specific fascination, real-world context, question, preferred activity, desired outcome and other selected interests. Unrelated interests are not forced into the result.','এখানে আপনার প্রধান আগ্রহ, নির্দিষ্ট কৌতূহল, বাস্তব প্রেক্ষাপট, প্রশ্ন, পছন্দের কাজ, কাঙ্ক্ষিত ফলাফল ও অন্যান্য নির্বাচিত আগ্রহ বিবেচনা করা হয়েছে। অপ্রাসঙ্গিক আগ্রহ জোর করে Recommendation-এ ঢোকানো হয়নি।'))}</p></div><ol class="rax-passport-niche-summary-list">${entries.map((entry,index)=>`<li><div class="rax-passport-niche-number">0${index+1}</div><div class="rax-passport-niche-copy"><h5>${esc(L(entry.niche))}</h5><p>${esc(L(entry.featured?.overview||entry.scope))}</p><small>${esc(L(entry.reason))}</small><button type="button" class="rax-passport-explore-link" data-rax-open-niche="${esc(entry.id)}">${esc(LANG('Explore this research scope ↗','এই গবেষণার পরিসর বিস্তারিত দেখুন ↗'))}</button></div></li>`).join('')}</ol><p class="rax-passport-match-note">${esc(LANG('These are starting directions, not final thesis titles or claims of novelty. Confirm the material system, operating conditions, current literature and feasibility before choosing a project.','এগুলো শুরুর গবেষণার দিক; চূড়ান্ত গবেষণা অভিসন্দর্ভ শিরোনাম বা Novelty-এর দাবি নয়। প্রকল্প বেছে নেওয়ার আগে নির্বাচিত ম্যাটেরিয়ালস, কাজের পরিবেশ, সাম্প্রতিক প্রকাশিত গবেষণা ও বাস্তবায়নের সম্ভাবনা যাচাই করুন।'))}</p></section>`;
  }
  function queryUrl(query) {
    return `https://scholar.google.com/scholar?q=${encodeURIComponent(query)}`;
  }
  function renderPassport() {
    const draft=state.answers;
    try{
      state.answers=state.passport||defaults();
      renderCompletedPassport();
      passportTools($('raxPassportContent'));
    }finally{state.answers=draft;}
  }
  function renderCompletedPassport() {
    const holder=$('raxPassportContent');
    if(!state.passportBuilt && !state.answers.selectedNicheId){
      state.passportNicheEntries=[];
      window.MI360_RA_EXPORT_PASSPORT=()=>null;
      holder.innerHTML=`<div class="rax-passport-empty"><span>✧</span><h3>${esc(LANG('Your Research Passport will appear here.','এখানে আপনার গবেষণার পরিচিতি দেখা যাবে।'))}</h3><p>${esc(LANG('Complete the guided discovery or add a niche from the Scope Explorer.','ধাপে ধাপে প্রশ্নগুলোর উত্তর দিলে নিজের গবেষণার মানচিত্র পাবেন। চাইলে কোনো বিশেষায়িত বিষয়ের নির্দেশিকা থেকেও পছন্দের বিষয়টি এখানে যোগ করতে পারেন।'))}</p><button type="button" class="button button-primary button-small" data-rax-go="discover">${esc(LANG('Start discovery','অনুসন্ধান শুরু করুন'))}</button></div>`;
      return;
    }
    const nicheEntries=buildPassportNicheEntries();
    state.passportNicheEntries=nicheEntries;
    const primaryId=state.answers.primarySignal;
    const signalNames=selectedSignals().filter(signal=>signal.id!==primaryId).map(L);
    if(primaryId!=='custom:other'&&state.answers.otherInterest.trim())signalNames.push(state.answers.otherInterest.trim());
    const focus=getFocus();const detail=getDetail();
    const route=batch1Route();
    const deepAnswers=route?[0,1,2,3,4].map(index=>deepChoice(index)).filter(Boolean):[];
    const batchGuideHtml=route?(()=>{
      const g=route.guide; const refs=routeReferences(); const landscape=routeLandscape();
      const chosen=deepAnswers.map((item,index)=>`<li><b>${esc(LANG(['Your area of curiosity','Real-world context','Question you want to investigate','Preferred activity','Useful outcome'][index],['আপনার কৌতূহলের দিক','বাস্তব প্রেক্ষাপট','যে প্রশ্নটি অনুসন্ধান করতে চান','পছন্দের কাজের ধরন','কাঙ্ক্ষিত ফলাফল'][index]))}:</b> ${esc(deepChoiceLabel(index)||L(item))}</li>`).join('');
      const refLinks=refs.map(([label,url])=>`<li><a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)} ↗</a></li>`).join('');
      const list=(items)=>items.map(x=>`<li>${esc(guideText(x))}</li>`).join('');
      const keywordLinks=(g.keywords||[]).map(word=>`<a href="${queryUrl(word,5)}" target="_blank" rel="noopener noreferrer">${esc(word)} ↗</a>`).join('');
      return `<div class="rax-batch1-guide"><div class="rax-guide-title"><span class="section-kicker">TOPIC-SPECIFIC RESEARCH STARTER GUIDE</span><h4>${esc(L(route.title))}</h4><p>${esc(guideText(g.bridge))}</p></div>
        <section><h5>${esc(LANG('Your five-step research direction','আপনার পাঁচ ধাপের গবেষণার দিক'))}</h5><ol>${chosen}</ol></section>${landscape?`<section class="rax-batch1-landscape"><h5>${esc(LANG('Major directions in this research area','এই গবেষণার ক্ষেত্রের প্রধান গবেষণার দিকগুলো'))}</h5><p>${esc(guideText(landscape))}</p></section>`:''}
        <div class="rax-batch1-guide-grid">
          <section><h5>${esc(LANG('Foundations to learn first','আগে যে মৌলিক বিষয়গুলো শিখবে'))}</h5><ul>${list(g.foundation||[])}</ul></section>
          <section><h5>${esc(LANG('Possible research questions','সম্ভাব্য গবেষণার প্রশ্ন'))}</h5><ul>${list(g.questions||[])}</ul></section>
          <section><h5>${esc(LANG('Methods and tools to consider','বিবেচ্য পদ্ধতি ও সরঞ্জাম'))}</h5><ul>${list(g.methods||[])}</ul><ul>${list(g.tools||[])}</ul></section>
          <section><h5>${esc(LANG('Variables worth defining','যে চলক-গুলো নির্দিষ্ট করা দরকার'))}</h5><ul>${list(Array.isArray(g.variables)?g.variables:[g.variables].filter(Boolean))}</ul></section>
        </div>
        <section><h5>${esc(LANG('A realistic beginner starting project','শিক্ষানবিশের জন্য বাস্তবসম্মত শুরুর প্রকল্প'))}</h5><p>${esc(guideText(g.starter))}</p></section>
        <section><h5>${esc(LANG('Literature-search keywords','গবেষণাপত্র খোঁজার মূল শব্দ'))}</h5><div class="rax-batch1-keywords">${keywordLinks}</div><p class="rax-batch1-caveat">${esc(LANG('Try the exact phrase first, then broaden the search with synonyms and OR. Add a material, property, test method or application to narrow the results.','প্রথমে হুবহু বাক্যাংশ দিয়ে অনুসন্ধান করুন; এরপর সমার্থক শব্দ ও OR দিয়ে অনুসন্ধান বিস্তৃত করুন। ম্যাটেরিয়ালস, ধর্ম, পরীক্ষা পদ্ধতি বা প্রয়োগ যোগ করে ফলাফল নির্দিষ্ট করুন।'))}</p></section>
        <section><h5>${esc(LANG('Reliable starting references','নির্ভরযোগ্য সূচনা-সূত্র'))}</h5><ul class="rax-batch1-references">${refLinks}</ul><p class="rax-batch1-caveat">${esc(LANG('These references orient the topic; they are not a complete literature review or proof of novelty. Verify primary studies, dates, methods and exact test conditions before stating a research gap.','এই তথ্যসূত্র-গুলো বিষয়টি বুঝতে সাহায্য করে; পূর্ণাঙ্গ প্রকাশিত গবেষণার পর্যালোচনা বা Novelty-এর প্রমাণ নয়। গবেষণায় অনিষ্পন্ন প্রশ্ন বলার আগে মূল গবেষণা, তারিখ, পদ্ধতি ও পরীক্ষার শর্ত যাচাই করুন।'))}</p></section>
      </div>`;
    })():'';
    const roadmap=J.launchpad.slice(0,3).map((item,index)=>`<article><span>0${index+1}.</span> <b>${esc(L(item))}</b><p>${esc(L({en:['Learn the fundamentals and vocabulary of your selected niche.','Map recent review papers and primary studies.','Narrow a research question and confirm a feasible method.'][index],bn:['নির্বাচিত বিশেষায়িত বিষয়ের মৌলিক ধারণা ও পরিভাষা শিখুন।','সাম্প্রতিক পর্যালোচনা প্রবন্ধ ও মূল গবেষণা খুঁজে সাজাও।','গবেষণার প্রশ্ন নির্দিষ্ট করুন এবং বাস্তবসম্মত পদ্ধতি যাচাই করুন।'][index]}))}</p></article>`).join('');
    holder.innerHTML=`<div class="rax-passport-head"><div><span class="section-kicker">MI 360 / PERSONAL RESEARCH MAP</span><h3>${esc(LANG('YOUR RESEARCH PASSPORT','এখানে আপনার গবেষণার পরিচিতি দেখা যাবে।'))}</h3><p>${esc(LANG('An exploratory guide for learning, discussion and a first research plan.','শেখা, আলোচনা ও প্রথম গবেষণার পরিকল্পনা তৈরির Exploratory নির্দেশিকা।'))}</p></div><div class="rax-passport-seal">MI<br><b>360</b></div></div>
      ${renderNicheStartingSummary(nicheEntries)}
      <div class="rax-disclaimer"><b>${esc(LANG('Important: this is a discovery aid, not an aptitude test.','গুরুত্বপূর্ণ: এটি আগ্রহ আবিষ্কারের সহায়ক, Aptitude পরীক্ষা নয়।'))}</b><p>${esc(LANG('The suggested scopes are matched to your full answer path. They are exploratory starting points,not a validated personality profile, guaranteed supervisor match, confirmed research gap or promise of project feasibility.','প্রস্তাবিত পরিসর-গুলো আপনার সম্পূর্ণ উত্তরপথের সঙ্গে মিলিয়ে তৈরি করা হয়েছে। এগুলো অনুসন্ধানের সূচনা,Validated Personality Profile, নিশ্চিত তত্ত্বাবধায়ক Match, Confirmed গবেষণায় অনিষ্পন্ন প্রশ্ন বা প্রকল্প বাস্তবায়নের সম্ভাবনা-এর নিশ্চয়তা নয়।'))}</p></div>
      <div class="rax-passport-summary"><div><small>${esc(LANG('YOUR PRIORITY INTEREST','আপনার প্রধান আগ্রহ'))}</small><b>${esc(L(getPrimarySignal()) || L(nicheEntries[0]?.niche) || (state.answers.otherInterest.trim()||LANG('Broad exploration','বিস্তৃত অনুসন্ধান')))}</b></div><div><small>${esc(LANG('SPECIFIC FASCINATION','নির্দিষ্ট কৌতূহল'))}</small><b>${esc((route?deepChoiceLabel(0):L(focus)) || LANG('Still exploring','এখনো অনুসন্ধান চলছে'))}</b></div><div><small>${esc(LANG(route?'QUESTION YOU WANT TO EXPLORE':'SCIENTIFIC ANGLE',route?'যে প্রশ্নটি অনুসন্ধান করতে চান':'বৈজ্ঞানিক দিক'))}</small><b>${esc((route?deepChoiceLabel(2):L(detail)) || LANG('Open to exploration','অনুসন্ধানের জন্য উন্মুক্ত'))}</b></div></div>
      ${signalNames.length?`<div class="rax-passport-block"><h4>${esc(LANG('Other interests you selected','আপনার নির্বাচিত অন্যান্য আগ্রহ'))}</h4><div class="rax-chip-row">${signalNames.map(name=>`<span>${esc(name)}</span>`).join('')}</div></div>`:''}
      ${batchGuideHtml?`<details open class="rax-advanced-learning rax-passport-advanced"><summary>${esc(LANG('Open the detailed topic-specific guide','বিষয়ভিত্তিক বিস্তারিত নির্দেশিকা দেখুন'))}</summary><div class="rax-advanced-content">${batchGuideHtml}</div></details>`:''}
      <div class="rax-passport-block"><div class="rax-block-head"><div><span class="section-kicker">01 / PRACTICAL FEASIBILITY</span><h4>${esc(LANG('What needs to be checked before starting','শুরু করার আগে যা যাচাই করতে হবে'))}</h4></div></div><ul class="rax-feasibility-list">${feasibilitySummary().map(x=>`<li>${esc(x)}</li>`).join('')}<li>${esc(LANG('Confirm supervisor fit, safety, permissions, data quality, costs and timeline before defining the final project scope.','চূড়ান্ত প্রকল্প পরিসর নির্ধারণের আগে তত্ত্বাবধায়ক Fit, নিরাপত্তা, অনুমতি, উপাত্তের মান, Cost ও সময়সূচি নিশ্চিত করুন।'))}</li></ul></div>
      <div class="rax-passport-block"><div class="rax-block-head"><div><span class="section-kicker">02 / YOUR FIRST 90 DAYS</span><h4>${esc(LANG('A flexible starter roadmap','একটি নমনীয় শুরুর Roadmap'))}</h4></div></div><div class="rax-roadmap-mini">${roadmap}</div></div>
      <details open class="rax-advanced-learning rax-passport-advanced"><summary>${esc(LANG('Detailed beginner research playbook','গবেষণা শুরুর বিস্তারিত নির্দেশিকা'))}</summary><div class="rax-advanced-content">${renderBeginnerResearchGuideHtml()}</div></details>
      <div class="rax-passport-actions"><button type="button" class="button button-primary button-small" id="raxPrintPassport">${esc(LANG('Save Passport as PDF','গবেষণার পরিচিতি PDF হিসেবে Save করুন'))}</button><button type="button" class="button button-ghost button-small" id="raxResetDiscovery">${esc(LANG('Start again','আবার শুরু করুন'))}</button><p class="rax-pdf-hint">${esc(LANG('Choose “Save as PDF” in your browser’s print destination.','ব্রাউজারের Print Destination থেকে “Save as PDF” নির্বাচন করুন।'))}</p></div>`;
    const completedRecord = ({
      schema:'mi360-research-passport-v3', createdAt:new Date().toISOString(),
      language, text:passportText(), primarySignal:state.answers.primarySignal,
      selectedSignals:state.answers.signals.slice(), deepAnswers:state.answers.deepAnswers.slice(),
      discoveryRoute:batch1Route()?[0,1,2,3,4].map(i=>{const c=deepChoice(i);return c?{id:c.id,label:deepChoiceLabel(i),otherText:state.answers.deepOtherAnswers?.[i]||''}:null;}):[],
      possibleResearchInterests:nicheEntries.map(entry=>({id:entry.id,title:entry.niche,scope:entry.featured?.overview||entry.scope,reason:entry.reason,relatedFamilies:(entry.relatedFamilies||[]).map(family=>family.en)})),
      researchGuide:batch1Route()?{
        bridge:batch1Route().guide.bridge,
        currentLandscape:routeLandscape(),
        foundations:(batch1Route().guide.foundation||[]).slice(),
        researchQuestions:(batch1Route().guide.questions||[]).slice(),
        methods:(batch1Route().guide.methods||[]).slice(),
        tools:(batch1Route().guide.tools||[]).slice(),
        variables:(batch1Route().guide.variables||[]).slice(),
        starterProject:guideText(batch1Route().guide.starter),
        searchKeywords:(batch1Route().guide.keywords||[]).slice(),
        references:routeReferences().map(([title,url])=>({title,url}))
      }:null,
      methods:state.answers.methods.slice(), methodNone:Boolean(state.answers.methodNone), readiness:{...state.answers.readiness},
      selectedNicheId:state.answers.selectedNicheId
    });
    window.MI360_RA_EXPORT_PASSPORT=()=>cloneAnswers(completedRecord);
    document.dispatchEvent(new CustomEvent('mi360:passport-ready'));
    $('raxPrintPassport').addEventListener('click',()=>window.print());
    $('raxResetDiscovery').addEventListener('click',resetDiscovery);
    holder.querySelectorAll('[data-rax-open-niche]').forEach(button=>button.addEventListener('click',()=>{
      const niche=findNicheEntry(button.dataset.raxOpenNiche);if(niche)navigateToNiche(niche);
    }));
  }
  function beginnerResearchGuideText() {
    const tr=(en,bn)=>language==='bn'?bn:en;
    return [
      tr('BEGINNER RESEARCH PLAYBOOK','শুরু করার গবেষণা নির্দেশিকা'),
      `1. ${tr('Start with a question that genuinely holds your attention. Follow that curiosity before choosing an advanced-sounding topic.','যে প্রশ্নটি সত্যিই আপনাকে ভাবায়, সেখান থেকে শুরু করুন। উন্নত শোনায় এমন বিষয় বেছে নেওয়ার আগে নিজের কৌতূহল অনুসরণ করুন।')}`,
      `2. ${tr('Narrow the field step by step: application → material → property or failure → measurable question.','ধাপে ধাপে ক্ষেত্র সংকুচিত করুন: প্রয়োগ → ম্যাটেরিয়ালস → ধর্ম বা ব্যর্থতা → পরিমাপ-যোগ্য প্রশ্ন।')}`,
      `3. ${tr('Read papers strategically: begin with the title and abstract; if relevant, read the conclusion and limitations; then study methods, results, figures and references in depth.','গবেষণাপত্র পড়ুন কৌশলে: প্রথমে শিরোনাম ও সারসংক্ষেপ; প্রাসঙ্গিক হলে উপসংহার ও সীমাবদ্ধতা; এরপর পদ্ধতি, ফল, চিত্র ও তথ্যসূত্র গভীরভাবে পড়ুন।')}`,
      `4. ${tr('Use review papers to map a field, then verify key claims in recent primary research papers. Track methods, test conditions, disagreements and limitations.','ক্ষেত্রের মানচিত্র করতে পর্যালোচনা প্রবন্ধ পড়ুন; এরপর গুরুত্বপূর্ণ দাবি সাম্প্রতিক প্রাথমিক গবেষণাপত্র দিয়ে যাচাই করুন। পদ্ধতি, পরীক্ষার শর্ত, মতভেদ ও সীমাবদ্ধতা লিখে রাখুন।')}`,
      `5. ${tr('A research gap is not simply a topic with few search results. Check whether the question is unanswered, poorly measured, inconsistent, outdated or not tested under a relevant condition. Verify novelty before claiming it.','কম অনুসন্ধানের ফল মানেই গবেষণায় অনিষ্পন্ন প্রশ্ন নয়। প্রশ্নটি সত্যিই অনুত্তরিত, দুর্বলভাবে পরিমাপ করা, অসঙ্গত, পুরোনো, নাকি প্রাসঙ্গিক শর্তে পরীক্ষা হয়নি,তা যাচাই করুন। Novelty দাবি করার আগে প্রমাণ খোঁজো।')}`,
      `6. ${tr('Use AI as an assistant for explanations, literature organisation, coding ideas and critique,not as an authority. Open and verify every cited paper, calculation, dataset and code output. Never invent references or accept an AI-generated gap without checking the literature.','ব্যাখ্যা, প্রকাশিত গবেষণা Organise, Coding ধারণা ও Critique-এর সহকারী হিসেবে এআই ব্যবহার করুন,Authority হিসেবে নয়। উদ্ধৃতি, গবেষণাপত্র, হিসাব, উপাত্তের সংগ্রহ ও কোডের ফল নিজে খুলে যাচাই করুন। এআই দেওয়া গবেষণায় অনিষ্পন্ন প্রশ্ন যাচাই ছাড়া গ্রহণ করুন না।')}`,
      `7. ${tr('Tools such as NotebookLM can help organise a selected source collection; assistants such as Claude or Gemini may help critique an outline or draft/debug code when used carefully. Your research question, evidence checks and scientific decisions remain your responsibility.','NotebookLM-এর মতো সরঞ্জাম নির্বাচিত উৎস সাজাতে সাহায্য করতে পারে; Claude বা Gemini-এর মতো Assistant সতর্কভাবে ব্যবহার করলে রূপরেখা যাচাই, কোড Draft বা Debug-এ সাহায্য করতে পারে। গবেষণার প্রশ্ন, প্রমাণ যাচাই ও বৈজ্ঞানিক Decision আপনার দায়িত্ব।')}`,
      `8. ${tr('Study independently through papers, textbooks, trusted websites, courses and tutorials. Approach a faculty member or potential supervisor with a focused question, a short literature map, a possible method and an honest list of constraints. Ask earlier when safety, ethics, permissions or facility access require it.','গবেষণাপত্র, পাঠ্যবই, নির্ভরযোগ্য ওয়েবসাইট, পাঠ্যক্রম ও Tutorial থেকে নিজে শিখুন। সুনির্দিষ্ট প্রশ্ন, ছোট প্রকাশিত গবেষণার মানচিত্র, সম্ভাব্য পদ্ধতি ও সীমা-এর তালিকা নিয়ে Faculty বা তত্ত্বাবধায়কের সঙ্গে আলোচনা করুন। নিরাপত্তা, নৈতিকতা, অনুমতি বা গবেষণার সুবিধার প্রয়োজন হলে আগেই যোগাযোগ করুন।')}`,
      `9. ${tr('Research is a marathon, not a sprint. Keep careful notes, repeat important measurements, report negative results honestly and work consistently.','গবেষণা Sprint নয়, Marathon। ভালো নোট রাখুন, গুরুত্বপূর্ণ পরিমাপ পুনরাবৃত্তি করুন, নেতিবাচক ফল সৎভাবে জানাও এবং ধারাবাহিকভাবে কাজ করুন।')}`,
      '',
      tr('GOOGLE SCHOLAR SEARCH: PRACTICAL SYNTAX','GOOGLE SCHOLAR অনুসন্ধান: ব্যবহারিক Syntax'),
      `• ${tr('Separate concepts with spaces: Scholar generally combines them like AND, so typing AND is usually unnecessary. If you test AND explicitly, compare the result set rather than assuming it is better.','ধারণার মাঝে Space দিন; Scholar সাধারণত শব্দগুলোকে AND-এর মতো একসঙ্গে ধরে, তাই আলাদা করে AND লেখা সাধারণত জরুরি নয়। AND লিখলে ফল আগের অনুসন্ধানের সঙ্গে তুলনা করে দেখুন।')}`,
      `• ${tr('Use OR in uppercase for alternatives or synonyms: battery OR supercapacitor. Keep the alternatives closely related.','Alternative বা সমার্থক শব্দ বোঝাতে বড় হাতের OR ব্যবহার করুন: ব্যাটারি OR supercapacitor। কাছাকাছি অর্থের শব্দ একসঙ্গে রাখুন।')}`,
      `• ${tr('Use quotation marks for an exact phrase: "heat affected zone".','হুবহু বাক্যাংশ খুঁজতে Double Quotation ব্যবহার করুন: "তাপ affected zone"।')}`,
      `• ${tr('Combine a phrase with a topic: "marine corrosion" coating durability.','Phrase-এর সঙ্গে বিষয় যোগ করুন: "marine ক্ষয়" আবরণ স্থায়িত্ব।')}`,
      `• ${tr('Exclude irrelevant results with a minus sign: graphene composite -biomedical.','অপ্রাসঙ্গিক ফল বাদ দিতে Minus ব্যবহার করুন: graphene যৌগিক ম্যাটেরিয়ালস -চিকিৎসা প্রযুক্তি।')}`,
      `• ${tr('Find an author with author:"A B Name"; try surname and initials if needed.','লেখক খুঁজতে লেখক:"A B Name" ব্যবহার করুন; প্রয়োজনে Surname ও Initial দিয়ে চেষ্টা করুন।')}`,
      `• ${tr('Use Advanced Search to target title, author, publication and date fields. The documented author: operator and quoted exact-title search are useful; use field controls instead of guessing undocumented colon operators.','শিরোনাম, লেখক, প্রকাশনা ও তারিখ নির্দিষ্ট করতে উন্নত অনুসন্ধান ব্যবহার করুন। লেখক: Operator ও Quoted Exact-শিরোনাম অনুসন্ধান কাজে লাগে; অন্য Colon Operator অনুমান করে ব্যবহার না করে ক্ষেত্র নিয়ন্ত্রণ ব্যবহার করুন।')}`,
      `• ${tr('Use Since Year to filter recent work, Sort by date for newest additions, and Cited by/Related articles/All versions to follow a citation trail. Do not exclude older foundational papers when they matter.','সাম্প্রতিক কাজ Filter করতে Since Year, নতুন প্রবন্ধ আগে দেখতে Sort by তারিখ এবং একটি গবেষণাপত্রের গবেষণা ধারাবাহিক নথি অনুসরণ করতে উদ্ধৃত by, Related প্রবন্ধ ও All versions ব্যবহার করুন। প্রয়োজনীয় পুরোনো মৌলিক গবেষণাপত্র বাদ দিও না।')}`,
      `• ${tr('Save promising searches and keep a literature matrix with year, material, method, conditions, key result and limitation.','গুরুত্বপূর্ণ অনুসন্ধান Save করুন এবং Year, ম্যাটেরিয়ালস, পদ্ধতি, শর্ত, Key ফল ও সীমাবদ্ধতা নিয়ে প্রকাশিত গবেষণা ম্যাট্রিক্স রাখুন।')}`,
    ];
  }
  function renderBeginnerResearchGuideHtml() {
    const tr=(en,bn)=>language==='bn'?bn:en;
    const sections=beginnerResearchGuideText();
    return `<section class="rax-beginner-playbook"><span class="section-kicker">MI 360 / RESEARCHER'S FIELD NOTES</span><h4>${esc(tr('A practical guide for your first research steps','গবেষণা শুরু করার জন্য ব্যবহারিক নির্দেশিকা'))}</h4><ul>${sections.filter(x=>/^\d+\. /.test(x)).map(x=>`<li>${esc(x.replace(/^\d+\. /,''))}</li>`).join('')}</ul><h5>${esc(tr('Google Scholar: search smarter','Google Scholar: আরও দক্ষভাবে অনুসন্ধান করুন'))}</h5><ul>${sections.filter(x=>x.startsWith('• ')).map(x=>`<li>${esc(x.slice(2))}</li>`).join('')}</ul><p class="rax-beginner-note">${esc(tr('Meet a supervisor when you can explain what interests you, what the literature says, what remains uncertain and what you propose to test. Seek help earlier whenever access, safety, ethics or permissions require it.','কোন বিষয় আপনাকে আগ্রহী করে, প্রকাশিত গবেষণা কী বলছে, কী অনিশ্চিত এবং আপনি কী পরীক্ষা করতে চান,এগুলো ব্যাখ্যা করতে পারলে তত্ত্বাবধায়কের সঙ্গে আলোচনা করুন। প্রবেশাধিকার, নিরাপত্তা, নৈতিকতা বা অনুমতি-এর প্রয়োজন হলে আগেই সাহায্য নিন।'))}</p><p><a href="https://scholar.google.com/intl/en-us/scholar/help.html" target="_blank" rel="noopener noreferrer">Google Scholar official search help ↗</a></p></section>`;
  }

  function passportText() {
    const tr=(en,bn)=>language==='bn'?bn:en;
    const nicheEntries=state.passportNicheEntries?.length?state.passportNicheEntries:buildPassportNicheEntries();
    const focus=getFocus();const detail=getDetail();const orientation=getOrientation();const route=batch1Route();
    const priority=L(getPrimarySignal())||L(nicheEntries[0]?.niche)||state.answers.otherInterest||tr('Broad exploration','বিস্তৃত অনুসন্ধান');
    const routeLabels=[['Curiosity focus','কৌতূহলের দিক'],['Real-world context','বাস্তব জীবনের প্রেক্ষাপট'],['Question to investigate','অনুসন্ধানের প্রশ্ন'],['Preferred activity','পছন্দের কাজের ধরন'],['Useful outcome','কাঙ্ক্ষিত ফলাফল']];
    const routeLines=route?[0,1,2,3,4].map(i=>`${tr(routeLabels[i][0],routeLabels[i][1])}: ${deepChoiceLabel(i)||tr('Not selected yet','এখনো নির্বাচন করা হয়নি')}`):[];
    const guide=route?.guide;const landscape=route?routeLandscape():null;
    const guideLines=route?[
      '',tr('TOPIC-SPECIFIC RESEARCH GUIDE','বিষয়ভিত্তিক গবেষণা নির্দেশিকা'),
      `${tr('Topic overview','বিষয়ের সারাংশ')}: ${guideText(guide.bridge)}`,
      ...(landscape?[`${tr('Current research landscape','বর্তমান গবেষণা Landscape')}: ${guideText(landscape)}`]:[]),
      '',tr('FOUNDATIONS TO LEARN FIRST','আগে যে মৌলিক বিষয়গুলো শিখবে'),...(guide.foundation||[]).map(x=>`- ${guideText(x)}`),
      '',tr('POSSIBLE RESEARCH QUESTIONS','সম্ভাব্য গবেষণার প্রশ্ন'),...(guide.questions||[]).map(x=>`- ${guideText(x)}`),
      '',tr('METHODS TO CONSIDER','বিবেচ্য গবেষণাপদ্ধতি'),...(guide.methods||[]).map(x=>`- ${methodLabel(methodById(x))||guideText(x)}`),
      '',tr('TOOLS AND FACILITIES','প্রয়োজনীয় সরঞ্জাম ও সুবিধা'),...(guide.tools||[]).map(x=>`- ${guideText(x)}`),
      '',tr('IMPORTANT VARIABLES','গুরুত্বপূর্ণ চলক'),...(Array.isArray(guide.variables)?guide.variables:[guide.variables].filter(Boolean)).map(x=>`- ${guideText(x)}`),
      '',tr('BEGINNER STARTER PROJECT','শিক্ষানবিশের জন্য শুরুর প্রকল্প'),guideText(guide.starter),
      '',tr('LITERATURE SEARCH KEYWORDS','Literature Search Keyword'),...(guide.keywords||[]).map(x=>`- ${x}, https://scholar.google.com/scholar?q=${encodeURIComponent(x)}`),
      '',tr('STARTING REFERENCES','সূচনা-সূত্র'),...routeReferences().map(([label,url])=>`- ${label}: ${url}`),
      tr('These are starting references, not a complete literature review or proof of novelty. Verify primary papers, publication dates and test conditions before claiming a research gap.','এগুলো সূচনা-সূত্র; পূর্ণাঙ্গ প্রকাশিত গবেষণার পর্যালোচনা বা Novelty-এর প্রমাণ নয়। গবেষণায় অনিষ্পন্ন প্রশ্ন দাবি করার আগে প্রাথমিক গবেষণাপত্র, প্রকাশের তারিখ ও পরীক্ষার শর্ত যাচাই করুন।')
    ]:[];
    const otherSignals=selectedSignals().filter(signal=>signal.id!==state.answers.primarySignal).map(signal=>L(signal));
    if(state.answers.primarySignal!=='custom:other'&&state.answers.otherInterest.trim())otherSignals.push(state.answers.otherInterest.trim());
    const nicheLines=nicheEntries.length?nicheEntries.flatMap((entry,index)=>[
      `${index+1}. ${L(entry.niche)}`,
      `   ${L(entry.featured?.overview||entry.scope)}`,
      `   ${L(entry.reason)}`,
    ]):[`- ${tr('Not enough specific information yet; continue exploring rather than forcing an unrelated match.','এখনো নির্দিষ্ট তথ্য যথেষ্ট নয়; অপ্রাসঙ্গিক Match চাপিয়ে না দিয়ে অনুসন্ধান চালিয়ে যাও।')}`];
    const lines=[
      tr('MATERIALS infinity (MI 360), RESEARCH PASSPORT','MATERIALS infinity (MI 360), RESEARCH PASSPORT'),
      tr('Exploratory discovery record, not a validated aptitude test or confirmed research gap','আগ্রহ আবিষ্কারের অনুসন্ধানমূলক নথি,এটি কোনো যাচাইকৃত Aptitude পরীক্ষা বা নিশ্চিত গবেষণায় অনিষ্পন্ন প্রশ্ন নয়.'),
      '',`${tr('Priority interest','প্রধান আগ্রহ')}: ${priority}`,
      ...(route?routeLines:[
        `${tr('Specific focus','নির্দিষ্ট আগ্রহের দিক')}: ${L(focus)||tr('Still exploring','এখনো অনুসন্ধান চলছে')}`,
        `${tr('Scientific angle','বৈজ্ঞানিক দিক')}: ${L(detail)||tr('Open to exploration','আরও অনুসন্ধানের জন্য উন্মুক্ত')}`,
        `${tr('Preferred activity','পছন্দের গবেষণা কার্যক্রম')}: ${L(orientation)||tr('Not selected yet','এখনো নির্বাচন করা হয়নি')}`
      ]),
      '',tr('POSSIBLE RESEARCH INTERESTS BASED ON ALL YOUR ANSWERS','আপনার সব উত্তরের ভিত্তিতে সম্ভাব্য গবেষণার আগ্রহ'),
      ...nicheLines,
      '',tr('OTHER SELECTED INTERESTS','নির্বাচিত অন্যান্য আগ্রহ'),
      ...(otherSignals.length?otherSignals.map(item=>`- ${item}`):[`- ${tr('None selected','কোনোটি নির্বাচন করা হয়নি')}`]),
      ...guideLines,
      '',tr('PRACTICAL FEASIBILITY NOTES','বাস্তবায়নযোগ্যতা যাচাইয়ের নোট'),
      ...feasibilitySummary().map(x=>`- ${x}`),
      '',tr('FIRST 90 DAYS','প্রথম ৯০ দিন'),
      tr('Build foundations, map literature, refine a research question and discuss feasibility.','মৌলিক জ্ঞান তৈরি, প্রাসঙ্গিক প্রকাশিত গবেষণা খোঁজা, গবেষণার প্রশ্ন নির্দিষ্ট করা এবং বাস্তবায়নের সম্ভাবনা নিয়ে আলোচনা।'),
      tr('Before starting a project, verify current literature, novelty, ethics, permissions, equipment, cost, supervision, data quality and safety.','কোনো প্রকল্প শুরুর আগে সাম্প্রতিক প্রকাশিত গবেষণা, Novelty, নৈতিকতা, অনুমতি, যন্ত্রপাতি, Cost, তত্ত্বাবধায়ক, উপাত্তের মান ও নিরাপত্তা যাচাই করুন.'),
      '',...beginnerResearchGuideText()
    ];
    return lines.join('\n');
  }
  function resetDiscovery() {
    resetDiscoveryState();
    renderPassport();goTab('discover');
  }

  /* -------------------------- SCOPE UNIVERSE ----------------------------- */
  function renderScope() {
    $('raxScopeSearch').value=state.scopeSearch;
    renderScopeResults();
    root.querySelectorAll('[data-rax-scope-mode]').forEach(button=>button.classList.toggle('active',button.dataset.raxScopeMode===state.scopeMode));
  }
  function renderScopeResults() {
    $('raxScopeSearch').placeholder=LANG('Search materials, fields or niche topics…','ম্যাটেরিয়াল, ক্ষেত্র বা গবেষণার বিষয় খুঁজে দেখুন…');
    const query=state.scopeSearch.toLowerCase().trim();
    if(state.scopeMode==='families') {
      const list=BASE.families.filter(f=>(!query||`${f.en} ${f.bn} ${L(f.desc)} ${(f.tags||[]).join(' ')} ${familyNicheEntries(f).map(n=>`${n.niche.en} ${n.niche.bn}`).join(' ')}`.toLowerCase().includes(query)));
      $('raxScopeResults').innerHTML=`<div class="rax-results-meta"><b>${list.length} ${esc(LANG('research families','টি গবেষণার শাখা'))}</b><span>${esc(LANG('Open a family to see its niche directions.','একটি শাখা খুলে তার বিশেষায়িত গবেষণার দিক দেখুন।'))}</span></div><div class="rax-family-grid">${list.map(f=>{const entries=familyNicheEntries(f);return `<article class="rax-scope-family"><div><span>${esc(f.cluster?.toUpperCase()||'MATERIALS RESEARCH')}</span><small>${esc(f.id.toUpperCase().replace(/-/g,' '))}</small></div><h4>${esc(L(f))}</h4><p>${esc(L(f.desc))}</p><div class="rax-family-niches">${entries.map(entry=>`<button type="button" data-rax-open-niche="${esc(entry.id)}">${esc(L(entry.niche))}<span>↗</span></button>`).join('')}</div><small class="rax-course-tags">${esc((f.courses||[]).join(' · '))}</small></article>`;}).join('')||`<p class="rax-empty-state">${esc(LANG('No family matches this search. Try another keyword.','এই অনুসন্ধানে কোনো শাখা পাওয়া যায়নি। অন্য মূল শব্দ দিয়ে খোঁজো।'))}</p>`}</div>`;
    } else {
      const list=allNiches().filter(entry=>(!query||`${entry.niche.en} ${entry.niche.bn} ${entry.family.en} ${entry.family.bn} ${entry.family.tags.join(' ')}`.toLowerCase().includes(query)));
      $('raxScopeResults').innerHTML=`<div class="rax-results-meta"><b>${list.length} ${esc(LANG('niche directions','টি বিশেষায়িত গবেষণার দিক'))}</b><span>${esc(LANG('Every direction is a starting point for literature exploration,not a confirmed research gap.','প্রতিটি দিক প্রকাশিত গবেষণা Explore করার সূচনা,নিশ্চিত গবেষণায় অনিষ্পন্ন প্রশ্ন নয়।'))}</span></div><div class="rax-niche-catalogue">${list.map(entry=>`<article class="rax-niche-tile"><span>${esc(L(entry.family))}</span><h4>${esc(L(entry.niche))}</h4><p>${esc(L(entry.family.desc))}</p><button type="button" data-rax-open-niche="${esc(entry.id)}">${esc(LANG('Open niche guide ↗','বিশেষায়িত বিষয়ের নির্দেশিকা খুলুন ↗'))}</button></article>`).join('')||`<p class="rax-empty-state">${esc(LANG('No niche matches this search. Try another keyword.','এই অনুসন্ধানে কোনো বিশেষায়িত বিষয় পাওয়া যায়নি। অন্য মূল শব্দ দিয়ে খোঁজো।'))}</p>`}</div>`;
    }
    $('raxScopeResults').querySelectorAll('[data-rax-open-niche]').forEach(button=>button.addEventListener('click',()=>{const entry=allNiches().find(n=>n.id===button.dataset.raxOpenNiche);if(entry)navigateToNiche(entry);}));
  }
  function getNicheFoundations(family) {
    const tagText=family.tags.join(' ');const common=[];
    const push=(text)=>{if(!common.includes(text))common.push(text);};
    if(/metal|alloy|microstructure|phase/.test(tagText)){push('Crystal structure, phase diagrams and microstructure');push('Thermodynamics, transformations and defects');}
    if(/corrosion|electrochemical|marine/.test(tagText)){push('Electrochemistry, corrosion and environmental conditions');push('Surface protection and degradation mechanisms');}
    if(/mechanical|strength|fatigue|fracture|wear/.test(tagText)){push('Stress–strain behaviour, deformation and failure');push('Testing standards, uncertainty and data interpretation');}
    if(/energy|solar|battery|electronic|semiconductor|quantum/.test(tagText)){push('Relevant solid-state physics and device fundamentals');push('Charge transport, interfaces and functional properties');}
    if(/polymer|composite|fibre/.test(tagText)){push('Polymer chemistry, composite architecture and interfaces');push('Processing, mechanical performance and ageing');}
    if(/nano|surface|thin-film/.test(tagText)){push('Surface science, size effects and nanoscale characterisation');}
    if(/ceramic|glass|thermal/.test(tagText)){push('Ceramic/glass structure, processing and thermal behaviour');}
    if(/computational|data|ai/.test(tagText)){push('Python, numerical methods, data handling and reproducibility');}
    if(!common.length)push('Materials science fundamentals, measurement and research-method basics');
    return common.slice(0,5);
  }
  function getToolsForFamily(family) {
    const tools=[];const ids=family.methods||[];
    if(ids.includes('characterization'))tools.push('Choose characterization instruments to match the question: for example XRD, SEM/EDS, microscopy or spectroscopy.');
    if(ids.includes('experimental'))tools.push('Sample preparation, controlled testing, controls and repeat measurements.');
    if(ids.includes('computational'))tools.push('Relevant software may include a DFT code, LAMMPS, ASE or a finite-element/multiphysics tool; selection depends on the model and access.');
    if(ids.includes('data'))tools.push('Python, statistical analysis and reproducible data workflows.');
    if(ids.includes('field'))tools.push('Field sampling or exposure needs permissions, metadata, safety planning and an appropriate comparison design.');
    if(ids.includes('failure'))tools.push('Failure analysis may combine visual examination, microscopy, NDE and service-history evidence.');
    if(!tools.length)tools.push('Select equipment or software only after the research question and required measurements are defined.');
    return tools;
  }
  const FEATURED_GUIDE_BN = {
    'turbine-superalloys': {
      foundations:['দশা রূপান্তর, সংকর ধাতুর অণুগঠন ও তাদের পারস্পরিক সম্পর্ক','Creep, ক্লান্তি এবং উচ্চ তাপমাত্রায় Deformation','Oxidation ও Protective আবরণের মৌলিক ধারণা','তাপীয় বাধা আবরণের স্তর বিন্যাস ও সীমাবদ্ধতা'],
      tools:['প্রাসঙ্গিক অণুগঠন বা দশা বিশ্লেষণে SEM/EDS ও XRD','সুবিধা ও অনুমোদন থাকলে উচ্চ তাপমাত্রার পরীক্ষার ব্যবস্থা','যাচাইকৃত ম্যাটেরিয়ালস ধর্ম ব্যবহার করে তাপীয় বা সসীম উপাদান পদ্ধতি মডেল তৈরি']
    },
    'perovskite-stability': {
      foundations:['অর্ধপরিবাহীর ভিত্তি: শক্তি Band, চার্জ Carrier ও Recombination','Perovskite স্ফটিক রসায়ন এবং ত্রুটির ধারণা','Thin-পাতলা স্তর প্রক্রিয়াকরণ ও সংযোগতল','Photovoltaic যন্ত্রের মাপকাঠি এবং স্থিতিশীলতা পরীক্ষা'],
      tools:['গবেষণার প্রশ্ন অনুযায়ী XRD, SEM ও UV–Vis','নির্ধারিত পরীক্ষাবিধি-সহ সৌর Simulator এবং নিয়ন্ত্রিত স্থিতিশীলতা পরীক্ষা','1D যন্ত্র মডেল তৈরির জন্য SCAPS-1D; এটি পরীক্ষানির্ভর যথার্থতা যাচাইের বিকল্প নয়']
    },
    'battery-electrode-ageing': {
      foundations:['Electrochemistry ও Redox Reaction','তড়িৎদ্বার এবং তড়িৎবিশ্লেষ্য ম্যাটেরিয়ালস','ব্যাপন, সংযোগতল ও অবক্ষয়','ব্যাটারি পরীক্ষার মাপকাঠি এবং নিরাপদ গবেষণাগার Practice'],
      tools:['অনুমোদিত নিরাপত্তা প্রক্রিয়া মেনে তড়িৎ রাসায়নিক পরীক্ষার যন্ত্র বা ব্যাটারি Cycler','পরীক্ষাযোগ্য অনুমান অনুযায়ী XRD, অণুবীক্ষণ ও বর্ণালিবীক্ষণ নির্বাচন','স্বচ্ছ অনুমান-সহ Equivalent-circuit বা পদার্থবিজ্ঞান-ভিত্তিক মডেল তৈরি']
    },
    'semiconductor-defects': {
      foundations:['কঠিন অবস্থার পদার্থবিজ্ঞান ও অর্ধপরিবাহীর ভিত্তি','স্ফটিক ত্রুটি এবং ত্রুটি রসায়ন','Thin পাতলা স্তর, সংযোগতল ও চার্জ পরিবহন','বৈশিষ্ট্য নির্ণয় এবং ইলেকট্রনিক-গঠন পদ্ধতি'],
      tools:['প্রশ্নের Scale অনুযায়ী XRD, SEM/TEM ও বর্ণালিবীক্ষণ','অভিসরণ ও ত্রুটি মডেল তৈরি সতর্কভাবে বিবেচনা করে ইলেকট্রনিক-গঠন প্রশ্নে DFT','উপযুক্ত নিয়ন্ত্রণ-সহ তড়িৎ বা Optical পরিমাপ']
    },
    'implant-surface': {
      foundations:['Biomaterials এবং Biocompatibility-এর ধারণা','Electrochemical ক্ষয় ও পৃষ্ঠ বিজ্ঞান','যান্ত্রিক ঘর্ষণজনিত ক্ষয় এবং Tribocorrosion','গবেষণার নৈতিকতা ও জৈব পরীক্ষার সীমাবদ্ধতা'],
      tools:['নির্দিষ্ট ক্ষয় প্রশ্নের জন্য তড়িৎ রাসায়নিক পরীক্ষার যন্ত্র','পৃষ্ঠ বিশ্লেষণ ও অণুবীক্ষণ','শুধু উপযুক্ত সুবিধা ও নৈতিক অনুমোদন থাকলে জৈব পরীক্ষা']
    },
    'jute-composites': {
      foundations:['পলিমার ম্যাট্রিক্স ও যৌগিক ম্যাটেরিয়ালসের মৌলিক ধারণা','তন্তু বিন্যাস এবং সংযোগতল Adhesion','Tensile, Flexural ও আঘাত আচরণ','আর্দ্রতা Uptake এবং Environmental স্থায়িত্ব'],
      tools:['নিয়ন্ত্রিত নমুনা Preparation ও যান্ত্রিক পরীক্ষা','তন্তু–ম্যাট্রিক্স সংযোগতল এবং ব্যর্থতা পৃষ্ঠ পর্যবেক্ষণে অণুবীক্ষণ','পুনরাবৃত্তিযোগ্য পরিমাপ-সহ আর্দ্রতা-প্রস্তুতি পরীক্ষাবিধি']
    },
    'coastal-corrosion': {
      foundations:['Electrochemical ক্ষয়ের মৌলিক ধারণা','Atmospheric ও Marine সংস্পর্শের কার্যপ্রক্রিয়া','আবরণ এবং পৃষ্ঠ Protection','ক্ষয় পরিমাপ ও পরিমাপ অনিশ্চয়তা'],
      tools:['গবেষণার প্রশ্ন অনুযায়ী Electrochemical পরীক্ষা ও Mass-loss পদ্ধতি','অনুমতি, প্রকাশনার তথ্য ও নিরাপদ Handling-সহ সংস্পর্শ Coupon','সংস্পর্শের পর অণুবীক্ষণ ও পৃষ্ঠ বিশ্লেষণ']
    },
    'dft-discovery': {
      foundations:['Quantum বলবিদ্যা ও কঠিন অবস্থার পদার্থবিজ্ঞান','স্ফটিকের গঠন এবং Reciprocal Space','DFT-এর ধারণা: Exchange–correlation ও Pseudopotential','অভিসরণ, যথার্থতা যাচাই ও ফল পুনরুৎপাদনের সক্ষমতা'],
      tools:['পরমাণুভিত্তিক গঠন তৈরি ও কাজের ধাপ পরিচালনায় ASE','তথ্যসূত্র উপাত্তের জন্য Materials Project; উপাত্ত উৎস ও মডেল সীমাবদ্ধতা যাচাইসহ','লাইসেন্স ও প্রবেশাধিকার অনুযায়ী VASP, Quantum ESPRESSO বা GPAW-এর মতো উপযুক্ত DFT কোড']
    }
  };
  const FOUNDATION_BN = {
    'Crystal structure, phase diagrams and microstructure':'স্ফটিকের গঠন, দশা Diagram ও অণুগঠন',
    'Thermodynamics, transformations and defects':'তাপগতিবিদ্যা, দশা রূপান্তর ও ত্রুটি',
    'Electrochemistry, corrosion and environmental conditions':'Electrochemistry, ক্ষয় ও Environmental শর্ত',
    'Surface protection and degradation mechanisms':'পৃষ্ঠ Protection ও অবক্ষয় কার্যপ্রক্রিয়া',
    'Stress–strain behaviour, deformation and failure':'পীড়ন–বিকৃতি আচরণ, Deformation ও ব্যর্থতা',
    'Testing standards, uncertainty and data interpretation':'পরীক্ষা মানদণ্ড, অনিশ্চয়তা ও উপাত্ত ব্যাখ্যা',
    'Relevant solid-state physics and device fundamentals':'প্রাসঙ্গিক কঠিন অবস্থার পদার্থবিজ্ঞান ও যন্ত্রের মৌলিক ধারণা',
    'Charge transport, interfaces and functional properties':'চার্জ পরিবহন, সংযোগতল ও Functional ধর্ম',
    'Polymer chemistry, composite architecture and interfaces':'পলিমার রসায়ন, যৌগিক ম্যাটেরিয়ালস বিন্যাস ও সংযোগতল',
    'Processing, mechanical performance and ageing':'প্রক্রিয়াকরণ, যান্ত্রিক কার্যক্ষমতা ও Ageing',
    'Surface science, size effects and nanoscale characterisation':'পৃষ্ঠ বিজ্ঞান, আকার প্রভাব ও Nanoscale বৈশিষ্ট্য নির্ণয়',
    'Ceramic/glass structure, processing and thermal behaviour':'সিরামিক/কাচ গঠন, প্রক্রিয়াকরণ ও তাপীয় আচরণ',
    'Python, numerical methods, data handling and reproducibility':'Python, সংখ্যাভিত্তিক পদ্ধতি, উপাত্ত Handling ও ফল পুনরুৎপাদনের সক্ষমতা',
    'Materials science fundamentals, measurement and research-method basics':'ম্যাটেরিয়ালস সায়েন্সের ভিত্তি, পরিমাপ ও গবেষণাপদ্ধতির মৌলিক ধারণা'
  };
  const TOOL_BN = {
    'Choose characterization instruments to match the question: for example XRD, SEM/EDS, microscopy or spectroscopy.':'গবেষণার প্রশ্ন অনুযায়ী বৈশিষ্ট্য নির্ণয় যন্ত্র নির্বাচন করুন; যেমন XRD, SEM/EDS, অণুবীক্ষণ বা বর্ণালিবীক্ষণ।',
    'Sample preparation, controlled testing, controls and repeat measurements.':'নমুনা Preparation, নিয়ন্ত্রিত পরীক্ষা, নিয়ন্ত্রণ এবং পুনরাবৃত্ত পরিমাপ।',
    'Relevant software may include a DFT code, LAMMPS, ASE or a finite-element/multiphysics tool; selection depends on the model and access.':'প্রয়োজনে DFT কোড, LAMMPS, ASE অথবা সসীম উপাদান পদ্ধতি/Multiphysics সরঞ্জাম ব্যবহার করা যেতে পারে; নির্বাচন নির্ভর করবেন মডেল ও প্রবেশাধিকারের উপর।',
    'Python, statistical analysis and reproducible data workflows.':'Python, পরিসংখ্যান বিশ্লেষণ এবং পুনরুৎপাদনযোগ্য উপাত্ত কাজের ধাপ।',
    'Field sampling or exposure needs permissions, metadata, safety planning and an appropriate comparison design.':'ক্ষেত্র নমুনা সংগ্রহ বা সংস্পর্শের জন্য অনুমতি, প্রকাশনার তথ্য, নিরাপত্তা পরিকল্পনা এবং উপযুক্ত তুলনা নকশা প্রয়োজন।',
    'Failure analysis may combine visual examination, microscopy, NDE and service-history evidence.':'ব্যর্থতা বিশ্লেষণে Visual Examination, অণুবীক্ষণ, NDE এবং ব্যবহার ইতিহাস-এর প্রমাণ একত্রে ব্যবহার করা হতে পারে।',
    'Select equipment or software only after the research question and required measurements are defined.':'গবেষণার প্রশ্ন ও প্রয়োজনীয় পরিমাপ নির্ধারণের পর যন্ত্রপাতি বা সফটওয়্যার নির্বাচন করুন।'
  };
  function localizeGuideItems(entry,family,field) {
    const featured=entry.featured;
    const source=featured?featured[field]:(field==='foundations'?getNicheFoundations(family):getToolsForFamily(family));
    if(language!=='bn')return (source||[]).map(L);
    if(featured?.[`${field}Bn`])return featured[`${field}Bn`].map(L);
    const curated=FEATURED_GUIDE_BN[featured?.id];
    if(curated?.[field])return curated[field];
    const dictionary=field==='foundations'?FOUNDATION_BN:TOOL_BN;
    return (source||[]).map(text=>dictionary[text]||text);
  }
  const METHOD_TOOLS_BN = {
    experimental:'সংশ্লেষণের যন্ত্রপাতি, চুল্লি, তড়িৎ রাসায়নিক পরীক্ষার যন্ত্র ও যান্ত্রিক পরীক্ষা ব্যবস্থা।',
    computational:'DFT কোড, LAMMPS, ASE, COMSOL এবং সসীম উপাদান পদ্ধতি ও তাপগতীয় সরঞ্জাম।',
    data:'Python, pandas, scikit-learn, তথ্যভান্ডার এবং আবার চালানো যায় এমন নোটবুক।',
    characterization:'XRD, SEM/EDS, TEM, AFM, FTIR, Raman, DSC ও যান্ত্রিক পরীক্ষা।',
    process:'প্রক্রিয়াকরণ যন্ত্রপাতি, চুল্লি, ঢালাই, ঝালাই, আবরণ জমা ও স্তরভিত্তিক উৎপাদন।',
    performance:'যান্ত্রিক, তাপীয়, তড়িৎ, ক্ষয় এবং যন্ত্র-স্তর পরীক্ষা পদ্ধতি।',
    failure:'ভাঙা পৃষ্ঠের বিশ্লেষণ, অণুবীক্ষণ, NDT, রাসায়নিক বিশ্লেষণ এবং ব্যবহার ইতিহাস পর্যালোচনা।',
    field:'সংস্পর্শ তাক, পরিদর্শন পদ্ধতি, ক্ষেত্র নমুনা সংগ্রহ পরিকল্পনা এবং অনুমোদিত স্থান প্রবেশাধিকার।',
    environmental:'আয়ু-চক্র তালিকা, ম্যাটেরিয়ালস-প্রবাহ বিশ্লেষণ, মানদণ্ড ও স্বচ্ছ উপাত্তের সংগ্রহ।',
    theoretical:'তাপগতিবিদ্যা, পরিসংখ্যানগত বলবিদ্যা, কঠিন অবস্থার পদার্থবিজ্ঞান ও গাণিতিক মডেল তৈরি।'
  };
  const FEATURED_NOTE_BN = {
    'turbine-superalloys':'কোনো আবরণ ধারণাগতভাবে উপযোগী হলেই Turbine-এ ব্যবহারের জন্য Qualified হয় না। ব্যবহারের পরিবেশ, Bond Coat, বারবার উত্তপ্ত ও শীতল করা, Oxidation ও ব্যর্থতা Mode একসঙ্গে বিবেচনা করতে হবে।',
    'perovskite-stability':'যন্ত্র সিমুলেশনের ফল ইনপুট চলক ও মডেল অনুমান-এর উপর অনেকখানি নির্ভর করে। সিমুলেশনে পাওয়া Efficiency-কে পরীক্ষার ফল হিসেবে উপস্থাপন করা যাবেন না।',
    'battery-electrode-ageing':'ব্যাটারি পরীক্ষায় সঞ্চিত বৈদ্যুতিক শক্তি ও সম্ভাব্য ঝুঁকিপূর্ণ রসায়ন থাকে। কেবল প্রশিক্ষিত তত্ত্বাবধান এবং অনুমোদিত গবেষণাগার নিরাপত্তা প্রক্রিয়া মেনে কাজ করতে হবে।',
    'semiconductor-defects':'DFT ত্রুটি হিসাব-এ চার্জ অবস্থা, Finite-আকার প্রভাব, রাসায়নিক Potential ও Exchange–correlation Functional-এর সীমাবদ্ধতা সতর্কভাবে বিবেচনা করতে হয়।',
    'implant-surface':'In-vitro ম্যাটেরিয়ালস প্রাথমিক বাছাই দিয়ে কোনো Implant-এর Clinical নিরাপত্তা বা শরীরে ব্যবহারের উপযুক্ততা প্রমাণ হয় না। জৈব পরীক্ষা, মানদণ্ড ও Regulatory Requirement-এর জন্য বিশেষজ্ঞের তত্ত্বাবধান প্রয়োজন।',
    'jute-composites':'Student প্রকল্পে তন্তু উৎস, প্রক্রিয়াকরণ, ম্যাট্রিক্স, তন্তু Fraction, নমুনা Preparation ও পরীক্ষা মানদণ্ড নির্দিষ্ট করতে হবে। Natural তন্তুর স্বাভাবিক বৈচিত্র্যও ফলে উল্লেখ করা জরুরি।',
    'coastal-corrosion':'স্থানীয় Coastal গবেষণাতে স্থান অনুমতি, সংস্পর্শ প্রকাশনার তথ্য, উপযুক্ত নিয়ন্ত্রণ ও বাস্তবসম্মত সময় প্রয়োজন। শুধু Location দেখে ক্ষয় আচরণ সম্পর্কে সিদ্ধান্ত দেওয়া যাবেন না।',
    'dft-discovery':'Calculated Total শক্তি কম হলেই কোনো ম্যাটেরিয়ালস সহজে Synthesize করা যাবেন, যন্ত্রে ভালো কাজ করবেন বা পরীক্ষায় Stable হবে,এমন প্রমাণ হয় না। তুলনাযোগ্য হিসাব এবং সম্পূর্ণ গণনাভিত্তিক Setting নথিবদ্ধ করতে হবে।'
  };

  function organiseNicheGuideSections(guide) {
    const grid=guide.querySelector('.rax-guide-grid');
    if (!grid) return;
    const blocks=[...grid.children];
    const beginner=blocks.filter(block=>block.classList.contains('rax-guide-beginner'));
    const advanced=blocks.filter(block=>!block.classList.contains('rax-guide-beginner'));
    if (!advanced.length) return;
    const details=document.createElement('details');
    details.className='rax-advanced-learning rax-niche-advanced';
    const summary=document.createElement('summary');
    summary.textContent=LANG('Explore detailed research guidance','বিস্তারিত গবেষণা নির্দেশিকা দেখুন');
    const body=document.createElement('div');
    body.className='rax-advanced-content rax-guide-advanced-grid';
    body.append(...advanced);
    details.append(summary,body);
    grid.replaceChildren(...beginner,details);
  }

  function renderNicheGuide(entry, options = {}) {
    const guide=$('raxNicheGuide');const family=entry.family;const featured=entry.featured;state.openNicheId=entry.id;
    const overview=featured?L(featured.overview):LANG(`This niche sits within ${family.en}. It focuses on ${entry.niche.en.toLowerCase()}, connecting the family's material systems with a specific property, mechanism or application. The exact scope must be narrowed to a defined material, variable, condition and measurable response.`,`${family.bn} ক্ষেত্রের মধ্যে এই Niche-টি অবস্থিত। এখানে ${entry.niche.bn} নিয়ে কাজ হয়; নির্দিষ্ট Material, Variable, Condition ও পরিমাপযোগ্য Response ঠিক করে Scope আরও সংকীর্ণ করতে হবে।`);
    const questions=featured?featured.questions:family.questions;
    const foundations=localizeGuideItems(entry,family,'foundations');
    const tools=localizeGuideItems(entry,family,'tools');
    const methods=(featured?featured.methods:family.methods).map(id=>methodById(id)).filter(Boolean);
    const specificNote=featured?(language==='bn'?(FEATURED_NOTE_BN[featured.id]||L(featured.note)):L(featured.note)):'';
    const keywords=featured?featured.keywords:[`${entry.niche.en} materials science review`,`\"${entry.niche.en}\" mechanism properties`,`\"${entry.niche.en}\" experimental characterization`,`\"${entry.niche.en}\" computational modelling`];
    const searchQuery=`\"${entry.niche.en}\" materials research`;
    const relatedContexts=featured?.relatedContexts || BASE.contexts.filter(context=>(family.contexts||[]).includes(context.id)).slice(0,4);
    const nicheProjectIdeas=featured?featured.questions.slice(0,3):family.questions;
    const courses=(family.courses||[]).map(code=>`<span>${esc(code)}</span>`).join('');
    const tips=featured?.customPassportNiche?null:J.familyGuideTips?.[family.id];
    const sourceLinks=(featured?.sources||[]).map(source=>`<li><a href="${esc(source.url)}" target="_blank" rel="noopener noreferrer">${esc(L(source.title))} ↗</a><small>${esc([source.type,source.year].filter(Boolean).join(' · '))}${source.doi?` · DOI: ${esc(source.doi)}`:''}</small><p>${esc(L(source.note))}</p></li>`).join('');
    const researchDirectionHtml=(featured?.researchDirections||[]).map(item=>`<li><b>${esc(item.status==='Established'?LANG('Established direction','প্রতিষ্ঠিত গবেষণার দিক'):LANG('Active research direction','সক্রিয় গবেষণার দিক'))}:</b> ${esc(L(item.text))}</li>`).join('');
    const extensionHtml=(featured?.possibleExtensions||[]).map(item=>`<li>${esc(L(item))}</li>`).join('');
    const gapHtml=(featured?.gapCandidates||[]).map(item=>`<li>${esc(L(item))}</li>`).join('');
    const materials=featured?.materials||[];
    guide.hidden=false;
    guide.innerHTML=`<div class="rax-guide-top"><button type="button" class="rax-back-scope" id="raxGuideBack">← ${esc(LANG('Back to previous page','আগের পাতায় ফিরুন'))}</button><span class="section-kicker">${esc(LANG('DETAILED NICHE EXPLORATION','নির্দিষ্ট গবেষণা বিশেষায়িত বিষয়ের বিস্তারিত'))}</span></div>
      <header class="rax-guide-hero"><div><span>${esc(featured?.customPassportNiche?LANG('ANSWER-LED RESEARCH SCOPE','উত্তরভিত্তিক গবেষণার পরিসর'):L(family))}</span><h3>${esc(L(entry.niche))}</h3><p>${esc(overview)}</p>${featured?.customPassportNiche?'':`<div class="rax-guide-tags">${family.tags.slice(0,6).map(tag=>`<i>${esc(tag.replace(/-/g,' '))}</i>`).join('')}</div>`}</div><div class="rax-guide-index">MI<br><b>360</b></div></header>
      <div class="rax-guide-disclaimer"><b>${esc(LANG('How to use this guide','এই নির্দেশিকা কীভাবে ব্যবহার করবেন'))}</b><p>${esc(LANG('This page is a structured entry point. It does not claim that the ideas below are novel, that a facility is available or that a research project is already feasible. Check current literature and discuss scope with a qualified supervisor.','এটি একটি গুছানো সূচনা। নিচের ধারণা-গুলো Novel, কোনো সুবিধা ব্যবহারযোগ্য বা প্রকল্প ইতোমধ্যে বাস্তবায়নযোগ্য,এমন দাবি করা হচ্ছে না। সাম্প্রতিক প্রকাশিত গবেষণা যাচাই করুন এবং যোগ্য তত্ত্বাবধায়কের সঙ্গে পরিসর নিয়ে আলোচনা করুন।'))}</p></div>
      ${featured?.status?`<div class="rax-guide-status"><b>${esc(LANG('Evidence and application status','ব্যবহার ও প্রমাণের অবস্থা'))}</b><p>${esc(L(featured.status))}</p></div>`:''}
      ${specificNote?`<aside class="rax-guide-note"><b>${esc(LANG('Important scope and safety note','গুরুত্বপূর্ণ সীমাবদ্ধতা ও নিরাপত্তা নোট'))}</b><p>${esc(specificNote)}</p></aside>`:''}
      <div class="rax-guide-grid">
        <section class="rax-guide-block rax-guide-beginner"><span class="section-kicker">${esc(LANG('01 / WHAT RESEARCHERS STUDY','০১ / এই বিশেষায়িত বিষয়ে কী নিয়ে গবেষণা হয়'))}</span><h4>${esc(LANG('What is happening in this niche?','এই বিশেষায়িত বিষয়ে কী নিয়ে গবেষণা হয়?'))}</h4><p>${esc(L(featured?.definition||family.desc))}</p><ul>${(featured?.customPassportNiche?[entry]:familyNicheEntries(family).slice(0,12)).map(n=>`<li>${esc(L(n.niche))}</li>`).join('')}</ul></section>
        <section class="rax-guide-block rax-guide-beginner"><span class="section-kicker">${esc(LANG('02 / QUESTIONS TO EXPLORE','০২ / অনুসন্ধানের গবেষণার প্রশ্ন'))}</span><h4>${esc(LANG('Examples of research questions','সম্ভাব্য গবেষণার প্রশ্নের উদাহরণ'))}</h4><ul>${questions.map(q=>`<li>${esc(L(q))}</li>`).join('')}</ul></section>
        ${materials.length?`<section class="rax-guide-block rax-guide-wide rax-guide-beginner"><span class="section-kicker">${esc(LANG('03 / MATERIALS IN THIS NICHE','০৩ / এই বিশেষায়িত বিষয়ের ম্যাটেরিয়ালস'))}</span><h4>${esc(LANG('Which materials are relevant?','কোন কোন ম্যাটেরিয়ালস প্রাসঙ্গিক?'))}</h4><div class="rax-material-table">${materials.map(material=>`<article><b>${esc(L(material.name))}</b><p>${esc(L(material.role))}</p><small>${esc(L(material.maturity))}</small></article>`).join('')}</div></section>`:''}
        ${featured?.currentResearch?`<section class="rax-guide-block rax-guide-wide"><span class="section-kicker">${esc(LANG('CURRENT RESEARCH LANDSCAPE','বর্তমান গবেষণার ধারা'))}</span><h4>${esc(LANG('What are researchers investigating now?','গবেষকেরা বর্তমানে কী অনুসন্ধান করছেন?'))}</h4><p>${esc(L(featured.currentResearch))}</p></section>`:''}
        ${researchDirectionHtml?`<section class="rax-guide-block rax-guide-wide"><span class="section-kicker">ESTABLISHED AND ACTIVE DIRECTIONS</span><h4>${esc(LANG('Which research directions are established or actively developing?','কোন গবেষণার দিকগুলো প্রতিষ্ঠিত এবং কোনগুলোতে সক্রিয়ভাবে কাজ হচ্ছে?'))}</h4><ul>${researchDirectionHtml}</ul></section>`:''}
        ${extensionHtml?`<section class="rax-guide-block"><span class="section-kicker">POSSIBLE RESEARCH EXTENSIONS</span><h4>${esc(LANG('What could be explored next?','এরপর কী অনুসন্ধান করা যেতে পারে?'))}</h4><p>${esc(LANG('These are plausible extensions of existing work, not claims of novelty. Check recent papers before selecting one.','এগুলো বিদ্যমান গবেষণার সম্ভাব্য সম্প্রসারণ; Novelty-এর দাবি নয়। একটি বেছে নেওয়ার আগে সাম্প্রতিক গবেষণাপত্র যাচাই করুন।'))}</p><ul>${extensionHtml}</ul></section>`:''}
        ${gapHtml?`<section class="rax-guide-block"><span class="section-kicker">GAP CANDIDATES TO VERIFY</span><h4>${esc(LANG('Which questions deserve a closer literature check?','কোন প্রশ্নগুলোর জন্য আরও গভীর প্রকাশিত গবেষণা যাচাই প্রয়োজন?'))}</h4><p>${esc(LANG('A gap candidate becomes a defensible research gap only after a systematic search establishes what has and has not been answered.','পদ্ধতিগত অনুসন্ধানে কী উত্তর দেওয়া হয়েছে এবং কী হয়নি তা যাচাই হলেই ঘাটতি সম্ভাব্য গ্রহণযোগ্য গবেষণায় অনিষ্পন্ন প্রশ্ন হতে পারে।'))}</p><ul>${gapHtml}</ul></section>`:''}
        <section class="rax-guide-block"><span class="section-kicker">${esc(LANG('04 / FOUNDATION','০৪ / প্রয়োজনীয় মৌলিক জ্ঞান'))}</span><h4>${esc(LANG('What should you learn first?','প্রথমে কী কী শিখতে হবে?'))}</h4><ol>${foundations.map(text=>`<li>${esc(text)}</li>`).join('')}</ol><p class="rax-guide-small">${esc(LANG('Start with fundamentals. Advanced papers become easier when the terms, mechanisms and measurements are familiar.','মৌলিক ধারণা দিয়ে শুরু করুন। পরিভাষা, কার্যপ্রক্রিয়া ও পরিমাপ পরিচিত হলে উন্নত গবেষণাপত্র বোঝা সহজ হবে।'))}</p></section>
        <section class="rax-guide-block"><span class="section-kicker">${esc(LANG('05 / METHODS AND TOOLS','০৫ / গবেষণাপদ্ধতি ও সরঞ্জাম'))}</span><h4>${esc(LANG('How might this be investigated?','কীভাবে এই বিষয় অনুসন্ধান করা যায়?'))}</h4><div class="rax-guide-method-pills">${methods.map(m=>`<span>${esc(methodLabel(m))}</span>`).join('')}</div><ul>${tools.map(tool=>`<li>${esc(tool)}</li>`).join('')}</ul></section>
        ${featured?.variables?`<section class="rax-guide-block"><span class="section-kicker">${esc(LANG('KEEP THE SCOPE MANAGEABLE','গবেষণার পরিসর বাস্তবসম্মত রাখুন'))}</span><h4>${esc(LANG('What should you define first?','শুরুতে কী কী নির্দিষ্ট করবেন?'))}</h4><p>${esc(L(featured.variables))}</p></section>`:''}
        ${featured?.limits?`<section class="rax-guide-block"><span class="section-kicker">${esc(LANG('LIMITATIONS AND TRADE-OFFS','সীমাবদ্ধতা ও সুবিধা ও সীমাবদ্ধতা'))}</span><h4>${esc(LANG('What should you be careful about?','কোন বিষয়ে সতর্ক থাকতে হবে?'))}</h4><p>${esc(L(featured.limits))}</p></section>`:''}
        ${featured?.feasibility?`<section class="rax-guide-block rax-guide-beginner"><span class="section-kicker">BEGINNER FEASIBILITY</span><h4>${esc(LANG('What is a realistic way to begin?','বাস্তবসম্মতভাবে কীভাবে শুরু করা যায়?'))}</h4><p>${esc(L(featured.feasibility))}</p></section>`:''}
        ${featured?.safety?`<section class="rax-guide-block"><span class="section-kicker">SAFETY AND ACCESS</span><h4>${esc(LANG('What requires supervision or special facilities?','কোন কাজের জন্য তত্ত্বাবধান বা বিশেষ সুবিধা প্রয়োজন?'))}</h4><p>${esc(L(featured.safety))}</p></section>`:''}
        ${tips?`<section class="rax-guide-block rax-guide-beginner"><span class="section-kicker">${esc(LANG('A PRACTICAL FIRST SCOPE','বাস্তবসম্মত প্রথম পরিসর'))}</span><h4>${esc(LANG('How can a beginner narrow this topic?','একজন শিক্ষানবিশ কীভাবে বিষয়টি ছোট করে শুরু করবেন?'))}</h4><p>${esc(L(tips.focus))}</p><p><b>${esc(LANG('Useful measurements: ','প্রাসঙ্গিক পরিমাপ: '))}</b>${esc(L(tips.measure))}</p><p><b>${esc(LANG('A manageable first step: ','শুরুর উপযোগী ছোট কাজ: '))}</b>${esc(L(tips.starter))}</p><p class="rax-guide-small"><b>${esc(LANG('Keep in mind: ','মনে রাখবে: '))}</b>${esc(L(tips.caution))}</p></section>`:''}
        <section class="rax-guide-block"><span class="section-kicker">${esc(LANG('06 / IDEAS TO DISCUSS','০৬ / আলোচনার সম্ভাব্য গবেষণার ধারণা'))}</span><h4>${esc(LANG('Possible first project directions','প্রথম প্রকল্পের সম্ভাব্য দিক'))}</h4><p>${esc(LANG('These are starting questions or small-scope project directions,not verified gaps. Refine them after comparing recent papers and checking method access.','এগুলো প্রাথমিক প্রশ্ন বা ছোট পরিসরের প্রকল্প দিক,যাচাইকৃত ঘাটতি নয়। সাম্প্রতিক গবেষণাপত্র তুলনা ও পদ্ধতি প্রবেশাধিকার যাচাই করে এগুলো Refinement করুন।'))}</p><ul>${nicheProjectIdeas.map(q=>`<li>${esc(L(q))}</li>`).join('')}</ul>${featured?.starter?`<p><b>${esc(LANG('Beginner-friendly starting point: ','শিক্ষানবিশের জন্য সূচনা: '))}</b>${esc(L(featured.starter))}</p>`:''}</section>
        <section class="rax-guide-block"><span class="section-kicker">${esc(LANG('07 / SEARCH THE LITERATURE','০৭ / গবেষণা প্রকাশিত গবেষণা খোঁজা'))}</span><h4>${esc(LANG('Ready-to-use search keywords','সরাসরি ব্যবহারযোগ্য অনুসন্ধান মূল শব্দ'))}</h4><div class="rax-keyword-list">${keywords.map(keyword=>`<div><code>${esc(keyword)}</code><button type="button" data-rax-copy-keyword="${esc(keyword)}">${esc(LANG('Copy','কপি'))}</button><a href="${queryUrl(keyword,5)}" target="_blank" rel="noopener noreferrer">${esc(LANG('Search ↗','Search ↗'))}</a></div>`).join('')}</div><div class="rax-literature-actions"><a target="_blank" rel="noopener noreferrer" href="${queryUrl(searchQuery,5)}">Google Scholar ↗</a><a target="_blank" rel="noopener noreferrer" href="https://www.semanticscholar.org/search?q=${encodeURIComponent(searchQuery)}">Semantic Scholar ↗</a><a target="_blank" rel="noopener noreferrer" href="https://search.crossref.org/?q=${encodeURIComponent(entry.niche.en)}">Crossref ↗</a></div></section>
        <section class="rax-guide-block"><span class="section-kicker">${esc(LANG('08 / RELATED LEARNING','০৮ / প্রাসঙ্গিক শেখার বিষয়'))}</span><h4>${esc(LANG('Relevant MME courses','প্রাসঙ্গিক MME পাঠ্যক্রম'))}</h4><div class="rax-guide-course-tags">${courses||`<span>${esc(LANG('MME fundamentals','MME-এর মৌলিক বিষয়'))}</span>`}</div><p>${esc(LANG('Review the relevant course fundamentals, then move to specialist papers and methods.','প্রাসঙ্গিক পাঠ্যক্রম-এর মৌলিক বিষয়গুলো সংশোধন করে Specialist গবেষণাপত্র ও পদ্ধতিতে এগিয়ে যান।'))}</p></section>
        <section class="rax-guide-block"><span class="section-kicker">${esc(LANG('09 / LOCAL CONNECTIONS','০৯ / বাংলাদেশের প্রেক্ষাপট'))}</span><h4>${esc(LANG('Possible Bangladesh context','বাংলাদেশের সম্ভাব্য প্রেক্ষাপট'))}</h4>${relatedContexts.length?`<ul>${relatedContexts.map(c=>`<li>${esc(L(c))}</li>`).join('')}</ul>`:`<p>${esc(LANG('A Bangladesh-specific project may be possible, but identify the exact local problem and verify access, permissions and evidence first.','বাংলাদেশের প্রেক্ষাপটে প্রকল্প সম্ভব হতে পারে; তবে নির্দিষ্ট স্থানীয় সমস্যা চিহ্নিত করে প্রবেশাধিকার, অনুমতি ও প্রমাণ আগে যাচাই করুন।'))}</p>`}</section>
        ${sourceLinks?`<section class="rax-guide-block rax-guide-wide"><span class="section-kicker">VERIFIED STARTING REFERENCES</span><h4>${esc(LANG('Selected primary, review and standards resources','নির্বাচিত প্রাথমিক, পর্যালোচনা ও মানদণ্ড প্রয়োজনীয় ম্যাটেরিয়ালস'))}</h4><ul class="rax-guide-sources">${sourceLinks}</ul>${featured?.evidencePolicy?`<p class="rax-guide-small">${esc(L(featured.evidencePolicy))}</p>`:''}${featured?.literatureReviewDate?`<p class="rax-guide-small">${esc(LANG('Literature scan checked: ','প্রকাশিত গবেষণা Scan যাচাই: '))}${esc(featured.literatureReviewDate)}</p>`:''}</section>`:''}
      </div>
      <div class="rax-guide-footer"><div><b>${esc(LANG('Take this niche into your Research Passport','এই বিশেষায়িত বিষয়-টি গবেষণার পরিচিতিতে যোগ করুন'))}</b><p>${esc(LANG('Keep it as a direction to explore, then compare feasibility and alternatives.','এটিকে অনুসন্ধানের দিক হিসেবে রাখুন; এরপর বাস্তবায়নের সম্ভাবনা ও বিকল্পের সঙ্গে তুলনা করুন।'))}</p></div><button type="button" class="button button-primary button-small" id="raxAddNichePassport">${esc(LANG('Add to my Passport ↗','আমার গবেষণার পরিচিতিতে যোগ করুন ↗'))}</button></div><div class="rax-guide-bottom-back"><button type="button" class="rax-back-scope" id="raxGuideBottomBack">← ${esc(LANG('Back to previous page','আগের পাতায় ফিরুন'))}</button></div>`;
    organiseNicheGuideSections(guide);
    if(options.scroll!==false)guide.scrollIntoView({behavior:'smooth',block:'start'});
    $('raxGuideBack').addEventListener('click',goBackWithinArena);
    $('raxGuideBottomBack').addEventListener('click',goBackWithinArena);
    guide.querySelectorAll('[data-rax-copy-keyword]').forEach(button=>button.addEventListener('click',async()=>{
      const value=button.dataset.raxCopyKeyword;
      try{await navigator.clipboard.writeText(value);button.textContent=LANG('Copied','কপি হয়েছে');}
      catch(_){
        const area=document.createElement('textarea');area.value=value;root.append(area);area.select();
        let copied=false;
        try{copied=Boolean(document.execCommand?.('copy'));}catch(_){}finally{area.remove();}
        button.textContent=copied?LANG('Copied','কপি হয়েছে'):LANG('Select text to copy','লেখা নির্বাচন করে কপি করুন');
      }
    }));
    $('raxAddNichePassport').addEventListener('click',()=>{
      const anchor=allNiches().find(n=>entry.id===n.id||entry.id===n.id+'-mechanism-lens'||entry.id===n.id+'-performance-lens');
      setPin(entry.id,anchor?.id||null);
      goTab('passport');
    });
  }
  function initScopeControls() {
    root.querySelectorAll('[data-rax-scope-mode]').forEach(button=>button.addEventListener('click',()=>{
      state.scopeMode=button.dataset.raxScopeMode;root.querySelectorAll('[data-rax-scope-mode]').forEach(b=>b.classList.toggle('active',b===button));renderScopeResults();
    }));
    $('raxScopeSearch').addEventListener('input',event=>{state.scopeSearch=event.target.value;renderScopeResults();});
  }

  /* ----------------------- METHODS / LEARNING ---------------------------- */
  function renderMethods() {
    $('raxMethodsGrid').innerHTML=BASE.methods.map((method,index)=>{
      const detail=J.methodsDetail[method.id]||{en:L(method.desc),bn:L(method.desc),tools:''};
      const related=BASE.families.filter(f=>f.methods.includes(method.id)).slice(0,4);
      return `<article class="rax-method-card"><span>${esc(LANG(`METHOD 0${index+1}`,`পদ্ধতি ০${String(index+1).replace(/\d/g,n=>'০১২৩৪৫৬৭৮৯'[n])}`))}</span><h4>${esc(L(method))}</h4><p>${esc(L(method.desc))}</p><div class="rax-method-explainer"><b>${esc(LANG('What researchers do','গবেষকেরা কী করেন'))}</b><p>${esc(L(detail))}</p></div><div class="rax-method-tools"><b>${esc(LANG('Typical tools or resources','কাজে লাগবে'))}</b><p>${esc(language==='bn'?(METHOD_TOOLS_BN[method.id]||detail.tools):detail.tools)}</p></div><small>${esc(LANG('Related families: ','সংশ্লিষ্ট শাখা: '))}${related.map(f=>esc(L(f))).join(' · ')}</small></article>`;
    }).join('');
  }
  function renderLaunchpadPracticalGuideHtml() {
    const tr=(en,bn)=>language==='bn'?bn:en;
    const steps=[
      {title:tr('Begin with a question that matters to you','নিজের আগ্রহের প্রশ্ন দিয়ে শুরু করুন'),core:tr('Start with a question that genuinely holds your attention. Follow that curiosity before choosing an advanced-sounding topic.','পরিচিত কোনো ঘটনায় কী আপনাকে ভাবায়? যে প্রশ্নের উত্তর সত্যিই জানতে চান, সেটিই বেছে নিন।'),tip:tr('Write down three things you noticed recently. Turn each into a why, how or what-if question. Circle the one you would still want to investigate after reading about it for a week.','চারপাশে দেখা তিনটি ঘটনা লিখুন। প্রতিটির পাশে লিখুন, কী দেখেছেন আর কীভাবে তার কারণ খুঁজবেন।')},
      {title:tr('Narrow the topic until it can be investigated','প্রশ্নটিকে পরীক্ষার উপযোগী করুন'),core:tr('Narrow the field step by step: application → material → property or failure → measurable question.','বড় বিষয় থেকে একটি ম্যাটেরিয়ালস বাছুন। কোন শর্ত বদলাবেন আর কী মাপবেন স্থির করুন।'),tip:tr('Name the service environment, the material, the behaviour you care about and the measurement that could show it. Avoid questions that ask whether something is simply better without defining better.','ব্যবহারের পরিবেশ, তুলনার নমুনা ও ফল মাপার একক নির্দিষ্ট করুন।')},
      {title:tr('Read papers in a purposeful order','উদ্দেশ্য নিয়ে গবেষণাপত্র পড়ুন'),core:tr('Read papers strategically: begin with the title and abstract; if relevant, read the conclusion and limitations; then study methods, results, figures and references in depth.','প্রথমে শিরোনাম ও সারসংক্ষেপ পড়ুন। এরপর চিত্র, সারণি, পদ্ধতি আর সীমাবদ্ধতা দেখুন।'),tip:tr('For each paper, record the research question, material, method, test conditions, main result and limitation. Read figures with their captions and check whether the conclusion is supported by the data.','প্রতি লেখার প্রশ্ন, নমুনা, পদ্ধতি, মূল ফল ও অমীমাংসিত বিষয় নোট করুন।')},
      {title:tr('Map the field, then verify the evidence','আগের কাজের চিত্র তৈরি করুন, তারপর প্রমাণ যাচাই করুন'),core:tr('Use review papers to map a field, then verify key claims in recent primary research papers. Track methods, test conditions, disagreements and limitations.','পর্যালোচনা প্রবন্ধে ক্ষেত্রটি চিনুন। নির্দিষ্ট দাবির পক্ষে প্রমাণ দেখতে মূল গবেষণায় ফিরে যান।'),tip:tr('Use a review to learn the vocabulary and major debates. Follow its references to original studies, then check whether newer papers confirm, refine or challenge those findings.','পরিভাষা শিখে একই প্রশ্নের ওপর কয়েকটি মূল গবেষণাপত্রের ফল তুলনা করুন।')},
      {title:tr('Treat a research gap as a claim to test','কী জানা বাকি তা যাচাই করুন'),core:tr('A research gap is not simply a topic with few search results. Check whether the question is unanswered, poorly measured, inconsistent, outdated or not tested under a relevant condition. Verify novelty before claiming it.','আপনি উত্তর খুঁজে পাননি বলেই প্রশ্নটি নতুন, এমন সিদ্ধান্তে পৌঁছাবেন না।'),tip:tr('Search alternative terms and related materials. Compare the closest studies and write exactly what remains unknown, for whom or under which conditions. Ask a supervisor to challenge the gap statement.','অন্য পরিভাষা ও কাছাকাছি বিষয় দিয়েও খুঁজুন। সাম্প্রতিক গবেষণা ও বিপরীত ফল খেয়াল করুন।')},
      {title:tr('Use AI as an assistant, never as the authority','এআইয়ের পরামর্শ নিন, তথ্য নিজে যাচাই করুন'),core:tr('Use AI as an assistant for explanations, literature organisation, coding ideas and critique, not as an authority. Open and verify every cited paper, calculation, dataset and code output. Never invent references or accept an AI-generated gap without checking the literature.','কঠিন ধারণার সহজ ব্যাখ্যা, খোঁজার শব্দ ও নোটের কাঠামো পেতে এআই কাজে লাগে।'),tip:tr('Ask the tool to show uncertainty, assumptions and sources. Verify important claims in original sources and reproduce important calculations or code results independently.','কোন অংশ অনিশ্চিত তা জিজ্ঞেস করুন। প্রতিটি তথ্যসূত্র, হিসাব ও সিদ্ধান্ত মূল উৎসে মিলিয়ে নিন।')},
      {title:tr('Choose tools that support a clear task','কাজ বুঝে সরঞ্জাম বাছুন'),core:tr('Tools such as NotebookLM can help organise a selected source collection; assistants such as Claude or Gemini may help critique an outline or draft/debug code when used carefully. Your research question, evidence checks and scientific decisions remain your responsibility.','নিজের সংগ্রহের লেখা গোছাতে NotebookLM কাজে লাগতে পারে। অন্য সরঞ্জাম দিয়ে খোঁজাখুঁজি বা কোডের ভুল শনাক্ত করতে পারেন।'),tip:tr('Choose one tool for one defined task. Keep a record of which sources or files you supplied, what the tool returned and what you independently accepted, changed or rejected.','একটি নির্দিষ্ট কাজে একটি সরঞ্জাম বাছুন। ফলটি কীভাবে যাচাই করবেন, আগে ঠিক করুন।')},
      {title:tr('Learn independently and approach a supervisor prepared','নিজে শিখুন, প্রস্তুতি নিয়ে শিক্ষকের কাছে যান'),core:tr('Study independently through papers, textbooks, trusted websites, courses and tutorials. Approach a faculty member or potential supervisor with a focused question, a short literature map, a possible method and an honest list of constraints. Ask earlier when safety, ethics, permissions or facility access require it.','গবেষণাপত্র, উন্মুক্ত পাঠ ও ছোট অনুশীলন দিয়ে নিজের ভিত্তি গড়ুন। তারপর নির্দিষ্ট প্রশ্ন নিয়ে শিক্ষকের সঙ্গে কথা বলুন।'),tip:tr('Prepare a one-page concept note: problem, why it matters, what is known, what is uncertain, a possible method, required facilities, estimated time and risks.','এক পাতায় প্রশ্ন, আগের কাজ, প্রস্তাবিত পদ্ধতি, প্রয়োজনীয় সুবিধা আর সম্ভাব্য সময় লিখুন।')},
      {title:tr('Work steadily and report honestly','নিয়মিত কাজ করুন, ফল সততার সঙ্গে জানান'),core:tr('Research is a marathon, not a sprint. Keep careful notes, repeat important measurements, report negative results honestly and work consistently.','গবেষণায় সময় লাগে। ছোট লক্ষ্য ঠিক করুন এবং প্রত্যাশার সঙ্গে না মিললেও ফল নথিভুক্ত করুন।'),tip:tr('Keep dated lab or analysis notes, preserve raw files, record changes to methods and save unsuccessful trials. A result that does not support the hypothesis is still evidence.','তারিখসহ নোট রাখুন। মূল উপাত্ত, ব্যর্থ চেষ্টা, কোডের সংস্করণ ও সিদ্ধান্তের কারণ সংরক্ষণ করুন।')},
      {title:tr('Choose a suitable journal and check its submission requirements','উপযুক্ত সাময়িকী বেছে নির্দেশনা পড়ুন'),core:tr('Before submitting, shortlist journals that publish work in your subject area. Check each journal’s Aims & Scope and confirm that your paper fits its audience and accepted article types. Read the current Author Guidelines rather than relying on another paper as a template.','জমা দেওয়ার আগে বিষয়সীমা, পাঠক, সাম্প্রতিক প্রবন্ধ, প্রকাশনা খরচ ও মূল্যায়নের নিয়ম মিলিয়ে দেখুন।'),tip:tr('Check the required manuscript structure and section order, reference and citation style, title page, abstract format, word limits, figure and table specifications, supplementary files, data-availability and ethics statements, declarations, and submission format. Use the journal’s own checklist before uploading the final manuscript.','পাণ্ডুলিপির কাঠামো, শব্দসীমা, চিত্র, তথ্যসূত্র, নৈতিক ঘোষণা ও সম্পূরক ফাইল যাচাই করুন।')}
    ];
    return `<section class="rax-practical-guide"><div class="rax-practical-heading"><span class="section-kicker">05 / PRACTICAL RESEARCH PLAYBOOK</span><h3>${esc(tr('A practical guide for your first research steps','প্রথম গবেষণার ব্যবহারিক নির্দেশিকা'))}</h3><p>${esc(tr('A clear, repeatable route from curiosity to a focused and feasible first project. Keep the scientific question yours, use evidence at every step and make progress one decision at a time.','কৌতূহল থেকে বাস্তবসম্মত পরিকল্পনা পর্যন্ত ধাপে ধাপে এগিয়ে যান।'))}</p></div><div class="rax-practical-route"><div><b>01</b><span>${esc(tr('Curiosity','কৌতূহল'))}</span></div><i>›</i><div><b>02</b><span>${esc(tr('Focused question','সুনির্দিষ্ট প্রশ্ন'))}</span></div><i>›</i><div><b>03</b><span>${esc(tr('Literature map','আগের কাজের মানচিত্র'))}</span></div><i>›</i><div><b>04</b><span>${esc(tr('Method and evidence','পদ্ধতি ও প্রমাণ'))}</span></div><i>›</i><div><b>05</b><span>${esc(tr('Feasible plan','বাস্তবসম্মত পরিকল্পনা'))}</span></div></div><div class="rax-practical-step-grid">${steps.map((item,index)=>`<article class="rax-practical-step"><div class="rax-practical-step-top"><span>${String(index+1).padStart(2,'0')}</span><h4>${esc(item.title)}</h4></div><p class="rax-practical-core">${esc(item.core)}</p><div class="rax-practical-tip"><b>${esc(tr('Put it into practice','নিজে চেষ্টা করুন'))}</b><p>${esc(item.tip)}</p></div></article>`).join('')}</div><section class="rax-scholar-guide" aria-label="Google Scholar search resources"><div class="rax-scholar-resource-links"><a href="https://scholar.google.com/intl/en/scholar/help.html" target="_blank" rel="noopener noreferrer">Google Scholar Help ↗</a><a href="https://researchguides.njit.edu/GS/searchtips" target="_blank" rel="noopener noreferrer">NJIT Google Scholar Search Tips ↗</a></div></section><div class="rax-practical-supervisor"><b>${esc(tr('Before you contact a supervisor','তত্ত্বাবধায়কের সঙ্গে যোগাযোগের আগে'))}</b><p>${esc(tr('Prepare a focused question, a short literature map, a possible method and an honest list of constraints. Explain what you know, what remains uncertain and what you hope to test. Ask earlier when safety, ethics, permissions or facility access require it.','একটি সুনির্দিষ্ট প্রশ্ন, আগের কাজের সংক্ষিপ্ত বিবরণ আর নিজের সামর্থ্য অনুযায়ী একটি পরিকল্পনা তৈরি রাখুন।'))}</p></div></section>`;
  }

  function renderEthicalAIHtml() {
    const tr=(en,bn)=>language==='bn'?bn:en;
    const sections=[
      {title:tr('1. Start with the right principle','১. আগে নীতিমালা জানুন'),intro:tr('AI is a support tool. It does not become the researcher, author, source of truth or owner of scientific responsibility.','এআই সহায়তা করতে পারে। গবেষণার দায় আপনারই।'),bullets:[tr('Use AI to clarify, organise, test and improve your work. Keep the research question, interpretation and final decisions under human control.','কোনো ধারণা বুঝতে, নোট গোছাতে বা নিজের যুক্তির দুর্বলতা খুঁজতে এআই ব্যবহার করুন।'),tr('Check your university, funder, laboratory and target journal policies before using AI for a research task. Requirements can differ by institution and publication.','বিশ্ববিদ্যালয়, অর্থদাতা, গবেষণাগার ও সাময়িকীর নিয়ম মিলিয়ে নিন। নিয়ম আলাদা হলে আগে অনুমতি নিন।'),tr('Never present AI-generated text, analysis, code or ideas as verified work until you have checked them yourself.','নিজে যাচাই না করে এআইয়ের লেখা, বিশ্লেষণ, কোড বা ধারণাকে যাচাই করা কাজ বলে উপস্থাপন করবেন না।')]},
      {title:tr('2. Research questions and study planning','২. গবেষণার প্রশ্ন ও পরিকল্পনা'),intro:tr('AI can help you explore possibilities and make a plan more precise.','একটি সমস্যা নিয়ে একাধিক পথে ভাবতে এআই সাহায্য করতে পারে।'),bullets:[tr('Ask for alternative ways to frame a question, define terms, identify variables or compare possible scopes.','একই প্রশ্ন আর কীভাবে করা যায়, কোন চলক মাপতে হবে এবং পরিসর কতটা রাখা যায়, তা জিজ্ঞেস করুন।'),tr('Ask it to challenge assumptions, list confounding factors, identify missing controls and suggest feasibility questions.','আপনার অনুমান কোথায় ভুল হতে পারে, আর কোন কারণ ফলকে প্রভাবিত করতে পারে বা কোন তুলনাটি বাদ পড়েছে, তা জানতে চান।'),tr('Treat suggested hypotheses and research gaps as candidates. Confirm them through a systematic literature search and discussion with a supervisor.','প্রস্তাবিত ব্যাখ্যা ও অনিষ্পন্ন প্রশ্ন আগের গবেষণা এবং বাস্তব প্রমাণের সঙ্গে মিলিয়ে দেখুন।')]},
      {title:tr('3. Literature search, reading and synthesis','৩. গবেষণাপত্র খোঁজা, পড়া ও মিলিয়ে দেখা'),intro:tr('Use AI to navigate literature more efficiently, not to replace reading the original papers.','প্রাসঙ্গিক লেখা খুঁজতে এআই কাজে লাগান। মূল গবেষণাপত্র নিজে পড়ুন।'),bullets:[tr('Generate synonyms, keywords, Boolean search strings, inclusion criteria and questions to ask while reading.','সমার্থক শব্দ, অনুসন্ধানের মূল শব্দ আর AND, OR দিয়ে সাজানো অনুসন্ধানের প্রস্তাব চান।'),tr('Request structured summaries that separate the authors’ claims, methods, evidence, limitations and your own questions.','পড়ার অনুমতি আছে এমন লেখা থেকে প্রশ্ন, পদ্ধতি, ফল ও সীমাবদ্ধতা আলাদা করে সাজাতে বলুন।'),tr('Open the original paper and verify every quotation, number, method, DOI and reference. AI may invent or misattribute citations.','মূল লেখার সারণি, চিত্র, পদ্ধতি ও উপসংহারের সঙ্গে সারাংশ মিলিয়ে নিন।'),tr('Do not cite an AI summary when the underlying paper is the source of the claim. Cite and read the original source.','এআইয়ের সারাংশকে তথ্যসূত্র হিসেবে ব্যবহার করবেন না। মূল গবেষণাপত্রের তথ্য দিন।')]},
      {title:tr('4. Data curation and data management','৪. উপাত্ত গোছানো ও পরিষ্কার করা'),intro:tr('AI can suggest ways to organise, inspect and document data. It must not silently change the evidence.','কোথায় অসংগতি থাকতে পারে তা এআই দেখিয়ে দিতে পারে। সংশোধনের সিদ্ধান্ত নেবেন আপনি।'),bullets:[tr('Use AI to propose a data dictionary, consistent variable names, units, metadata fields, file naming rules and folder structures.','প্রতিটি কলামের নাম, একক ও অর্থসহ একটি তালিকা তৈরির প্রস্তাব চান।'),tr('Ask for code to detect duplicates, missing values, outliers, inconsistent units, impossible ranges and formatting errors. Review every flagged record before deciding what to do.','ফাঁকা ঘর, একই সারির পুনরাবৃত্তি, এককের অমিল ও অস্বাভাবিক মান শনাক্ত করার কোড চাইতে পারেন।'),tr('Keep raw data unchanged. Store cleaned data separately and document every transformation, exclusion, imputation, correction and reason in a reproducible log.','মূল উপাত্ত অক্ষত রাখুন। কী বদলালেন এবং কেন বদলালেন লিখে রাখুন।'),tr('Never ask AI to fill missing experimental values as if they were measured. Any imputed or synthetic values must be methodologically justified and clearly labelled.','অনুপস্থিত পরিমাপ বানিয়ে দিতে বলবেন না। অনুমানভিত্তিক মান ব্যবহার করলে পদ্ধতি ও অনিশ্চয়তা স্পষ্ট করুন।'),tr('Check consent, permissions, anonymisation and data-sharing restrictions before uploading datasets. Do not put identifiable, confidential, proprietary or sensitive data into a public AI service without explicit authorisation.','উপাত্ত ব্যবহারের সম্মতি, অনুমতি ও গোপনীয়তার শর্ত যাচাই করুন।')]},
      {title:tr('5. Code writing, debugging and computational work','৫. কোড লেখা, ত্রুটি খোঁজা ও গণনা'),intro:tr('AI can accelerate coding, but code that runs is not automatically correct.','কোড চললেই যে হিসাব ঠিক, তা ধরে নেবেন না।'),bullets:[tr('Describe the input data, expected output, units, assumptions, software version and edge cases before asking for code.','ইনপুট, প্রত্যাশিত ফল, একক, অনুমান, সফটওয়্যারের সংস্করণ ও ব্যতিক্রমী পরিস্থিতি বুঝিয়ে বলুন।'),tr('Ask for readable code with comments, functions, error handling and small tests. Request an explanation of each major step.','সহজে পড়া যায় এমন কোড চান। প্রতিটি অংশ কী করে এবং ভুল ইনপুট পেলে কী হয় তা বুঝে নিন।'),tr('Run the code on a small known example and compare results with a hand calculation, trusted software or independent implementation.','আগে এমন ছোট উদাহরণ চালান যার ফল হাতে হিসাব করে বা নির্ভরযোগ্য উদাহরণ থেকে মেলানো যায়।'),tr('Check units, boundary conditions, numerical stability, convergence, random seeds, dependencies and software licences.','একক, সীমানার শর্ত, অভিসরণ, দৈবসংখ্যার বীজ ও প্রয়োজনীয় প্যাকেজের সংস্করণ যাচাই করুন।'),tr('Review code for security, unsafe file operations, data leakage and hidden network access. Save the final code, environment and execution log.','অজানা কোড চালানোর আগে দেখুন তা ফাইল মুছে ফেলে কি না, বাইরে তথ্য পাঠায় কি না অথবা অপ্রয়োজনীয় অনুমতি চায় কি না।')]},
      {title:tr('6. Statistics, modelling and interpretation','৬. পরিসংখ্যান, মডেল ও যুক্তি'),intro:tr('Use AI as a second pair of eyes for analytical reasoning, not as a substitute for statistical judgement.','বিশ্লেষণটি অন্য দৃষ্টিকোণ থেকে যাচাই করতে এআই ব্যবহার করুন।'),bullets:[tr('Ask it to explain candidate tests, model assumptions, effect sizes, confidence intervals, uncertainty and validation strategies.','সম্ভাব্য পদ্ধতিগুলোর অনুমান, অনিশ্চয়তা ও আস্থার ব্যবধান ব্যাখ্যা করতে বলুন।'),tr('Check whether the selected method matches the study design, sample size, data distribution and measurement scale.','উপাত্তের ধরন, বণ্টন, নমুনার আকার ও পরীক্ষার পরিকল্পনার সঙ্গে পদ্ধতি মেলে কি না দেখুন।'),tr('Do not select a statistical test only because AI recommends it. Confirm with a qualified statistician or supervisor when the choice affects the conclusion.','পছন্দমতো ফল পাওয়ার জন্য পরিসংখ্যানের পদ্ধতি বাছবেন না। প্রয়োজনে পরিসংখ্যানবিদের পরামর্শ নিন।'),tr('Report uncertainty, negative results, exclusions and sensitivity checks. Do not overstate correlation as causation.','ফলের অনিশ্চয়তা ও সীমাবদ্ধতা লিখুন। দুটি রাশি একসঙ্গে বদলালেই একটি অন্যটির কারণ হয়ে যায় না।')]},
      {title:tr('7. Figures, images and scientific visualisation','৭. চিত্র, ছবি ও লেখচিত্র'),intro:tr('AI can help improve presentation, but it must never fabricate or distort research evidence.','উপাত্তের অর্থ অক্ষুণ্ণ রেখে উপস্থাপনা পরিষ্কার করতে এআইয়ের পরামর্শ নিতে পারেন।'),bullets:[tr('Use AI to suggest chart types, improve labels, write plotting code or make a workflow diagram. Verify that the visual faithfully represents the underlying data.','কোন লেখচিত্রে পার্থক্য বোঝা সহজ, অক্ষের নাম কী হবে আর কোন রং সহজে আলাদা করা যায়, তা জিজ্ঞেস করুন।'),tr('Do not generate, remove, add or alter features in microscopy, spectroscopy, fracture, gel, medical or other evidence images in a way that changes their scientific meaning.','পরীক্ষার ছবিতে কোনো বৈশিষ্ট্য বানানো, সরানো বা আড়াল করা চলবে না।'),tr('Clearly label illustrative, simulated and synthetic images. Keep original image files and document permitted processing steps.','বোঝানোর জন্য তৈরি ছবি স্পষ্টভাবে চিহ্নিত করুন। মূল ছবি সংরক্ষণ করুন ও প্রকাশকের নিয়ম মানুন।')]},
      {title:tr('8. Writing, grammar, fluency and translation','৮. লেখা, ভাষা ও অনুবাদ'),intro:tr('AI can help communicate your own research clearly while preserving your meaning and voice.','নিজের বক্তব্য পরিষ্কার করে বলতে এআইয়ের সাহায্য নিতে পারেন।'),bullets:[tr('Ask for grammar correction, clearer sentence structure, consistent terminology, concise wording and improved academic fluency.','অর্থ না বদলে বানান ও বাক্যগঠন সংশোধনের অনুরোধ করুন।'),tr('Use it to translate or simplify a passage, then compare the result with the original to preserve technical meaning, units, uncertainty and nuance.','অনুবাদের পরে পরিভাষা, সংখ্যা, একক আর বক্তব্যের সূক্ষ্ম পার্থক্য মিলিয়ে নিন।'),tr('Ask for feedback on organisation, transitions, readability and whether each paragraph supports the research argument.','অনুচ্ছেদের ক্রম, যুক্তির ধারাবাহিকতা ও অস্পষ্ট অংশ নিয়ে মতামত চান।'),tr('Do not let AI invent results, strengthen claims beyond the evidence, hide limitations or write as though experiments were performed when they were not.','ফল, উদ্ধৃতি, তথ্যসূত্র বা সিদ্ধান্ত বানিয়ে দিতে বলবেন না।'),tr('Review every edit yourself. You remain responsible for authorship, originality, accurate attribution and the final wording.','প্রতিটি পরিবর্তন নিজে পড়ে নিন। চূড়ান্ত লেখার দায়িত্ব লেখকের।')]},
      {title:tr('9. Citations, references and attribution','৯. উদ্ধৃতি ও তথ্যসূত্র'),intro:tr('Reference accuracy is a core research responsibility.','প্রতিটি তথ্যসূত্রের যথার্থতা আপনাকেই নিশ্চিত করতে হবে।'),bullets:[tr('AI may suggest search terms or candidate references, but verify each source in the publisher, DOI registry, Crossref, PubMed or another authoritative index.','এআই খোঁজার শব্দ সাজাতে পারে, আবার অস্তিত্বহীন গবেষণাপত্রের নামও দিতে পারে।'),tr('Confirm author names, title, journal, year, volume, pages, DOI and whether the source actually supports the sentence you cite.','লেখক, শিরোনাম, প্রকাশের বছর, সাময়িকী, পৃষ্ঠা ও DOI নির্ভরযোগ্য উৎসে মেলান।'),tr('Cite original sources for ideas, data, methods and quotations. Follow the required citation style and licence conditions.','মূল লেখা পড়ে নিশ্চিত করুন যে উদ্ধৃতিটি সত্যিই আপনার বক্তব্য সমর্থন করে।')]},
      {title:tr('10. Privacy, confidentiality, intellectual property and safety','১০. গোপনীয়তা ও তথ্যের সুরক্ষা'),intro:tr('Protect people, unpublished work, institutional information and research assets.','অংশগ্রহণকারীর পরিচয়, অপ্রকাশিত কাজ ও সংরক্ষিত তথ্য নিরাপদ রাখুন।'),bullets:[tr('Do not upload participant identifiers, personal records, confidential peer reviews, unpublished manuscripts, patent-sensitive ideas or proprietary industrial data to an external AI tool unless authorised.','অনুমতি ছাড়া ব্যক্তিগত উপাত্ত, গোপন নথি, পর্যালোচনার পাণ্ডুলিপি বা অপ্রকাশিত ফল আপলোড করবেন না।'),tr('Check the service terms, retention settings, institutional agreements and whether submitted content may be stored or used for model improvement.','সেবাটি কী তথ্য রাখে, কীভাবে তা ব্যবহার করে এবং মুছতে দেয় কি না জানুন।'),tr('Follow ethics approval, consent, export control, biosafety, chemical safety and laboratory rules. AI advice never replaces required training or permission.','নৈতিক অনুমোদন, সম্মতিপত্র ও প্রতিষ্ঠানের তথ্য ব্যবস্থাপনার নীতি অনুসরণ করুন।')]},
      {title:tr('11. Bias, hallucinations and overreliance','১১. পক্ষপাত, ভুল তথ্য ও অতিনির্ভরতা'),intro:tr('AI can sound confident while being wrong, incomplete or out of date.','আত্মবিশ্বাসী শোনালেও এআইয়ের উত্তর ভুল, অসম্পূর্ণ বা পক্ষপাতদুষ্ট হতে পারে।'),bullets:[tr('Check important claims against primary sources, official documentation, validated datasets and independent calculations.','গুরুত্বপূর্ণ দাবি মূল গবেষণা, প্রামাণ্য নির্দেশিকা বা পরীক্ষার ফলের সঙ্গে মেলান।'),tr('Look for missing populations, materials, languages, geographic contexts, negative findings and alternative explanations.','কোন জনগোষ্ঠী, ভাষা, ম্যাটেরিয়ালস বা বিপরীত প্রমাণ বাদ পড়েছে কি না দেখুন।'),tr('Use more than one independent source for high-impact claims. Ask a domain expert when the consequences of an error are significant.','একাধিক স্বাধীন উৎস দেখুন। একই দাবি বারবার আসা তার সত্যতার প্রমাণ নয়।')]},
      {title:tr('12. Transparency, disclosure and accountability','১২. স্বচ্ছতা, ব্যবহারের বিবরণ ও লেখকের দায়'),intro:tr('Keep a clear record of meaningful AI assistance and follow the rules of the institution or journal.','গবেষণায় এআই কোথায় এবং কী কাজে ব্যবহার করেছেন তার নথি রাখুন।'),bullets:[tr('Record the tool name, version if available, date, task, relevant prompts, outputs used and how you verified or changed them.','সরঞ্জামের নাম, সংস্করণ জানা থাকলে তা, ব্যবহারের তারিখ, উদ্দেশ্য ও যাচাইয়ের পদ্ধতি লিখুন।'),tr('Disclose AI assistance when required by the journal, university, funder or project agreement. State the specific task rather than making a vague claim.','প্রতিষ্ঠান, অর্থদাতা বা সাময়িকীর নিয়ম অনুযায়ী এআই ব্যবহারের বিবরণ দিন।'),tr('Do not list an AI system as an accountable human author. Human authors must take responsibility for the accuracy, integrity and originality of the work.','এআইকে লেখক হিসেবে তালিকাভুক্ত করবেন না। কাজের দায় নিতে পারেন এমন মানুষই লেখক।')]}
    ];
    const checklist=[
      tr('I checked my institution and journal AI policies.','প্রতিষ্ঠান ও সাময়িকীর নিয়ম দেখেছি।'),
      tr('I did not upload confidential, personal or restricted data without permission.','গোপন বা ব্যক্তিগত তথ্য এবং অনুমতিহীন উপাদান আপলোড করিনি।'),
      tr('I verified every citation, factual claim, calculation and code output I used.','উদ্ধৃতি, তথ্য, হিসাব ও কোডের ফল যাচাই করেছি।'),
      tr('I preserved raw data and documented every transformation.','মূল উপাত্ত সংরক্ষণ করেছি এবং প্রতিটি পরিবর্তন নথিভুক্ত করেছি।'),
      tr('I checked that figures and visuals do not misrepresent evidence.','চিত্র ও লেখচিত্রে ফল বিভ্রান্তিকরভাবে দেখানো হয়নি।'),
      tr('I reviewed all AI-edited writing and remain responsible for the final text.','সম্পাদিত প্রতিটি বাক্য পড়েছি এবং চূড়ান্ত লেখার দায় নিচ্ছি।'),
      tr('I recorded and disclosed meaningful AI use when required.','এআই ব্যবহারের নথি রেখেছি এবং প্রয়োজনমতো তা জানিয়েছি।')
    ];
    return `<div class="rax-ethical-ai"><div class="rax-ai-principle"><span>${LANG('THE CORE RULE','মূল নীতি')}</span><h4>${esc(tr('AI may assist the process. You own the research.','এআই সাহায্য করতে পারে। গবেষণার দায়িত্ব আপনার।'))}</h4><p>${esc(tr('Use AI to improve clarity, efficiency and critical thinking. Never outsource evidence, scientific judgement, ethical responsibility or accountability.','লেখা পরিষ্কার করতে, সময় বাঁচাতে ও নিজের যুক্তি যাচাই করতে এআই ব্যবহার করুন। প্রমাণ যাচাই, বৈজ্ঞানিক বিচার ও নৈতিক সিদ্ধান্ত নিজের হাতে রাখুন।'))}</p></div><div class="rax-ai-section-grid">${sections.map((section,index)=>`<article class="rax-ai-section"><div class="rax-ai-section-heading"><span>${String(index+1).padStart(2,'0')}</span><div><h4>${esc(section.title)}</h4><p>${esc(section.intro)}</p></div></div><ul>${section.bullets.map(item=>`<li>${esc(item)}</li>`).join('')}</ul></article>`).join('')}</div><section class="rax-ai-disclosure"><span class="section-kicker">EXAMPLE / AI USE DISCLOSURE</span><h4>${esc(tr('A transparent statement you can adapt','নিজের কাজ অনুযায়ী ব্যবহারের বিবরণ লিখুন'))}</h4><p>${esc(tr('During preparation of this work, [tool name and version] was used to assist with [specific tasks, such as language editing, code drafting or literature organisation]. The authors reviewed and verified the outputs, made the final decisions and take responsibility for the submitted work.','এই কাজ প্রস্তুত করার সময় [উদ্দেশ্য] পূরণে [সরঞ্জামের নাম ও সংস্করণ] ব্যবহার করেছি। প্রাপ্ত ফল যাচাই ও সম্পাদনা করেছি। চূড়ান্ত লেখার সম্পূর্ণ দায়িত্ব আমার।'))}</p><small>${esc(tr('Adapt this wording to the actual use and the disclosure rules of your journal or institution. Do not claim that AI was used if it was not, and do not omit use when disclosure is required.','আপনি বাস্তবে কী করেছেন এবং প্রকাশক কী জানতে চেয়েছেন, তার সঙ্গে মিলিয়ে ভাষা বদলান।'))}</small></section><section class="rax-ai-checklist"><div><span class="section-kicker">BEFORE SUBMISSION</span><h4>${esc(tr('Ethical AI use checklist','এআই ব্যবহারের আগে শেষবার মিলিয়ে নিন'))}</h4><p>${esc(tr('A quick final review before sharing a draft, dataset, code or manuscript.','খসড়া, উপাত্ত বা কোড অন্য কাউকে দেওয়ার আগে নিজেকে এই প্রশ্নগুলো করুন।'))}</p></div><ul>${checklist.map(item=>`<li><span aria-hidden="true">□</span>${esc(item)}</li>`).join('')}</ul></section><section class="rax-ai-policy-links"><span class="section-kicker">POLICY AND DATA STEWARDSHIP REFERENCES</span><h4>${esc(tr('Check the rules that apply to your project and journal','আপনার কাজে কোন নীতিমালা প্রযোজ্য তা দেখুন'))}</h4><div><a href="https://www.icmje.org/recommendations/browse/artificial-intelligence/" target="_blank" rel="noopener noreferrer">ICMJE: AI in scholarly publishing ↗</a><a href="https://www.nature.com/nature-portfolio/editorial-policies/ai" target="_blank" rel="noopener noreferrer">Nature Portfolio: AI editorial policy ↗</a><a href="https://www.go-fair.org/fair-principles/" target="_blank" rel="noopener noreferrer">GO FAIR: FAIR data principles ↗</a></div><p>${esc(tr('These are examples of publisher and data-stewardship guidance, not universal rules. Always check the latest policy of your institution, funder, repository and target journal.','প্রকাশনা ও উপাত্ত ব্যবস্থাপনার কয়েকটি নির্দেশিকা এখানে দেওয়া হয়েছে। নিজের প্রতিষ্ঠানের বর্তমান নীতিও দেখুন।'))}</p></section><p class="rax-ai-final-note">${esc(tr('When in doubt, pause and ask your supervisor, research office, ethics committee or journal editor. A careful human check is part of good research practice.','সন্দেহ হলে কাজ থামিয়ে আগে তত্ত্বাবধায়ক বা সংশ্লিষ্ট কর্তৃপক্ষের পরামর্শ নিন।'))}</p></div>`;
  }

  function renderResearchReadinessPathHtml() {
    const stages = [
      {en:'1. Foundations and vocabulary',bn:'১. ভিত্তি ও পরিভাষা',goal:'Understand the material family, application and property or failure language.',goalBn:'ম্যাটেরিয়ালসের শ্রেণি, প্রয়োগ এবং ধর্ম বা ব্যর্থতার ভাষা বোঝো।',tasks:[['Read a textbook chapter or trusted course unit before relying on an AI summary.','এআই সারসংক্ষেপের ওপর নির্ভর করার আগে পাঠ্যবই অধ্যায় বা নির্ভরযোগ্য পাঠ্যক্রম একক পড়ুন।'],['Build a glossary of 15 to 25 terms and define them in your own words.','১৫ থেকে ২৫টি পরিভাষা-এর শব্দকোষ তৈরি করে নিজের ভাষায় ব্যাখ্যা করুন।'],['Identify material class, grade, processing route and service environment.','ম্যাটেরিয়ালসের শ্রেণি, গ্রেড, প্রক্রিয়াকরণ পথ ও ব্যবহার পরিবেশ চিহ্নিত করুন।']],out:'Concept map and a short glossary.',outBn:'ধারণা মানচিত্র ও সংক্ষিপ্ত শব্দকোষ।',gate:'Explain the basic mechanism without copying a generated explanation.',gateBn:'তৈরি ব্যাখ্যা কপি না করে মৌলিক কার্যপ্রক্রিয়া ব্যাখ্যা করতে পারো。'},
      {en:'2. Literature mapping',bn:'২. প্রকাশিত গবেষণা মানচিত্র তৈরি',goal:'Map what is known, how it was studied and where evidence disagrees.',goalBn:'কী জানা আছে, কীভাবে গবেষণা হয়েছে এবং কোথায় প্রমাণে অমিল আছে তা সাজাও।',tasks:[['Start with two or three relevant review papers to learn the field vocabulary.','ক্ষেত্রের পরিভাষা বুঝতে দুই বা তিনটি প্রাসঙ্গিক পর্যালোচনা প্রবন্ধ দিয়ে শুরু করুন।'],['Trace at least five relevant primary studies through references and citation trails.','তথ্যসূত্র ও উদ্ধৃতি ধারাবাহিক নথি ধরে অন্তত পাঁচটি মূল গবেষণা খুঁজে বের করুন।'],['Record material, method, conditions, result, limitation, DOI and source.','ম্যাটেরিয়ালস, পদ্ধতি, শর্ত, ফল, সীমাবদ্ধতা, DOI ও উৎস নথিভুক্ত করুন।']],out:'Search log, literature matrix and evidence map.',outBn:'অনুসন্ধান নথি, প্রকাশিত গবেষণা ম্যাট্রিক্স ও প্রমাণ মানচিত্র।',gate:'Verify every key paper at its publisher or official repository record.',gateBn:'প্রতিটি গুরুত্বপূর্ণ গবেষণাপত্র প্রকাশক বা আনুষ্ঠানিক সংগ্রহশালা-তে যাচাই করুন।'},
      {en:'3. Frame a focused question',bn:'৩. সুনির্দিষ্ট প্রশ্ন তৈরি',goal:'Turn curiosity into a bounded, answerable question.',goalBn:'কৌতূহলকে নির্দিষ্ট ও উত্তরযোগ্য প্রশ্নে রূপ দিন।',tasks:[['Name one material or component system and one comparison or independent variable.','একটি ম্যাটেরিয়ালস বা অংশ ব্যবস্থা এবং একটি তুলনা বা স্বাধীন চলক নির্দিষ্ট করুন।'],['Choose one or two observable responses with units and test conditions.','একক ও পরীক্ষার শর্ত-সহ এক বা দুটি পর্যবেক্ষণযোগ্য প্রতিক্রিয়া বেছে নিন।'],['Write exclusions so the project does not expand without control.','প্রকল্প নিয়ন্ত্রণের বাইরে বড় হওয়া ঠেকাতে পরিসর বর্জন লেখো।']],out:'One primary research question and two alternatives.',outBn:'একটি প্রাথমিক গবেষণার প্রশ্ন ও দুটি বিকল্প।',gate:'A reader can identify what will be compared, measured and under which conditions.',gateBn:'কী তুলনা ও পরিমাপ হবে এবং কোন শর্তে হবে, পাঠক বুঝতে পারে।'},
      {en:'4. Verify the candidate gap',bn:'৪. সম্ভাব্য অনিষ্পন্ন প্রশ্ন যাচাই',goal:'Check whether the uncertainty is real, relevant and not already answered.',goalBn:'অনিশ্চয়তাটি বাস্তব, প্রাসঙ্গিক এবং আগে থেকেই উত্তর দেওয়া হয়নি কি না যাচাই করুন।',tasks:[['Compare primary studies, methods, materials, conditions and limitations.','মূল গবেষণা, পদ্ধতি, ম্যাটেরিয়ালস, শর্ত ও সীমাবদ্ধতা তুলনা করুন।'],['Classify the issue as unanswered, poorly measured, inconsistent, outdated or under-tested in a relevant condition.','বিষয়টি অনুত্তরিত, অপর্যাপ্তভাবে পরিমাপ করা, অসামঞ্জস্যপূর্ণ, পুরোনো নাকি প্রাসঙ্গিক শর্তে অল্প পরীক্ষিত তা চিহ্নিত করুন।'],['Search synonyms, foundational papers, theses, standards, negative findings and citation trails.','সমার্থক শব্দ, মৌলিক গবেষণাপত্র, গবেষণা অভিসন্দর্ভ, মানদণ্ড, নেতিবাচক ফলাফল ও উদ্ধৃতি ধারাবাহিক নথি খুঁজো।']],out:'One-page gap rationale with supporting and contradicting evidence.',outBn:'সমর্থনকারী ও বিরোধী প্রমাণ-সহ এক পৃষ্ঠার ঘাটতি যুক্তি।',gate:'Use candidate gap until a documented search and expert review support a novelty claim.',gateBn:'নথিভুক্ত অনুসন্ধান ও বিশেষজ্ঞ পর্যালোচনা না হওয়া পর্যন্ত সম্ভাব্য অনিষ্পন্ন প্রশ্ন বলুন।'},
      {en:'5. Design method and measurement',bn:'৫. পদ্ধতি ও পরিমাপ নকশা',goal:'Choose a method that can actually answer the question.',goalBn:'প্রশ্নটির উত্তর দিতে পারে এমন পদ্ধতি বেছে নিন।',tasks:[['Define samples, controls, replicates, conditioning and test sequence.','নমুনা, নিয়ন্ত্রণ, পুনরাবৃত্তি, প্রস্তুতি ও পরীক্ষা ক্রম নির্ধারণ করুন।'],['Specify instruments, calibration, units, detection limits and uncertainty.','যন্ত্র, যন্ত্রের মান নির্ধারণ, একক, শনাক্তকরণের সীমা ও অনিশ্চয়তা নির্দিষ্ট করুন।'],['For simulation, document assumptions, boundary conditions, convergence and validation benchmarks.','সিমুলেশনের জন্য অনুমান, সীমানা শর্ত, অভিসরণ ও যথার্থতা যাচাই তুলনার মান নথিভুক্ত করুন।']],out:'Methods outline and measurement table.',outBn:'পদ্ধতি রূপরেখা ও পরিমাপ সারণি।',gate:'Every claimed outcome has a defensible measurement or calculation method.',gateBn:'প্রতিটি ফলাফলের জন্য যুক্তিসংগত পরিমাপ বা হিসাব পদ্ধতি আছে।'},
      {en:'6. Check feasibility, safety and ethics',bn:'৬. বাস্তবায়নের সম্ভাবনা, নিরাপত্তা ও নৈতিকতা',goal:'Confirm the project can be done responsibly with available support.',goalBn:'উপলভ্য সহায়তায় দায়িত্বশীলভাবে প্রকল্প করা সম্ভব কি না নিশ্চিত করুন।',tasks:[['Check supervisor, equipment, consumables, budget, timeline and access.','তত্ত্বাবধায়ক, যন্ত্রপাতি, ব্যবহার্য সামগ্রী, বাজেট, সময়সূচি ও প্রবেশাধিকার যাচাই করুন।'],['Identify relevant chemical, thermal, pressure, electrical, mechanical, biological, dust and waste hazards.','প্রাসঙ্গিক রাসায়নিক, তাপীয়, চাপ, তড়িৎ, যান্ত্রিক, জৈব, ধুলা ও বর্জ্য বিপদ চিহ্নিত করুন।'],['Obtain training, risk assessment, ethics approval, consent and permissions before work begins.','কাজ শুরুর আগে প্রশিক্ষণ, ঝুঁকি মূল্যায়ন, নৈতিকতা অনুমোদন, সম্মতি ও অনুমতি নিন।']],out:'Feasibility and risk register.',outBn:'বাস্তবায়নের সম্ভাবনা ও ঝুঁকি তালিকা।',gate:'Do not begin work until required approvals and safety controls are in place.',gateBn:'প্রয়োজনীয় অনুমোদন ও নিরাপত্তা নিয়ন্ত্রণ ছাড়া কাজ শুরু করুন না।'},
      {en:'7. Build reproducible data and analysis',bn:'৭. পুনরায় যাচাইযোগ্য উপাত্ত ও বিশ্লেষণ',goal:'Create a traceable record from raw data to reported result.',goalBn:'মূল উপাত্ত থেকে প্রকাশিত ফল পর্যন্ত উৎস শনাক্তযোগ্য নথি তৈরি করুন।',tasks:[['Preserve raw data and separate cleaned or derived data.','মূল উপাত্ত সংরক্ষণ করুন এবং পরিশোধিত বা হিসাব থেকে পাওয়া উপাত্ত আলাদা রাখুন।'],['Maintain metadata, units, provenance, transformation logs and version history.','প্রকাশনার তথ্য, একক, উৎস, রূপান্তর নথি ও সংস্করণ ইতিহাস রাখুন।'],['Keep code, dependencies, random seeds, notebooks and execution logs.','কোড, নির্ভরশীলতা, দৈবসংখ্যার বীজ, নোটবুক ও চালানো নথি সংরক্ষণ করুন।']],out:'Reproducibility folder with data dictionary, README, code and logs.',outBn:'উপাত্ত অভিধান, README, কোড ও নথি-সহ ফল পুনরুৎপাদনের সক্ষমতা ফোল্ডার।',gate:'Another trained person can follow the data lineage and reproduce the calculation.',gateBn:'অন্য প্রশিক্ষিত ব্যক্তি উপাত্ত উৎসের ইতিহাস বুঝে হিসাব পুনরায় করতে পারে।'},
      {en:'8. Write and communicate responsibly',bn:'৮. দায়িত্বশীলভাবে লেখা ও উপস্থাপন',goal:'Communicate what was done, found and not established.',goalBn:'কী করা হয়েছে, কী পাওয়া গেছে এবং কী প্রমাণিত হয়নি তা জানাও।',tasks:[['Separate observation, interpretation and speculation.','পর্যবেক্ষণ, ব্যাখ্যা ও অনুমান আলাদা করুন।'],['Show units, sample size, uncertainty and limitations in figures and tables.','চিত্র ও সারণি-এ একক, নমুনার সংখ্যা, অনিশ্চয়তা ও সীমাবদ্ধতা দেখাও।'],['Verify citations, follow AI disclosure rules and report null or negative results honestly.','উদ্ধৃতি যাচাই করুন, এআই ব্যবহারের বিবরণ নিয়ম মানো এবং শূন্য বা নেতিবাচক ফল সৎভাবে প্রতিবেদন করুন।']],out:'Short research report, presentation and next-step proposal.',outBn:'সংক্ষিপ্ত গবেষণা প্রতিবেদন, উপস্থাপনা ও পরবর্তী-ধাপ প্রস্তাব।',gate:'Every claim is traceable to evidence and all contributors approve the final work.',gateBn:'প্রতিটি দাবি-এর প্রমাণ আছে এবং সব অবদানকারী চূড়ান্ত কাজ অনুমোদন করেছেন।'}
    ];
    const bn = language === 'bn';
    const stagesHtml = stages.map((x,i)=>`<article class="rax-readiness-stage"><div class="rax-readiness-stage-head"><span>${String(i+1).padStart(2,'0')}</span><div><h4>${esc(bn?x.bn:x.en)}</h4><p>${esc(bn?x.goalBn:x.goal)}</p></div></div><ul>${x.tasks.map(t=>`<li>${esc(bn?t[1]:t[0])}</li>`).join('')}</ul><div class="rax-readiness-output"><b>${esc(bn?'আপনার জমা দেওয়ার কাজ':'Your output')}</b><p>${esc(bn?x.outBn:x.out)}</p></div><div class="rax-readiness-gate"><b>${esc(bn?'পরের ধাপে যাবেন যখন':'Move forward when')}</b><p>${esc(bn?x.gateBn:x.gate)}</p></div></article>`).join('');
    return `<section class="rax-readiness-path"><div class="rax-readiness-intro"><span class="section-kicker">PHASE 3 / RESEARCH READINESS</span><h3>${esc(bn?'শিক্ষানবিশের কৌতূহল থেকে তত্ত্বাবধানে পরিচালিত গবেষণা প্রস্তাব পর্যন্ত শেখার পথ':'A guided path from beginner curiosity to a supervised research proposal')}</h3><p>${esc(bn?'ধাপগুলো নিজের শিক্ষাবিষয়ক স্তর, প্রকল্প ও সুবিধা অনুযায়ী অনুসরণ করুন। এগুলো শেষ করার অর্থ তত্ত্বাবধায়কের সঙ্গে সুনির্দিষ্ট আলোচনার প্রস্তুতি, সব পরীক্ষা স্বাধীনভাবে করার অনুমতি নয়।':'Use these stages in order, but adjust the pace to your academic level, project and available facilities. Completion means you are prepared for a focused supervisor discussion, not independently authorised to run every experiment.')}</p></div><div class="rax-readiness-stages">${stagesHtml}</div><section class="rax-readiness-concept"><span class="section-kicker">SUPERVISOR-READY CONCEPT NOTE</span><h4>${esc(bn?'প্রথম সুনির্দিষ্ট আলোচনায় যা নিয়ে যাবেন':'What to bring to your first focused discussion')}</h4><ol>${(bn?['প্রাথমিক শিরোনাম ও প্রয়োগ প্রেক্ষাপট','ম্যাটেরিয়ালস বা অংশ এবং এর গুরুত্ব','সুনির্দিষ্ট প্রশ্ন ও পরিমাপযোগ্য ফলাফল','পাঁচ থেকে আটটি যাচাই করা উৎস ও প্রকাশিত গবেষণার মানচিত্র','পক্ষে ও বিপক্ষে প্রমাণ-সহ সম্ভাব্য অনিষ্পন্ন প্রশ্ন','প্রস্তাবিত পদ্ধতি, নিয়ন্ত্রণ, পুনরাবৃত্তি ও বিশ্লেষণ','প্রয়োজনীয় সুবিধা, দক্ষতা, অনুমতি ও নিরাপত্তা নিয়ন্ত্রণ','সময়সূচি, বাজেট অনুমান, সীমা ও প্রত্যাশিত অবদান']:['Working title and application context','Material or component and why it matters','Focused question and measurable outcome','Five to eight verified sources and a short literature map','Candidate gap with evidence for and against it','Proposed method, controls, replicates and analysis','Required facilities, skills, permissions and safety controls','Timeline, budget assumptions, constraints and expected contribution']).map(x=>`<li>${esc(x)}</li>`).join('')}</ol></section></section>`;
  }

  function wrapLaunchpadAdvancedSections() {
    const practical=$('raxLaunchpadPracticalGuide');
    const readiness=$('raxResearchReadinessPath');
    if (!practical || !readiness) return;
    let details=$('raxLaunchpadAdvanced');
    if (!details) {
      details=document.createElement('details');
      details.id='raxLaunchpadAdvanced';
      details.className='rax-advanced-learning rax-launchpad-advanced';
      details.open = true;
      const summary=document.createElement('summary');
      const body=document.createElement('div');
      body.className='rax-advanced-content rax-launchpad-advanced-content';
      details.append(summary,body);
      const resources=root.querySelector('.rax-resources-block');
      (resources?.parentNode || practical.parentNode).insertBefore(details,resources || practical);
      body.append(practical,readiness);
    }
    details.querySelector('summary').textContent=LANG('Advanced guidance: detailed playbook and research-readiness plan','বিস্তারিত নির্দেশনা: গবেষণা নির্দেশিকা ও গবেষণার প্রস্তুতি পরিকল্পনা');
  }

  function renderLaunchpad() {
    const descriptions111=[
    'শিরোনাম, লেখক বা মূল শব্দ দিয়ে গবেষণাপত্র খুঁজুন। একই বিষয়ে পরে কারা কাজ করেছেন, উদ্ধৃতির তালিকায় দেখুন।',
    'একটি গবেষণাপত্র থেকে সংশ্লিষ্ট কাজ ও উদ্ধৃতির সূত্র ধরে এগিয়ে যান।',
    'একই প্রশ্ন নিয়ে লেখা কয়েকটি গবেষণাপত্রের পদ্ধতি ও ফল পাশাপাশি সাজান। মূল লেখা মিলিয়ে নিন।',
    'গবেষণার প্রশ্ন লিখে প্রাসঙ্গিক প্রমাণ খুঁজুন। প্রতিটি দাবির সঙ্গে দেওয়া মূল সূত্র পড়ুন।',
    'কঠিন অনুচ্ছেদ বুঝতে সাহায্য নিন। চিত্র, সারণি ও উদ্ধৃতি মূল লেখায় যাচাই করুন।',
    'DOI, লেখকের নাম, শিরোনাম ও প্রকাশের তথ্য যাচাই করুন।',
    'বিশ্ববিদ্যালয় পর্যায়ের পাঠ ও অনুশীলনে বিষয়টির ভিত্তি গড়ে তুলুন।',
    'বক্তৃতা, পাঠ্যতালিকা ও অনুশীলনী থেকে নিজের গতিতে শিখুন।',
    'ম্যাটেরিয়ালসের স্ফটিক গঠন ও গণনা থেকে পাওয়া ধর্ম খুঁজুন।',
    'উপাত্ত কীভাবে তৈরি হয়েছে এবং কীভাবে ব্যবহার করবেন তা জানুন।',
    'পরমাণুর গতিবিধি গণনার নির্দেশ, একক ও উদাহরণ দেখুন।',
    'পাইথনে পরমাণুর বিন্যাস তৈরি ও বিশ্লেষণের উদাহরণ দেখুন।',
    'একই মডেলে একাধিক ভৌত প্রক্রিয়ার পারস্পরিক প্রভাব দেখুন।',
    'সৌরকোষের বিভিন্ন স্তর কীভাবে কাজ করে তা মডেলের মাধ্যমে বুঝুন।',
    'চিকিৎসায় ব্যবহৃত ম্যাটেরিয়ালস নিয়ে গবেষণাপত্র খুঁজুন।',
    'প্রকাশের আগের পাণ্ডুলিপি পড়ুন। বিশেষজ্ঞ মূল্যায়ন হয়েছে কি না দেখে নিন।',
    'বিষয় অনুযায়ী উন্মুক্ত সাময়িকী ও তাদের প্রকাশনার নীতি খুঁজুন।',
    'গবেষণাপত্রের বৈধ ও বিনা খরচে পড়ার উপযোগী সংস্করণ খুঁজুন।']
    const starter111=[
    ['কৌতূহল থেকে গবেষণার প্রশ্ন','নির্দিষ্ট একটি ম্যাটেরিয়ালস বেছে নিন। কোন শর্ত বদলালে কী মাপবেন লিখুন। যেমন, লবণের ঘনত্ব বাড়লে ইস্পাতের ক্ষয়ের হার কতটা বদলায়?'],
    ['গবেষণাপত্র খুঁজুন ও সাজান','মূল শব্দ আর তার প্রতিশব্দ দিয়ে খুঁজুন। প্রতিটি লেখার শিরোনাম, সাল ও DOI লিখে রাখুন।'],
    ['যুক্তি যাচাই করে পড়ুন','চিত্র ও সারণি দেখে ফল বুঝুন। কীভাবে মাপা হয়েছে আর কোন সীমাবদ্ধতা আছে তা দেখুন।'],
    ['কী জানা বাকি খুঁজুন','দুটি গবেষণার ফল আলাদা হলে আগে নমুনা ও পরীক্ষার শর্ত তুলনা করুন।'],
    ['প্রশ্ন অনুযায়ী পদ্ধতি বাছুন','কোন প্রমাণ পেলে উত্তর মিলবে? আপনার সময় ও যন্ত্রপাতি দিয়ে সেই প্রমাণ সংগ্রহ সম্ভব কি না দেখুন।'],
    ['বাস্তবসম্মত প্রস্তাব লিখুন','এক পাতায় সমস্যা, আগের কাজ, প্রশ্ন, পদ্ধতি, প্রয়োজনীয় সরঞ্জাম ও সময় লিখে ফেলুন।']]

    $('raxLaunchpadPracticalGuide').innerHTML=renderLaunchpadPracticalGuideHtml();
    $('raxResearchReadinessPath').innerHTML=renderResearchReadinessPathHtml();
    $('raxLaunchpadGrid').innerHTML=J.launchpad.map((item,index)=>`<article class="rax-launch-card"><span>${esc(item.n)} / ${LANG('STEP','ধাপ')}</span><h4>${esc(language==='bn'?starter111[index][0]:L(item))}</h4><p>${esc(language==='bn'?starter111[index][1]:item.enText)}</p></article>`).join('');
    const paperParts=[
      ['Title and Abstract','শিরোনাম ও সারসংক্ষেপ','What is the question, and what did the authors say they found?','গবেষণার প্রশ্ন কী এবং লেখকেরা কী ফলাফল পেয়েছেন বলে জানিয়েছেন?'],
      ['Introduction','ভূমিকা','Why does the problem matter? What is already known?','সমস্যাটি কেন গুরুত্বপূর্ণ? আগে কী জানা ছিল?'],
      ['Methods','পদ্ধতি','What material, controls, instruments, models and conditions were used?','কোন ম্যাটেরিয়ালস, নিয়ন্ত্রণ, যন্ত্র, মডেল ও শর্ত ব্যবহার করা হয়েছে?'],
      ['Results','ফলাফল','What do the figures and tables actually show?','চিত্র ও সারণি আসলে কী দেখাচ্ছে?'],
      ['Discussion','আলোচনা','How do the authors interpret the evidence? Are alternatives considered?','লেখকেরা প্রমাণ কীভাবে ব্যাখ্যা করেছেন? বিকল্প ব্যাখ্যা বিবেচনা করেছেন কি?'],
      ['Limitations and Conclusion','সীমাবদ্ধতা ও উপসংহার','What remains uncertain, and what is the next question?','কোন বিষয় অনিশ্চিত রয়ে গেছে এবং পরবর্তী প্রশ্ন কী?']
    ];
    $('raxPaperParts').innerHTML=paperParts.map(([en,bn,desc,descBn],index)=>`<article><span>0${index+1}</span><b>${esc(language==='bn'?bn:en)}</b><p>${esc(language==='bn'?descBn:desc)}</p></article>`).join('');
    $('raxResourcesGrid').innerHTML=J.resources.map((resource,i)=>`<a class="rax-resource-card" href="${esc(resource.url)}" target="_blank" rel="noopener noreferrer"><span>${esc(language==='bn'?({"ai-assisted literature research":"এআইয়ের সহায়তায় গবেষণাপত্র খোঁজা","evidence-linked research search":"প্রমাণসহ গবেষণা খোঁজা","solar-cell device simulation":"সৌরকোষের সিমুলেশন","open-access journal discovery":"উন্মুক্ত সাময়িকীর সন্ধান","legal full-text discovery":"বৈধভাবে পুরো লেখা খোঁজা","literature search": "গবেষণাপত্র খোঁজা", "literature discovery": "প্রাসঙ্গিক লেখা খোঁজা", "ai-assisted research": "এআইয়ের সহায়তায় গবেষণা", "evidence-linked": "প্রমাণের সূত্র", "ai research and literature review": "এআইয়ের সাহায্যে গবেষণা ও পর্যালোচনা", "doi and metadata": "DOI ও প্রকাশনার তথ্য", "structured courses": "ধারাবাহিক পাঠ", "open course materials": "উন্মুক্ত পাঠ্যসামগ্রী", "preprints": "প্রকাশের আগের পাণ্ডুলিপি", "biomedical literature": "চিকিৎসাবিজ্ঞানের গবেষণা", "materials data": "ম্যাটেরিয়ালসের উপাত্ত", "official documentation": "মূল নির্দেশিকা", "atomistic simulation tools": "পরমাণুর সিমুলেশন", "molecular dynamics software": "আণবিক গতিবিদ্যার সফটওয়্যার", "multiphysics modelling": "একাধিক ভৌত প্রক্রিয়ার মডেল"}[resource.type.toLowerCase()]||resource.type):resource.type)}</span><b>${esc(language==='bn'?resource.bn:resource.en)}</b><p>${esc(language==='bn'?descriptions111[i]:L(resource.desc))}</p><i>${esc(LANG('Open official resource ↗','মূল উৎস দেখুন ↗'))}</i></a>`).join('');
    wrapLaunchpadAdvancedSections();
  }
  function renderEthicalAI() {
    const content=$('raxEthicalAIContent');
    content.innerHTML=renderEthicalAIHtml();
    const grid=content.querySelector('.rax-ai-section-grid');
    const policy=content.querySelector('.rax-ai-policy-links');
    if (grid) {
      const advanced=document.createElement('section');
      advanced.className='rax-ai-advanced rax-ai-expanded';
      const heading=document.createElement('h4');
      heading.className='rax-ai-advanced-heading';
      heading.textContent=LANG('Explore detailed AI ethics guidance and policies','এআইয়ের নৈতিক ব্যবহার ও নীতিমালা সম্পর্কে বিস্তারিত নির্দেশনা');
      const body=document.createElement('div');
      body.className='rax-ai-advanced-content';
      advanced.append(heading,body);
      grid.before(advanced);
      body.append(grid);
      if (policy) body.append(policy);
    }
  }
  function renderBangladesh() {
    $('raxBangladeshGrid').innerHTML=BASE.contexts.map((context,index)=>{
      const source=contextSource(context);
      const families=context.families.map(familyById).filter(Boolean).slice(0,3);
      return `<article class="rax-bd-card"><div><span>BD / ${String(index+1).padStart(2,'0')}</span>${source?`<a href="${esc(source.url)}" target="_blank" rel="noopener noreferrer">${esc(LANG('Context source ↗','প্রেক্ষাপটের সূত্র ↗'))}</a>`:''}</div><h4>${esc(L(context))}</h4><p>${esc(L(context.desc))}</p><div class="rax-bd-tags">${families.map(f=>`<span>${esc(L(f))}</span>`).join('')}</div></article>`;
    }).join('');
  }


  function enforceResearchFontMinimum() {
    const scope = document.querySelector('main#mainContent') || document.getElementById('research');
    if (!scope || scope.dataset.raxFontFloorReady === 'true') return;
    const applyFloor = () => {
      const walker = document.createTreeWalker(scope, NodeFilter.SHOW_TEXT);
      const visited = new Set();
      let node;
      while ((node = walker.nextNode())) {
        if (!node.nodeValue || !node.nodeValue.trim()) continue;
        const element = node.parentElement;
        if (!element || visited.has(element) || element.closest('script,style,svg')) continue;
        visited.add(element);
        const size = parseFloat(window.getComputedStyle(element).fontSize);
        if (Number.isFinite(size) && size < 11) element.style.setProperty('font-size', '11px', 'important');
      }
      scope.querySelectorAll('input, textarea, select').forEach(element => {
        const size = parseFloat(window.getComputedStyle(element).fontSize);
        if (Number.isFinite(size) && size < 11) element.style.setProperty('font-size', '11px', 'important');
      });
    };
    applyFloor();
    const observer = new MutationObserver(applyFloor);
    observer.observe(scope, { childList: true, subtree: true, characterData: true });
    scope.dataset.raxFontFloorReady = 'true';
  }

  /* ------------------------------ INIT ----------------------------------- */
  function init() {
    language=document.body.classList.contains('lang-bn')?'bn':'en';
    resetDiscoveryState();
    stored=loadSaved();
    if(stored)useSaved();
    initNavigationHistory();
    addPanelBackControls();
    initTabs();bindDiscoveryControls();initScopeControls();
    let narrowInterestLayout=Boolean(window.matchMedia?.('(max-width: 520px)').matches);
    window.addEventListener('resize',()=>{
      const nextNarrow=Boolean(window.matchMedia?.('(max-width: 520px)').matches);
      if(nextNarrow!==narrowInterestLayout){
        narrowInterestLayout=nextNarrow;
        if(state.tab==='discover' && state.step===0)renderSignalQuestion();
      }
    });
    applyStaticTranslations();renderStats();renderImpactStories();renderQuestion();renderScope();renderMethods();renderLaunchpad();renderBangladesh();renderEthicalAI();renderPassport();
    enforceResearchFontMinimum();
    applyKickerTranslations();
    const kickerObserver=new MutationObserver(()=>applyKickerTranslations());
    kickerObserver.observe(root,{childList:true,subtree:true});
    const entry=window.history.state?.[HISTORY_KEY];
    if(entry?.tab)restoreHistoryView({...entry,tab:entry.tab==='overview'?'why':entry.tab});
    window.addEventListener('mi360:language-change',event=>{
      language=event.detail?.language==='bn'?'bn':'en';applyStaticTranslations();renderStats();renderImpactStories();renderQuestion();renderScope();renderMethods();renderLaunchpad();renderBangladesh();renderEthicalAI();renderPassport();if(state.openNicheId){const current=findNicheEntry(state.openNicheId);if(current)renderNicheGuide(current,{scroll:false});}applyKickerTranslations();
    });
  }
  document.addEventListener('DOMContentLoaded',init,{once:true});
})();
