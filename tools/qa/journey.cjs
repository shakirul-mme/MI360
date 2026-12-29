'use strict';
const {setup,assert,read}=require('./dom.cjs');
const {JSDOM,VirtualConsole}=require('jsdom');
const key='mi360-research-passport-v1',first='#raxPassportContent [data-rax-open-niche]';
const tests=[];
const test=(title,fn,opt={})=>tests.push({title,fn,opt});
const ok=(expr,msg)=>assert.ok(expr,msg),eq=(a,b)=>assert.equal(a,b);
const active=(a,t)=>{eq(a.all('[data-rax-panel]:not([hidden])').length,1);ok(a.q('[data-rax-panel="'+t+'"].active:not([hidden])'));ok(a.q('[data-rax-tab="'+t+'"][aria-selected="true"]'))};
const waitFrame=a=>new Promise(r=>a.w.requestAnimationFrame(r));
test('Home intro skip and Research Arena link',async()=>{
 const vc=new VirtualConsole(),errors=[];
 vc.on('jsdomError',e=>errors.push(String(e)));
 const home=new JSDOM(read('index.html'),{runScripts:'outside-only',url:'http://localhost:8000/index.html',virtualConsole:vc});
 const w=home.window;w.IntersectionObserver=class{observe(){}disconnect(){}unobserve(){}};w.scrollTo=()=>{};
 for(const el of w.document.querySelectorAll('script[src]'))w.eval(read(el.getAttribute('src')));
 await new Promise(res=>w.addEventListener('load',res,{once:true}));
 w.document.getElementById('welcomeSkip').click();ok(w.document.body.classList.contains('homepage-ready'));
 const link=w.document.querySelector('[data-i18n="enterArena"]').closest('a');eq(link.getAttribute('href'),'research.html');
 w.close();eq(errors.length,0);
});
test('All page scripts, text sizing, menu and eight tabs',async a=>{
 active(a,'overview');a.click('[data-text-larger]');eq(a.q('[data-text-size-value]').textContent,'105%');a.click('[data-text-smaller]');a.click('#menuToggle');eq(a.q('#menuToggle').getAttribute('aria-expanded'),'true');a.click('#menuToggle');
 for(const b of a.all('[data-rax-tab]')){a.click(b);active(a,b.dataset.raxTab)}
 a.click('.rax-passport-empty button');active(a,'discover');await waitFrame(a)
},{full:true,width:390});
test('Empty validation and required deep choice',a=>{
 a.click('.rax-hero [data-rax-go="discover"]');a.next();ok(a.q('#raxQuestionHint').textContent.includes('Choose an interest'));ok(a.q('#raxBack').disabled);
 a.signal('heat-flow');a.next();a.next();ok(a.q('#raxQuestionHint').textContent.includes('Choose one answer'));a.click('#raxBack');ok(a.q('[data-rax-signal="heat-flow"].selected'))
});
test('Unmatched search message, EN/BN search and selection retention',a=>{
 a.tab('discover');a.signal('solar-electricity');a.change('#raxSignalSearch','zxxQ-will-never-match-999');ok(a.q('#raxQuestion .rax-empty-state'));
 a.change('#raxSignalSearch','  solar  ');ok(a.q('details[open] [data-rax-signal="solar-electricity"].selected'));a.change('#raxSignalSearch','সৌর');ok(a.q('details[open] [data-rax-signal]'));a.change('#raxSignalSearch','');eq(a.all('[data-rax-signal]').length,82);eq(a.all('[data-rax-signal].selected').length,1)
});
test('12 interest limit, deselect, replace and unsure',a=>{
 a.tab('discover');const ids=a.all('[data-rax-signal]').map(x=>x.dataset.raxSignal);ids.slice(0,13).forEach(a.signal);eq(a.all('[data-rax-signal].selected').length,12);ok(a.q('#raxQuestionHint').textContent.includes('12'));a.signal(ids[0]);a.signal(ids[12]);eq(a.all('[data-rax-signal].selected').length,12);a.click('[data-rax-unsure]');eq(a.all('[data-rax-signal].selected').length,0);a.signal(ids[0]);eq(a.q('[data-rax-unsure]').getAttribute('aria-pressed'),'false')
});
test('Single / multi progress and reselecting priority',a=>{
 a.tab('discover');a.signal('solar-electricity');eq(a.q('#raxProgress').textContent,'01 / 08');a.signal('heat-flow');eq(a.q('#raxProgress').textContent,'01 / 09');a.next();a.next();ok(a.q('[data-rax-primary]'));a.click('[data-rax-primary="heat-flow"]');a.click('[data-rax-primary="solar-electricity"]');eq(a.all('[data-rax-primary] .rax-choice-mark').filter(v=>v.textContent==='✓').length,1);a.next();a.complete();const d=a.exportData();eq(d.primarySignal,'solar-electricity');eq(d.selectedSignals.length,2)
});
test('Own interest, optional answers, text escaping and language',a=>{
 a.tab('discover');const v='পানি & ceramic <sample> "৩"';a.change('#raxOtherInterest',v);a.next();a.click('[data-rax-primary="custom:other"]');a.next();a.click('[data-rax-focus="none-of-these"]');a.change('#raxFocusOther','my focus');a.next();a.complete();eq(a.exportData().possibleResearchInterests.length,3);ok(a.q('.rax-passport-summary').textContent.includes('my focus'));ok(!a.q('#raxPassportContent sample'));ok(a.exportData().text.includes(v));a.click(first);a.click('#languageToggle');ok(a.q('.rax-guide-hero h3').textContent.includes(v));a.click('#raxAddNichePassport');eq(a.exportData().language,'bn');ok(!a.q('#raxPassportContent .rax-chip-row'));ok(a.q('#languageToggle .lang-bn.active'))
});
for(const id of ['group:sky-space','explore-broad'])test('Broad discovery with family examples '+id,a=>{
 a.tab('discover');a.click('[data-rax-unsure]');a.next();a.click('[data-rax-primary="'+id+'"]');a.next();a.complete();ok(a.exportData().possibleResearchInterests.length);a.click(first);a.click('#raxAddNichePassport');ok(a.exportData().selectedNicheId);a.click('#raxSaveLocal');ok(a.w.localStorage.getItem(key))
});
test('Method cap, undecided, budget and feasibility',a=>{
 a.tab('discover');a.signal('heat-flow');a.next();for(let i=0;i<5;i++){a.click('[data-rax-deep-choice]');a.next()}
 a.all('[data-rax-method]').slice(0,5).forEach(a.click);eq(a.all('[data-rax-method].selected').length,4);a.click('[data-rax-method-none]');eq(a.all('[data-rax-method].selected').length,0);a.click('[data-rax-method="experimental"]');a.next();a.change('[data-rax-readiness="lab"]','none');a.change('[data-rax-readiness="budget"]','limited');a.next();ok(a.q('.rax-feasibility-list').textContent.includes('Laboratory access'));ok(a.q('.rax-feasibility-list').textContent.includes('low-cost'));eq(a.exportData().methodNone,false)
});
test('Guide Back, browser Forward, bottom Back and language switch',async a=>{
 a.route('heat-flow');const link=a.q(first),en=link.closest('li').querySelector('h5').textContent;a.click(link);active(a,'scope');eq(a.q('.rax-guide-hero h3').textContent,en);a.click('#languageToggle');ok(a.q('.rax-guide-hero h3').textContent!==en);
 a.click('#raxGuideBack');await a.when(()=>a.q('[data-rax-panel="passport"].active'));await waitFrame(a);a.w.history.forward();await a.when(()=>a.q('[data-rax-panel="scope"].active'));await waitFrame(a);ok(!a.q('#raxNicheGuide').hidden);a.click('#raxGuideBottomBack');await a.when(()=>a.q('[data-rax-panel="passport"].active'));eq(a.exportData().language,'bn')
});
test('Reopen saved copy, remove with cancel and confirm, fresh reload',async a=>{
 a.route('heat-flow');eq(a.w.localStorage.getItem(key),null);a.click(first);a.click('#raxAddNichePassport');const id=a.exportData().selectedNicheId;
 a.click('#raxSaveLocal');const b=await setup({storage:{...a.w.localStorage}});try{b.tab('passport');eq(b.exportData().selectedNicheId,id);eq(b.exportData().readiness.budget,'limited');b.w.confirm=()=>false;b.click('#raxDeleteLocal');ok(b.w.localStorage.getItem(key));b.w.confirm=()=>true;b.click('#raxDeleteLocal');eq(b.w.localStorage.getItem(key),null);ok(b.q('.rax-passport-empty'));eq(b.exportData(),null);
 const c=await setup({storage:{...b.w.localStorage}});c.tab('passport');eq(c.exportData(),null);c.close()}finally{b.close()}
});
test('Edit retains unchanged answers, changing upstream clears downstream',a=>{
 a.route('heat-flow');const prev=a.exportData();a.click('#raxEditAnswers');a.next();eq(a.q('[data-rax-deep-choice].selected')?.dataset.raxDeepChoice,prev.deepAnswers[0]);a.next();eq(a.q('[data-rax-deep-choice].selected')?.dataset.raxDeepChoice,prev.deepAnswers[1]);a.click('#raxBack');a.click('[data-rax-deep-choice]:not(.selected)');a.next();ok(!a.q('[data-rax-deep-choice].selected'));a.complete();ok(a.exportData().deepAnswers[0]!==prev.deepAnswers[0])
});
test('Changing interest during edits never corrupts previous Passport',a=>{
 a.route('heat-flow');a.click(first);a.click('#raxAddNichePassport');a.click('#raxSaveLocal');a.click('#raxEditAnswers');a.signal('heat-flow');a.signal('finite-element');a.tab('passport');eq(a.exportData().primarySignal,'heat-flow');a.tab('discover');a.next();a.complete();eq(a.exportData().primarySignal,'finite-element');eq(a.exportData().selectedNicheId,null);a.w.confirm=()=>false;a.click('#raxSaveLocal');eq(JSON.parse(a.w.localStorage.getItem(key)).answers.primarySignal,'heat-flow');a.w.confirm=()=>true;a.click('#raxSaveLocal');eq(JSON.parse(a.w.localStorage.getItem(key)).answers.primarySignal,'finite-element');a.reset();a.tab('passport');a.click('#raxRestoreLocal');eq(a.exportData().primarySignal,'finite-element')
});
test('Catalogue, filter, alternate lens, local save and unpin',async a=>{
 a.tab('scope');a.click('[data-rax-scope-mode="niches"]');a.change('#raxScopeSearch','xyz-999-none');ok(a.q('#raxScopeResults .rax-empty-state'));a.change('#raxScopeSearch','');a.click('#raxScopeResults [data-rax-open-niche]');a.click('#raxAddNichePassport');eq(a.all(first).length,3);const second=a.all(first)[1];const id=second.dataset.raxOpenNiche;a.click(second);a.click('#raxAddNichePassport');eq(a.q(first)?.dataset.raxOpenNiche,id);a.click('#raxSaveLocal');const b=await setup({storage:{...a.w.localStorage}});b.tab('passport');eq(b.q(first)?.dataset.raxOpenNiche,id);b.click('#raxRemoveNiche');ok(b.q('.rax-passport-empty'));b.close()
});
test('Duplicate Add, remove pin, suggestions stay, reset and print event',a=>{
 a.route('finite-element');const id=a.all(first)[1].dataset.raxOpenNiche;a.click(a.all(first)[1]);a.click('#raxAddNichePassport');a.click(first);a.click('#raxAddNichePassport');eq(a.all(first).filter(el=>el.dataset.raxOpenNiche===id).length,1);a.click('#raxRemoveNiche');eq(a.exportData().selectedNicheId,null);eq(a.all(first).length,3);a.click('#raxPrintPassport');eq(a.prints.length,1);a.reset();a.tab('passport');ok(a.q('.rax-passport-empty'));eq(a.exportData(),null)
});
test('Custom deep answer, no false clipboard success',a=>{
 a.tab('discover');a.signal('heat-flow');a.next();a.click('[data-rax-deep-choice="none-of-these"]');a.change('#raxDeepOther','thermal test subject');a.next();a.complete();ok(a.exportData().text.includes('thermal test subject'));a.click(first);const btn=a.click('[data-rax-copy-keyword]');ok(btn.textContent.includes('Select text'))
});
test('Search and selected interest survive width branch changes',a=>{
 a.tab('discover');a.signal('heat-flow');for(const width of [320,375,390,520,521,768,820,1024,1366,1440]){a.w.innerWidth=width;a.w.dispatchEvent(new a.w.Event('resize'));eq(a.all('.rax-interest-column').length,width<=520?1:2);eq(a.all('[data-rax-signal].selected').length,1);eq(a.all('[data-rax-signal]').length,82)}
});
test('Storage denied, Save reports failure, print still available',a=>{a.route('solar-electricity');a.click('#raxSaveLocal');ok(a.q('#raxSaveStatus').textContent.includes('did not allow'));a.click('#raxPrintPassport');eq(a.prints.length,1)},{blocked:true});
test('Malformed saved JSON is recoverable',a=>{a.tab('passport');ok(a.q('.rax-passport-empty'));a.click('#raxDeleteLocal');eq(a.w.localStorage.getItem(key),null)},{storage:{[key]:'{bad'}});
test('Empty optional answer survives save and reload',async a=>{
 a.tab('discover');a.signal('heat-flow');a.next();a.click('[data-rax-deep-choice="none-of-these"]');a.next();a.complete();a.click('#raxSaveLocal');
 const b=await setup({storage:{...a.w.localStorage}});b.tab('passport');eq(b.exportData().deepAnswers[0],'none-of-these');b.close()
});
test('Composition input does not interrupt Bengali search',a=>{
 a.tab('discover');const field=a.q('#raxSignalSearch');field.value='সৌ';field.dispatchEvent(new a.w.InputEvent('input',{bubbles:true,isComposing:true}));ok(field.isConnected);field.value='সৌর';field.dispatchEvent(new a.w.CompositionEvent('compositionend',{bubbles:true}));ok(a.q('details[open] [data-rax-signal="solar-electricity"]'))
});
test('file URL model, restricted local storage, print action and guide navigation',a=>{
 a.route('solar-electricity');a.click(first);a.click('#raxAddNichePassport');a.click('#raxPrintPassport');eq(a.prints.length,1);a.click('#raxSaveLocal');ok(a.q('#raxSaveStatus').textContent.includes('did not allow'));a.reset();active(a,'discover')
},{file:true,full:true});
(async()=>{let failures=0;
 for(const {title,fn,opt} of tests){
  let a;try{a=await setup(opt);await fn(a);a.clean();eq(a.warnings.length,0);console.log('PASS | '+title)}
  catch(e){failures++;console.log('FAIL | '+title+' | '+String(e.stack).split('\n').slice(0,5).join(' '))}
  finally{a?.close()}
 }
 console.log(JSON.stringify({tests:tests.length,failures}));if(failures)process.exitCode=1
})()
