'use strict';
const {setup,assert}=require('./dom.cjs');
(async()=>{
 const a=await setup();
 const {w,click,all,q,tab,next,complete,signal,reset,exportData}=a;
 const b=w.MI360_RA_BATCH3,g=w.MI360_RA_NICHE_GUIDES_BATCH3D_GROUP10.profiles;
 let runs=0,errors=0;
 for(const key of Object.keys(b.routes).filter(k=>b.routes[k].pilotBatch3B)){
  const r=b.routes[key],examples=new Map();
  function find(path){
    if(examples.size===r.nicheProfiles.length)return;
    if(path.length===5){
      const top=b.rankNiches(r,{deepAnswers:path})[0]?.profile.id;
      if(top&&!examples.has(top))examples.set(top,path);
      return;
    }
    for(const [id] of r.resolveStage(path.length,{deepAnswers:path}).options)if(id!=='none-of-these')find([...path,id]);
  }
  find([]);
  for(const profile of r.nicheProfiles){
   const id=profile.id,path=examples.get(id);
   if(!path){console.error('No first-choice example',id);errors++;continue}
   for(const language of ['en','bn']){
    if(a.d.documentElement.lang!==language)click('#languageToggle');
    tab('discover');signal(key);next();
    for(const choice of path){click('[data-rax-deep-choice="'+choice+'"]');next()}
    complete();
    const data=exportData();assert.equal(data.possibleResearchInterests[0].id,id);
    click('#raxPassportContent [data-rax-open-niche]');
    const guide=q('#raxNicheGuide').textContent;
    const issues=[];
    for(const field of ['definition','currentResearch','safety','feasibility'])if(!guide.includes(g[id][field][language]))issues.push(field);
    for(const field of ['questions','gapCandidates','possibleExtensions'])if(!g[id][field].every(it=>guide.includes(it[language])))issues.push(field);
    if(/\[object Object\]|\bundefined\b/.test(guide))issues.push('text');
    const href=all('.rax-guide-sources a').map(el=>el.getAttribute('href'));
    if(!g[id].sources.every(s=>href.includes(s.url)))issues.push('sources');
    click('#raxAddNichePassport');assert.equal(exportData().selectedNicheId,id);
    console.log(JSON.stringify({key,id,language,path,issues}));runs++;if(issues.length)errors++;reset();
   }
  }
 }
 console.error(JSON.stringify({runs,errors,exceptions:a.errors.length,warnings:a.warnings.length}));a.close();assert.equal(runs,50);assert.equal(errors,0);
})().catch(err=>{console.error(err);process.exitCode=1});
