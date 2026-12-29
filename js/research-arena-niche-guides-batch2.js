/* MI 360 Research Arena - Batch 2 research data extensions.
   Adds aerospace-composite pathways, curated niche guides and family-level scope advice.
   Claims are framed by evidence maturity; ideas are not certification claims or validated research gaps. */
(() => {
  'use strict';
  const J = window.MI360_RA_JOURNEY;
  if (!J) return;

  const pair = (en, bn) => ({ en, bn });
  const option = (id, en, bn, tags, families, descEn, descBn) => ({
    id, en, bn, tags, families,
    desc: pair(descEn || '', descBn || '')
  });
  const method = (en, bn) => pair(en, bn);

  // Treat the aircraft-lightweight answer as a dedicated composite branch,
  // rather than sending it to a generic structure/defect question.
  const aerospace = J.branches?.aerospace;
  const lightweight = aerospace?.options?.find(item => item.id === 'aero-lightweight');
  if (lightweight) lightweight.type = 'aircraftComposite';

  J.detailTemplates.aircraftComposite = {
    en: 'For {focus}, which material route would you like to explore first?',
    bn: '{focus}-এর ক্ষেত্রে কোন Material Route দিয়ে আগে অনুসন্ধান করতে চাও?',
    options: [
      option('aero-cfrp', 'Conventional carbon-fibre reinforced polymer (CFRP) structures', 'প্রচলিত Carbon-fibre Reinforced Polymer (CFRP) Structure', ['cfrp','carbon-fibre','laminate','airframe'], ['composites','mechanical-metallurgy'], 'The established carbon-fibre composite route used in modern aircraft structures.', 'আধুনিক Aircraft Structure-এ ব্যবহৃত প্রতিষ্ঠিত Carbon-fibre Composite ব্যবস্থা।'),
      option('aero-nano-cfrp', 'CFRP enhanced with graphene or carbon nanotubes (CNTs)', 'Graphene বা Carbon Nanotube (CNT) দিয়ে উন্নত CFRP', ['graphene','cnt','nanofiller','interphase','multifunctional'], ['composites','nanomaterials','advanced-interdisciplinary'], 'A research-focused route that adds nanoscale carbon materials to a polymer matrix or composite interface.', 'Polymer Matrix বা Composite Interface-এ ন্যানোস্কেলের Carbon Material যোগ করে উন্নয়নের Research Route।'),
      option('aero-thermoplastic', 'Thermoplastic CFRP (for example, PEEK- or PEKK-based systems)', 'Thermoplastic CFRP (যেমন PEEK বা PEKK ভিত্তিক ব্যবস্থা)', ['thermoplastic','peek','pekk','welding','recyclability'], ['composites','polymers','additive-manufacturing'], 'A route of interest for rapid processing, welding, repair and end-of-life options.', 'দ্রুত Processing, Welding, Repair ও End-of-life সুবিধা অনুসন্ধানের একটি Route।'),
      option('aero-hybrid', 'Hybrid composites and sandwich structures (carbon, glass or aramid)', 'Hybrid Composite ও Sandwich Structure (Carbon, Glass বা Aramid)', ['hybrid','sandwich','aramid','glass-fibre','impact'], ['composites','mechanical-metallurgy'], 'Combines reinforcement types or a lightweight core to balance stiffness, impact response, cost and function.', 'Stiffness, Impact Response, Cost ও Function-এর ভারসাম্যে একাধিক Reinforcement বা Lightweight Core যুক্ত করা হয়।'),
      option('aero-natural-fibre', 'Natural-fibre composites such as jute, flax or hemp', 'Jute, Flax বা Hemp-এর মতো Natural-fibre Composite', ['natural-fibre','jute','sustainability','bio-based'], ['composites','polymers','sustainability-recycling'], 'An emerging sustainability route, especially worth examining for selected secondary, interior or UAV components.', 'Sustainability-কেন্দ্রিক Emerging Route; নির্বাচিত Secondary, Interior বা UAV Component-এর ক্ষেত্রে অনুসন্ধানযোগ্য।'),
      option('aero-al-li', 'Lightweight aerospace metals such as aluminium–lithium alloys', 'Aluminium–Lithium Alloy-এর মতো Lightweight Aerospace Metal', ['al-li','metallic-alloy','fatigue','lightweight'], ['physical-metallurgy','mechanical-metallurgy'], 'Not a composite: a metallic alternative or complement used in selected aircraft structures.', 'এটি Composite নয়; নির্বাচিত Aircraft Structure-এ ব্যবহৃত Metallic Alternative বা Complement।'),
      option('aero-cmc', 'Ceramic-matrix composites for hot engine sections', 'Engine-এর Hot Section-এর জন্য Ceramic-matrix Composite (CMC)', ['cmc','sic-sic','high-temperature','turbine'], ['ceramics','mechanical-metallurgy','surface-thin-films'], 'A distinct composite family for high-temperature engine components, not ordinary wing or fuselage skins.', 'উচ্চ তাপমাত্রার Engine Component-এর জন্য পৃথক Composite Family; সাধারণ Wing বা Fuselage Skin নয়।')
    ]
  };

  J.orientationPrompts = J.orientationPrompts || {};
  J.specializedOrientations = J.specializedOrientations || {};
  const makeOrientations = (rows) => rows.map(([id,en,bn,tags,families]) => ({ id, en, bn, tags, families }));

  J.orientationPrompts['aero-cfrp'] = pair('Which part of conventional CFRP performance interests you most?', 'প্রচলিত CFRP-এর কোন দিকটি তোমাকে সবচেয়ে বেশি আকর্ষণ করে?');
  J.specializedOrientations['aero-cfrp'] = makeOrientations([
    ['cfrp-layup','Fibre direction, stacking sequence and anisotropy','Fibre Direction, Stacking Sequence ও Anisotropy',['layup','anisotropy','laminate'],['composites','mechanical-metallurgy']],
    ['cfrp-impact','Impact damage, delamination and damage tolerance','Impact Damage, Delamination ও Damage Tolerance',['impact','delamination','damage-tolerance'],['composites','failure-nde']],
    ['cfrp-interface','Fibre–matrix adhesion and interphase behaviour','Fibre–Matrix Adhesion ও Interphase Behaviour',['interface','adhesion','interphase'],['composites','surface-thin-films']],
    ['cfrp-process','Manufacturing defects, curing and repeatability','Manufacturing Defect, Curing ও Repeatability',['voids','curing','process-control'],['composites','additive-manufacturing']],
    ['cfrp-ageing','Moisture, temperature and long-term ageing','আর্দ্রতা, তাপমাত্রা ও দীর্ঘমেয়াদি Ageing',['ageing','moisture','durability'],['composites','polymers']]
  ]);

  J.orientationPrompts['aero-nano-cfrp'] = pair('Which graphene/CNT enhancement question would you most like to investigate?', 'Graphene/CNT দিয়ে উন্নত CFRP-এর কোন প্রশ্নটি তুমি অনুসন্ধান করতে চাও?');
  J.specializedOrientations['aero-nano-cfrp'] = makeOrientations([
    ['nano-dispersion','How to disperse graphene or CNTs without agglomeration','Agglomeration ছাড়া Graphene বা CNT কীভাবে সমভাবে Disperse করা যায়',['dispersion','agglomeration','nanofiller'],['composites','nanomaterials']],
    ['nano-interface','How nanofillers change the fibre–matrix interphase','Nanofiller Fibre–Matrix Interphase কীভাবে বদলায়',['interphase','adhesion','interface'],['composites','nanomaterials']],
    ['nano-delamination','Can nano-enhancement improve interlaminar strength or delamination resistance?','Nano-enhancement Interlaminar Strength বা Delamination Resistance বাড়াতে পারে কি?',['interlaminar','delamination','fracture'],['composites','mechanical-metallurgy']],
    ['nano-conductivity','Electrical conductivity, lightning-strike protection or EMI shielding','Electrical Conductivity, Lightning-strike Protection বা EMI Shielding',['conductivity','emi','lightning'],['composites','semiconductors-functional']],
    ['nano-sensing','Multifunctional composites for damage sensing or structural health monitoring','Damage Sensing বা Structural Health Monitoring-এর Multifunctional Composite',['sensing','structural-health-monitoring','multifunctional'],['composites','smart-materials']],
    ['nano-scaleup','Manufacturing scale-up, cost and reproducibility','Manufacturing Scale-up, Cost ও Reproducibility',['scale-up','cost','reproducibility'],['composites','sustainability-recycling']]
  ]);

  J.orientationPrompts['aero-thermoplastic'] = pair('What feature of thermoplastic composite systems interests you?', 'Thermoplastic Composite System-এর কোন বৈশিষ্ট্যটি তোমাকে আকর্ষণ করে?');
  J.specializedOrientations['aero-thermoplastic'] = makeOrientations([
    ['tp-processing','Melt processing, forming and process-window control','Melt Processing, Forming ও Process-window Control',['processing','forming','temperature'],['composites','polymers']],
    ['tp-welding','Welding and joining of thermoplastic composite parts','Thermoplastic Composite Part-এর Welding ও Joining',['welding','joining','thermoplastic'],['composites','joining-forming']],
    ['tp-recycling','Reprocessing, repair and end-of-life recovery','Reprocessing, Repair ও End-of-life Recovery',['recycling','repair','circularity'],['composites','sustainability-recycling']],
    ['tp-interface','Fibre–matrix interface and damage resistance','Fibre–Matrix Interface ও Damage Resistance',['interface','damage','interlaminar'],['composites','mechanical-metallurgy']]
  ]);

  J.orientationPrompts['aero-hybrid'] = pair('Which hybrid-composite design question sounds most interesting?', 'Hybrid Composite Design-এর কোন প্রশ্নটি তোমার কাছে বেশি আকর্ষণীয়?');
  J.specializedOrientations['aero-hybrid'] = makeOrientations([
    ['hybrid-layup','Combining carbon, glass and aramid layers','Carbon, Glass ও Aramid Layer একত্র করা',['hybrid-laminate','layup','reinforcement'],['composites']],
    ['hybrid-sandwich','Honeycomb or foam-core sandwich structures','Honeycomb বা Foam-core Sandwich Structure',['sandwich','honeycomb','core'],['composites']],
    ['hybrid-impact','Impact, vibration and damage tolerance','Impact, Vibration ও Damage Tolerance',['impact','vibration','damage'],['composites','mechanical-metallurgy']],
    ['hybrid-application','Selecting a suitable hybrid for a specific component','নির্দিষ্ট Component-এর জন্য উপযুক্ত Hybrid নির্বাচন',['material-selection','component','design'],['composites','advanced-interdisciplinary']]
  ]);

  J.orientationPrompts['aero-natural-fibre'] = pair('What challenge of natural-fibre composites would you like to solve?', 'Natural-fibre Composite-এর কোন চ্যালেঞ্জটি সমাধান করতে চাও?');
  J.specializedOrientations['aero-natural-fibre'] = makeOrientations([
    ['nf-moisture','Moisture uptake and environmental durability','Moisture Uptake ও Environmental Durability',['moisture','ageing','durability'],['composites','polymers']],
    ['nf-interface','Fibre treatment and fibre–matrix adhesion','Fibre Treatment ও Fibre–Matrix Adhesion',['treatment','adhesion','interface'],['composites','polymers']],
    ['nf-hybrid','Hybridising natural fibres with glass or carbon fibres','Natural Fibre-এর সঙ্গে Glass বা Carbon Fibre Hybrid করা',['hybrid','natural-fibre','carbon-fibre'],['composites']],
    ['nf-safety','Fire, smoke, toxicity and aviation-relevant safety','Fire, Smoke, Toxicity ও Aviation-relevant Safety',['fire','smoke','toxicity'],['composites','advanced-interdisciplinary']],
    ['nf-repeatability','Natural-fibre variability and production repeatability','Natural Fibre-এর বৈচিত্র্য ও Production Repeatability',['variability','repeatability','scale-up'],['composites','sustainability-recycling']]
  ]);

  J.orientationPrompts['aero-al-li'] = pair('Which property or engineering issue of aluminium–lithium alloys interests you?', 'Aluminium–Lithium Alloy-এর কোন Property বা Engineering Issue তোমাকে আকর্ষণ করে?');
  J.specializedOrientations['aero-al-li'] = makeOrientations([
    ['alli-precipitation','Precipitation, heat treatment and strength','Precipitation, Heat Treatment ও Strength',['precipitation','heat-treatment','strength'],['physical-metallurgy']],
    ['alli-fatigue','Fatigue, fracture and damage tolerance','Fatigue, Fracture ও Damage Tolerance',['fatigue','fracture','damage-tolerance'],['mechanical-metallurgy','failure-nde']],
    ['alli-corrosion','Corrosion, surface protection and joining','Corrosion, Surface Protection ও Joining',['corrosion','surface','joining'],['corrosion','surface-thin-films']],
    ['alli-comparison','Comparing Al–Li alloys with CFRP for a defined component','নির্দিষ্ট Component-এর জন্য Al–Li Alloy ও CFRP তুলনা',['selection','cfrp','al-li'],['physical-metallurgy','composites']]
  ]);

  J.orientationPrompts['aero-cmc'] = pair('Which high-temperature CMC behaviour would you like to understand?', 'উচ্চ তাপমাত্রায় CMC-এর কোন আচরণটি বুঝতে চাও?');
  J.specializedOrientations['aero-cmc'] = makeOrientations([
    ['cmc-oxidation','Oxidation, water-vapour attack and environmental barrier coatings','Oxidation, Water-vapour Attack ও Environmental Barrier Coating',['oxidation','water-vapour','ebc'],['ceramics','surface-thin-films']],
    ['cmc-creep','Creep, thermal cycling and long-term durability','Creep, Thermal Cycling ও দীর্ঘমেয়াদি Durability',['creep','thermal-cycling','durability'],['ceramics','mechanical-metallurgy']],
    ['cmc-interface','Fibre–matrix interface and crack deflection','Fibre–Matrix Interface ও Crack Deflection',['interface','crack-deflection','fracture'],['ceramics','composites']],
    ['cmc-manufacturing','Manufacturing defects and inspection','Manufacturing Defect ও Inspection',['manufacturing','defects','nde'],['ceramics','failure-nde']]
  ]);

  J.answerNicheMap = {
    'detail:aero-cfrp':'aircraft-cfrp-structures',
    'detail:aero-nano-cfrp':'cnt-graphene-cfrp',
    'detail:aero-thermoplastic':'thermoplastic-aerospace-cfrp',
    'detail:aero-hybrid':'hybrid-aerospace-composites',
    'detail:aero-natural-fibre':'natural-fibre-aviation',
    'detail:aero-al-li':'al-li-aerospace-alloys',
    'detail:aero-cmc':'sic-sic-aerospace-cmc'
  };

  // Family-specific guidance keeps even the compact catalogue pages useful.
  J.familyGuideTips = {
    'physical-metallurgy': {focus:pair('Choose one alloy, one processing or heat-treatment variable and one measurable microstructure/property response.','একটি Alloy, একটি Processing বা Heat-treatment Variable এবং একটি পরিমাপযোগ্য Microstructure/Property Response বেছে নাও।'),measure:pair('Hardness, phase fraction, grain size or a clearly defined mechanical response.','Hardness, Phase Fraction, Grain Size বা স্পষ্টভাবে নির্ধারিত Mechanical Response।'),caution:pair('Do not infer phase identity from appearance alone; use suitable characterization and report the heat-treatment history.','শুধু চেহারা দেখে Phase-এর পরিচয় নির্ধারণ কোরো না; উপযুক্ত Characterization ব্যবহার করো এবং Heat-treatment History জানাও।'),starter:pair('Compare two documented heat-treatment conditions using microscopy and hardness data, where equipment and supervision are available.','Equipment ও তত্ত্বাবধান থাকলে দুটি নথিবদ্ধ Heat-treatment Condition-এর Microstructure ও Hardness তুলনা দিয়ে শুরু করা যায়।')},
    'corrosion': {focus:pair('Define the alloy, corrosive medium, exposure condition and one protection or environment variable.','Alloy, Corrosive Medium, Exposure Condition এবং একটি Protection বা Environment Variable নির্দিষ্ট করো।'),measure:pair('Mass loss, corrosion current, polarization response, coating damage or pit statistics.','Mass Loss, Corrosion Current, Polarization Response, Coating Damage বা Pit Statistics।'),caution:pair('Temperature, aeration, surface preparation and solution chemistry can change results; never compare unmatched tests.','Temperature, Aeration, Surface Preparation ও Solution Chemistry Result বদলে দিতে পারে; ভিন্ন Condition-এর Test সরাসরি তুলনা কোরো না।'),starter:pair('Start with a controlled literature comparison or a small, supervised coupon study using a clearly defined exposure protocol.','স্পষ্ট Exposure Protocol-সহ Controlled Literature Comparison বা তত্ত্বাবধানে ছোট Coupon Study দিয়ে শুরু করো।')},
    'mechanical-metallurgy': {focus:pair('Select one loading mode, material condition and failure or deformation response.','একটি Loading Mode, Material Condition এবং Failure বা Deformation Response নির্বাচন করো।'),measure:pair('Stress–strain response, hardness, fatigue life, crack growth or fracture features.','Stress–strain Response, Hardness, Fatigue Life, Crack Growth বা Fracture Feature।'),caution:pair('Specimen geometry, loading rate, orientation and test standard matter; report them with the result.','Specimen Geometry, Loading Rate, Orientation ও Test Standard গুরুত্বপূর্ণ; Result-এর সঙ্গে এগুলো উল্লেখ করো।'),starter:pair('Compare published stress–strain or fatigue data for two well-defined material conditions before proposing new tests.','নতুন Test প্রস্তাবের আগে দুটি নির্দিষ্ট Material Condition-এর Published Stress–strain বা Fatigue Data তুলনা করো।')},
    'extractive': {focus:pair('Identify the feedstock, target metal, leaching/separation route and waste stream.','Feedstock, Target Metal, Leaching/Separation Route এবং Waste Stream নির্দিষ্ট করো।'),measure:pair('Recovery, selectivity, reagent consumption, mass balance and waste generation.','Recovery, Selectivity, Reagent Consumption, Mass Balance ও Waste Generation।'),caution:pair('A high extraction percentage alone is not enough; consider selectivity, reagent recovery, effluent and mass balance.','শুধু বেশি Extraction Percentage যথেষ্ট নয়; Selectivity, Reagent Recovery, Effluent ও Mass Balance বিবেচনা করো।'),starter:pair('Begin with a literature-based mass balance for one secondary resource and one target metal.','একটি Secondary Resource ও একটি Target Metal নিয়ে Literature-based Mass Balance দিয়ে শুরু করো।')},
    'casting': {focus:pair('Choose one casting alloy, one process variable and one defect or solidification feature.','একটি Casting Alloy, একটি Process Variable এবং একটি Defect বা Solidification Feature বেছে নাও।'),measure:pair('Porosity, shrinkage, grain structure, hardness or dimensional variation.','Porosity, Shrinkage, Grain Structure, Hardness বা Dimensional Variation।'),caution:pair('Pouring temperature, mould condition, feeding and sampling location must be controlled or recorded.','Pouring Temperature, Mould Condition, Feeding ও Sampling Location নিয়ন্ত্রণ বা নথিভুক্ত করতে হবে।'),starter:pair('Map defect types from existing foundry data, then select one defect for a focused cause-and-control study.','বিদ্যমান Foundry Data থেকে Defect Type চিহ্নিত করে একটি Defect নিয়ে কারণ ও নিয়ন্ত্রণের ছোট Study করো।')},
    'joining-forming': {focus:pair('Specify the joining/forming process, base material and one process or joint-quality variable.','Joining/Forming Process, Base Material এবং একটি Process বা Joint-quality Variable নির্দিষ্ট করো।'),measure:pair('Hardness profile, weld geometry, defect fraction, forming limit or springback.','Hardness Profile, Weld Geometry, Defect Fraction, Forming Limit বা Springback।'),caution:pair('Joint configuration, heat input, tool condition and material thickness strongly affect the outcome.','Joint Configuration, Heat Input, Tool Condition ও Material Thickness Result-কে প্রভাবিত করে।'),starter:pair('Use a published process–structure dataset or a supervised comparison of two documented process conditions.','Published Process–structure Dataset বা তত্ত্বাবধানে দুটি নথিবদ্ধ Process Condition তুলনা করে শুরু করো।')},
    'ceramics': {focus:pair('Define the ceramic composition, forming/sintering route and one property or service condition.','Ceramic Composition, Forming/Sintering Route এবং একটি Property বা Service Condition নির্দিষ্ট করো।'),measure:pair('Density, porosity, phase content, strength, thermal shock or chemical durability.','Density, Porosity, Phase Content, Strength, Thermal Shock বা Chemical Durability।'),caution:pair('Porosity and processing history strongly influence measured strength; compare specimens prepared consistently.','Porosity ও Processing History Strength-কে ব্যাপকভাবে প্রভাবিত করে; একইভাবে প্রস্তুত Specimen তুলনা করো।'),starter:pair('Start by relating porosity or sintering conditions to a single measured property in published or supervised data.','Published বা তত্ত্বাবধানে সংগৃহীত Data-তে Porosity/Sintering Condition-এর সঙ্গে একটি Property-এর সম্পর্ক দিয়ে শুরু করো।')},
    'glass': {focus:pair('Choose a glass composition, thermal history and one optical, thermal or durability response.','Glass Composition, Thermal History এবং একটি Optical, Thermal বা Durability Response বেছে নাও।'),measure:pair('Optical transmission, refractive index, glass transition, hardness or chemical durability.','Optical Transmission, Refractive Index, Glass Transition, Hardness বা Chemical Durability।'),caution:pair('Composition, cooling rate and surface condition must be specified; glass families are not interchangeable.','Composition, Cooling Rate ও Surface Condition নির্দিষ্ট করো; সব Glass Family একরকম নয়।'),starter:pair('Compare composition–property trends from a small set of papers before selecting a feasible measurement.','সম্ভাব্য Measurement বেছে নেওয়ার আগে কয়েকটি Paper-এর Composition–property Trend তুলনা করো।')},
    'polymers': {focus:pair('Define the polymer, blend/filler or processing variable and one target property.','Polymer, Blend/Filler বা Processing Variable এবং একটি Target Property নির্দিষ্ট করো।'),measure:pair('Tensile response, thermal transition, degradation, permeability or water uptake.','Tensile Response, Thermal Transition, Degradation, Permeability বা Water Uptake।'),caution:pair('Molecular weight, additives, moisture and thermal history can change polymer behaviour.','Molecular Weight, Additive, Moisture ও Thermal History Polymer-এর আচরণ বদলে দিতে পারে।'),starter:pair('Compare two documented formulations or processing conditions using a clearly chosen property.','নির্দিষ্ট একটি Property দিয়ে দুটি নথিবদ্ধ Formulation বা Processing Condition তুলনা করো।')},
    'composites': {focus:pair('Name the reinforcement, matrix, architecture and intended component before choosing a test.','Test বাছার আগে Reinforcement, Matrix, Architecture এবং Intended Component নির্দিষ্ট করো।'),measure:pair('Fibre–matrix adhesion, tensile/flexural strength, impact response, delamination or moisture ageing.','Fibre–Matrix Adhesion, Tensile/Flexural Strength, Impact Response, Delamination বা Moisture Ageing।'),caution:pair('Composite performance depends on fibre type, direction, fraction, matrix, voids and manufacturing quality. A single strength number is not enough.','Composite Performance Fibre Type, Direction, Fraction, Matrix, Void ও Manufacturing Quality-এর উপর নির্ভর করে। শুধু একটি Strength Number যথেষ্ট নয়।'),starter:pair('Start with a small comparison of two reinforcement architectures or interface conditions; do not jump directly to a certified aircraft component.','দুটি Reinforcement Architecture বা Interface Condition-এর ছোট তুলনা দিয়ে শুরু করো; সরাসরি Certified Aircraft Component-এ কাজের দাবি কোরো না।')},
    'nanomaterials': {focus:pair('Choose one nanomaterial family, its intended function and the property to verify.','একটি Nanomaterial Family, তার Intended Function এবং যাচাইয়ের Property বেছে নাও।'),measure:pair('Particle/feature size, phase, surface chemistry, stability or functional response.','Particle/Feature Size, Phase, Surface Chemistry, Stability বা Functional Response।'),caution:pair('Agglomeration, contamination, exposure safety and scale-dependent behaviour must be considered.','Agglomeration, Contamination, Exposure Safety ও Scale-dependent Behaviour বিবেচনা করো।'),starter:pair('Begin with a literature map of synthesis route versus one functional property, including repeatability and safety.','Synthesis Route ও একটি Functional Property-এর Literature Map দিয়ে শুরু করো; Repeatability ও Safety-ও বিবেচনা করো।')},
    'surface-thin-films': {focus:pair('Define the substrate, coating/deposition route and the service environment.','Substrate, Coating/Deposition Route এবং Service Environment নির্দিষ্ট করো।'),measure:pair('Thickness, adhesion, porosity, wear, corrosion or optical/electrical response.','Thickness, Adhesion, Porosity, Wear, Corrosion বা Optical/Electrical Response।'),caution:pair('Surface preparation, coating thickness and test geometry can dominate measured performance.','Surface Preparation, Coating Thickness ও Test Geometry পরিমাপ করা Performance-এ বড় প্রভাব ফেলতে পারে।'),starter:pair('Compare one coating variable against one service-relevant response using matched substrates.','একই ধরনের Substrate ব্যবহার করে একটি Coating Variable-এর সঙ্গে Service-relevant একটি Response তুলনা করো।')},
    'energy-materials': {focus:pair('Choose a device/material chemistry, target function and one degradation or efficiency variable.','Device/Material Chemistry, Target Function এবং একটি Degradation বা Efficiency Variable নির্দিষ্ট করো।'),measure:pair('Capacity retention, impedance, voltage response, conversion efficiency or cycle stability.','Capacity Retention, Impedance, Voltage Response, Conversion Efficiency বা Cycle Stability।'),caution:pair('Device architecture and test protocol matter; simulated, half-cell and full-device results are not interchangeable.','Device Architecture ও Test Protocol গুরুত্বপূর্ণ; Simulated, Half-cell ও Full-device Result এক নয়।'),starter:pair('Start with a focused review of one chemistry and one performance metric before planning experiments.','Experiment পরিকল্পনার আগে একটি Chemistry ও একটি Performance Metric নিয়ে Focused Review করো।')},
    'semiconductors-functional': {focus:pair('Specify the material system, defect/interface or functional response and device context.','Material System, Defect/Interface বা Functional Response এবং Device Context নির্দিষ্ট করো।'),measure:pair('Band gap, carrier transport, conductivity, dielectric, optical or sensing response.','Band Gap, Carrier Transport, Conductivity, Dielectric, Optical বা Sensing Response।'),caution:pair('Measurement conditions, contacts, film thickness, defect states and model assumptions can affect interpretation.','Measurement Condition, Contact, Film Thickness, Defect State ও Model Assumption ব্যাখ্যাকে প্রভাবিত করে।'),starter:pair('Compare one composition or processing change against one electronic/optical measurement.','একটি Composition বা Processing Change-এর সঙ্গে একটি Electronic/Optical Measurement তুলনা করো।')},
    'biomaterials': {focus:pair('Define the material, intended tissue/device contact and the biological question.','Material, Intended Tissue/Device Contact এবং Biological Question নির্দিষ্ট করো।'),measure:pair('Surface chemistry, corrosion/ion release, wear, degradation or a properly approved biological response.','Surface Chemistry, Corrosion/Ion Release, Wear, Degradation বা যথাযথ অনুমোদিত Biological Response।'),caution:pair('Material screening is not proof of clinical safety; biological work requires suitable expertise and ethics approval.','Material Screening Clinical Safety-এর প্রমাণ নয়; Biological Work-এর জন্য উপযুক্ত Expertise ও Ethics Approval প্রয়োজন।'),starter:pair('Begin with a literature comparison of a defined material–tissue interaction and its accepted test methods.','নির্দিষ্ট Material–Tissue Interaction ও স্বীকৃত Test Method-এর Literature Comparison দিয়ে শুরু করো।')},
    'environment-water': {focus:pair('Identify the pollutant, water matrix, material and target treatment outcome.','Pollutant, Water Matrix, Material এবং Target Treatment Outcome নির্দিষ্ট করো।'),measure:pair('Removal capacity, selectivity, kinetics, regeneration or secondary waste.','Removal Capacity, Selectivity, Kinetics, Regeneration বা Secondary Waste।'),caution:pair('Real water contains competing ions and organics; synthetic single-solute tests may not predict field performance.','বাস্তব পানিতে Competing Ion ও Organic Matter থাকে; একক দূষকযুক্ত Synthetic Test মাঠপর্যায়ের Performance নিশ্চিত করে না।'),starter:pair('Start with one pollutant and compare adsorption or membrane performance across defined water conditions.','একটি Pollutant নিয়ে নির্দিষ্ট Water Condition-এ Adsorption বা Membrane Performance তুলনা করো।')},
    'sustainability-recycling': {focus:pair('Set a clear system boundary and identify what is being recovered, reused or compared.','System Boundary নির্দিষ্ট করো এবং কী Recover, Reuse বা Compare হবে তা ঠিক করো।'),measure:pair('Recovery yield, material quality, energy input, waste, cost or life-cycle indicators.','Recovery Yield, Material Quality, Energy Input, Waste, Cost বা Life-cycle Indicator।'),caution:pair('A sustainability claim requires a transparent boundary and data; recycled content alone does not prove lower impact.','Sustainability Claim-এর জন্য পরিষ্কার Boundary ও Data দরকার; শুধু Recycled Content কম Impact প্রমাণ করে না।'),starter:pair('Map material flows for one product or waste stream before performing a broader life-cycle comparison.','বড় Life-cycle Comparison-এর আগে একটি Product বা Waste Stream-এর Material Flow Map করো।')},
    'construction': {focus:pair('Choose one infrastructure material, exposure mechanism and service-life indicator.','একটি Infrastructure Material, Exposure Mechanism ও Service-life Indicator বেছে নাও।'),measure:pair('Strength retention, chloride ingress, corrosion indicators, cracking or NDE signals.','Strength Retention, Chloride Ingress, Corrosion Indicator, Cracking বা NDE Signal।'),caution:pair('Field exposure varies with location, construction history and maintenance; record context and controls.','Location, Construction History ও Maintenance অনুযায়ী Field Exposure বদলায়; Context ও Control নথিভুক্ত করো।'),starter:pair('Start with a case-study or local condition survey using published standards and clearly documented observations.','Published Standard ও নথিবদ্ধ Observation দিয়ে Case Study বা Local Condition Survey শুরু করো।')},
    'tribology': {focus:pair('Define the material pair, contact mode, lubrication condition and wear environment.','Material Pair, Contact Mode, Lubrication Condition ও Wear Environment নির্দিষ্ট করো।'),measure:pair('Coefficient of friction, wear rate, surface damage or lubricant condition.','Coefficient of Friction, Wear Rate, Surface Damage বা Lubricant Condition।'),caution:pair('Load, speed, roughness, temperature and counterface can change the result; state each clearly.','Load, Speed, Roughness, Temperature ও Counterface Result বদলায়; প্রতিটি স্পষ্টভাবে উল্লেখ করো।'),starter:pair('Compare literature data for one material pair under matched test conditions before proposing new tests.','নতুন Test প্রস্তাবের আগে একই Test Condition-এ একটি Material Pair-এর Literature Data তুলনা করো।')},
    'additive-manufacturing': {focus:pair('Choose the feedstock, AM process, one process variable and one defect/property response.','Feedstock, AM Process, একটি Process Variable এবং Defect/Property Response বেছে নাও।'),measure:pair('Porosity, build anisotropy, surface roughness, microstructure or mechanical performance.','Porosity, Build Anisotropy, Surface Roughness, Microstructure বা Mechanical Performance।'),caution:pair('Build orientation, energy input, powder/feedstock quality and post-processing matter.','Build Orientation, Energy Input, Powder/Feedstock Quality ও Post-processing গুরুত্বপূর্ণ।'),starter:pair('Use a published parameter–defect map or compare two well-documented build conditions.','Published Parameter–defect Map অথবা দুটি নথিবদ্ধ Build Condition তুলনা করে শুরু করো।')},
    'computational': {focus:pair('Match the model scale and physical question before choosing software.','Software বাছার আগে Model Scale ও Physical Question-এর মিল নির্ধারণ করো।'),measure:pair('A defined output such as energy, diffusion coefficient, stress field or phase stability.','নির্দিষ্ট Output-যেমন Energy, Diffusion Coefficient, Stress Field বা Phase Stability।'),caution:pair('A simulation is conditional on model, boundary conditions, parameters and validation; it is not a measurement by itself.','Simulation Model, Boundary Condition, Parameter ও Validation-এর উপর নির্ভরশীল; এটি নিজে কোনো Measurement নয়।'),starter:pair('Reproduce a simple published benchmark and document the input, assumptions and convergence checks.','একটি সহজ Published Benchmark পুনরুৎপাদন করে Input, Assumption ও Convergence Check নথিভুক্ত করো।')},
    'ai-informatics': {focus:pair('Choose the prediction target, dataset and baseline method before selecting an algorithm.','Algorithm বাছার আগে Prediction Target, Dataset ও Baseline Method নির্বাচন করো।'),measure:pair('Prediction error, uncertainty, data coverage, explainability and external validation.','Prediction Error, Uncertainty, Data Coverage, Explainability ও External Validation।'),caution:pair('Small, biased or duplicated datasets can create misleading accuracy; split data to avoid leakage.','ছোট, পক্ষপাতপূর্ণ বা Duplicate Dataset বিভ্রান্তিকর Accuracy দিতে পারে; Data Leakage এড়াতে Data Split করো।'),starter:pair('Build a transparent baseline model on a curated dataset and compare it with a simple physical or statistical reference.','Curated Dataset-এ Transparent Baseline Model তৈরি করে Simple Physical বা Statistical Reference-এর সঙ্গে তুলনা করো।')},
    'smart-materials': {focus:pair('Identify the stimulus, material response and number of repeat cycles.','Stimulus, Material Response ও Repeat Cycle-এর সংখ্যা নির্দিষ্ট করো।'),measure:pair('Actuation strain, response time, sensitivity, hysteresis or cycle stability.','Actuation Strain, Response Time, Sensitivity, Hysteresis বা Cycle Stability।'),caution:pair('Response may depend on temperature, load, geometry and prior cycles; define these conditions.','Response Temperature, Load, Geometry ও পূর্ববর্তী Cycle-এর উপর নির্ভর করতে পারে; Condition নির্দিষ্ট করো।'),starter:pair('Compare one stimulus–response curve across a small number of controlled conditions.','কয়েকটি Controlled Condition-এ একটি Stimulus–response Curve তুলনা করো।')},
    'failure-nde': {focus:pair('Define the component history, suspected failure mode and evidence available.','Component History, সম্ভাব্য Failure Mode এবং উপলভ্য Evidence নির্দিষ্ট করো।'),measure:pair('Crack location, fracture morphology, NDE indication or material property change.','Crack Location, Fracture Morphology, NDE Indication বা Material Property Change।'),caution:pair('Do not assign root cause from a single image or test; combine service history, material evidence and alternative explanations.','একটি Image বা Test দেখে Root Cause নির্ধারণ কোরো না; Service History, Material Evidence ও বিকল্প ব্যাখ্যা একত্র করো।'),starter:pair('Begin with a published case study and build an evidence map separating observation from interpretation.','Published Case Study দিয়ে শুরু করে Observation ও Interpretation আলাদা করে Evidence Map তৈরি করো।')},
    'advanced-interdisciplinary': {focus:pair('Keep the first project narrow: one material system, one function and one measurable question.','প্রথম Project ছোট রাখো: একটি Material System, একটি Function এবং একটি পরিমাপযোগ্য প্রশ্ন।'),measure:pair('Choose a measurable response and state how each discipline contributes.','পরিমাপযোগ্য Response নির্বাচন করো এবং প্রতিটি Discipline কী অবদান রাখে তা উল্লেখ করো।'),caution:pair('Interdisciplinary scope can grow quickly; define boundaries, collaborators and evidence standards early.','Interdisciplinary Scope দ্রুত বড় হতে পারে; শুরুতেই Boundary, Collaborator ও Evidence Standard নির্ধারণ করো।'),starter:pair('Start from a concrete problem, then add only the second discipline needed to answer it.','একটি নির্দিষ্ট সমস্যা দিয়ে শুরু করো; উত্তর দিতে যতটুকু দরকার শুধু ততটুকু দ্বিতীয় Discipline যুক্ত করো।')}
  };

  const featured = [
    {
      id:'aircraft-cfrp-structures', family:'composites',
      title:pair('Carbon-fibre reinforced polymer (CFRP) in aircraft structures','Aircraft Structure-এ Carbon-fibre Reinforced Polymer (CFRP)'),
      overview:pair('CFRP combines strong, stiff carbon fibres with a polymer matrix, commonly an epoxy system in established airframe applications. Fibre direction and laminate stacking are designed around the load path. CFRP is already used in major commercial aircraft structures; the Airbus A350 is a documented example.','CFRP-তে শক্ত ও stiff Carbon Fibre-কে Polymer Matrix-এর সঙ্গে যুক্ত করা হয়; প্রতিষ্ঠিত Airframe Application-এ Epoxy Matrix প্রচলিত। Load Path অনুযায়ী Fibre Direction ও Laminate Stacking Design করা হয়। বড় Commercial Aircraft Structure-এ CFRP বাস্তবে ব্যবহৃত হয়; Airbus A350 একটি নথিভুক্ত উদাহরণ।'),
      status:pair('Established aerospace structural material; component use depends on design, qualification and certification.','প্রতিষ্ঠিত Aerospace Structural Material; কোন Component-এ ব্যবহার হবে তা Design, Qualification ও Certification-এর উপর নির্ভর করে।'),
      currentResearch:pair('Current work includes automated fibre placement, process monitoring, improved damage tolerance, joining and repair, non-destructive inspection, recyclability and life-cycle assessment.','বর্তমান গবেষণায় Automated Fibre Placement, Process Monitoring, Damage Tolerance, Joining ও Repair, Non-destructive Inspection, Recyclability এবং Life-cycle Assessment অন্তর্ভুক্ত।'),
      materials:[
        {name:pair('Carbon fibre','Carbon Fibre'),role:pair('Primary load-bearing reinforcement; properties depend on fibre grade and direction.','প্রধান Load-bearing Reinforcement; Fibre Grade ও Direction অনুযায়ী Property বদলায়।'),maturity:pair('Established','প্রতিষ্ঠিত')},
        {name:pair('Epoxy or other aerospace polymer matrix','Epoxy বা অন্যান্য Aerospace Polymer Matrix'),role:pair('Transfers load between fibres, protects reinforcement and defines process/temperature limits.','Fibre-এর মধ্যে Load Transfer করে, Reinforcement রক্ষা করে এবং Processing/Temperature Limit নির্ধারণে ভূমিকা রাখে।'),maturity:pair('Established systems','প্রতিষ্ঠিত ব্যবস্থা')},
        {name:pair('Glass/aramid hybrid plies','Glass/Aramid Hybrid Ply'),role:pair('Used where electrical, impact, cost or other component-specific needs justify a hybrid design.','Electrical, Impact, Cost বা Component-specific প্রয়োজন থাকলে Hybrid Design-এ ব্যবহৃত হতে পারে।'),maturity:pair('Application-specific','Application অনুযায়ী')}
      ],
      questions:[
        pair('How does fibre orientation and stacking sequence affect stiffness and strength in a defined loading direction?','নির্দিষ্ট Loading Direction-এ Fibre Orientation ও Stacking Sequence Stiffness এবং Strength-কে কীভাবে প্রভাবিত করে?'),
        pair('How do impact damage and delamination affect residual strength and inspection needs?','Impact Damage ও Delamination Residual Strength এবং Inspection-এর প্রয়োজনকে কীভাবে প্রভাবিত করে?'),
        pair('How do manufacturing voids or cure conditions influence laminate quality and repeatability?','Manufacturing Void বা Cure Condition Laminate Quality ও Repeatability-কে কীভাবে প্রভাবিত করে?')
      ],
      foundations:['Composite constituents, fibre direction and laminate architecture','Polymer matrix behaviour, curing and glass-transition temperature','Anisotropic elasticity and basic laminate mechanics','Delamination, impact damage and damage-tolerance concepts'],
      keywords:['carbon fibre reinforced polymer aircraft structures review','CFRP laminate stacking sequence aerospace mechanical properties','aircraft composite impact damage delamination damage tolerance','automated fibre placement CFRP process monitoring aerospace','CFRP aircraft composite repair non destructive inspection review'],
      methods:['experimental','characterization','performance','computational','failure'],
      tools:['Universal testing machine with suitable composite fixtures and approved specimen standards','Ultrasonic NDT or other validated inspection for internal damage; access and training required','Optical microscopy/SEM for fracture surfaces where available','Finite-element modelling only with appropriate laminate properties, boundary conditions and validation'],
      variables:pair('Keep a first study to one laminate architecture, one loading/impact condition and one measurable response. Record fibre orientation, stacking sequence, thickness, void content and specimen preparation.','প্রথম Study-তে একটি Laminate Architecture, একটি Loading/Impact Condition এবং একটি পরিমাপযোগ্য Response রাখো। Fibre Orientation, Stacking Sequence, Thickness, Void Content ও Specimen Preparation নথিভুক্ত করো।'),
      limits:pair('Coupon-level results do not qualify an aircraft component. Aerospace structures require substantiated allowables, environmental conditioning, damage tolerance, process control, inspection and certification evidence.','Coupon-level Result দিয়ে Aircraft Component Qualified হয় না। Aerospace Structure-এর জন্য Allowable Data, Environmental Conditioning, Damage Tolerance, Process Control, Inspection ও Certification Evidence প্রয়োজন।'),
      starter:pair('A manageable beginner route is a literature comparison of two laminate architectures or a supervised coupon-data analysis. Do not design or claim a flight-critical component.','Beginner-এর জন্য দুটি Laminate Architecture-এর Literature Comparison অথবা তত্ত্বাবধানে Coupon Data Analysis উপযোগী সূচনা হতে পারে। Flight-critical Component Design বা Qualification-এর দাবি কোরো না।'),
      sources:[
        {title:pair('Airbus A350 - materials and technology','Airbus A350 - Material ও Technology'),url:'https://www.airbus.com/en/products-services/commercial-aircraft/passenger-aircraft/a350-family',note:pair('Manufacturer information on CFRP, titanium and aluminium–lithium used in the A350 airframe.','A350 Airframe-এ CFRP, Titanium ও Aluminium–Lithium ব্যবহারের Manufacturer Information।')},
        {title:pair('FAA - Advanced Composite Materials','FAA - Advanced Composite Materials'),url:'https://www.faa.gov/aircraft/air_cert/step/disciplines/advanced_composite_materials',note:pair('Certification, process control, structural substantiation, damage tolerance and maintenance context.','Certification, Process Control, Structural Substantiation, Damage Tolerance ও Maintenance-এর প্রেক্ষাপট।')},
        {title:pair('CFRP in aviation: comprehensive review (2025)','Aviation-এ CFRP: Comprehensive Review (2025)'),url:'https://www.sciencedirect.com/science/article/abs/pii/S0263823124013387',note:pair('Review of material performance, manufacturing methods and engineering applications.','Material Performance, Manufacturing Method ও Engineering Application নিয়ে Review।')}
      ]
    },
    {
      id:'cnt-graphene-cfrp', family:'composites',
      title:pair('Graphene- and CNT-enhanced CFRP composites','Graphene ও CNT দিয়ে উন্নত CFRP Composite'),
      overview:pair('This research direction studies graphene, graphene derivatives or carbon nanotubes as nanoscale fillers or interphase modifiers in polymer composites and CFRP. They may be investigated to improve interlaminar behaviour, electrical/thermal function or sensing. They are not the same as conventional structural carbon fibres, and widespread certified primary-airframe use should not be assumed.','এই Research Direction-এ Graphene, Graphene Derivative বা Carbon Nanotube-কে Polymer Composite ও CFRP-তে Nanoscale Filler বা Interphase Modifier হিসেবে অধ্যয়ন করা হয়। Interlaminar Behaviour, Electrical/Thermal Function বা Sensing উন্নয়নের সম্ভাবনা অনুসন্ধান করা হয়। এগুলো প্রচলিত Structural Carbon Fibre-এর বিকল্প একই জিনিস নয়; Certified Primary-airframe-এ ব্যাপক ব্যবহার আছে ধরে নেওয়া যাবে না।'),
      status:pair('Active research and technology maturation; much of the aircraft-structural evidence remains laboratory or pre-commercial. NASA also studies CNT-based aerospace structures.','সক্রিয় গবেষণা ও Technology Maturation-এর ক্ষেত্র; Aircraft Structural ব্যবহারসংক্রান্ত অনেক Evidence এখনো Laboratory বা Pre-commercial পর্যায়ে। NASA CNT-based Aerospace Structure নিয়েও কাজ করছে।'),
      currentResearch:pair('Recent work explores dispersion and functionalisation, fibre–matrix interphase engineering, interlaminar fracture, electrical networks, electromagnetic-interference shielding, lightning protection and structural-health monitoring. Results depend strongly on nanofiller form, dispersion and processing.','সাম্প্রতিক গবেষণায় Dispersion ও Functionalisation, Fibre–Matrix Interphase Engineering, Interlaminar Fracture, Electrical Network, EMI Shielding, Lightning Protection এবং Structural-health Monitoring অনুসন্ধান করা হচ্ছে। Result Nanofiller-এর ধরন, Dispersion ও Processing-এর উপর ব্যাপকভাবে নির্ভর করে।'),
      materials:[
        {name:pair('Graphene / graphene oxide / reduced graphene oxide','Graphene / Graphene Oxide / Reduced Graphene Oxide'),role:pair('Platelet-like nano-additives; surface chemistry and dispersion determine the composite response.','Platelet-জাতীয় Nano-additive; Surface Chemistry ও Dispersion Composite Response নির্ধারণে গুরুত্বপূর্ণ।'),maturity:pair('Research-stage enhancement routes','গবেষণাধীন উন্নয়ন-পথ')},
        {name:pair('Carbon nanotubes (CNTs)','Carbon Nanotube (CNT)'),role:pair('High-aspect-ratio nano-reinforcement or conductive network; often explored at low loading or at interfaces.','High-aspect-ratio Nano-reinforcement বা Conductive Network; সাধারণত কম Loading বা Interface-এ অনুসন্ধান করা হয়।'),maturity:pair('Research and technology maturation','গবেষণা ও Technology Maturation')},
        {name:pair('Conventional carbon fibre / polymer laminate','প্রচলিত Carbon Fibre / Polymer Laminate'),role:pair('The main structural composite system being modified or benchmarked.','যে Structural Composite System-কে পরিবর্তন বা Benchmark করা হয়।'),maturity:pair('Established aerospace material system','প্রতিষ্ঠিত Aerospace Material System')}
      ],
      questions:[
        pair('How does graphene/CNT dispersion affect interlaminar strength or fracture behaviour?','Graphene/CNT Dispersion Interlaminar Strength বা Fracture Behaviour-কে কীভাবে প্রভাবিত করে?'),
        pair('Can a conductive nano-network enable damage sensing without unacceptable mechanical penalties?','Mechanical Performance-এ অগ্রহণযোগ্য ক্ষতি না করে Conductive Nano-network দিয়ে Damage Sensing সম্ভব কি?'),
        pair('How do filler loading and functionalisation affect viscosity, processing and repeatability?','Filler Loading ও Functionalisation Viscosity, Processing ও Repeatability-কে কীভাবে প্রভাবিত করে?')
      ],
      foundations:['CFRP architecture and fibre–matrix interfaces','Nanomaterial structure, surface chemistry and dispersion','Polymer rheology and composite processing','Interlaminar fracture, electrical percolation and measurement concepts'],
      keywords:['graphene carbon nanotube reinforced CFRP aerospace review 2026','graphene modified carbon fiber epoxy interlaminar fracture toughness','CNT modified CFRP electrical conductivity structural health monitoring','nanofiller dispersion fibre matrix interphase carbon fibre composite','aerospace composites graphene lightning strike EMI shielding'],
      methods:['experimental','characterization','computational','performance','data'],
      tools:['SEM/TEM and Raman spectroscopy where appropriate for dispersion and carbon-material analysis','Mechanical testing such as interlaminar shear or fracture tests selected to match the question','Electrical resistance/impedance measurements for conductive-network or sensing studies','DSC/DMA or rheology when matrix processing and cure behaviour are part of the question'],
      variables:pair('Define one nano-additive (graphene family or CNT), one concentration range, one dispersion/functionalisation route and one composite-level response. Include a conventional CFRP control.','একটি Nano-additive (Graphene Family বা CNT), একটি Concentration Range, একটি Dispersion/Functionalisation Route এবং একটি Composite-level Response নির্দিষ্ট করো। পাশাপাশি Conventional CFRP Control রাখো।'),
      limits:pair('Nanofiller agglomeration, viscosity changes, weak or altered interfaces, batch variation, cost, health/safety controls and manufacturing scale-up can offset expected benefits. Coupon improvements do not demonstrate aircraft certification.','Nanofiller Agglomeration, Viscosity Change, দুর্বল বা পরিবর্তিত Interface, Batch Variation, Cost, Health/Safety Control এবং Manufacturing Scale-up প্রত্যাশিত সুবিধা কমিয়ে দিতে পারে। Coupon-level উন্নতি Aircraft Certification প্রমাণ করে না।'),
      starter:pair('A good first project is a critical literature map comparing graphene and CNT modification routes and the tests used to verify dispersion and interlaminar performance.','প্রথম Project হিসেবে Graphene ও CNT Modification Route এবং Dispersion/Interlaminar Performance যাচাইয়ের Test নিয়ে একটি Critical Literature Map তৈরি করা যেতে পারে।'),
      sources:[
        {title:pair('Research progress on carbon-based materials for aerospace applications (2026)','Aerospace Application-এ Carbon-based Material-এর Research Progress (2026)'),url:'https://doi.org/10.1016/j.compositesb.2025.113105',note:pair('Review covering carbon fibres, CNTs, graphene and other carbon materials in aerospace contexts.','Aerospace প্রেক্ষাপটে Carbon Fibre, CNT, Graphene ও অন্যান্য Carbon Material নিয়ে Review।')},
        {title:pair('NASA - Superlightweight Aerospace Composites','NASA - Superlightweight Aerospace Composites'),url:'https://www.nasa.gov/superlightweight-aerospace-composites/',note:pair('NASA describes CNT-reinforced composites and yarn development for future aerospace/space structures; this is technology maturation, not proof of routine airline airframe use.','NASA ভবিষ্যৎ Aerospace/Space Structure-এর জন্য CNT-reinforced Composite ও Yarn উন্নয়নের কথা জানায়; এটি Technology Maturation, নিয়মিত Airline Airframe-এ ব্যবহারের প্রমাণ নয়।')},
        {title:pair('Graphene and its derivatives in aerospace composites (2026)','Aerospace Composite-এ Graphene ও এর Derivative (2026)'),url:'https://doi.org/10.1155/ijel/1137866',note:pair('A review of multifunctional graphene-enabled composite architectures and their evidence at composite level.','Multifunctional Graphene-enabled Composite Architecture ও Composite-level Evidence নিয়ে Review।')}
      ]
    },
    {
      id:'thermoplastic-aerospace-cfrp', family:'composites',
      title:pair('Thermoplastic CFRP for aerospace structures','Aerospace Structure-এর জন্য Thermoplastic CFRP'),
      overview:pair('Thermoplastic CFRP uses a thermoplastic polymer matrix with carbon-fibre reinforcement. Research and engineering interest includes rapid processing, fusion welding, repairability and potential reprocessing, while high processing temperatures, material cost, consolidation and quality control remain important considerations.','Thermoplastic CFRP-তে Carbon-fibre Reinforcement-এর সঙ্গে Thermoplastic Polymer Matrix ব্যবহৃত হয়। দ্রুত Processing, Fusion Welding, Repairability এবং সম্ভাব্য Reprocessing নিয়ে গবেষণা ও Engineering Interest রয়েছে। তবে উচ্চ Processing Temperature, Material Cost, Consolidation ও Quality Control গুরুত্বপূর্ণ চ্যালেঞ্জ।'),
      status:pair('Active aerospace materials and manufacturing development; use is application- and platform-dependent.','Aerospace Material ও Manufacturing-এর সক্রিয় উন্নয়নক্ষেত্র; ব্যবহার Application ও Platform অনুযায়ী ভিন্ন।'),
      currentResearch:pair('Research themes include automated placement, in-situ consolidation, resistance/induction welding, joining dissimilar materials, repair, recycling and process monitoring.','গবেষণার বিষয়গুলোর মধ্যে Automated Placement, In-situ Consolidation, Resistance/Induction Welding, Dissimilar Material Joining, Repair, Recycling ও Process Monitoring রয়েছে।'),
      materials:[
        {name:pair('Carbon fibre','Carbon Fibre'),role:pair('Provides directional reinforcement and load carrying.','দিকনির্ভর Reinforcement ও Load Carrying প্রদান করে।'),maturity:pair('Established reinforcement','প্রতিষ্ঠিত Reinforcement')},
        {name:pair('PEEK / PEKK / PAEK-family matrices','PEEK / PEKK / PAEK-family Matrix'),role:pair('High-performance thermoplastic matrices studied for aerospace composite processing and service.','Aerospace Composite Processing ও Service-এর জন্য অধ্যয়নকৃত High-performance Thermoplastic Matrix।'),maturity:pair('Application-specific development and use','Application অনুযায়ী উন্নয়ন ও ব্যবহার')}
      ],
      questions:[pair('How do consolidation temperature and pressure affect voids and laminate quality?','Consolidation Temperature ও Pressure Void এবং Laminate Quality-কে কীভাবে প্রভাবিত করে?'),pair('How do welding parameters affect joint strength and failure mode?','Welding Parameter Joint Strength ও Failure Mode-কে কীভাবে প্রভাবিত করে?'),pair('Can repair or recycling routes preserve useful mechanical performance?','Repair বা Recycling Route কি ব্যবহারযোগ্য Mechanical Performance ধরে রাখতে পারে?')],
      foundations:['Thermoplastic polymer behaviour and melting/softening transitions','Carbon-fibre composite architecture and laminate mechanics','Consolidation, void formation and process monitoring','Fusion welding, joint design and mechanical testing'],
      keywords:['thermoplastic CFRP aerospace PEEK PEKK review','carbon fibre PAEK composite automated fibre placement consolidation','thermoplastic composite welding aerospace joint strength','thermoplastic CFRP repair recycling aerospace'],
      methods:['experimental','process','characterization','performance','computational'],
      tools:['Thermal analysis (DSC/DMA) for matrix transitions and viscoelastic response','Microscopy or ultrasonic inspection for voids and bond quality','Mechanical testing for laminate and joint performance','Process monitoring and validated thermal/process models where available'],
      variables:pair('Choose one matrix family, one processing/joining variable and one quality or mechanical response. Do not combine processing, welding and recycling into a single first project.','একটি Matrix Family, একটি Processing/Joining Variable এবং একটি Quality বা Mechanical Response বেছে নাও। প্রথম Project-এ Processing, Welding ও Recycling একসঙ্গে নিয়ো না।'),
      limits:pair('High processing temperatures, moisture sensitivity of some grades, expensive feedstock, joining design and manufacturing repeatability must be addressed.','উচ্চ Processing Temperature, কিছু Grade-এর Moisture Sensitivity, ব্যয়বহুল Feedstock, Joining Design ও Manufacturing Repeatability বিবেচনা করতে হবে।'),
      starter:pair('Start with a comparison of two welding or consolidation studies and identify which measurements demonstrate joint/laminate quality.','দুটি Welding বা Consolidation Study তুলনা করে Joint/Laminate Quality প্রমাণে কোন Measurement ব্যবহার হয়েছে তা চিহ্নিত করো।'),
      sources:[
        {title:pair('FAA - Advanced Composite Materials','FAA - Advanced Composite Materials'),url:'https://www.faa.gov/aircraft/air_cert/step/disciplines/advanced_composite_materials',note:pair('Aviation composite manufacturing, bonded joints, maintenance and certification considerations.','Aviation Composite Manufacturing, Bonded Joint, Maintenance ও Certification বিবেচনা।')},
        {title:pair('CFRP in aviation: comprehensive review (2025)','Aviation-এ CFRP: Comprehensive Review (2025)'),url:'https://doi.org/10.1016/j.tws.2024.112899',note:pair('Broader aviation CFRP manufacturing and engineering review; use the paper bibliography to follow thermoplastic-specific studies.','Aviation CFRP Manufacturing ও Engineering Review; Thermoplastic-specific Study খুঁজতে Paper-এর Reference অনুসরণ করো।')},
        {title:pair('Advances and evolution of thermoplastic composites for aerospace structures (2026)','Aerospace Structure-এর Thermoplastic Composite-এর অগ্রগতি (২০২৬)'),url:'https://doi.org/10.1177/08927057261447758',note:pair('Recent review of aerospace-grade PPS/PAEK systems, automated forming, fusion welding, structural integration and qualification challenges.','Aerospace-grade PPS/PAEK System, Automated Forming, Fusion Welding, Structural Integration ও Qualification Challenge নিয়ে সাম্প্রতিক Review।')}
      ]
    },
    {
      id:'hybrid-aerospace-composites', family:'composites',
      title:pair('Hybrid fibre and sandwich composites for aircraft components','Aircraft Component-এর জন্য Hybrid Fibre ও Sandwich Composite'),
      overview:pair('Hybrid composites combine reinforcement types such as carbon, glass or aramid fibres, or combine face sheets with lightweight honeycomb/foam cores. Selection is component-specific: different systems balance stiffness, impact tolerance, electrical behaviour, cost and weight. Do not assume every hybrid is suited to primary airframe structures.','Hybrid Composite-এ Carbon, Glass বা Aramid Fibre-এর মতো Reinforcement একত্র করা হয়; আবার Lightweight Honeycomb/Foam Core-এর সঙ্গে Face Sheet যুক্ত করেও Sandwich Structure তৈরি হয়। নির্বাচন Component-specific: ভিন্ন System Stiffness, Impact Tolerance, Electrical Behaviour, Cost ও Weight-এর ভারসাম্য দেয়। সব Hybrid যে Primary Airframe Structure-এর জন্য উপযোগী, তা ধরে নেওয়া যাবে না।'),
      status:pair('Established application-specific families, with many design variants and continuing research into impact, damage tolerance and manufacturing.','Application-specific প্রতিষ্ঠিত Composite Family; বিভিন্ন Design Variant রয়েছে এবং Impact, Damage Tolerance ও Manufacturing নিয়ে গবেষণা চলছে।'),
      currentResearch:pair('Current questions include stacking-sequence design, hybridisation order, core/skin bonding, impact and compression-after-impact, repair, recyclability and multi-functional structures.','বর্তমান প্রশ্নের মধ্যে Stacking-sequence Design, Hybridisation Order, Core/Skin Bonding, Impact ও Compression-after-impact, Repair, Recyclability এবং Multi-functional Structure রয়েছে।'),
      materials:[
        {name:pair('CFRP','CFRP'),role:pair('High specific stiffness/strength reinforcement for selected structural applications.','নির্বাচিত Structural Application-এ High Specific Stiffness/Strength Reinforcement।'),maturity:pair('Established aerospace use','প্রতিষ্ঠিত Aerospace ব্যবহার')},
        {name:pair('GFRP','GFRP'),role:pair('Used in component-specific systems where dielectric, cost or other functional needs matter.','Dielectric, Cost বা অন্যান্য Functional Need গুরুত্বপূর্ণ হলে Component-specific System-এ ব্যবহৃত হয়।'),maturity:pair('Established application-specific use','Application-specific প্রতিষ্ঠিত ব্যবহার')},
        {name:pair('AFRP / aramid','AFRP / Aramid'),role:pair('Used in selected impact, energy-absorption or protective applications.','নির্বাচিত Impact, Energy-absorption বা Protective Application-এ ব্যবহৃত হয়।'),maturity:pair('Established application-specific use','Application-specific প্রতিষ্ঠিত ব্যবহার')},
        {name:pair('Honeycomb or foam core','Honeycomb বা Foam Core'),role:pair('Provides sandwich-panel thickness and bending stiffness at relatively low mass.','তুলনামূলক কম ভরে Sandwich Panel-এর Thickness ও Bending Stiffness দেয়।'),maturity:pair('Established structural concept','প্রতিষ্ঠিত Structural Concept')}
      ],
      questions:[pair('How does the order of carbon, glass or aramid layers change impact damage?','Carbon, Glass বা Aramid Layer-এর ক্রম Impact Damage-কে কীভাবে বদলায়?'),pair('How does core material and skin–core bonding affect bending and local failure?','Core Material ও Skin–Core Bonding Bending এবং Local Failure-কে কীভাবে প্রভাবিত করে?'),pair('Which hybrid architecture offers a useful balance for a defined non-critical component?','নির্দিষ্ট Non-critical Component-এর জন্য কোন Hybrid Architecture কার্যকর ভারসাম্য দিতে পারে?')],
      foundations:['Fibre-reinforced composite families and laminate stacking','Sandwich-panel mechanics and core/shear behaviour','Impact, delamination and bonded-joint fundamentals','Material selection and component-specific requirements'],
      keywords:['hybrid carbon glass aramid fibre aerospace composite review','aircraft sandwich composite honeycomb core impact damage','CFRP GFRP AFRP hybrid laminate impact damage tolerance','aircraft composite sandwich panel repair bonding'],
      methods:['experimental','characterization','performance','computational','failure'],
      tools:['Mechanical testing for flexure, impact or compression-after-impact, as appropriate','Ultrasonic inspection or other validated NDT for internal damage','Microscopy for failure surfaces and interface assessment','Finite-element analysis only with suitable material and interface data'],
      variables:pair('Choose a single component class, a defined hybrid stacking sequence or core type, and one load/impact condition.','একটি Component Class, নির্দিষ্ট Hybrid Stacking Sequence বা Core Type এবং একটি Load/Impact Condition বেছে নাও।'),
      limits:pair('Bond quality, galvanic compatibility where carbon contacts metals, fire behaviour, moisture, repairability and inspection access can govern the design.','Bond Quality, Carbon-এর সঙ্গে Metal Contact হলে Galvanic Compatibility, Fire Behaviour, Moisture, Repairability ও Inspection Access Design নির্ধারণ করতে পারে।'),
      starter:pair('A focused literature review comparing CFRP, GFRP or aramid options for one specific component is a useful beginner project.','একটি নির্দিষ্ট Component-এর জন্য CFRP, GFRP বা Aramid Option-এর Focused Literature Review Beginner Project হিসেবে উপযোগী।'),
      sources:[
        {title:pair('FAA - Advanced Composite Materials','FAA - Advanced Composite Materials'),url:'https://www.faa.gov/aircraft/air_cert/step/disciplines/advanced_composite_materials',note:pair('Official aviation context for composite design, process control and certification.','Composite Design, Process Control ও Certification-এর Official Aviation Context।')},
        {title:pair('Multifunctional hybrid fibre-reinforced polymer composites for aerospace (2026)','Aerospace-এর Multifunctional Hybrid Fibre-reinforced Polymer Composite (২০২৬)'),url:'https://doi.org/10.1007/s42114-026-01626-9',note:pair('Open-access review of hybrid fibre architectures and multifunctional aerospace research directions.','Hybrid Fibre Architecture ও Multifunctional Aerospace Research Direction নিয়ে Open-access Review।')}
      ]
    },
    {
      id:'natural-fibre-aviation', family:'composites',
      title:pair('Natural-fibre composites for selected aviation applications','নির্বাচিত Aviation Application-এর জন্য Natural-fibre Composite'),
      overview:pair('Jute, flax, hemp, kenaf and other plant fibres are being investigated in polymer composites for sustainability, damping and lightweight design. The strongest near-term research case is component-specific and often involves hybridisation or non-primary uses. A 2026 systematic review reports growing aviation/UAV research, while identifying major evidence gaps in certification-relevant fire/smoke/toxicity, structural-scale validation and manufacturing repeatability.','Jute, Flax, Hemp, Kenaf ও অন্যান্য Plant Fibre Sustainability, Damping এবং Lightweight Design-এর জন্য Polymer Composite-এ অনুসন্ধান করা হচ্ছে। নিকটমেয়াদি Research-এর শক্তিশালী ক্ষেত্র Component-specific এবং অনেক সময় Hybridisation বা Non-primary Use-কেন্দ্রিক। ২০২৬ সালের একটি Systematic Review-এ Aviation/UAV Research বৃদ্ধির কথা বলা হয়েছে; পাশাপাশি Certification-relevant Fire/Smoke/Toxicity, Structural-scale Validation ও Manufacturing Repeatability-তে বড় Evidence Gap চিহ্নিত করা হয়েছে।'),
      status:pair('Emerging and application-specific research; do not present jute composites as standard primary-airframe material.','উদীয়মান ও Application-specific Research; Jute Composite-কে Standard Primary-airframe Material হিসেবে উপস্থাপন কোরো না।'),
      currentResearch:pair('Studies examine fibre treatment, natural/synthetic hybrid laminates, moisture and fluid ageing, impact/damping, UAV structures, life-cycle impact and aviation-relevant fire performance.','গবেষণায় Fibre Treatment, Natural/Synthetic Hybrid Laminate, Moisture ও Fluid Ageing, Impact/Damping, UAV Structure, Life-cycle Impact এবং Aviation-relevant Fire Performance দেখা হয়।'),
      materials:[
        {name:pair('Jute, flax, hemp, kenaf and other bast fibres','Jute, Flax, Hemp, Kenaf ও অন্যান্য Bast Fibre'),role:pair('Renewable reinforcement candidates; fibre variability and moisture uptake need attention.','Renewable Reinforcement Candidate; Fibre Variability ও Moisture Uptake বিবেচনা করতে হয়।'),maturity:pair('Emerging research','উদীয়মান গবেষণা')},
        {name:pair('Bio-based or conventional polymer matrices','Bio-based বা প্রচলিত Polymer Matrix'),role:pair('Matrix selection controls bonding, processing, service temperature and durability.','Matrix Selection Bonding, Processing, Service Temperature ও Durability নিয়ন্ত্রণ করে।'),maturity:pair('Application-dependent','Application অনুযায়ী')},
        {name:pair('Natural/synthetic hybrid reinforcement','Natural/Synthetic Hybrid Reinforcement'),role:pair('Can combine natural-fibre damping/sustainability goals with carbon or glass fibre performance.','Natural Fibre-এর Damping/Sustainability লক্ষ্যকে Carbon বা Glass Fibre-এর Performance-এর সঙ্গে যুক্ত করতে পারে।'),maturity:pair('Active research','সক্রিয় গবেষণা')}
      ],
      questions:[pair('How do fibre treatment and moisture uptake affect fibre–matrix adhesion?','Fibre Treatment ও Moisture Uptake Fibre–Matrix Adhesion-কে কীভাবে প্রভাবিত করে?'),pair('Can a natural/synthetic hybrid meet a defined stiffness or impact target at lower environmental impact?','কম Environmental Impact-এ Natural/Synthetic Hybrid কি নির্দিষ্ট Stiffness বা Impact Target পূরণ করতে পারে?'),pair('What aviation-relevant fire, smoke, toxicity and ageing evidence is still needed?','Aviation-relevant Fire, Smoke, Toxicity ও Ageing-এর কোন Evidence এখনো প্রয়োজন?')],
      foundations:['Natural-fibre structure, variability and surface chemistry','Polymer matrix, fibre treatment and interface adhesion','Tensile/flexural/impact behaviour and moisture ageing','Life-cycle assessment and aviation material qualification basics'],
      keywords:['natural fibre composites sustainable aviation lightweight structures systematic review 2026','jute fibre epoxy composite aircraft UAV structure','natural fibre carbon fibre hybrid composite aerospace impact','natural fibre composite aviation fire smoke toxicity durability','natural fibre polymer composite moisture ageing repeatability'],
      methods:['experimental','characterization','performance','environmental','data'],
      tools:['Microscopy for fibre condition and fibre–matrix interface','Mechanical tests selected for the intended component/load case','Moisture and environmental conditioning with documented protocols','Fire/smoke/toxicity work only in suitably equipped facilities under relevant standards and expert supervision','Life-cycle assessment with transparent system boundaries and data'],
      variables:pair('Pick one fibre (for example, jute), one matrix, one treatment or hybrid design and one performance measure. Keep the first study at coupon or literature level.','একটি Fibre (যেমন Jute), একটি Matrix, একটি Treatment বা Hybrid Design এবং একটি Performance Measure বেছে নাও। প্রথম Study Coupon বা Literature-level-এ সীমিত রাখো।'),
      limits:pair('Natural-fibre variability, moisture, thermal limits, flammability, smoke/toxicity, durability and batch repeatability are important. Current evidence does not justify treating jute composites as routine primary-airframe structures.','Natural-fibre Variability, Moisture, Thermal Limit, Flammability, Smoke/Toxicity, Durability ও Batch Repeatability গুরুত্বপূর্ণ। বর্তমান Evidence Jute Composite-কে নিয়মিত Primary-airframe Structure হিসেবে ধরার ভিত্তি দেয় না।'),
      starter:pair('Start with a structured comparison of jute, flax and hemp composite studies for one selected component type, tracking mechanical data and aviation-specific evidence separately.','একটি নির্বাচিত Component Type-এর জন্য Jute, Flax ও Hemp Composite Study-র Structured Comparison দিয়ে শুরু করো; Mechanical Data ও Aviation-specific Evidence আলাদাভাবে নথিভুক্ত করো।'),
      sources:[
        {title:pair('Natural-fibre composites for sustainable aviation lightweight structures (2026 systematic review)','Sustainable Aviation Lightweight Structure-এ Natural-fibre Composite (২০২৬ Systematic Review)'),url:'https://www.mdpi.com/2504-477X/10/10/553',note:pair('Systematic review of aviation/UAV-related evidence, including the remaining qualification and repeatability gaps.','Aviation/UAV-সংশ্লিষ্ট Evidence এবং Qualification/Repeatability-এর ঘাটতি নিয়ে Systematic Review।')},
        {title:pair('Recent developments in jute-fibre reinforced composites (2025)','Jute-fibre Reinforced Composite-এর সাম্প্রতিক উন্নয়ন (২০২৫)'),url:'https://link.springer.com/article/10.1007/s43621-025-01785-7',note:pair('Review covering jute composite modification and structural-performance challenges.','Jute Composite Modification ও Structural-performance Challenge নিয়ে Review।')},
        {title:pair('Composite fibre reinforcements in aerospace structural engineering: systematic review (2026)','Aerospace Structural Engineering-এ Composite Fibre Reinforcement: Systematic Review (২০২৬)'),url:'https://doi.org/10.1186/s44147-026-01276-0',note:pair('Compares natural and synthetic reinforcement families, mechanical performance, manufacturing limits and fire-safety/qualification issues.','Natural ও Synthetic Reinforcement Family, Mechanical Performance, Manufacturing Limit এবং Fire-safety/Qualification Issue তুলনা করে।')}
      ]
    },
    {
      id:'al-li-aerospace-alloys', family:'physical-metallurgy',
      title:pair('Aluminium–lithium alloys for lightweight aircraft structures','Lightweight Aircraft Structure-এর জন্য Aluminium–Lithium Alloy'),
      overview:pair('Aluminium–lithium (Al–Li) alloys are lightweight metallic materials used in selected aerospace structures. They are not composites. Their research connects alloy design, precipitation/heat treatment, stiffness and density, fatigue, fracture, corrosion, joining and compatibility with composite structures. Airbus identifies Al–Li alloys in selected A350 structures.','Aluminium–Lithium (Al–Li) Alloy হলো Lightweight Metallic Material, যা নির্বাচিত Aerospace Structure-এ ব্যবহৃত হয়। এগুলো Composite নয়। এদের Research-এর সঙ্গে Alloy Design, Precipitation/Heat Treatment, Stiffness ও Density, Fatigue, Fracture, Corrosion, Joining এবং Composite Structure-এর Compatibility যুক্ত। Airbus A350-এর নির্বাচিত Structure-এ Al–Li Alloy ব্যবহারের কথা জানিয়েছে।'),
      status:pair('Established aerospace alloy family with application-specific use.','Application-specific ব্যবহারসহ প্রতিষ্ঠিত Aerospace Alloy Family।'),
      currentResearch:pair('Research continues on alloy chemistry, precipitation control, damage tolerance, corrosion protection, joining, additive processing and hybrid metal–composite design.','Alloy Chemistry, Precipitation Control, Damage Tolerance, Corrosion Protection, Joining, Additive Processing এবং Hybrid Metal–Composite Design নিয়ে গবেষণা চলছে।'),
      materials:[
        {name:pair('Al–Li aerospace alloys','Al–Li Aerospace Alloy'),role:pair('Low-density metallic structural material in selected airframe locations.','নির্বাচিত Airframe Location-এ ব্যবহৃত Low-density Metallic Structural Material।'),maturity:pair('Established selected use','নির্বাচিত প্রতিষ্ঠিত ব্যবহার')},
        {name:pair('Ageing/precipitation-strengthened Al alloys','Ageing/Precipitation-strengthened Al Alloy'),role:pair('Heat-treatment and precipitate control influence strength and toughness.','Heat-treatment ও Precipitate Control Strength এবং Toughness-কে প্রভাবিত করে।'),maturity:pair('Established alloy-design route','প্রতিষ্ঠিত Alloy-design Route')}
      ],
      questions:[pair('How do heat treatment and precipitate distribution affect strength and ductility?','Heat Treatment ও Precipitate Distribution Strength এবং Ductility-কে কীভাবে প্রভাবিত করে?'),pair('How do fatigue and corrosion interact in a selected Al–Li alloy condition?','নির্বাচিত Al–Li Alloy Condition-এ Fatigue ও Corrosion কীভাবে একে অপরকে প্রভাবিত করে?'),pair('For a defined component, what trade-offs arise when comparing Al–Li with CFRP?','নির্দিষ্ট Component-এর জন্য Al–Li ও CFRP তুলনা করলে কী কী Trade-off তৈরি হয়?')],
      foundations:['Aluminium alloy systems and precipitation hardening','Phase diagrams, ageing and microstructure','Fatigue, fracture and corrosion of aerospace alloys','Material selection using density, stiffness, strength and lifecycle constraints'],
      keywords:['aluminium lithium alloys aerospace structures review','Al Li alloy precipitation heat treatment fatigue fracture','aluminium lithium corrosion protection composite joining','Al Li alloy CFRP aircraft structural material selection'],
      methods:['experimental','characterization','computational','performance','failure'],
      tools:['Optical microscopy, SEM/EDS and XRD selected to match microstructure questions','Hardness and mechanical testing under relevant standards','Electrochemical or exposure testing for a defined corrosion question','CALPHAD or finite-element modelling where input data and assumptions are justified'],
      variables:pair('Choose one Al–Li alloy condition, one heat-treatment or exposure variable and one measured property. If comparing with CFRP, compare component-level requirements rather than density alone.','একটি Al–Li Alloy Condition, একটি Heat-treatment বা Exposure Variable এবং একটি Measured Property বেছে নাও। CFRP-এর সঙ্গে তুলনা করলে শুধু Density নয়, Component-level Requirement তুলনা করো।'),
      limits:pair('Alloy grades and tempers differ; aerospace qualification depends on property allowables, fatigue/damage tolerance, corrosion control, joining and manufacturing evidence.','Alloy Grade ও Temper ভিন্ন; Aerospace Qualification Property Allowable, Fatigue/Damage Tolerance, Corrosion Control, Joining ও Manufacturing Evidence-এর উপর নির্ভর করে।'),
      starter:pair('A beginner can compare published density, elastic modulus, fatigue and corrosion data for one Al–Li grade and one CFRP laminate, documenting unlike test conditions.','একজন Beginner একটি Al–Li Grade ও একটি CFRP Laminate-এর Published Density, Elastic Modulus, Fatigue ও Corrosion Data তুলনা করতে পারে; ভিন্ন Test Condition স্পষ্টভাবে নথিভুক্ত করতে হবে।'),
      sources:[
        {title:pair('Airbus A350 - materials and technology','Airbus A350 - Material ও Technology'),url:'https://www.airbus.com/en/products-services/commercial-aircraft/passenger-aircraft/a350-family',note:pair('Manufacturer information identifies aluminium–lithium alloys in selected structures alongside CFRP and titanium.','Manufacturer Information-এ CFRP ও Titanium-এর পাশাপাশি নির্বাচিত Structure-এ Aluminium–Lithium Alloy চিহ্নিত করা হয়েছে।')},
        {title:pair('Aluminium–lithium alloys for aeronautic applications: a review (2023)','Aeronautic Application-এর Aluminium–Lithium Alloy: Review (২০২৩)'),url:'https://doi.org/10.1016/j.heliyon.2022.e12565',note:pair('Open-access review of manufacturing, mechanical properties, precipitation and aeronautic applications.','Manufacturing, Mechanical Property, Precipitation ও Aeronautic Application নিয়ে Open-access Review।')},
        {title:pair('Corrosion fatigue in aviation aluminium alloys: critical review (2026)','Aviation Aluminium Alloy-এর Corrosion Fatigue: Critical Review (২০২৬)'),url:'https://doi.org/10.1016/j.cja.2025.103496',note:pair('Recent review covering corrosion-fatigue mechanisms and control in aviation aluminium alloys, including Al–Li families.','Al–Li Family-সহ Aviation Aluminium Alloy-এ Corrosion-fatigue Mechanism ও Control নিয়ে সাম্প্রতিক Review।')}
      ]
    },
    {
      id:'sic-sic-aerospace-cmc', family:'ceramics',
      title:pair('SiC/SiC ceramic-matrix composites for aircraft engine hot sections','Aircraft Engine Hot Section-এর জন্য SiC/SiC Ceramic-matrix Composite'),
      overview:pair('Silicon-carbide-fibre reinforced silicon-carbide matrix composites (SiC/SiC CMCs) are lightweight high-temperature materials investigated and used for selected gas-turbine hot-section components. They are distinct from carbon-fibre polymer composites used in airframe structures. Environmental barrier coatings and fibre/matrix interfaces are important to durability.','Silicon-carbide Fibre Reinforced Silicon-carbide Matrix Composite (SiC/SiC CMC) হলো Lightweight High-temperature Material, যা নির্বাচিত Gas-turbine Hot-section Component-এ গবেষণা ও ব্যবহার করা হয়। Airframe Structure-এর Carbon-fibre Polymer Composite থেকে এটি আলাদা। Durability-এর জন্য Environmental Barrier Coating এবং Fibre/Matrix Interface গুরুত্বপূর্ণ।'),
      status:pair('Established in selected high-temperature engine applications, with continuing development and qualification work.','নির্বাচিত High-temperature Engine Application-এ প্রতিষ্ঠিত ব্যবহার রয়েছে; পাশাপাশি Development ও Qualification চলমান।'),
      currentResearch:pair('Research focuses on creep and thermal cycling, oxidation/water-vapour recession, environmental barrier coatings, fibre architecture, interphase design, manufacturing variability and life prediction.','গবেষণায় Creep ও Thermal Cycling, Oxidation/Water-vapour Recession, Environmental Barrier Coating, Fibre Architecture, Interphase Design, Manufacturing Variability এবং Life Prediction গুরুত্ব পায়।'),
      materials:[
        {name:pair('Silicon carbide (SiC) fibres','Silicon Carbide (SiC) Fibre'),role:pair('Provide reinforcement and retain useful properties at high temperature.','উচ্চ তাপমাত্রায় Reinforcement ও প্রয়োজনীয় Property ধরে রাখতে সাহায্য করে।'),maturity:pair('Engine hot-section applications','Engine Hot-section Application')},
        {name:pair('SiC ceramic matrix','SiC Ceramic Matrix'),role:pair('Binds the fibre architecture and carries load; matrix cracks and environmental attack must be managed.','Fibre Architecture-কে যুক্ত করে ও Load বহন করে; Matrix Crack ও Environmental Attack নিয়ন্ত্রণ জরুরি।'),maturity:pair('Engine hot-section applications','Engine Hot-section Application')},
        {name:pair('Environmental barrier coating (EBC)','Environmental Barrier Coating (EBC)'),role:pair('Helps protect SiC-based systems from hot combustion environments, including water-vapour effects.','Water-vapour-সহ Hot Combustion Environment থেকে SiC-based System-কে রক্ষা করতে সাহায্য করে।'),maturity:pair('Application-specific coating systems','Application-specific Coating System')}
      ],
      questions:[pair('How do water vapour and oxidation affect SiC/SiC durability?','Water Vapour ও Oxidation SiC/SiC Durability-কে কীভাবে প্রভাবিত করে?'),pair('How do fibre architecture and interphase affect crack growth and thermal shock?','Fibre Architecture ও Interphase Crack Growth এবং Thermal Shock-কে কীভাবে প্রভাবিত করে?'),pair('How does an environmental barrier coating change long-term recession and life?','Environmental Barrier Coating দীর্ঘমেয়াদি Recession ও Life-কে কীভাবে বদলায়?')],
      foundations:['Ceramic structure, bonding and fracture behaviour','Fibre-reinforced ceramic composite architecture','High-temperature oxidation, creep and thermal cycling','Environmental barrier coatings and gas-turbine service conditions'],
      keywords:['SiC SiC ceramic matrix composite aircraft turbine hot section review','silicon carbide CMC water vapour oxidation environmental barrier coating','SiC SiC CMC creep thermal cycling fibre interphase','ceramic matrix composite manufacturing defect life prediction turbine'],
      methods:['experimental','characterization','computational','performance','failure'],
      tools:['High-temperature testing only in a suitably equipped and supervised facility','SEM/EDS and XRD for microstructure, oxidation and coating analysis','Thermal analysis and mechanical testing chosen for a defined failure mechanism','Thermomechanical modelling with measured material data and stated assumptions'],
      variables:pair('For a beginner project, choose one coating/material system, one exposure condition and one degradation measure; a literature-based comparison is a sensible start.','Beginner Project-এর জন্য একটি Coating/Material System, একটি Exposure Condition এবং একটি Degradation Measure বেছে নাও; Literature-based Comparison ভালো সূচনা।'),
      limits:pair('Ceramic composites are not immune to cracking, oxidation or environmental attack. Processing variability, inspection, coating compatibility and life prediction remain major engineering issues.','Ceramic Composite Crack, Oxidation বা Environmental Attack থেকে মুক্ত নয়। Processing Variability, Inspection, Coating Compatibility ও Life Prediction বড় Engineering Issue।'),
      starter:pair('Compare how two environmental-barrier-coating systems are evaluated for water-vapour protection, and map the measurements used.','Water-vapour Protection-এর জন্য দুটি Environmental-barrier-coating System কীভাবে মূল্যায়ন করা হয়, তা তুলনা করে ব্যবহৃত Measurement Map করো।'),
      sources:[
        {title:pair('NASA - Aerospace Ceramic Materials and SiC/SiC CMCs','NASA - Aerospace Ceramic Materials ও SiC/SiC CMC'),url:'https://ntrs.nasa.gov/citations/20180002984',note:pair('NASA technical paper covering thermal/environmental barrier coatings and SiC/SiC turbine applications.','Thermal/Environmental Barrier Coating ও SiC/SiC Turbine Application নিয়ে NASA Technical Paper।')},
        {title:pair('NASA - SiC fibre-reinforced SiC matrix composites','NASA - SiC Fibre-reinforced SiC Matrix Composite'),url:'https://technology.nasa.gov/patent/LEW-TOPS-25',note:pair('NASA technology description of SiC/SiC CMC for high-temperature structural use.','High-temperature Structural Use-এর জন্য SiC/SiC CMC বিষয়ে NASA Technology Description।')},
        {title:pair('GE Global Research - Ceramic Matrix Composites','GE Global Research - Ceramic Matrix Composite'),url:'https://www.geglobalresearch.com/innovation/ceramic-matrix-composites-improve-engine-efficiency',note:pair('Industry explanation of CMCs replacing selected metal components in engine hot sections.','Engine Hot Section-এ নির্বাচিত Metal Component-এর পরিবর্তে CMC ব্যবহারের Industry Explanation।')}
      ]
    }
  ];


  const localizedGuideLists = {
    'aircraft-cfrp-structures': {
      foundationsBn:['Composite Constituent, Fibre Direction ও Laminate Architecture','Polymer Matrix Behaviour, Curing ও Glass-transition Temperature','Anisotropic Elasticity ও Basic Laminate Mechanics','Delamination, Impact Damage ও Damage-tolerance-এর ধারণা'],
      toolsBn:['উপযুক্ত Composite Fixture ও অনুমোদিত Specimen Standard-সহ Universal Testing Machine','Internal Damage শনাক্তে Ultrasonic NDT বা Validated Inspection; Access ও Training প্রয়োজন','প্রয়োজনে Fracture Surface বিশ্লেষণে Optical Microscopy/SEM','উপযুক্ত Laminate Property, Boundary Condition ও Validation থাকলেই Finite-element Modelling']
    },
    'cnt-graphene-cfrp': {
      foundationsBn:['CFRP Architecture ও Fibre–Matrix Interface','Nanomaterial Structure, Surface Chemistry ও Dispersion','Polymer Rheology ও Composite Processing','Interlaminar Fracture, Electrical Percolation ও Measurement-এর ধারণা'],
      toolsBn:['Dispersion ও Carbon Material বিশ্লেষণে প্রয়োজন অনুযায়ী SEM/TEM ও Raman Spectroscopy','প্রশ্ন অনুযায়ী Interlaminar Shear বা Fracture Test-এর মতো Mechanical Test','Conductive Network বা Sensing Study-তে Electrical Resistance/Impedance Measurement','Matrix Processing ও Cure Behaviour গুরুত্বপূর্ণ হলে DSC/DMA বা Rheology']
    },
    'thermoplastic-aerospace-cfrp': {
      foundationsBn:['Thermoplastic Polymer Behaviour ও Melting/Softening Transition','Carbon-fibre Composite Architecture ও Laminate Mechanics','Consolidation, Void Formation ও Process Monitoring','Fusion Welding, Joint Design ও Mechanical Testing'],
      toolsBn:['Matrix Transition ও Viscoelastic Response-এর জন্য Thermal Analysis (DSC/DMA)','Void ও Bond Quality-এর জন্য Microscopy বা Ultrasonic Inspection','Laminate ও Joint Performance-এর জন্য Mechanical Testing','সুযোগ থাকলে Process Monitoring ও Validated Thermal/Process Model']
    },
    'hybrid-aerospace-composites': {
      foundationsBn:['Fibre-reinforced Composite Family ও Laminate Stacking','Sandwich-panel Mechanics ও Core/Shear Behaviour','Impact, Delamination ও Bonded Joint-এর মৌলিক ধারণা','Material Selection ও Component-specific Requirement'],
      toolsBn:['প্রয়োজন অনুযায়ী Flexure, Impact বা Compression-after-impact-এর Mechanical Test','Internal Damage শনাক্তে Ultrasonic Inspection বা Validated NDT','Failure Surface ও Interface মূল্যায়নে Microscopy','উপযুক্ত Material ও Interface Data থাকলেই Finite-element Analysis']
    },
    'natural-fibre-aviation': {
      foundationsBn:['Natural-fibre Structure, Variability ও Surface Chemistry','Polymer Matrix, Fibre Treatment ও Interface Adhesion','Tensile/Flexural/Impact Behaviour ও Moisture Ageing','Life-cycle Assessment ও Aviation Material Qualification-এর ভিত্তি'],
      toolsBn:['Fibre Condition ও Fibre–Matrix Interface পর্যবেক্ষণে Microscopy','Intended Component/Load Case অনুযায়ী Mechanical Test','নথিবদ্ধ Protocol-সহ Moisture ও Environmental Conditioning','Fire/Smoke/Toxicity Test কেবল উপযুক্ত Facility, প্রাসঙ্গিক Standard ও Expert Supervision-এ','স্বচ্ছ System Boundary ও Data-সহ Life-cycle Assessment']
    },
    'al-li-aerospace-alloys': {
      foundationsBn:['Aluminium Alloy System ও Precipitation Hardening','Phase Diagram, Ageing ও Microstructure','Aerospace Alloy-এর Fatigue, Fracture ও Corrosion','Density, Stiffness, Strength ও Lifecycle Constraint-সহ Material Selection'],
      toolsBn:['Microstructure Question অনুযায়ী Optical Microscopy, SEM/EDS ও XRD','প্রাসঙ্গিক Standard অনুযায়ী Hardness ও Mechanical Testing','নির্দিষ্ট Corrosion Question-এর জন্য Electrochemical বা Exposure Test','Input Data ও Assumption যথাযথ হলে CALPHAD বা Finite-element Modelling']
    },
    'sic-sic-aerospace-cmc': {
      foundationsBn:['Ceramic Structure, Bonding ও Fracture Behaviour','Fibre-reinforced Ceramic Composite Architecture','High-temperature Oxidation, Creep ও Thermal Cycling','Environmental Barrier Coating ও Gas-turbine Service Condition'],
      toolsBn:['উপযুক্ত Supervision ও Facility ছাড়া High-temperature Testing নয়','Microstructure, Oxidation ও Coating বিশ্লেষণে SEM/EDS ও XRD','নির্দিষ্ট Failure Mechanism অনুযায়ী Thermal Analysis ও Mechanical Testing','Measured Material Data ও স্পষ্ট Assumption-সহ Thermomechanical Modelling']
    }
  };
  featured.forEach(item => Object.assign(item, localizedGuideLists[item.id] || {}));

  const existingIds = new Set((J.featuredNiches || []).map(item => item.id));
  featured.forEach(item => { if (!existingIds.has(item.id)) J.featuredNiches.push(item); });

  /* A wider but still simple catalogue: two extra bilingual directions per core family.
     The reusable family guide supplies the beginner scope, methods and starter guidance. */
  const familyNicheExpansions = {
    'physical-metallurgy': [
      ['Precipitation-strengthening strategies for aluminium alloys','Aluminium Alloy-এ Precipitation Strengthening Strategy'],
      ['Phase stability and microstructure evolution in high-entropy alloys','High-Entropy Alloy-এ Phase Stability ও Microstructure-এর পরিবর্তন']
    ],
    'corrosion': [
      ['Corrosion fatigue of offshore and marine steels','Offshore ও Marine Steel-এর Corrosion Fatigue'],
      ['Galvanic corrosion control in dissimilar-material joints','ভিন্ন Material-এর Joint-এ Galvanic Corrosion নিয়ন্ত্রণ']
    ],
    'mechanical-metallurgy': [
      ['Fracture toughness and damage tolerance of engineering alloys','Engineering Alloy-এর Fracture Toughness ও Damage Tolerance'],
      ['Creep behaviour of alloys under long-term thermal loading','দীর্ঘমেয়াদি তাপীয় Load-এ Alloy-এর Creep Behaviour']
    ],
    'extractive': [
      ['Selective recovery of valuable metals from electronic waste','Electronic Waste থেকে মূল্যবান ধাতুর Selective Recovery'],
      ['Lower-impact hydrometallurgical recovery from industrial residues','শিল্পবর্জ্য থেকে কম পরিবেশগত প্রভাবের Hydrometallurgical Recovery']
    ],
    'casting': [
      ['Grain refinement and solidification control in aluminium castings','Aluminium Casting-এ Grain Refinement ও Solidification Control'],
      ['Process variables controlling porosity in metal castings','Metal Casting-এ Porosity নিয়ন্ত্রণকারী Process Variable']
    ],
    'joining-forming': [
      ['Friction-stir welding of aluminium alloys','Aluminium Alloy-এর Friction-stir Welding'],
      ['Formability and springback in advanced sheet-metal forming','Advanced Sheet-metal Forming-এ Formability ও Springback']
    ],
    'ceramics': [
      ['Ceramic thermal-barrier coatings for hot-section components','উচ্চ তাপের Component-এর জন্য Ceramic Thermal-barrier Coating'],
      ['Ceramic electrolytes for solid-oxide fuel cells','Solid-oxide Fuel Cell-এর জন্য Ceramic Electrolyte']
    ],
    'glass': [
      ['Chemically strengthened glass for protective applications','সুরক্ষামূলক প্রয়োগে Chemically Strengthened Glass'],
      ['Bioactive glass for bone repair and tissue interaction','Bone Repair ও Tissue Interaction-এর জন্য Bioactive Glass']
    ],
    'polymers': [
      ['Polymer nanocomposites for flame-retardant performance','Flame-retardant কার্যকারিতার জন্য Polymer Nanocomposite'],
      ['Ageing and ultraviolet durability of outdoor polymer products','বহিরাঙ্গনে ব্যবহৃত Polymer Product-এর Ageing ও UV Durability']
    ],
    'composites': [
      ['Interfacial adhesion in carbon-fibre/epoxy laminates','Carbon-fibre/Epoxy Laminate-এ Interfacial Adhesion'],
      ['Sandwich composite panels for lightweight structures','হালকা Structural Component-এর জন্য Sandwich Composite Panel']
    ],
    'nanomaterials': [
      ['Nanostructured photocatalysts for water purification','পানি পরিশোধনে Nanostructured Photocatalyst'],
      ['Metal-oxide nanomaterials for electrochemical energy storage','Electrochemical Energy Storage-এর জন্য Metal-oxide Nanomaterial']
    ],
    'surface-thin-films': [
      ['PVD hard coatings for wear-resistant engineering tools','Wear-resistant Engineering Tool-এর জন্য PVD Hard Coating'],
      ['Multilayer coatings for corrosion protection in marine environments','Marine Environment-এ Corrosion Protection-এর জন্য Multilayer Coating']
    ],
    'energy-materials': [
      ['Electrode–electrolyte interfaces in sodium-ion batteries','Sodium-ion Battery-তে Electrode–Electrolyte Interface'],
      ['Thermoelectric materials for waste-heat recovery','Waste Heat Recovery-এর জন্য Thermoelectric Material']
    ],
    'semiconductors-functional': [
      ['Defect and interface control in wide-bandgap semiconductors','Wide-bandgap Semiconductor-এ Defect ও Interface নিয়ন্ত্রণ'],
      ['Ferroelectric materials for non-volatile memory applications','Non-volatile Memory-তে Ferroelectric Material-এর প্রয়োগ']
    ],
    'biomaterials': [
      ['Hydroxyapatite-based bioactive coatings for implants','Implant-এর জন্য Hydroxyapatite-ভিত্তিক Bioactive Coating'],
      ['Degradation and mechanical integrity of biodegradable scaffolds','Biodegradable Scaffold-এর Degradation ও Mechanical Integrity']
    ],
    'environment-water': [
      ['Membrane materials for dye and heavy-metal separation','Dye ও Heavy-metal পৃথকীকরণের জন্য Membrane Material'],
      ['Regeneration and reuse of adsorbents in water treatment','পানি পরিশোধনে Adsorbent-এর Regeneration ও Reuse']
    ],
    'sustainability-recycling': [
      ['Recovery of critical metals from end-of-life batteries','ব্যবহার-শেষ Battery থেকে Critical Metal Recovery'],
      ['Recycling routes for carbon-fibre composite waste','Carbon-fibre Composite বর্জ্য পুনর্ব্যবহারের পদ্ধতি']
    ],
    'construction': [
      ['Durability of geopolymers and supplementary cementitious materials','Geopolymer ও Supplementary Cementitious Material-এর Durability'],
      ['Corrosion protection of reinforced concrete in coastal settings','উপকূলীয় পরিবেশে Reinforced Concrete-এর Corrosion Protection']
    ],
    'tribology': [
      ['Solid-lubricant coatings for low-friction components','Low-friction Component-এর জন্য Solid-lubricant Coating'],
      ['Tribocorrosion of metallic biomaterials and marine components','Metallic Biomaterial ও Marine Component-এর Tribocorrosion']
    ],
    'additive-manufacturing': [
      ['Process–microstructure relationships in laser powder bed fusion','Laser Powder Bed Fusion-এ Process ও Microstructure-এর সম্পর্ক'],
      ['Fatigue performance of additively manufactured metal alloys','Additively Manufactured Metal Alloy-এর Fatigue Performance']
    ],
    'computational': [
      ['First-principles prediction of point-defect energetics','First-principles Calculation দিয়ে Point Defect-এর Energetics পূর্বাভাস'],
      ['Molecular-dynamics simulation of diffusion and deformation','Diffusion ও Deformation-এর Molecular-dynamics Simulation']
    ],
    'ai-informatics': [
      ['Machine-learning prediction of alloy properties with uncertainty','Uncertainty-সহ Machine Learning দিয়ে Alloy Property Prediction'],
      ['Curated benchmark datasets for materials discovery','Materials Discovery-এর জন্য Curated Benchmark Dataset']
    ],
    'smart-materials': [
      ['Cyclic response of shape-memory alloy actuators','Shape-memory Alloy Actuator-এর Cyclic Response'],
      ['Self-healing polymer composites and damage recovery','Self-healing Polymer Composite ও Damage Recovery']
    ],
    'failure-nde': [
      ['Ultrasonic detection of delamination in composite laminates','Composite Laminate-এ Delamination শনাক্তে Ultrasonic Testing'],
      ['Fracture-surface evidence in fatigue-failure investigation','Fatigue Failure Investigation-এ Fracture-surface Evidence']
    ],
    'advanced-interdisciplinary': [
      ['Multifunctional metamaterials for wave and vibration control','Wave ও Vibration নিয়ন্ত্রণে Multifunctional Metamaterial'],
      ['Quantum materials for spintronic and low-power devices','Spintronic ও Low-power Device-এর জন্য Quantum Material']
    ]
  };
  const baseData = window.MI360_RESEARCH_DATA;
  if (baseData?.families) {
    Object.entries(familyNicheExpansions).forEach(([familyId, additions]) => {
      const family = baseData.families.find(item => item.id === familyId);
      if (!family) return;
      additions.forEach(([en,bn]) => {
        const exists = (family.niches || []).some(item => item.en === en || item.bn === bn);
        if (!exists) family.niches.push({en,bn});
      });
    });
  }
})();
