'use strict';
const fs=require('fs');
const path=require('path');
const root=path.resolve(__dirname,'..');
const assert=(ok,msg)=>{if(!ok)throw new Error(msg);};
global.window={};
require(path.join(root,'data/research-arena-data.js'));
require(path.join(root,'js/research-arena-niche-mapping-batch3c.js'));
require(path.join(root,'js/research-arena-pilot-batch3b.js'));
const groupFiles=['js/research-arena-niche-guides-batch3d.js',...Array.from({length:8},(_,i)=>`js/research-arena-niche-guides-batch3d-group${i+2}.js`)];
for(const f of groupFiles)require(path.join(root,f));
require(path.join(root,'js/research-arena-niche-guides-batch3d-group9.js'));
require(path.join(root,'js/research-arena-niche-guides-batch3d-group10.js'));
const BASE=window.MI360_RESEARCH_DATA;
const MAP=window.MI360_RA_NICHE_MAPPING_BATCH3C;
const PILOT=window.MI360_RA_BATCH3;
const G1=window.MI360_RA_NICHE_GUIDES_BATCH3D;
const GROUPS=[G1,...Array.from({length:8},(_,i)=>window[`MI360_RA_NICHE_GUIDES_BATCH3D_GROUP${i+2}`])];
const G9=window.MI360_RA_NICHE_GUIDES_BATCH3D_GROUP9;
const G10=window.MI360_RA_NICHE_GUIDES_BATCH3D_GROUP10;
const expected=['corrosion-rust','heat-flow','finite-element','cross-disciplinary','sports-composites','spacecraft-heat','machine-wear','waterproof-clothing','solar-electricity','aircraft-lightweight'];
const validMethods=new Set(BASE.methods.map(x=>x.id));
assert(Object.keys(MAP.routes).length===82,'Canonical Batch 3C route count must remain 82');
assert(G10.version==='3D-extreme-environments-thermal-multiphysics-group-10','Unexpected Group 10 guide version');
assert(JSON.stringify(G10.scope.interestIds)===JSON.stringify(expected),'Group 10 interest order/IDs differ from canonical remaining list');
assert(G10.scope.interestCount===10&&G10.scope.nicheGuideCount===40,'Expected ten interests and 40 niche guides');
let guideCount=0,referenceEntries=0,questions=0,extensions=0,gaps=0;
const uniqueSources=new Set();
for(const routeId of expected){
  const route=MAP.routes[routeId];
  assert(route,`${routeId}: missing canonical Batch 3C route`);
  const pilotRoute=route.mode==='batch3b-pilot';
  const canonicalIds=pilotRoute?route.profileIds:route.candidates.map(c=>c.id);
  const actualIds=[];
  assert(canonicalIds.length===(pilotRoute?PILOT.routes[routeId].nicheProfiles.length:3),`${routeId}: candidate count differs from canonical mapping`);
  for(let i=0;i<canonicalIds.length;i++){
    const id=canonicalIds[i];
    const g=G10.profiles[id];
    assert(g,`${id}: missing Group 10 guide`);
    assert(g.id===id&&g.routeId===routeId,`${id}: profile identity mismatch`);
    if(pilotRoute){
      const p=PILOT.routes[routeId].nicheProfiles[i];
      assert(g.title.en===p.title.en&&g.title.bn===p.title.bn,`${id}: title differs from preserved Batch 3B pilot profile`);
      assert(g.family===p.family&&g.mappingRelationship==='pilot-profile',`${id}: pilot family or mapping marker mismatch`);
      assert(JSON.stringify(g.mappingInclude)===JSON.stringify(p.scope),`${id}: pilot scope differs from preserved Batch 3B profile`);
      assert(JSON.stringify(g.questions)===JSON.stringify(p.guide.questions),`${id}: pilot research questions changed`);
      assert(JSON.stringify(g.methods)===JSON.stringify(p.guide.methods),`${id}: pilot methods changed`);
    }else{
      const c=route.candidates[i];
      assert(g.title.en===c.title.en&&g.title.bn===c.title.bn,`${id}: title differs from canonical registry`);
      assert(g.family===c.family&&g.mappingRelationship===c.relationship,`${id}: family or mapping relationship mismatch`);
      assert(JSON.stringify(g.mappingMethods)===JSON.stringify(c.methods),`${id}: mapped methods differ from canonical registry`);
      assert(JSON.stringify(g.mappingInclude)===JSON.stringify(c.include),`${id}: inclusion boundary differs from canonical registry`);
      assert(JSON.stringify(g.mappingExclude)===JSON.stringify(c.exclude),`${id}: exclusion boundary differs from canonical registry`);
      assert(JSON.stringify(g.methods)===JSON.stringify(c.methods),`${id}: methods differ from canonical registry`);
    }
    for(const field of ['definition','currentResearch','variables','limits','starter','feasibility','safety','evidencePolicy'])
      assert(g[field]?.en?.trim()&&g[field]?.bn?.trim(),`${id}: missing bilingual ${field}`);
    assert(g.materials.length===3,`${id}: expected exactly three material systems`);
    for(const m of g.materials)assert(m.name.en.length>2&&m.name.bn.length>2&&m.role.en.length>8&&m.role.bn.length>8,`${id}: incomplete/truncated bilingual material`);
    assert(g.questions.length===3,`${id}: expected exactly three research questions`);
    for(const q of g.questions)assert(q.en?.trim()&&q.bn?.trim(),`${id}: non-bilingual question`);
    assert(g.researchDirections.some(x=>x.status==='Established')&&g.researchDirections.some(x=>x.status==='Active'),`${id}: Established/Active distinction missing`);
    assert(g.possibleExtensions.length===2&&g.gapCandidates.length===2,`${id}: expected two extensions and two gap candidates`);
    assert(g.foundations.length===4&&g.foundations.length===g.foundationsBn.length,`${id}: foundations bilingual mismatch`);
    assert(g.tools.length>=2&&g.tools.length===g.toolsBn.length,`${id}: tools bilingual mismatch`);
    assert(g.methods.length>=1,`${id}: no methods`);
    for(const method of g.methods)assert(validMethods.has(method),`${id}: unsupported method ${method}`);
    assert(g.keywords.length>=4,`${id}: fewer than four search keywords`);
    assert(g.sources.length===3,`${id}: expected exactly three starting references`);
    const local=new Set();
    for(const s of g.sources){
      assert(s.title?.en&&s.title?.bn&&s.note?.en&&s.note?.bn,`${id}: source title/note not bilingual`);
      assert(s.url&&/^https:\/\//.test(s.url),`${id}: invalid/non-HTTPS source URL`);
      assert(s.type&&Number.isInteger(s.year),`${id}: source missing type/year`);
      assert(!local.has(s.url),`${id}: duplicate source within niche`);local.add(s.url);
      if(s.doi)assert(/^10\.\d{4,9}\/\S+$/.test(s.doi),`${id}: malformed DOI`);
      uniqueSources.add(s.url);referenceEntries++;
    }
    assert(g.relatedContexts.length>=1&&g.relatedContexts.length<=3&&g.relatedContexts.every(x=>x.en&&x.bn),`${id}: missing bilingual local context`);
    assert(JSON.stringify(g).indexOf('[object Object]')===-1,`${id}: object coercion placeholder found`);
    actualIds.push(id);guideCount++;questions+=g.questions.length;extensions+=g.possibleExtensions.length;gaps+=g.gapCandidates.length;
  }
  assert(JSON.stringify(actualIds)===JSON.stringify(G10.scope.routeCoverage.find(x=>x.id===routeId)?.candidates),`${routeId}: route coverage metadata mismatch`);
}
assert(Object.keys(G10.profiles).length===40,'Group 10 has extra or missing profiles');
assert(uniqueSources.size===G10.scope.sourceCount,`Unique source count mismatch ${uniqueSources.size}/${G10.scope.sourceCount}`);
assert(referenceEntries===G10.scope.referenceEntries,`Reference-entry count mismatch ${referenceEntries}/${G10.scope.referenceEntries}`);
assert(guideCount===40&&questions===120&&extensions===80&&gaps===80,'Group 10 content totals mismatch');
const priorInterestIds=GROUPS.flatMap(g=>g.scope.interestIds);
const priorProfileIds=GROUPS.flatMap(g=>Object.keys(g.profiles||{}));
assert(priorInterestIds.length===72&&new Set(priorInterestIds).size===72,'Groups 1–9 interest registries changed or overlap');
assert(priorProfileIds.length===216&&new Set(priorProfileIds).size===216,'Groups 1–9 niche registries changed or overlap');
assert(!expected.some(id=>priorInterestIds.includes(id)),'Group 10 duplicates a previous interest');
assert(!Object.keys(G10.profiles).some(id=>priorProfileIds.includes(id)),'Group 10 duplicates a previous niche profile');
const allInterests=[...priorInterestIds,...expected];
const allProfiles=[...priorProfileIds,...Object.keys(G10.profiles)];
assert(allInterests.length===82&&new Set(allInterests).size===82,'Cumulative Batch 3D interest coverage is not 82/82');
assert(allProfiles.length===256&&new Set(allProfiles).size===256,'Cumulative Batch 3D niche coverage is not 256/256');
assert(Object.keys(G9.profiles).length===24,'Group 9 profile count changed');
for(const [id,g] of Object.entries(window.MI360_RA_NICHE_GUIDES_BATCH3D_GROUP8.profiles)){
  assert(g.materials.length===3,`${id}: Group 8 material systems missing`);
  for(const m of g.materials)assert(m.name.en.length>2&&m.name.bn.length>2&&m.role.en.length>8&&m.role.bn.length>8,`${id}: Group 8 material text still truncated`);
}
const html=fs.readFileSync(path.join(root,'research.html'),'utf8');
const htmlGuideFiles=['js/research-arena-niche-guides-batch3d.js',...Array.from({length:7},(_,i)=>`js/research-arena-niche-guides-batch3d-group${i+2}.js`)];
const order=['js/research-arena-niche-mapping-batch3c.js',...htmlGuideFiles,'js/research-arena-niche-guides-batch3d-group9.js','js/research-arena-niche-guides-batch3d-group10.js','js/research-arena-experience.js'];
let last=-1;for(const f of order){const i=html.indexOf(f);assert(i>last,`research.html script order missing/out of order: ${f}`);last=i;}
const experience=fs.readFileSync(path.join(root,'js/research-arena-experience.js'),'utf8');
assert(experience.includes('MI360_RA_NICHE_GUIDES_BATCH3D_GROUP10'),'Experience does not load Group 10 data');
assert(experience.includes('NICHE_GUIDES_BATCH3D_GROUP10.profiles'),'Experience does not merge Group 10 profiles');
assert(experience.includes('NICHE_GUIDES_BATCH3D_GROUP10.scope'),'Experience does not merge Group 10 scope');
assert(html.includes('id="raxResearchReadinessPath"'),'Research Readiness Path mount missing');
assert(experience.includes('function renderResearchReadinessPathHtml()'),'Research Readiness Path renderer missing');
assert((experience.match(/title:tr\('(?:[1-8]\.|[১-৮]\.)/g)||[]).length>=8,'Research Readiness Path stages missing');
assert(experience.includes('https://www.icmje.org/recommendations/browse/artificial-intelligence/'),'ICMJE policy link missing');
assert(experience.includes('https://www.go-fair.org/fair-principles/'),'FAIR data principles link missing');
assert(fs.readFileSync(path.join(root,'tools/qa/browser.js'),'utf8').includes('raxResearchReadinessPath .rax-readiness-stage'),'Browser QA does not check Research Readiness Path');
const sw=fs.readFileSync(path.join(root,'sw.js'),'utf8');
assert(sw.includes('v82-directional-morph-research-tools-20261222'),'Service worker cache version not bumped');
assert(sw.includes('js/research-arena-niche-guides-batch3d-group10.js'),'Service worker does not precache Group 10 script');
console.log(`PASS: Group 10 ${guideCount} guides / ${questions} questions / ${referenceEntries} references / ${uniqueSources.size} unique URLs`);
console.log(`PASS: Batch 3D cumulative coverage ${allInterests.length}/82 canonical interests and ${allProfiles.length}/256 niche guides`);
console.log('PASS: canonical IDs, pilot preservation, bilingual content, sources, duplication, integration and Group 8 truncation regression checks');
