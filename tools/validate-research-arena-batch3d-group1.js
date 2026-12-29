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
const DATA=window.MI360_RA_NICHE_GUIDES_BATCH3D;
const expected=['battery-life','hydrogen-fuel','energy-storage','thermoelectric','solar-durability','microchip','processor-memory','sensors'];
const validMethods=new Set(BASE.methods.map(item=>item.id));
const errors=[];
let profileCount=0,sourceCount=0,uniqueSources=new Set(),researchQuestionCount=0,extensionCount=0,gapCount=0;
assert(DATA.version==='3D-energy-electronics-group-1','Unexpected Batch 3D guide version');
assert(DATA.scope.interestIds.length===8,'Expected exactly eight interests in Group 1');
assert(JSON.stringify(DATA.scope.interestIds)===JSON.stringify(expected),'Group 1 interest order changed');
for(const routeId of expected){
  const route=MAP.routes[routeId];
  assert(route,`${routeId}: missing Batch 3C mapping route`);
  assert(route.candidates.length===3,`${routeId}: expected three niche candidates`);
  for(const candidate of route.candidates){
    const guide=DATA.profiles[candidate.id];
    assert(guide,`${candidate.id}: missing detailed guide`);
    assert(guide.routeId===routeId,`${candidate.id}: wrong route association`);
    assert(guide.title.en===candidate.title.en && guide.title.bn===candidate.title.bn,`${candidate.id}: title does not match mapping registry`);
    for(const field of ['definition','currentResearch','variables','limits','starter','feasibility','safety','evidencePolicy']){
      assert(guide[field]?.en?.trim() && guide[field]?.bn?.trim(),`${candidate.id}: missing bilingual ${field}`);
    }
    assert(guide.materials.length>=3,`${candidate.id}: fewer than three relevant material systems`);
    assert(guide.questions.length>=3,`${candidate.id}: fewer than three research questions`);
    assert(guide.researchDirections.length>=2,`${candidate.id}: missing established/active directions`);
    assert(guide.possibleExtensions.length>=2,`${candidate.id}: fewer than two possible extensions`);
    assert(guide.gapCandidates.length>=2,`${candidate.id}: fewer than two gap candidates`);
    assert(guide.foundations.length>=4 && guide.foundationsBn.length===guide.foundations.length,`${candidate.id}: foundation bilingual coverage mismatch`);
    assert(guide.tools.length>=2 && guide.toolsBn.length===guide.tools.length,`${candidate.id}: tools bilingual coverage mismatch`);
    assert(guide.methods.length>=1,`${candidate.id}: no supported methods`);
    for(const method of guide.methods) assert(validMethods.has(method),`${candidate.id}: unsupported method id ${method}`);
    assert(guide.keywords.length>=4,`${candidate.id}: fewer than four search keywords`);
    assert(guide.sources.length>=2,`${candidate.id}: fewer than two starting references`);
    for(const source of guide.sources){
      assert(source.title?.en && source.title?.bn,`${candidate.id}: source missing bilingual title`);
      assert(source.note?.en && source.note?.bn,`${candidate.id}: source missing bilingual note`);
      assert(source.url && /^https?:\/\//.test(source.url),`${candidate.id}: invalid source URL`);
      assert(source.type && source.year,`${candidate.id}: source missing type/year`);
      uniqueSources.add(source.url); sourceCount++;
    }
    profileCount++; researchQuestionCount+=guide.questions.length; extensionCount+=guide.possibleExtensions.length; gapCount+=guide.gapCandidates.length;
  }
}
assert(profileCount===24,'Expected 24 detailed niche guides');
const html=fs.readFileSync(path.join(root,'research.html'),'utf8');
const scriptOrder=['js/research-arena-niche-mapping-batch3c.js','js/research-arena-niche-guides-batch3d.js','js/research-arena-niche-guides-batch3d-group2.js','js/research-arena-niche-guides-batch3d-group3.js','js/research-arena-niche-guides-batch3d-group4.js','js/research-arena-niche-guides-batch3d-group5.js','js/research-arena-niche-guides-batch3d-group6.js','js/research-arena-experience.js'];
const positions=scriptOrder.map(name=>html.indexOf(name));
assert(positions.every(x=>x>=0) && positions.every((x,i)=>i===0||positions[i-1]<x),'Batch 3D script load order is incorrect');
const experience=fs.readFileSync(path.join(root,'js/research-arena-experience.js'),'utf8');
for(const token of ['NICHE_GUIDES_BATCH3D_GROUP6.profiles','NICHE_GUIDES_BATCH3D.profiles','researchDirections','possibleExtensions','gapCandidates','feasibility','evidencePolicy','source.doi']) assert(experience.includes(token),`Passport integration missing ${token}`);
const sw=fs.readFileSync(path.join(root,'sw.js'),'utf8');
assert(sw.includes('v82-directional-morph-research-tools-20261222'),'Service-worker cache version not updated');
assert(sw.includes('research-arena-niche-guides-batch3d.js'),'Batch 3D Group 1 guide data missing from service-worker precache');
assert(sw.includes('research-arena-niche-guides-batch3d-group2.js'),'Batch 3D Group 2 guide data missing from service-worker precache');
assert(sw.includes('research-arena-niche-guides-batch3d-group3.js'),'Batch 3D Group 3 guide data missing from service-worker precache');
for(const asset of ['research-arena-niche-guides-batch3d-group4.js','research-arena-niche-guides-batch3d-group5.js','research-arena-niche-guides-batch3d-group6.js']) assert(sw.includes(asset),`Service-worker precache missing ${asset}`);
const report={
  batch:'3D Group 1 - Energy & Electronic Materials',
  interests:expected.length,
  nicheGuides:profileCount,
  uniqueStartingReferences:uniqueSources.size,
  referenceEntries:sourceCount,
  researchQuestions:researchQuestionCount,
  possibleExtensions:extensionCount,
  gapCandidates:gapCount,
  allGuidesBilingual:true,
  allMethodsSupported:true,
  scriptOrder:'PASS',
  passportIntegration:'PASS',
  serviceWorkerPrecache:'PASS',
  failures:errors.length
};
console.log(JSON.stringify(report,null,2));
