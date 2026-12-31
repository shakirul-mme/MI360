/*
  MATERIALS infinity (MI 360)
  Phase 1 foundation. Creator details supplied by the project architect.
  The curriculum course codes and official titles below follow the supplied list.
*/

const CREATOR_PROFILE = {
  name: "MD. SHAKIRUL ISLAM",
  department: "Department of Materials and Metallurgical Engineering",
  university: "Chittagong University of Engineering and Technology (CUET)",
  copyright: "MD. SHAKIRUL ISLAM"
};

const TERMS = [
  {
    level: "LEVEL 1", term: "TERM I", title: "Foundations of Matter", subtitle: "The language of materials begins here.",
    courses: [
      { code: "MME 111", official: "Introduction to Materials Science and Engineering", friendly: "The Secret DNA of Everything" }
    ]
  },
  {
    level: "LEVEL 1", term: "TERM II", title: "Atomic Architecture", subtitle: "How atoms build the world around us.",
    courses: [
      { code: "MME 121", official: "Crystallography and Structure of Materials", friendly: "Atomic Architecture: Nature's 3D Lego" }
    ]
  },
  {
    level: "LEVEL 2", term: "TERM I", title: "Why Materials Behave", subtitle: "Energy, stability and the rules of matter.",
    courses: [
      { code: "MME 211", official: "Thermodynamics of Materials", friendly: "Why Matter Chooses Its Fate" }
    ]
  },
  {
    level: "LEVEL 2", term: "TERM II", title: "Phases, Change and Strength", subtitle: "From equilibrium diagrams to failure behaviour.",
    courses: [
      { code: "MME 223", official: "Phase Diagrams and Transformations", friendly: "The Material's GPS and Recipe Book" },
      { code: "MME 225", official: "Mechanical Behavior of Materials", friendly: "Break It to Make It" }
    ]
  },
  {
    level: "LEVEL 3", term: "TERM I", title: "Making and Modifying Materials", subtitle: "Processing routes shape material performance.",
    courses: [
      { code: "MME 311", official: "Foundry Engineering", friendly: "Liquid Metal Alchemy" },
      { code: "MME 313", official: "Functional Properties of Materials", friendly: "Smart Matter: Light, Charge and Magnetism" },
      { code: "MME 315", official: "Surface Engineering of Materials", friendly: "Armor for the Invisible" },
      { code: "MME 317", official: "Ceramics and Glass Engineering", friendly: "Beyond Pottery: Glass, Ceramics and Extreme Heat" }
    ]
  },
  {
    level: "LEVEL 3", term: "TERM II", title: "Materials in Industry", subtitle: "Polymers, steel, heat treatment and degradation.",
    courses: [
      { code: "MME 321", official: "Polymer Science and Composite Materials", friendly: "From Polymer Chains to Super Composites" },
      { code: "MME 323", official: "Heat Treatment of Metals and Alloys", friendly: "Fire and Ice: Tuning Metal Superpowers" },
      { code: "MME 325", official: "Steel Making Metallurgy", friendly: "Forging the Backbone of Civilization" },
      { code: "MME 327", official: "Corrosion and Degradation of Materials", friendly: "The Silent Battle Against Corrosion" },
      { code: "MME 329", official: "Transport Phenomenon in Materials", friendly: "How Heat, Mass and Fluids Move" }
    ]
  },
  {
    level: "LEVEL 4", term: "TERM I", title: "Seeing and Simulating Materials", subtitle: "Characterization, computation and advanced nanoscale applications.",
    courses: [
      { code: "MME 411", official: "Characterization of Materials", friendly: "CSI Materials: Seeing the Unseen" },
      { code: "MME 413", official: "Metal Joining Technology", friendly: "Fusing Worlds: From Microchips to Ships" },
      { code: "MME 415", official: "Computational Materials Science", friendly: "The Virtual Lab: Simulating Atoms" },
      { code: "MME 461", official: "Nanomaterials for Energy Harvesting", friendly: "Harvesting Power at the Nanoscale", optional: "OPTIONAL I" },
      { code: "MME 463", official: "Nanomaterials for Biomedical Application", friendly: "Healing the Body with Engineered Matter", optional: "OPTIONAL I" },
      { code: "MME 465", official: "Functional Nanomaterials", friendly: "Tiny Giants: Functional Nanomaterials", optional: "OPTIONAL I" }
    ]
  },
  {
    level: "LEVEL 4", term: "TERM II", title: "Engineering the Future", subtitle: "Selection, manufacturing, extreme conditions and sustainability.",
    courses: [
      { code: "MME 421", official: "Metallic Alloys and Materials Selection", friendly: "The Ultimate Engineering Matchmaker" },
      { code: "MME 423", official: "Materials Manufacturing Processes", friendly: "Shaping the Future: From Rolling to 3D Printing" },
      { code: "MME 425", official: "Materials in Extreme Environments", friendly: "Surviving Space, Nuclear and Deep Sea" },
      { code: "MME 471", official: "Nondestructive Evaluation of Materials", friendly: "X-Ray Vision: Finding Hidden Flaws", optional: "OPTIONAL II" },
      { code: "MME 473", official: "Materials Recycling and Environmental Aspect", friendly: "Green Metallurgy: A Circular Future", optional: "OPTIONAL II" },
      { code: "MME 475", official: "Principle and Application of Extractive Metallurgy", friendly: "From Ore to Pure Metal", optional: "OPTIONAL II" }
    ]
  }
];

const officialBN={"MME 111": "ম্যাটেরিয়ালস সায়েন্স ও ইঞ্জিনিয়ারিংয়ের পরিচিতি", "MME 121": "স্ফটিকবিদ্যা ও ম্যাটেরিয়ালসের গঠন", "MME 211": "ম্যাটেরিয়ালসের তাপগতিবিদ্যা", "MME 223": "দশাচিত্র ও দশা রূপান্তর", "MME 225": "ম্যাটেরিয়ালসের যান্ত্রিক আচরণ", "MME 311": "ফাউন্ড্রি ইঞ্জিনিয়ারিং", "MME 313": "ম্যাটেরিয়ালসের কার্যগত ধর্ম", "MME 315": "ম্যাটেরিয়ালসের পৃষ্ঠ প্রকৌশল", "MME 317": "সিরামিক ও কাচ প্রকৌশল", "MME 321": "পলিমার বিজ্ঞান ও কম্পোজিট ম্যাটেরিয়ালস", "MME 323": "ধাতু ও সংকর ধাতুর তাপ প্রক্রিয়াকরণ", "MME 325": "ইস্পাত উৎপাদনের ধাতুবিদ্যা", "MME 327": "ম্যাটেরিয়ালসের ক্ষয় ও অবক্ষয়", "MME 329": "ম্যাটেরিয়ালসে পরিবহন প্রক্রিয়া", "MME 411": "ম্যাটেরিয়ালসের গঠন ও বৈশিষ্ট্য নির্ণয়", "MME 413": "ধাতু সংযোজন প্রযুক্তি", "MME 415": "কম্পিউটেশনাল ম্যাটেরিয়ালস সায়েন্স", "MME 461": "শক্তি আহরণে ন্যানোম্যাটেরিয়ালস", "MME 463": "চিকিৎসাবিজ্ঞানে ন্যানোম্যাটেরিয়ালসের প্রয়োগ", "MME 465": "বিশেষ কাজে ব্যবহৃত ন্যানোম্যাটেরিয়ালস", "MME 421": "সংকর ধাতু ও ম্যাটেরিয়ালস নির্বাচন", "MME 423": "ম্যাটেরিয়ালসের উৎপাদন প্রক্রিয়া", "MME 425": "চরম পরিবেশে ম্যাটেরিয়ালস", "MME 471": "ম্যাটেরিয়ালসের অবিনাশী পরীক্ষা ও মূল্যায়ন", "MME 473": "ম্যাটেরিয়ালসের পুনর্ব্যবহার ও পরিবেশগত প্রভাব", "MME 475": "নিষ্কাশন ধাতুবিদ্যার মূলনীতি ও প্রয়োগ"};
const TERM_TRANSLATIONS_BN=[{"title": "ম্যাটেরিয়ালসের সঙ্গে পরিচয়", "subtitle": "চারপাশের জিনিস কী দিয়ে তৈরি আর কেন সেই ম্যাটেরিয়ালস বেছে নেওয়া হয়েছে, তা দিয়ে শুরু করুন।", "friendly": {"MME 111": "চারপাশের জিনিস কী দিয়ে তৈরি?"}}, {"title": "পরমাণু থেকে স্ফটিক", "subtitle": "পরমাণু কীভাবে সাজানো থাকে আর সেই বিন্যাস কীভাবে পদার্থের ধর্ম বদলায়, তা জানুন।", "friendly": {"MME 121": "স্ফটিকে পরমাণু কীভাবে সাজানো থাকে?"}}, {"title": "তাপ, শক্তি ও সাম্য", "subtitle": "তাপমাত্রা বা চাপ বদলালে কোন অবস্থা স্থিতিশীল থাকে, তার উত্তর খুঁজুন।", "friendly": {"MME 211": "কোন অবস্থায় পদার্থ সবচেয়ে স্থিতিশীল থাকে?"}}, {"title": "গঠন বদলালে আচরণও বদলায়", "subtitle": "ধাতু গরম করলে, ঠান্ডা করলে বা তাতে বল প্রয়োগ করলে ভেতরে কী ঘটে, তা দেখুন।", "friendly": {"MME 223": "তাপমাত্রা বদলালে কোন দশা তৈরি হয়?", "MME 225": "কোনো বস্তু বাঁকে, আবার কোনোটি ভেঙে যায় কেন?"}}, {"title": "গলিত ধাতু থেকে তৈরি পণ্য", "subtitle": "ঢালাই, পৃষ্ঠের সুরক্ষা, সিরামিক ও কাচ তৈরির কৌশল জানুন।", "friendly": {"MME 311": "গলিত ধাতু কীভাবে ছাঁচের আকার নেয়?", "MME 313": "তাপ, আলো ও বিদ্যুতে কীভাবে সাড়া মেলে?", "MME 315": "পাতলা আবরণ কীভাবে সুরক্ষা দেয়?", "MME 317": "মাটি আর বালি থেকে সিরামিক ও কাচ"}}, {"title": "উৎপাদন ও স্থায়িত্ব", "subtitle": "ইস্পাত ও পলিমার তৈরি থেকে ক্ষয় রোধ পর্যন্ত বিভিন্ন প্রক্রিয়ার বিজ্ঞান বুঝুন।", "friendly": {"MME 321": "পলিমারের সঙ্গে তন্তু মেশালে কী বদলায়?", "MME 323": "তাপ দিয়ে ধাতুর ধর্ম বদলানো যায় কীভাবে?", "MME 325": "লোহা থেকে ইস্পাত তৈরি হয় কীভাবে?", "MME 327": "মরিচা ধরে কেন, ক্ষয় ঠেকাব কীভাবে?", "MME 329": "তাপ আর পদার্থ কীভাবে এক স্থান থেকে অন্য স্থানে যায়?"}}, {"title": "পরীক্ষা, বিশ্লেষণ ও সিমুলেশন", "subtitle": "পরীক্ষাগারের পরিমাপ আর কম্পিউটারের মডেল থেকে ম্যাটেরিয়ালস সম্পর্কে কী জানা যায়, তা শিখুন।", "friendly": {"MME 411": "ভেতরের গঠন জানব কীভাবে?", "MME 413": "দুই টুকরো ধাতু কীভাবে জোড়া লাগে?", "MME 415": "কম্পিউটারে পরমাণুর আচরণ দেখা যায় কীভাবে?", "MME 461": "আলো আর তাপ থেকে শক্তি আহরণ", "MME 463": "রোগ নির্ণয় ও চিকিৎসায় অতি ক্ষুদ্র কণার ভূমিকা", "MME 465": "কণা ছোট হলে তার ধর্ম বদলায় কেন?"}}, {"title": "নকশা, উৎপাদন ও পুনর্ব্যবহার", "subtitle": "কাজের পরিবেশ, খরচ ও পরিবেশগত প্রভাব বিবেচনায় নিয়ে ম্যাটেরিয়ালস বাছাই করতে শিখুন।", "friendly": {"MME 421": "কোন কাজে কোন সংকর ধাতু বাছব?", "MME 423": "কাঁচামাল থেকে যন্ত্রাংশ তৈরি হয় কীভাবে?", "MME 425": "প্রচণ্ড তাপ বা শীতেও কীভাবে টিকে থাকা যায়?", "MME 471": "যন্ত্রাংশ অক্ষত রেখেই ত্রুটি খুঁজব কীভাবে?", "MME 473": "ফেলে দেওয়া জিনিস আবার কাজে লাগানো যায় কীভাবে?", "MME 475": "আকরিক থেকে বিশুদ্ধ ধাতু পাওয়ার উপায়"}}];

const I18N = {
  en: {
    navRoadmap: "8-Term Roadmap", navResearch: "Research Arena", navComputational: "Computational Hub", navWorkspace: "Research Workspace", navApparatus: "Apparatus & Lab Decoder", navFun: "Phenomenal", navCreator: "Creator",
    heroEyebrow: "A new perspective on materials science", heroLineOne: "Everything is made", heroLineTwo: "of something.", heroSubtitle: "From the atoms inside a grain of metal to the materials that carry us into space. Discover the science shaping everything around us.", exploreRoadmap: "Explore the roadmap", enterArena: "Enter Research Arena", heroFootnote: "26 materials courses · 8 terms · countless directions", scrollExplore: "SCROLL TO EXPLORE",
    manifestoKicker: "THE BIGGER PICTURE", manifestoTitle: "Materials are the <em>hidden technology</em> behind modern life.", manifestoText: "A phone screen, a solar cell, a hip implant, a turbine blade and a spacecraft heat shield all tell a materials story. MI 360 makes those stories visible, understandable and exciting.", seeWhatMaterialsDo: "See what materials can do", signalOne: "Understand the material", signalTwo: "Explore how it behaves", signalThree: "Discover where research can take you",
    roadmapKicker: "YOUR LEARNING UNIVERSE", roadmapTitle: "Semester <em>Outline</em>", roadmapIntro: "Follow the journey from atomic foundations to advanced engineering, research and real-world applications.", searchPlaceholder: "Search a course or topic", coursesListed: "courses listed", courseNote: "Each course has a short MI 360 title alongside its official syllabus title and code.",
    researchPageTitle: "Research Arena", researchPageIntro: "Your curiosity is the beginning of discovery.", homeResearchTeaserTitle: "More than choosing a topic. <em>Finding your direction.</em>", homeResearchTeaserDesc: "Explore 25 research families, compare 10 methodologies, connect your curiosity with Bangladesh-relevant problem spaces, and build a personal Research Passport with a practical 90-day starting plan.", homeResearchTeaserCta: "Explore the Research Arena", workspaceCardTitle: "Personal Research Workspace", workspaceCardDesc: "Organise projects, literature, notes, experiments, data and computational workflows in your browser.", workspaceCardCta: "Open workspace ↗",
    researchKicker: "THE HEART OF DISCOVERY", researchTitle: "Research <em>Arena</em>", researchIntro: "Materials research does not stop at metals. It connects physics, chemistry, computation, energy, medicine, manufacturing and the environment.", featuredExperience: "FEATURED EXPERIENCE", findYourInterest: "Find your research interest.", findInterestDesc: "You do not need to know the research field yet. Start with what fascinates you. MI 360 will help connect your curiosity to a possible research direction.", startDiscovery: "Start discovery", interestLab: "INTEREST DISCOVERY LAB", noWrongAnswers: "There are no wrong answers.", interestAsideText: "Choose what feels interesting, even if you have never studied it. This first version is a short demo. The full discovery engine will use a much deeper adaptive question pathway.", discoveryProgress: "DISCOVERY PROGRESS", back: "Back", nextQuestion: "Next question", restart: "Start again", viewRoadmap: "Explore related courses",
    researchMapOne: "RESEARCH MAP 01", researchMapTwo: "RESEARCH MAP 02", researchMapThree: "RESEARCH MAP 03", materialsPhysics: "Materials meets Physics", materialsPhysicsText: "Electronic structure, magnetism, optical behaviour, quantum materials and more.", materialsBio: "Materials meets Biology", materialsBioText: "Implants, tissue engineering, biocompatibility, drug delivery and biosensors.", materialsPlanet: "Materials meets the Planet", materialsPlanetText: "Clean energy, water treatment, sustainable processing and circular materials.",
    computationalPageTitle: "Computational Hub", computationalPageIntro: "Explore computational materials science, modelling, simulation and data-driven materials discovery.", computationalKicker: "THE VIRTUAL LAB", computationalTitle: "Computational <em>Hub</em>", computationalIntro: "Study atoms, predict properties and simulate complex systems before stepping into a physical laboratory.", dftDesc: "Explore how electron density calculations help researchers study stability, bonding, electronic structure and material properties.", lammpsDesc: "Model how atoms and molecules move, interact, diffuse and respond to temperature or mechanical loading.", scapsDesc: "Investigate thin-film solar-cell device behaviour by changing layer and operating parameters.", comsolDesc: "Connect heat transfer, fluid flow, stress, electric fields and chemical transport in one model.", computationalNote: "These are different modelling approaches, not interchangeable software. The right tool depends on the physics, length scale, assumptions and research question.",
    apparatusPageTitle: "Apparatus & Lab Decoder", apparatusPageIntro: "A simple guide to the instruments used to prepare, process, test and characterize materials.", apparatusLibraryLead: "Find a laboratory instrument, understand what it is and see what it helps measure.", apparatusCategoryLabel: "Category", apparatusKicker: "INSIDE THE LAB", apparatusTitle: "Apparatus & <em>Lab Decoder</em>", apparatusIntro: "A simple guide to the instruments used to prepare, process, test and characterize materials.", semDesc: "Scan a surface with electrons to reveal morphology, fracture features and microstructural details.", xrdDesc: "Use X-ray diffraction patterns to investigate crystalline phases, structure and lattice information.", utmDesc: "Apply controlled tension or compression and measure how a specimen responds to load.", dscDesc: "Measure heat flow differences to study thermal transitions such as melting and crystallization.", decodeInstrument: "Decode instrument", labDecoderPreview: "LAB DECODER PREVIEW", safetyReminder: "Actual operation requires instrument-specific training, approved procedures and lab supervision.",
    phenomenaKicker: "SCIENCE THAT FEELS LIKE MAGIC", phenomenaTitle: "<em>Phenomenal</em>", phenomenaIntro: "A playful gallery of surprising material behaviours. Every phenomenon begins with a question worth exploring.", shapeMemory: "Shape Memory Alloys", shapeMemoryText: "Can a bent metal remember its original shape? Some alloys can recover a trained form when heated.", aerogel: "Aerogel", aerogelText: "How can a solid be almost unbelievably light? Aerogels combine a porous network with very low density.", superconductivity: "Superconductivity", superconductivityText: "What happens when electrical resistance vanishes and magnetic fields are expelled below a critical condition?", metamaterials: "Metamaterials", metamaterialsText: "Can structure itself create unusual responses to light, sound or mechanical waves?",
    creatorKicker: "THE PERSON BEHIND THE PROJECT", architectRole: "ARCHITECT OF MI 360",
  },
  bn: {
    navRoadmap: "৮-টার্মের রোডম্যাপ", navResearch: "রিসার্চ এরিনা", navComputational: "কম্পিউটেশনাল হাব", navWorkspace: "গবেষণার কর্মপরিসর", navApparatus: "যন্ত্রপাতি ও ল্যাব ডিকোডার", navFun: "ফেনোমেনাল", navCreator: "নির্মাতা",
    heroEyebrow: "ম্যাটেরিয়ালস সায়েন্সকে নতুন চোখে দেখুন", heroLineOne: "সবকিছুই", heroLineTwo: "কিছু না কিছু দিয়ে তৈরি।", heroSubtitle: "ধাতুর একটি দানার ভেতরের পরমাণু থেকে শুরু করে মহাকাশযাত্রা সম্ভব করে তোলা ম্যাটেরিয়ালস পর্যন্ত, আবিষ্কার করুন সেই বিজ্ঞান যা আমাদের চারপাশের সবকিছুকে গড়ে তোলে।", exploreRoadmap: "রোডম্যাপ দেখুন", enterArena: "রিসার্চ এরিনায় যান", heroFootnote: "ম্যাটেরিয়ালস নিয়ে ২৬টি কোর্স · ৮টি টার্ম · অসংখ্য সম্ভাবনা", scrollExplore: "আরও জানতে নিচে নামুন",
    manifestoKicker: "বৃহত্তর প্রেক্ষাপট", manifestoTitle: "আধুনিক জীবনের <em>নেপথ্যের প্রযুক্তি</em> হলো ম্যাটেরিয়ালস।", manifestoText: "ফোনের পর্দা, সৌরকোষ, কৃত্রিম নিতম্বসন্ধি, টারবাইনের ব্লেড আর মহাকাশযানের তাপরক্ষী আবরণ, প্রতিটির পেছনেই আছে ম্যাটেরিয়ালসের একেকটি গল্প। MI 360 সেই গল্পগুলো চোখের সামনে তুলে ধরে সহজ ও আকর্ষণীয়ভাবে।", seeWhatMaterialsDo: "ম্যাটেরিয়ালস দিয়ে কী কী করা যায় দেখুন", signalOne: "ম্যাটেরিয়ালস চিনুন", signalTwo: "এগুলোর আচরণ বুঝুন", signalThree: "গবেষণার সম্ভাবনাগুলো আবিষ্কার করুন",
    roadmapKicker: "আপনার শেখার জগৎ", roadmapTitle: "সেমিস্টার <em>আউটলাইন</em>", roadmapIntro: "পরমাণুর মৌলিক ধারণা থেকে উন্নত ইঞ্জিনিয়ারিং, গবেষণা ও বাস্তব প্রয়োগ পর্যন্ত যাত্রাটি অনুসরণ করুন।", searchPlaceholder: "কোর্স বা বিষয় খুঁজুন", coursesListed: "টি কোর্স", courseNote: "সহজে বোঝার জন্য প্রতিটি কোর্সের একটি পরিচিতিমূলক নাম দিয়েছে MI 360। নিচে সিলেবাসের মূল নাম ও কোড দেওয়া আছে।",
    researchPageTitle: "রিসার্চ এরিনা", researchPageIntro: "আপনার কৌতূহল থেকেই আবিষ্কারের শুরু।", homeResearchTeaserTitle: "শুধু বিষয় বেছে নেওয়া নয়। <em>নিজের গবেষণার দিক খুঁজে পাওয়া।</em>", homeResearchTeaserDesc: "২৫টি গবেষণা পরিবার, ১০টি গবেষণা পদ্ধতি এবং বাংলাদেশের প্রাসঙ্গিক সমস্যা-ক্ষেত্র ঘুরে দেখে ৯০ দিনের প্রাথমিক পরিকল্পনাসহ নিজের Research Passport তৈরি করো।", homeResearchTeaserCta: "Research Arena ঘুরে দেখো", workspaceCardTitle: "Personal Research Workspace", workspaceCardDesc: "Browser-এ Research Project, Literature, Note, Experiment, Data ও Computational Workflow গুছিয়ে রাখো।", workspaceCardCta: "Workspace খোলো ↗",
    researchKicker: "আবিষ্কারের প্রাণকেন্দ্র", researchTitle: "রিসার্চ <em>এরিনা</em>", researchIntro: "ম্যাটেরিয়ালস গবেষণা শুধু ধাতুর মধ্যে সীমাবদ্ধ নয়। এর সঙ্গে যুক্ত পদার্থবিজ্ঞান, রসায়ন, কম্পিউটেশন, শক্তি, চিকিৎসা, উৎপাদন ও পরিবেশ।", featuredExperience: "বিশেষ অভিজ্ঞতা", findYourInterest: "নিজের রিসার্চ আগ্রহ খুঁজুন।", findInterestDesc: "এখনই গবেষণার ক্ষেত্র জানা জরুরি নয়। আপনার কৌতূহল দিয়ে শুরু করুন। MI 360 সেই আগ্রহকে সম্ভাব্য গবেষণার দিকে নিতে সাহায্য করবে।", startDiscovery: "খোঁজা শুরু করুন", interestLab: "আগ্রহ অনুসন্ধান ল্যাব", noWrongAnswers: "এখানে ভুল উত্তর বলে কিছু নেই।", interestAsideText: "যেটি আকর্ষণীয় মনে হয় সেটি বেছে নিন, আগে না পড়ে থাকলেও সমস্যা নেই। এটি প্রাথমিক ডেমো। পূর্ণ সংস্করণে আরও বিস্তৃত ও উত্তরভিত্তিক প্রশ্ন থাকবে।", discoveryProgress: "অনুসন্ধানের অগ্রগতি", back: "পেছনে", nextQuestion: "পরের প্রশ্ন", restart: "আবার শুরু করুন", viewRoadmap: "সম্পর্কিত কোর্স দেখুন",
    researchMapOne: "রিসার্চ ম্যাপ ০১", researchMapTwo: "রিসার্চ ম্যাপ ০২", researchMapThree: "রিসার্চ ম্যাপ ০৩", materialsPhysics: "ম্যাটেরিয়ালস ও পদার্থবিজ্ঞান", materialsPhysicsText: "ইলেকট্রনিক গঠন, চুম্বকত্ব, আলোকীয় আচরণ, কোয়ান্টাম ম্যাটেরিয়ালস এবং আরও অনেক কিছু।", materialsBio: "ম্যাটেরিয়ালস ও জীববিজ্ঞান", materialsBioText: "ইমপ্ল্যান্ট, টিস্যু ইঞ্জিনিয়ারিং, জৈব-সামঞ্জস্য, ওষুধ সরবরাহ ও বায়োসেন্সর।", materialsPlanet: "ম্যাটেরিয়ালস ও পৃথিবী", materialsPlanetText: "পরিচ্ছন্ন শক্তি, পানি পরিশোধন, টেকসই উৎপাদন ও পুনর্ব্যবহারযোগ্য উপাদান।",
    computationalPageTitle: "কম্পিউটেশনাল হাব", computationalPageIntro: "মডেল, সিমুলেশন ও তথ্য বিশ্লেষণের সাহায্যে কীভাবে নতুন ম্যাটেরিয়ালস খুঁজে পাওয়া যায়, জেনে নিন।", computationalKicker: "ভার্চুয়াল ল্যাব", computationalTitle: "কম্পিউটেশনাল <em>হাব</em>", computationalIntro: "বাস্তব ল্যাবে যাওয়ার আগেই পরমাণু বিশ্লেষণ, বৈশিষ্ট্য অনুমান এবং জটিল সিস্টেমের সিমুলেশন করুন।", dftDesc: "ইলেকট্রন ঘনত্বের হিসাব ব্যবহার করে কোনো উপাদানের স্থিতিশীলতা, বন্ধন, ইলেকট্রনিক গঠন ও বৈশিষ্ট্য কীভাবে বিশ্লেষণ করা হয় তা জানুন।", lammpsDesc: "তাপমাত্রা বা যান্ত্রিক বলের প্রভাবে পরমাণু ও অণুর চলাচল, পারস্পরিক ক্রিয়া ও ডিফিউশন মডেল করুন।", scapsDesc: "বিভিন্ন স্তর ও অপারেটিং প্যারামিটার বদলে থিন-ফিল্ম সোলার সেলের আচরণ অনুসন্ধান করুন।", comsolDesc: "একটি মডেলের মধ্যে তাপ সঞ্চালন, তরল প্রবাহ, স্ট্রেস, বৈদ্যুতিক ক্ষেত্র ও রাসায়নিক পরিবহন যুক্ত করুন।", computationalNote: "এগুলো ভিন্ন ধরনের মডেলিং পদ্ধতি, একে অন্যের বিকল্প সফটওয়্যার নয়। কোন টুল ব্যবহার হবে তা নির্ভর করে পদার্থবিজ্ঞান, দৈর্ঘ্যের স্কেল, অনুমান ও গবেষণা প্রশ্নের ওপর।",
    apparatusPageTitle: "যন্ত্রপাতি ও ল্যাব ডিকোডার", apparatusPageIntro: "ম্যাটেরিয়াল প্রস্তুত, প্রক্রিয়াজাত, পরীক্ষা ও বৈশিষ্ট্য নির্ণয়ে ব্যবহৃত যন্ত্রের সহজ পরিচিতি।", apparatusLibraryLead: "ল্যাবের যন্ত্র খুঁজে জানুন - এটি কী এবং কী পরিমাপে সাহায্য করে।", apparatusCategoryLabel: "বিভাগ", apparatusKicker: "ল্যাবের ভেতরে", apparatusTitle: "যন্ত্রপাতি ও <em>ল্যাব ডিকোডার</em>", apparatusIntro: "ম্যাটেরিয়াল প্রস্তুত, প্রক্রিয়াজাত, পরীক্ষা ও বৈশিষ্ট্য নির্ণয়ে ব্যবহৃত যন্ত্রের সহজ পরিচিতি।", semDesc: "ইলেকট্রন দিয়ে পৃষ্ঠ স্ক্যান করে গঠন, ফ্র্যাকচার বৈশিষ্ট্য ও মাইক্রোস্ট্রাকচার দেখা হয়।", xrdDesc: "এক্স-রে ডিফ্র্যাকশন প্যাটার্ন দিয়ে ক্রিস্টালাইন ফেজ, গঠন ও ল্যাটিস সম্পর্কিত তথ্য অনুসন্ধান করা হয়।", utmDesc: "নিয়ন্ত্রিত টান বা চাপ প্রয়োগ করে নমুনা বলের বিপরীতে কীভাবে আচরণ করে তা মাপা হয়।", dscDesc: "তাপ প্রবাহের পার্থক্য মেপে গলন ও ক্রিস্টালাইজেশনের মতো তাপীয় পরিবর্তন বিশ্লেষণ করা হয়।", decodeInstrument: "যন্ত্রটি জানুন", labDecoderPreview: "ল্যাব ডিকোডার প্রিভিউ", safetyReminder: "বাস্তবে যন্ত্র পরিচালনার জন্য নির্দিষ্ট প্রশিক্ষণ, অনুমোদিত পদ্ধতি ও ল্যাব তত্ত্বাবধান প্রয়োজন।",
    phenomenaKicker: "জাদুর মতো মনে হওয়া বিজ্ঞান", phenomenaTitle: "<em>ফেনোমেনাল</em>", phenomenaIntro: "ম্যাটেরিয়ালের চমকপ্রদ আচরণের একটি মজার গ্যালারি। প্রতিটি ঘটনার শুরুতেই আছে অনুসন্ধান করার মতো একটি প্রশ্ন।", shapeMemory: "শেপ মেমোরি অ্যালয়", shapeMemoryText: "বাঁকানো ধাতু কি আগের আকৃতি মনে রাখতে পারে? কিছু অ্যালয় উত্তপ্ত করলে শেখানো আকৃতিতে ফিরে যেতে পারে।", aerogel: "এরোজেল", aerogelText: "কোনো কঠিন বস্তু এত হালকা হয় কীভাবে? এরোজেলে ছিদ্রযুক্ত নেটওয়ার্কের কারণে ঘনত্ব অত্যন্ত কম হতে পারে।", superconductivity: "সুপারকন্ডাক্টিভিটি", superconductivityText: "নির্দিষ্ট অবস্থায় বৈদ্যুতিক রোধ শূন্য হলে এবং চৌম্বক ক্ষেত্র বহিষ্কৃত হলে কী ঘটে?", metamaterials: "মেটাম্যাটেরিয়ালস", metamaterialsText: "কোনো উপাদানের গঠন দিয়েই কি আলো, শব্দ বা যান্ত্রিক তরঙ্গের অস্বাভাবিক আচরণ তৈরি করা সম্ভব?",
    creatorKicker: "এই উদ্যোগের পেছনের মানুষ", architectRole: "MI 360-এর আর্কিটেক্ট",
  }
};

Object.assign(I18N.bn,{
 roadmapIntro:'পরমাণুর মৌলিক ধারণা থেকে শুরু করে প্রকৌশলের উন্নত বিষয়, গবেষণা ও বাস্তব প্রয়োগ পর্যন্ত শেখার ধাপগুলো দেখে নিন।',searchPlaceholder:'কোর্সের নাম, কোড বা বিষয় লিখুন',coursesListed:'টি কোর্স',courseNote:'প্রতিটি কোর্সের বিষয়বস্তু সহজে বোঝাতে প্রথমে একটি পরিচিতিমূলক শিরোনাম দেওয়া হয়েছে। তার নিচে রয়েছে পাঠ্যক্রমে নির্ধারিত নামের বাংলা রূপ।',creatorKicker:'এই উদ্যোগের পেছনের মানুষ',architectRole:'MI 360-এর রূপকার'
});
let currentLanguage = (() => { try { return localStorage.getItem("mi360-language") === "bn" ? "bn" : "en"; } catch (_) { return "en"; } })();
let lastScrollY = window.scrollY;
let scrollDirection = 180;
let isScrollingDown = false;
let hasUserScrolled = false;
let lastScrollEventAt = 0;

function t(key) {
  return (I18N[currentLanguage] && I18N[currentLanguage][key]) || I18N.en[key] || key;
}

function applyLanguage(language) {
  currentLanguage = language === "bn" ? "bn" : "en";
  try { localStorage.setItem("mi360-language", currentLanguage); } catch (_) {}
  document.documentElement.lang = currentLanguage;
  document.body.classList.toggle("lang-bn", currentLanguage === "bn");
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    if(element.closest('.hero-section,.rax-hero') && element.querySelector(':scope > .mi-en + .mi-bn'))return;
    const value = t(element.dataset.i18n);
    if (element.innerHTML===value) return;
    if (value.includes("<em>")) element.innerHTML = value;
    else element.textContent = value;
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    element.placeholder = t(element.dataset.i18nPlaceholder);
  });
  document.querySelector("#languageToggle .lang-en").classList.toggle("active", currentLanguage === "en");
  document.querySelector("#languageToggle .lang-bn").classList.toggle("active", currentLanguage === "bn");
  if (document.body.dataset.page === "computational") {
    document.getElementById("pageIntroTitle").textContent = t("computationalPageTitle");
    document.getElementById("pageIntroText").textContent = t("computationalPageIntro");
  }
  if (document.body.dataset.page === "apparatus" && !document.querySelector("#pageIntroTitle .mi-en")) {
    const title122=document.getElementById("pageIntroTitle");
    if(currentLanguage==="en")title122.replaceChildren("Apparatus &", document.createElement("br"),"Lab Decoder");
    else title122.textContent=t("apparatusPageTitle");
    document.getElementById("pageIntroText").textContent = t("apparatusPageIntro");
  }
  const extraTitles={
    creator:[["Creator","নির্মাতা"],["The person and purpose behind MATERIALS infinity.","ম্যাটেরিয়ালস ইনফিনিটির নির্মাতা ও তাঁর উদ্দেশ্য সম্পর্কে জানুন।"]],
    phenomena:[["Phenomenal","ফেনোমেনাল"],["Explore remarkable material behaviours, unexpected properties and the science behind extraordinary applications.","চমকপ্রদ উপাদান, অপ্রত্যাশিত বৈশিষ্ট্য ও তার ব্যবহারের পেছনের বিজ্ঞান জেনে নিন।"]]
  }[document.body.dataset.page];
  if(extraTitles){
    document.getElementById("pageIntroTitle").textContent=extraTitles[0][currentLanguage==="bn"?1:0];
    document.getElementById("pageIntroText").textContent=extraTitles[1][currentLanguage==="bn"?1:0];
  }
  const page=document.body.dataset.page;
  const names={roadmap:'৮-টার্মের রোডম্যাপ','materials-impact':'ম্যাটেরিয়ালস প্রভাব',research:'রিসার্চ এরিনা',computational:'কম্পিউটেশনাল হাব',apparatus:'যন্ত্রপাতি ও ল্যাব ডিকোডার',phenomena:'ফেনোমেনাল',creator:'নির্মাতা'};
  if(names[page]){
    const bn=currentLanguage==='bn';
    if(page!=='creator')document.getElementById('pageIntroKicker').textContent='MI 360 / '+(bn?names[page]:page.toUpperCase());
    document.title=(page==='materials-impact'?'There is no Engineering without Materials':(bn?names[page]:(page==='roadmap'?'8-Term Roadmap':(document.querySelector('#pageIntroTitle .mi-en')||document.getElementById('pageIntroTitle')).textContent)))+' | MATERIALS infinity';
  }
  if(page==='creator')document.getElementById('pageIntroKicker').textContent=currentLanguage==='bn'?'MI 360 / এমআই ৩৬০-এর স্বপ্নদ্রষ্টা':'MI 360 / The Dreamer of MI 360';
  if(page==='creator'||page==='roadmap'){
    const bn=currentLanguage==='bn';
    const title=document.getElementById('pageIntroTitle'),desc=document.getElementById('pageIntroText')
    if(page==='roadmap'){
      if(!title.querySelector('.rm-en'))title.textContent=bn?'৮-টার্মের রোডম্যাপ':'8-Term Roadmap'
      if(!desc.querySelector('.rm-en'))desc.textContent=bn?'আটটি টার্মে কীভাবে ম্যাটেরিয়ালস সায়েন্সের মৌলিক ধারণা থেকে ম্যাটেরিয়ালস ইঞ্জিনিয়ারিংয়ের উন্নত পর্যায়ে পৌঁছাবেন, তা দেখে নিন।':'Explore the eight-term journey from the foundations of materials science to advanced materials engineering.'
    }else if(bn)desc.textContent='ম্যাটেরিয়ালস ইনফিনিটির নির্মাতা ও তাঁর উদ্দেশ্য সম্পর্কে জানুন।'
    document.title=(title.querySelector(bn?'.rm-bn':'.rm-en')||title).textContent+' | MATERIALS infinity'
    for(const [selector,value] of Object.entries({
      '.creator-name':'মো. শাকিরুল ইসলাম','.creator-dept':'ম্যাটেরিয়ালস অ্যান্ড মেটালার্জিক্যাল ইঞ্জিনিয়ারিং বিভাগ','.creator-university,.thanks-university':'চট্টগ্রাম প্রকৌশল ও প্রযুক্তি বিশ্ববিদ্যালয় (চুয়েট)','.thanks-copy h3':'কৃতজ্ঞতা ও বিশেষ ধন্যবাদ','.thanks-name':'মো. সাইফ হাসান','.thanks-role':'প্রভাষক, ম্যাটেরিয়ালস অ্যান্ড মেটালার্জিক্যাল ইঞ্জিনিয়ারিং বিভাগ','.super110 .caption110 .mi-bn':'MI 360-এর তত্ত্বাবধায়ক'
    }))document.querySelectorAll(selector).forEach(e=>{e.dataset.en112??=e.textContent;e.textContent=bn?value:e.dataset.en112})
    document.querySelectorAll('.creator-socials a,.thanks-socials a').forEach(a=>{
      const en=a.dataset.social112??=a.title
      const label=bn?({'Gmail':'জিমেইল','LinkedIn':'লিংকডইন','Facebook':'ফেসবুক','Google Scholar':'গুগল স্কলার','GitHub':'গিটহাব'}[en]||en):en
      a.title=label;a.setAttribute('aria-label',label);a.querySelector('span').textContent=label
    })
    for(const [sel,key,val] of [['#creatorPhoto','alt','মো. শাকিরুল ইসলামের ছবি'],['.thanks-portrait','alt','মো. সাইফ হাসানের ছবি'],['.hero1101','aria-label','বইটি আবার খুলুন'],['.creator-socials','aria-label','নির্মাতার সঙ্গে যোগাযোগ'],['.thanks-portrait-placeholder','aria-label','ছবির স্থান'],['.creator-thanks','aria-label','মো. সাইফ হাসানের প্রতি কৃতজ্ঞতা'],['.thanks-socials','aria-label','মো. সাইফ হাসানের সঙ্গে যোগাযোগ']]){
      const e=document.querySelector(sel);if(e){e.dataset.english112??=e.getAttribute(key);e.setAttribute(key,bn?val:e.dataset.english112)}
    }
  }
  renderTerms(document.getElementById("courseSearch")?.value);

  window.dispatchEvent(new CustomEvent("mi360:language-change", { detail: { language: currentLanguage } }));
}

const topicIndex=JSON.parse(document.getElementById('miTopics')?.textContent||'{}');
function renderTerms(searchTerm = "") {
  const grid = document.getElementById("termGrid");
  if (!grid) return;
  const bn=currentLanguage==="bn";
  const digits=n=>bn?String(n).replace(/[0-9]/g,d=>"০১২৩৪৫৬৭৮৯"[d]):String(n);
  const normalize=s=>s.normalize('NFC').toLowerCase().replace(/[০-৯]/g,c=>String(c.charCodeAt(0)-0x9e6)).replace(/[‌‍]/g,'').replace(/[\u2013-]/g,' ').trim().replace(/\s+/g,' ');
  const query=normalize(searchTerm).replace(/^mme\s*(\d+)/,'mme $1');
  const topicMatches=new Map();
  document.getElementById('courseSearch').setAttribute('aria-label',t('searchPlaceholder'));
  let totalVisible = 0;
  grid.innerHTML = "";
  TERMS.forEach((term, index) => {
    const termTranslation = TERM_TRANSLATIONS_BN[index];
    const matches = term.courses.filter((course) => {
      const haystack = `${officialBN[course.code]} ${course.code} ${course.official} ${course.friendly} ${term.title} ${termTranslation.title} ${termTranslation.friendly[course.code] || ""}`.toLowerCase();
      if(!query)return true;
      const matched=(topicIndex[course.code]||[]).filter(pair=>pair.some(title=>normalize(title).includes(query)));
      if(matched.length)topicMatches.set(course.code,matched);
      return matched.length>0 || normalize(haystack).includes(query);
    });
    if (query && matches.length === 0) return;
    totalVisible += matches.length;
    const card = document.createElement("article");
    card.className = "term-card";
    const header = document.createElement("div");
    header.className = "term-card-head";
    const level = document.createElement("span");
    level.className = "term-level";
    level.textContent = bn ? 'লেভেল '+digits(Math.floor(index/2)+1)+' / টার্ম '+digits(index%2+1) : `${term.level} / ${term.term}`;
    const number = document.createElement("span");
    number.className = "term-number";
    number.textContent = digits(String(index + 1).padStart(2, "0"));
    header.append(level, number);
    const title = document.createElement("h3");
    title.className = "term-name";
    title.textContent = currentLanguage === "bn" ? termTranslation.title : term.title;
    const subtitle = document.createElement("p");
    subtitle.className = "term-subtitle";
    subtitle.textContent = currentLanguage === "bn" ? termTranslation.subtitle : term.subtitle;
    const list = document.createElement("div");
    list.className = "course-list";
    matches.forEach((course) => {
      const item = document.createElement("a");
      item.className = "course-item course-item-link";
      item.href = course.code === "MME 111" ? "mme111.html" : `course.html?code=${encodeURIComponent(course.code)}`;
      item.setAttribute("aria-label", `${course.code}: ${course.official}. Open course map.`);
      const code = document.createElement("span");
      code.className = "course-code";
      code.textContent = course.code;
      const friendly = document.createElement("strong");
      friendly.className = "course-friendly";
      friendly.textContent = currentLanguage === "bn" ? (termTranslation.friendly[course.code] || course.friendly) : course.friendly;
      const official = document.createElement("span");
      official.className = "course-official";
      official.textContent = bn ? officialBN[course.code] : course.official;
      item.append(code, friendly, official);
      const matches=topicMatches.get(course.code);
      if(matches){
        const line=document.createElement('span');
        line.className='course-official mi-topic-results';
        line.textContent=(bn?'বিষয় · ':'Topics · ')+matches.map(pair=>pair[bn?1:0]).join(' · ');
        item.append(line);
      }
      item.setAttribute('aria-label',[course.code,friendly.textContent,official.textContent,item.querySelector('.mi-topic-results')?.textContent,bn?'কোর্স দেখুন':'Open course'].filter(Boolean).join('. '));
      if (course.optional) {
        const badge = document.createElement("span");
        badge.className = "course-badge";
        badge.textContent = bn ? (course.optional==='OPTIONAL I'?'ঐচ্ছিক ১':'ঐচ্ছিক ২') : course.optional;
        item.append(badge);
      }
      list.append(item);
    });
    card.append(header, title, subtitle, list);
    grid.append(card);
  });
  document.getElementById("courseCount").textContent = digits(totalVisible);
  if (totalVisible === 0) {
    const empty = document.createElement("p");
    empty.className = "editorial-note";
    empty.textContent = currentLanguage === "bn" ? "কোনো কোর্স পাওয়া যায়নি। অন্য শব্দ দিয়ে খুঁজুন।" : "No courses found. Try another search term.";
    grid.append(empty);
  }
}

function setupScrollEffects() {
  const progress = document.getElementById("scrollProgress");
  const rocket = document.getElementById("scrollRocket");
  const backTop = document.getElementById("backToTop");
  const update = () => {
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const progressValue = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    progress.style.width = `${progressValue * 100}%`;
    const rocketTravel = Math.max(0, window.innerHeight - 92);
    const rocketY = 12 + progressValue * rocketTravel;
    rocket.style.transform = `translateY(${rocketY}px) rotate(${scrollDirection}deg)`;
    backTop.classList.toggle("visible", window.scrollY > 500);
  };
  window.addEventListener("scroll", () => {
    const currentScroll = window.scrollY;
    if (Math.abs(currentScroll - lastScrollY) > 1) {
      isScrollingDown = currentScroll > lastScrollY;
      hasUserScrolled = true;
      lastScrollEventAt = performance.now();
      scrollDirection = isScrollingDown ? 180 : 0;
    }
    lastScrollY = currentScroll;
    update();
  }, { passive: true });
  window.addEventListener("resize", update);
  update();
}

function setupCreatorReveal() {
  const creator = document.getElementById("creator");
  if (!creator) return;
  const reveal = () => creator.classList.add("revealed");
  const isDedicatedCreatorPage = document.body.dataset.page === "creator";

  const photo = document.getElementById("creatorPhoto");
  const fallback = document.getElementById("photoFallback");
  if (photo && isDedicatedCreatorPage) {
    const thanks = document.querySelector('img.thanks-portrait[data-portrait]');
    if (thanks) { thanks.hidden = false; thanks.src = thanks.dataset.portrait; }
    const showPhoto = () => {
      if (photo.naturalWidth > 0) {
        photo.hidden = false;
        photo.classList.add("loaded");
        if (fallback) fallback.hidden = true;
      } else {
        photo.hidden = true;
        if (fallback) fallback.hidden = false;
      }
    };
    photo.addEventListener("load", showPhoto);
    photo.addEventListener("error", () => {
      photo.hidden = true;
      if (fallback) fallback.hidden = false;
    });
    if (photo.complete) showPhoto();
  } else if (photo) {
    const showHomepagePhoto = () => {
      if (photo.naturalWidth > 0) photo.classList.add("loaded");
      else if (fallback) fallback.hidden = false;
    };
    photo.addEventListener("load", showHomepagePhoto, { once: true });
    if (photo.complete) showHomepagePhoto();
  }

  if (isDedicatedCreatorPage) {
    // Reveal after the first paint so the profile's staggered transitions run
    // on both direct visits and navigation from another MI 360 page.
    creator.classList.add("creator-page-entry");
    reveal();
    return;
  }

  const onScroll = () => {
    if (!isScrollingDown || !hasUserScrolled) return;
    const rect = creator.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.88 && rect.bottom > 0) {
      reveal();
      window.removeEventListener("scroll", onScroll);
    }
  };
  window.addEventListener("scroll", onScroll, { passive: true });
}

function applyCreatorProfile() {
  document.querySelectorAll('[data-profile="name"]').forEach((element) => { element.textContent = CREATOR_PROFILE.name; });
  document.querySelectorAll('[data-profile="department"]').forEach((element) => { element.textContent = CREATOR_PROFILE.department; });
  document.querySelectorAll('[data-profile="university"]').forEach((element) => { element.textContent = CREATOR_PROFILE.university; });
  document.querySelectorAll('[data-profile="copyright"]').forEach((element) => { element.textContent = CREATOR_PROFILE.copyright; });
}

function setupPageRouting() {
  const page = document.body.dataset.page;
  const legacy=new URLSearchParams(location.search).get('page');
  if(!page && ['roadmap','research','computational','apparatus','phenomena','creator','phenomenon-detail','phenomenon-group'].includes(legacy)){
    const url=new URL(legacy+'.html',location.href);
    url.search=location.search;url.searchParams.delete('page');url.hash=location.hash;location.replace(url);return;
  }
  const validPages = {
    roadmap: ["8-Term Roadmap", "Explore the eight-term journey from the foundations of materials science to advanced materials engineering."],
    research: [t("researchPageTitle"), t("researchPageIntro")],
    computational: [t("computationalPageTitle"), t("computationalPageIntro")],
    apparatus: [t("apparatusPageTitle"), t("apparatusPageIntro")],
    phenomena: ["Phenomenal", "Explore remarkable material behaviours, unexpected properties and the science behind extraordinary applications."],
    "phenomenon-detail": ["Phenomenon Explorer", "Understand surprising material behaviours through concise explanations."],
    "phenomenon-group": ["Phenomena Collection", "Explore the phenomena in this scientific scope."],
    creator: ["Creator", "The person and purpose behind MATERIALS infinity."]
  };
  if (!page || !validPages[page] || ["roadmap","research","computational","apparatus","creator","phenomena"].includes(page)) return;
  document.body.dataset.page = page;
  const [title, description] = validPages[page];
  document.getElementById("pageIntroTitle").textContent = title;
  document.getElementById("pageIntroText").textContent = description;
  document.getElementById("pageIntroKicker").textContent = `MI 360 / ${page.toUpperCase()}`;
  document.title = `${title} | MATERIALS infinity`;

}

function setupAtomHover() {
  const atom = document.querySelector(".atom-art");
  if (!atom) return;
  const motions = atom.querySelectorAll("animateMotion");
  const normal = ["15s", "18s", "21s"];
  const fast = ["3.2s", "3.8s", "4.4s"];
  atom.addEventListener("pointerenter", () => motions.forEach((motion, index) => motion.setAttribute("dur", fast[index])));
  atom.addEventListener("pointerleave", () => motions.forEach((motion, index) => motion.setAttribute("dur", normal[index])));
  atom.addEventListener("focusin", () => motions.forEach((motion, index) => motion.setAttribute("dur", fast[index])));
  atom.addEventListener("focusout", () => motions.forEach((motion, index) => motion.setAttribute("dur", normal[index])));
}


function init() {
  setupPageRouting();
  applyCreatorProfile();
  setupAtomHover();


  setupScrollEffects();

  setupCreatorReveal();



  applyLanguage(currentLanguage);
  if (document.getElementById("currentYear")) document.getElementById("currentYear").textContent = "2026";

  document.getElementById("languageToggle").addEventListener("click", () => {
    const nextLanguage = currentLanguage === "en" ? "bn" : "en";
    applyLanguage(nextLanguage);
  });
  document.getElementById("courseSearch")?.addEventListener("input", (event) => renderTerms(event.target.value));
  document.getElementById("backToTop").addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));


}

if(document.readyState!=="loading" && ["creator","roadmap"].includes(document.body.dataset.page))init();
else document.addEventListener("DOMContentLoaded",init,{once:true});
