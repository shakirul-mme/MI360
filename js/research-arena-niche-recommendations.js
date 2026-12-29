/* MI 360 - curated niche starting points.
   These are evidence-informed exploratory scopes, not validated aptitude scores or confirmed research gaps. */
(() => {
  'use strict';
  const pair = (en, bn) => ({ en, bn });
  const niche = (family, en, bn) => ({ family, title: pair(en, bn) });

  const genericSignalMap = {
    'atomic-arrangement': [
      niche('physical-metallurgy','Crystal structure and atomic packing in selected metals, ceramics or semiconductors','নির্বাচিত ধাতু, সিরামিক বা সেমিকন্ডাক্টরে ক্রিস্টাল স্ট্রাকচার ও পরমাণুর বিন্যাস'),
      niche('computational','Phase stability and atomic-structure prediction using DFT or thermodynamic modelling','DFT বা Thermodynamic Modelling দিয়ে Phase Stability ও Atomic Structure অনুমান'),
      niche('semiconductors-functional','How bonding, crystal symmetry and defects shape functional properties','Bonding, Crystal Symmetry ও Defect কীভাবে Functional Property নিয়ন্ত্রণ করে')
    ],
    'microstructure-images': [
      niche('physical-metallurgy','Quantifying grain size, phase fraction and defects from microstructure images','Microstructure Image থেকে Grain Size, Phase Fraction ও Defect পরিমাপ'),
      niche('physical-metallurgy','Linking observed microstructure features with hardness, strength or toughness','দেখা Microstructure-এর সঙ্গে Hardness, Strength বা Toughness-এর সম্পর্ক'),
      niche('failure-nde','Image-based identification of pores, inclusions and crack-initiation sites','Image বিশ্লেষণ করে Pore, Inclusion ও Crack শুরুর স্থান শনাক্ত')
    ],
    'crystal-defects': [
      niche('physical-metallurgy','How dislocations and grain boundaries influence strengthening and deformation','Dislocation ও Grain Boundary কীভাবে Strengthening ও Deformation প্রভাবিত করে'),
      niche('computational','First-principles prediction of vacancy and point-defect energetics','First-principles Calculation দিয়ে Vacancy ও Point Defect-এর Energetics অনুমান'),
      niche('semiconductors-functional','Defect and interface control in semiconductor thin films','Semiconductor Thin Film-এ Defect ও Interface নিয়ন্ত্রণ')
    ],
    'phase-transformation': [
      niche('physical-metallurgy','Phase evolution during heating, cooling and heat treatment','Heating, Cooling ও Heat Treatment-এর সময় Phase-এর পরিবর্তন'),
      niche('computational','Thermodynamic prediction of phase stability and transformation pathways','Thermodynamic Modelling দিয়ে Phase Stability ও Transformation Pathway অনুমান'),
      niche('physical-metallurgy','How composition and cooling rate change phase balance and hardness','Composition ও Cooling Rate কীভাবে Phase Balance ও Hardness বদলায়')
    ],
    'nanoscale': [
      niche('nanomaterials','Size and surface effects in metal-oxide nanostructures','Metal-oxide Nanostructure-এ Size ও Surface Effect'),
      niche('computational','Atomistic modelling of nanoscale interfaces and defects','Nanoscale Interface ও Defect-এর Atomistic Modelling'),
      niche('semiconductors-functional','Defect and interface engineering in nanoscale semiconductor films','Nanoscale Semiconductor Film-এ Defect ও Interface Engineering')
    ],
    'light-interaction': [
      niche('semiconductors-functional','Light absorption and emission in semiconductor and oxide materials','Semiconductor ও Oxide Material-এ Light Absorption ও Emission'),
      niche('glass','How glass composition changes optical transmission and sensing response','Glass Composition কীভাবে Optical Transmission ও Sensing Response বদলায়'),
      niche('energy-materials','Photovoltaic absorber materials and light-to-electricity conversion','Photovoltaic Absorber Material ও আলো থেকে বিদ্যুৎ রূপান্তর')
    ],
    'electrical-conduction': [
      niche('semiconductors-functional','Charge transport and conductivity in semiconductor thin films','Semiconductor Thin Film-এ Charge Transport ও Conductivity'),
      niche('energy-materials','Charge-transfer behaviour at electrode–electrolyte interfaces','Electrode–Electrolyte Interface-এ Charge Transfer-এর আচরণ'),
      niche('computational','Electronic-structure calculations for conductivity and defect states','Conductivity ও Defect State বোঝার জন্য Electronic-structure Calculation')
    ],
    'magnetism': [
      niche('semiconductors-functional','How composition and crystal structure control magnetic response','Composition ও Crystal Structure কীভাবে Magnetic Response নিয়ন্ত্রণ করে'),
      niche('advanced-interdisciplinary','Magnetic order and spin-related behaviour in quantum materials','Quantum Material-এ Magnetic Order ও Spin-সম্পর্কিত আচরণ'),
      niche('computational','First-principles prediction of magnetic and electronic properties','First-principles Calculation দিয়ে Magnetic ও Electronic Property অনুমান')
    ],
    'heat-flow': [
      niche('ceramics','Thermal conductivity and heat transport in ceramic insulating materials','Ceramic Insulating Material-এ Thermal Conductivity ও Heat Transport'),
      niche('energy-materials','Thermal-management materials for batteries and energy devices','Battery ও Energy Device-এর জন্য Thermal-management Material'),
      niche('composites','Thermal transport and insulation performance in lightweight composites','Lightweight Composite-এ Thermal Transport ও Insulation Performance')
    ],
    'piezo-sensing': [
      niche('ceramics','Piezoelectric ceramic materials for pressure and vibration sensing','Pressure ও Vibration Sensing-এর জন্য Piezoelectric Ceramic Material'),
      niche('smart-materials','Flexible piezoelectric polymer and composite sensors','Flexible Piezoelectric Polymer ও Composite Sensor'),
      niche('semiconductors-functional','Functional oxide thin films for sensor devices','Sensor Device-এর জন্য Functional Oxide Thin Film')
    ],
    'fracture-failure': [
      niche('mechanical-metallurgy','Fracture toughness and crack-growth resistance of engineering materials','Engineering Material-এর Fracture Toughness ও Crack-growth Resistance'),
      niche('physical-metallurgy','How microstructure and defects influence crack initiation','Microstructure ও Defect কীভাবে Crack Initiation প্রভাবিত করে'),
      niche('failure-nde','Root-cause analysis using fracture surfaces and inspection evidence','Fracture Surface ও Inspection Evidence দিয়ে Failure-এর মূল কারণ বিশ্লেষণ')
    ],
    'corrosion-rust': [
      niche('corrosion','Corrosion behaviour of steels in saline and coastal environments','লবণাক্ত ও উপকূলীয় পরিবেশে Steel-এর Corrosion Behaviour'),
      niche('surface-thin-films','Protective-coating durability under wet–dry and chloride exposure','Wet–dry ও Chloride Exposure-এ Protective Coating-এর স্থায়িত্ব'),
      niche('construction','Chloride ingress and reinforcement corrosion in concrete','Concrete-এ Chloride প্রবেশ ও Reinforcement Corrosion')
    ],
    'fatigue-cracks': [
      niche('mechanical-metallurgy','Fatigue crack initiation and growth under repeated loading','বারবার Load প্রয়োগে Fatigue Crack শুরু ও বিস্তার'),
      niche('failure-nde','Fatigue damage and fracture evidence in engineering components','Engineering Component-এ Fatigue Damage ও Fracture Evidence'),
      niche('joining-forming','How weld-joint and heat-affected-zone features influence fatigue life','Weld Joint ও Heat-affected Zone কীভাবে Fatigue Life প্রভাবিত করে')
    ],
    'hidden-defects': [
      niche('failure-nde','Ultrasonic and radiographic detection of internal material defects','Ultrasonic ও Radiographic পদ্ধতিতে Material-এর ভেতরের Defect শনাক্ত'),
      niche('additive-manufacturing','Defect formation and inspection in additively manufactured parts','Additive Manufacturing-এ তৈরি অংশের Defect সৃষ্টি ও Inspection'),
      niche('construction','NDE-based condition assessment of concrete and infrastructure materials','NDE দিয়ে Concrete ও Infrastructure Material-এর অবস্থা মূল্যায়ন')
    ],
    'failure-case-studies': [
      niche('failure-nde','Root-cause analysis of documented engineering-material failures','নথিভুক্ত Engineering Material Failure-এর মূল কারণ বিশ্লেষণ'),
      niche('corrosion','Corrosion–fatigue interaction in marine engineering components','Marine Engineering Component-এ Corrosion ও Fatigue-এর যৌথ প্রভাব'),
      niche('mechanical-metallurgy','Fracture and damage-tolerance assessment of engineering alloys','Engineering Alloy-এর Fracture ও Damage Tolerance মূল্যায়ন')
    ],
    'atomic-simulation': [
      niche('computational','Molecular-dynamics simulation of atomic diffusion and deformation','Molecular Dynamics দিয়ে Atomic Diffusion ও Deformation Simulation'),
      niche('computational','Atomistic modelling of vacancies, dislocations and interfaces','Vacancy, Dislocation ও Interface-এর Atomistic Modelling'),
      niche('physical-metallurgy','Connecting simulated atomic structure with measurable material properties','Simulated Atomic Structure-এর সঙ্গে পরিমাপযোগ্য Material Property-এর সম্পর্ক')
    ],
    'dft-electrons': [
      niche('computational','DFT-based prediction of electronic structure and material properties','DFT দিয়ে Electronic Structure ও Material Property অনুমান'),
      niche('semiconductors-functional','Point defects and band structure in semiconductor materials','Semiconductor Material-এ Point Defect ও Band Structure'),
      niche('energy-materials','First-principles screening of candidate energy materials','First-principles Calculation দিয়ে সম্ভাব্য Energy Material বাছাই')
    ],
    'finite-element': [
      niche('mechanical-metallurgy','Finite-element analysis of stress and deformation in engineering components','Engineering Component-এ Stress ও Deformation-এর Finite-element Analysis'),
      niche('computational','Coupled thermal–mechanical modelling of heat-exposed structures','তাপের সংস্পর্শে থাকা Structure-এর Coupled Thermal–mechanical Modelling'),
      niche('failure-nde','Numerical modelling of crack growth, damage and structural reliability','Crack Growth, Damage ও Structural Reliability-এর Numerical Modelling')
    ],
    'materials-ai': [
      niche('ai-informatics','Machine-learning prediction of alloy and composite properties','Machine Learning দিয়ে Alloy ও Composite-এর Property অনুমান'),
      niche('ai-informatics','Explainable data-driven optimisation of materials-processing conditions','Explainable Data-driven পদ্ধতিতে Materials Processing Condition Optimisation'),
      niche('ai-informatics','Curated materials datasets and uncertainty-aware candidate screening','Curated Materials Dataset ও Uncertainty-aware Candidate Screening')
    ],
    'scientific-data': [
      niche('ai-informatics','Literature and open-dataset mapping of a focused materials field','নির্দিষ্ট Materials Field-এর Literature ও Open Dataset Map তৈরি'),
      niche('ai-informatics','Statistical analysis of mechanical, thermal or corrosion test data','Mechanical, Thermal বা Corrosion Test Data-এর Statistical Analysis'),
      niche('failure-nde','Data-assisted analysis of engineering failure and reliability','Data ব্যবহার করে Engineering Failure ও Reliability বিশ্লেষণ')
    ],
    'smart-textiles': [
      niche('smart-materials','Flexible sensor materials integrated into smart textiles','Smart Textile-এর সঙ্গে যুক্ত Flexible Sensor Material'),
      niche('polymers','Conductive polymer and fibre composites for wearable sensing','Wearable Sensing-এর জন্য Conductive Polymer ও Fibre Composite'),
      niche('surface-thin-films','Wash- and flex-durability of functional textile coatings','ধোয়া ও বাঁকানোর পর Functional Textile Coating-এর স্থায়িত্ব')
    ],
    'natural-fibres': [
      niche('composites','Jute and cellulose-fibre reinforced polymer composites','Jute ও Cellulose-fibre Reinforced Polymer Composite'),
      niche('polymers','Fibre-surface treatment and fibre–matrix adhesion in natural-fibre composites','Natural-fibre Composite-এ Fibre-surface Treatment ও Fibre–matrix Adhesion'),
      niche('sustainability-recycling','Moisture durability and life-cycle performance of natural-fibre materials','Natural-fibre Material-এর Moisture Durability ও Life-cycle Performance')
    ],
    'technical-fabrics': [
      niche('polymers','Flame-resistant and thermally protective polymer–textile composites','Flame-resistant ও Thermally Protective Polymer–Textile Composite'),
      niche('surface-thin-films','Protective textile coatings: adhesion, water repellence and durability','Protective Textile Coating: Adhesion, Water Repellence ও Durability'),
      niche('composites','Impact and abrasion resistance in technical-fibre composites','Technical-fibre Composite-এর Impact ও Abrasion Resistance')
    ],
    'sports-composites': [
      niche('composites','Fibre architecture and impact response in sports-composite equipment','Sports Composite Equipment-এ Fibre Architecture ও Impact Response'),
      niche('composites','Fatigue and delamination in carbon-fibre sporting structures','Carbon-fibre Sporting Structure-এ Fatigue ও Delamination'),
      niche('polymers','Polymer-matrix and damping behaviour in lightweight sports components','Lightweight Sports Component-এ Polymer Matrix ও Damping Behaviour')
    ],
    'food-packaging-materials': [
      niche('polymers','Polymer barrier materials controlling oxygen and water-vapour transmission','Oxygen ও Water-vapour চলাচল নিয়ন্ত্রণকারী Polymer Barrier Material'),
      niche('smart-materials','Active and smart packaging materials for food-freshness monitoring','খাদ্যের সতেজতা পর্যবেক্ষণে Active ও Smart Packaging Material'),
      niche('sustainability-recycling','Performance and end-of-life of recyclable and bio-based packaging','Recyclable ও Bio-based Packaging-এর Performance ও End-of-life')
    ],
    'agri-waste': [
      niche('composites','Agricultural-residue fibres for low-cost polymer composites','স্বল্পমূল্যের Polymer Composite তৈরিতে কৃষিজ বর্জ্য থেকে পাওয়া Fibre'),
      niche('ceramics','Biochar- and ash-derived materials for water treatment or construction','পানি পরিশোধন বা নির্মাণে Biochar ও Ash-ভিত্তিক Material'),
      niche('sustainability-recycling','Material recovery and life-cycle assessment of agricultural residues','কৃষিজ অবশিষ্টাংশ থেকে Material Recovery ও Life-cycle Assessment')
    ],
    'soil-water-materials': [
      niche('environment-water','Adsorbent materials for nutrient, dye and heavy-metal removal from water','পানি থেকে Nutrient, Dye ও Heavy Metal অপসারণে Adsorbent Material'),
      niche('smart-materials','Low-cost sensing materials for soil moisture and water-quality monitoring','Soil Moisture ও Water Quality পর্যবেক্ষণে স্বল্পমূল্যের Sensing Material'),
      niche('nanomaterials','Functional nanomaterials for soil and water pollutant capture','মাটি ও পানির দূষক আটকে রাখতে Functional Nanomaterial')
    ],
    'bio-based-products': [
      niche('polymers','Bio-based polymer blends and biodegradable product performance','Bio-based Polymer Blend ও Biodegradable Product-এর Performance'),
      niche('composites','Natural-fibre composites from jute, bamboo and agricultural residues','Jute, Bamboo ও কৃষিজ অবশিষ্টাংশ থেকে Natural-fibre Composite'),
      niche('sustainability-recycling','Life-cycle and end-of-life assessment of renewable-material products','Renewable-material Product-এর Life-cycle ও End-of-life মূল্যায়ন')
    ],
    'new-material-design': [
      niche('advanced-interdisciplinary','Composition and structure design for a targeted combination of properties','একাধিক নির্দিষ্ট Property অর্জনে Composition ও Structure Design'),
      niche('computational','DFT-guided screening of candidate materials for a target function','নির্দিষ্ট Function-এর জন্য DFT-guided Candidate Material Screening'),
      niche('smart-materials','Multifunctional materials combining sensing, actuation or protection','Sensing, Actuation বা Protection একত্র করা Multifunctional Material')
    ],
    'self-healing': [
      niche('smart-materials','Self-healing polymer composites and damage-recovery mechanisms','Self-healing Polymer Composite ও Damage-recovery Mechanism'),
      niche('polymers','Reversible bonding and healing chemistry in polymer networks','Polymer Network-এ Reversible Bonding ও Healing Chemistry'),
      niche('composites','Crack closure and interface recovery in fibre-reinforced composites','Fibre-reinforced Composite-এ Crack Closure ও Interface Recovery')
    ],
    'bio-inspired': [
      niche('advanced-interdisciplinary','Bio-inspired architectures for strength, toughness and low weight','Strength, Toughness ও কম ওজনের জন্য Bio-inspired Architecture'),
      niche('composites','Shell- and bone-inspired composite structures for impact resistance','Impact Resistance-এর জন্য Shell ও Bone-inspired Composite Structure'),
      niche('ceramics','Porosity and hierarchical structure in bio-inspired ceramics','Bio-inspired Ceramic-এ Porosity ও Hierarchical Structure')
    ],
    'low-cost-materials': [
      niche('ceramics','Low-cost ceramic processing and control of strength and porosity','স্বল্পমূল্যের Ceramic Processing এবং Strength ও Porosity নিয়ন্ত্রণ'),
      niche('polymers','Recycled polymer materials and recovery of useful properties','Recycled Polymer Material ও প্রয়োজনীয় Property পুনরুদ্ধার'),
      niche('sustainability-recycling','Life-cycle cost and material circularity in affordable products','সাশ্রয়ী পণ্যে Life-cycle Cost ও Material Circularity')
    ],
    'cross-disciplinary': [
      niche('advanced-interdisciplinary','Coupled multi-physics and multi-scale materials problems','Coupled Multi-physics ও Multi-scale Materials Problem'),
      niche('computational','Combining DFT, experiments and data-driven materials discovery','DFT, Experiment ও Data-driven Materials Discovery একত্র করা'),
      niche('biomaterials','Biofunctional materials designed around a defined biological need','নির্দিষ্ট Biological প্রয়োজন অনুযায়ী Biofunctional Material Design')
    ]
  };

  const spacecraftHeat = {
    'spacecraft-lightweight-ablative-tps': {
      family:'composites',
      title:pair('Low-mass ablative thermal-protection systems for atmospheric entry','বায়ুমণ্ডলে প্রবেশের সময় কম ওজনের Ablative Thermal-protection System'),
      scope:pair('Study how low-density ablative materials protect a spacecraft during atmospheric entry. Compare protection per unit mass by examining density, thickness, thermal conductivity, heat capacity, pyrolysis and char formation, and surface recession. Keep the mission and heat-load conditions explicit; an ablative shield is designed to consume material in a controlled way, not simply remain unchanged.','বায়ুমণ্ডলে প্রবেশের সময় কম ঘনত্বের Ablative Material কীভাবে Spacecraft-কে সুরক্ষা দেয় তা অনুসন্ধান করো। Density, Thickness, Thermal Conductivity, Heat Capacity, Pyrolysis ও Char Formation এবং Surface Recession বিবেচনা করে প্রতি একক ভরের বিপরীতে সুরক্ষা তুলনা করো। কোন Mission ও Heat-load Condition বিবেচনা করা হচ্ছে তা স্পষ্ট রাখবে; Ablative Shield নিয়ন্ত্রিতভাবে Material ক্ষয় করে তাপ সামলায়।'),
      overview:pair('A focused study of the mass–protection trade-off in ablative heat-shield materials, including the way decomposition products and a char layer reduce heat transfer and how material recession changes the shield geometry.','Ablative Heat-shield Material-এ Mass ও Protection-এর ভারসাম্য, Decomposition Product ও Char Layer কীভাবে Heat Transfer কমায় এবং Material Recession Shield-এর Geometry কীভাবে বদলায়-এসব নিয়ে নির্দিষ্ট গবেষণা।'),
      status:pair('Ablative thermal protection is an established spacecraft technology. Material selection depends on entry speed, atmosphere, heat flux, exposure duration, geometry and mission requirements; a material used in one mission is not automatically suitable for another.','Ablative Thermal Protection Spacecraft-এ প্রতিষ্ঠিত প্রযুক্তি। Material নির্বাচন Entry Speed, Atmosphere, Heat Flux, Exposure Duration, Geometry ও Mission Requirement-এর ওপর নির্ভর করে; একটি Mission-এ ব্যবহৃত Material অন্য Mission-এর জন্য স্বয়ংক্রিয়ভাবে উপযুক্ত নয়।'),
      currentResearch:pair('Research continues on low-density preforms, resin and fibre architecture, pyrolysis-gas transport, char-layer stability, recession prediction, anisotropic heat transfer, manufacturing repeatability and coupled thermal–structural modelling. NASA identifies PICA as a low-density ablator used on several planetary-entry missions.','গবেষণায় Low-density Preform, Resin ও Fibre Architecture, Pyrolysis-gas Transport, Char-layer Stability, Recession Prediction, Anisotropic Heat Transfer, Manufacturing Repeatability এবং Coupled Thermal–structural Modelling গুরুত্বপূর্ণ। NASA-র তথ্য অনুযায়ী PICA একাধিক Planetary-entry Mission-এ ব্যবহৃত Low-density Ablator।'),
      materials:[
        {name:pair('Phenolic Impregnated Carbon Ablator (PICA)','Phenolic Impregnated Carbon Ablator (PICA)'),role:pair('A low-density carbon-fibre preform with phenolic impregnation; it protects by controlled ablation and char formation.','Phenolic দিয়ে Impregnated Low-density Carbon-fibre Preform; Controlled Ablation ও Char Formation-এর মাধ্যমে সুরক্ষা দেয়।'),maturity:pair('NASA-developed and used on selected entry missions','NASA-উন্নত; নির্বাচিত Entry Mission-এ ব্যবহৃত')},
        {name:pair('Carbon–phenolic ablators','Carbon–phenolic Ablator'),role:pair('A family of ablative materials whose response depends on fibre architecture, resin, density and exposure conditions.','এক ধরনের Ablative Material; Fibre Architecture, Resin, Density ও Exposure Condition অনুযায়ী আচরণ বদলায়।'),maturity:pair('Application-specific; verify the mission and test conditions','Application-specific; Mission ও Test Condition যাচাই জরুরি')},
        {name:pair('Silicone-impregnated reusable ceramic ablator (SIRCA)','Silicone-impregnated Reusable Ceramic Ablator (SIRCA)'),role:pair('A fibrous silica-based material used in selected lower-temperature reusable or ablative thermal-protection applications.','Fibrous Silica-ভিত্তিক Material; নির্বাচিত তুলনামূলক কম তাপমাত্রার Reusable বা Ablative Thermal-protection Application-এ ব্যবহৃত।'),maturity:pair('NASA-documented, application and temperature limited','NASA-নথিভুক্ত; Application ও Temperature অনুযায়ী সীমাবদ্ধ')}
      ],
      questions:[
        pair('How do density and thickness change the heat transmitted through an ablative specimen?','Density ও Thickness বদলালে Ablative Specimen-এর মধ্য দিয়ে কত তাপ যায়?'),
        pair('How do pyrolysis and char-layer formation influence heat-shield performance?','Pyrolysis ও Char-layer Formation Heat-shield-এর কার্যকারিতাকে কীভাবে প্রভাবিত করে?'),
        pair('How should recession, mass loss and uncertainty be compared across candidate materials?','সম্ভাব্য Material-গুলোর Recession, Mass Loss ও Uncertainty কীভাবে তুলনা করা উচিত?')
      ],
      foundations:['Conduction, convection and radiation during atmospheric entry','Specific heat, thermal conductivity, density and thermal diffusivity','Pyrolysis, char formation, ablation and surface recession','Heat-flux boundary conditions and uncertainty in test data'],
      foundationBn:['Atmospheric Entry-তে Conduction, Convection ও Radiation','Specific Heat, Thermal Conductivity, Density ও Thermal Diffusivity','Pyrolysis, Char Formation, Ablation ও Surface Recession','Heat-flux Boundary Condition এবং Test Data-এর Uncertainty'],
      methods:['experimental','characterization','computational','performance','data'],
      tools:['Peer-reviewed thermal-response and recession datasets','Temperature sensors and approved low-temperature demonstration specimens for basic heat-transfer learning','Python or a spreadsheet for mass, thickness and temperature-time comparisons','Specialist high-enthalpy test facilities only through qualified supervision'],
      toolsBn:['Peer-reviewed Thermal-response ও Recession Dataset','Basic Heat-transfer শেখার জন্য Temperature Sensor এবং অনুমোদিত Low-temperature Demonstration Specimen','Mass, Thickness ও Temperature–time তুলনার জন্য Python বা Spreadsheet','High-enthalpy Test-এর জন্য কেবল যোগ্য তত্ত্বাবধানে Specialist Facility'],
      variables:pair('Material density, thickness, fibre/resin architecture, initial temperature, heat flux, exposure duration, mass loss and recession depth. Compare only data obtained under clearly stated and compatible test conditions.','Material Density, Thickness, Fibre/Resin Architecture, Initial Temperature, Heat Flux, Exposure Duration, Mass Loss ও Recession Depth। শুধু স্পষ্টভাবে উল্লেখ করা এবং তুলনাযোগ্য Test Condition-এর Data তুলনা করো।'),
      limits:pair('A small classroom heating test cannot reproduce atmospheric-entry heat flux, pressure, gas chemistry or ablation physics. Do not call a simple insulation comparison a spacecraft qualification test.','সাধারণ Classroom Heating Test দিয়ে Atmospheric-entry Heat Flux, Pressure, Gas Chemistry বা Ablation Physics পুনরুৎপাদন করা যায় না। সাধারণ Insulation Comparison-কে Spacecraft Qualification Test বলা যাবে না।'),
      starter:pair('Begin with a literature-based comparison of PICA and one other documented thermal-protection material. Build a table of density, stated application, test environment, thermal response, recession or mass-loss metric, and uncertainty. Then narrow one measurable question; do not attempt to fabricate or test a flight heat shield.','PICA ও অন্য একটি নথিভুক্ত Thermal-protection Material-এর Literature-based তুলনা দিয়ে শুরু করো। Density, উল্লেখিত Application, Test Environment, Thermal Response, Recession বা Mass-loss Metric এবং Uncertainty নিয়ে Table তৈরি করো। এরপর একটি পরিমাপযোগ্য প্রশ্ন নির্দিষ্ট করো; Flight Heat Shield তৈরি বা পরীক্ষা করার চেষ্টা করো না।'),
      keywords:['low-density ablative thermal protection materials','PICA ablator thermal response pyrolysis char layer','spacecraft heat shield areal density thermal protection','ablative material recession prediction atmospheric entry','phenolic impregnated carbon ablator material properties'],
      sources:[
        {title:pair('NASA - Low-Density Ablators and PICA','NASA - Low-Density Ablator ও PICA'),url:'https://www.nasa.gov/general/thermal-protection-materials-branch-low-density-ablators/',note:pair('NASA describes PICA, its low density and ablative protection mechanism, and documents SIRCA as a distinct application-limited material.','NASA এখানে PICA-র Low Density ও Ablative Protection Mechanism ব্যাখ্যা করেছে; SIRCA-কে আলাদা ও Application-limited Material হিসেবে নথিভুক্ত করেছে।')},
        {title:pair('NASA Science - Protecting Planetary Missions from Extreme Heat','NASA Science - প্রচণ্ড তাপ থেকে Planetary Mission-এর সুরক্ষা'),url:'https://science.nasa.gov/science-research/science-enabling-technology/technology-highlights/protecting-future-planetary-missions-from-extreme-heat/',note:pair('Explains atmospheric-entry thermal protection and NASA mission use of PICA.','Atmospheric-entry Thermal Protection এবং NASA Mission-এ PICA ব্যবহারের প্রেক্ষাপট ব্যাখ্যা করে।')}
      ]
    },
    'spacecraft-oxidation-coatings': {
      family:'surface-thin-films',
      title:pair('Oxidation- and ablation-resistant coatings for carbon-based thermal-protection surfaces','Carbon-based Thermal-protection Surface-এর জন্য Oxidation ও Ablation-resistant Coating'),
      scope:pair('Investigate how a protective coating can reduce oxidation, erosion or surface recession on carbon-based high-temperature materials such as C/C or C/SiC. Focus on coating chemistry, adhesion, thermal-expansion mismatch, cracking and protection after repeated heating. Ultra-high-temperature ceramic coatings are promising candidates for selected extreme environments, but their suitability depends on the exact oxygen level, heat flux, duration and component design.','C/C বা C/SiC-এর মতো Carbon-based High-temperature Material-এ Protective Coating কীভাবে Oxidation, Erosion বা Surface Recession কমাতে পারে তা অনুসন্ধান করো। Coating Chemistry, Adhesion, Thermal-expansion Mismatch, Cracking এবং বারবার গরম হওয়ার পর সুরক্ষা বজায় থাকে কি না-এসবের ওপর গুরুত্ব দাও। Ultra-high-temperature Ceramic Coating কিছু চরম পরিবেশে সম্ভাবনাময়, তবে উপযুক্ততা নির্ভর করে Oxygen Level, Heat Flux, Duration ও Component Design-এর ওপর।'),
      overview:pair('A surface-engineering scope connecting coating composition and architecture with oxidation, ablation, thermal-cycle cracking, adhesion and the lifetime of a protected carbon-based substrate.','Coating Composition ও Architecture-এর সঙ্গে Oxidation, Ablation, Thermal-cycle Cracking, Adhesion এবং সুরক্ষিত Carbon-based Substrate-এর Lifetime-এর সম্পর্ক নিয়ে Surface-engineering Research Scope।'),
      status:pair('Oxidation-resistant and ultra-high-temperature ceramic coatings are active research areas. A promising coating is not automatically flight-qualified; substrate compatibility, defects, thermal cycling and the actual atmosphere must be evaluated.','Oxidation-resistant ও Ultra-high-temperature Ceramic Coating সক্রিয় গবেষণার ক্ষেত্র। কোনো Coating সম্ভাবনাময় হলেই Flight-qualified হয় না; Substrate Compatibility, Defect, Thermal Cycling এবং বাস্তব Atmosphere যাচাই করতে হয়।'),
      currentResearch:pair('Current research examines ZrB2- and HfB2-based UHTC systems, SiC-containing protective layers, multilayer architectures, coating–substrate interfaces, crack tolerance, oxidation/ablation mechanisms and predictive lifetime models.','বর্তমান গবেষণায় ZrB2 ও HfB2-ভিত্তিক UHTC System, SiC-যুক্ত Protective Layer, Multilayer Architecture, Coating–Substrate Interface, Crack Tolerance, Oxidation/Ablation Mechanism এবং Lifetime Prediction Model নিয়ে কাজ হচ্ছে।'),
      materials:[
        {name:pair('Carbon–carbon (C/C) composites','Carbon–carbon (C/C) Composite'),role:pair('A lightweight high-temperature substrate whose oxidation protection is a major design concern in oxygen-bearing hot environments.','Lightweight High-temperature Substrate; Oxygen-যুক্ত উত্তপ্ত পরিবেশে Oxidation Protection গুরুত্বপূর্ণ।'),maturity:pair('Established material class; application-specific protection','প্রতিষ্ঠিত Material Class; Protection Application-specific')},
        {name:pair('Silicon-carbide-based ceramic matrix composites (C/SiC or SiC/SiC)','Silicon-carbide-ভিত্তিক Ceramic Matrix Composite (C/SiC বা SiC/SiC)'),role:pair('High-temperature composite systems whose interfaces and environmental protection affect durability.','High-temperature Composite System; Interface ও Environmental Protection স্থায়িত্বে প্রভাব ফেলে।'),maturity:pair('Developed for selected aerospace applications','নির্বাচিত Aerospace Application-এর জন্য উন্নয়নাধীন/ব্যবহৃত')},
        {name:pair('ZrB2- or HfB2-based ultra-high-temperature ceramic coatings','ZrB2 বা HfB2-ভিত্তিক Ultra-high-temperature Ceramic Coating'),role:pair('Candidate protective systems studied for oxidation and ablation resistance in selected extreme environments.','নির্বাচিত চরম পরিবেশে Oxidation ও Ablation Resistance-এর জন্য গবেষণাধীন Candidate Protective System।'),maturity:pair('Research and application qualification dependent','গবেষণা ও Application Qualification-নির্ভর')}
      ],
      questions:[
        pair('How does coating composition change oxidation and surface-recession behaviour?','Coating Composition বদলালে Oxidation ও Surface Recession কীভাবে বদলায়?'),
        pair('Why do cracks or poor adhesion allow the hot environment to attack the substrate?','Crack বা দুর্বল Adhesion কীভাবে উত্তপ্ত পরিবেশকে Substrate আক্রমণের সুযোগ দেয়?'),
        pair('Which coating architecture best balances protection, mass and thermal-cycle durability for a defined component?','নির্দিষ্ট Component-এর জন্য কোন Coating Architecture Protection, Mass ও Thermal-cycle Durability-এর ভালো ভারসাম্য দেয়?')
      ],
      foundations:['High-temperature oxidation and reaction kinetics','Coating deposition, adhesion and interface chemistry','Thermal expansion mismatch, residual stress and crack formation','Ablation, recession and environmental-barrier concepts'],
      foundationBn:['High-temperature Oxidation ও Reaction Kinetics','Coating Deposition, Adhesion ও Interface Chemistry','Thermal-expansion Mismatch, Residual Stress ও Crack Formation','Ablation, Recession ও Environmental-barrier-এর ধারণা'],
      methods:['experimental','characterization','performance','computational','data'],
      tools:['Review papers on UHTC and oxidation-protection coatings','XRD and SEM/EDS data for phases, coating defects and interfaces','Thermogravimetric or oxidation datasets from qualified laboratories','Image analysis for crack density and coating continuity'],
      toolsBn:['UHTC ও Oxidation-protection Coating-এর Review Paper','Phase, Coating Defect ও Interface বিশ্লেষণে XRD এবং SEM/EDS Data','যোগ্য Laboratory-এর Thermogravimetric বা Oxidation Dataset','Crack Density ও Coating Continuity বিশ্লেষণে Image Analysis'],
      variables:pair('Coating chemistry and thickness, substrate type, porosity, adhesion, thermal-expansion mismatch, oxygen/water-vapour environment, temperature, exposure time and thermal-cycle count.','Coating Chemistry ও Thickness, Substrate Type, Porosity, Adhesion, Thermal-expansion Mismatch, Oxygen/Water-vapour Environment, Temperature, Exposure Time ও Thermal-cycle Count।'),
      limits:pair('UHTC coatings developed for hypersonic leading edges or propulsion components should not automatically be treated as standard spacecraft re-entry coatings. Compare the atmosphere and heat-load regime before transferring a result.','Hypersonic Leading Edge বা Propulsion Component-এর জন্য তৈরি UHTC Coating-কে সাধারণ Spacecraft Re-entry Coating ধরে নেওয়া যাবে না। কোনো Result প্রয়োগের আগে Atmosphere ও Heat-load Regime তুলনা করো।'),
      starter:pair('Choose one substrate/coating pair from a recent review. Build a literature matrix comparing composition, deposition route, coating thickness, oxidation environment, thermal cycles, mass change and observed failure. Identify which test conditions are not comparable.','সাম্প্রতিক Review থেকে একটি Substrate/Coating Pair বেছে নাও। Composition, Deposition Route, Coating Thickness, Oxidation Environment, Thermal Cycle, Mass Change ও Failure নিয়ে Literature Matrix তৈরি করো। কোন Test Condition সরাসরি তুলনাযোগ্য নয় তা চিহ্নিত করো।'),
      keywords:['oxidation resistant coatings carbon carbon composites thermal protection','ultra high temperature ceramic coating ZrB2 SiC oxidation ablation','HfB2 SiC coating thermal shock adhesion','C/C composite environmental protection coating re-entry','UHTC coating substrate interface thermal expansion mismatch'],
      sources:[
        {title:pair('Nature Reviews Materials - Ultra-high-temperature ceramics for extreme environments','Nature Reviews Materials - চরম পরিবেশের জন্য Ultra-high-temperature Ceramic'),url:'https://www.nature.com/articles/s41578-023-00619-0',note:pair('A broad review of UHTC chemistry, high-temperature mechanical and oxidation behaviour, processing and emerging design directions.','UHTC Chemistry, High-temperature Mechanical ও Oxidation Behaviour, Processing এবং নতুন Design Direction নিয়ে বিস্তৃত Review।')},
        {title:pair('Nisar et al. - Ultra-high-temperature ceramics for thermal-protection systems (2022)','Nisar et al. - Thermal-protection System-এর জন্য UHTC (2022)'),url:'https://doi.org/10.1016/j.ceramint.2021.12.199',note:pair('Reviews UHTC material and processing challenges, reinforcement, microstructure and performance relationships for aerospace thermal protection.','Aerospace Thermal Protection-এর জন্য UHTC Material ও Processing Challenge, Reinforcement, Microstructure ও Performance-এর সম্পর্ক পর্যালোচনা করে।')},
        {title:pair('Ceramics International - Ultra-high-temperature ceramic coatings in thermal-protection systems (2024)','Ceramics International - Thermal-protection System-এ Ultra-high-temperature Ceramic Coating (2024)'),url:'https://doi.org/10.1016/j.ceramint.2023.12.372',note:pair('A review of UHTC coating systems for extreme-environment structural components, including hypersonic vehicles and rocket or engine hot sections. These applications must be distinguished from ordinary orbital thermal control.','Hypersonic Vehicle এবং Rocket/Engine Hot Section-সহ Extreme-environment Structural Component-এর জন্য UHTC Coating System নিয়ে Review। এগুলোকে সাধারণ Orbital Thermal Control থেকে আলাদা করে বুঝতে হবে।')}
      ]
    },
    'spacecraft-reusable-tps-durability': {
      family:'ceramics',
      title:pair('Thermal-shock and interface durability of lightweight reusable ceramic protection','Lightweight Reusable Ceramic Protection-এর Thermal-shock ও Interface Durability'),
      scope:pair('Study how lightweight reusable ceramic tiles, fibrous blankets or ceramic-matrix composite panels withstand repeated heating and cooling. Focus on thermal-expansion mismatch, cracking, impact damage, joints, gap fillers and the connection between the protective layer and the supporting structure. Compare insulation performance with mass and repairability rather than judging a material by maximum temperature alone.','Lightweight Reusable Ceramic Tile, Fibrous Blanket বা Ceramic-matrix Composite Panel বারবার গরম ও ঠান্ডা হওয়ার পর কীভাবে টিকে থাকে তা অনুসন্ধান করো। Thermal-expansion Mismatch, Cracking, Impact Damage, Joint, Gap Filler এবং Protective Layer ও Supporting Structure-এর সংযোগস্থলে গুরুত্ব দাও। শুধু সর্বোচ্চ Temperature দিয়ে নয়, Mass ও Repairability-এর সঙ্গে Insulation Performance তুলনা করো।'),
      overview:pair('A component-level study of reusable thermal-protection materials, examining insulation, thermal cycling, surface damage and the interfaces or joints that can become weak points in a lightweight protective system.','Reusable Thermal-protection Material-এর Component-level Study; Insulation, Thermal Cycling, Surface Damage এবং Lightweight Protective System-এর দুর্বল স্থান হয়ে উঠতে পারে এমন Interface ও Joint এখানে বিবেচিত হবে।'),
      status:pair('NASA documents ceramic tiles, blankets, thermal barriers and gap fillers as parts of spacecraft thermal-protection work. The exact material architecture differs by vehicle, location and mission; these systems are not interchangeable.','NASA Spacecraft Thermal-protection কাজে Ceramic Tile, Blanket, Thermal Barrier ও Gap Filler ব্যবহারের তথ্য দিয়েছে। Vehicle, Location ও Mission অনুযায়ী Material Architecture বদলায়; এগুলো পরস্পরের বিকল্প নয়।'),
      currentResearch:pair('Important research themes include low-density insulation, reusable ceramic and composite panels, thermal-cycle damage, tile or panel attachment, gap-filler durability, impact tolerance, moisture management and inspection/repair strategies.','গুরুত্বপূর্ণ গবেষণার বিষয় হলো Low-density Insulation, Reusable Ceramic ও Composite Panel, Thermal-cycle Damage, Tile/Panel Attachment, Gap-filler Durability, Impact Tolerance, Moisture Management এবং Inspection/Repair Strategy।'),
      materials:[
        {name:pair('Low-density silica-based ceramic tiles','Low-density Silica-ভিত্তিক Ceramic Tile'),role:pair('Provide thermal insulation in selected reusable thermal-protection architectures.','নির্বাচিত Reusable Thermal-protection Architecture-এ Thermal Insulation দেয়।'),maturity:pair('Used in documented spacecraft systems','নথিভুক্ত Spacecraft System-এ ব্যবহৃত')},
        {name:pair('Fibrous thermal blankets and barriers','Fibrous Thermal Blanket ও Barrier'),role:pair('Provide flexible or layered insulation where geometry and attachment requirements allow.','Geometry ও Attachment Requirement উপযুক্ত হলে Flexible বা Layered Insulation দেয়।'),maturity:pair('Used in selected vehicle locations','নির্বাচিত Vehicle Location-এ ব্যবহৃত')},
        {name:pair('Ceramic-matrix composites (CMCs)','Ceramic-matrix Composite (CMC)'),role:pair('Can provide structural capability at high temperature in selected components; interfaces and environmental protection matter.','নির্বাচিত Component-এ উচ্চ তাপমাত্রায় Structural Capability দিতে পারে; Interface ও Environmental Protection গুরুত্বপূর্ণ।'),maturity:pair('Application-specific development and qualification','Application-specific Development ও Qualification')}
      ],
      questions:[
        pair('Where do cracks begin after repeated heating and cooling: inside the tile, at the coating or near the joint?','বারবার গরম-ঠান্ডার পর Crack কোথায় শুরু হয়: Tile-এর ভেতরে, Coating-এ, নাকি Joint-এর কাছে?'),
        pair('How does thermal-expansion mismatch affect the bond between a protective panel and its support?','Thermal-expansion Mismatch Protective Panel ও Support-এর Bond-কে কীভাবে প্রভাবিত করে?'),
        pair('How can insulation, low mass and resistance to impact be balanced in one design?','একটি Design-এ Insulation, কম Mass ও Impact Resistance-এর ভারসাম্য কীভাবে আনা যায়?')
      ],
      foundations:['Heat conduction through porous and layered materials','Thermal expansion, thermal shock and cyclic damage','Ceramic brittleness, fracture and interface bonding','Panel joints, attachment and inspection principles'],
      foundationBn:['Porous ও Layered Material-এর মধ্য দিয়ে Heat Conduction','Thermal Expansion, Thermal Shock ও Cyclic Damage','Ceramic Brittleness, Fracture ও Interface Bonding','Panel Joint, Attachment ও Inspection-এর মৌলিক ধারণা'],
      methods:['experimental','characterization','performance','failure','computational'],
      tools:['Published spacecraft TPS tile, blanket and gap-filler descriptions','Optical microscopy and image-based crack mapping','Thermal conductivity and density datasets','Simple thermal-resistance calculations or finite-element models with stated assumptions'],
      toolsBn:['প্রকাশিত Spacecraft TPS Tile, Blanket ও Gap-filler-এর Description','Optical Microscopy ও Image-based Crack Mapping','Thermal Conductivity ও Density Dataset','স্পষ্ট Assumption-সহ Simple Thermal-resistance Calculation বা Finite-element Model'],
      variables:pair('Tile or panel density, thickness, porosity, thermal conductivity, expansion coefficient, heating/cooling rate, cycle count, joint gap, attachment and impact history.','Tile বা Panel-এর Density, Thickness, Porosity, Thermal Conductivity, Expansion Coefficient, Heating/Cooling Rate, Cycle Count, Joint Gap, Attachment ও Impact History।'),
      limits:pair('A tile, blanket and structural CMC panel serve different functions. A coupon-level thermal-cycle test does not demonstrate a complete vehicle thermal-protection system or flight qualification.','Tile, Blanket ও Structural CMC Panel ভিন্ন কাজ করে। Coupon-level Thermal-cycle Test দিয়ে সম্পূর্ণ Vehicle Thermal-protection System বা Flight Qualification প্রমাণ হয় না।'),
      starter:pair('Compare two documented reusable TPS architectures from NASA sources. Map the outer material, insulation layer, attachment/joint, gap filler and supporting structure. Then identify one interface or durability question that can be studied from published data.','NASA Source থেকে নথিভুক্ত দুটি Reusable TPS Architecture তুলনা করো। Outer Material, Insulation Layer, Attachment/Joint, Gap Filler ও Supporting Structure Map করো। এরপর প্রকাশিত Data দিয়ে অনুসন্ধান করা যায় এমন একটি Interface বা Durability Question নির্দিষ্ট করো।'),
      keywords:['reusable spacecraft thermal protection ceramic tile thermal cycling','space shuttle thermal protection tile gap filler durability','spacecraft thermal blanket material insulation density','thermal expansion mismatch thermal protection panel joints','ceramic matrix composite thermal shock damage aerospace'],
      sources:[
        {title:pair('NASA - Thermal Protection Systems Facility','NASA - Thermal Protection Systems Facility'),url:'https://www.nasa.gov/reference/jsc-thermal-protection-systems/',note:pair('NASA describes ceramic tiles, blankets, thermal barriers and gap fillers made for spacecraft thermal-protection work.','Spacecraft Thermal-protection কাজে ব্যবহৃত Ceramic Tile, Blanket, Thermal Barrier ও Gap Filler সম্পর্কে NASA-র তথ্য।')},
        {title:pair('Nature Reviews Materials - Ultra-high-temperature ceramics for extreme environments','Nature Reviews Materials - চরম পরিবেশের জন্য Ultra-high-temperature Ceramic'),url:'https://www.nature.com/articles/s41578-023-00619-0',note:pair('Provides context on high-temperature ceramic behaviour and the design challenges of extreme-environment materials.','High-temperature Ceramic-এর আচরণ ও Extreme-environment Material Design-এর চ্যালেঞ্জ বোঝার প্রেক্ষাপট দেয়।')}
      ]
    },
    'aerospace-creep-stress-rupture': {
      family:'mechanical-metallurgy',
      title:pair('Creep, stress-rupture and long-term deformation of load-bearing hot structures','উচ্চ তাপমাত্রায় Load বহনকারী Structure-এর Creep, Stress-rupture ও দীর্ঘমেয়াদি Deformation'),
      scope:pair('Study how a load-bearing aerospace material slowly deforms or eventually ruptures when temperature and stress remain high for a long time. Relevant systems can include SiC/SiC ceramic-matrix composites and high-temperature engineering alloys. Examine creep rate, stress-rupture life, creep–fatigue interaction, fibre/matrix load sharing and environmental effects. This is a related hot-structure direction-not a claim that creep controls every ablative heat shield.','দীর্ঘ সময় উচ্চ Temperature ও Stress বজায় থাকলে Load-bearing Aerospace Material ধীরে ধীরে কীভাবে বিকৃত হয় বা শেষ পর্যন্ত Rupture ঘটে তা অনুসন্ধান করো। SiC/SiC Ceramic-matrix Composite ও High-temperature Engineering Alloy প্রাসঙ্গিক System হতে পারে। Creep Rate, Stress-rupture Life, Creep–fatigue Interaction, Fibre/Matrix Load Sharing এবং Environmental Effect বিবেচনা করো। এটি Hot-structure-এর সঙ্গে সম্পর্কিত Direction-প্রতিটি Ablative Heat Shield-এ Creep-ই প্রধান কারণ, এমন দাবি নয়।'),
      overview:pair('A focused high-temperature mechanics scope on time-dependent deformation and rupture in components that carry sustained load. It is particularly relevant when your other selected interest includes creep resistance, turbine hot sections or long-duration high-temperature service.','দীর্ঘ সময় Load বহনকারী Component-এ Time-dependent Deformation ও Rupture নিয়ে High-temperature Mechanics-এর নির্দিষ্ট Scope। অন্য নির্বাচিত আগ্রহে Creep Resistance, Turbine Hot Section বা দীর্ঘমেয়াদি High-temperature Service থাকলে এটি বিশেষভাবে প্রাসঙ্গিক।'),
      status:pair('Creep and creep-fatigue are recognised design concerns for some high-temperature spaceflight hardware and aerospace CMCs. Their relevance depends on the component temperature, sustained stress, exposure time, environment and design life.','কিছু High-temperature Spaceflight Hardware ও Aerospace CMC-এর ক্ষেত্রে Creep এবং Creep-fatigue স্বীকৃত Design Concern। প্রাসঙ্গিকতা নির্ভর করে Component Temperature, Sustained Stress, Exposure Time, Environment ও Design Life-এর ওপর।'),
      currentResearch:pair('Research examines creep deformation and rupture, fibre/matrix load sharing, matrix cracking, interphase stability, oxidation protection, creep–fatigue interaction and life-prediction models for SiC/SiC composites and high-temperature alloys.','গবেষণায় SiC/SiC Composite ও High-temperature Alloy-এর Creep Deformation ও Rupture, Fibre/Matrix Load Sharing, Matrix Cracking, Interphase Stability, Oxidation Protection, Creep–fatigue Interaction এবং Life-prediction Model বিশ্লেষণ করা হয়।'),
      materials:[
        {name:pair('SiC-fibre-reinforced SiC-matrix composites (SiC/SiC)','SiC Fibre Reinforced SiC Matrix Composite (SiC/SiC)'),role:pair('A high-temperature composite whose creep depends on fibres, matrix, interphase, processing route and environment.','High-temperature Composite; Creep আচরণ Fibre, Matrix, Interphase, Processing Route ও Environment-এর ওপর নির্ভর করে।'),maturity:pair('Developed for selected aerospace hot-section applications','নির্বাচিত Aerospace Hot-section Application-এর জন্য উন্নত')},
        {name:pair('Nickel-based superalloys','Nickel-based Superalloy'),role:pair('Used in selected hot-section components; creep resistance depends on alloy chemistry, microstructure and service conditions.','নির্বাচিত Hot-section Component-এ ব্যবহৃত; Creep Resistance Alloy Chemistry, Microstructure ও Service Condition-এর ওপর নির্ভর করে।'),maturity:pair('Established in selected turbine applications','নির্বাচিত Turbine Application-এ প্রতিষ্ঠিত')},
        {name:pair('Refractory and other high-temperature alloys','Refractory ও অন্যান্য High-temperature Alloy'),role:pair('Candidate materials for specific extreme-temperature environments; oxidation, density and processing limitations must also be considered.','নির্দিষ্ট Extreme-temperature Environment-এর Candidate Material; Oxidation, Density ও Processing Limitation-ও বিবেচনা করতে হবে।'),maturity:pair('Application-specific research and qualification','Application-specific Research ও Qualification')}
      ],
      questions:[
        pair('How do temperature and sustained stress change the creep rate of a candidate material?','Temperature ও Sustained Stress কোনো Candidate Material-এর Creep Rate কীভাবে বদলায়?'),
        pair('How do fibres, matrix and their interface share load during long-term high-temperature exposure?','দীর্ঘ High-temperature Exposure-এ Fibre, Matrix ও তাদের Interface কীভাবে Load ভাগ করে নেয়?'),
        pair('When do creep, fatigue and oxidation begin to interact and shorten component life?','কখন Creep, Fatigue ও Oxidation একসঙ্গে কাজ করে Component-এর আয়ু কমাতে শুরু করে?')
      ],
      foundations:['Time-dependent deformation and creep stages','Stress, temperature, creep rate and stress-rupture life','Creep–fatigue interaction and damage accumulation','Fibre/matrix load sharing and environmental effects in CMCs'],
      foundationBn:['Time-dependent Deformation ও Creep-এর বিভিন্ন Stage','Stress, Temperature, Creep Rate ও Stress-rupture Life','Creep–fatigue Interaction ও Damage Accumulation','CMC-তে Fibre/Matrix Load Sharing ও Environmental Effect'],
      methods:['experimental','characterization','computational','performance','failure'],
      tools:['Published creep and stress-rupture datasets with full test conditions','High-temperature tensile-creep and creep-fatigue reports from qualified laboratories','SEM or fractography data for damage and fracture interpretation','Python or spreadsheets for creep curves and comparative plots'],
      toolsBn:['সম্পূর্ণ Test Condition-সহ প্রকাশিত Creep ও Stress-rupture Dataset','যোগ্য Laboratory-এর High-temperature Tensile-creep ও Creep-fatigue Report','Damage ও Fracture বোঝার জন্য SEM বা Fractography Data','Creep Curve ও Comparative Plot-এর জন্য Python বা Spreadsheet'],
      variables:pair('Temperature, applied stress, exposure time, atmosphere, fibre architecture, matrix processing route, interphase/coating condition, creep strain and rupture time.','Temperature, Applied Stress, Exposure Time, Atmosphere, Fibre Architecture, Matrix Processing Route, Interphase/Coating Condition, Creep Strain ও Rupture Time।'),
      limits:pair('Creep matters when a component carries sustained stress at elevated temperature for a meaningful duration. It should not be assumed to dominate a thin ablative surface whose main design function is controlled material loss and heat management. High-temperature creep testing requires specialist equipment and safety controls.','উচ্চ Temperature-এ যথেষ্ট সময় Sustained Stress বহন করলে Creep গুরুত্বপূর্ণ হয়। নিয়ন্ত্রিত Material Loss ও Heat Management-এর জন্য তৈরি পাতলা Ablative Surface-এ Creep-ই প্রধান-এমন ধরে নেওয়া যাবে না। High-temperature Creep Test-এর জন্য Specialist Equipment ও Safety Control প্রয়োজন।'),
      starter:pair('Begin with a literature matrix comparing creep data for one SiC/SiC CMC system and one high-temperature alloy. Record temperature, stress, atmosphere, duration, creep strain/rate, rupture time and processing details. Do not compare results unless test conditions are sufficiently compatible.','একটি SiC/SiC CMC System ও একটি High-temperature Alloy-এর Creep Data তুলনা করে Literature Matrix তৈরি করো। Temperature, Stress, Atmosphere, Duration, Creep Strain/Rate, Rupture Time ও Processing Detail লিখে রাখো। Test Condition যথেষ্ট সামঞ্জস্যপূর্ণ না হলে Result সরাসরি তুলনা করো না।'),
      keywords:['creep behaviour SiC SiC ceramic matrix composites aerospace','high temperature creep stress rupture aerospace materials','creep fatigue interaction SiC SiC composites','fibre matrix load sharing creep ceramic matrix composites','NASA spaceflight hardware high temperature creep fracture control'],
      sources:[
        {title:pair('NASA-HDBK-5026 (2024) - High-temperature creep considerations','NASA-HDBK-5026 (2024) - High-temperature Creep বিবেচনা'),url:'https://standards.nasa.gov/sites/default/files/standards/NASA/Baseline/0/NASA-HDBK-5026-Final-8-12-2024.pdf',note:pair('NASA-HDBK-5026 section 7.4 explicitly notes that some additively manufactured spaceflight components may reach temperatures where creep or creep-fatigue crack growth matters; this is a specific AM-hardware example, not a rule for every heat shield.','NASA-HDBK-5026-এর Section 7.4-এ কিছু Additively Manufactured Spaceflight Component-এর ক্ষেত্রে Creep বা Creep-fatigue Crack Growth গুরুত্বপূর্ণ হতে পারে বলা হয়েছে; এটি নির্দিষ্ট AM Hardware-এর উদাহরণ, প্রতিটি Heat Shield-এর জন্য সাধারণ নিয়ম নয়।')},
        {title:pair('Lamon - Review: Creep of fibre-reinforced ceramic matrix composites','Lamon - Fibre-reinforced Ceramic Matrix Composite-এর Creep Review'),url:'https://doi.org/10.1080/09506608.2018.1564182',note:pair('Reviews creep of fibres, matrices and composite systems, including microstructure–property relationships and load sharing.','Fibre, Matrix ও Composite System-এর Creep, Microstructure–property Relationship এবং Load Sharing পর্যালোচনা করে।')},
        {title:pair('Bhatt & Kiser - Creep behaviour and failure mechanisms of CVI and PIP SiC/SiC composites (2021)','Bhatt ও Kiser - CVI ও PIP SiC/SiC Composite-এর Creep Behaviour ও Failure Mechanism (2021)'),url:'https://doi.org/10.1016/j.jeurceramsoc.2021.05.059',note:pair('Experimental creep data for specific CVI and PIP SiC/SiC composites in air at temperatures up to 1650 °C; the reported conditions and architectures must be retained when comparing results.','Air-এ 1650 °C পর্যন্ত তাপমাত্রায় নির্দিষ্ট CVI ও PIP SiC/SiC Composite-এর Experimental Creep Data; তুলনার সময় Reported Condition ও Architecture অপরিবর্তিতভাবে বিবেচনা করতে হবে।')},
        {title:pair('Bhatt & Jaskowiak - Creep and cyclic durability of CVI SiC/SiC composites (2024)','Bhatt ও Jaskowiak - CVI SiC/SiC Composite-এর Creep ও Cyclic Durability (2024)'),url:'https://doi.org/10.1016/j.jeurceramsoc.2024.01.100',note:pair('Recent experimental work comparing creep and sustained-peak low-cycle fatigue durability.','Creep ও Sustained-peak Low-cycle Fatigue Durability তুলনা করা সাম্প্রতিক Experimental Research।')},
        {title:pair('Bhatt et al. - Tensile creep and fatigue of SiC/SiC composites under thermal-gradient conditions (2025)','Bhatt et al. - Thermal-gradient Condition-এ SiC/SiC Composite-এর Tensile Creep ও Fatigue (2025)'),url:'https://doi.org/10.1016/j.jeurceramsoc.2024.117154',note:pair('Recent work on creep and fatigue under a thermal gradient, useful when considering non-uniform heating. The tested composite architectures and conditions are specific to that study.','Thermal Gradient-এর মধ্যে Creep ও Fatigue নিয়ে সাম্প্রতিক গবেষণা; অসম তাপের পরিবেশ বোঝার জন্য উপকারী। তবে ব্যবহৃত Composite Architecture ও Test Condition ওই Study-নির্দিষ্ট।')}
      ]
    }
  };

  window.MI360_RA_NICHE_RECOMMENDATIONS = { genericSignalMap, spacecraftHeat };
})();
