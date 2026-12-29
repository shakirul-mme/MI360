/* MI 360 Personal Research Workspace  -  local-first storage layer.
   Data remains in the visitor's browser. No account, cloud sync or server is used. */
(() => {
  'use strict';
  const DB_NAME = 'mi360-personal-research-workspace';
  const DB_VERSION = 1;
  const STORE = 'projects';
  const FALLBACK_KEY = 'mi360-workspace-projects-v1';
  const MEMORY = new Map();
  let backend = 'indexeddb';
  let dbPromise;

  const clone = value => JSON.parse(JSON.stringify(value));
  const makeId = () => (window.crypto && typeof crypto.randomUUID === 'function')
    ? crypto.randomUUID()
    : `mi360-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
  const now = () => new Date().toISOString();
  const safeReadFallback = () => {
    try {
      const raw = localStorage.getItem(FALLBACK_KEY);
      const list = raw ? JSON.parse(raw) : [];
      backend = 'localstorage';
      return Array.isArray(list) ? list : [];
    } catch (_) { backend = 'memory'; return [...MEMORY.values()].map(clone); }
  };
  const safeWriteFallback = list => {
    try { localStorage.setItem(FALLBACK_KEY, JSON.stringify(list)); backend = 'localstorage'; }
    catch (_) { backend = 'memory'; MEMORY.clear(); list.forEach(p => MEMORY.set(p.id, clone(p))); }
  };

  function openDB() {
    if (dbPromise) return dbPromise;
    dbPromise = new Promise((resolve, reject) => {
      if (!('indexedDB' in window)) { reject(new Error('IndexedDB is unavailable')); return; }
      let request;
      try { request = indexedDB.open(DB_NAME, DB_VERSION); }
      catch (error) { reject(error); return; }
      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains(STORE)) {
          const store = db.createObjectStore(STORE, { keyPath: 'id' });
          store.createIndex('updatedAt', 'updatedAt', { unique: false });
        }
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error || new Error('Could not open local database'));
      request.onblocked = () => reject(new Error('Database upgrade is blocked by another open MI 360 tab'));
    });
    return dbPromise;
  }

  async function withStore(mode, operation) {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE, mode);
      const store = tx.objectStore(STORE);
      let request;
      try { request = operation(store); }
      catch (error) { reject(error); return; }
      tx.oncomplete = () => resolve(request ? request.result : undefined);
      tx.onerror = () => reject(tx.error || new Error('Local database transaction failed'));
      tx.onabort = () => reject(tx.error || new Error('Local database transaction was cancelled'));
    });
  }

  async function listProjects() {
    if (backend !== 'indexeddb') {
      const fallback = backend === 'memory' ? [...MEMORY.values()].map(clone) : safeReadFallback();
      return fallback.sort((a, b) => String(b.updatedAt).localeCompare(String(a.updatedAt)));
    }
    try {
      const list = await withStore('readonly', store => store.getAll());
      return (list || []).sort((a, b) => String(b.updatedAt).localeCompare(String(a.updatedAt)));
    } catch (_) {
      const list = safeReadFallback();
      return list.sort((a, b) => String(b.updatedAt).localeCompare(String(a.updatedAt)));
    }
  }

  async function getProject(id) {
    if (!id) return null;
    if (backend !== 'indexeddb') {
      const list = backend === 'memory' ? [...MEMORY.values()] : safeReadFallback();
      return list.find(project => project.id === id) || null;
    }
    try { return (await withStore('readonly', store => store.get(id))) || null; }
    catch (_) { const list = safeReadFallback(); return list.find(project => project.id === id) || null; }
  }

  async function saveProject(project) {
    const record = clone(project);record.progress=progressOf(record);
    record.updatedAt = now();
    if (!record.createdAt) record.createdAt = record.updatedAt;
    try {
      if (backend !== 'indexeddb') throw new Error('Use browser-storage fallback');
      await withStore('readwrite', store => store.put(record));
      backend = 'indexeddb';
    } catch (_) {
      let list;
      if (backend === 'memory') list = [...MEMORY.values()].map(clone);
      else if (backend === 'indexeddb') { try { list = await withStore('readonly', store => store.getAll()); } catch (_) { list = safeReadFallback(); } }
      else list = safeReadFallback();
      const index = list.findIndex(item => item.id === record.id);
      if (index >= 0) list[index] = record; else list.push(record);
      safeWriteFallback(list);
    }
    return clone(record);
  }

  async function deleteProject(id) {
    try {
      if (backend !== 'indexeddb') throw new Error('Use browser-storage fallback');
      await withStore('readwrite', store => store.delete(id));
      backend = 'indexeddb';
    } catch (_) {
      let list;
      if (backend === 'memory') list = [...MEMORY.values()];
      else if (backend === 'indexeddb') { try { list = await withStore('readonly', store => store.getAll()); } catch (_) { list = safeReadFallback(); } }
      else list = safeReadFallback();
      safeWriteFallback(list.filter(item => item.id !== id));
    }
    return true;
  }

  function emptyProject(input = {}) {
    const timestamp = now();
    return {
      schemaVersion: 1,
      id: makeId(),
      title: input.title || 'Untitled research project',
      researchArea: input.researchArea || '',
      researchQuestion: input.researchQuestion || '',
      materialSystem: input.materialSystem || '',
      application: input.application || '',
      objective: input.objective || '',
      methodFamily: input.methodFamily || '',
      softwareId: input.softwareId || '',
      status: input.status || 'planning',
      progress: 0,
      tags: Array.isArray(input.tags) ? input.tags : [],
      source: input.source || { type: 'manual', label: 'Created in Personal Research Workspace' },
      researchContext: input.researchContext || null,
      notes: Array.isArray(input.notes) ? input.notes : [],
      literature: Array.isArray(input.literature) ? input.literature : [],
      experiments: Array.isArray(input.experiments) ? input.experiments : [],
      materials: Array.isArray(input.materials) ? input.materials : [],
      milestones: Array.isArray(input.milestones) ? input.milestones : [
        { id: makeId(), title: 'Define a focused research question', done: false },
        { id: makeId(), title: 'Map recent literature and evidence', done: false },
        { id: makeId(), title: 'Confirm method, access and resources', done: false },
        { id: makeId(), title: 'Plan verification and validation', done: false }
      ],
      createdAt: timestamp,
      updatedAt: timestamp,
      lastOpenedAt: timestamp
    };
  }

  async function createProject(input = {}) {
    const project = emptyProject(input);
    project.progress = progressOf(project);
    return saveProject(project);
  }

  function progressOf(project) {
    const milestones = Array.isArray(project.milestones) ? project.milestones : [];
    if (!milestones.length) return 0;
    return Math.round(milestones.filter(item => item.done).length / milestones.length * 100);
  }

  const tr76=(a,b)=>document.documentElement.lang==='bn'?b:a;
  function duplicate(items,item,skip){
    const norm=s=>String(s||'').trim().toLowerCase().replace(/\s+/g,' ');
    const ref=s=>norm(s).replace(/^(?:doi:\s*|https?:\/\/(?:dx\.)?doi\.org\/)/,'').replace(/\/$/,'');
    return items.some(x=>x!==skip&&(ref(item.doi)&&ref(x.doi)?ref(x.doi)===ref(item.doi):norm(x.title)===norm(item.title)&&(!x.year||!item.year||String(x.year)===String(item.year))));
  }
  function passportKey(p){
    return JSON.stringify([p.createdAt,p.primarySignal,p.deepAnswers,p.selectedSignals,p.selectedNicheId,p.methods,p.readiness,p.discoveryRoute?.map(s=>s?.otherText)])
  }
  async function matchPassport(p){return p.createdAt&&(await listProjects()).find(x=>x.researchContext&&passportKey(x.researchContext)===passportKey(p))}
  function sources76(passport){
    const items=[];
    for(const r of passport.researchGuide?.references||[]){
      if(!r.title||!/^https?:\/\//i.test(r.url))continue;
      const item={id:makeId(),title:String(r.title),doi:r.url,reading:'queue',notes:'',createdAt:now()};
      if(!duplicate(items,item))items.push(item);
    }
    return items;
  }
  function day76(days=0){const d=new Date();d.setDate(d.getDate()+days);return new Date(d.getTime()-d.getTimezoneOffset()*60000).toISOString().slice(0,10)}
  function plan76(){return [
    [30,'Define a question and compare the evidence in three sources','একটি প্রশ্ন নির্ধারণ করে তিনটি উৎসের প্রমাণ তুলনা করো'],
    [60,'Choose a method and document a small pilot study','পদ্ধতি বেছে ছোট পরিসরে পরীক্ষার ফল নথিভুক্ত করো'],
    [90,'Check the results and review limitations with a supervisor','ফল যাচাই করে তত্ত্বাবধায়কের সঙ্গে সীমাবদ্ধতা আলোচনা করো']
  ].map(([days,en,bn])=>({id:makeId(),title:tr76(en,bn),en,bn,due:day76(days),done:false}))}
  document.addEventListener('click',async event=>{
    const btn=event.target.closest('[data-paper76]');if(!btn)return;
    const paper=JSON.parse(btn.dataset.paper76);
    const dlg=document.createElement('dialog');dlg.className='paper76';
    const title=document.createElement('strong');title.textContent=paper.title;dlg.append(title);
    const choice=document.createElement('select');choice.setAttribute('aria-label',tr76('Project','প্রজেক্ট'));
    for(const p of await listProjects())choice.add(new Option(p.title,p.id));
    choice.add(new Option(tr76('+ New reading project','+ নতুন পাঠ প্রজেক্ট'),''));
    const row=document.createElement('div');row.className='row76';
    const status=document.createElement('p');status.setAttribute('role','status');
    const cancel=document.createElement('button'),save=document.createElement('button');
    cancel.className=save.className='action76';cancel.textContent=tr76('Close','বন্ধ করো');save.textContent=tr76('Save to project','প্রজেক্টে রাখো');
    row.append(cancel,save);dlg.append(choice,row,status);document.body.append(dlg);dlg.showModal();
    cancel.onclick=()=>dlg.close();dlg.onclose=()=>dlg.remove();
    choice.onchange=()=>{status.replaceChildren();save.disabled=false};
    save.onclick=async()=>{
      save.disabled=choice.disabled=true;
      try{
        const p=choice.value?await getProject(choice.value):emptyProject({title:tr76('Reading list','পাঠ তালিকা')});
        const exists=duplicate(p.literature,paper);
        if(!exists){p.literature.push({...paper,id:makeId(),reading:'queue',createdAt:now()});await saveProject(p)}
        status.textContent=exists?tr76('Already saved. ','আগেই রাখা হয়েছে। '):tr76('Saved. ','রাখা হয়েছে। ');
        const link=document.createElement('a');link.href='workspace.html?project='+encodeURIComponent(p.id)+'&tab=literature';link.className='action76';link.textContent=tr76('Open library →','লাইব্রেরি খোলো →');status.append(link);
        if(!choice.value){choice.add(new Option(p.title,p.id));choice.value=p.id}
      }catch{status.textContent=tr76('Save failed. Try again.','সংরক্ষণ ব্যর্থ। আবার চেষ্টা করো।');save.disabled=false}
      choice.disabled=false;
    }
  });
  async function createFromPassport(passport) {
    if (!passport || typeof passport !== 'object') throw new Error('Research Passport data is unavailable');
    const previous=await matchPassport(passport);if(previous)return previous;
    const first = passport.possibleResearchInterests?.[0];
    const preferredLanguage = document.documentElement.lang === 'bn' ? 'bn' : 'en';
    const firstTitle = first?.title;
    const title = (typeof firstTitle === 'string' ? firstTitle : firstTitle?.[preferredLanguage] || firstTitle?.en || firstTitle?.bn) || 'Research project from Research Passport';
    const routeQuestion = passport.discoveryRoute?.[2]?.label || passport.discoveryRoute?.find(item => item && item.id && item.label && /question|প্রশ্ন/i.test(String(item.label)))?.label;
    const guideQuestion = passport.researchGuide?.researchQuestions?.[0];
    const question = (typeof routeQuestion === 'string' ? routeQuestion : routeQuestion?.[preferredLanguage] || routeQuestion?.en || routeQuestion?.bn) || (typeof guideQuestion === 'string' ? guideQuestion : guideQuestion?.[preferredLanguage] || guideQuestion?.en || guideQuestion?.bn) || title;
    const note = {
      id: makeId(),
      title: preferredLanguage === 'bn' ? 'Research Passport থেকে Imported Note' : 'Imported Research Passport',
      body: String(passport.text || 'Research Passport context imported from the Research Arena.'),
      createdAt: now(), updatedAt: now(), tags: ['research-arena', 'passport']
    };
    return createProject({
      title,
      researchArea: title,
      researchQuestion: question,
      objective: preferredLanguage === 'bn' ? 'এই Exploratory Direction-কে নির্দিষ্ট, বাস্তবসম্মত ও যাচাইযোগ্য Research Question-এ রূপ দাও।' : 'Refine this exploratory direction into a focused, feasible research question.',
      source: { type: 'research-arena', label: 'Research Arena · Research Passport' },
      researchContext: clone(passport),
      notes: [note], milestones:plan76(), literature:sources76(passport),
      tags: ['research-arena', 'passport-import']
    });
  }

  async function exportBackup() {
    const projects = await listProjects();
    return {
      schema: 'mi360-personal-research-workspace-backup',
      schemaVersion: 1,
      exportedAt: now(),
      application: 'MI 360 Personal Research Workspace',
      learning:window.MIStudy?.get(), storageModel: 'local-first-browser-storage',
      projects
    };
  }

  async function importBackup(payload, mode = 'merge') {
    if (!payload || payload.schema !== 'mi360-personal-research-workspace-backup' || payload.schemaVersion !== 1 || !Array.isArray(payload.projects)) {
      throw new Error('This file is not a supported MI 360 Workspace backup.');
    }
    if (payload.projects.length > 10000) throw new Error('The backup contains too many projects to import safely.');
    const valid = payload.projects.filter(project => project && typeof project.id === 'string' && typeof project.title === 'string');
    if (valid.length !== payload.projects.length) throw new Error('One or more project records are incomplete. No data was imported.');
    const existing = mode === 'replace' ? [] : await listProjects();
    const byId = new Map(existing.map(project => [project.id, project]));
    valid.forEach(project => {
      const record = clone(project);
      record.schemaVersion = 1;
      record.notes = Array.isArray(record.notes) ? record.notes : [];
      record.literature = Array.isArray(record.literature) ? record.literature : [];
      record.experiments = Array.isArray(record.experiments) ? record.experiments : [];
      record.materials = Array.isArray(record.materials) ? record.materials : [];
      record.milestones = Array.isArray(record.milestones) ? record.milestones : [];
      record.progress = progressOf(record);
      byId.set(record.id, record);
    });
    const all = [...byId.values()];
    try {
      if (backend !== 'indexeddb') throw new Error('Use browser-storage fallback');
      const db = await openDB();
      await new Promise((resolve, reject) => {
        const tx = db.transaction(STORE, 'readwrite');
        const store = tx.objectStore(STORE);
        if (mode === 'replace') store.clear();
        all.forEach(project => store.put(project));
        tx.oncomplete = resolve;
        tx.onerror = () => reject(tx.error || new Error('Backup import failed'));
        tx.onabort = () => reject(tx.error || new Error('Backup import cancelled'));
      });
      backend = 'indexeddb';
    } catch (_) { safeWriteFallback(all); }
    if(payload.learning)window.MIStudy?.merge(payload.learning);return { imported: valid.length, total: all.length };
  }

  async function getStorageInfo() {
    let persistent = null;
    try { if (navigator.storage?.persisted) persistent = await navigator.storage.persisted(); } catch (_) {}
    return { backend, persistent };
  }

  window.MI360WorkspaceStore = {
    createProject, createFromPassport, getProject, listProjects, saveProject, deleteProject,
    duplicate,day76,sources76,exportBackup, importBackup, getStorageInfo, progressOf
  };

  // Bridge the Research Arena's completed Passport into a real local Workspace project.
  document.addEventListener('mi360:passport-ready', () => {
    const passport = window.MI360_RA_EXPORT_PASSPORT?.();
    const actions = document.querySelector('#raxPassportContent .rax-passport-actions');
    if (!passport || !actions || actions.querySelector('#raxCreateWorkspaceProject')) return;
    const language = document.documentElement.lang === 'bn' ? 'bn' : 'en';
    const button = document.createElement('button');
    button.type = 'button';
    button.id = 'raxCreateWorkspaceProject';
    button.className = 'button button-primary button-small';
    const setLabel = lang => { button.textContent = lang === 'bn' ? 'Workspace-এ Project তৈরি করো' : 'Create project in Workspace'; };
    setLabel(language);
    button.addEventListener('click', async () => {
      button.disabled = true;
      button.textContent = document.documentElement.lang === 'bn' ? 'সংরক্ষণ হচ্ছে…' : 'Saving project…';
      try {
        const record = window.MI360_RA_EXPORT_PASSPORT?.();
        const project = await createFromPassport(record);
        window.location.href = `workspace.html?project=${encodeURIComponent(project.id)}&from=research`;
      } catch (error) {
        button.disabled = false;
        button.textContent = document.documentElement.lang === 'bn' ? 'আবার চেষ্টা করো' : 'Try again';
        const status = document.createElement('span');
        status.className = 'rax-workspace-save-error';
        status.setAttribute('role', 'status');
        status.textContent = error.message || 'Could not save the project.';
        actions.append(status);
      }
    });
    actions.prepend(button);
    matchPassport(passport).then(existing=>{if(existing){button.textContent=tr76('Open linked project','সংযুক্ত প্রজেক্ট খোলো')}});
    window.addEventListener('mi360:language-change', event => setLabel(event.detail?.language || 'en'));
  });
})();
