(() => {
  const $ = (id) => document.getElementById(id);
  const K_B = 8.617333262e-5; // Boltzmann constant in eV/K
  const NAVOGADRO = 6.02214076e23;
  const langButton = $('miLanguageToggle');
  let language = 'en';
  try { language = localStorage.getItem('mi360-language') === 'bn' ? 'bn' : 'en'; } catch (_) {}

  const translations = {
    en: {
      correct: 'Exactly. Material behaviour is linked to composition, atomic bonding, crystal structure, defects and processing. This course gives you the foundation to explain why different materials behave differently.',
      wrong: 'Not quite. Shape and appearance matter in design, but the response of a material is strongly controlled by its composition, atomic bonding, structure, defects and deformation mechanisms.',
      moduleDone: 'Mark module as explored', moduleUndone: 'Mark module as not explored',
      family: {
        metals: 'Metals and alloys are widely used for frames, tools, wires and machines because their electrons support electrical and thermal conduction, while many metallic structures allow plastic deformation.',
        ceramics: 'Ceramics and glasses are used for tiles, refractories, windows, insulators and cutting tools. Strong ionic or covalent bonds often give high hardness and heat resistance, while limited plastic deformation can make many ceramics brittle.',
        polymers: 'Polymers are made from long molecular chains. Their low density, flexibility and processability make them useful in packaging, pipes, coatings, medical devices and lightweight components.',
        composites: 'Composites combine a matrix with a reinforcement. The combination can deliver a useful balance of stiffness, strength, density, wear resistance or thermal behaviour.',
        semiconductors: 'Semiconductors have electrical behaviour that can be controlled by doping, temperature, light and electric fields. They are essential to diodes, transistors, sensors and solar cells.',
        advanced: 'Advanced materials are designed for demanding or specialized functions. Examples include biomaterials, shape-memory alloys, high-entropy alloys, nanomaterials, smart materials and materials for extreme environments.'
      },
      mission: {
        aircraft: 'Aircraft structures often use aluminium alloys, titanium alloys or fibre composites. The choice balances density, strength, fatigue, temperature, cost and manufacturing.',
        window: 'A window needs optical transparency, weather resistance and adequate mechanical strength. Glass is common; transparent polymers can be selected when low weight or impact resistance is important.',
        wire: 'Electrical cables commonly use copper or aluminium because they combine high electrical conductivity with practical ductility and manufacturability. Insulation is selected separately.',
        implant: 'A hip implant needs biocompatibility, corrosion resistance, wear resistance and suitable mechanical behaviour. Titanium alloys, cobalt-chromium alloys and selected ceramics are used in different components.',
        solar: 'A solar cell uses a semiconductor absorber and carefully designed interfaces and contacts. Silicon dominates commercial photovoltaics, while perovskites and tandem structures are active research areas.'
      }
    },
    bn: {
      correct: 'ঠিক। উপাদানের আচরণ composition, atomic bonding, crystal structure, defects এবং processing-এর সঙ্গে সম্পর্কিত। ভিন্ন উপাদান কেন ভিন্ন আচরণ করে, এই কোর্স তার ভিত্তি তৈরি করে।',
      wrong: 'পুরোপুরি ঠিক নয়। Design-এর ক্ষেত্রে আকৃতি ও চেহারা গুরুত্বপূর্ণ, তবে material-এর আচরণ মূলত composition, atomic bonding, structure, defects এবং deformation mechanism দ্বারা নিয়ন্ত্রিত হয়।',
      moduleDone: 'মডিউলটি দেখা হয়েছে হিসেবে চিহ্নিত করুন', moduleUndone: 'দেখা হয়নি হিসেবে চিহ্নিত করুন',
      family: {
        metals: 'ধাতু ও alloy frame, tool, wire ও machine-এ ব্যবহৃত হয়। এদের mobile electron বিদ্যুৎ ও তাপ পরিবহনে সাহায্য করে এবং অনেক metallic structure plastic deformation সম্ভব করে।',
        ceramics: 'Ceramic ও glass tile, refractory, window, insulator এবং cutting tool-এ ব্যবহৃত হয়। শক্ত ionic বা covalent bond এগুলোকে কঠিন ও তাপসহনশীল করতে পারে, তবে plastic deformation সীমিত হওয়ায় অনেক ceramic ভঙ্গুর।',
        polymers: 'Polymer দীর্ঘ molecular chain দিয়ে গঠিত। কম density, নমনীয়তা ও সহজ processing-এর কারণে packaging, pipe, coating, medical device এবং lightweight component-এ ব্যবহৃত হয়।',
        composites: 'Composite-এ matrix-এর সঙ্গে reinforcement যুক্ত থাকে। এর ফলে stiffness, strength, density, wear resistance বা thermal behaviour-এর কাঙ্ক্ষিত সমন্বয় পাওয়া যায়।',
        semiconductors: 'Doping, temperature, light ও electric field দিয়ে semiconductor-এর electrical behaviour নিয়ন্ত্রণ করা যায়। Diode, transistor, sensor ও solar cell-এ এগুলো অপরিহার্য।',
        advanced: 'Advanced materials বিশেষ বা কঠিন পরিবেশে নির্দিষ্ট কাজের জন্য ডিজাইন করা হয়। উদাহরণ: biomaterial, shape-memory alloy, high-entropy alloy, nanomaterial, smart material এবং extreme-environment material।'
      },
      mission: {
        aircraft: 'Aircraft structure-এ aluminium alloy, titanium alloy বা fibre composite ব্যবহৃত হতে পারে। নির্বাচন করতে density, strength, fatigue, temperature, cost এবং manufacturing বিবেচনা করতে হয়।',
        window: 'Window-এর জন্য optical transparency, আবহাওয়া সহনশীলতা ও যথেষ্ট mechanical strength দরকার। সাধারণত glass ব্যবহৃত হয়; কম ওজন বা impact resistance জরুরি হলে transparent polymer বিবেচনা করা যায়।',
        wire: 'Electrical cable-এ copper বা aluminium ব্যবহৃত হয়, কারণ এদের electrical conductivity বেশি এবং practical ductility ও manufacturing সুবিধা আছে। Insulation আলাদাভাবে নির্বাচন করা হয়।',
        implant: 'Hip implant-এর জন্য biocompatibility, corrosion resistance, wear resistance এবং উপযুক্ত mechanical behaviour প্রয়োজন। বিভিন্ন অংশে titanium alloy, cobalt-chromium alloy ও কিছু ceramic ব্যবহৃত হয়।',
        solar: 'Solar cell-এ semiconductor absorber, interface এবং electrical contact থাকে। Commercial photovoltaics-এ silicon প্রধান, আর perovskite ও tandem structure সক্রিয় গবেষণার ক্ষেত্র।'
      }
    }
  };

  Object.assign(translations.bn,{
    correct:'ঠিক বলেছেন। পরমাণুর বিন্যাস, বন্ধন ও বিকৃতির প্রক্রিয়া আলাদা বলেই বস্তুগুলোর আচরণ ভিন্ন।',
    wrong:'আবার ভাবুন। শুধু বাইরের আকৃতি নয়, ভেতরে পরমাণু কীভাবে যুক্ত আছে সেটিও গুরুত্বপূর্ণ।',
    family:{metals:'ধাতু ও সংকর ধাতু দিয়ে কাঠামো, যন্ত্রপাতি ও তার তৈরি হয়। মুক্ত ইলেকট্রন তাপ ও বিদ্যুৎ পরিবহনে সাহায্য করে।',ceramics:'সিরামিক ও কাচ দিয়ে টালি, তাপসহ আস্তরণ, জানালা ও অন্তরক তৈরি হয়। এগুলো সাধারণত কঠিন হলেও আঘাতে ভাঙতে পারে।',polymers:'পলিমার দীর্ঘ আণবিক শৃঙ্খলে গঠিত। কম ঘনত্ব ও সহজে আকার দেওয়ার সুবিধার জন্য মোড়ক ও নানা যন্ত্রাংশে ব্যবহৃত হয়।',composites:'কম্পোজিটে ধারক দশার সঙ্গে আঁশ বা কণা যোগ করে ওজনের তুলনায় বেশি শক্তি ও দৃঢ়তা পাওয়া যায়।',semiconductors:'অল্প পরিমাণে অন্য মৌল যোগ করে কিংবা আলো, তাপ ও বৈদ্যুতিক ক্ষেত্রের সাহায্যে অর্ধপরিবাহীর পরিবাহিতা নিয়ন্ত্রণ করা যায়।',advanced:'বিশেষ চাহিদা মেটাতে উন্নত ম্যাটেরিয়ালস তৈরি করা হয়। যেমন উচ্চ তাপমাত্রায় শক্তি ধরে রাখা বা দেহের সঙ্গে মানিয়ে নেওয়া।'},
    mission:{aircraft:'বিমানে অ্যালুমিনিয়াম ও টাইটানিয়ামের সংকর ধাতু এবং আঁশযুক্ত কম্পোজিট ব্যবহৃত হয়। ওজন, শক্তি, বারবার ভার নেওয়ার ক্ষমতা, তাপমাত্রা ও খরচ মিলিয়ে সিদ্ধান্ত নিতে হয়।',window:'জানালায় আলো প্রবেশের পাশাপাশি আবহাওয়া ও আঘাত সহ্য করার ক্ষমতাও দরকার। তাই কাচের ধরন ও পুরুত্ব গুরুত্বপূর্ণ।',wire:'তামা ও অ্যালুমিনিয়াম ভালো বিদ্যুৎ পরিবহন করে এবং সহজে তারে পরিণত করা যায়। বাইরের আবরণে ব্যবহৃত হয় অন্তরক।',implant:'কৃত্রিম নিতম্বের জোড়কে দেহের সঙ্গে মানিয়ে নিতে হয়। ক্ষয়, ঘর্ষণ ও বারবার ভার বহনের ক্ষমতাও যাচাই করা হয়।',solar:'সৌরকোষে অর্ধপরিবাহী আলো শোষণ করে। উৎপন্ন আধান সংগ্রহের জন্য উপযুক্ত সংযোগতল ও বিদ্যুৎ পরিবাহী অংশ দরকার।'}
  })
  const localized117=[]
  for(const [tag,items] of Object.entries({"h1": ["চারপাশের জিনিস কী দিয়ে তৈরি?"], "h2": ["সিরামিকের কাপ ভাঙে, ধাতব চামচ বাঁকে আর রাবার প্রসারিত হয় কেন?", "সাতটি বিষয় ধরে ম্যাটেরিয়ালস সায়েন্সের পরিচয়", "যুগে যুগে ম্যাটেরিয়ালসের ব্যবহার", "পরমাণু কীভাবে সাজানো থাকে", "স্ফটিকের ত্রুটি ও তার প্রভাব", "দশা বদলায় কেন", "বাইরের প্রভাবে পদার্থের সাড়া", "শক্তি বাড়ানোর উপায়", "একাধিক পদার্থের সমন্বয়ে নতুন সম্ভাবনা", "গবেষণার নতুন দিগন্ত", "এরপর কী শিখবেন?"], "h3": ["টিকে থাকার প্রয়োজন থেকে সূক্ষ্ম প্রকৌশল", "ম্যাটেরিয়ালসের বিভিন্ন শ্রেণি", "কী তৈরি করতে চান?", "পরমাণু থেকে শুরু করি", "প্রাথমিক বন্ধন", "গৌণ বন্ধন", "স্ফটিক ও অস্ফটিক কঠিন পদার্থ", "স্ফটিকের ঘনত্ব নির্ণয়", "স্ফটিকের দিক ও তল", "ছেদদূরত্ব থেকে মিলার সূচক নির্ণয়", "বিন্দু ত্রুটি", "রেখা ত্রুটি", "তলীয় ত্রুটি", "ত্রুটি কেন গুরুত্বপূর্ণ", "প্রথমে কয়েকটি পরিভাষা", "L ↔ L + α ↔ α", "L → α + β", "γ → α + β", "L + α → β", "দুই উপাদানের সরল ইউটেকটিক দশাচিত্র", "দুই দশার অঞ্চল কীভাবে পড়বেন", "বল প্রয়োগে পদার্থের সাড়া", "পৃষ্ঠে চাপ দিলে কত সহজে দাগ পড়ে?", "ভাঙার আগে কত শক্তি শোষণ করা যায়?", "বারবার ভার প্রয়োগে ক্লান্তি", "সময়ের সঙ্গে ধীর বিকৃতির রেখাচিত্র", "বৈদ্যুতিক ধর্ম", "রোধকতা ও মাত্রা থেকে রোধ নির্ণয়", "অতিপরিবাহিতা", "তাপীয় ধর্ম", "এক দিকে তাপ পরিবহন", "আলোকীয় ধর্ম", "পদার্থের ধর্ম ও বাস্তব কর্মক্ষমতার পার্থক্য", "দানার সীমানা বাড়ানো", "দ্রবীভূত পরমাণু", "রেখা ত্রুটির সংখ্যা বাড়ানো", "সূক্ষ্ম কণা", "কঠোরতা বাড়ানোর আরও উপায়", "ধারক দশা ও শক্তিবর্ধক অংশ", "পলিমারভিত্তিক কম্পোজিট", "ধাতুভিত্তিক কম্পোজিট", "সিরামিকভিত্তিক কম্পোজিট", "কার্বন দিয়ে শক্ত করা কার্বন", "সূক্ষ্ম কণা ছড়িয়ে শক্তিবৃদ্ধি", "মিশ্রণের নিয়মে দৈর্ঘ্য বরাবর স্থিতিস্থাপকতার গুণাঙ্ক", "আঁশযুক্ত কম্পোজিট তৈরির পদ্ধতি", "উচ্চ এনট্রপির বিশেষ সংকর ধাতু", "পরিবেশবান্ধব প্রাকৃতিক আঁশের কম্পোজিট", "পেরোভস্কাইটের স্থিতিশীল অসম সংযোগ", "ম্যাটেরিয়ালসের তথ্যবিশ্লেষণ"], "p": {"0": "ম্যাটেরিয়ালস সায়েন্স ও ইঞ্জিনিয়ারিংয়ের পরিচিতি", "8": "একই কাজের জন্য একাধিক পদার্থ বেছে নেওয়া যায়। ব্যবহারের পরিবেশ বদলালে কোনটি উপযুক্ত তা-ও বদলায়।", "11": "পরমাণুর কেন্দ্রে প্রোটন ও নিউট্রন থাকে। কেন্দ্রের চারপাশে ইলেকট্রন বিভিন্ন শক্তিস্তরে থাকে। বাইরের স্তরের ইলেকট্রনই প্রধানত রাসায়নিক বন্ধনে অংশ নেয়।", "12": "আয়নিক বন্ধনে ইলেকট্রন স্থানান্তরের পর বিপরীত আধানযুক্ত আয়ন পরস্পরকে আকর্ষণ করে।", "13": "সমযোজী বন্ধনে পরমাণু ইলেকট্রন ভাগ করে নেয়। এ বন্ধন সাধারণত নির্দিষ্ট দিকে গড়ে ওঠে।", "14": "ধাতব বন্ধনে ধনাত্মক আয়নগুলোর মধ্যে ইলেকট্রন চলাচল করতে পারে। এ কারণেই ধাতু সাধারণত ভালো বিদ্যুৎ পরিবহন করে।", "15": "স্থায়ী বা ক্ষণিকের বৈদ্যুতিক মেরুত্ব থেকে ভ্যান ডার ওয়ালস আকর্ষণ সৃষ্টি হয়।", "16": "হাইড্রোজেন বন্ধন অপেক্ষাকৃত প্রবল ও দিকনির্ভর। অক্সিজেন, নাইট্রোজেন বা ফ্লোরিনের সঙ্গে যুক্ত হাইড্রোজেন এ বন্ধন গড়তে পারে।", "17": "পলিমারের শৃঙ্খল, পানি ও জৈব অণুর আচরণ বুঝতে এই অপেক্ষাকৃত দুর্বল আকর্ষণগুলো গুরুত্বপূর্ণ।", "18": "স্ফটিকে বহু দূর পর্যন্ত পরমাণুর বিন্যাসের পুনরাবৃত্তি দেখা যায়। কাচের মতো অস্ফটিক পদার্থে কাছাকাছি কিছু শৃঙ্খলা থাকলেও দীর্ঘ পরিসরে এমন পুনরাবৃত্তি নেই।", "19": "একটি প্রচলিত একক কোষে যতটুকু ভর আছে তাকে কোষের আয়তন দিয়ে ভাগ করে ঘনত্ব নির্ণয় করুন।", "21": "এখানে ত্রুটিমুক্ত, সম্পূর্ণ পূর্ণ কোষ ধরা হয়েছে। বাস্তবে শূন্যস্থান, ছিদ্র ও অপদ্রব্যের কারণে ঘনত্ব বদলাতে পারে।", "22": "মিলার সূচক দিয়ে স্ফটিকতলের অভিমুখ বোঝানো হয়। অক্ষগুলোর সঙ্গে তলের ছেদদূরত্বের বিপরীত মান নিয়ে ক্ষুদ্রতম পূর্ণসংখ্যার অনুপাতে প্রকাশ করুন।", "23": "স্ফটিকের কোন তলে স্খলন বা ভাঙন ঘটে এবং কোন দিকে অপবর্তন দেখা যায় তা বর্ণনা করতে এই সূচক কাজে লাগে।", "24": "ছেদদূরত্ব লিখুন যথাক্রমে a, b ও c এককে। কোনো অক্ষের সমান্তরাল তলের জন্য সেই অক্ষে ছেদদূরত্ব অসীম।", "25": "এই গণনায় বিপরীত মান সীমিত দশমিক স্থান পর্যন্ত নেওয়া হয়। তাই সহজ ছেদদূরত্বের ক্ষেত্রে এটি ব্যবহার করুন।", "26": "পরমাণুর বিন্যাস ও বন্ধন থেকে বোঝা যায় কেন একই মৌলের ভিন্ন গঠনে শক্তি ও পরিবাহিতা বদলায়।", "28": "শূন্যস্থান তৈরি হলে জালকের একটি নির্দিষ্ট স্থানে পরমাণু অনুপস্থিত থাকে।", "29": "আন্তঃস্থ ত্রুটিতে জালকের নিয়মিত অবস্থানগুলোর ফাঁকে অতিরিক্ত পরমাণু থাকে।", "30": "কোনো পরমাণুর জায়গা অন্য মৌলের পরমাণু নিলে প্রতিস্থাপন ঘটে। অনেক সংকর ধাতুতে এমনটি দেখা যায়।", "31": "স্ফটিকের রেখা বরাবর বিন্যাসে ত্রুটিকে ডিসলোকেশন বলে। এর চলাচলে ধাতু স্থায়ীভাবে বিকৃত হতে পারে।", "32": "চলার পথে একটি ডিসলোকেশন অন্যটির বাধা পেতে পারে। তখন আরও বিকৃতি ঘটাতে বেশি পীড়ন লাগে।", "33": "ভিন্ন অভিমুখের স্ফটিক দানাকে আলাদা করে দানার সীমানা। যমজ সীমানার দুপাশের বিন্যাসে বিশেষ প্রতিসাম্য থাকে।", "34": "শূন্যস্থান ও আন্তঃস্থ অবস্থান পরমাণুর ব্যাপন সহজ করে। রেখা ত্রুটি ধাতুর বিকৃতি আর দানার সীমানা শক্তি ও ক্ষয়ের আচরণে প্রভাব ফেলে।", "35": "গবেষকেরা ত্রুটির ধরন ও সংখ্যা নিয়ন্ত্রণ করে কাঙ্ক্ষিত বৈদ্যুতিক, আলোকীয় ও যান্ত্রিক ধর্ম পাওয়ার চেষ্টা করেন।", "37": "সংযুতি বোঝাতে প্রয়োজনীয় রাসায়নিকভাবে স্বাধীন একককে উপাদান বলে। একই গঠন ও ধর্মবিশিষ্ট সমসত্ত্ব অংশকে দশা বলে।", "38": "এক উপাদানের দশাচিত্রে সাধারণত চাপ ও তাপমাত্রা বদলানো হয়। দুই উপাদানের ক্ষেত্রে নির্দিষ্ট চাপে সংযুতি ও তাপমাত্রার প্রভাব দেখা যায়।", "39": "তরল ও কঠিন উভয় অবস্থায় সম্পূর্ণ দ্রবণীয় দুটি উপাদানের ক্ষেত্রে শীতল হলে প্রথমে কঠিন দশা তৈরি হয়, শেষে পুরো তরল জমে যায়।", "40": "নির্দিষ্ট তাপমাত্রায় একটি তরল থেকে একসঙ্গে দুটি ভিন্ন কঠিন দশা তৈরি হয়।", "41": "একটি কঠিন দশা ভেঙে দুটি ভিন্ন কঠিন দশায় রূপ নেয়।", "42": "তরল ও আগে থেকে থাকা একটি কঠিন দশার বিক্রিয়ায় নতুন কঠিন দশা তৈরি হয়।", "43": "সংযুতি ও তাপমাত্রা বদলান। কোন অঞ্চলে একটি আর কোথায় দুটি দশা একসঙ্গে থাকে দেখুন।", "45": "এটি শেখার জন্য সরল করে আঁকা দশাচিত্র। কোনো নির্দিষ্ট সংকর ধাতুর পরীক্ষালব্ধ তথ্য হিসেবে ব্যবহার করবেন না।", "46": "নির্দিষ্ট তাপমাত্রায় অনুভূমিক রেখাটি দুই প্রান্তে যে সীমানা ছেদ করে সেখান থেকে দশা দুটির সংযুতি পড়ুন। প্রতিটি দশার ভগ্নাংশ পেতে বিপরীত বাহুর দৈর্ঘ্যকে মোট দৈর্ঘ্য দিয়ে ভাগ করুন।", "47": "দশার স্থিতিশীলতা ও রূপান্তরের হিসাব থেকে নতুন সংকর ধাতু এবং তাপীয় প্রক্রিয়া বেছে নেওয়া যায়।", "49": "একক ক্ষেত্রফলে বলকে পীড়ন বলে। মূল দৈর্ঘ্যের তুলনায় দৈর্ঘ্য যতটা বদলায় তা আপেক্ষিক বিকৃতি।", "50": "প্রাথমিক ক্ষেত্রফল A₀ ও দৈর্ঘ্য L₀ হলে প্রকৌশল পীড়ন σ = F/A₀ এবং আপেক্ষিক বিকৃতি ε = ΔL/L₀। সরল স্থিতিস্থাপক অঞ্চলে রেখার ঢালই ইয়ংয়ের গুণাঙ্ক।", "51": "পৃষ্ঠে চাপ দিয়ে স্থানীয় স্থায়ী দাগ তৈরি করার বিরুদ্ধে প্রতিরোধই কঠোরতা।", "52": "কোনো কোনো ধাতুতে শক্তির সঙ্গে কঠোরতার সম্পর্ক আছে। তবে সব পদার্থে একই সূত্র প্রযোজ্য নয়।", "53": "ভাঙার আগে একক আয়তনে যত শক্তি শোষিত হয়, পীড়ন ও বিকৃতির রেখার নিচের ক্ষেত্রফল থেকে তা পাওয়া যায়।", "54": "নমনীয় পদার্থ ভাঙার আগে সাধারণত বেশ খানিকটা স্থায়ী বিকৃতি ঘটে। ভঙ্গুর পদার্থ সামান্য বিকৃতিতেই ভেঙে যেতে পারে।", "56": "দীর্ঘ সময় ভার বহন করতে করতে ধীরে ধীরে স্থায়ী বিকৃতি ঘটাকে ক্রিপ বলে। উচ্চ তাপে এর প্রভাব বিশেষভাবে গুরুত্বপূর্ণ।", "57": "বিদ্যুৎ পরিবাহিতা থেকে বোঝা যায় আধান কত সহজে প্রবাহিত হয়। এর বিপরীত রাশি রোধকতা। ধাতুতে মূলত ইলেকট্রন আর আয়নিক পরিবাহকে আয়ন আধান বহন করে।", "58": "ইলেকট্রনের অনুমোদিত শক্তিস্তর ও সেগুলোর মধ্যকার ব্যবধান থেকে ধাতু, অর্ধপরিবাহী ও অন্তরকের আচরণ বোঝা যায়।", "59": "R = ρL/A। গণনার সময় এককগুলো স্বয়ংক্রিয়ভাবে রূপান্তর করা হয়।", "60": "প্রয়োগ করা চৌম্বকক্ষেত্রের বিপরীত দিকে দুর্বল চুম্বকত্ব তৈরি হয়।", "61": "প্রয়োগ করা চৌম্বকক্ষেত্রের দিকে দুর্বল চুম্বকত্ব তৈরি হয়।", "62": "বাহ্যিক ক্ষেত্র ছাড়াও চৌম্বক ভ্রামকগুলো একই দিকে সজ্জিত হতে পারে।", "63": "পাশাপাশি চৌম্বক ভ্রামক বিপরীত দিকে সমান হলে মোট চুম্বকত্ব প্রায় শূন্য হয়।", "64": "বিপরীতমুখী ভ্রামক অসমান হওয়ায় কিছু চুম্বকত্ব অবশিষ্ট থাকে।", "65": "উপযুক্ত সীমার মধ্যে সংকট তাপমাত্রার নিচে অতিপরিবাহীর বৈদ্যুতিক রোধ শূন্য হয় এবং ভেতর থেকে চৌম্বকক্ষেত্র বেরিয়ে যায়।", "66": "তাপধারণ ক্ষমতা, তাপ পরিবাহিতা ও তাপীয় প্রসারণ থেকে বোঝা যায় পদার্থ কীভাবে তাপ সঞ্চয় করে, তাপ বহন করে ও আকার বদলায়।", "67": "সমতল দেয়ালের দুই পাশের তাপমাত্রা স্থির রেখে কত দ্রুত তাপ সঞ্চালিত হয় হিসাব করুন।", "68": "Q̇ = kAΔT/L। এক দিকে স্থির হারে তাপ পরিবহন এবং অপরিবর্তিত তাপ পরিবাহিতা ধরা হয়েছে।", "69": "আলো কোনো পদার্থে পড়লে তার কিছু অংশ প্রতিফলিত হতে পারে, কিছু শোষিত হতে পারে আর কিছু ভেতর দিয়ে চলে যেতে পারে।", "70": "প্রতিসরণাঙ্ক, শোষণ ও আলোর বিক্ষেপণের ওপর নির্ভর করে পদার্থটি দেখতে কেমন এবং কতটা স্বচ্ছ।", "71": "বেশি শক্তি থাকলেই কোনো পদার্থ সব কাজের জন্য ভালো হয় না। ব্যবহারের পরিবেশ, তাপমাত্রা ও সম্ভাব্য ক্ষতির ধরনও দেখতে হয়।", "72": "বাস্তব যন্ত্রে একসঙ্গে তাপ, বিদ্যুৎ ও বলের প্রভাব থাকতে পারে। তাই এগুলোর পারস্পরিক সম্পর্কও পরীক্ষা করতে হয়।", "74": "দানার সীমানায় স্খলন বাধা পায়। অনেক ধাতুতে দানা ছোট করলে শক্তি বাড়ে।", "75": "ভিন্ন আকার বা স্থিতিস্থাপকতার দ্রবীভূত পরমাণু জালকে স্থানীয় বিকৃতি সৃষ্টি করে ডিসলোকেশনের চলাচলে বাধা দেয়।", "76": "স্থায়ী বিকৃতিতে ডিসলোকেশনের সংখ্যা বাড়ে। পরস্পরের চলাচলে বাধা দেওয়ায় ধাতু আরও শক্ত হয়।", "77": "অতি সূক্ষ্ম অধঃক্ষেপ ডিসলোকেশনের পথ আটকায়। কণার আকার ও ব্যবধান বদলালে শক্তিও বদলায়।", "78": "সংকর ধাতুর ধরন ও ব্যবহার অনুযায়ী দশার রূপান্তর, তাপীয় প্রক্রিয়া বা পৃষ্ঠ শক্ত করার পদ্ধতি বেছে নেওয়া হয়।", "79": "ন্যানোমাত্রার গঠন নিয়ন্ত্রণ করে একই সঙ্গে শক্তি ও নমনীয়তা বজায় রাখা এখন গবেষণার গুরুত্বপূর্ণ প্রশ্ন।", "81": "ধারক দশা পুরো গঠনকে একত্রে রাখে এবং ভার বহনকারী আঁশ বা কণায় বল পৌঁছে দেয়। সংযোগতল দুর্বল হলে এই সুবিধা কমে যায়।", "82": "পলিমারের ভেতরে কাচ বা কার্বনের আঁশ বসিয়ে ওজন কম রেখেও শক্তি বাড়ানো যায়।", "83": "ধাতুর মধ্যে সিরামিকের কণা বা আঁশ যোগ করলে দৃঢ়তা ও ঘর্ষণ সহ্য করার ক্ষমতা বাড়তে পারে।", "84": "সিরামিকের মধ্যে আঁশ বসালে ফাটলের পথ বদলায় এবং হঠাৎ ভেঙে যাওয়ার ঝুঁকি কমতে পারে।", "85": "কার্বনের ধারক দশায় কার্বন আঁশ বসানো হয়। উচ্চ তাপমাত্রায় ব্যবহার করলে জারণ ঠেকানোর ব্যবস্থা দরকার।", "86": "সূক্ষ্ম ও স্থিতিশীল কণা ছড়িয়ে দিলে ডিসলোকেশনের চলাচল বাধা পায়।", "87": "কাচের আঁশ ও ইপক্সির উদাহরণে আঁশের আয়তনের ভগ্নাংশ বদলে দেখুন দৈর্ঘ্য বরাবর দৃঢ়তা কীভাবে বদলায়।", "88": "আঁশযুক্ত যৌগিক পদার্থের প্রস্থচ্ছেদের নমুনা", "89": "গুণাঙ্কের ঊর্ধ্ব ও নিম্নসীমা যথাক্রমে E₁ = VᶠEᶠ + VᵐEᵐ এবং 1/E₂ = Vᶠ/Eᶠ + Vᵐ/Eᵐ। বাস্তবে আঁশের অভিমুখ, দৈর্ঘ্য ও বন্ধনের মানও গুরুত্বপূর্ণ।", "90": "ছাঁচে হাতে স্তর সাজানো, ছাঁচের ভেতরে রজন প্রবেশ করানো এবং ঘূর্ণায়মান কাঠামোয় আঁশ জড়ানো কয়েকটি প্রচলিত পদ্ধতি।", "91": "প্রাকৃতিক আঁশ, পুনঃপ্রক্রিয়াযোগ্য রজন ও ক্ষতি নিজে থেকে সারাতে পারে এমন যৌগিক পদার্থ নিয়ে গবেষণা চলছে।", "92": "এই পর্যালোচনা প্রবন্ধগুলোতে পাঠের মূল ধারণাগুলো কীভাবে বর্তমান গবেষণায় কাজে লাগে তা দেখুন।", "93": "সংযুতি, সূক্ষ্ম গঠন ও অধঃক্ষেপ নিয়ন্ত্রণ করে উচ্চ তাপমাত্রায় শক্তি ধরে রাখার উপায়।", "94": "প্রাকৃতিক আঁশ, তৈরির পদ্ধতি ও পরিবেশগত প্রভাবের সম্পর্ক।", "95": "ত্রুটি, চলমান আয়ন ও সংযোগতল কীভাবে সৌরকোষের স্থায়িত্ব বদলায়।", "96": "তথ্য ও যন্ত্রশিক্ষার সাহায্যে নতুন ম্যাটেরিয়ালসের ধর্ম অনুমান ও কার্যকর প্রার্থী বাছাই।", "97": "এই পাতার সব হিসাব শেখার জন্য সরল করা হয়েছে। নকশা বা গবেষণায় ব্যবহারের আগে অনুমান, একক ও পরীক্ষালব্ধ ফল মিলিয়ে নিন।"}})){
    const nodes=document.querySelectorAll('main '+tag)
    for(const [i,copy] of Object.entries(items)){
      const node=nodes[i];if(!node||node.querySelector('button,input,canvas,svg,a'))continue
      localized117.push([node,node.innerHTML,copy])
    }
  }
  const labels118={"Resistivity (µΩ m)": "রোধকতা (µΩ m)", "Length (mm)": "দৈর্ঘ্য (mm)", "Area (mm²)": "ক্ষেত্রফল (mm²)", "Electrical resistance": "বৈদ্যুতিক রোধ", "Metal": "ধাতু", "Overlapping or partially filled bands allow available electronic states near the Fermi level.": "শক্তিপট্টি আংশিক পূর্ণ হলে বা দুটি পট্টি মিলে গেলে ফার্মি স্তরের কাছে ইলেকট্রনের জন্য খালি অবস্থা পাওয়া যায়।", "Semiconductor": "অর্ধপরিবাহী", "A moderate band gap allows carrier concentration to be tuned by temperature, light or doping.": "শক্তির ব্যবধান মাঝারি হওয়ায় তাপমাত্রা, আলো বা নিয়ন্ত্রিতভাবে অপদ্রব্য মিশিয়ে আধানবাহকের ঘনত্ব বদলানো যায়।", "Insulator": "অপরিবাহী", "A large band gap makes thermal excitation across the gap difficult at ordinary conditions.": "শক্তির ব্যবধান বেশি বলে স্বাভাবিক তাপমাত্রায় ইলেকট্রনের পক্ষে তা পেরোনো কঠিন।", "Diamagnetic": "প্রতিচৌম্বক", "Paramagnetic": "পরাচৌম্বক", "Ferromagnetic": "ফেরোচৌম্বক", "Antiferromagnetic": "প্রতিফেরোচৌম্বক", "Ferrimagnetic": "ফেরিচৌম্বক", "Conductivity k (W/m K)": "তাপ পরিবাহিতা k (W/m K)", "Area (m²)": "ক্ষেত্রফল (m²)", "Thickness (mm)": "পুরুত্ব (mm)", "Temperature difference": "তাপমাত্রার পার্থক্য", "Steady heat-transfer rate": "স্থির অবস্থায় তাপ সঞ্চালনের হার", "Incident light": "আপতিত আলো", "Reflection": "প্রতিফলন", "Transmission": "সঞ্চারণ", "Absorption": "শোষণ","SC": "সরল ঘনক", "c/a ratio": "c/a অনুপাত", "Check inputs": "দেওয়া মান যাচাই করুন", "Materials through time": "যুগে যুগে ম্যাটেরিয়ালস", "History and classification": "ইতিহাস ও শ্রেণিবিভাগ", "Atomic architecture": "পরমাণুর বিন্যাস", "Electrons, bonds and crystals": "ইলেকট্রন, বন্ধন ও স্ফটিক", "When perfect crystals fail": "স্ফটিকে ত্রুটি হলে কী ঘটে?", "Imperfections and dislocations": "ত্রুটি ও স্থানচ্যুতি", "Materials change state": "পদার্থের দশা বদলায় কেন?", "Phases and equilibria": "দশা ও সাম্যাবস্থা", "How materials respond": "বাইরের প্রভাবে পদার্থের আচরণ", "Mechanical and functional properties": "যান্ত্রিক ও কার্যগত ধর্ম", "Making materials stronger": "শক্তি বাড়ানোর উপায়", "Strengthening mechanisms": "কীভাবে শক্তি বাড়ে", "Combining materials": "বিভিন্ন পদার্থের সমন্বয়", "Composite systems": "যৌগিক ম্যাটেরিয়ালস", "Materials science উপাদানকে শুধু চেহারা দিয়ে নয়, বরং গঠন, বন্ধন, composition এবং আচরণ দিয়ে শ্রেণিবদ্ধ করে।": "ম্যাটেরিয়ালস সায়েন্সে পদার্থের শ্রেণি নির্ধারণের সময় চেহারার পাশাপাশি এর গঠন, পরমাণুর বন্ধন, উপাদানের অনুপাত ও আচরণ বিবেচনা করা হয়।", "Stone & natural": "পাথর ও প্রাকৃতিক সম্পদ", "Tools, shelter, fibres": "হাতিয়ার, আশ্রয় ও তন্তু", "Copper & bronze": "তামা ও ব্রোঞ্জ", "Early controlled alloys": "পরিকল্পিতভাবে তৈরি প্রথম দিকের সংকর ধাতু", "Iron & steel": "লোহা ও ইস্পাত", "Infrastructure and machines": "অবকাঠামো ও যন্ত্রপাতি", "Industrial materials": "শিল্পে ব্যবহৃত ম্যাটেরিয়ালস", "Polymers, glass, silicon": "পলিমার, কাচ ও সিলিকন", "Advanced materials": "উন্নত ম্যাটেরিয়ালস", "Nano, smart, bio, energy": "ন্যানোপ্রযুক্তি, সংবেদনশীল পদার্থ, চিকিৎসা ও শক্তি", "Metals & alloys": "ধাতু ও সংকর ধাতু", "Conductive, formable, often tough": "পরিবাহী, আকার দেওয়া যায়, সাধারণত আঘাতসহনশীল", "Ceramics & glasses": "সিরামিক ও কাচ", "Often hard, heat-resistant and brittle": "সাধারণত কঠিন, তাপসহনশীল ও ভঙ্গুর", "Polymers": "পলিমার", "Long molecular chains, low density": "দীর্ঘ আণবিক শৃঙ্খল, কম ঘনত্ব", "Composites": "যৌগিক পদার্থ", "Combine matrix and reinforcement": "মূল পদার্থের সঙ্গে শক্তিবর্ধক উপাদান মেশানো হয়", "Semiconductors": "অর্ধপরিবাহী", "Electrical response can be engineered": "বিদ্যুৎ পরিবহনের ক্ষমতা নিয়ন্ত্রণ করা যায়", "Designed for special functions": "বিশেষ কাজের জন্য তৈরি", "Application": "প্রয়োগ", "Aircraft structure": "বিমানের কাঠামো", "Transparent window": "স্বচ্ছ জানালা", "Electrical cable": "বিদ্যুতের তার", "Hip implant": "কৃত্রিম নিতম্বের সন্ধি", "Solar cell": "সৌরকোষ", "atom / conventional cell": "পরমাণু প্রতি প্রচলিত একক কোষে", "Coordination 6 · APF 0.52": "নিকটতম প্রতিবেশী ৬ · পূর্ণ অংশ ০.৫২", "BCC": "দেহকেন্দ্রিক ঘনক", "atoms / conventional cell": "পরমাণু প্রতি প্রচলিত একক কোষে", "Coordination 8 · APF 0.68": "নিকটতম প্রতিবেশী ৮ · পূর্ণ অংশ ০.৬৮", "FCC": "মুখকেন্দ্রিক ঘনক", "Coordination 12 · APF 0.74": "নিকটতম প্রতিবেশী ১২ · পূর্ণ অংশ ০.৭৪", "HCP": "ষড়ভুজাকার ঘনসন্নিবেশ", "Coordination 12 · APF about 0.74": "নিকটতম প্রতিবেশী ১২ · পূর্ণ অংশ প্রায় ০.৭৪", "IDEAL CRYSTAL": "আদর্শ স্ফটিক", "Crystal structure": "স্ফটিকের গঠন", "Simple cubic (SC)": "সরল ঘনক", "Body-centred cubic (BCC)": "দেহকেন্দ্রিক ঘনক", "Face-centred cubic (FCC)": "মুখকেন্দ্রিক ঘনক", "Hexagonal close-packed (HCP)": "ষড়ভুজাকার ঘনসন্নিবেশ", "Atomic weight, A (g/mol)": "মোলার ভর, A (g/mol)", "Lattice parameter a (pm)": "জালক ধ্রুবক a (pm)", "Calculated theoretical density": "হিসাব করা তাত্ত্বিক ঘনত্ব", "PLANE INDEXING": "তলের সূচক নির্ণয়", "x-intercept / a": "x অক্ষে ছেদ / a", "y-intercept / b": "y অক্ষে ছেদ / b", "z-intercept / c": "z অক্ষে ছেদ / c", "Miller indices": "মিলার সূচক", "RESEARCH WINDOW": "গবেষণার সম্ভাবনা", "বাস্তব ক্রিস্টাল কখনোই পুরোপুরি নিখুঁত নয়। ত্রুটি শক্তি, diffusion, conductivity এবং failure নিয়ন্ত্রণ করতে পারে।": "বাস্তবে কোনো স্ফটিকই পুরোপুরি নিখুঁত নয়। ত্রুটির কারণে স্ফটিকের শক্তি, ব্যাপন, পরিবাহিতা ও ভাঙনের ধরন বদলে যেতে পারে।", "ISOMORPHOUS": "সমরূপী", "EUTECTIC": "ইউটেকটিক", "EUTECTOID": "ইউটেকটয়েড", "PERITECTIC": "পেরিটেকটিক", "SCHEMATIC ONLY": "ধারণা বোঝানোর চিত্র", "Composition (wt% B)": "ভর অনুযায়ী B-এর শতকরা ভাগ", "Selected state": "নির্বাচিত অবস্থা", "Composition C₀": "প্রাথমিক গঠন C₀", "Temperature": "তাপমাত্রা", "600°C (schematic)": "৬০০°C (প্রতীকী)", "Predicted phase field": "সম্ভাব্য দশা অঞ্চল", "Lever-rule estimate": "লিভার সূত্রে আনুমানিক হিসাব", "Mechanical": "যান্ত্রিক", "Electrical": "বৈদ্যুতিক", "Magnetic": "চৌম্বক", "Thermal": "তাপীয়", "Optical": "আলোকীয়", "Brinell:": "ব্রিনেল,", "a hard ball creates an impression whose size is measured.": "একটি শক্ত গোলক চেপে যে দাগ পড়ে তার ব্যাস মাপা হয়।", "Vickers:": "ভিকার্স,", "a diamond pyramid creates a square-shaped impression.": "হীরার পিরামিড চেপে তৈরি বর্গাকার দাগের কর্ণ মাপা হয়।", "Rockwell:": "রকওয়েল,", "hardness is inferred from indentation depth under specified loads.": "নির্দিষ্ট ভারে দাগের গভীরতার পরিবর্তন থেকে কঠোরতা নির্ণয় করা হয়।", "Primary": "প্রাথমিক", "Secondary": "মধ্যবর্তী", "Tertiary": "শেষ পর্যায়", "Creep strain": "দীর্ঘস্থায়ী ভারে বিকৃতি", "Time under load": "ভার প্রয়োগের সময়কাল", "01 / GRAIN SIZE REDUCTION": "০১ / দানার আকার ছোট করা", "02 / SOLID SOLUTION": "০২ / কঠিন দ্রবণ", "03 / STRAIN HARDENING": "০৩ / বিকৃতির মাধ্যমে শক্তি বৃদ্ধি", "04 / PRECIPITATION": "০৪ / অধঃক্ষেপণ", "ইয়িল্ড পীড়ন (MPa)": "স্থায়ী বিকৃতি শুরুর পীড়ন (MPa)", "σᵧ = 80 MPa + k / √d  (d in m)": "σᵧ = 80 MPa + k / √d (d মিটারে)", "PMC": "পলিমারভিত্তিক", "MMC": "ধাতুভিত্তিক", "CMC": "সিরামিকভিত্তিক", "DISPERSION": "বিচ্ছুরণ", "IDEAL ALIGNED FIBRES": "সমান্তরাল তন্তুর আদর্শ বিন্যাস", "Fibre volume fraction": "মোট আয়তনে তন্তুর অংশ", "Longitudinal modulus E₁": "দৈর্ঘ্য বরাবর স্থিতিস্থাপকতার গুণাঙ্ক E₁", "Transverse modulus E₂": "প্রস্থ বরাবর স্থিতিস্থাপকতার গুণাঙ্ক E₂", "Ultimate strength": "সর্বোচ্চ শক্তি", "Not estimated": "হিসাব করা হয়নি", "ALLOYS / DEFECTS / STRENGTH": "সংকর ধাতু / ত্রুটি / শক্তি", "Materials Chemistry and Physics · 2026 review ↗": "ম্যাটেরিয়ালস কেমিস্ট্রি অ্যান্ড ফিজিকস · ২০২৬ সালের পর্যালোচনা ↗", "COMPOSITES / SUSTAINABILITY": "যৌগিক পদার্থ / টেকসই ব্যবহার", "Discover Applied Sciences · 2025 review ↗": "ডিসকভার অ্যাপ্লায়েড সায়েন্সেস · ২০২৫ সালের পর্যালোচনা ↗", "SEMICONDUCTORS / DEFECTS": "অর্ধপরিবাহী / ত্রুটি", "Nature Reviews Materials · 2026 review ↗": "নেচার রিভিউজ ম্যাটেরিয়ালস · ২০২৬ সালের পর্যালোচনা ↗", "COMPUTATION / DATA": "গণনা / উপাত্ত", "Materials Today Communications · 2025 review ↗": "ম্যাটেরিয়ালস টুডে কমিউনিকেশনস · ২০২৫ সালের পর্যালোচনা ↗", "Crystallography and Structure of Materials": "স্ফটিকবিদ্যা ও পদার্থের গঠন", "Go deeper into crystal symmetry, reciprocal space and diffraction ↗": "স্ফটিকের প্রতিসাম্য, বিপরীত পরিসর ও অপবর্তন নিয়ে আরও জানুন ↗", "Thermodynamics of Materials": "ম্যাটেরিয়ালসের তাপগতিবিদ্যা", "Understand energy, stability, entropy and equilibrium ↗": "শক্তি, স্থিতিশীলতা, এনট্রপি ও সাম্যাবস্থা বুঝুন ↗", "Phase Diagrams and Transformations": "দশাচিত্র ও দশা রূপান্তর", "Take phase maps and transformations further ↗": "দশাচিত্র ও রূপান্তর নিয়ে আরও পড়ুন ↗", "Mechanical Behavior of Materials": "ম্যাটেরিয়ালসের যান্ত্রিক আচরণ", "Explore deformation, fracture, creep and fatigue ↗": "বিকৃতি, ভাঙন, দীর্ঘমেয়াদি বিকৃতি ও ক্লান্তি সম্পর্কে জানুন ↗", "Learning-model note": "শিক্ষণ মডেল সম্পর্কে"}, originals118=new WeakMap()
  function translate118(){
    const w=document.createTreeWalker(document.querySelector('main'),NodeFilter.SHOW_TEXT)
    while(w.nextNode()){
      const n=w.currentNode,key=n.data.trim()
      if(language==='bn'&&Object.hasOwn(labels118,key)){
        originals118.set(n,n.data)
        n.data=n.data.replace(key,labels118[key])
      }else if(language==='en'&&originals118.has(n))n.data=originals118.get(n)
    }
  }
  function setLanguage(next) {
    language = next === 'bn' ? 'bn' : 'en';
    try { localStorage.setItem('mi360-language', language); } catch (_) {}
    document.documentElement.lang = language;
    document.body.classList.toggle('lang-bn', language === 'bn');
    document.querySelectorAll('[data-en][data-bn]').forEach(el => {
      el.textContent = el.dataset[language];
    });
    for(const [node,en,bn] of localized117){if(language==='bn')node.textContent=bn;else node.innerHTML=en}
    translate118(); if($('familyOutput'))$('familyOutput').textContent=translations[language].family[document.querySelector('[data-family].active')?.dataset.family||'metals'];
    if($('missionOutput'))$('missionOutput').textContent=translations[language].mission[$('missionSelect').value]
    langButton?.querySelector('.lang-en')?.classList.toggle('active', language === 'en');
    langButton?.querySelector('.lang-bn')?.classList.toggle('active', language === 'bn');
    document.querySelectorAll('.mi111-done-text').forEach(btn => {
      const done = btn.dataset.done === 'true';
      btn.textContent = done ? translations[language].moduleUndone : translations[language].moduleDone;
    });
  }
  setLanguage(language);
  langButton?.addEventListener('click', () => setLanguage(language === 'en' ? 'bn' : 'en'));

  // Opening question and the material-family/application explorers.
  $('openingAnswers')?.querySelectorAll('button').forEach(btn => btn.addEventListener('click', () => {
    $('openingAnswers').querySelectorAll('button').forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
    const key = btn.dataset.answer === 'correct' ? 'correct' : 'wrong';
    $('openingFeedback').textContent = translations[language][key];
    $('openingFeedback').hidden = false;
  }));
  $('familyGrid')?.querySelectorAll('button').forEach(btn => btn.addEventListener('click', () => {
    $('familyGrid').querySelectorAll('button').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    $('familyOutput').textContent = translations[language].family[btn.dataset.family];
  }));
  $('missionSelect')?.addEventListener('change', e => { $('missionOutput').textContent = translations[language].mission[e.target.value]; });


  // Theoretical crystal density from conventional unit-cell geometry.
  const crystalType=$('crystalType');
  function updateDensity() {
    if(!crystalType)return;
    const type=crystalType.value, A=Number($('atomicWeight').value), aPm=Number($('latticeA').value), ratio=Number($('hcpRatio').value);
    $('hcpRatioWrap').hidden=type!=='hcp';
    const n={sc:1,bcc:2,fcc:4,hcp:6}[type];
    const a=aPm*1e-10; // pm to cm
    const volume=type==='hcp' ? (3*Math.sqrt(3)/2)*a*a*(a*ratio) : a*a*a;
    const rho=(A>0&&a>0&&volume>0&&Number.isFinite(volume)) ? n*A/(NAVOGADRO*volume) : NaN;
    $('densityResult').textContent=Number.isFinite(rho)?rho.toFixed(3):language==='bn'?'দেওয়া মান যাচাই করুন':'Check inputs';
    $('densityFormula').textContent=type==='hcp'?'ρ = 6A / [Nₐ(3√3/2)a²c]':'ρ = nA / (Nₐa³)';
  }
  [crystalType,$('atomicWeight'),$('latticeA'),$('hcpRatio')].forEach(el=>el?.addEventListener('input',updateDensity)); updateDensity();

  // Simple plane-intercept to Miller-index helper.
  function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){const t=b;b=a%b;a=t;}return a||1;}
  function updateMiller(){
    const vals=[$('millX'),$('millY'),$('millZ')].map(el=>Number(el.value));
    if(vals.some(v=>!Number.isFinite(v)) || vals.every(v=>v===0)){$('millerResult').textContent=language==='bn'?'দেওয়া মান যাচাই করুন':language==='bn'?'দেওয়া মান যাচাই করুন':'Check inputs';return;}
    const reciprocals=vals.map(v=>v===0?0:1/v);
    const scaled=reciprocals.map(v=>Math.round(v*1000));
    const common=scaled.reduce((g,v)=>gcd(g,v),0)||1;
    const indices=scaled.map(v=>v/common);
    $('millerResult').textContent=`(${indices.map(v=>v<0?`\u0305${Math.abs(v)}`:v).join(' ')})`;
  }
  ['millX','millY','millZ'].forEach(id=>$(id)?.addEventListener('input',updateMiller)); updateMiller();


  // Schematic eutectic teaching diagram and phase-field calculator.
  const phaseC=$('phaseComposition'), phaseT=$('phaseTemperature');
  function updatePhase() {
    if(!phaseC||!phaseT)return;
    const C=Number(phaseC.value), T=Number(phaseT.value);
    $('phaseCompositionOut').textContent=`${C} wt% B`; $('phaseTemperatureOut').textContent=`${T}°C (${language==='bn'?'প্রতীকী':'schematic'})`;
    let field='L', explanation='The alloy is above its liquidus in this schematic model.', phaseA=null, phaseB=null, fractionText='Single phase: liquid';
    const liquidus = C<=40 ? 900-10*C : 500+5*(C-40);
    if(T===500&&C>10&&C<90){field='L + α + β';explanation='Three phases can coexist at the eutectic temperature. Composition alone does not determine all three amounts.';fractionText='L → α + β';phaseA=10;phaseB=90;}
    else if(T<500) {
      if(C<10){field='α';explanation='A single alpha solid solution is predicted below the alpha solvus.';fractionText='Single phase: α';}
      else if(C>90){field='β';explanation='A single beta solid solution is predicted below the beta solvus.';fractionText='Single phase: β';}
      else {field='α + β';explanation='Two solid phases coexist below the eutectic temperature. Their idealized compositions are about 10 and 90 wt% B.';const fA=(90-C)/80, fB=(C-10)/80;fractionText=`α ${(100*fA).toFixed(1)}% · β ${(100*fB).toFixed(1)}%`;phaseA=10;phaseB=90;}
    } else if(T>liquidus) {
      field='L'; explanation='The selected state lies above the liquidus, so the model predicts a fully liquid field.'; fractionText='Single phase: liquid';
    } else if(C<40) {
      const alphaSolidus = C<10 ? 900-40*C : 500;
      if(T<alphaSolidus){field='α';explanation='The selected state is below the alpha solidus, so the model predicts a single alpha solid solution.';fractionText='Single phase: α';}
      else {
      field='α + L'; explanation='Liquid and alpha solid coexist. A horizontal tie-line gives the compositions of the two phases.';
      const cA=Math.max(0,Math.min(10,(900-T)/40));
      const cL=Math.max(0,Math.min(40,(900-T)/10));
      if(Math.abs(cL-cA)>1e-6){const fA=Math.max(0,Math.min(1,(cL-C)/(cL-cA)));const fL=1-fA;fractionText=`α ${(100*fA).toFixed(1)}% · L ${(100*fL).toFixed(1)}%`;phaseA=cA;phaseB=cL;} else fractionText='Near a phase boundary';
      }
    } else if(C>40) {
      const betaSolidus = C>90 ? 500+30*(C-90) : 500;
      if(T<betaSolidus){field='β';explanation='The selected state is below the beta solidus, so the model predicts a single beta solid solution.';fractionText='Single phase: β';}
      else {
      field='β + L'; explanation='Liquid and beta solid coexist. A horizontal tie-line gives the compositions of the two phases.';
      const cL=40+(T-500)/5, cB=Math.min(100,90+(T-500)/30);
      if(Math.abs(cB-cL)>1e-6){const fB=Math.max(0,Math.min(1,(C-cL)/(cB-cL)));const fL=1-fB;fractionText=`β ${(100*fB).toFixed(1)}% · L ${(100*fL).toFixed(1)}%`;phaseA=cL;phaseB=cB;} else fractionText='Near a phase boundary';
      }
    } else {field='L + α + β';explanation='At the eutectic point, liquid transforms into two solid phases at the same temperature.';fractionText='Eutectic reaction: L → α + β';phaseA=10;phaseB=90;}
    if(language==='bn'){
      explanation=field==='L + α + β'?'ইউটেকটিক তাপমাত্রায় তিনটি দশা একসঙ্গে থাকতে পারে। শুধু গঠন থেকে তাদের সবার পরিমাণ জানা যায় না।':field.includes('+')?'অনুভূমিক রেখার দুই প্রান্তে দশাগুলোর গঠন দেখো। বিপরীত বাহুর দৈর্ঘ্য থেকে ভরের ভগ্নাংশ পাওয়া যায়।':'এখানে একটি দশা আছে।';
      if(!field.includes('+'))fractionText=field+' 100%';
    }
    $('phaseField').textContent=field; $('phaseExplanation').textContent=explanation; $('phaseFractions').textContent=fractionText;
    const x=72+560*C/100, y=335-310*(T-350)/600;
    $('phaseMarker').setAttribute('cx',x); $('phaseMarker').setAttribute('cy',y);
    $('phaseMarkerLabel').setAttribute('x',Math.min(555,x+10)); $('phaseMarkerLabel').setAttribute('y',Math.max(38,y-11));
    const tie=$('phaseTieLine');
    if(phaseA!==null&&phaseB!==null){tie.setAttribute('x1',72+560*phaseA/100);tie.setAttribute('x2',72+560*phaseB/100);tie.setAttribute('y1',y);tie.setAttribute('y2',y);tie.style.display='block';}
    else tie.style.display='none';
  }
  phaseC?.addEventListener('input',updatePhase); phaseT?.addEventListener('input',updatePhase); updatePhase();new MutationObserver(updatePhase).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});


  // Property tab system.
  document.querySelectorAll('.mi111-property-tabs button').forEach(btn=>btn.addEventListener('click',()=>{
    document.querySelectorAll('.mi111-property-tabs button').forEach(b=>b.classList.toggle('active',b===btn));
    document.querySelectorAll('.mi111-property-panel').forEach(panel=>panel.hidden=panel.id!==`property${btn.dataset.property[0].toUpperCase()}${btn.dataset.property.slice(1)}`);
  }));
  function updateResistance(){const rho=Number($('resistivity').value)*1e-6, L=Number($('wireLength').value)*1e-3, A=Number($('wireArea').value)*1e-6;const R=rho*L/A;$('resistanceResult').textContent=Number.isFinite(R)?R.toPrecision(4):language==='bn'?'দেওয়া মান যাচাই করুন':'Check inputs';}
  ['resistivity','wireLength','wireArea'].forEach(id=>$(id)?.addEventListener('input',updateResistance));updateResistance();
  function updateHeat(){const k=Number($('thermalK').value),A=Number($('thermalArea').value),L=Number($('thermalThickness').value)/1000,dT=Number($('thermalDelta').value);$('thermalDeltaOut').textContent=`${dT} K`;$('heatRate').textContent=`${(k*A*dT/L).toPrecision(4)} W`;}
  ['thermalK','thermalArea','thermalThickness','thermalDelta'].forEach(id=>$(id)?.addEventListener('input',updateHeat));updateHeat();


  // Composite rule-of-mixtures bounds.
  function updateComposite(){const vf=Number($('fibreFraction').value)/100,vm=1-vf,Ef=70,Em=3;const e1=vf*Ef+vm*Em;const e2=1/(vf/Ef+vm/Em);$('fibreFractionOut').textContent=`${(vf*100).toFixed(0)}%`;$('compositeModulus').textContent=`${e1.toFixed(1)} GPa`;$('compositeTransverse').textContent=`${e2.toFixed(1)} GPa`;if($('compositeStrength')) $('compositeStrength').textContent=language==='bn'?'হিসাব করা হয়নি':'Not estimated';
    const box=$('compositeMatrix');
    let panel=box.querySelector('canvas');
    if(!panel){panel=document.createElement('canvas');panel.width=1440;panel.height=720;panel.setAttribute('aria-hidden','true');box.replaceChildren(panel)}
    cancelAnimationFrame(box.frame992);
    const from=box.vf992??vf,start=performance.now();
    function frame(now){
     let f=matchMedia('(prefers-reduced-motion:reduce)').matches||from===vf?1:Math.min(1,(now-start)/310);
     box.vf992=from+(vf-from)*(1-(1-f)**3);
     window.studio992(panel,111,box.vf992);
     if(f<1)box.frame992=requestAnimationFrame(frame)
    }
    frame(start)
  }
  $('fibreFraction')?.addEventListener('input',updateComposite);updateComposite();

  // Module progress is kept in local storage for this browser only.
  let savedProgress=[]; try { savedProgress=JSON.parse(localStorage.getItem('mi360-mme111-progress')||'[]'); } catch (error) { savedProgress=[]; } const completed=new Set(savedProgress);
  function syncProgress(){document.querySelectorAll('.mi111-lesson').forEach(section=>{const id=section.dataset.module;const done=completed.has(id);section.querySelector('.mi111-done')?.classList.toggle('is-done',done);const btn=section.querySelector('.mi111-done-text');if(btn){btn.dataset.done=String(done);btn.textContent=done?translations[language].moduleUndone:translations[language].moduleDone;}});$('moduleCount').textContent=`${completed.size} / 7`;$('moduleProgress').style.width=`${completed.size/7*100}%`;try { localStorage.setItem('mi360-mme111-progress',JSON.stringify([...completed])); } catch (error) { /* Progress still works for the current page session. */ }}
  document.querySelectorAll('.mi111-lesson').forEach(section=>{const id=section.dataset.module;const toggle=()=>{completed.has(id)?completed.delete(id):completed.add(id);syncProgress();};section.querySelector('.mi111-done')?.addEventListener('click',toggle);section.querySelector('.mi111-done-text')?.addEventListener('click',toggle);});
  syncProgress();

  translate118();
  // Subtle heading reveal, reading progress and local-only service worker when served securely.
  // Heading and card reveals are handled by the shared downward-scroll-only controller in controls.js.
  function updateScroll(){const scrollable=document.documentElement.scrollHeight-window.innerHeight;const progress=scrollable>0?window.scrollY/scrollable*100:0;$('miScrollProgress').style.width=`${progress}%`;}
  window.addEventListener('scroll',updateScroll,{passive:true});updateScroll();
  if($('miYear')) $('miYear').textContent=new Date().getFullYear();

})();
