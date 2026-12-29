'use strict';
const fs=require('fs');
const path=require('path');
const root=path.resolve(__dirname,'..');
const assert=(ok,msg)=>{if(!ok)throw new Error(msg);};
global.window={};
require(path.join(root,'data/research-arena-data.js'));
require(path.join(root,'js/research-arena-niche-mapping-batch3c.js'));
require(path.join(root,'js/research-arena-niche-guides-batch3d.js'));
require(path.join(root,'js/research-arena-niche-guides-batch3d-group2.js'));
require(path.join(root,'js/research-arena-niche-guides-batch3d-group3.js'));
require(path.join(root,'js/research-arena-niche-guides-batch3d-group4.js'));
require(path.join(root,'js/research-arena-niche-guides-batch3d-group5.js'));
require(path.join(root,'js/research-arena-niche-guides-batch3d-group6.js'));
const BASE=window.MI360_RESEARCH_DATA;
const MAP=window.MI360_RA_NICHE_MAPPING_BATCH3C;
const GROUPS=[window.MI360_RA_NICHE_GUIDES_BATCH3D,window.MI360_RA_NICHE_GUIDES_BATCH3D_GROUP2,window.MI360_RA_NICHE_GUIDES_BATCH3D_GROUP3,window.MI360_RA_NICHE_GUIDES_BATCH3D_GROUP4,window.MI360_RA_NICHE_GUIDES_BATCH3D_GROUP5];
const G6=window.MI360_RA_NICHE_GUIDES_BATCH3D_GROUP6;
const expected=['atomic-arrangement','nanoscale','magnetism','dft-electrons','light-interaction','crystal-defects','electrical-conduction','atomic-simulation'];
const validMethods=new Set(BASE.methods.map(x=>x.id));
assert(G6.version==='3D-advanced-materials-physics-functional-computational-group-6','Unexpected Group 6 guide version');
assert(JSON.stringify(G6.scope.interestIds)===JSON.stringify(expected),'Group 6 interest order/IDs differ from planned canonical registry selection');
assert(G6.scope.interestCount===8,'Expected eight Group 6 interests');
assert(G6.scope.nicheGuideCount===24,'Expected 24 Group 6 niche guides');
let guideCount=0,referenceEntries=0,questions=0,extensions=0,gaps=0;
const uniqueSources=new Set();
for(const routeId of expected){
  const route=MAP.routes[routeId];
  assert(route,`${routeId}: missing canonical Batch 3C route`);
  assert(route.candidates.length===3,`${routeId}: expected exactly three canonical niche candidates`);
  for(const candidate of route.candidates){
    const g=G6.profiles[candidate.id];
    assert(g,`${candidate.id}: missing Group 6 guide`);
    assert(g.id===candidate.id&&g.routeId===routeId,`${candidate.id}: incorrect profile identity`);
    assert(g.title.en===candidate.title.en&&g.title.bn===candidate.title.bn,`${candidate.id}: title differs from canonical Batch 3C registry`);
    assert(g.family===candidate.family,`${candidate.id}: family differs from canonical mapping`);
    assert(g.mappingRelationship===candidate.relationship,`${candidate.id}: relationship differs from canonical mapping`);
    assert(JSON.stringify(g.mappingMethods)===JSON.stringify(candidate.methods),`${candidate.id}: methods differ from canonical mapping`);
    assert(JSON.stringify(g.mappingInclude)===JSON.stringify(candidate.include),`${candidate.id}: inclusion boundary differs from canonical mapping`);
    assert(JSON.stringify(g.mappingExclude)===JSON.stringify(candidate.exclude),`${candidate.id}: exclusion boundary differs from canonical mapping`);
    for(const field of ['definition','currentResearch','variables','limits','starter','feasibility','safety','evidencePolicy']) assert(g[field]?.en?.trim()&&g[field]?.bn?.trim(),`${candidate.id}: missing bilingual ${field}`);
    assert(g.materials.length>=3,`${candidate.id}: fewer than three material systems`);
    for(const m of g.materials) assert(m.name.en&&m.name.bn&&m.role.en&&m.role.bn,`${candidate.id}: incomplete bilingual material`);
    assert(g.questions.length>=3,`${candidate.id}: fewer than three research questions`);
    assert(g.researchDirections.some(x=>x.status==='Established')&&g.researchDirections.some(x=>x.status==='Active'),`${candidate.id}: Established/Active directions missing`);
    assert(g.possibleExtensions.length>=2,`${candidate.id}: fewer than two possible extensions`);
    assert(g.gapCandidates.length>=2,`${candidate.id}: fewer than two gap candidates`);
    assert(g.foundations.length>=4&&g.foundations.length===g.foundationsBn.length,`${candidate.id}: foundation bilingual mismatch`);
    assert(g.tools.length>=2&&g.tools.length===g.toolsBn.length,`${candidate.id}: tools bilingual mismatch`);
    assert(g.methods.length>=1,`${candidate.id}: no methods`);
    for(const method of g.methods){assert(validMethods.has(method),`${candidate.id}: unsupported method ${method}`);assert(candidate.methods.includes(method),`${candidate.id}: method not allowed by mapping: ${method}`);}
    assert(g.keywords.length>=4,`${candidate.id}: fewer than four search keywords`);
    assert(g.sources.length===3,`${candidate.id}: expected exactly three starting references`);
    const local=new Set();
    for(const s of g.sources){
      assert(s.title?.en&&s.title?.bn,`${candidate.id}: source title not bilingual`);
      assert(s.note?.en&&s.note?.bn,`${candidate.id}: source note not bilingual`);
      assert(s.url&&/^https?:\/\//.test(s.url),`${candidate.id}: invalid source URL`);
      assert(s.type&&Number.isInteger(s.year),`${candidate.id}: source missing type/year`);
      assert(!local.has(s.url),`${candidate.id}: duplicate source within niche`);local.add(s.url);
      if(s.doi)assert(s.url.includes(s.doi),`${candidate.id}: DOI/source URL mismatch`);
      uniqueSources.add(s.url);referenceEntries++;
    }
    guideCount++;questions+=g.questions.length;extensions+=g.possibleExtensions.length;gaps+=g.gapCandidates.length;
  }
}
assert(Object.keys(G6.profiles).length===24,'Group 6 contains extra or missing profile IDs');
assert(uniqueSources.size===G6.scope.sourceCount,`Unique source count mismatch ${uniqueSources.size}/${G6.scope.sourceCount}`);
assert(referenceEntries===G6.scope.referenceEntries,`Reference entry count mismatch ${referenceEntries}/${G6.scope.referenceEntries}`);
for(let i=0;i<GROUPS.length;i++)assert(Object.keys(GROUPS[i].profiles||{}).length===24,`Earlier Group ${i+1} profile registry changed`);
const allProfileIds=[...GROUPS.flatMap(g=>Object.keys(g.profiles||{})),...Object.keys(G6.profiles)];
assert(new Set(allProfileIds).size===allProfileIds.length,'Duplicate niche profile IDs across Groups 1–6');
const html=fs.readFileSync(path.join(root,'research.html'),'utf8');
const order=['js/research-arena-niche-mapping-batch3c.js','js/research-arena-niche-guides-batch3d.js','js/research-arena-niche-guides-batch3d-group2.js','js/research-arena-niche-guides-batch3d-group3.js','js/research-arena-niche-guides-batch3d-group4.js','js/research-arena-niche-guides-batch3d-group5.js','js/research-arena-niche-guides-batch3d-group6.js','js/research-arena-experience.js'];
const pos=order.map(x=>html.indexOf(x));
assert(pos.every(x=>x>=0)&&pos.every((x,i)=>i===0||pos[i-1]<x),'Research page script order incorrect');
const exp=fs.readFileSync(path.join(root,'js/research-arena-experience.js'),'utf8');
for(const token of ['NICHE_GUIDES_BATCH3D_GROUP1.profiles','NICHE_GUIDES_BATCH3D_GROUP2.profiles','NICHE_GUIDES_BATCH3D_GROUP3.profiles','NICHE_GUIDES_BATCH3D_GROUP4.profiles','NICHE_GUIDES_BATCH3D_GROUP5.profiles','NICHE_GUIDES_BATCH3D_GROUP6.profiles','NICHE_GUIDES_BATCH3D.profiles?.[item.id]'])assert(exp.includes(token),`Passport merge missing ${token}`);
const sw=fs.readFileSync(path.join(root,'sw.js'),'utf8');
assert(sw.includes('v82-directional-morph-research-tools-20261222'),'Service-worker cache version not updated');
for(const f of ['research-arena-niche-guides-batch3d.js','research-arena-niche-guides-batch3d-group2.js','research-arena-niche-guides-batch3d-group3.js','research-arena-niche-guides-batch3d-group4.js','research-arena-niche-guides-batch3d-group5.js','research-arena-niche-guides-batch3d-group6.js'])assert(sw.includes(f),`Service-worker precache missing ${f}`);
const journey=window.MI360_RA_JOURNEY;
const selected=new Set(expected);
for(const g of GROUPS){for(const id of g.scope.interestIds)assert(!selected.has(id),`Group 6 interest overlaps earlier group: ${id}`);}
const report={batch:'3D Group 6 - Advanced Materials Physics, Functional Properties & Computational Design',interests:expected.length,nicheGuides:guideCount,researchQuestions:questions,possibleExtensions:extensions,gapCandidates:gaps,referenceEntries,uniqueStartingReferences:uniqueSources.size,cumulativeDetailedGuides:allProfileIds.length,cumulativeUniqueInterests:GROUPS.reduce((n,g)=>n+g.scope.interestCount,0)+8,allGuidesBilingual:true,allMethodsSupportedAndMapped:true,exactBatch3CMapping:true,groups1to5Preserved:true,scriptOrder:'PASS',passportMerge:'PASS',serviceWorkerPrecache:'PASS',failures:0};
console.log(JSON.stringify(report,null,2));
