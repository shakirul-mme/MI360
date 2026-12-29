#!/usr/bin/env node
/* MI 360 Research Arena - Batch 3C route-by-route niche mapping validator. */
'use strict';
const fs=require('fs');
const vm=require('vm');
const path=require('path');
const root=path.resolve(__dirname,'..');
const context={window:{},console};
vm.createContext(context);
const files=[
  'data/research-arena-data.js',
  'js/research-arena-journey-data.js',
  'js/research-arena-batch1-routes.js',
  'js/research-arena-batch2-routes.js',
  'js/research-arena-adaptive-batch2.js',
  'js/research-arena-niche-recommendations.js',
  'js/research-arena-pilot-batch3b.js',
  'js/research-arena-niche-mapping-batch3c.js'
];
for(const file of files){
  const full=path.join(root,file);
  if(!fs.existsSync(full)) throw new Error(`Missing required file: ${file}`);
  vm.runInContext(fs.readFileSync(full,'utf8'),context,{filename:file});
}
const w=context.window;
const registry=w.MI360_RA_NICHE_MAPPING_BATCH3C;
const families=new Set(w.MI360_RESEARCH_DATA.families.map(x=>x.id));
const methods=new Set(w.MI360_RESEARCH_DATA.methods.map(x=>x.id));
const interestItems=w.MI360_RA_JOURNEY.interestGroups.flatMap(g=>g.items);
const interestIds=interestItems.map(x=>x.id);
const mergedRoutes={...(w.MI360_RA_BATCH1?.routes||{}),...(w.MI360_RA_BATCH2?.routes||{}),...(w.MI360_RA_BATCH3?.routes||{})};
const mergedRouteCount=Object.keys(mergedRoutes).length;
const preservedAdaptiveRouteCount=Object.keys(w.MI360_RA_BATCH3?.routes||{}).filter(id=>!w.MI360_RA_BATCH3.routes[id]?.pilotBatch3B).length;
const unique=(arr)=>new Set(arr).size===arr.length;
const routeFor=(id)=>w.MI360_RA_BATCH3.routes[id]||w.MI360_RA_BATCH1.routes[id]||w.MI360_RA_BATCH2.routes[id]||null;
const failures=[];
const modes={};
let routeCandidates=0,genericCandidates=0,pilotProfiles=0,edgeRules=0;
const candidateIds=[];
for(const id of interestIds){
  const entry=registry.routes[id];
  if(!entry){failures.push(`Missing route mapping: ${id}`);continue;}
  modes[entry.mode]=(modes[entry.mode]||0)+1;
  if(entry.mode==='answer-conditioned-route'){
    const route=routeFor(id);
    if(!route){failures.push(`No underlying route for ${id}`);continue;}
    if(!Array.isArray(entry.candidates)||entry.candidates.length!==3) failures.push(`${id}: expected exactly 3 curated candidates`);
    for(const candidate of entry.candidates||[]){
      routeCandidates++;candidateIds.push(candidate.id);
      if(!families.has(candidate.family)) failures.push(`${candidate.id}: unknown family ${candidate.family}`);
      if(!candidate.title?.en||!candidate.title?.bn) failures.push(`${candidate.id}: missing bilingual title`);
      if(!['primary','adjacent','interdisciplinary'].includes(candidate.relationship)) failures.push(`${candidate.id}: invalid relationship label`);
      for(const field of ['include','exclude']){
        if(!candidate[field]?.en||!candidate[field]?.bn) failures.push(`${candidate.id}: missing bilingual ${field} boundary`);
      }
      if(!candidate.evidenceStatus||candidate.evidenceStatus!=='literature-review-required') failures.push(`${candidate.id}: evidence status not explicit`);
      for(const method of candidate.methods||[]) if(!methods.has(method)) failures.push(`${candidate.id}: invalid method ${method}`);
      for(const stage of ['focus','context','question','activity','outcome']){
        const ids=candidate.match?.[stage]||[];
        if(!ids.length) failures.push(`${candidate.id}: missing ${stage} match rule`);
        const source=stage==='focus'?route.focus:stage==='context'?route.where:stage==='question'?route.question:stage==='activity'?route.activity:route.outcome;
        const allowed=new Set((source||[]).map(x=>Array.isArray(x)?x[0]:x.id));
        for(const optionId of ids){
          edgeRules++;
          if(!allowed.has(optionId)) failures.push(`${candidate.id}: ${stage} references unknown option ${optionId}`);
        }
      }
    }
  } else if(entry.mode==='generic-adaptive'){
    const route=routeFor(id);
    if(!route) failures.push(`${id}: preserved adaptive route is missing`);
    if(!Array.isArray(entry.candidates)||entry.candidates.length!==3) failures.push(`${id}: expected 3 generic candidates`);
    for(const candidate of entry.candidates||[]){
      genericCandidates++;candidateIds.push(candidate.id);
      if(!families.has(candidate.family)) failures.push(`${candidate.id}: unknown family ${candidate.family}`);
      if(!candidate.matchTerms?.length) failures.push(`${candidate.id}: missing answer-match terms`);
      if(!candidate.orientationIds?.length) failures.push(`${candidate.id}: missing investigation-approach rules`);
      for(const field of ['include','exclude']) if(!candidate[field]?.en||!candidate[field]?.bn) failures.push(`${candidate.id}: missing bilingual ${field} boundary`);
      for(const method of candidate.methods||[]) if(!methods.has(method)) failures.push(`${candidate.id}: invalid method ${method}`);
    }
  } else if(entry.mode==='batch3b-pilot'){
    const route=w.MI360_RA_BATCH3.routes[id];
    if(!route?.pilotBatch3B) failures.push(`${id}: Batch 3B pilot route missing`);
    const actual=(route?.nicheProfiles||[]).map(x=>x.id);
    if(!Array.isArray(entry.profileIds)||entry.profileIds.length!==actual.length) failures.push(`${id}: pilot profile count mismatch`);
    for(const profileId of entry.profileIds||[]){
      pilotProfiles++;
      if(!actual.includes(profileId)) failures.push(`${id}: pilot profile reference missing ${profileId}`);
    }
  } else failures.push(`${id}: unknown mapping mode ${entry.mode}`);
}
const allKeys=Object.keys(registry.routes);
for(const id of allKeys) if(!interestIds.includes(id)) failures.push(`Unknown mapped interest id ${id}`);
if(!unique(interestIds)) failures.push('Duplicate interest IDs in journey catalogue');
if(!unique(candidateIds)) failures.push('Duplicate curated candidate IDs');
if(allKeys.length!==82) failures.push(`Expected 82 mapped interests; found ${allKeys.length}`);
if(mergedRouteCount!==82) failures.push(`Expected 82 unique merged route definitions; found ${mergedRouteCount}`);
if(preservedAdaptiveRouteCount!==33) failures.push(`Expected 33 preserved adaptive routes alongside the pilot; found ${preservedAdaptiveRouteCount}`);
if(routeCandidates!==132) failures.push(`Expected 132 answer-conditioned candidates; found ${routeCandidates}`);
if(genericCandidates!==99) failures.push(`Expected 99 generic candidates; found ${genericCandidates}`);
if(pilotProfiles!==25) failures.push(`Expected 25 preserved pilot profiles; found ${pilotProfiles}`);
if(edgeRules<660) failures.push(`Expected at least 660 exact answer-rule edges; found ${edgeRules}`);
if(registry.coverage?.totalInterests!==82) failures.push('Registry coverage metadata does not state 82 interests');
const html=fs.readFileSync(path.join(root,'research.html'),'utf8');
const scriptOrder=[
  'js/research-arena-pilot-batch3b.js',
  'js/research-arena-niche-mapping-batch3c.js',
  'js/research-arena-experience.js'
].map(x=>html.indexOf(x));
if(scriptOrder.some(x=>x<0)||!(scriptOrder[0]<scriptOrder[1]&&scriptOrder[1]<scriptOrder[2])) failures.push('Batch 3C script load order is incorrect');
const sw=fs.readFileSync(path.join(root,'sw.js'),'utf8');
if(!sw.includes('v82-directional-morph-research-tools-20261222')) failures.push('Service worker cache version was not incremented');
if(!sw.includes('js/research-arena-niche-mapping-batch3c.js')) failures.push('Batch 3C data file missing from service-worker precache');
const result={
  interests:allKeys.length,
  mergedRouteDefinitions:mergedRouteCount,
  preservedAdaptiveRoutes:preservedAdaptiveRouteCount,
  modes,
  answerConditionedCandidates:routeCandidates,
  genericAdaptiveCandidates:genericCandidates,
  preservedBatch3bProfiles:pilotProfiles,
  exactAnswerRuleEdges:edgeRules,
  uniqueCandidateIds:unique(candidateIds),
  scriptOrder:'passed',
  serviceWorkerPrecache:'passed',
  failures
};
console.log(JSON.stringify(result,null,2));
if(failures.length) process.exit(1);
