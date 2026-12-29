const {setup,assert}=require('./dom.cjs');
(async()=>{
for (const [i,width] of [1440,1024,768,390,320].entries()){
const a=await setup({width,full:true});
const {w,q,click,all,next,tab,signal,when,reset,exportData}=a;
const ids=w.MI360_RA_NICHE_GUIDES_BATCH3D_GROUP10.scope.interestIds;
for(const id of [ids[i],ids[i+5],...(i===0?['aircraft-flight']:[])]){
 if(a.d.documentElement.lang!==(id===ids[i]?'en':'bn'))click('#languageToggle');
 tab('discover');signal(id);next();
 for(let k=0;k<5;k++){click('[data-rax-deep-choice]');next()}
 click('[data-rax-method="computational"]');next();next();assert(q('[data-rax-panel="passport"].active'));
 const data=exportData();assert(data.primarySignal===id&&data.discoveryRoute.every(v=>v?.label)&&data.discoveryRoute.length===5);
 const rec=data.possibleResearchInterests.map(v=>v.id);
 const reg=w.MI360_RA_NICHE_MAPPING_BATCH3C.routes[id],valid=reg.profileIds||reg.candidates.map(v=>v.id);
 assert(rec.length>0&&rec.every(n=>valid.includes(n)));
 const first='#raxPassportContent [data-rax-open-niche]';
 click(first);assert(q('#raxNicheGuide').textContent.includes('GAP CANDIDATES TO VERIFY'));click('#raxGuideBack');await when(()=>q('[data-rax-panel="passport"].active'));
 click(first);click('#raxAddNichePassport');assert.equal(exportData().selectedNicheId,rec[0]);
 click('#raxRemoveNiche');assert(!exportData().selectedNicheId);click('#raxEditAnswers');next();assert(q('[data-rax-deep-choice].selected'));tab('passport');
 if(id==='aircraft-flight'){click('#raxSaveLocal');const b=await setup({storage:{...w.localStorage},full:true});b.tab('passport');assert(b.exportData().primarySignal===id);b.click('#raxDeleteLocal');assert(b.q('.rax-passport-empty'));b.close()}else reset();
 console.log(width,id,a.d.documentElement.lang,'OK DOM sequence');
}
a.close()
}
})().catch(e=>{console.error(e);process.exitCode=1})
