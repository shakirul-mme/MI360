'use strict';
const fs=require('fs');
const path=require('path');
const root=path.resolve(__dirname,'..');
const assert=(ok,msg)=>{if(!ok)throw new Error(msg);};
global.window={};
require(path.join(root,'data/research-arena-data.js'));
require(path.join(root,'js/research-arena-niche-mapping-batch3c.js'));
const groupFiles=['js/research-arena-niche-guides-batch3d.js',...Array.from({length:5},(_,i)=>`js/research-arena-niche-guides-batch3d-group${i+2}.js`),'js/research-arena-niche-guides-batch3d-group7.js','js/research-arena-niche-guides-batch3d-group8.js'];
for(const f of groupFiles)require(path.join(root,f));
const BASE=window.MI360_RESEARCH_DATA;
const MAP=window.MI360_RA_NICHE_MAPPING_BATCH3C;
const GROUPS=[window.MI360_RA_NICHE_GUIDES_BATCH3D,...Array.from({length:5},(_,i)=>window[`MI360_RA_NICHE_GUIDES_BATCH3D_GROUP${i+2}`])];
const G7=window.MI360_RA_NICHE_GUIDES_BATCH3D_GROUP7;
const expected=['flexible-electronics','quantum-electronics','data-storage','piezo-sensing','smart-textiles','phone-screen','packaging','new-material-design'];
const validMethods=new Set(BASE.methods.map(x=>x.id));
assert(G7.version==='3D-smart-flexible-emerging-device-materials-group-7','Unexpected Group 7 guide version');
assert(JSON.stringify(G7.scope.interestIds)===JSON.stringify(expected),'Group 7 interest order/IDs differ from canonical selection');
assert(G7.scope.interestCount===8&&G7.scope.nicheGuideCount===24,'Expected eight interests and 24 niche guides');
let guideCount=0,referenceEntries=0,questions=0,extensions=0,gaps=0;
const uniqueSources=new Set();
for(const routeId of expected){
  const route=MAP.routes[routeId];
  assert(route,`${routeId}: missing canonical Batch 3C route`);
  assert(route.candidates.length===3,`${routeId}: expected three canonical niche candidates`);
  for(const c of route.candidates){
    const g=G7.profiles[c.id];
    assert(g,`${c.id}: missing Group 7 guide`);
    assert(g.id===c.id&&g.routeId===routeId,`${c.id}: profile identity mismatch`);
    assert(g.title.en===c.title.en&&g.title.bn===c.title.bn,`${c.id}: title differs from canonical registry`);
    assert(g.family===c.family&&g.mappingRelationship===c.relationship,`${c.id}: family or mapping relationship mismatch`);
    assert(JSON.stringify(g.mappingMethods)===JSON.stringify(c.methods),`${c.id}: mapped methods mismatch`);
    assert(JSON.stringify(g.mappingInclude)===JSON.stringify(c.include),`${c.id}: inclusion boundary mismatch`);
    assert(JSON.stringify(g.mappingExclude)===JSON.stringify(c.exclude),`${c.id}: exclusion boundary mismatch`);
    for(const field of ['definition','currentResearch','variables','limits','starter','feasibility','safety','evidencePolicy'])assert(g[field]?.en?.trim()&&g[field]?.bn?.trim(),`${c.id}: missing bilingual ${field}`);
    assert(g.materials.length>=3,`${c.id}: fewer than three material systems`);
    for(const m of g.materials)assert(m.name.en&&m.name.bn&&m.role.en&&m.role.bn,`${c.id}: incomplete bilingual material`);
    assert(g.questions.length>=3,`${c.id}: fewer than three research questions`);
    assert(g.researchDirections.some(x=>x.status==='Established')&&g.researchDirections.some(x=>x.status==='Active'),`${c.id}: Established/Active distinction missing`);
    assert(g.possibleExtensions.length>=2&&g.gapCandidates.length>=2,`${c.id}: insufficient extensions or gap candidates`);
    assert(g.foundations.length>=4&&g.foundations.length===g.foundationsBn.length,`${c.id}: foundation bilingual mismatch`);
    assert(g.tools.length>=2&&g.tools.length===g.toolsBn.length,`${c.id}: tool bilingual mismatch`);
    assert(g.methods.length>=1,`${c.id}: no research methods`);
    for(const method of g.methods){assert(validMethods.has(method),`${c.id}: unsupported method ${method}`);assert(c.methods.includes(method),`${c.id}: method outside canonical mapping ${method}`);}
    assert(g.keywords.length>=4,`${c.id}: fewer than four search keywords`);
    assert(g.sources.length===3,`${c.id}: expected three starting references`);
    const local=new Set();
    for(const s of g.sources){
      assert(s.title?.en&&s.title?.bn&&s.note?.en&&s.note?.bn,`${c.id}: source title/note not bilingual`);
      assert(s.url&&/^https?:\/\//.test(s.url),`${c.id}: invalid source URL`);
      assert(s.type&&Number.isInteger(s.year),`${c.id}: source missing type/year`);
      assert(!local.has(s.url),`${c.id}: duplicate source inside niche`);local.add(s.url);
      if(s.doi)assert(s.url.includes(s.doi)||s.url.includes('doi.org')||s.url.includes('nature.com/articles/'),`${c.id}: DOI/source URL mismatch`);
      uniqueSources.add(s.url);referenceEntries++;
    }
    guideCount++;questions+=g.questions.length;extensions+=g.possibleExtensions.length;gaps+=g.gapCandidates.length;
  }
}
assert(Object.keys(G7.profiles).length===24,'Group 7 has extra or missing profiles');
assert(uniqueSources.size===G7.scope.sourceCount,`Unique source count mismatch ${uniqueSources.size}/${G7.scope.sourceCount}`);
assert(referenceEntries===G7.scope.referenceEntries,`Reference-entry count mismatch ${referenceEntries}/${G7.scope.referenceEntries}`);
const priorInterestIds=GROUPS.flatMap(g=>g.scope.interestIds);
const priorProfileIds=GROUPS.flatMap(g=>Object.keys(g.profiles||{}));
assert(priorInterestIds.length===48&&new Set(priorInterestIds).size===48,'Groups 1–6 interest registries changed or overlap');
assert(priorProfileIds.length===144&&new Set(priorProfileIds).size===144,'Groups 1–6 niche registries changed or overlap');
assert(!expected.some(id=>priorInterestIds.includes(id)),'Group 7 duplicates a previous interest');
assert(!Object.keys(G7.profiles).some(id=>priorProfileIds.includes(id)),'Group 7 duplicates a previous niche profile');
const html=fs.readFileSync(path.join(root,'research.html'),'utf8');
const order=['js/research-arena-niche-mapping-batch3c.js','js/research-arena-niche-guides-batch3d.js',...Array.from({length:5},(_,i)=>`js/research-arena-niche-guides-batch3d-group${i+2}.js`),'js/research-arena-niche-guides-batch3d-group7.js','js/research-arena-niche-guides-batch3d-group8.js','js/research-arena-experience.js'];
const pos=order.map(x=>html.indexOf(x));
assert(pos.every(x=>x>=0)&&pos.every((x,i)=>i===0||pos[i-1]<x),'Research page script order incorrect');
const exp=fs.readFileSync(path.join(root,'js/research-arena-experience.js'),'utf8');
for(let i=1;i<=8;i++)assert(exp.includes(`NICHE_GUIDES_BATCH3D_GROUP${i}.profiles`),`Passport merge missing Group ${i}`);
assert(exp.includes('NICHE_GUIDES_BATCH3D.profiles?.[item.id]'),'Passport lookup does not use merged guide registry');
const sw=fs.readFileSync(path.join(root,'sw.js'),'utf8');
assert(sw.includes('v82-directional-morph-research-tools-20261222'),'Service-worker cache version not updated');
for(const f of groupFiles)assert(sw.includes(f.split('/').pop()),`Service-worker precache missing ${f}`);
const report={batch:'3D Group 7 - Smart, Flexible & Emerging Device Materials',interests:expected.length,nicheGuides:guideCount,researchQuestions:questions,possibleExtensions:extensions,gapCandidates:gaps,referenceEntries,uniqueStartingReferences:uniqueSources.size,cumulativeDetailedGuides:priorProfileIds.length+guideCount,cumulativeUniqueInterests:priorInterestIds.length+expected.length,allGuidesBilingual:true,allMethodsSupportedAndMapped:true,exactBatch3CMapping:true,groups1to6Preserved:true,noInterestOrNicheOverlap:true,scriptOrder:'PASS',passportMerge:'PASS',serviceWorkerPrecache:'PASS',failures:0};
console.log(JSON.stringify(report,null,2));
