/* Run with: node tools/validate-research-arena-batch3b.js */
const path = require('path');
const fs = require('fs');
const root = path.resolve(__dirname, '..');
global.window = {};
require(path.join(root,'data/research-arena-data.js'));
require(path.join(root,'js/research-arena-journey-data.js'));
require(path.join(root,'js/research-arena-batch1-routes.js'));
require(path.join(root,'js/research-arena-batch2-routes.js'));
require(path.join(root,'js/research-arena-adaptive-batch2.js'));
require(path.join(root,'js/research-arena-niche-recommendations.js'));
require(path.join(root,'js/research-arena-pilot-batch3b.js'));
const B=window.MI360_RA_BATCH3;
const BASE=window.MI360_RESEARCH_DATA;
const required=['spacecraft-heat','machine-wear','waterproof-clothing','solar-electricity','aircraft-lightweight'];
const failures=[];
const assert=(condition,message)=>{if(!condition)failures.push(message);};
const unique=(items)=>new Set(items).size===items.length;
const experienceSource=fs.readFileSync(path.join(root,'js/research-arena-experience.js'),'utf8');
assert(experienceSource.includes('function buildPilotNicheEntries'), 'Passport builder is missing pilot integration');
assert(experienceSource.includes('route.pilotBatch3B?buildPilotNicheEntries'), 'Passport builder does not route pilot profiles');
const pairOk=(value)=>!!value && typeof value.en==='string' && !!value.en.trim() && typeof value.bn==='string' && !!value.bn.trim();
let checkedNodes=0, checkedProfiles=0, checkedTransitions=0;
for(const id of required){
  const route=B.routes[id];
  assert(!!route,`Missing pilot route ${id}`);
  if(!route) continue;
  assert(route.pilotBatch3B===true,`${id}: missing pilot marker`);
  assert(route.nicheProfiles.length>=3,`${id}: fewer than 3 curated niche profiles`);
  assert(pairOk(route.title),`${id}: title is not bilingual`);
  assert(pairOk(route.guide.bridge),`${id}: missing bilingual bridge`);
  assert(pairOk(route.guide.landscape),`${id}: missing bilingual landscape`);
  assert(route.guide.references.length>=3,`${id}: too few route-level references`);
  for(const [question,activity] of Object.entries(route.questionActivity||{})) assert(Object.prototype.hasOwnProperty.call(route.activities||{},activity),`${id}: ${question} maps to missing activity group ${activity}`);
  for(const [question,outcome] of Object.entries(route.questionOutcome||{})) assert(Object.prototype.hasOwnProperty.call(route.outcomes||{},outcome),`${id}: ${question} maps to missing outcome group ${outcome}`);
  for(const [activity,outcome] of Object.entries(route.activityOutcomeGroups||{})) assert(Object.prototype.hasOwnProperty.call(route.outcomes||{},outcome),`${id}: ${activity} maps to missing activity outcome ${outcome}`);
  for(const [activity,mix] of Object.entries(route.activityMixes||{})) for(const group of mix) assert(Object.prototype.hasOwnProperty.call(route.activities||{},group),`${id}: ${activity} mixes missing group ${group}`);
  const allProfileIds=route.nicheProfiles.map(p=>p.id);
  assert(unique(allProfileIds),`${id}: duplicate niche profile ids`);
  for(const profile of route.nicheProfiles){
    checkedProfiles++;
    assert(!!BASE.families.find(f=>f.id===profile.family),`${profile.id}: unknown research family ${profile.family}`);
    assert(pairOk(profile.title),`${profile.id}: title not bilingual`);
    assert(pairOk(profile.scope),`${profile.id}: scope not bilingual`);
    assert(pairOk(profile.reason),`${profile.id}: reason not bilingual`);
    const g=profile.guide||{};
    for(const field of ['overview','currentResearch','variables','limits','starter','status']) assert(pairOk(g[field]),`${profile.id}: missing bilingual ${field}`);
    for(const field of ['questions','foundations','foundationsBn','methods','tools','toolsBn','keywords','sources','materials','relatedContexts']) assert(Array.isArray(g[field])&&g[field].length>0,`${profile.id}: missing ${field}`);
    for(const method of g.methods||[]) assert(BASE.methods.some(m=>m.id===method),`${profile.id}: unknown method ${method}`);
    for(const source of g.sources||[]) assert(/^https:\/\//.test(source.url||''),`${profile.id}: invalid source URL`);
    assert(JSON.stringify(profile).indexOf('[object Object]')===-1,`${profile.id}: object coercion text found`);
  }
  // Exhaustively walk every previous-answer prefix. Each question node must have six
  // substantive choices and a final None option, with stable unique ids.
  const visit=(stage,answers,other)=>{
    const data=route.resolveStage(stage,{deepAnswers:answers,deepOtherAnswers:other});
    checkedNodes++;
    assert(pairOk(data.prompt),`${id} stage ${stage}: prompt is not bilingual`);
    assert(pairOk(data.intro),`${id} stage ${stage}: intro is not bilingual`);
    const opts=data.options||[];
    const ids=opts.map(x=>x[0]);
    for(const option of opts) assert(typeof option[1]==='string'&&option[1].trim()&&typeof option[2]==='string'&&option[2].trim(),`${id} stage ${stage}: an option is missing bilingual labels`);
    if(opts.length!==7 || ids.at(-1)!=='none-of-these' || !unique(ids)){
      failures.push(`${id} stage ${stage}: expected 6 choices + final None; got ${opts.length}`);
      return;
    }
    checkedTransitions++;
    if(stage<4){
      for(const option of opts){
        const nextAnswers=[...answers,option[0]];
        const nextOther=[...other,option[0]==='none-of-these'?'a custom beginner description':''];
        visit(stage+1,nextAnswers,nextOther);
      }
    }
  };
  visit(0,[],[]);
}
const cases=[
 ['spacecraft-heat',['entry-heat-shield','capsule-forebody','pyrolysis-char','thermal-test-data','mass-thermal-tradeoff'],'spacecraft-low-density-ablative-tps'],
 ['spacecraft-heat',['load-bearing-hot-structure','rocket-nozzle','creep-deformation','fit-creep-curves','predict-creep'],'spacecraft-hot-structure-creep-cmc'],
 ['spacecraft-heat',['outer-hot-surface','oxidizing-atmosphere','oxidation-rate','xrd-oxide-phases','identify-failure-mode'],'spacecraft-oxidation-hot-surface-coatings'],
 ['machine-wear',['dusty-particle-wear','dust-ingress','three-body-abrasion','debris-morphology','identify-wear-mode'],'machine-abrasive-erosive-wear'],
 ['machine-wear',['water-chemical-exposure','salt-water-contact','tribocorrosion','electrochemical-wear','identify-wear-mode'],'machine-tribocorrosion-wet-chemical-contacts'],
 ['machine-wear',['repeated-load-component','variable-load-machine','crack-growth-rate','fatigue-life-plot','estimate-fatigue-life'],'machine-fatigue-crack-growth'],
 ['machine-wear',['hot-loaded-component','constant-load-part','creep-deformation','creep-curve-compare','estimate-creep-life'],'machine-hot-creep-fatigue'],
 ['machine-wear',['sliding-contact','shaft-bearing','adhesive-wear','pin-on-disk-data','identify-wear-mode'],'machine-sliding-wear-lubrication'],
 ['waterproof-clothing',['microporous-membrane','electrospun-layer','nanofibre-structure','sem-fibre-morphology','explain-transport'],'textile-microporous-waterproof-breathable-membranes'],
 ['waterproof-clothing',['hydrophilic-membrane','polyurethane-film','solution-diffusion','vapour-transport-model','predict-vapour-flow'],'textile-hydrophilic-polymer-membranes'],
 ['waterproof-clothing',['water-repellent-finish','fluorine-free-finish','fluorine-free-chemistry','pfas-free-review','compare-finish'],'textile-pfas-free-water-repellent-finishes'],
 ['waterproof-clothing',['laminate-and-seams','seam-tape','seam-leakage','wash-cycle-study','map-laminate-risk'],'textile-laminate-seam-durability'],
 ['waterproof-clothing',['fibre-and-fabric-structure','woven-versus-knitted','structure-permeability','vapour-test-data','compare-breathability'],'textile-fabric-architecture-moisture-comfort'],
 ['solar-electricity',['silicon-cell','rear-passivation','surface-passivation','pl-mapping','improve-passivation'],'solar-silicon-passivating-contacts'],
 ['solar-electricity',['perovskite-absorber','grain-boundaries','ion-migration','stability-protocol-review','compare-stability'],'solar-perovskite-absorber-stability'],
 ['solar-electricity',['tandem-cell','recombination-junction','current-matching','drift-diffusion-model','compare-tandem'],'solar-perovskite-silicon-tandem-interfaces'],
 ['solar-electricity',['module-packaging','encapsulant-layer','delamination','thermal-imaging','map-field-failure'],'solar-module-encapsulation-reliability'],
 ['aircraft-lightweight',['cfrp-wing-skin','impact-zone','impact-hidden-damage','cscan-damage','map-delamination'],'aircraft-cfrp-laminate-fatigue-delamination'],
 ['aircraft-lightweight',['aluminium-lithium-structure','al-li-plate','strength-ductility','tensile-property-data','compare-alloys'],'aircraft-al-li-alloy-strength-damage-tolerance'],
 ['aircraft-lightweight',['titanium-hot-or-loaded-part','landing-gear-part','fatigue-and-notches','fatigue-data','compare-fatigue'],'aircraft-titanium-alloy-structures'],
 ['aircraft-lightweight',['sandwich-honeycomb-panel','honeycomb-core','face-core-delamination','interface-cross-section','map-delamination'],'aircraft-sandwich-panel-durability'],
 ['aircraft-lightweight',['metal-composite-joint','galvanic-contact','galvanic-corrosion','corrosion-test-data','explain-joint-risk'],'aircraft-metal-composite-joint-durability'],
 ['aircraft-lightweight',['additively-made-part','powder-bed-part','porosity-fatigue','ct-porosity','predict-fatigue-life'],'aircraft-additive-lightweight-structures']
];
for(const [routeId,answers,expected] of cases){
  const route=B.routes[routeId];
  const ranked=B.rankNiches(route,{deepAnswers:answers,deepOtherAnswers:[],signals:[]});
  assert(ranked.length>=1&&ranked.length<=4,`${routeId}/${answers[2]}: expected 1–4 niche recommendations, got ${ranked.length}`);
  assert(ranked[0]?.profile.id===expected,`${routeId}/${answers[2]}: expected ${expected}, got ${ranked[0]?.profile.id||'none'}`);
  assert(ranked.every(x=>route.nicheProfiles.some(p=>p.id===x.profile.id)),`${routeId}: returned a niche outside its curated profile list`);
}
const noneCases=[
 ['spacecraft-heat',['none-of-these','none-of-these','none-of-these','none-of-these','none-of-these'],['creep resistance in a load-bearing hot structure','rocket nozzle under sustained load','creep deformation and stress rupture','compare published creep curves','estimate time-dependent service life'],'spacecraft-hot-structure-creep-cmc'],
 ['machine-wear',['none-of-these','none-of-these','none-of-these','none-of-these','none-of-these'],['machine part repeatedly loaded until a crack forms','rotating shaft under variable load','fatigue crack growth rate','compare fatigue crack-growth data','identify the service-life limiting mechanism'],'machine-fatigue-crack-growth'],
 ['waterproof-clothing',['none-of-these','none-of-these','none-of-these','none-of-these','none-of-these'],['electrospun nanofibre waterproof membrane','fine porous membrane in outdoor rainwear','pore size and water-vapour transport','study SEM images and permeability data','explain the waterproof-breathable trade-off'],'textile-microporous-waterproof-breathable-membranes'],
 ['solar-electricity',['none-of-these','none-of-these','none-of-these','none-of-these','none-of-these'],['perovskite solar absorber','perovskite cell exposed to heat and humidity','ion migration and moisture degradation','review stability datasets','compare degradation mechanisms'],'solar-perovskite-absorber-stability'],
 ['aircraft-lightweight',['none-of-these','none-of-these','none-of-these','none-of-these','none-of-these'],['aluminium-lithium alloy for aircraft wing','wing skin made from Al-Li plate','precipitation and fatigue crack growth','compare alloy and fatigue data','compare strength and damage tolerance'],'aircraft-al-li-alloy-strength-damage-tolerance']
];
for(const [routeId,ids,texts,expected] of noneCases){
  const route=B.routes[routeId];
  const ranked=B.rankNiches(route,{deepAnswers:ids,deepOtherAnswers:texts,signals:[]});
  assert(ranked.length>=1&&ranked[0]?.profile.id===expected,`${routeId}: None/custom text failed to recover ${expected}`);
}
let exhaustiveTerminalPaths=0, noCandidateWithFocus=0, overLimit=0, outsideProfile=0;
for(const routeId of required){
  const route=B.routes[routeId];
  const walk=(stage,answers,other)=>{
    const data=route.resolveStage(stage,{deepAnswers:answers,deepOtherAnswers:other});
    if(stage===4){
      for(const option of data.options){
        const full=[...answers,option[0]];
        const fullOther=[...other,option[0]==='none-of-these'?'':''];
        const ranked=B.rankNiches(route,{deepAnswers:full,deepOtherAnswers:fullOther,signals:[]});
        exhaustiveTerminalPaths++;
        if(!ranked.length && full[0]!=='none-of-these') noCandidateWithFocus++;
        if(ranked.length>4) overLimit++;
        if(ranked.some(item=>!route.nicheProfiles.some(profile=>profile.id===item.profile.id))) outsideProfile++;
      }
      return;
    }
    for(const option of data.options){
      walk(stage+1,[...answers,option[0]],[...other,option[0]==='none-of-these'?'':'']);
    }
  };
  walk(0,[],[]);
}
assert(noCandidateWithFocus===0,`Some substantive pilot answer paths have no relevant niche (${noCandidateWithFocus})`);
assert(overLimit===0,`Some paths exceed four recommendations (${overLimit})`);
assert(outsideProfile===0,`Some paths returned a niche outside their route (${outsideProfile})`);
let activityDependentOutcomeRoutes=0;
for(const routeId of required){
  const route=B.routes[routeId];
  const answers=[];
  for(let stage=0;stage<3;stage++){
    const node=route.resolveStage(stage,{deepAnswers:answers,deepOtherAnswers:[]});
    answers.push(node.options[0][0]);
  }
  const activities=route.resolveStage(3,{deepAnswers:answers,deepOtherAnswers:[]}).options.filter(option=>option[0]!=='none-of-these');
  const outcomeSignatures=new Set(activities.map(option=>{
    const node=route.resolveStage(4,{deepAnswers:[...answers,option[0]],deepOtherAnswers:[]});
    return node.options.map(item=>item[0]).join('|');
  }));
  assert(outcomeSignatures.size>1,`${routeId}: desired-outcome options do not adapt to the chosen research approach`);
  if(outcomeSignatures.size>1) activityDependentOutcomeRoutes++;
}
const report={
  routes:required.length,
  profiles:checkedProfiles,
  questionNodes:checkedNodes,
  transitions:checkedTransitions,
  representativePaths:cases.length,
  noneCustomPaths:noneCases.length,
  activityDependentOutcomeRoutes,
  exhaustiveTerminalPaths,
  noCandidateWithFocus,
  overLimit,
  outsideProfile,
  failures
};
console.log(JSON.stringify(report,null,2));
if(failures.length) process.exit(1);
