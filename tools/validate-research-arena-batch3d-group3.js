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
const expected=['artificial-joints','body-materials','drug-delivery','tissue-regeneration','medical-devices','bio-inspired','bio-based-products','self-healing'];
const validMethods=new Set(BASE.methods.map(x=>x.id));
assert(G3.version==='3D-biomedical-bioinspired-bio-based-group-3','Unexpected Group 3 guide version');
assert(JSON.stringify(G3.scope.interestIds)===JSON.stringify(expected),'Group 3 interest order or IDs changed');
assert(G3.scope.interestCount===8,'Expected eight interests');
assert(G3.scope.nicheGuideCount===24,'Expected 24 niche guides');
let guideCount=0,referenceEntries=0,questions=0,extensions=0,gaps=0;
const uniqueSources=new Set();
for(const routeId of expected){
  const route=MAP.routes[routeId];
  assert(route,`${routeId}: missing Batch 3C route`);
  assert(route.candidates.length===3,`${routeId}: expected exactly three mapped niche candidates`);
  for(const candidate of route.candidates){
    const guide=G3.profiles[candidate.id];
    assert(guide,`${candidate.id}: missing Group 3 detailed guide`);
    assert(guide.routeId===routeId,`${candidate.id}: wrong route association`);
    assert(guide.title.en===candidate.title.en && guide.title.bn===candidate.title.bn,`${candidate.id}: title differs from Batch 3C registry`);
    assert(guide.family===candidate.family,`${candidate.id}: family differs from Batch 3C mapping`);
    assert(guide.mappingRelationship===candidate.relationship,`${candidate.id}: relationship differs from Batch 3C mapping`);
    assert(JSON.stringify(guide.mappingMethods)===JSON.stringify(candidate.methods),`${candidate.id}: method mapping differs from Batch 3C registry`);
    for(const field of ['definition','currentResearch','variables','limits','starter','feasibility','safety','evidencePolicy']){
      assert(guide[field]?.en?.trim() && guide[field]?.bn?.trim(),`${candidate.id}: missing bilingual ${field}`);
    }
    assert(guide.materials.length>=3,`${candidate.id}: fewer than three material systems`);
    for(const item of guide.materials) assert(item.name.en&&item.name.bn&&item.role.en&&item.role.bn,`${candidate.id}: incomplete bilingual material`);
    assert(guide.questions.length>=3,`${candidate.id}: fewer than three research questions`);
    assert(guide.researchDirections.length>=2,`${candidate.id}: missing research directions`);
    assert(guide.researchDirections.some(x=>x.status==='Established')&&guide.researchDirections.some(x=>x.status==='Active'),`${candidate.id}: Established/Active distinction missing`);
    assert(guide.possibleExtensions.length>=2,`${candidate.id}: fewer than two possible extensions`);
    assert(guide.gapCandidates.length>=2,`${candidate.id}: fewer than two gap candidates`);
    assert(guide.foundations.length>=4&&guide.foundationsBn.length===guide.foundations.length,`${candidate.id}: foundations bilingual mismatch`);
    assert(guide.tools.length>=2&&guide.toolsBn.length===guide.tools.length,`${candidate.id}: tools bilingual mismatch`);
    assert(guide.methods.length>=1,`${candidate.id}: no methods`);
    for(const method of guide.methods) assert(validMethods.has(method),`${candidate.id}: unsupported method ${method}`);
    assert(guide.keywords.length>=4,`${candidate.id}: fewer than four search keywords`);
    assert(guide.sources.length===3,`${candidate.id}: expected exactly three starting references`);
    for(const source of guide.sources){
      assert(source.title?.en&&source.title?.bn,`${candidate.id}: source title not bilingual`);
      assert(source.note?.en&&source.note?.bn,`${candidate.id}: source note not bilingual`);
      assert(source.url&&/^https?:\/\//.test(source.url),`${candidate.id}: invalid source URL`);
      assert(source.type&&Number.isInteger(source.year),`${candidate.id}: source missing type/year`);
      if(source.doi) assert(source.url.includes(source.doi)||source.url.includes('doi.org')||source.url.includes('pmc.ncbi.nlm.nih.gov'),`${candidate.id}: DOI/source URL mismatch`);
      uniqueSources.add(source.url); referenceEntries++;
    }
    guideCount++; questions+=guide.questions.length; extensions+=guide.possibleExtensions.length; gaps+=guide.gapCandidates.length;
  }
}
assert(Object.keys(G3.profiles).length===24,'Group 3 contains extra or missing profile IDs');
assert(uniqueSources.size===G3.scope.sourceCount,`Unique source count mismatch: ${uniqueSources.size} vs ${G3.scope.sourceCount}`);
assert(referenceEntries===G3.scope.referenceEntries,`Reference entry count mismatch: ${referenceEntries} vs ${G3.scope.referenceEntries}`);
assert(Object.keys(G1.profiles).length===24,'Group 1 profile registry changed');
assert(Object.keys(G2.profiles).length===24,'Group 2 profile registry changed');
assert(Object.keys(G4.profiles).length===24,'Group 4 profile registry missing or incomplete');
const html=fs.readFileSync(path.join(root,'research.html'),'utf8');
const ordered=['js/research-arena-niche-mapping-batch3c.js','js/research-arena-niche-guides-batch3d.js','js/research-arena-niche-guides-batch3d-group2.js','js/research-arena-niche-guides-batch3d-group3.js','js/research-arena-niche-guides-batch3d-group4.js','js/research-arena-niche-guides-batch3d-group5.js','js/research-arena-niche-guides-batch3d-group6.js','js/research-arena-experience.js'];
const positions=ordered.map(x=>html.indexOf(x));
assert(positions.every(x=>x>=0)&&positions.every((x,i)=>i===0||positions[i-1]<x),'Research page script order incorrect');
const experience=fs.readFileSync(path.join(root,'js/research-arena-experience.js'),'utf8');
for(const token of ['NICHE_GUIDES_BATCH3D_GROUP1.profiles','NICHE_GUIDES_BATCH3D_GROUP2.profiles','NICHE_GUIDES_BATCH3D_GROUP3.profiles','NICHE_GUIDES_BATCH3D_GROUP4.profiles','NICHE_GUIDES_BATCH3D_GROUP5.profiles','NICHE_GUIDES_BATCH3D_GROUP6.profiles','NICHE_GUIDES_BATCH3D.profiles?.[item.id]']) assert(experience.includes(token),`Passport integration missing ${token}`);
const sw=fs.readFileSync(path.join(root,'sw.js'),'utf8');
assert(sw.includes('v82-directional-morph-research-tools-20261222'),'Service-worker cache not updated');
for(const asset of ['research-arena-niche-guides-batch3d.js','research-arena-niche-guides-batch3d-group2.js','research-arena-niche-guides-batch3d-group3.js','research-arena-niche-guides-batch3d-group4.js','research-arena-niche-guides-batch3d-group5.js','research-arena-niche-guides-batch3d-group6.js']) assert(sw.includes(asset),`Service-worker precache missing ${asset}`);
const report={
  batch:'3D Group 3 - Biomedical, Bio-inspired & Bio-based Materials',
  interests:expected.length,
  nicheGuides:guideCount,
  researchQuestions:questions,
  possibleExtensions:extensions,
  gapCandidates:gaps,
  referenceEntries,
  uniqueStartingReferences:uniqueSources.size,
  allGuidesBilingual:true,
  allMethodsSupported:true,
  exactBatch3CMapping:true,
  group1Preserved:true,
  group2Preserved:true,
  scriptOrder:'PASS',
  passportMerge:'PASS',
  serviceWorkerPrecache:'PASS',
  failures:0
};
console.log(JSON.stringify(report,null,2));
