'use strict';
const fs=require('fs');
const path=require('path');
const root=path.resolve(__dirname,'..');
const assert=(condition,message)=>{if(!condition)throw new Error(message);};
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
const G1=window.MI360_RA_NICHE_GUIDES_BATCH3D;
const G2=window.MI360_RA_NICHE_GUIDES_BATCH3D_GROUP2;
const G3=window.MI360_RA_NICHE_GUIDES_BATCH3D_GROUP3;
const G4=window.MI360_RA_NICHE_GUIDES_BATCH3D_GROUP4;
const G5=window.MI360_RA_NICHE_GUIDES_BATCH3D_GROUP5;
const G6=window.MI360_RA_NICHE_GUIDES_BATCH3D_GROUP6;
const expected=['casting-metal','welding','3d-printing','heat-treatment','powder-processing','industrial-optimization','phase-transformation','microstructure-images'];
const validMethods=new Set(BASE.methods.map(x=>x.id));
assert(G5.version==='3D-manufacturing-processing-microstructure-group-5','Unexpected Group 5 guide version');
assert(JSON.stringify(G5.scope.interestIds)===JSON.stringify(expected),'Group 5 interest order/IDs differ from planned canonical registry selection');
assert(G5.scope.interestCount===8,'Expected eight Group 5 interests');
assert(G5.scope.nicheGuideCount===24,'Expected 24 Group 5 guides');
let guideCount=0,referenceEntries=0,questions=0,extensions=0,gaps=0;
const uniqueSources=new Set();
for(const routeId of expected){
  const route=MAP.routes[routeId];
  assert(route,`${routeId}: missing canonical Batch 3C route`);
  assert(route.candidates.length===3,`${routeId}: expected exactly three canonical niche candidates`);
  for(const candidate of route.candidates){
    const g=G5.profiles[candidate.id];
    assert(g,`${candidate.id}: missing Group 5 guide`);
    assert(g.id===candidate.id && g.routeId===routeId,`${candidate.id}: incorrect profile identity`);
    assert(g.title.en===candidate.title.en && g.title.bn===candidate.title.bn,`${candidate.id}: title differs from Batch 3C`);
    assert(g.family===candidate.family,`${candidate.id}: family differs from Batch 3C`);
    assert(g.mappingRelationship===candidate.relationship,`${candidate.id}: relationship differs from Batch 3C`);
    assert(JSON.stringify(g.mappingMethods)===JSON.stringify(candidate.methods),`${candidate.id}: mapped methods differ from Batch 3C`);
    assert(JSON.stringify(g.mappingInclude)===JSON.stringify(candidate.include),`${candidate.id}: inclusion boundary differs from Batch 3C`);
    assert(JSON.stringify(g.mappingExclude)===JSON.stringify(candidate.exclude),`${candidate.id}: exclusion boundary differs from Batch 3C`);
    for(const field of ['definition','currentResearch','variables','limits','starter','feasibility','safety','evidencePolicy'])
      assert(g[field]?.en?.trim() && g[field]?.bn?.trim(),`${candidate.id}: missing bilingual ${field}`);
    assert(g.materials.length>=3,`${candidate.id}: fewer than three relevant material systems`);
    for(const m of g.materials) assert(m.name.en&&m.name.bn&&m.role.en&&m.role.bn,`${candidate.id}: incomplete bilingual material system`);
    assert(g.questions.length>=3,`${candidate.id}: fewer than three research questions`);
    assert(g.researchDirections.some(x=>x.status==='Established')&&g.researchDirections.some(x=>x.status==='Active'),`${candidate.id}: Established/Active directions missing`);
    assert(g.possibleExtensions.length>=2,`${candidate.id}: fewer than two possible extensions`);
    assert(g.gapCandidates.length>=2,`${candidate.id}: fewer than two gap candidates`);
    assert(g.foundations.length>=4&&g.foundationsBn.length===g.foundations.length,`${candidate.id}: foundations mismatch`);
    assert(g.tools.length>=2&&g.toolsBn.length===g.tools.length,`${candidate.id}: tools mismatch`);
    assert(g.methods.length>=1,`${candidate.id}: no methods`);
    for(const method of g.methods){
      assert(validMethods.has(method),`${candidate.id}: unsupported method ${method}`);
      assert(candidate.methods.includes(method),`${candidate.id}: method not allowed by canonical mapping: ${method}`);
    }
    assert(g.keywords.length>=4,`${candidate.id}: fewer than four search keywords`);
    assert(g.sources.length===3,`${candidate.id}: expected exactly three starting references`);
    const localUrls=new Set();
    for(const s of g.sources){
      assert(s.title?.en&&s.title?.bn,`${candidate.id}: source title not bilingual`);
      assert(s.note?.en&&s.note?.bn,`${candidate.id}: source note not bilingual`);
      assert(s.url&&/^https?:\/\//.test(s.url),`${candidate.id}: invalid source URL`);
      assert(s.type&&Number.isInteger(s.year),`${candidate.id}: source missing type/year`);
      assert(!localUrls.has(s.url),`${candidate.id}: duplicate source within this niche`);
      localUrls.add(s.url);
      if(s.doi) assert(s.url.includes(s.doi),`${candidate.id}: DOI/source URL mismatch`);
      uniqueSources.add(s.url); referenceEntries++;
    }
    guideCount++; questions+=g.questions.length; extensions+=g.possibleExtensions.length; gaps+=g.gapCandidates.length;
  }
}
assert(Object.keys(G5.profiles).length===24,'Group 5 contains extra or missing profile IDs');
assert(uniqueSources.size===G5.scope.sourceCount,`Unique-source count mismatch ${uniqueSources.size}/${G5.scope.sourceCount}`);
assert(referenceEntries===G5.scope.referenceEntries,`Reference-entry mismatch ${referenceEntries}/${G5.scope.referenceEntries}`);
assert(Object.keys(G1.profiles).length===24,'Group 1 profile registry changed');
assert(Object.keys(G2.profiles).length===24,'Group 2 profile registry changed');
assert(Object.keys(G3.profiles).length===24,'Group 3 profile registry changed');
assert(Object.keys(G4.profiles).length===24,'Group 4 profile registry changed');
const html=fs.readFileSync(path.join(root,'research.html'),'utf8');
const order=['js/research-arena-niche-mapping-batch3c.js','js/research-arena-niche-guides-batch3d.js','js/research-arena-niche-guides-batch3d-group2.js','js/research-arena-niche-guides-batch3d-group3.js','js/research-arena-niche-guides-batch3d-group4.js','js/research-arena-niche-guides-batch3d-group5.js','js/research-arena-niche-guides-batch3d-group6.js','js/research-arena-experience.js'];
const positions=order.map(x=>html.indexOf(x));
assert(positions.every(x=>x>=0)&&positions.every((x,i)=>i===0||positions[i-1]<x),'Research page script order incorrect');
const experience=fs.readFileSync(path.join(root,'js/research-arena-experience.js'),'utf8');
for(const token of ['NICHE_GUIDES_BATCH3D_GROUP1.profiles','NICHE_GUIDES_BATCH3D_GROUP2.profiles','NICHE_GUIDES_BATCH3D_GROUP3.profiles','NICHE_GUIDES_BATCH3D_GROUP4.profiles','NICHE_GUIDES_BATCH3D_GROUP5.profiles','NICHE_GUIDES_BATCH3D_GROUP6.profiles','NICHE_GUIDES_BATCH3D.profiles?.[item.id]'])
  assert(experience.includes(token),`Passport registry merge missing ${token}`);
const sw=fs.readFileSync(path.join(root,'sw.js'),'utf8');
assert(sw.includes('v82-directional-morph-research-tools-20261222'),'Service-worker cache not bumped to Group 5');
for(const f of ['research-arena-niche-guides-batch3d.js','research-arena-niche-guides-batch3d-group2.js','research-arena-niche-guides-batch3d-group3.js','research-arena-niche-guides-batch3d-group4.js','research-arena-niche-guides-batch3d-group5.js','research-arena-niche-guides-batch3d-group6.js'])
  assert(sw.includes(f),`Service-worker precache missing ${f}`);
const report={
  batch:'3D Group 5 - Materials Processing, Manufacturing & Microstructure Engineering',
  interests:expected.length,
  nicheGuides:guideCount,
  researchQuestions:questions,
  possibleExtensions:extensions,
  gapCandidates:gaps,
  referenceEntries,
  uniqueStartingReferences:uniqueSources.size,
  allGuidesBilingual:true,
  allMethodsSupportedAndMapped:true,
  exactBatch3CMapping:true,
  groups1to4Preserved:true,
  scriptOrder:'PASS',
  passportMerge:'PASS',
  serviceWorkerPrecache:'PASS',
  failures:0
};
console.log(JSON.stringify(report,null,2));
