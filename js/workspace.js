(() => {
  'use strict';
  const $ = selector => document.querySelector(selector);
  const $$ = selector => Array.from(document.querySelectorAll(selector));
  const registry = window.MI360_COMPUTATIONAL_REGISTRY || { categories: [], software: [] };
  const store = window.MI360WorkspaceStore;
  const params = new URLSearchParams(location.search);
  const translations = {
    en: {
      skip:'Skip to main content', navRoadmap:'8-Term Roadmap', navResearch:'Research Arena', navComputational:'Computational Hub', navWorkspace:'Research Workspace', navApparatus:'Apparatus & Lab Decoder', navFun:'Phenomenal', navCreator:'Creator', heroTitle:'Your research, <em>in one place.</em>', heroLead:'Turn a research direction into an organised project. Keep your notes, literature, experiments, data records and computational choices together.', backResearch:'Explore Research Arena', backComputational:'Explore Computational Hub', privacyTitle:'Stored in this browser · no account', privacyText:"Your workspace uses this browser's local database. There is no account or automatic cloud sync. Anyone with access to this browser profile may be able to access these records. Export a backup before changing devices or clearing browser data. Do not store confidential or sensitive research data here.", checkingStorage:'Checking local storage…', deskKicker:'YOUR RESEARCH DESK', deskTitle:'Projects & research records', deskIntro:'Create a project manually, or bring your Research Passport or a computational tool into a new project.', newProject:'New project', importBackup:'Import backup', exportBackup:'Export all data', statProjects:'Projects', statNotes:'Research notes', statLiterature:'Literature records', statExperiments:'Experiment records', projectListTitle:'My projects', searchLabel:'Search projects', searchPlaceholder:'Search by project or material', listEmpty:'No projects yet. Create your first project.', emptyKicker:'START YOUR RESEARCH JOURNEY', emptyTitle:'A clear question is a strong beginning.', emptyText:'Create a project to organise the question, evidence, methods and next steps. Your first project can start from the Research Arena or Computational Hub.', createFirst:'Create your first project', editProject:'Edit', exportProject:'Export project', deleteProject:'Delete', projectProgress:'Project checklist', tabOverview:'Overview', tabNotes:'Notes', tabLiterature:'Literature', tabExperiments:'Experiments', tabMaterials:'Data & code', projectEditorKicker:'PROJECT SETUP', createProjectTitle:'Create a research project', editProjectTitle:'Edit research project', fieldTitle:'Project title *', fieldArea:'Research area', fieldStatus:'Project status', fieldQuestion:'Research question', fieldMaterial:'Material / system', fieldApplication:'Application / context', fieldObjective:'Objective and scope', fieldMethod:'Computational method family', fieldSoftware:'Software / tool', editorNote:'You can change these details later. Keep your research question and evidence central when choosing a method or tool.', cancel:'Cancel', saveProject:'Save project', statusPlanning:'Planning', statusActive:'Active', statusPaused:'Paused', statusCompleted:'Completed', untitled:'Untitled research project', saved:'Project saved.', deleted:'Project deleted.', backupDownloaded:'Workspace backup exported.', backupImported:'Backup imported.', backupError:'Could not read this backup. Check that it is a valid MI 360 Workspace JSON file.', noProject:'Project not found. It may have been removed from this browser.', storageIndexed:'IndexedDB is active. Your project data is stored locally in this browser.', storageFallback:'IndexedDB is unavailable. A local browser-storage fallback is being used; export backups regularly.', storageMemory:'Persistent browser storage is unavailable. This session may not survive closing the tab; export your data if possible.', storagePersistent:' Browser storage persistence is enabled where supported.', storageNotPersistent:' Browser storage persistence is not guaranteed; keep a separate backup.', noQuestion:'No research question has been recorded yet.', noDetails:'No details added yet.', checklist:'Next steps', addMilestone:'Add a next step', milestonePlaceholder:'e.g. Compare two recent review papers', add:'Add', remove:'Remove', sourceResearch:'Research Arena · Research Passport', sourceComputational:'Computational Hub', sourceManual:'Created in Personal Research Workspace', notesTitle:'Research notes', noteTitle:'Note title', noteBody:'Write an observation, idea, meeting note or decision…', addNote:'Add note', noNotes:'No notes in this project yet.', literatureTitle:'Literature library', paperTitle:'Paper / source title', authors:'Authors', year:'Year', doi:'DOI or URL', readingNotes:'Key findings, method and limitations', addLiterature:'Add literature record', noLiterature:'No literature records yet.', experimentsTitle:'Experiment records', experimentName:'Experiment / simulation name', date:'Date', protocol:'Method / protocol', conditions:'Conditions and parameters', observation:'Observations', result:'Result / output', addExperiment:'Add experiment record', noExperiments:'No experiment records yet.', materialsTitle:'Data & code records', materialIntro:'Store a file reference and optional text/code snippet. This Workspace does not upload or copy binary files.', materialKind:'Record type', kindData:'Dataset / data', kindCode:'Code / script', recordName:'Record name', format:'Format / version', reference:'File name, local path or URL', description:'Description and provenance', content:'Optional text or code snippet', addMaterial:'Add record', noMaterials:'No data or code records yet.', selectedTool:'Selected tool', methodNotSet:'Method not selected', toolNotSet:'Software not selected', researchContext:'Imported Research Passport', noResearchContext:'No Research Passport is linked to this project.', possibleInterests:'Possible research interests', viewPassport:'Open Research Arena', confirmDelete:'Delete this project and its local records? This cannot be undone unless you have a backup.', confirmImport:'Merge the projects and any completed learning items in this backup with this device?', confirmOverwrite:'A project with this ID already exists. Import will replace the matching project. Continue?', titleRequired:'Enter a project title before saving.', selectTool:'Not selected', selected:'Selected', completed:'Completed', pending:'Not complete', lastUpdated:'Updated', created:'Created', progress:'Progress', emptyListSearch:'No projects match this search.', close:'Close', importedPassport:'Research Passport imported from the Research Arena.', notConfidential:'Do not use this browser workspace as a secure archive for confidential, personal or regulated data.', browserOnly:'This data stays in this browser profile. It is not automatically shared with other visitors or devices.', noFile:'Choose a JSON backup file first.', projectExported:'Project exported.', titlePlaceholder:'e.g. Corrosion behaviour of coated steel', areaPlaceholder:'e.g. Corrosion & coatings', questionPlaceholder:'What exactly do you want to investigate?', materialPlaceholder:'e.g. Low-carbon steel', applicationPlaceholder:'e.g. Coastal infrastructure', objectivePlaceholder:'Define the material, condition, variable and measurable outcome.', doiPlaceholder:'10.xxxx/... or https://...', formatPlaceholder:'CSV, POSCAR, Python…', referencePlaceholder:'filename.csv or https://…'
    },
    bn: {
      skip:'মূল কনটেন্টে যাও', navRoadmap:'৮-টার্ম রোডম্যাপ', navResearch:'রিসার্চ এরিনা', navComputational:'কম্পিউটেশনাল হাব', navWorkspace:'রিসার্চ Workspace', navApparatus:'যন্ত্রপাতি ও ল্যাব গাইড', navFun:'মজার Phenomena', navCreator:'নির্মাতা', heroTitle:'তোমার Research, <em>এক জায়গায়।</em>', heroLead:'একটি Research Direction-কে গোছানো Project-এ রূপ দাও। Notes, Literature, Experiment, Data Record ও Computational Choice একসঙ্গে রাখো।', backResearch:'Research Arena ঘুরে দেখো', backComputational:'Computational Hub ঘুরে দেখো', privacyTitle:'এই Browser-এই সংরক্ষিত · কোনো Account নেই', privacyText:'এই Workspace তোমার Browser-এর Local Database ব্যবহার করে। কোনো Account বা Automatic Cloud Sync নেই। এই Browser Profile ব্যবহার করতে পারে এমন অন্য কেউ Data দেখতে পারে। Device বদলানো বা Browser Data Clear করার আগে Backup Export করো। Confidential বা Sensitive Research Data এখানে রেখো না।', checkingStorage:'Local Storage পরীক্ষা হচ্ছে…', deskKicker:'তোমার RESEARCH DESK', deskTitle:'Project ও Research Record', deskIntro:'নিজে Project তৈরি করো, অথবা Research Passport কিংবা Computational Tool থেকে নতুন Project শুরু করো।', newProject:'নতুন Project', importBackup:'Backup Import', exportBackup:'সব Data Export', statProjects:'Project', statNotes:'Research Note', statLiterature:'Literature Record', statExperiments:'Experiment Record', projectListTitle:'আমার Project', searchLabel:'Project খুঁজো', searchPlaceholder:'Project বা Material দিয়ে খুঁজো', listEmpty:'এখনো কোনো Project নেই। প্রথম Project তৈরি করো।', emptyKicker:'তোমার Research Journey শুরু করো', emptyTitle:'একটি পরিষ্কার প্রশ্নই ভালো শুরু।', emptyText:'Research Question, Evidence, Method ও পরবর্তী কাজ গুছিয়ে রাখতে Project তৈরি করো। Research Arena বা Computational Hub থেকেও শুরু করতে পারো।', createFirst:'প্রথম Project তৈরি করো', editProject:'Edit', exportProject:'Project Export', deleteProject:'Delete', projectProgress:'Project Checklist', tabOverview:'Overview', tabNotes:'Notes', tabLiterature:'Literature', tabExperiments:'Experiment', tabMaterials:'Data ও Code', projectEditorKicker:'PROJECT SETUP', createProjectTitle:'নতুন Research Project', editProjectTitle:'Research Project Edit', fieldTitle:'Project Title *', fieldArea:'Research Area', fieldStatus:'Project Status', fieldQuestion:'Research Question', fieldMaterial:'Material / System', fieldApplication:'Application / Context', fieldObjective:'Objective ও Scope', fieldMethod:'Computational Method Family', fieldSoftware:'Software / Tool', editorNote:'এই তথ্য পরে পরিবর্তন করতে পারো। Method বা Tool নির্বাচনের সময় Research Question ও প্রমাণকে গুরুত্ব দাও।', cancel:'বাতিল', saveProject:'Project Save', statusPlanning:'পরিকল্পনা', statusActive:'চলমান', statusPaused:'স্থগিত', statusCompleted:'সম্পন্ন', untitled:'নামহীন Research Project', saved:'Project সংরক্ষণ হয়েছে।', deleted:'Project মুছে ফেলা হয়েছে।', backupDownloaded:'Workspace Backup Export হয়েছে।', backupImported:'Backup Import হয়েছে।', backupError:'এই Backup পড়া যায়নি। এটি MI 360 Workspace-এর সঠিক JSON File কি না যাচাই করো।', noProject:'Project পাওয়া যায়নি। এটি হয়তো এই Browser থেকে মুছে ফেলা হয়েছে।', storageIndexed:'IndexedDB সক্রিয়। Project Data এই Browser-এ সংরক্ষিত হচ্ছে।', storageFallback:'IndexedDB পাওয়া যায়নি। Browser-এর বিকল্প Local Storage ব্যবহার হচ্ছে; নিয়মিত Backup Export করো।', storageMemory:'Persistent Browser Storage পাওয়া যাচ্ছে না। Tab বন্ধ করলে এই Session-এর Data হারাতে পারে; সম্ভব হলে Export করো।', storagePersistent:' Browser Storage Persistence সক্রিয়, যেখানে সমর্থিত।', storageNotPersistent:' Browser Storage Persistence নিশ্চিত নয়; আলাদা Backup রাখো।', noQuestion:'এখনো কোনো Research Question লেখা হয়নি।', noDetails:'এখনো বিস্তারিত তথ্য যোগ করা হয়নি।', checklist:'পরবর্তী কাজ', addMilestone:'পরবর্তী কাজ যোগ করো', milestonePlaceholder:'যেমন: সাম্প্রতিক দুটি Review Paper তুলনা', add:'যোগ করো', remove:'মুছে ফেলো', sourceResearch:'Research Arena · Research Passport', sourceComputational:'Computational Hub', sourceManual:'Personal Research Workspace-এ তৈরি', notesTitle:'Research Notes', noteTitle:'Note-এর Title', noteBody:'Observation, Idea, Meeting Note বা Decision লেখো…', addNote:'Note যোগ করো', noNotes:'এই Project-এ এখনো Note নেই।', literatureTitle:'Literature Library', paperTitle:'Paper / Source-এর Title', authors:'Author', year:'Year', doi:'DOI বা URL', readingNotes:'মূল Finding, Method ও Limitation', addLiterature:'Literature Record যোগ করো', noLiterature:'এখনো কোনো Literature Record নেই।', experimentsTitle:'Experiment Record', experimentName:'Experiment / Simulation-এর নাম', date:'তারিখ', protocol:'Method / Protocol', conditions:'Condition ও Parameter', observation:'Observation', result:'Result / Output', addExperiment:'Experiment Record যোগ করো', noExperiments:'এখনো কোনো Experiment Record নেই।', materialsTitle:'Data ও Code Record', materialIntro:'File Reference এবং ঐচ্ছিক Text/Code Snippet সংরক্ষণ করো। এই Workspace Binary File Upload বা Copy করে না।', materialKind:'Record Type', kindData:'Dataset / Data', kindCode:'Code / Script', recordName:'Record-এর নাম', format:'Format / Version', reference:'File Name, Local Path বা URL', description:'Description ও Provenance', content:'ঐচ্ছিক Text বা Code Snippet', addMaterial:'Record যোগ করো', noMaterials:'এখনো কোনো Data বা Code Record নেই।', selectedTool:'নির্বাচিত Tool', methodNotSet:'Method নির্বাচন করা হয়নি', toolNotSet:'Software নির্বাচন করা হয়নি', researchContext:'Imported Research Passport', noResearchContext:'এই Project-এর সঙ্গে কোনো Research Passport যুক্ত নেই।', possibleInterests:'সম্ভাব্য Research Interest', viewPassport:'Research Arena খোলো', confirmDelete:'এই Project ও এর Local Record মুছে ফেলবে? Backup না থাকলে এটি ফিরিয়ে আনা যাবে না।', confirmImport:'ব্যাকআপের প্রজেক্ট ও শেখার অগ্রগতি এই ডিভাইসের তথ্যের সঙ্গে যুক্ত করবে?', confirmOverwrite:'একই ID-এর Project আগে থেকেই আছে। Import করলে সেটি Replace হবে। এগোবে?', titleRequired:'Save করার আগে Project Title লিখো।', selectTool:'নির্বাচিত নয়', selected:'নির্বাচিত', completed:'সম্পন্ন', pending:'অসম্পন্ন', lastUpdated:'আপডেট', created:'তৈরি', progress:'অগ্রগতি', emptyListSearch:'এই Search-এ কোনো Project পাওয়া যায়নি।', close:'বন্ধ করো', importedPassport:'Research Arena থেকে Research Passport Import হয়েছে।', notConfidential:'Confidential, ব্যক্তিগত বা নিয়ন্ত্রিত Data-এর Secure Archive হিসেবে এই Browser Workspace ব্যবহার করো না।', browserOnly:'এই Data এই Browser Profile-এই থাকে। অন্য Visitor বা Device-এর সঙ্গে Automatic Share হয় না।', noFile:'প্রথমে একটি JSON Backup File নির্বাচন করো।', projectExported:'Project Export হয়েছে।', titlePlaceholder:'যেমন: Coated Steel-এর Corrosion Behaviour', areaPlaceholder:'যেমন: Corrosion ও Coating', questionPlaceholder:'ঠিক কোন বিষয়টি অনুসন্ধান করতে চাও?', materialPlaceholder:'যেমন: Low-carbon Steel', applicationPlaceholder:'যেমন: Coastal Infrastructure', objectivePlaceholder:'Material, Condition, Variable ও Measurable Outcome নির্দিষ্ট করো।', doiPlaceholder:'10.xxxx/... অথবা https://...', formatPlaceholder:'CSV, POSCAR, Python…', referencePlaceholder:'filename.csv অথবা https://…'
    }
  };
  Object.assign(translations.en, {
    workspaceTitle:'My Workspace', workspaceLead:'Keep your research notes, literature, experiments, data and code together.', projectListTitle:'Projects',
    inboxTitle:'Research records', inboxKicker:'RESEARCH INBOX', inboxLead:'Save a note, paper, experiment or code record right away. You do not need to create a project first.',
    inboxHint:'These records stay here until you move them into a project.', inboxEmpty:'Your research inbox is ready. Choose Notes, Literature, Experiments or Data & code above to add your first record.',
    moveToProject:'Move to project', chooseProject:'Choose a project…', movedRecord:'Record moved to project.',
    unassignedRecords:'Research records', noProjectsYet:'No projects yet. You can still save research records above.'
  });
  Object.assign(translations.bn, {
    workspaceTitle:'My Workspace', workspaceLead:'তোমার Research Note, Literature, Experiment, Data ও Code এক জায়গায় রাখো।', projectListTitle:'Projects',
    inboxTitle:'Research records', inboxKicker:'RESEARCH INBOX', inboxLead:'সরাসরি Note, Paper, Experiment বা Code Record সংরক্ষণ করো। আগে Project তৈরি করার প্রয়োজন নেই।',
    inboxHint:'কোনো Project-এ যুক্ত না করা পর্যন্ত Record-গুলো এখানে থাকবে।', inboxEmpty:'তোমার Research Inbox প্রস্তুত। প্রথম Record যোগ করতে উপরের Notes, Literature, Experiments অথবা Data & code বেছে নাও।',
    moveToProject:'Project-এ সরাও', chooseProject:'একটি Project বেছে নাও…', movedRecord:'Record Project-এ সরানো হয়েছে।',
    unassignedRecords:'Research records', noProjectsYet:'এখনো কোনো Project নেই। তবুও উপরের Tab থেকে Research Record সংরক্ষণ করতে পারো।'
  });
  let language = 'en';
  let projects = [];
  let allWorkspaceProjects = [];
  let inboxProject = null;
  let selectedProject = null;
  let activeTab = 'overview';
  let editingId = null;
  let draftContext = null;
  let storageInfo = null;

  const t = key => translations[language][key] ?? translations.en[key] ?? key;
  const esc = value => String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const id = () => (crypto?.randomUUID ? crypto.randomUUID() : `rec-${Date.now()}-${Math.random().toString(36).slice(2,8)}`);
  const formatDate = value => {
    if (!value) return ' - ';
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return esc(value);
    return new Intl.DateTimeFormat(language === 'bn' ? 'bn-BD' : 'en-GB', {year:'numeric',month:'short',day:'numeric'}).format(date);
  };
  const localized = value => {
    if (value == null) return '';
    if (typeof value === 'string') return value;
    return value[language] || value.en || value.bn || '';
  };
  const softwareById = softwareId => registry.software.find(item => item.id === softwareId);
  const categoryById = categoryId => registry.categories.find(item => item.id === categoryId);
  const statusLabel = status => ({planning:t('statusPlanning'),active:t('statusActive'),paused:t('statusPaused'),completed:t('statusCompleted')})[status] || t('statusPlanning');

  function applyLanguage(next) {
    language = next === 'bn' ? 'bn' : 'en';
    document.documentElement.lang = language;
    document.body.classList.toggle('lang-bn', language === 'bn');
    try { localStorage.setItem('mi360-language', language); } catch (_) {}
    $$('[data-ws]').forEach(element => {
      const value = t(element.dataset.ws);
      if (value.includes('<em>')) element.innerHTML = value;
      else element.textContent = value;
    });
    $$('[data-ws-placeholder]').forEach(element => element.placeholder = t(element.dataset.wsPlaceholder));
    $('#wsLanguageToggle .lang-en').classList.toggle('active', language === 'en');
    $('#wsLanguageToggle .lang-bn').classList.toggle('active', language === 'bn');
    $('#wsLanguageToggle').setAttribute('aria-label', language === 'bn' ? 'ইংরেজিতে পরিবর্তন করো' : 'Switch language to Bengali');
    $('#menuToggle').setAttribute('aria-label', language === 'bn' ? 'মেনু খোলো' : 'Open navigation');
    $('.site-header nav').setAttribute('aria-label', language === 'bn' ? 'প্রধান নেভিগেশন' : 'Main navigation');
    $('.ws-privacy').setAttribute('aria-label', language === 'bn' ? 'Local Storage ও Privacy তথ্য' : 'Local storage and privacy information');
    $('.ws-project-panel').setAttribute('aria-label', language === 'bn' ? 'নির্বাচিত Research Project' : 'Selected research project');
    $('#wsCloseDialog').setAttribute('aria-label', language === 'bn' ? 'Project Editor বন্ধ করো' : 'Close project editor');
    $('#wsProjectList').setAttribute('aria-label', language === 'bn' ? 'Research Project-এর তালিকা' : 'Research projects');
    $('.ws-tabs').setAttribute('aria-label', language === 'bn' ? 'Workspace-এর বিভাগ' : 'Workspace sections');
    const methodValue = $('#wsFieldMethod')?.value || '';
    const softwareValue = $('#wsFieldSoftware')?.value || '';
    if ($('#wsFieldMethod')) {
      populateSelectors();
      $('#wsFieldMethod').value = methodValue;
      updateSoftwareSelector(softwareValue);
      const statusOptions = $('#wsFieldStatus').options;
      statusOptions[0].textContent = t('statusPlanning');
      statusOptions[1].textContent = t('statusActive');
      statusOptions[2].textContent = t('statusPaused');
      statusOptions[3].textContent = t('statusCompleted');
    }
    renderProjectList();
    if (storageInfo) updateStorageStatus();
    if (selectedProject) renderProjectView();
  }

  function toast(message) {
    const node = $('#wsToast');
    node.textContent = message;
    node.classList.add('is-visible');
    window.clearTimeout(toast.timer);
    toast.timer = window.setTimeout(() => node.classList.remove('is-visible'), 3200);
  }

  function populateSelectors() {
    const method = $('#wsFieldMethod');
    const software = $('#wsFieldSoftware');
    method.innerHTML = `<option value="">${esc(t('methodNotSet'))}</option>` + registry.categories.map(category => `<option value="${esc(category.id)}">${esc(category[language])}</option>`).join('');
    software.innerHTML = `<option value="">${esc(t('selectTool'))}</option>` + registry.categories.map(category => `<optgroup label="${esc(category[language])}">${registry.software.filter(item => item.categoryId === category.id).map(item => `<option value="${esc(item.id)}">${esc(item.name)}</option>`).join('')}</optgroup>`).join('');
  }

  function updateSoftwareSelector(selected = '') {
    const methodId = $('#wsFieldMethod').value;
    const allowed = registry.software.filter(item => !methodId || item.categoryId === methodId);
    $('#wsFieldSoftware').innerHTML = `<option value="">${esc(t('selectTool'))}</option>` + allowed.map(item => `<option value="${esc(item.id)}">${esc(item.name)}</option>`).join('');
    if (selected && allowed.some(item => item.id === selected)) $('#wsFieldSoftware').value = selected;
  }

  function renderStats() {
    const records = allWorkspaceProjects.length ? allWorkspaceProjects : projects;
    $('#wsStatProjects').textContent = projects.length;
    $('#wsStatNotes').textContent = records.reduce((sum, project) => sum + (project.notes?.length || 0), 0);
    $('#wsStatLiterature').textContent = records.reduce((sum, project) => sum + (project.literature?.length || 0), 0);
    $('#wsStatExperiments').textContent = records.reduce((sum, project) => sum + (project.experiments?.length || 0), 0);
    $('#wsProjectCount').textContent = projects.length;
  }

  function renderProjectList() {
    const query = $('#wsProjectSearch').value.trim().toLowerCase();
    const list = projects.filter(project => !query || [project.title,project.researchArea,project.materialSystem,project.researchQuestion].join(' ').toLowerCase().includes(query));
    const inboxCount = inboxProject ? ['notes','literature','experiments','materials'].reduce((sum,key)=>sum+(inboxProject[key]?.length||0),0) : 0;
    const inboxCard = inboxProject ? `<button type="button" role="listitem" class="ws-project-item ws-inbox-item${selectedProject?.id === inboxProject.id?' is-selected':''}" data-project-id="${esc(inboxProject.id)}" aria-current="${selectedProject?.id === inboxProject.id?'true':'false'}"><span class="ws-project-item-top"><strong>${esc(t('unassignedRecords'))}</strong><small class="ws-status">${inboxCount}</small></span><span class="ws-project-item-meta">${esc(t('inboxHint'))}</span></button>` : '';
    $('#wsProjectList').innerHTML = inboxCard + list.map(project => {
      const active = selectedProject?.id === project.id;
      const progress = window.MI360WorkspaceStore.progressOf(project);
      return `<button type="button" role="listitem" class="ws-project-item${active?' is-selected':''}" data-project-id="${esc(project.id)}" aria-current="${active?'true':'false'}"><span class="ws-project-item-top"><strong>${esc(project.title || t('untitled'))}</strong><small class="ws-status ws-status-${esc(project.status||'planning')}">${esc(statusLabel(project.status))}</small></span><span class="ws-project-item-meta">${esc(project.researchArea || project.materialSystem || t('noDetails'))}</span><span class="ws-mini-progress"><i style="width:${progress}%"></i></span><small class="ws-updated">${esc(t('lastUpdated'))}: ${esc(formatDate(project.updatedAt))}</small></button>`;
    }).join('');
    $('#wsProjectListEmpty').hidden = query ? list.length > 0 : projects.length > 0;
    if (query && !list.length) $('#wsProjectListEmpty').textContent = t('emptyListSearch');
    else $('#wsProjectListEmpty').textContent = t('noProjectsYet');
    renderStats();
  }

  function renderProjectView() {
    if (!['overview','notes','literature','experiments','materials'].includes(activeTab)) activeTab = 'overview';
    if (!selectedProject) return;
    const isInbox = selectedProject.isInbox === true;
    $('#wsProjectView').hidden = false;
    $('.ws-project-panel').setAttribute('aria-label', isInbox ? t('inboxTitle') : (language === 'bn' ? 'নির্বাচিত Research Project' : 'Selected research project'));
    $('#wsProjectHeading').hidden = isInbox;
    $('#wsProjectProgress').hidden = isInbox;
    if (!isInbox) {
      $('#wsProjectTitle').textContent = selectedProject.title || t('untitled');
      const source = selectedProject.source?.type === 'research-arena' ? t('sourceResearch') : selectedProject.source?.type === 'computational-hub' ? t('sourceComputational') : t('sourceManual');
      $('#wsProjectSource').textContent = source;
      $('#wsProjectMeta').textContent = `${statusLabel(selectedProject.status)} · ${t('created')}: ${formatDate(selectedProject.createdAt)} · ${t('lastUpdated')}: ${formatDate(selectedProject.updatedAt)}`;
      const progress = window.MI360WorkspaceStore.progressOf(selectedProject);
      $('#wsProgressLabel').textContent = `${progress}%`;
      $('#wsProgressFill').style.width = `${progress}%`;
      $('.ws-progress-track').setAttribute('aria-valuenow', String(progress));
      $('.ws-progress-track').setAttribute('aria-label', t('projectProgress'));
    }
    $$('.ws-tab').forEach(button => {
      const active = button.dataset.wsTab === activeTab;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-selected', String(active));
      button.tabIndex = active ? 0 : -1;
    });
    $('#wsTabPanel').setAttribute('aria-labelledby', `wsTab-${activeTab}`);
    renderTab();
  }

  const tr76=(en,bn)=>language==='bn'?bn:en;
  const states76=()=>({queue:tr76('To read','পড়ব'),reading:tr76('Reading','পড়ছি'),read:tr76('Read','পড়েছি')});
  const state76=x=>Object.hasOwn(states76(),x.reading)?x.reading:'queue';
  let search76='',filter76='',project76='';
  function tools76(){
    const p=selectedProject;
    if(project76!==p.id){search76=filter76='';project76=p.id}
    const field=(tag,label)=>{const e=document.createElement(tag);e.setAttribute('aria-label',label);return e};
    const row=()=>{const e=document.createElement('div');e.className='row76';return e};
    const button=label=>{const b=field('button',label);b.textContent=label;b.type='button';b.className='action76';return b};
    if(activeTab==='overview'){
      if (p.isInbox) return;
      const milestones=p.milestones,today=store.day76();
      const top=milestones.filter(x=>!x.done).sort((a,b)=>String(a.due||'9999').localeCompare(String(b.due||'9999')))[0];
      const summary=document.createElement('div');summary.className='learn76';
      const strong=document.createElement('strong');strong.textContent=top?tr76('Next task · ','পরের কাজ · ')+(top[language]||top.title)+(top.due?' · '+top.due:''):tr76('No pending tasks','কোনো কাজ বাকি নেই');
      const info=document.createElement('div');info.textContent=milestones.filter(x=>!x.done&&x.due&&x.due<today).length+tr76(' overdue',' সময় পেরিয়েছে')+' · '+p.literature.filter(x=>x.reading==='read').length+'/'+p.literature.length+tr76(' sources read',' উৎস পড়া হয়েছে');
      summary.append(strong,info);$('#wsMilestoneForm').before(summary);
      $$('.ws-checklist [data-milestone-id]').forEach(box=>{
        const x=milestones.find(m=>m.id===box.dataset.milestoneId);if(!x)return;
        const label=box.parentElement;label.querySelector('span').textContent=x[language]||x.title;
        const date=field('input',tr76('Due date · ','শেষ তারিখ · ')+x.title);date.type='date';date.value=x.due||'';label.after(date);
        if(x.due&&x.due<today&&!x.done){const status=document.createElement('small');status.className='late76';status.textContent=tr76('Overdue','সময় পেরিয়েছে');date.after(status)}
        date.onchange=async()=>{x.due=date.value;await saveCurrent()};
      });
    }
    if(activeTab!=='literature')return;
    const sources=p.researchContext&&store.sources76(p.researchContext).filter(x=>!store.duplicate(p.literature,x));
    if(sources?.length){
      const add=button(tr76('Import missing Passport references','পাসপোর্টের বাকি সূত্র যোগ করো')+' · '+sources.length);
      add.onclick=async()=>{add.disabled=true;p.literature.push(...sources);filter76=search76='';await saveCurrent()};
      $('#wsLiteratureForm').before(add)
    }
    const form=$('#wsLiteratureForm'),bar=row(),search=field('input',tr76('Search library','লাইব্রেরি খুঁজুন')),sel=field('select',tr76('Reading status','পাঠের অবস্থা')),total=document.createElement('small');
    search.type='search';search.placeholder=tr76('Title, author, DOI, notes…','শিরোনাম, লেখক, DOI, নোট…');search.value=search76;
    const options=s=>Object.entries(states76()).forEach(([k,v])=>s.add(new Option(v,k)));
    sel.add(new Option(tr76('All sources','সব উৎস'),''));options(sel);sel.value=filter76;bar.append(search,sel,total);form.after(bar);
    const records=[];
    function apply(){
      search76=search.value;filter76=sel.value;let n=0;
      for(const [el,x] of records){
        el.hidden=!!((filter76&&filter76!==state76(x))||![x.title,x.authors,x.year,x.doi,x.notes].join(' ').toLowerCase().includes(search76.trim().toLowerCase()));
        if(!el.hidden)n++;
      }
      total.textContent=n+' / '+records.length;
    }
    search.oninput=sel.onchange=apply;
    $$('[data-remove-literature]').forEach(del=>{
      const x=p.literature.find(r=>r.id===del.dataset.removeLiterature);if(!x)return;
      records.push([del.closest('article'),x]);
      const actions=row(),status=field('select',tr76('Reading status · ','পাঠের অবস্থা · ')+x.title);
      options(status);status.value=state76(x);status.onchange=async()=>{x.reading=status.value;apply();await store.saveProject(p)};
      const edit=button(tr76('Edit','সম্পাদনা')),copy=button(tr76('Copy citation','সূত্র কপি'));
      edit.onclick=()=>{
        form.dataset.edit=x.id;
        for(const [k,v] of Object.entries({Title:'title',Authors:'authors',Year:'year',DOI:'doi',Notes:'notes'}))$('#wsLit'+k).value=x[v]||'';
        form.querySelector('[type=submit]').textContent=tr76('Save changes','পরিবর্তন রাখো');
        if(!form.querySelector('.action76')){const cancel=button(tr76('Cancel','বাতিল'));cancel.onclick=renderTab;form.append(cancel)}
        $('#wsLitTitle').focus()
      };
      copy.onclick=async()=>{
        const cite=[x.authors,x.year?'('+x.year+')':'',x.title,x.journal,x.doi?safeExternalUrl(x.doi):''].filter(Boolean).join('. ');
        try{await navigator.clipboard.writeText(cite);toast(tr76('Citation copied','সূত্র কপি হয়েছে'))}catch{const area=field('textarea',tr76('Citation','সূত্র'));area.value=cite;area.className='ws-input';actions.after(area);area.select()}
      };
      actions.append(status,edit,copy);del.before(actions)
    });apply();
  }
  function renderInboxOverview() {
    const counts = {notes:selectedProject.notes?.length||0,literature:selectedProject.literature?.length||0,experiments:selectedProject.experiments?.length||0,materials:selectedProject.materials?.length||0};
    return `<section class="ws-inbox-welcome"><div class="ws-kicker">${esc(t('inboxKicker'))}</div><h3>${esc(t('inboxTitle'))}</h3><p>${esc(t('inboxLead'))}</p><p class="ws-inbox-hint">${esc(t('inboxHint'))}</p><div class="ws-inbox-counts"><span>${counts.notes} ${esc(t('statNotes'))}</span><span>${counts.literature} ${esc(t('statLiterature'))}</span><span>${counts.experiments} ${esc(t('statExperiments'))}</span><span>${counts.materials} ${esc(t('tabMaterials'))}</span></div><p class="ws-inbox-empty">${esc(t('inboxEmpty'))}</p></section>`;
  }

  function renderTab() {
    const panel = $('#wsTabPanel');
    if (activeTab === 'overview' && selectedProject?.isInbox) panel.innerHTML = renderInboxOverview();
    else if (activeTab === 'overview') panel.innerHTML = renderOverview();
    else if (activeTab === 'notes') panel.innerHTML = renderNotes();
    else if (activeTab === 'literature') panel.innerHTML = renderLiterature();
    else if (activeTab === 'experiments') panel.innerHTML = renderExperiments();
    else if (activeTab === 'materials') panel.innerHTML = renderMaterials();
    tools76();
  }

  function infoCard(title, value) {
    return `<article class="ws-info-card"><h4>${esc(title)}</h4><p>${value ? esc(value) : `<span class="ws-muted">${esc(t('noDetails'))}</span>`}</p></article>`;
  }

  function renderOverview() {
    const project = selectedProject;
    const category = categoryById(project.methodFamily);
    const software = softwareById(project.softwareId);
    const milestones = project.milestones || [];
    const context = project.researchContext;
    const interests = context?.possibleResearchInterests || [];
    return `<div class="ws-overview-grid">
      ${infoCard(t('fieldQuestion'),project.researchQuestion)}
      ${infoCard(t('fieldArea'),project.researchArea)}
      ${infoCard(t('fieldMaterial'),project.materialSystem)}
      ${infoCard(t('fieldApplication'),project.application)}
      ${infoCard(t('fieldObjective'),project.objective)}
      ${infoCard(t('fieldMethod'),category?.[language] || t('methodNotSet'))}
      ${infoCard(t('fieldSoftware'),software?.name || t('toolNotSet'))}
    </div>
    <section class="ws-record-section"><div class="ws-record-head"><div><h4>${esc(t('checklist'))}</h4><p>${esc(t('projectProgress'))}: ${milestones.filter(item=>item.done).length}/${milestones.length}</p></div></div>
      <form id="wsMilestoneForm" class="ws-inline-form"><label class="sr-only" for="wsMilestoneTitle">${esc(t('addMilestone'))}</label><input id="wsMilestoneTitle" class="ws-input" maxlength="180" placeholder="${esc(t('milestonePlaceholder'))}"><button class="button button-ghost button-small" type="submit">${esc(t('add'))}</button></form>
      <ul class="ws-checklist">${milestones.map(item=>`<li><label><input type="checkbox" data-milestone-id="${esc(item.id)}" ${item.done?'checked':''}><span>${esc(item.title)}</span></label><button type="button" class="ws-icon-button" data-remove-milestone="${esc(item.id)}" aria-label="${esc(t('remove'))}: ${esc(item.title)}">×</button></li>`).join('') || `<li class="ws-muted">${esc(t('noDetails'))}</li>`}</ul>
    </section>
    <section class="ws-record-section"><div class="ws-record-head"><div><h4>${esc(t('researchContext'))}</h4><p>${esc(context ? t('importedPassport') : t('noResearchContext'))}</p></div><a class="ws-text-link" href="research.html">${esc(t('viewPassport'))} ↗</a></div>
      ${context ? `<div class="ws-context-box"><strong>${esc(t('possibleInterests'))}</strong><ul>${interests.slice(0,4).map(item=>`<li>${esc(localized(item.title))}</li>`).join('') || `<li>${esc(t('noDetails'))}</li>`}</ul><details><summary>${esc(language==='bn'?'Imported Passport-এর Text দেখো':'View imported Passport text')}</summary><pre>${esc(context.text || '')}</pre></details></div>` : ''}
    </section>`;
  }

  function moveRecordControl(collection, recordId) {
    if (!selectedProject?.isInbox || !projects.length) return '';
    const options = projects.map(project => `<option value="${esc(project.id)}">${esc(project.title)}</option>`).join('');
    return `<label class="ws-move-record">${esc(t('moveToProject'))}<select class="ws-input" data-move-record="${esc(recordId)}" data-move-collection="${esc(collection)}"><option value="">${esc(t('chooseProject'))}</option>${options}</select></label>`;
  }

  function renderNotes() {
    const notes = selectedProject.notes || [];
    return `<section class="ws-record-section"><div class="ws-record-head"><div><h4>${esc(t('notesTitle'))}</h4></div></div>
      <form id="wsNoteForm" class="ws-entry-form"><div class="ws-field"><label for="wsNoteTitle">${esc(t('noteTitle'))}</label><input id="wsNoteTitle" class="ws-input" maxlength="140" required></div><div class="ws-field"><label for="wsNoteBody">${esc(t('noteBody'))}</label><textarea id="wsNoteBody" class="ws-input" rows="4" maxlength="8000" required></textarea></div><button class="button button-primary button-small" type="submit">${esc(t('addNote'))}</button></form>
      <div class="ws-record-list">${notes.slice().sort((a,b)=>String(b.updatedAt).localeCompare(String(a.updatedAt))).map(note=>`<article class="ws-record-card"><div><h5>${esc(note.title)}</h5><small>${esc(formatDate(note.updatedAt || note.createdAt))}</small></div><p>${esc(note.body)}</p>${moveRecordControl('notes',note.id)}<button type="button" class="ws-remove-link" data-remove-note="${esc(note.id)}">${esc(t('remove'))}</button></article>`).join('') || `<p class="ws-empty-record">${esc(t('noNotes'))}</p>`}</div>
    </section>`;
  }

  function renderLiterature() {
    const entries = selectedProject.literature || [];
    return `<section class="ws-record-section"><div class="ws-record-head"><div><h4>${esc(t('literatureTitle'))}</h4></div></div>
      <form id="wsLiteratureForm" class="ws-entry-form ws-entry-grid"><div class="ws-field ws-field-wide"><label for="wsLitTitle">${esc(t('paperTitle'))}</label><input id="wsLitTitle" class="ws-input" maxlength="240" required></div><div class="ws-field"><label for="wsLitAuthors">${esc(t('authors'))}</label><input id="wsLitAuthors" class="ws-input" maxlength="180"></div><div class="ws-field"><label for="wsLitYear">${esc(t('year'))}</label><input id="wsLitYear" class="ws-input" type="number" min="1800" max="2200"></div><div class="ws-field ws-field-wide"><label for="wsLitDOI">${esc(t('doi'))}</label><input id="wsLitDOI" class="ws-input" type="text" maxlength="400" placeholder="${esc(t('doiPlaceholder'))}"></div><div class="ws-field ws-field-wide"><label for="wsLitNotes">${esc(t('readingNotes'))}</label><textarea id="wsLitNotes" class="ws-input" rows="3" maxlength="3000"></textarea></div><div><button class="button button-primary button-small" type="submit">${esc(t('addLiterature'))}</button></div></form>
      <div class="ws-record-list">${entries.slice().sort((a,b)=>String(b.year||'').localeCompare(String(a.year||''))).map(item=>`<article class="ws-record-card"><div><h5>${esc(item.title)}</h5><small>${esc([item.authors,item.year].filter(Boolean).join(' · '))}</small></div>${item.doi?`<p><a href="${esc(safeExternalUrl(item.doi))}" target="_blank" rel="noopener noreferrer">${esc(item.doi)} ↗</a></p>`:''}${item.notes?`<p>${esc(item.notes)}</p>`:''}${moveRecordControl('literature',item.id)}<button type="button" class="ws-remove-link" data-remove-literature="${esc(item.id)}">${esc(t('remove'))}</button></article>`).join('') || `<p class="ws-empty-record">${esc(t('noLiterature'))}</p>`}</div>
    </section>`;
  }

  function renderExperiments() {
    const entries = selectedProject.experiments || [];
    return `<section class="ws-record-section"><div class="ws-record-head"><div><h4>${esc(t('experimentsTitle'))}</h4></div></div>
      <form id="wsExperimentForm" class="ws-entry-form ws-entry-grid"><div class="ws-field ws-field-wide"><label for="wsExpTitle">${esc(t('experimentName'))}</label><input id="wsExpTitle" class="ws-input" maxlength="180" required></div><div class="ws-field"><label for="wsExpDate">${esc(t('date'))}</label><input id="wsExpDate" class="ws-input" type="date"></div><div class="ws-field ws-field-wide"><label for="wsExpProtocol">${esc(t('protocol'))}</label><textarea id="wsExpProtocol" class="ws-input" rows="2" maxlength="3000"></textarea></div><div class="ws-field"><label for="wsExpConditions">${esc(t('conditions'))}</label><textarea id="wsExpConditions" class="ws-input" rows="3" maxlength="3000"></textarea></div><div class="ws-field"><label for="wsExpObservation">${esc(t('observation'))}</label><textarea id="wsExpObservation" class="ws-input" rows="3" maxlength="3000"></textarea></div><div class="ws-field ws-field-wide"><label for="wsExpResult">${esc(t('result'))}</label><textarea id="wsExpResult" class="ws-input" rows="3" maxlength="4000"></textarea></div><div><button class="button button-primary button-small" type="submit">${esc(t('addExperiment'))}</button></div></form>
      <div class="ws-record-list">${entries.slice().sort((a,b)=>String(b.date||'').localeCompare(String(a.date||''))).map(item=>`<article class="ws-record-card"><div><h5>${esc(item.title)}</h5><small>${esc(formatDate(item.date))}</small></div>${item.protocol?`<p><b>${esc(t('protocol'))}:</b> ${esc(item.protocol)}</p>`:''}${item.conditions?`<p><b>${esc(t('conditions'))}:</b> ${esc(item.conditions)}</p>`:''}${item.observation?`<p><b>${esc(t('observation'))}:</b> ${esc(item.observation)}</p>`:''}${item.result?`<p><b>${esc(t('result'))}:</b> ${esc(item.result)}</p>`:''}${moveRecordControl('experiments',item.id)}<button type="button" class="ws-remove-link" data-remove-experiment="${esc(item.id)}">${esc(t('remove'))}</button></article>`).join('') || `<p class="ws-empty-record">${esc(t('noExperiments'))}</p>`}</div>
    </section>`;
  }

  function renderMaterials() {
    const entries = selectedProject.materials || [];
    return `<section class="ws-record-section"><div class="ws-record-head"><div><h4>${esc(t('materialsTitle'))}</h4><p>${esc(t('materialIntro'))}</p></div></div>
      <form id="wsMaterialForm" class="ws-entry-form ws-entry-grid"><div class="ws-field"><label for="wsMaterialKind">${esc(t('materialKind'))}</label><select id="wsMaterialKind" class="ws-input"><option value="data">${esc(t('kindData'))}</option><option value="code">${esc(t('kindCode'))}</option></select></div><div class="ws-field"><label for="wsMaterialFormat">${esc(t('format'))}</label><input id="wsMaterialFormat" class="ws-input" maxlength="80" placeholder="${esc(t('formatPlaceholder'))}"></div><div class="ws-field ws-field-wide"><label for="wsMaterialTitle">${esc(t('recordName'))}</label><input id="wsMaterialTitle" class="ws-input" maxlength="180" required></div><div class="ws-field ws-field-wide"><label for="wsMaterialReference">${esc(t('reference'))}</label><input id="wsMaterialReference" class="ws-input" maxlength="500" placeholder="${esc(t('referencePlaceholder'))}"></div><div class="ws-field ws-field-wide"><label for="wsMaterialDescription">${esc(t('description'))}</label><textarea id="wsMaterialDescription" class="ws-input" rows="2" maxlength="2000"></textarea></div><div class="ws-field ws-field-wide"><label for="wsMaterialContent">${esc(t('content'))}</label><textarea id="wsMaterialContent" class="ws-input ws-code-input" rows="5" maxlength="12000"></textarea></div><div><button class="button button-primary button-small" type="submit">${esc(t('addMaterial'))}</button></div></form>
      <div class="ws-record-list">${entries.map(item=>`<article class="ws-record-card"><div><h5>${esc(item.title)}</h5><small>${esc(item.kind==='code'?t('kindCode'):t('kindData'))} · ${esc(item.format||' - ')}</small></div>${item.reference?`<p>${isExternal(item.reference)?`<a href="${esc(safeExternalUrl(item.reference))}" target="_blank" rel="noopener noreferrer">${esc(item.reference)} ↗</a>`:esc(item.reference)}</p>`:''}${item.description?`<p>${esc(item.description)}</p>`:''}${item.content?`<details><summary>${esc(t('content'))}</summary><pre>${esc(item.content)}</pre></details>`:''}${moveRecordControl('materials',item.id)}<button type="button" class="ws-remove-link" data-remove-material="${esc(item.id)}">${esc(t('remove'))}</button></article>`).join('') || `<p class="ws-empty-record">${esc(t('noMaterials'))}</p>`}</div>
    </section>`;
  }

  function safeExternalUrl(value) {
    const text = String(value || '').trim();
    if (/^10\./.test(text)) return `https://doi.org/${text}`;
    try { const url = new URL(text); return ['http:','https:'].includes(url.protocol) ? url.href : '#'; }
    catch (_) { return '#'; }
  }
  function isExternal(value) { return /^https?:\/\//i.test(String(value || '')); }

  async function refresh() {
    allWorkspaceProjects = await store.listProjects();
    inboxProject = allWorkspaceProjects.find(item => item.isInbox === true) || null;
    if (!inboxProject) {
      inboxProject = await store.createProject({title:t('unassignedRecords'),source:{type:'workspace-inbox',label:'Personal Research Inbox'},milestones:[]});
      inboxProject.isInbox = true;
      inboxProject.milestones = [];
      inboxProject = await store.saveProject(inboxProject);
      allWorkspaceProjects = await store.listProjects();
    }
    projects = allWorkspaceProjects.filter(item => item.isInbox !== true);
    if (selectedProject) selectedProject = await store.getProject(selectedProject.id);
    if (!selectedProject || (!selectedProject.isInbox && !projects.some(item => item.id === selectedProject.id))) selectedProject = inboxProject;
    if (selectedProject?.isInbox) selectedProject = inboxProject;
    renderProjectList();
    renderProjectView();
  }

  async function selectProject(projectId) {
    selectedProject = await store.getProject(projectId);
    if (!selectedProject) { toast(t('noProject')); await refresh(); return; }
    activeTab = 'overview';
    await refresh();
    $('#wsProjectView').scrollIntoView({behavior:'smooth',block:'start'});
  }

  function openProjectDialog(project = null, defaults = null) {
    editingId = project?.id || null;
    const value = project || defaults || {};
    $('#wsDialogTitle').textContent = project ? t('editProjectTitle') : t('createProjectTitle');
    $('#wsFieldTitle').value = value.title || '';
    $('#wsFieldArea').value = value.researchArea || '';
    $('#wsFieldStatus').value = value.status || 'planning';
    $('#wsFieldQuestion').value = value.researchQuestion || '';
    $('#wsFieldMaterial').value = value.materialSystem || '';
    $('#wsFieldApplication').value = value.application || '';
    $('#wsFieldObjective').value = value.objective || '';
    $('#wsFieldMethod').value = value.methodFamily || '';
    updateSoftwareSelector(value.softwareId || '');
    $('#wsProjectDialog').showModal();
    $('#wsFieldTitle').focus();
  }

  async function saveProjectForm(event) {
    event.preventDefault();
    const title = $('#wsFieldTitle').value.trim();
    if (!title) { toast(t('titleRequired')); $('#wsFieldTitle').focus(); return; }
    const fields = {
      title,
      researchArea:$('#wsFieldArea').value.trim(),
      status:$('#wsFieldStatus').value,
      researchQuestion:$('#wsFieldQuestion').value.trim(),
      materialSystem:$('#wsFieldMaterial').value.trim(),
      application:$('#wsFieldApplication').value.trim(),
      objective:$('#wsFieldObjective').value.trim(),
      methodFamily:$('#wsFieldMethod').value,
      softwareId:$('#wsFieldSoftware').value
    };
    if (editingId) {
      const current = await store.getProject(editingId);
      if (!current) { toast(t('noProject')); $('#wsProjectDialog').close(); return; }
      selectedProject = await store.saveProject({...current,...fields});
    } else {
      selectedProject = await store.createProject({...fields,source:draftContext?.source || {type:'manual',label:t('sourceManual')},researchContext:draftContext?.researchContext || null});
      activeTab = 'overview';
    }
    draftContext = null;
    $('#wsProjectDialog').close();
    await refresh();
    toast(t('saved'));
  }

  async function exportJson(payload, filename) {
    const blob = new Blob([JSON.stringify(payload,null,2)], {type:'application/json'});
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url; anchor.download = filename; document.body.append(anchor); anchor.click(); anchor.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  async function exportAll() {
    const backup = await store.exportBackup();
    await exportJson(backup, `mi360-workspace-backup-${new Date().toISOString().slice(0,10)}.json`);
    toast(t('backupDownloaded'));
  }

  async function exportOne() {
    if (!selectedProject || selectedProject.isInbox) return;
    const payload = {schema:'mi360-personal-research-workspace-backup',schemaVersion:1,exportedAt:new Date().toISOString(),application:'MI 360 Personal Research Workspace',projects:[selectedProject]};
    await exportJson(payload, `mi360-project-${selectedProject.id}.json`);
    toast(t('projectExported'));
  }

  async function importBackupFile(file) {
    if (!file) { toast(t('noFile')); return; }
    try {
      const payload = JSON.parse(await file.text());
      if (!window.confirm(t('confirmImport'))) return;
      const existing = await store.listProjects();
      const incomingIds = new Set((payload.projects || []).map(project => project?.id).filter(Boolean));
      if (existing.some(project => incomingIds.has(project.id)) && !window.confirm(t('confirmOverwrite'))) return;
      const result = await store.importBackup(payload, 'merge');
      await refresh();
      toast(`${t('backupImported')} ${result.imported}`);
    } catch (error) { toast(error.message || t('backupError')); }
    finally { $('#wsBackupFile').value = ''; }
  }

  async function deleteSelectedProject() {
    if (!selectedProject || selectedProject.isInbox || !window.confirm(t('confirmDelete'))) return;
    await store.deleteProject(selectedProject.id);
    selectedProject = null;
    await refresh();
    toast(t('deleted'));
  }

  async function saveCurrent() {
    if (!selectedProject) return;
    selectedProject = await store.saveProject(selectedProject);
    await refresh();
  }

  function bindPanelEvents() {
    $('#wsTabPanel').addEventListener('submit', async event => {
      const form = event.target;
      if (!selectedProject) return;
      if (form.id === 'wsNoteForm') {
        event.preventDefault();
        selectedProject.notes.push({id:id(),title:$('#wsNoteTitle').value.trim(),body:$('#wsNoteBody').value.trim(),createdAt:new Date().toISOString(),updatedAt:new Date().toISOString(),tags:[]});
        await saveCurrent();
      } else if (form.id === 'wsLiteratureForm') {
        event.preventDefault();
        const doi = $('#wsLitDOI').value.trim();
        const list=selectedProject.literature,old=list.find(x=>x.id===form.dataset.edit);
        const item={...old,id:old?.id||id(),title:$('#wsLitTitle').value.trim(),authors:$('#wsLitAuthors').value.trim(),year:$('#wsLitYear').value,doi,notes:$('#wsLitNotes').value.trim(),createdAt:old?.createdAt||new Date().toISOString()};
        if(!item.title||store.duplicate(list,item,old)){toast(tr76('Enter a unique reference','স্বতন্ত্র সূত্র লিখুন'));return}
        if(old)Object.assign(old,item);else list.push(item);
        search76=filter76='';
        await saveCurrent();
      } else if (form.id === 'wsExperimentForm') {
        event.preventDefault();
        selectedProject.experiments.push({id:id(),title:$('#wsExpTitle').value.trim(),date:$('#wsExpDate').value,protocol:$('#wsExpProtocol').value.trim(),conditions:$('#wsExpConditions').value.trim(),observation:$('#wsExpObservation').value.trim(),result:$('#wsExpResult').value.trim(),createdAt:new Date().toISOString()});
        await saveCurrent();
      } else if (form.id === 'wsMaterialForm') {
        event.preventDefault();
        selectedProject.materials.push({id:id(),kind:$('#wsMaterialKind').value,title:$('#wsMaterialTitle').value.trim(),format:$('#wsMaterialFormat').value.trim(),reference:$('#wsMaterialReference').value.trim(),description:$('#wsMaterialDescription').value.trim(),content:$('#wsMaterialContent').value,createdAt:new Date().toISOString()});
        await saveCurrent();
      } else if (form.id === 'wsMilestoneForm') {
        event.preventDefault();
        const title = $('#wsMilestoneTitle').value.trim();
        if (!title) return;
        selectedProject.milestones.push({id:id(),title,done:false});
        await saveCurrent();
      }
    });
    $('#wsTabPanel').addEventListener('change', async event => {
      const mover = event.target.closest('[data-move-record]');
      if (mover && selectedProject?.isInbox && mover.value) {
        const collection = mover.dataset.moveCollection;
        const recordId = mover.dataset.moveRecord;
        const targetProject = projects.find(item => item.id === mover.value);
        const allowed = ['notes','literature','experiments','materials'];
        if (targetProject && allowed.includes(collection)) {
          const index = (selectedProject[collection] || []).findIndex(item => item.id === recordId);
          if (index >= 0) {
            const [record] = selectedProject[collection].splice(index,1);
            targetProject[collection] = Array.isArray(targetProject[collection]) ? targetProject[collection] : [];
            targetProject[collection].push(record);
            await store.saveProject(selectedProject);
            await store.saveProject(targetProject);
            toast(t('movedRecord'));
            await refresh();
          }
        }
        return;
      }
      const checkbox = event.target.closest('[data-milestone-id]');
      if (!checkbox || !selectedProject) return;
      const milestone = selectedProject.milestones.find(item => item.id === checkbox.dataset.milestoneId);
      if (milestone) { milestone.done = checkbox.checked; await saveCurrent(); }
    });
    $('#wsTabPanel').addEventListener('click', async event => {
      const target = event.target.closest('button');
      if (!target || !selectedProject) return;
      const removeMap = [
        ['data-remove-note','notes'],['data-remove-literature','literature'],['data-remove-experiment','experiments'],['data-remove-material','materials'],['data-remove-milestone','milestones']
      ];
      for (const [attribute,collection] of removeMap) {
        const recordId = target.getAttribute(attribute);
        if (recordId) { selectedProject[collection] = (selectedProject[collection]||[]).filter(item => item.id !== recordId); await saveCurrent(); return; }
      }
      const toolId = target.dataset.selectSoftware;
      if (toolId) {
        const tool = softwareById(toolId);
        if (tool) { selectedProject.softwareId = tool.id; selectedProject.methodFamily = tool.categoryId; await saveCurrent(); toast(`${t('selectedTool')}: ${tool.name}`); activeTab='overview'; renderProjectView(); }
      }
    });
  }

  function updateStorageStatus() {
    if (!storageInfo) return;
    let message = storageInfo.backend === 'indexeddb' ? t('storageIndexed') : storageInfo.backend === 'localstorage' ? t('storageFallback') : t('storageMemory');
    message += storageInfo.backend !== 'memory' && storageInfo.persistent ? t('storagePersistent') : t('storageNotPersistent');
    $('#wsStorageStatus').textContent = message;
  }

  async function showStorageStatus() {
    try { if (navigator.storage?.persist) await navigator.storage.persist(); } catch (_) {}
    storageInfo = await store.getStorageInfo();
    updateStorageStatus();
  }

  function clearLaunchQuery() {
    try {
      const url = new URL(window.location.href);
      url.searchParams.delete('source');
      url.searchParams.delete('tool');
      url.searchParams.delete('from');
      window.history.replaceState({}, '', `${url.pathname}${url.search}${url.hash}`);
    } catch (_) {}
  }

  async function handleQueryContext() {
    const projectId = params.get('project');
    if (projectId) {
      await selectProject(projectId);
      if(params.get('tab')==='literature'&&selectedProject){activeTab='literature';renderProjectView();$('#wsTabPanel').scrollIntoView()}
      return;
    }
    const toolId = params.get('tool');
    if (toolId) {
      const tool = softwareById(toolId);
      if (tool) {
        const category = categoryById(tool.categoryId);
        draftContext = {source:{type:'computational-hub',label:`Computational Hub · ${tool.name}`}};
        const objective = language === 'bn'
          ? `${tool.name}-কে সম্ভাব্য Tool হিসেবে বিবেচনা করো। Calculation চালানোর আগে Research Question, প্রয়োজনীয় Input, Model Assumption ও Validation Plan নির্দিষ্ট করো।`
          : `Use ${tool.name} as a candidate tool. Define the research question, required inputs, model assumptions and validation plan before running a calculation.`;
        openProjectDialog(null, {title:language === 'bn' ? `${tool.name} Research Project` : `${tool.name} research project`,researchArea:category?.[language] || category?.en || 'Computational materials research',methodFamily:tool.categoryId,softwareId:tool.id,objective});
        clearLaunchQuery();
        return;
      }
    }
    if (params.get('source') === 'computational') {
      draftContext = {source:{type:'computational-hub',label:t('sourceComputational')}};
      openProjectDialog(null, {title:language === 'bn' ? 'Computational Materials Research Project' : 'Computational materials research project'});
      clearLaunchQuery();
    }
  }

  function bindEvents() {
    $('#wsNewProject').addEventListener('click', () => { draftContext = null; openProjectDialog(); });
    $('#wsEditProject').addEventListener('click', () => selectedProject && openProjectDialog(selectedProject));
    $('#wsDeleteProject').addEventListener('click', deleteSelectedProject);
    $('#wsExportProject').addEventListener('click', exportOne);
    $('#wsExportBackup').addEventListener('click', exportAll);
    $('#wsImportBackup').addEventListener('click', () => $('#wsBackupFile').click());
    $('#wsBackupFile').addEventListener('change', event => importBackupFile(event.target.files?.[0]));
    $('#wsProjectForm').addEventListener('submit', saveProjectForm);
    $('#wsCancelDialog').addEventListener('click', () => $('#wsProjectDialog').close());
    $('#wsCloseDialog').addEventListener('click', () => $('#wsProjectDialog').close());
    $('#wsFieldMethod').addEventListener('change', () => updateSoftwareSelector());
    $('#wsProjectSearch').addEventListener('input', renderProjectList);
    $('#wsProjectList').addEventListener('click', event => {
      const button = event.target.closest('[data-project-id]');
      if (button) selectProject(button.dataset.projectId);
    });
    $$('.ws-tab').forEach(button => { button.id = `wsTab-${button.dataset.wsTab}`; button.addEventListener('click', () => { activeTab = button.dataset.wsTab; renderProjectView(); }); });
    $('.ws-tabs').addEventListener('keydown', event => {
      const current = event.target.closest('[data-ws-tab]');
      if (!current) return;
      const tabs = $$('.ws-tab');
      const index = tabs.indexOf(current);
      let next = null;
      if (event.key === 'ArrowRight') next = tabs[(index + 1) % tabs.length];
      if (event.key === 'ArrowLeft') next = tabs[(index - 1 + tabs.length) % tabs.length];
      if (event.key === 'Home') next = tabs[0];
      if (event.key === 'End') next = tabs[tabs.length - 1];
      if (next) { event.preventDefault(); activeTab = next.dataset.wsTab; renderProjectView(); next.focus(); }
    });
    $('#wsLanguageToggle').addEventListener('click', () => applyLanguage(language === 'en' ? 'bn' : 'en'));
    bindPanelEvents();
  }

  async function init() {
    if (!store) { $('#wsStorageStatus').textContent = t('storageMemory'); return; }
    try { language = localStorage.getItem('mi360-language') === 'bn' ? 'bn' : 'en'; } catch (_) { language = 'en'; }
    populateSelectors();
    bindEvents();
    applyLanguage(language);
    const yearElement = $('#currentYear');
    if (yearElement) yearElement.textContent = new Date().getFullYear();
    await refresh();
    await showStorageStatus();
    await handleQueryContext();

  }

  document.addEventListener('DOMContentLoaded', init);
})();
