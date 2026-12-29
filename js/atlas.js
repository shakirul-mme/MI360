(()=>{
const root=document.getElementById('atlas'),bd=root.dataset.route==='bangladesh',L=(a,b)=>document.documentElement.lang==='bn'?b:a
const local=[
['Steel & rolling','Steelmaking, rolling and quality control','স্টিল উৎপাদন, রোলিং ও মান নিয়ন্ত্রণ','BSRM|bsrm.com,KSRM|ksrm.com.bd,GPH Ispat|www.gphispat.com.bd,Anwar Ispat|anwarispat.com,Akij Ispat|?Akij Ispat Bangladesh steel company,AKS|abulkhairgroup.com'],
['Structural steel','Fabrication, weld inspection and coatings','ফ্যাব্রিকেশন, ওয়েল্ড পরিদর্শন ও আবরণ','BMB Steel|bmbsteel.com.vn,BSRM|bsrm.com,PEB Steel|pebsteel.com'],
['Ceramics & glass','Kiln control, glazing and product testing','কিলন নিয়ন্ত্রণ, গ্লেজিং ও পণ্য পরীক্ষা','DBL Ceramics|dblceramics.com,Akij Ceramics|akijceramics.net,RAK Ceramics|www.rakceramics.com/bangladesh/en/,Shinepukur|www.shinepukur.com'],
['Polymers & plastics','Resin selection, extrusion and moulding','রেজিন নির্বাচন, এক্সট্রুশন ও মোল্ডিং','Npoly|?National Polymer Industries Bangladesh Npoly official,RFL|rflbd.com,Bengal Plastics|bengalgroup.com'],
['Paints & coatings','Formulation, corrosion and adhesion tests','ফর্মুলেশন, ক্ষয় ও আসঞ্জন পরীক্ষা','Berger|www.bergerbd.com,Asian Paints|www.asianpaints.com.bd,Nippon Paint|www.nipponpaint.com.bd'],
['Refrigeration & electronics','Sheet forming, insulation and reliability','শিট ফর্মিং, নিরোধক ও নির্ভরযোগ্যতা','Walton|waltonbd.com,Singer|singerbd.com,Minister|ministerbd.com,Jamuna|jamunaelectronics.com'],
['Marine & heavy industry','Hull steel, welding and non-destructive testing','জাহাজের স্টিল, ওয়েল্ডিং ও ত্রুটির পরীক্ষা','Khulna Shipyard|www.khulnashipyard.gov.bd,Western Marine|www.wms.com.bd,Chittagong Dry Dock|www.cddl.gov.bd'],
['Public sector & research','Metallurgy, testing and standards','ধাতুবিদ্যা, পরীক্ষা ও মান নির্ধারণ','Bangladesh Ordnance Factories|bof.gov.bd,BCSIR|bcsir.gov.bd,BAEC|baec.gov.bd,BSTI|bsti.gov.bd'],
['Batteries & power','Cell testing, asset integrity and maintenance','সেল পরীক্ষা, যন্ত্রের অবস্থা ও রক্ষণাবেক্ষণ','Rahimafrooz|www.rahimafrooz.com,Petrobangla|petrobangla.org.bd,BPDB|bpdb.gov.bd'],
['Cement & construction','Process quality and strength testing','প্রক্রিয়ার মান ও শক্তি পরীক্ষা','Shah Cement|shahcement.com,Crown Cement|www.crowncement.com,LafargeHolcim|www.lafargeholcim.com.bd'],
['Multinational companies','Production, packaging and supplier quality','উৎপাদন, প্যাকেজিং ও সরবরাহকারীর মান','Unilever|careers.unilever.com,Nestlé|www.nestle.com.bd/jobs,BAT|careers.bat.com'],
['Corporate careers','Procurement, operations and technical sales','ক্রয়, পরিচালনা ও কারিগরি বিক্রয়','ACI|www.aci-bd.com,Akij Group|www.akij.net,PRAN|www.pranfoods.net,Bdjobs|bdjobs.com']]
const globalJobs=[
['Space & aviation','High-temperature alloys, composites and failure analysis','উচ্চ তাপের সংকর, কম্পোজিট ও ব্যর্থতা বিশ্লেষণ','NASA|www.nasa.gov/careers/,SpaceX|www.spacex.com/careers/,Boeing|jobs.boeing.com,Airbus|www.airbus.com/en/careers,Rolls-Royce|careers.rolls-royce.com'],
['Automotive & EV','Battery cells, lightweight bodies and joining','ব্যাটারি সেল, হালকা কাঠামো ও জোড়া','Tesla|www.tesla.com/careers,Toyota|careers.toyota.com,BMW|www.bmwgroup.jobs,Ford|www.careers.ford.com'],
['Semiconductors','Thin films, wafer processing and packaging','পাতলা স্তর, ওয়েফার প্রসেসিং ও প্যাকেজিং','Intel|jobs.intel.com,TSMC|careers.tsmc.com,ASML|www.asml.com/en/careers,Applied Materials|www.appliedmaterials.com/us/en/careers.html'],
['Metals & mining','Alloy development, processing and recycling','সংকর উন্নয়ন, প্রক্রিয়াকরণ ও পুনর্ব্যবহার','ArcelorMittal|corporate.arcelormittal.com/careers,Tata Steel|www.tatasteel.com/careers/,Alcoa|www.alcoa.com/careers/'],
['Polymers & chemicals','Polymer design, adhesives and coatings','পলিমার ডিজাইন, আঠা ও আবরণ','BASF|www.basf.com/global/en/careers,Dow|corporate.dow.com/en-us/careers.html,3M|www.3m.com/3M/en_US/careers-us/'],
['Energy & batteries','Cathodes, turbine blades and protective layers','ক্যাথোড, টারবাইন ব্লেড ও সুরক্ষা স্তর','Siemens|jobs.siemens.com,GE Vernova|careers.gevernova.com,CATL|www.catl.com/en/'],
['Medical devices','Implants, surface treatment and durability','ইমপ্ল্যান্ট, পৃষ্ঠ প্রক্রিয়া ও স্থায়িত্ব','Medtronic|www.medtronic.com/en-us/our-company/careers.html,Stryker|careers.stryker.com'],
['Electronics & glass','Displays, optical glass and enclosures','ডিসপ্লে, অপটিক্যাল গ্লাস ও কাঠামো','Apple|jobs.apple.com,Samsung|www.samsung.com/us/careers/,Corning|www.corning.com/worldwide/en/careers.html']]
const schools=[
['BUET','b','Dhaka','1952','MME','mme.buet.ac.bd/','Started as Metallurgical Engineering. Renamed in 1997.','Metallurgical Engineering নামে শুরু। ১৯৯৭ সালে বর্তমান নাম।','Testing · SEM · XRD · Foundry · Heat treatment'],
['CUET','c','Chattogram','2019','MME','cuet.ac.bd/department/MME','The first intake comprised 30 students.','প্রথম ব্যাচে ৩০ জন শিক্ষার্থী।','Nanofabrication · Metallography · Surface engineering · HPC'],
['KUET','k','Khulna','2016','MSE','www.kuet.ac.bd/mse','Undergraduate teaching began in 2016.','২০১৬ সালে স্নাতক কার্যক্রম শুরু।','Computational materials · Nanomaterials · Composites'],
['RUET','r','Rajshahi','2017','MSE','www.mse.ruet.ac.bd/','The 2016 intake began classes in 2017.','২০১৬ শিক্ষাবর্ষের ক্লাস শুরু ২০১৭ সালে।','Heat treatment · Energy materials · Foundry · Chemical analysis'],
['DUET','d','Gazipur','2019','MME','www.duet.ac.bd/department/mme','Industrial training and project work are part of the curriculum.','পাঠ্যক্রমে শিল্প প্রশিক্ষণ ও প্রকল্প রয়েছে।','Industrial training · Case studies · Project work'],
['RU','u','Rajshahi','2003','MSE','www.ru.ac.bd/mse/','Combines physics, chemistry and engineering.','পদার্থবিজ্ঞান, রসায়ন ও প্রকৌশলের সমন্বয়ে পাঠদান।','Materials characterisation · Atomic-scale research']]

const marks=["arcelormittal.com", "medtronic.com", "toyota.com", "tatasteel.com", "siemens.com", "stryker.com", "lg.com", "gevernova.com", "nasa.gov", "airbus.com", "spacex.com", "asml.com", "rtx.com", "apple.com", "appliedmaterials.com", "tesla.com", "intel.com", "3m.com", "bmwgroup.com", "alcoa.com", "rolls-royce.com", "samsung.com"]
const regions=[
 [
  "us",
  "United States",
  "যুক্তরাষ্ট্র",
  "Study chip fabrication, battery interfaces and high-temperature alloys. Compare cleanroom access and funded PhD groups.",
  "চিপ, ব্যাটারির ইন্টারফেস ও উচ্চতাপের সংকর নিয়ে কাজ। ক্লিনরুম ও পিএইচডি অর্থায়ন দেখুন।",
  "MIT,dmse.mit.edu",
  "Stanford,mse.stanford.edu",
  "Purdue,engineering.purdue.edu/MSE"
 ],
 [
  "gb",
  "United Kingdom",
  "যুক্তরাজ্য",
  "Explore metallurgy, electron microscopy and composites. Compare a taught MSc with a research degree in a specialist lab.",
  "ধাতুবিদ্যা, ইলেকট্রন মাইক্রোস্কোপি ও কম্পোজিট। কোর্সভিত্তিক মাস্টার্স ও গবেষণা ডিগ্রির পার্থক্য দেখুন।",
  "Cambridge,www.msm.cam.ac.uk",
  "Oxford,www.materials.ox.ac.uk",
  "Birmingham,www.birmingham.ac.uk/schools/metallurgy-materials"
 ],
 [
  "de",
  "Germany",
  "জার্মানি",
  "Focus on lightweight alloys, steel and additive manufacturing. Look for industry thesis projects and doctoral research contracts.",
  "হালকা সংকর, ইস্পাত ও থ্রিডি প্রিন্টিং। শিল্পপ্রতিষ্ঠানে থিসিস ও গবেষণা চুক্তির সুযোগ দেখুন।",
  "KIT,www.kit.edu/english/",
  "TU Munich,www.tum.de/en/",
  "TU Darmstadt,www.mawi.tu-darmstadt.de"
 ],
 [
  "au",
  "Australia",
  "অস্ট্রেলিয়া",
  "Study mineral processing, corrosion and solar materials. Ask about pilot plants, industry partners and RTP support.",
  "খনিজ প্রক্রিয়াকরণ, ক্ষয় ও সৌরকোষ। পাইলট প্ল্যান্ট, শিল্প সহযোগিতা ও RTP তহবিল দেখুন।",
  "Sydney,www.sydney.edu.au",
  "UNSW Sydney,www.unsw.edu.au/science/our-schools/materials",
  "University of Queensland,smi.uq.edu.au"
 ],
 [
  "ca",
  "Canada",
  "কানাডা",
  "Explore extractive metallurgy, welding and sustainable polymers. Check supervisor funding for a thesis MASc or MSc.",
  "ধাতু নিষ্কাশন, ওয়েল্ডিং ও টেকসই পলিমার। থিসিসভিত্তিক MASc বা MSc-তে সুপারভাইজারের অর্থায়ন দেখুন।",
  "UBC,mtrl.ubc.ca",
  "McMaster,www.eng.mcmaster.ca/materials/",
  "McGill,www.mcgill.ca/materials/"
 ],
 [
  "jp",
  "Japan",
  "জাপান",
  "Research magnets, structural ceramics and battery electrodes. Find a host lab and check the MEXT nomination route.",
  "চুম্বক, সিরামিক ও ব্যাটারি ইলেকট্রোড। গবেষণাগার বেছে MEXT মনোনয়নের নিয়ম দেখুন।",
  "Tohoku,www.imr.tohoku.ac.jp",
  "University of Tokyo,www.material.t.u-tokyo.ac.jp",
  "Kyoto,www.kyoto-u.ac.jp/en"
 ],
 [
  "cn",
  "China",
  "চীন",
  "Investigate energy storage, nanostructures and functional coatings. Check the language of instruction and lab equipment.",
  "শক্তি সঞ্চয়, ন্যানোস্ট্রাকচার ও বিশেষ আবরণ। শিক্ষার ভাষা ও ল্যাবের যন্ত্রপাতি দেখুন।",
  "Tsinghua,www.tsinghua.edu.cn/en/",
  "Zhejiang,www.zju.edu.cn/english/",
  "Shanghai Jiao Tong,en.sjtu.edu.cn"
 ],
 [
  "kr",
  "South Korea",
  "দক্ষিণ কোরিয়া",
  "Work on displays, semiconductor processing and cathodes. Compare lab projects with industrial research partnerships.",
  "ডিসপ্লে, সেমিকন্ডাক্টর ও ক্যাথোড। শিল্পপ্রতিষ্ঠানের সঙ্গে যৌথ গবেষণা আছে কি না দেখুন।",
  "KAIST,mse.kaist.ac.kr",
  "POSTECH,www.postech.ac.kr",
  "Seoul National University,en.snu.ac.kr"
 ],
 [
  "ch",
  "Switzerland",
  "সুইজারল্যান্ড",
  "Combine computational design, soft matter and microscopy. Check research group vacancies for paid doctoral positions.",
  "গণনাভিত্তিক নকশা, সফট ম্যাটার ও মাইক্রোস্কোপি। বেতনভুক্ত পিএইচডি পদ খুঁজুন।",
  "Fribourg,www.ami.swiss/",
  "EPFL,www.epfl.ch",
  "University of Basel,www.unibas.ch"
 ],
 [
  "sg",
  "Singapore",
  "সিঙ্গাপুর",
  "Study flexible electronics, thin films and biomedical devices. Look for access to shared fabrication and imaging facilities.",
  "নমনীয় ইলেকট্রনিকস, পাতলা ফিল্ম ও চিকিৎসা যন্ত্র। ফ্যাব্রিকেশন ও ইমেজিং সুবিধা দেখুন।",
  "NTU,www.ntu.edu.sg/mse",
  "NUS,cde.nus.edu.sg/mse/",
  "SUTD,www.sutd.edu.sg"
 ],
 [
  "nl",
  "Netherlands",
  "নেদারল্যান্ডস",
  "Explore sustainable composites, photonics and polymers. Compare thesis tracks and advertised doctoral projects.",
  "টেকসই কম্পোজিট, ফোটোনিকস ও পলিমার। থিসিস ও পিএইচডি প্রকল্পের বিজ্ঞপ্তি দেখুন।",
  "TU Delft,www.tudelft.nl/en/",
  "TU Eindhoven,www.tue.nl/en/",
  "Twente,www.utwente.nl/en/"
 ],
 [
  "fr",
  "France",
  "ফ্রান্স",
  "Study nuclear materials, mechanics and energy conversion. Look for master’s internships linked to research institutes.",
  "পারমাণবিক ম্যাটেরিয়ালস, বলবিদ্যা ও শক্তি রূপান্তর। গবেষণাকেন্দ্রে মাস্টার্স ইন্টার্নশিপ দেখুন।",
  "Paris-Saclay,www.universite-paris-saclay.fr/en",
  "Grenoble Alpes,www.univ-grenoble-alpes.fr",
  "PSL,psl.eu/en"
 ],
 [
  "se",
  "Sweden",
  "সুইডেন",
  "Study low-carbon steel, biomaterials and circular manufacturing. Check for thesis collaborations with Nordic producers.",
  "কম কার্বন নিঃসরণের ইস্পাত, জৈব ম্যাটেরিয়ালস ও পুনর্ব্যবহার। শিল্পপ্রতিষ্ঠানের সঙ্গে থিসিস দেখুন।",
  "KTH,www.kth.se/en",
  "Chalmers,www.chalmers.se/en/",
  "Linköping,liu.se/en"
 ],
 [
  "it",
  "Italy",
  "ইতালি",
  "Explore automotive alloys, engineering ceramics and conservation. Compare industrial placements and lab-based MSc projects.",
  "গাড়ির সংকর, সিরামিক ও ঐতিহ্য সংরক্ষণের ম্যাটেরিয়ালস। ইন্টার্নশিপ ও গবেষণার সুযোগ দেখুন।",
  "Politecnico di Milano,www.polimi.it/en/",
  "Politecnico di Torino,www.polito.it/en",
  "Padua,www.unipd.it/en/"
 ],
[
  "ru",
  "Russia",
  "রাশিয়া",
  "Explore physical metallurgy, powder processing and advanced alloys. Compare microscopy facilities and check the teaching language before applying.",
  "ভৌত ধাতুবিদ্যা, ধাতব গুঁড়া থেকে যন্ত্রাংশ তৈরি ও উন্নত সংকর নিয়ে গবেষণা দেখুন। আবেদনের আগে মাইক্রোস্কোপির সুবিধা ও শিক্ষার ভাষা জেনে নিন।",
  "MISIS,en.misis.ru/",
  "Peter the Great St. Petersburg Polytechnic University,english.spbstu.ru/",
  "Tomsk State University,en.tsu.ru/"
]
]
const examples=[
 [
  "Read steel micrographs and tensile results to adjust rolling and cooling so rebar meets its strength and ductility targets.",
  "রডের শক্তি ও নমনীয়তা ঠিক রাখতে মাইক্রোস্ট্রাকচার ও টেনসাইল টেস্ট দেখে রোলিং ও শীতলকরণ নিয়ন্ত্রণ করুন।"
 ],
 [
  "Check weld defects and heat-affected zones, then select coatings that protect exposed frames from rust.",
  "ওয়েল্ডের ত্রুটি ও তাপপ্রভাবিত অঞ্চল পরীক্ষা করে কাঠামোর মরিচা প্রতিরোধে আবরণ বাছাই করুন।"
 ],
 [
  "Relate firing temperature to porosity and shrinkage to reduce warped tiles and glaze cracks.",
  "পোড়ানোর তাপমাত্রা, ছিদ্র ও সংকোচনের সম্পর্ক দেখে টাইলস বেঁকে যাওয়া ও গ্লেজে ফাটল কমান।"
 ],
 [
  "Choose resin grades and adjust melt flow to prevent brittle pipes and uneven moulded parts.",
  "রেজিনের গ্রেড ও গলিত পলিমারের প্রবাহ নিয়ন্ত্রণ করে পাইপের ভঙ্গুরতা ও ছাঁচের ত্রুটি কমান।"
 ],
 [
  "Test film thickness, adhesion and salt exposure to select a paint system for humid environments.",
  "আর্দ্র পরিবেশের জন্য রং বাছতে স্তরের পুরুত্ব, আসঞ্জন ও লবণজনিত ক্ষয় পরীক্ষা করুন।"
 ],
 [
  "Compare insulation foams and investigate cracking in formed sheet metal or refrigerator liners.",
  "ফ্রিজের নিরোধক ফোম তুলনা করুন এবং ধাতব শিট বা ভেতরের আবরণে ফাটলের কারণ খুঁজুন।"
 ],
 [
  "Inspect welded joints without cutting them and track seawater corrosion to plan hull repairs.",
  "জোড় না কেটে ত্রুটি পরীক্ষা ও লবণপানির ক্ষয় মেপে জাহাজের মেরামত পরিকল্পনা করুন।"
 ],
 [
  "Analyse alloy composition, calibrate testing methods and check whether products meet national standards.",
  "সংকরের গঠন বিশ্লেষণ, পরীক্ষাপদ্ধতির নির্ভুলতা যাচাই ও জাতীয় মান অনুসরণ পরীক্ষা করুন।"
 ],
 [
  "Examine electrode degradation and pipe corrosion to identify when equipment needs replacement.",
  "ইলেকট্রোডের অবক্ষয় ও পাইপের ক্ষয় দেখে কখন যন্ত্রাংশ বদলাতে হবে নির্ধারণ করুন।"
 ],
 [
  "Connect clinker phases and particle size to setting time and compressive strength.",
  "ক্লিংকারের দশা ও কণার আকার কীভাবে জমাট বাঁধার সময় ও চাপসহন ক্ষমতা বদলায় তা নির্ণয় করুন।"
 ],
 [
  "Test packaging barriers against moisture and compare incoming materials across suppliers.",
  "আর্দ্রতা রোধে প্যাকেজিং পরীক্ষা ও বিভিন্ন সরবরাহকারীর কাঁচামালের মান তুলনা করুন।"
 ],
 [
  "Read material certificates, compare lifetime cost and explain grade choices to clients.",
  "ম্যাটেরিয়াল সনদ যাচাই, পুরো ব্যবহারকালের খরচ তুলনা ও ক্রেতাকে গ্রেড নির্বাচনের কারণ বোঝান।"
 ],
 [
  "Test heat resistance and fatigue life to qualify turbine parts and lightweight airframes.",
  "টারবাইন ও বিমানের হালকা কাঠামোর জন্য তাপসহন ক্ষমতা ও পুনরাবৃত্ত লোডে আয়ু পরীক্ষা করুন।"
 ],
 [
  "Evaluate battery ageing, crash-resistant alloys and joints between different body materials.",
  "ব্যাটারির অবক্ষয়, সংঘর্ষসহন সংকর ও ভিন্ন ম্যাটেরিয়ালসের জোড় পরীক্ষা করুন।"
 ],
 [
  "Measure film defects and trace chip failures to contamination or stresses in packaging.",
  "ফিল্মের ত্রুটি শনাক্ত করে দূষণ বা প্যাকেজিংয়ের চাপ কীভাবে চিপ নষ্ট করে তা খুঁজুন।"
 ],
 [
  "Use phase diagrams to improve metal recovery and control impurities in recycled alloys.",
  "দশা চিত্র ব্যবহার করে ধাতু পুনরুদ্ধার বাড়ান ও পুনর্ব্যবহৃত সংকরের অপদ্রব্য নিয়ন্ত্রণ করুন।"
 ],
 [
  "Connect polymer chain structure to flexibility, adhesion and chemical resistance.",
  "পলিমার শৃঙ্খলের গঠন থেকে নমনীয়তা, আসঞ্জন ও রাসায়নিক প্রতিরোধের সম্পর্ক নির্ণয় করুন।"
 ],
 [
  "Study capacity loss in cells and coating damage on turbine blades under thermal cycling.",
  "ব্যাটারির ধারণক্ষমতা হ্রাস এবং তাপচক্রে টারবাইন ব্লেডের আবরণের ক্ষতি পরীক্ষা করুন।"
 ],
 [
  "Measure wear and corrosion of implants and check how sterilisation changes polymers.",
  "ইমপ্ল্যান্টের ঘর্ষণ ও ক্ষয় মাপুন এবং জীবাণুমুক্তকরণে পলিমারের পরিবর্তন পরীক্ষা করুন।"
 ],
 [
  "Relate surface flaws to glass fracture and test protective coatings for scratch resistance.",
  "কাচের পৃষ্ঠের ত্রুটির সঙ্গে ভাঙনের সম্পর্ক ও আঁচড় প্রতিরোধী আবরণের কার্যকারিতা পরীক্ষা করুন।"
 ]
]
const funds=[
['US research assistantships','MSc / PhD · USA','A professor’s grant can pay a stipend and tuition for research work. Check summer pay, fees and renewal in your offer.','গবেষণা অনুদান থেকে ভাতা ও টিউশন মিলতে পারে। অফারে গ্রীষ্মকালীন ভাতা, ফি ও নবায়ন দেখুন।','dmse.mit.edu/education/graduate-program/funding-opportunities/'],
['Fulbright Foreign Student','Graduate · USA','Check the Bangladesh call for eligible master’s fields. Tuition, living support, travel and duration depend on the award.','বাংলাদেশের বিজ্ঞপ্তিতে মাস্টার্সের বিষয় দেখুন। টিউশন, ভাতা, যাতায়াত ও মেয়াদ বৃত্তিভেদে আলাদা।','foreign.fulbrightonline.org/apply'],
['Erasmus Mundus','Master’s · Europe','€1,400 a month for 12, 18 or 24 months. Scholarship holders pay no tuition. Apply to each consortium.','১২, ১৮ বা ২৪ মাস প্রতি মাসে €১,৪০০। বৃত্তিপ্রাপ্তদের টিউশন লাগে না। কনসোর্টিয়ামে আবেদন করুন।','erasmus-plus.ec.europa.eu/opportunities/opportunities-for-individuals/students/erasmus-mundus-joint-masters'],
['DAAD','Master’s / PhD · Germany','Many master’s awards offer €992 a month for 1-2 years plus insurance. Doctoral rates and eligibility vary by call.','অনেক মাস্টার্স বৃত্তিতে ১-২ বছর মাসে €৯৯২ ও বিমা। পিএইচডির হার ও যোগ্যতা বিজ্ঞপ্তিভেদে আলাদা।','www.daad.de/en/studying-in-germany/scholarships/daad-scholarships/'],
['MEXT','Research · Japan','¥143,000-145,000 monthly, tuition and eligible travel. Typically 2 years for a master’s or 3 for a doctorate, excluding preparation.','মাসে ¥১৪৩,০০০-১৪৫,০০০, টিউশন ও শর্তসাপেক্ষে যাতায়াত। প্রস্তুতি বাদে সাধারণত মাস্টার্স ২ বছর, পিএইচডি ৩।','www.studyinjapan.go.jp/en/planning/scholarships/mext-scholarships/'],
['NSF GRFP','Graduate · USA','US citizens, nationals or permanent residents only. $37,000 stipend per year for 3 of 5 years, plus $16,000 yearly to the institution.','শুধু মার্কিন নাগরিক, ন্যাশনাল বা স্থায়ী বাসিন্দা। ৫ বছরের মধ্যে ৩ বছর বছরে $৩৭,০০০, প্রতিষ্ঠান পায় $১৬,০০০।','www.nsfgrfp.org/'],
['MIT · Materials','PhD · USA','Research and teaching appointments or fellowships can cover tuition and stipend. Confirm the annual package with DMSE.','গবেষণা, পাঠদান বা ফেলোশিপে টিউশন ও ভাতা। বার্ষিক প্যাকেজ DMSE থেকে নিশ্চিত করুন।','dmse.mit.edu/education/graduate-program/funding-opportunities/'],
['Stanford · Materials','PhD · USA','Check fellowship and assistantship terms for tuition and living support. Master’s funding is separate.','ফেলোশিপ ও সহকারী পদের টিউশন ও ভাতার শর্ত দেখুন। মাস্টার্সের অর্থায়ন আলাদা।','mse.stanford.edu/academics-admissions/financial-aid-information'],
['Oxford · Clarendon','Master’s / DPhil · UK','Course fees and a living grant normally cover the fee liability period. Apply by the relevant course funding deadline.','সাধারণত ফি প্রযোজ্য মেয়াদে কোর্স ফি ও জীবনযাত্রার ভাতা। কোর্সের বৃত্তির সময়সীমা দেখুন।','www.ox.ac.uk/clarendon'],
['Gates Cambridge','Postgraduate · UK','Eligible courses receive fees, maintenance and travel support. PhD maintenance can run for up to 4 years.','যোগ্য কোর্সে ফি, জীবনযাত্রা ও যাতায়াত সহায়তা। পিএইচডিতে সর্বোচ্চ ৪ বছর ভাতা।','www.gatescambridge.org/']]
funds.push(
['Australian Government RTP','Research master’s / PhD · Australia','Universities award fee offsets, stipends or allowances. ANU lists A$40,475 a year for 3.5 years for its 2027 full-time stipend. Other offers differ.','বিশ্ববিদ্যালয়ভেদে ফি মওকুফ, ভাতা বা অন্যান্য সহায়তা। ANU-তে ২০২৭ সালের পূর্ণকালীন ভাতা বছরে ৪০,৪৭৫ অস্ট্রেলীয় ডলার, মেয়াদ ৩.৫ বছর।','www.anu.edu.au/study/scholarships/find-a-scholarship/australian-government-research-training-program-agrtp-stipend'],
['KFUPM Scholarships','Thesis MSc / PhD · Saudi Arabia','Check the full-time research track. Awards can include tuition, a monthly stipend and housing. Confirm the amount and duration in the offer.','পূর্ণকালীন গবেষণা প্রোগ্রামে টিউশন, মাসিক ভাতা ও আবাসন সহায়তা পাওয়া যেতে পারে। অঙ্ক ও মেয়াদ অফারে দেখুন।','www.kfupm.edu.sa/study/master-of-science-thesis-based-phd'])
const docs=[
['Academic CV · US','Lead with education, research, methods and results. Omit photos and personal identifiers.','শিক্ষা, গবেষণা, পদ্ধতি ও ফল আগে দিন। ছবি ও ব্যক্তিগত পরিচয় নম্বর বাদ দিন।','capd.mit.edu/resources/cvs/'],
['European CV · Europass','Use Europass if requested. List experience newest first and specify language proficiency.','চাইলে Europass ব্যবহার করুন। সাম্প্রতিক অভিজ্ঞতা আগে দিন, ভাষার দক্ষতা লিখুন।','europa.eu/europass/en/create-europass-cv'],
['Statement of purpose','Connect one research question to your project, results and the target lab.','গবেষণার প্রশ্ন, নিজের কাজ ও ফলের সঙ্গে পছন্দের ল্যাবের সম্পর্ক দেখান।','grad.berkeley.edu/admissions/steps-to-apply/requirements/statement-purpose/'],
['Letter of recommendation','Ask a supervisor who knows your work. Share your CV, project summary and deadlines.','কাজ জানেন এমন শিক্ষককে সিভি, প্রকল্পের সারাংশ ও সময়সীমা দিন।','gradadmissions.stanford.edu/apply/recommendations'],
['Email a professor','Name a specific paper, explain your relevant result and ask about a funded opening. Attach a short CV.','একটি পেপার ও নিজের প্রাসঙ্গিক ফল উল্লেখ করে অর্থায়িত পদ আছে কি না জিজ্ঞেস করুন। সিভি দিন।','www.grad.ubc.ca/prospective-students/research-supervisors'],
['PhD checklist','Prepare transcripts, CV, statement, references and required tests. Show experimental design, data analysis and scientific writing in a project.','ট্রান্সক্রিপ্ট, সিভি, উদ্দেশ্যপত্র, সুপারিশ ও প্রয়োজনীয় পরীক্ষার ফল রাখুন। প্রকল্পে পরীক্ষা পরিকল্পনা, ডেটা বিশ্লেষণ ও লেখার দক্ষতা দেখান।','gradadmissions.stanford.edu/apply/application-overview']]
const link=(name,url)=>{let search=url.startsWith('?'),host=url.split('/')[0].split('.').slice(-2).join('.').replace('bmwgroup.jobs','bmwgroup.com')
return '<a class="out" target="_blank" rel="noopener noreferrer" href="'+(search?'https://www.google.com/search?q='+encodeURIComponent(url.slice(1)):'https://'+url)+'">'+(marks.includes(host)?'<img alt="" src="assets/atlas/marks/'+host+'.png">':'')+name+(search?L(' · Search',' · খুঁজুন'):'')+' ↗</a>'}
const grid=(arr,fn,cl='')=>'<div class="ag '+cl+'">'+arr.map(a=>'<article>'+fn(a)+'</article>').join('')+'</div>'
const note=s=>'<p class="hint">'+s+'</p>',section=s=>'<h2>'+s+'</h2>'
function study(){if(bd)return grid(schools,([code,img,city,year,dept,url,en,bn,fac])=>`<header><img class="crest ${img}" src="assets/atlas/${img}.png" alt=""><div><h2>${code}</h2><small>${city} · ${year}</small></div></header><strong>B.Sc. Engineering${code==='BUET'?' · M.Sc. · PhD':''}<br>${dept==='MME'?'Materials and Metallurgical Engineering':'Materials Science and Engineering'}</strong><p>${L(en,bn)}</p><small>${L('Facilities & training','সুবিধা ও প্রশিক্ষণ')}</small><p>${fac}</p><footer>${link(dept+' Department',url)}${img==='k'?link(code,url.split('/')[0]):''}</footer>`,'campus')
return section(L('Where to study','কোথায় পড়বেন'))+note(L('15 study destinations, with three selected universities per country. Listed by research interests, not rank.','গবেষণার বিষয় অনুযায়ী ১৫টি দেশে তিনটি করে নির্বাচিত বিশ্ববিদ্যালয়। এটি র‍্যাঙ্কিং নয়।'))+grid(regions,([id,en,bn,a,b,...links])=>`<div aria-hidden="true" class="countryFlag" style="background-image:url(assets/atlas/flags/${id}.svg)"></div><h3>${L(en,bn)}</h3><p>${L(a,b)}</p><footer>${links.map(pair=>link(...pair.split(','))).join('')}</footer>`,'countries')+section(L('Master’s & PhD funding','মাস্টার্স ও পিএইচডি অর্থায়ন'))+note(L('Amounts are indicative. Check each linked call for current rates, deadlines and eligibility for Bangladesh.','অঙ্কগুলো ধারণা দেওয়ার জন্য। বর্তমান হার, শেষ তারিখ ও বাংলাদেশের যোগ্যতা লিংকের বিজ্ঞপ্তিতে দেখুন।'))+grid(funds,([a,d,b,c,u])=>'<small>'+d+'</small><h3>'+a+'</h3><p>'+L(b,c)+'</p><footer>'+link(L('Funding details','বৃত্তির তথ্য'),u)+(a.startsWith('KFUPM')?link('KFUPM','www.kfupm.edu.sa/study/international-students/fees-and-scholarships'):'')+'</footer>','pair')+section(L('Prepare your application','আবেদন প্রস্তুতি'))+grid(docs,([a,b,c,u])=>'<h3>'+a+'</h3><p>'+L(b,c)+'</p><footer>'+link(L('Open guide','গাইড দেখুন'),u)+'</footer>')}
function jobs(){return note(L('Explore employers, not live vacancies. Check location, citizenship and work authorisation before applying.','এগুলো সম্ভাব্য কর্মস্থল। আবেদনের আগে শূন্যপদ, অবস্থান, নাগরিকত্ব ও কাজের অনুমতির শর্ত দেখুন।'))+grid(bd?local:globalJobs,([a,b,c,list])=>'<h3>'+a+'</h3><p>'+L(b,c)+'.</p><p class="example"><b>MME/MSE · </b>'+L(...examples[(bd?0:local.length)+(bd?local:globalJobs).findIndex(row=>row[0]===a)])+'</p><div class="links">'+list.split(',').map(s=>link(...s.split('|'))).join('')+'</div>','pair')}
let previous;function render(){let key=location.hash+document.documentElement.lang;if(key===previous)return;previous=key;
let part=location.hash.slice(1),inside=['study','jobs'].includes(part),title=bd?L('MME/MSE in Bangladesh','বাংলাদেশে MME/MSE'):L('Materials Worldwide','বিশ্বজুড়ে ম্যাটেরিয়ালস'),labels=[L('Study','পড়াশোনা'),L('Jobs','চাকরি')],desc=bd?[L('6 universities, degrees and facilities','৬টি বিশ্ববিদ্যালয়, ডিগ্রি ও সুবিধা'),L('Industries and employers in Bangladesh','দেশের শিল্প ও প্রতিষ্ঠান')]:[L('Research, scholarships and applications','গবেষণা, বৃত্তি ও আবেদন'),L('Global industries and employers','বিশ্বের শিল্প ও প্রতিষ্ঠান')]
root.innerHTML='<a class="aback" href="'+(inside?'#home':'infinity.html')+'">← '+(inside?title:L('Miscellaneous','বিবিধ'))+'</a>'+(inside?'<div class="band '+part+'"><small>'+title+'</small><h1>'+labels[+(part==='jobs')]+'</h1></div>'+(part==='study'?study():jobs()):`<div class="ah"><div><small>MI 360 / ${bd?'07':'08'}</small><h1>${title}</h1><p>${L('Drag to rotate · Scroll to zoom','টেনে ঘোরান · স্ক্রলে জুম করুন')}</p></div><div data-geo="${bd?'bd':'world'}"></div></div><div class="ag pair">${['study','jobs'].map((k,i)=>'<a class="route '+k+'" href="#'+k+'"><h2>'+labels[i]+' ↗</h2><p>'+desc[i]+'</p></a>').join('')}</div>`)+(bd?'<a class="next" href="worldwide.html">'+L('Materials Worldwide','বিশ্বজুড়ে ম্যাটেরিয়ালস')+' →</a>':'')
}
addEventListener('hashchange',()=>{render();scrollTo(0,0)})
addEventListener('mi360:language-change',render);render()
})()
