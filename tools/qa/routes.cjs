'use strict';
const {setup,assert}=require('./dom.cjs');
(async()=>{
 const a=await setup(),{w,q,all,click,route,tab,reset,exportData,clean}=a;
 const map=w.MI360_RA_NICHE_MAPPING_BATCH3C.routes,ids=w.MI360_RA_JOURNEY.interestGroups.flatMap(g=>g.items.map(i=>i.id));
 const g10=w.MI360_RA_NICHE_GUIDES_BATCH3D_GROUP10.scope.interestIds;
 assert.equal(ids.length,82);assert.deepEqual([...Object.keys(map)].sort(),Array.from(ids).sort());
 const registry=Object.assign({},...Array.from({length:10},(_,i)=>w['MI360_RA_NICHE_GUIDES_BATCH3D'+(i?'_GROUP'+(i+1):'')].profiles));
 const results=[];let en=new Map();
 for(const lang of ['en','bn']){
  if(lang==='bn')click('#languageToggle');
  for(const key of [...g10,...ids.filter(id=>!g10.includes(id))]){
   const m=map[key],valid=new Set(m.profileIds||m.candidates.map(c=>c.id)),row={lang,key,group10:g10.includes(key),ids:[],guides:0,problems:[]};
   results.push(row);
   const check=(ok,label)=>{if(!ok)row.problems.push(label)};
   try{
    const answers=route(key);const data=exportData(),links=()=>all('#raxPassportContent [data-rax-open-niche]');
    check(data?.primarySignal===key&&data?.language===lang,'priority/language');
    check(answers.length===5 && data.discoveryRoute.length===5 && data.discoveryRoute.every((v,i)=>v?.id===answers[i]&&v.label),'five answers');
    check(data.readiness.budget==='limited'&&data.methods.includes('computational'),'method/readiness');
    check(!/\[object Object\]|\bundefined\b/.test(data.text+q('#raxPassportContent').textContent),'text');
    row.ids=links().map(b=>b.dataset.raxOpenNiche);
    check(new Set(row.ids).size===row.ids.length && (m.profileIds?row.ids.length>0&&row.ids.length<=4:row.ids.length===3) && row.ids.every(id=>valid.has(id)),'canonical IDs');
    if(lang==='en')en.set(key,[answers.join(),row.ids.join()]);
    else if(en.get(key)[0]===answers.join())check(en.get(key)[1]===row.ids.join(),'ranking drift');
    for(let i=0;i<row.ids.length;i++){
     const name=links()[i].closest('li').querySelector('h5').textContent;
     click(links()[i]);const guide=q('#raxNicheGuide');
     check(!guide.hidden&&guide.querySelector('h3')?.textContent===name,'guide title '+i);
     const profile=registry[row.ids[i]],urls=Array.from(guide.querySelectorAll('.rax-guide-sources a'),el=>el.getAttribute('href'));
     check(profile.sources.length===urls.length && profile.sources.every(s=>urls.includes(s.url)),'registry sources '+i);
     check(profile.questions.every(v=>guide.textContent.includes(v[lang])),'registry questions '+i);
     check(profile.materials.every(v=>guide.textContent.includes(v.name[lang])),'registry materials '+i);
     check(guide.textContent.includes('GAP CANDIDATES TO VERIFY')&&guide.textContent.includes('POSSIBLE RESEARCH EXTENSIONS'),'3D sections '+i);
     check(!/\[object Object\]|\bundefined\b/.test(guide.textContent),'guide text '+i);
     click('#raxAddNichePassport');
     check(exportData().selectedNicheId===row.ids[i]&&links()[0]?.dataset.raxOpenNiche===row.ids[i]&&links().length===row.ids.length,'add '+i);
     row.guides++;
    }
    clean();reset()
   }catch(e){row.problems.push(e.stack?.slice(0,450));console.error(JSON.stringify(row));break}
   console.log(JSON.stringify(row));
  }
 }
 const summary={runs:results.length,unique:new Set(results.flatMap(r=>r.ids)).size,guides:results.reduce((s,r)=>s+r.guides,0),failed:results.filter(r=>r.problems.length).length,errors:a.errors.length,warnings:a.warnings.length};
 console.error(JSON.stringify(summary));a.close();
 if(summary.failed||summary.runs!==164||summary.errors)process.exitCode=1;
})().catch(e=>{console.error(e);process.exitCode=1});
