'use strict';
const fs=require('fs');
const path=require('path');
const root=path.resolve(__dirname,'..');
const assert=(ok,msg)=>{if(!ok)throw new Error(msg);};
global.window={};
require(path.join(root,'data/research-arena-data.js'));
require(path.join(root,'js/research-arena-niche-mapping-batch3c.js'));
const guideFiles=['js/research-arena-niche-guides-batch3d.js',...Array.from({length:7},(_,i)=>`js/research-arena-niche-guides-batch3d-group${i+2}.js`)];
for(const f of guideFiles)require(path.join(root,f));
require(path.join(root,'js/research-arena-niche-guides-batch3d-group9.js'));
const BASE=window.MI360_RESEARCH_DATA;
const MAP=window.MI360_RA_NICHE_MAPPING_BATCH3C;
const GROUPS=[window.MI360_RA_NICHE_GUIDES_BATCH3D,...Array.from({length:7},(_,i)=>window[`MI360_RA_NICHE_GUIDES_BATCH3D_GROUP${i+2}`])];
const G8=window.MI360_RA_NICHE_GUIDES_BATCH3D_GROUP8;
const G9=window.MI360_RA_NICHE_GUIDES_BATCH3D_GROUP9;
const expected=['product-durability','sports-equipment','technical-fabrics','food-packaging-materials','agri-waste','low-cost-materials','materials-ai','scientific-data'];
const validMethods=new Set(BASE.methods.map(x=>x.id));
assert(G9.version==='3D-product-performance-sustainable-materials-group-9','Unexpected Group 9 guide version');
assert(JSON.stringify(G9.scope.interestIds)===JSON.stringify(expected),'Group 9 interest order/IDs differ from canonical selection');
assert(G9.scope.interestCount===8&&G9.scope.nicheGuideCount===24,'Expected eight interests and 24 guides');
let guideCount=0,referenceEntries=0,questions=0,extensions=0,gaps=0;
const uniqueSources=new Set();
for(const routeId of expected){
  const route=MAP.routes[routeId];
  assert(route,`${routeId}: missing canonical Batch 3C route`);
  assert(route.candidates.length===3,`${routeId}: expected three canonical niche candidates`);
  const routeIds=[];
  for(const c of route.candidates){
    const g=G9.profiles[c.id];
    assert(g,`${c.id}: missing Group 9 guide`);
    assert(g.id===c.id&&g.routeId===routeId,`${c.id}: profile identity mismatch`);
    assert(g.title.en===c.title.en&&g.title.bn===c.title.bn,`${c.id}: title differs from canonical registry`);
    assert(g.family===c.family&&g.mappingRelationship===c.relationship,`${c.id}: family or mapping relationship mismatch`);
    assert(JSON.stringify(g.mappingMethods)===JSON.stringify(c.methods),`${c.id}: mapped methods differ from canonical registry`);
    assert(JSON.stringify(g.mappingInclude)===JSON.stringify(c.include),`${c.id}: inclusion boundary differs from canonical registry`);
    assert(JSON.stringify(g.mappingExclude)===JSON.stringify(c.exclude),`${c.id}: exclusion boundary differs from canonical registry`);
    for(const field of ['definition','currentResearch','variables','limits','starter','feasibility','safety','evidencePolicy'])assert(g[field]?.en?.trim()&&g[field]?.bn?.trim(),`${c.id}: missing bilingual ${field}`);
    assert(g.materials.length===3,`${c.id}: expected exactly three material systems`);
    for(const m of g.materials)assert(m.name.en.length>2&&m.name.bn.length>2&&m.role.en.length>8&&m.role.bn.length>8,`${c.id}: incomplete/truncated bilingual material`);
    assert(g.questions.length===3,`${c.id}: expected exactly three research questions`);
    assert(g.researchDirections.some(x=>x.status==='Established')&&g.researchDirections.some(x=>x.status==='Active'),`${c.id}: Established/Active distinction missing`);
    assert(g.possibleExtensions.length===2&&g.gapCandidates.length===2,`${c.id}: expected two extensions and two gap candidates`);
    assert(g.foundations.length===4&&g.foundations.length===g.foundationsBn.length,`${c.id}: foundations bilingual mismatch`);
    assert(g.tools.length===2&&g.tools.length===g.toolsBn.length,`${c.id}: tools bilingual mismatch`);
    assert(g.methods.length>=1,`${c.id}: no methods`);
    for(const method of g.methods){assert(validMethods.has(method),`${c.id}: unsupported method ${method}`);assert(c.methods.includes(method),`${c.id}: method outside canonical mapping ${method}`);}
    assert(g.keywords.length>=4,`${c.id}: fewer than four search keywords`);
    assert(g.sources.length===3,`${c.id}: expected exactly three starting references`);
    const local=new Set();
    for(const s of g.sources){
      assert(s.title?.en&&s.title?.bn&&s.note?.en&&s.note?.bn,`${c.id}: source title/note not bilingual`);
      assert(s.url&&/^https:\/\//.test(s.url),`${c.id}: invalid/non-HTTPS source URL`);
      assert(s.type&&Number.isInteger(s.year),`${c.id}: source missing type/year`);
      assert(!local.has(s.url),`${c.id}: duplicate source within niche`);local.add(s.url);
      if(s.doi)assert(/^10\.\d{4,9}\/\S+$/.test(s.doi),`${c.id}: malformed DOI`);
      uniqueSources.add(s.url);referenceEntries++;
    }
    assert(g.relatedContexts.length===1&&g.relatedContexts[0].en&&g.relatedContexts[0].bn,`${c.id}: missing bilingual local context`);
    routeIds.push(c.id);guideCount++;questions+=g.questions.length;extensions+=g.possibleExtensions.length;gaps+=g.gapCandidates.length;
    assert(JSON.stringify(g).indexOf('[object Object]')===-1,`${c.id}: object coercion placeholder found`);
  }
  assert(JSON.stringify(routeIds)===JSON.stringify(G9.scope.routeCoverage.find(x=>x.id===routeId)?.candidates),`${routeId}: route coverage metadata mismatch`);
}
assert(Object.keys(G9.profiles).length===24,'Group 9 has extra or missing profiles');
assert(uniqueSources.size===G9.scope.sourceCount,`Unique source count mismatch ${uniqueSources.size}/${G9.scope.sourceCount}`);
assert(referenceEntries===G9.scope.referenceEntries,`Reference-entry count mismatch ${referenceEntries}/${G9.scope.referenceEntries}`);
const priorInterestIds=GROUPS.flatMap(g=>g.scope.interestIds);
const priorProfileIds=GROUPS.flatMap(g=>Object.keys(g.profiles||{}));
assert(priorInterestIds.length===64&&new Set(priorInterestIds).size===64,'Groups 1–8 interest registries changed or overlap');
assert(priorProfileIds.length===192&&new Set(priorProfileIds).size===192,'Groups 1–8 niche registries changed or overlap');
assert(!expected.some(id=>priorInterestIds.includes(id)),'Group 9 duplicates a previous interest');
assert(!Object.keys(G9.profiles).some(id=>priorProfileIds.includes(id)),'Group 9 duplicates a previous niche profile');
assert(Object.keys(G8.profiles).length===24,'Group 8 profile count changed');
for(const [id,g] of Object.entries(G8.profiles)){
  assert(g.materials.length===3,`${id}: Group 8 material systems missing`);
  for(const m of g.materials)assert(m.name.en.length>2&&m.name.bn.length>2&&m.role.en.length>8&&m.role.bn.length>8,`${id}: Group 8 material text still truncated`);
}
const html=fs.readFileSync(path.join(root,'research.html'),'utf8');
const order=['js/research-arena-niche-mapping-batch3c.js',...guideFiles,'js/research-arena-niche-guides-batch3d-group9.js','js/research-arena-experience.js'];
const pos=order.map(x=>html.indexOf(x));
assert(pos.every(x=>x>=0)&&pos.every((x,i)=>i===0||pos[i-1]<x),'Research page script order incorrect');
const exp=fs.readFileSync(path.join(root,'js/research-arena-experience.js'),'utf8');
for(let i=1;i<=9;i++)assert(exp.includes(`NICHE_GUIDES_BATCH3D_GROUP${i}.profiles`),`Passport merge missing Group ${i}`);
assert(exp.includes('NICHE_GUIDES_BATCH3D_GROUP9.scope'),'Passport group list missing Group 9 scope');
assert(exp.includes('NICHE_GUIDES_BATCH3D.profiles?.[item.id]'),'Passport lookup does not use merged guide registry');
const sw=fs.readFileSync(path.join(root,'sw.js'),'utf8');
assert(sw.includes('v82-directional-morph-research-tools-20261222'),'Service-worker cache version not updated');
for(const f of ['research-arena-niche-guides-batch3d.js',...Array.from({length:7},(_,i)=>`research-arena-niche-guides-batch3d-group${i+2}.js`)])assert(sw.includes(f),`Service-worker precache missing ${f}`);
assert(sw.includes('research-arena-niche-guides-batch3d-group9.js'),'Service-worker precache missing Group 9');
const allIds=[...priorProfileIds,...Object.keys(G9.profiles)];
const report={batch:'3D Group 9 - Product Performance, Protective Textiles & Data-Informed Sustainable Materials',interests:expected.length,nicheGuides:guideCount,researchQuestions:questions,possibleExtensions:extensions,gapCandidates:gaps,referenceEntries,uniqueStartingReferences:uniqueSources.size,cumulativeDetailedGuides:allIds.length,cumulativeUniqueInterests:priorInterestIds.length+expected.length,remainingCanonicalInterests:82-(priorInterestIds.length+expected.length),group8MaterialSystemsRepaired:72,allGuidesBilingual:true,allMethodsSupportedAndMapped:true,exactBatch3CMapping:true,groups1to8Preserved:true,noInterestOrNicheOverlap:true,scriptOrder:'PASS',passportMerge:'PASS',serviceWorkerPrecache:'PASS',failures:0};
console.log(JSON.stringify(report,null,2));
