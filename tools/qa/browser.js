'use strict';
(() => {
  const byId=id=>document.getElementById(id), frame=byId('frame'), output=byId('log');
  const key='mi360-research-passport-v1', target='../../research.html';
  const sizes=[[1440,900],[1024,768],[768,1024],[390,844],[320,640]];
  let report,win,doc,owned=null;
  const query=s=>doc.querySelector(s);
  const all=s=>Array.from(doc.querySelectorAll(s));
  const frames=()=>new Promise(resolve=>win.requestAnimationFrame(()=>win.requestAnimationFrame(resolve)));
  const assert=(success,message)=>{if(!success)throw Error(message)};
  const record=(name,result,details='')=>{
    report.rows.push({name,result,details});
    output.textContent+=result+'   '+name+'   '+details+'\n';output.scrollTop=output.scrollHeight;
  };
  const click=sel=>{
    const el=typeof sel==='string'?query(sel):sel;
    assert(el&&!el.disabled&&el.getClientRects().length>0,'Unavailable control '+String(sel));
    el.click();return el;
  };
  function auditFontFloor(){
    const walker=doc.createTreeWalker(query('#researchArenaRoot'),win.NodeFilter.SHOW_TEXT);
    let node,min=Infinity,small=[];
    while((node=walker.nextNode())){
      if(!node.nodeValue.trim())continue;
      const el=node.parentElement;
      if(!el||el.closest('[hidden],details:not([open])'))continue;
      const style=win.getComputedStyle(el);
      if(style.display==='none'||style.visibility==='hidden')continue;
      const size=parseFloat(style.fontSize);min=Math.min(min,size);
      if(size<13.34)small.push({text:node.nodeValue.trim().slice(0,55),size,tag:el.tagName});
    }
    return {min:Number.isFinite(min)?min:0,small};
  }
  async function load(){
    await new Promise((resolve,reject)=>{
      const id=setTimeout(()=>reject(Error('Page load timeout')),45000);
      frame.onload=()=>{clearTimeout(id);resolve()};
      frame.src=target;
    });
    win=frame.contentWindow;doc=frame.contentDocument;
    win.addEventListener('error',e=>record('Runtime','FAIL',e.message||e.target?.tagName),true);
    win.addEventListener('unhandledrejection',e=>record('Promise','FAIL',String(e.reason)));
    for(const level of ['error','warn']){
      const original=win.console[level].bind(win.console);
      win.console[level]=(...args)=>{record('Console',level==='error'?'FAIL':'REVIEW',args.map(String).join(' ').slice(0,240));original(...args)};
    }
    await doc.fonts.ready;await frames();
    assert(query('#raxSignalSearch')&&all('[data-rax-signal]').length===82,'Research Arena initialization incomplete');
    assert(all('[data-rax-tab][aria-controls]').length===9&&all('[data-rax-panel][aria-labelledby]').length===9,'Accessible tab and panel relationships are incomplete');
  }
  async function bounds(stage){
    await frames();
    const bad=all('.rax-panel.active button,.rax-panel.active input,.rax-panel.active select,.rax-panel.active h3,.rax-panel.active h4,.rax-panel.active p,.rax-panel.active li,.rax-hero h2,.nav-actions button,.rax-hero .button')
      .filter(el=>{const b=el.getBoundingClientRect();return b.width>0&&(b.left< -1||b.right>doc.documentElement.clientWidth+1||
        (el.matches('button,p,h3,h4,li')&&el.scrollWidth>el.clientWidth+2&&el.clientWidth>0))});
    const max=Math.max(0,doc.documentElement.scrollWidth-doc.documentElement.clientWidth);
    record(win.innerWidth+'px · '+stage,(max||bad.length)?'FAIL':'PASS','overflow '+max+'px, element flags '+bad.length+' '+bad.slice(0,4).map(x=>x.id||x.className||x.tagName).join(', '));
  }
  const checkTab=tab=>assert(query('[data-rax-panel="'+tab+'"].active:not([hidden])'),'Missing panel '+tab);
  const go=tab=>click('[data-rax-tab="'+tab+'"]');
  const next=()=>click('#raxNext');
  async function build(id){
    go('discover');
    const el=query('[data-rax-signal="'+id+'"]');
    assert(el,'Missing interest '+id);
    const details=el.closest('details');if(!details.open)click(details.querySelector('summary'));await frames();
    click(el);await bounds('selection');next();
    for(let i=0;i<5;i++){click('[data-rax-deep-choice]');if(!i)await bounds('adaptive choices');next()}
    click('[data-rax-method="computational"]');next();await bounds('readiness');next();
    checkTab('passport');
    const info=win.MI360_RA_EXPORT_PASSPORT();
    assert(info.primarySignal===id&&info.discoveryRoute.every(v=>v?.label)&&info.discoveryRoute.length===5,'Route mismatch');
    const ids=info.possibleResearchInterests.map(v=>v.id);
    const registry=win.MI360_RA_NICHE_MAPPING_BATCH3C.routes[id];
    const valid=registry.profileIds||registry.candidates.map(v=>v.id);
    assert(ids.length>0&&new Set(ids).size===ids.length&&ids.every(v=>valid.includes(v)),'Recommendation mismatch');
    await bounds('Passport');
    click('#raxPassportContent [data-rax-open-niche]');checkTab('scope');
    assert(!query('#raxNicheGuide').hidden&&query('#raxNicheGuide').textContent.includes('GAP CANDIDATES TO VERIFY'),'Guide missing');
    assert(query('#raxNicheGuide .rax-guide-beginner').length>=2,'Beginner-first niche sections missing');
    const advancedGuide=query('#raxNicheGuide .rax-niche-advanced');
    assert(advancedGuide&&!advancedGuide.open,'Advanced niche detail should start collapsed');
    click(advancedGuide.querySelector('summary'));
    assert(query('#raxNicheGuide .rax-guide-advanced-grid .rax-guide-block'),'Advanced niche sections did not expand');
    const guideFont=auditFontFloor();assert(guideFont.small.length===0,'Niche guide text below 10pt: '+JSON.stringify(guideFont.small.slice(0,5)));
    await bounds('niche guide');
    if(doc.documentElement.lang==='bn')assert(/[\u0980-\u09FF]/.test(advancedGuide.querySelector('summary').textContent),'Bengali advanced-guide summary missing');
    const back=new Promise((resolve,reject)=>{
      const timer=setTimeout(()=>reject(Error('Back did not restore Passport')),4000);
      win.addEventListener('popstate',()=>{clearTimeout(timer);resolve()},{once:true});
    });
    click('#raxGuideBack');await back;await frames();checkTab('passport');
    click('#raxPassportContent [data-rax-open-niche]');click('#raxAddNichePassport');
    assert(win.MI360_RA_EXPORT_PASSPORT().selectedNicheId===ids[0],'Pin mismatch');
    click('#raxRemoveNiche');assert(!win.MI360_RA_EXPORT_PASSPORT().selectedNicheId,'Pin remains');
    click('#raxEditAnswers');next();assert(query('[data-rax-deep-choice].selected'),'Edit lost answer');
    go('passport');record(id+' · '+doc.documentElement.lang,'PASS',ids.join(', '));
  }
  async function test(){
    report={time:new Date().toISOString(),browser:navigator.userAgent,rows:[],limits:'In-frame programmatic clicks. Console capture begins after iframe load. Visually inspect fonts, scrolling and print separately.'};
    output.textContent='';byId('start').disabled=true;byId('download').disabled=true;
    try{
      assert(location.hostname==='127.0.0.1'&&location.protocol==='http:','Extract the ZIP and use run-browser-qa.bat on Windows or python tools/qa/serve.py');
      assert(localStorage.getItem(key)===null,'A saved Passport exists. Restart the dedicated QA launcher to get an empty origin.');
      for(const [i,[width,height]] of sizes.entries()){
        byId('status').textContent='Testing '+width+' × '+height;
        frame.width=width;frame.height=height;
        try{
          await load();assert(win.innerWidth===width,'Unexpected frame width');await bounds('overview');
          if(i===0){
            const initialFont=auditFontFloor();
            assert(initialFont.small.length===0,'Research Arena text below 10pt: '+JSON.stringify(initialFont.small.slice(0,5)));
            const sizeValue=query('[data-text-size-value]');
            while(sizeValue&&sizeValue.textContent!=='100%')click('[data-text-smaller]');
            const beforeZoom=parseFloat(win.getComputedStyle(query('.rax-hero h2')).fontSize);
            click('[data-text-larger]');await frames();
            const afterZoom=parseFloat(win.getComputedStyle(query('.rax-hero h2')).fontSize);
            assert(afterZoom>beforeZoom,'Text-size zoom-in control did not enlarge Research Arena text');
            assert(auditFontFloor().small.length===0,'Zoom-in caused a text-size floor regression');
            const activeTab=query('[data-rax-tab].active');
            const tabNames=all('[data-rax-tab]').map(x=>x.dataset.raxTab);
            activeTab.dispatchEvent(new win.KeyboardEvent('keydown',{key:'ArrowRight',bubbles:true}));await frames();
            assert(query('[data-rax-tab].active').dataset.raxTab===tabNames[(tabNames.indexOf(activeTab.dataset.raxTab)+1)%tabNames.length],'Arrow-key tab navigation failed');
            go('overview');
            go('launchpad');checkTab('launchpad');
            assert(query('#raxLaunchpadAdvanced')&&!query('#raxLaunchpadAdvanced').open,'Advanced Launchpad content should start collapsed');
            click('#raxLaunchpadAdvanced summary');
            assert(query('#raxLaunchpadPracticalGuide .rax-practical-step').length===9,'Practical guide steps missing');
            assert(all('#raxResearchReadinessPath .rax-readiness-stage').length===8,'Research readiness pathway stages missing');
            const guideMount=query('#raxLaunchpadPracticalGuide'),resourceBlock=query('#raxResourcesGrid').closest('.rax-resources-block');
            assert(guideMount.compareDocumentPosition(resourceBlock)&win.Node.DOCUMENT_POSITION_FOLLOWING,'Practical guide is not before trusted starting points');
            click('#raxLaunchpadAdvanced summary');
            go('ethical-ai');checkTab('ethical-ai');
            const ethicalText=query('#raxEthicalAIContent').textContent;
            assert(ethicalText.includes('Data curation')&&ethicalText.includes('Code writing')&&ethicalText.includes('Writing, grammar'),'Ethical AI coverage missing');
            assert(query('#raxEthicalAIContent .rax-ai-policy-links a[href*=\"icmje.org\"]')&&query('#raxEthicalAIContent .rax-ai-policy-links a[href*=\"go-fair.org\"]'),'Policy and FAIR references missing');
            await bounds('Ethical AI page');
            if(doc.documentElement.lang==='en')click('#languageToggle');
            assert(doc.documentElement.lang==='bn'&&query('#raxEthicalAIContent').textContent.includes('সঠিক নীতি দিয়ে শুরু করো'),'Ethical AI Bengali translation missing');
            if(doc.documentElement.lang==='bn')click('#languageToggle');
            go('launchpad');assert(query('#raxLaunchpadPracticalGuide .rax-practical-step').length===9,'Practical guide did not survive language change');
            assert(all('#raxResearchReadinessPath .rax-readiness-stage').length===8,'Readiness pathway did not survive language change');
          }
          const ids=win.MI360_RA_NICHE_GUIDES_BATCH3D_GROUP10.scope.interestIds;
          for(const id of [ids[i],ids[i+5]]){
            if(doc.documentElement.lang!==(id===ids[i]?'en':'bn'))click('#languageToggle');
            await build(id);click('#raxResetDiscovery');
          }
          if(i===0){
            await build('aircraft-flight');
            assert(localStorage.getItem(key)===null,'Unexpected data before test save');click('#raxSaveLocal');owned=localStorage.getItem(key);assert(owned,'Save missing');
            await load();go('passport');assert(win.MI360_RA_EXPORT_PASSPORT()?.primarySignal==='aircraft-flight','Saved copy did not reopen');
            assert(localStorage.getItem(key)===owned,'Record changed during test');
            const confirm=win.confirm;try{win.confirm=()=>true;click('#raxDeleteLocal')}finally{win.confirm=confirm}
            assert(!localStorage.getItem(key)&&query('.rax-passport-empty'),'Remove failed');owned=null;
            record('Save, reload, remove','PASS','Test confirmation simulated');
          }
        }catch(e){record(width+'px','FAIL',String(e))}
        finally{if(owned&&localStorage.getItem(key)===owned)localStorage.removeItem(key);owned=null}
      }
    }catch(e){record('Setup','BLOCKED',String(e))}
    finally{
      const tally={};for(const r of report.rows)tally[r.result]=(tally[r.result]||0)+1;
      report.totals=tally;byId('status').textContent=Object.entries(tally).map(([k,v])=>k+' '+v).join('  ·  ');
      byId('start').disabled=false;byId('download').disabled=false;
    }
  }
  byId('start').onclick=test;
  byId('download').onclick=()=>{
    const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(report,null,2)],{type:'application/json'}));a.download='MI360-Chrome-QA.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000);
  };
})();
