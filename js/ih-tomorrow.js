(() => {
  const topics = [
    [
      "Graphene",
      "One honeycomb sheet of carbon. Strong in tension, it carries heat and charge in-plane.|মৌচাকের মতো এক স্তর কার্বন। টানে শক্ত, তল বরাবর তাপ ও চার্জ বহন করে।",
      "Flexible electrodes|নমনীয় ইলেকট্রোড",
      "Transfer tears sheets. Grow larger continuous films.|সরানোর সময় ছিঁড়ে যায়। বড় অখণ্ড স্তর তৈরি করুন।",
    ],
    [
      "Carbon nanotubes",
      "Single or nested carbon cylinders. Wrapping angle and diameter can make a tube metallic or semiconducting. High axial strength.|এক বা একাধিক সমকেন্দ্রিক কার্বন নল। মোড়ানোর কোণ ও ব্যাসভেদে ধাতব বা অর্ধপরিবাহী আচরণ করে। লম্বালম্বি টানে শক্ত।",
      "Reinforcement in polymer composites|পলিমারে ভার বহনকারী আঁশ",
      "Bundles limit load transfer. Improve dispersion and bonding.|জট বাঁধলে ভার ছড়ায় না। সমবণ্টন ও বন্ধন উন্নত করুন।",
    ],
    [
      "MXenes",
      "Conductive sheets such as Ti₃C₂Tₓ. Surface groups like O, OH and F affect ion access.|Ti₃C₂Tₓ-এর মতো পরিবাহী পাত। পৃষ্ঠের O, OH ও F আয়নের প্রবেশ নিয়ন্ত্রণ করে।",
      "Supercapacitor electrodes|সুপারক্যাপাসিটরের ইলেকট্রোড",
      "Oxidation degrades sheets. Test protective surface chemistry.|জারণে পাত নষ্ট হয়। প্রতিরক্ষামূলক পৃষ্ঠ পরীক্ষা করুন।",
    ],
    [
      "High-entropy alloys",
      "Several major elements share lattice sites. Some form multiple phases. Local distortions can hinder slip.|একাধিক প্রধান মৌল একই জালকে বসে। কখনও একাধিক দশা হয়। স্থানীয় বিকৃতি স্খলন আটকাতে পারে।",
      "Hot structural parts under study|উচ্চ তাপের কাঠামো নিয়ে গবেষণা",
      "Some strong alloys are brittle. Balance phases for toughness.|কিছু শক্ত সংকর ভঙ্গুর। ভাঙন কমাতে দশার অনুপাত বদলান।",
    ],
    [
      "Metal-organic frameworks",
      "Organic links join metal nodes around open pores. Molecules bind selectively inside.|জৈব সেতু দিয়ে যুক্ত ধাতব কেন্দ্রের মাঝে ফাঁপা স্থান। সেখানে নির্দিষ্ট অণু আটকে যায়।",
      "Gas storage, separation and catalysis|গ্যাস সঞ্চয়, পৃথকীকরণ ও অনুঘটন",
      "Water can disrupt links. Screen humidity-resistant linkers.|পানিতে বন্ধন ভাঙতে পারে। আর্দ্রতা সহনশীল সেতু খুঁজুন।",
    ],
    [
      "Self-healing materials|স্বমেরামতকারী উপাদান",
      "Cracks break capsules and release a sealant. Other polymers use reversible bonds.|ফাটলে ক্যাপসুল ভেঙে সিল করার তরল বেরোয়। কিছু পলিমারে বন্ধন নতুন করে গড়ে ওঠে।",
      "Scratch repair in coatings and crack sealing in concrete|প্রলেপের আঁচড় ও কংক্রিটের ফাটল মেরামত",
      "Capsules empty once. Design repeatable repair cycles.|ক্যাপসুল একবারেই ফুরায়। বারবার মেরামতের উপায় খুঁজুন।",
    ],
    [
      "Solid-state batteries|কঠিন ইলেকট্রোলাইটের ব্যাটারি",
      "A solid ion conductor separates e.g. lithium metal and a layered oxide. Less flammable solvent can reduce fire risk.|কঠিন আয়ন পরিবাহী লিথিয়াম ধাতু ও স্তরযুক্ত অক্সাইডকে আলাদা রাখে। দাহ্য দ্রাবক কমলে আগুনের ঝুঁকি কমতে পারে।",
      "Electric vehicle cells|বৈদ্যুতিক গাড়ির সেল",
      "Contact loss impedes ions. Engineer compliant interfaces to resist cracking and shorts.|সংযোগ ছুটলে আয়ন আটকে যায়। ফাটল ও শর্ট ঠেকাতে নমনীয় সংযোগ তৈরি করুন।",
    ],
    [
      "Metamaterials",
      "Patterned units steer waves. Some electromagnetic designs refract negatively in a narrow band.|নকশা করা একক তরঙ্গের দিক বদলায়। কিছু বিন্যাসে সীমিত কম্পাঙ্কে ঋণাত্মক প্রতিসরণ হয়।",
      "Acoustic noise barriers|শব্দ আটকানোর দেয়াল",
      "Resonators work near a tuned frequency. Combine several sizes.|অনুনাদক নির্দিষ্ট কম্পাঙ্কের কাছে কাজ করে। বিভিন্ন আকার মিলিয়ে দেখুন।",
    ],
    [
      "Quantum materials|কোয়ান্টাম উপাদান",
      "Collective quantum behaviour can order magnetic moments or let paired electrons flow without DC resistance below a critical temperature.|সম্মিলিত কোয়ান্টাম আচরণে চৌম্বক ভ্রামক সুশৃঙ্খল হয় অথবা সংকট তাপমাত্রার নিচে জোড়া ইলেকট্রন বিনা রোধে চলে।",
      "Superconducting quantum circuits|অতিপরিবাহী কোয়ান্টাম সার্কিট",
      "Cooling is costly. Seek robust superconductivity at higher temperatures.|শীতল করা ব্যয়বহুল। বেশি তাপমাত্রায় স্থিতিশীল অতিপরিবাহিতা খুঁজুন।",
    ],
    [
      "Halide perovskites",
      "An ABX₃ framework absorbs light strongly.|ABX₃ কাঠামো প্রচুর আলো শোষণ করে।",
      "Tandem solar cells|স্তরযুক্ত সৌরকোষ",
      "Moisture damage calls for better seals.|আর্দ্রতা ঠেকাতে উন্নত আবরণ খুঁজুন।",
    ],
    [
      "Bio-inspired laminates|প্রকৃতি অনুপ্রাণিত স্তর",
      "Nacre-like staggered tiles turn cracks aside.|ঝিনুকের খোলসের মতো সাজানো পাত ফাটলের পথ ঘুরিয়ে দেয়।",
      "Impact shields|আঘাতরোধী ঢাল",
      "Layer bonding is slow. Scale up assembly.|স্তর জোড়া দিতে সময় লাগে। দ্রুত উৎপাদন পরীক্ষা করুন।",
    ],
    [
      "Shape-memory alloys",
      "Smart NiTi changes crystal structure and recovers shape on heating.|NiTi-এর স্ফটিক বিন্যাস বদলায়, তাপে আগের আকার ফেরে।",
      "Thermal actuators|তাপচালিত যন্ত্র",
      "Repeated cycling causes fatigue. Improve cycle life.|বারবার ব্যবহারে ক্ষতি জমে। আয়ু বাড়ান।",
    ],
    [
      "Advanced ceramics|উন্নত সিরামিক",
      "Local phase change in stabilized zirconia can compress a crack tip.|স্থিতিশীল জিরকোনিয়ায় স্থানীয় দশা পরিবর্তন ফাটলের মুখে চাপ দেয়।",
      "Dental crowns|দাঁতের মুকুট",
      "Moist ageing needs stable grain sizes.|আর্দ্র পরিবেশে স্থায়ী দানার মাপ খুঁজুন।",
    ],
    [
      "Ultra-high temperature ceramics",
      "ZrB₂ has strong bonds and a very high melting point.|ZrB₂-এর বন্ধন শক্ত ও গলনাঙ্ক খুব বেশি।",
      "Hot leading edges|অতি উত্তপ্ত অগ্রভাগ",
      "Oxidation limits life. Study protective scales.|জারণে আয়ু কমে। রক্ষাকারী স্তর পরীক্ষা করুন।",
    ],
    [
      "2D semiconductors",
      "A single MoS₂ sheet has a direct band gap.|এক স্তর MoS₂-তে সরাসরি ব্যান্ড গ্যাপ থাকে।",
      "Thin transistors|পাতলা ট্রানজিস্টর",
      "Contact resistance wastes power. Tune metal contacts.|সংযোগের রোধে শক্তি নষ্ট হয়। উপযুক্ত ধাতু খুঁজুন।",
    ],
    [
      "Thermal protection|তাপ সুরক্ষা",
      "A porous ablator chars and loses mass to carry heat away.|ছিদ্রযুক্ত আবরণ পুড়ে ও ক্ষয়ে তাপ সরায়।",
      "Re-entry heat shields|বায়ুমণ্ডলে ফেরার তাপঢাল",
      "The surface recedes. Predict thickness loss.|পৃষ্ঠ ক্ষয় হয়। পুরুত্বের ক্ষয় পূর্বানুমান করুন।",
    ],
  ];
  const reading = [
    [
      "Electric Field Effect in Atomically Thin Carbon Films",
      "How can a film conduct and still let light through?|আলো যেতে দিয়েও কীভাবে বিদ্যুৎ চলে?",
      "Carbon atoms share mobile electrons across the sheet. A single layer absorbs little visible light, so a continuous film can act as a transparent contact. A tear interrupts the current path.|কার্বনের স্তর জুড়ে ইলেকট্রন চলতে পারে। এক স্তর দৃশ্যমান আলো খুব কম শোষণ করে বলে স্বচ্ছ সংযোগ বানানো যায়। ছিঁড়ে গেলে বিদ্যুৎ চলার পথ ভেঙে যায়।",
      "10.1126/science.1102896",
    ],
    [
      "Helical microtubules of graphitic carbon",
      "Why does alignment matter?|নলের দিক কেন জরুরি?",
      "Pull a bundle along its length and each tube can carry part of the load. In a plastic matrix, the interface must grip each tube. A loose bundle slips instead.|লম্বালম্বি টানলে প্রতিটি নল ভারের অংশ নেয়। প্লাস্টিকের সঙ্গে নলের বন্ধন দুর্বল হলে নল পিছলে যায়।",
      "10.1038/354056a0",
    ],
    [
      "Two-Dimensional Nanocrystals Produced by Exfoliation of Ti₃AlC₂",
      "Where is charge stored?|চার্জ কোথায় জমে?",
      "Ions from a liquid can enter gaps between conductive sheets. Accessible surfaces let ions exchange charge quickly. Sheets packed too tightly block those routes.|তরলের আয়ন পরিবাহী পাতের ফাঁকে ঢোকে। উন্মুক্ত পৃষ্ঠে দ্রুত চার্জ বিনিময় হয়। পাত বেশি ঘেঁষে থাকলে পথ বন্ধ হয়।",
      "10.1002/adma.201102306",
    ],
    [
      "Nanostructured High-Entropy Alloys with Multiple Principal Elements",
      "What changes when several metals share a crystal?|একই স্ফটিকে কয়েকটি ধাতু থাকলে কী বদলায়?",
      "Atoms of different sizes disturb their neighbours. This can slow the motion of dislocations, the tiny defects that let metals bend permanently. Composition and heat treatment decide the result.|ভিন্ন আকারের পরমাণু পাশের বিন্যাস বদলায়। ফলে স্থায়ী বিকৃতির জন্য দায়ী রেখা ত্রুটি বা ডিসলোকেশনের গতি কমতে পারে। ফল নির্ভর করে সংযুতি ও তাপ প্রক্রিয়ার ওপর।",
      "10.1002/adem.200300567",
    ],
    [
      "The Chemistry and Applications of Metal-Organic Frameworks",
      "How can a solid sort gases?|কঠিন পদার্থ গ্যাস আলাদা করে কীভাবে?",
      "Imagine rooms joined by tiny doors. Door size controls which molecules enter. The chemistry of the walls controls which ones stay longer.|ক্ষুদ্র ঘরের দরজার মাপ ঠিক করে কোন অণু ঢুকবে। দেয়ালের রাসায়নিক প্রকৃতি ঠিক করে কোনটি বেশি সময় আটকে থাকবে।",
      "10.1126/science.1230444",
    ],
    [
      "Autonomic healing of polymer composites",
      "Can a scratch seal itself?|আঁচড় নিজেই বন্ধ হতে পারে?",
      "A crack ruptures small containers in the coating. Liquid flows into the gap and hardens. Sealing a leak does not guarantee that the original strength returns.|ফাটলে আবরণের ক্ষুদ্র ক্যাপসুল ভাঙে। তরল ফাঁকে গিয়ে শক্ত হয়। ছিদ্র বন্ধ হলেও আগের শক্তি পুরোপুরি নাও ফিরতে পারে।",
      "10.1038/35057232",
    ],
    [
      "A lithium superionic conductor",
      "How do ions cross a solid?|কঠিন স্তরে আয়ন চলে কীভাবে?",
      "Lithium ions hop between available sites in the electrolyte. Electrons take the external circuit. Even a small gap at an electrode can interrupt the ion path.|ইলেকট্রোলাইটের এক স্থান থেকে অন্য স্থানে লিথিয়াম আয়ন যায়। ইলেকট্রন বাইরের বর্তনী দিয়ে চলে। ইলেকট্রোডে সামান্য ফাঁকও আয়নের পথ আটকাতে পারে।",
      "10.1038/nmat3066",
    ],
    [
      "Locally Resonant Sonic Materials",
      "How can geometry quiet a sound?|আকৃতি কীভাবে শব্দ কমায়?",
      "A small cavity can resonate like a bottle when you blow across its mouth. An array of cavities can reduce sound transmission around a chosen frequency. Changing dimensions changes the frequency.|বোতলের মুখে ফুঁ দিলে যেমন অনুরণন হয়, ছোট গহ্বরেও তেমন হয়। গহ্বরের সারি নির্দিষ্ট কম্পাঙ্কের শব্দ চলাচল কমাতে পারে। মাপ বদলালে কম্পাঙ্ক বদলায়।",
      "10.1126/science.289.5485.1734",
    ],
    [
      "The rise of quantum materials",
      "Why does collective behaviour matter?|সম্মিলিত আচরণ কেন গুরুত্বপূর্ণ?",
      "Neighbouring magnetic moments can align and produce a large-scale magnetic response. Superconductivity is another collective effect. The magnetic model here illustrates ordering, not a measurement of resistance.|পাশাপাশি ক্ষুদ্র চৌম্বক মুহূর্ত একই দিকে সাজলে বড় পরিসরে চুম্বকত্ব দেখা যায়। অতিপরিবাহিতা আরেকটি সম্মিলিত ঘটনা। মডেলে চৌম্বক বিন্যাস দেখানো হয়েছে।",
      "10.1038/nphys3668",
    ],
    [
      "Organometal Halide Perovskites as Visible-Light Sensitizers for Photovoltaic Cells",
      "Why stack two solar cells?|দুটি সৌরকোষ স্তরে বসানো হয় কেন?",
      "A perovskite top layer can capture higher-energy photons and pass lower-energy light to silicon below. Tuning the composition changes which photons it absorbs.|ওপরের পেরোভস্কাইট বেশি শক্তির ফোটন শোষণ করে কম শক্তির আলো নিচের সিলিকনে পাঠাতে পারে। সংযুতি বদলালে শোষণের সীমা বদলায়।",
      "10.1021/ja809598r",
    ],
    [
      "Tough, Bio-Inspired Hybrid Materials",
      "Why is a shell hard to split?|ঝিনুকের খোলস সহজে ভাঙে না কেন?",
      "Hard plates overlap across thin softer seams. A crack must turn or pull plates apart, consuming energy along a longer path. Engineers copy that arrangement in layered composites.|নরম সংযোগের দুই পাশে শক্ত পাত আংশিক ওভারল্যাপ করে। ফাটলকে বাঁকতে বা পাত আলাদা করতে বাড়তি শক্তি খরচ করতে হয়।",
      "10.1126/science.1164865",
    ],
    [
      "A review of shape memory alloy research, applications and opportunities",
      "How does a wire remember a bend?|তার কীভাবে আগের আকৃতি ফিরে পায়?",
      "In a trained wire, deformation rearranges low-temperature crystal variants. Heating restores the parent phase and its preset shape. A permanent plastic bend will not reverse this way.|প্রশিক্ষিত তারে কম তাপের স্ফটিক বিন্যাস টানে বদলায়। গরম করলে মূল দশা ও নির্ধারিত আকৃতি ফেরে। স্থায়ী প্লাস্টিক বিকৃতি এভাবে ফেরে না।",
      "10.1016/j.matdes.2013.11.084",
    ],
    [
      "Ceramic steel?",
      "Can a crack trigger its own brake?|ফাটল নিজেই তার গতি কমাতে পারে?",
      "Stress near a crack can transform nearby zirconia grains. They expand slightly and squeeze the crack faces together, making further opening harder.|ডগার পীড়নে কাছের জিরকোনিয়া দানার দশা বদলাতে পারে। সামান্য প্রসারণে ফাটলের দুই তলে চাপ পড়ে। তাই ফাটল বাড়া কঠিন হয়।",
      "10.1038/258703a0",
    ],
    [
      "Refractory Diborides of Zirconium and Hafnium",
      "Is a high melting point enough?|গলনাঙ্ক বেশি হলেই চলে?",
      "A hot leading edge also faces oxygen and rapid temperature changes. Its surface can oxidise or crack long before the bulk melts. Protective layers must survive both effects.|গরম অগ্রভাগে অক্সিজেন ও দ্রুত তাপ পরিবর্তনের প্রভাব পড়ে। গলার অনেক আগেই জারণ বা ফাটল হতে পারে। আবরণকে দুটিই সামলাতে হয়।",
      "10.1111/j.1551-2916.2007.01583.x",
    ],
    [
      "Single-layer MoS₂ transistors",
      "How does an atomically thin switch work?|অতি পাতলা সুইচ কীভাবে কাজ করে?",
      "A gate voltage changes how many mobile charges occupy a thin channel. MoS₂ has an energy gap that lets the current turn down sharply, a useful feature in digital switches.|গেটের ভোল্টেজ পাতলা চ্যানেলে চলনশীল চার্জের সংখ্যা বদলায়। MoS₂ এর শক্তির ব্যবধান থাকায় কারেন্ট অনেক কমানো যায়। ডিজিটাল সুইচে এটি কাজে লাগে।",
      "10.1038/nnano.2010.279",
    ],
    [
      "Phenolic Impregnated Carbon Ablators (PICA) for Discovery class missions",
      "Why let a heat shield lose material?|তাপঢালের কিছু অংশ ক্ষয় হতে দেওয়া হয় কেন?",
      "During re-entry the surface decomposes and releases gases. Decomposition consumes energy and the char layer slows heat flow inward. The shield needs enough thickness for the entire trip.|বায়ুমণ্ডলে ফেরার সময় পৃষ্ঠ ভেঙে গ্যাস ছাড়ে। এতে শক্তি খরচ হয় আর পোড়া স্তর ভেতরে তাপ যাওয়া কমায়। পুরো যাত্রার জন্য যথেষ্ট পুরুত্ব লাগে।",
      "10.2514/6.1996-1911",
    ],
  ];
  function application(k) {
    const glass = "#89dacc",
      copper = "#e0a162";
    const plate = (x, y, w, h, c) =>
      '<rect x="' +
      x +
      '" y="' +
      y +
      '" width="' +
      w +
      '" height="' +
      h +
      '" rx="5" fill="' +
      c +
      '"/>';
    const wire = (d, c = glass, w = 3) =>
      '<path d="' +
      d +
      '" fill="none" stroke="' +
      c +
      '" stroke-width="' +
      w +
      '" stroke-linecap="round"/>';
    const rep = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
    const circle = (x, y, r, c) =>
      '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '"/>';
    const steel = "url(#appMetal)";
    const s = [
      wire("M66 88Q131 24 200 60T340 24", "#80e3da77", 32) +
        rep(5, (j) =>
          wire("M66 " + (76 + j * 6) + "q65 -64 134 -28t140 -36", "#cef9e9", 1),
        ),
      plate(55, 23, 290, 70, "#5f4f5b") +
        rep(9, (j) =>
          wire(
            "M61 " + (33 + j * 6) + "q62 -10 135 0t142 0",
            j % 2 ? glass : steel,
            4,
          ),
        ),
      rep(
        2,
        (i) =>
          plate(112 + 96 * i, 27, 80, 73, steel) +
          plate(143 + 96 * i, 14, 18, 13, copper) +
          rep(4, (j) => plate(123 + 96 * i, 35 + j * 15, 58, 6, "#182733")),
      ),
      rep(
        16,
        (j) =>
          '<g transform="rotate(' +
          j * 22.5 +
          ' 200 57)">' +
          wire("M200 47 Q183 33 201 12", steel, 10) +
          "</g>",
      ) + circle(200, 57, 16, steel),
      plate(61, 32, 275, 50, steel) +
        plate(160, 28, 80, 58, "#254855") +
        rep(18, (i) =>
          circle(
            75 + ((i * 69) % 154),
            42 + ((i * 11) % 31),
            5,
            i % 2 ? glass : copper,
          ),
        ) +
        rep(4, (i) => circle(260 + i * 21, 50 + 9 * (i % 2), 5, glass)),
      plate(60, 46, 280, 47, steel) +
        plate(60, 36, 280, 12, glass) +
        wire("M196 34L210 52L199 69", "#100d1e", 5) +
        circle(210, 52, 10, copper),
      plate(67, 20, 262, 77, steel) +
        plate(329, 42, 10, 26, copper) +
        rep(8, (i) => plate(73 + i * 32, 26, 26, 65, "#25535a")),
      rep(5, (i) => wire("M" + (55 + i * 21) + " 30 q22 27 0 54", copper)) +
        rep(6, (i) => plate(180 + i * 14, 17, 9, 79, steel)) +
        wire("M297 44q12 13 0 26", glass),
      plate(112, 11, 176, 92, "#23434c") +
        rep(5, (j) =>
          wire(
            "M" + (128 + j * 15) + " 26v54h" + (139 - j * 30) + "v-54",
            copper,
            4,
          ),
        ) +
        circle(200, 48, 11, glass),
      plate(77, 17, 246, 78, steel) +
        rep(24, (i) =>
          plate(
            82 + (i % 8) * 30,
            21 + Math.floor(i / 8) * 24,
            28,
            22,
            "#344370",
          ),
        ),
      rep(4, (j) =>
        rep(5, (i) =>
          plate(57 + i * 55 + (j % 2) * 15, 14 + j * 22, 51, 19, steel),
        ),
      ),
      rep(15, (i) =>
        wire("M" + (64 + i * 18) + " 80q-26 -47 2 -48t24 48", steel, 4),
      ),
      '<path d="M159 29Q152 8 199 21Q245 9 241 40L226 93Q212 115 201 63Q189 112 175 89Z" fill="' +
        steel +
        '"/>',
      wire("M314 17Q-55 49 315 100", steel, 9) +
        wire("M224 25Q44 54 224 88", copper, 5),
      plate(67, 71, 266, 22, steel) +
        plate(69, 59, 262, 10, glass) +
        plate(71, 22, 60, 37, copper) +
        plate(269, 22, 60, 37, copper) +
        plate(156, 28, 88, 23, steel),
      wire("M135 19Q265 160 321 28", steel, 20) +
        wire("M119 21Q263 186 332 30", copper, 10),
    ];
    return (
      '<svg viewBox="0 0 400 118" aria-hidden="true"><defs><linearGradient id="appMetal"><stop stop-color="#73788f"/><stop offset=".37" stop-color="#fff7e9"/><stop offset=".84" stop-color="#7c8291"/><stop offset="1" stop-color="#cec6b9"/></linearGradient></defs>' +
      s[k] +
      "</svg>"
    );
  }
  const outlook117=[["গ্রাফিন", "Some conductive inks use overlapping graphene flakes to carry current. Flexible displays need more uniform films that stay conductive after repeated bending.", "কিছু পরিবাহী কালিতে গ্রাফিনের পাতগুলো পরস্পর ছুঁয়ে বিদ্যুৎ চলার পথ তৈরি করে। ভাঁজ করা যায় এমন পর্দায় ব্যবহারের জন্য বারবার বাঁকালেও পরিবাহিতা ধরে রাখে এমন সমান স্তর দরকার।"], ["কার্বন ন্যানোনল", "Battery makers use nanotubes to connect active particles electrically. In lightweight structural cables, alignment and load transfer between tubes remain key challenges.", "ব্যাটারির ইলেকট্রোডে সক্রিয় কণাগুলোর মধ্যে বিদ্যুৎ চলার পথ তৈরি করে এই নল। হালকা অথচ শক্ত তার তৈরির জন্য নলগুলোকে একই দিকে সাজানো ও এক নল থেকে অন্য নলে ভার সঞ্চালন জরুরি।"], ["ম্যাক্সিন", "Laboratory films screen electromagnetic interference. Wearable sensors could exploit changes in resistance under strain if oxidation can be controlled.", "গবেষণাগারে পাতলা স্তর দিয়ে তড়িৎচুম্বকীয় বিঘ্ন কমানো হয়েছে। জারণ ঠেকানো গেলে টানে রোধের পরিবর্তন মেপে পরিধানযোগ্য যন্ত্রে শরীরের নড়াচড়া শনাক্ত করা যেতে পারে।"], ["উচ্চ এনট্রপির সংকর ধাতু", "Researchers test wear-resistant coatings on tools. Alloys for hot turbine parts must also resist oxidation and slow deformation over thousands of hours.", "যন্ত্রের ঘর্ষণজনিত ক্ষয় কমাতে এসব ধাতুর প্রলেপ নিয়ে পরীক্ষা চলছে। টারবাইনে ব্যবহারের আগে দেখতে হবে দীর্ঘ সময় উচ্চ তাপে জারণ ও ধীর বিকৃতি কতটা ঠেকানো যায়।"], ["ধাতব ও জৈব এককের ছিদ্রযুক্ত কাঠামো", "Selected porous frameworks already store specialty gases. Tailored pores could capture carbon dioxide from humid exhaust if regeneration takes little energy.", "বিশেষ কিছু গ্যাস সংরক্ষণে এই কাঠামোর ক্ষুদ্র ছিদ্র কাজে লাগে। কম শক্তিতে আটকে থাকা গ্যাস ছাড়ানো গেলে আর্দ্র ধোঁয়া থেকে কার্বন ডাইঅক্সাইড পৃথক করার সুযোগ বাড়বে।"], ["নিজে থেকে ক্ষত সারাতে সক্ষম ম্যাটেরিয়ালস", "Some protective films smooth out fine scratches when warmed. Structural composites would need to recover load capacity after deeper or repeated damage.", "কিছু সুরক্ষাস্তরে তাপ পেলে সরু আঁচড় মিলিয়ে যায়। ভারবাহী যৌগিক পদার্থে গভীর ক্ষতের পরও আগের মতো ভার নেওয়ার ক্ষমতা ফেরানো যায় কি না, তা নিয়ে গবেষণা চলছে।"], ["কঠিন ইলেকট্রোলাইটের ব্যাটারি", "Small thin-film cells power low-energy electronics. Scaling to vehicles requires reliable contact between solid layers through many charging cycles.", "পাতলা স্তরের ক্ষুদ্র ব্যাটারি কম শক্তির বৈদ্যুতিন যন্ত্রে ব্যবহৃত হয়। গাড়িতে ব্যবহারের জন্য বহুবার চার্জ দেওয়ার পরও কঠিন স্তরগুলোর সংযোগ অটুট রাখা দরকার।"], ["বিশেষ নকশায় গড়া কৃত্রিম ম্যাটেরিয়ালস", "Patterned surfaces steer radio waves in antenna systems. Tuned acoustic structures could suppress low-frequency noise in thinner panels.", "অ্যান্টেনায় বিশেষ নকশার পৃষ্ঠ বেতার তরঙ্গের দিক নিয়ন্ত্রণ করে। একই নীতিতে পাতলা দেয়ালেও কম কম্পাঙ্কের গুঞ্জন কমানোর গবেষণা চলছে।"], ["কোয়ান্টাম ম্যাটেরিয়ালস", "Superconducting magnets produce strong fields in MRI scanners. New quantum devices need materials that preserve delicate electronic states despite noise.", "এমআরআই যন্ত্রে অতিপরিবাহী চুম্বক শক্তিশালী চৌম্বকক্ষেত্র তৈরি করে। ভবিষ্যতের কোয়ান্টাম যন্ত্রে বাইরের বিঘ্ন থেকে ইলেকট্রনের সংবেদনশীল অবস্থা রক্ষা করা জরুরি।"], ["হ্যালাইড পেরোভস্কাইট", "Tandem cells pair a perovskite layer with silicon to use different parts of sunlight. Long outdoor lifetimes require protection from moisture and heat.", "যুগল সৌরকোষে পেরোভস্কাইট ও সিলিকন সূর্যালোকের ভিন্ন অংশ শোষণ করে। ছাদে দীর্ঘদিন ব্যবহার করতে হলে তাপ ও আর্দ্রতায় স্তরগুলো যেন নষ্ট না হয় তা নিশ্চিত করতে হবে।"], ["প্রকৃতির আদলে তৈরি স্তরিত ম্যাটেরিয়ালস", "Shell-inspired test panels deflect advancing cracks at interfaces. Lightweight protective panels could benefit if large sheets retain this structure.", "ঝিনুকের খোলসের আদলে তৈরি পরীক্ষামূলক পাতের সংযোগতলে ফাটল দিক বদলায়। বড় পাতেও এই গঠন বজায় রাখা গেলে হালকা সুরক্ষাবর্মে কাজে লাগতে পারে।"], ["আগের আকৃতি ফিরে পায় এমন সংকর ধাতু", "Nickel-titanium stents expand after delivery into a vessel. Compact robotic actuators could use thermal shape recovery if heating and cooling become faster.", "রক্তনালিতে পৌঁছানোর পর নিকেল ও টাইটানিয়ামের তৈরি স্টেন্ট প্রসারিত হয়। দ্রুত গরম ও ঠান্ডা করা গেলে তাপে আকৃতি ফিরে পাওয়ার ধর্মটি ছোট রোবটের অঙ্গ সঞ্চালনে কাজে লাগতে পারে।"], ["উন্নত সিরামিক", "Silicon nitride balls reduce rotating mass in hybrid bearings. Ceramic composites could serve hotter engines if coatings limit damage from steam.", "বিয়ারিংয়ে সিলিকন নাইট্রাইডের বল ঘূর্ণায়মান অংশের ভর কমায়। জলীয় বাষ্পের ক্ষতি ঠেকানো গেলে আরও বেশি তাপমাত্রার ইঞ্জিনে সিরামিকের যৌগিক অংশ ব্যবহার করা যাবে।"], ["অতি উচ্চ তাপমাত্রা সহনশীল সিরামিক", "Researchers expose zirconium diboride composites to intense heat flux. Sharp leading edges on high-speed vehicles also need resistance to oxidation and thermal shock.", "জিরকোনিয়াম ডাইবোরাইডের যৌগিক নমুনায় প্রবল তাপপ্রবাহের প্রভাব পরীক্ষা করা হয়। অতিদ্রুত যানের সামনের ধারালো অংশে ব্যবহারের জন্য জারণ ও হঠাৎ তাপমাত্রা বদলের ধাক্কাও সহ্য করতে হবে।"], ["দ্বিমাত্রিক অর্ধপরিবাহী", "Atomically thin channels switch current in experimental transistors. Dense circuits will require low-resistance contacts and uniform growth across a wafer.", "পরীক্ষামূলক ট্রানজিস্টরে কয়েক পরমাণু পুরু স্তর দিয়ে বিদ্যুৎপ্রবাহ নিয়ন্ত্রণ করা হয়। ক্ষুদ্র পরিসরে অনেক বর্তনী বসাতে পুরো ওয়েফারে সমান স্তর ও কম রোধের সংযোগ দরকার।"], ["তাপ সুরক্ষা", "Re-entry capsules use sacrificial shields that carry heat away as they erode. Reusable vehicles need surfaces that survive repeated heating with little repair.", "বায়ুমণ্ডলে ফেরার সময় মহাকাশযানের সুরক্ষাস্তর ক্ষয়ে গিয়ে তাপ সরিয়ে নেয়। পুনর্ব্যবহারযোগ্য যানের জন্য এমন আবরণ প্রয়োজন যা বারবার উত্তপ্ত হলেও সামান্য মেরামতেই আবার ব্যবহার করা যায়।"]];
  window.IHmodule = (A) => {
    cancelAnimationFrame(A.raf);
    const { work, S, L, sel, btn, tabs, split, render, result, range, $ } = A,
      n = topics.map((d,i) => d[0].split("|")[0]+"|"+outlook117[i][0]),
      k = S.topic ?? 0,
      j = S.compare ?? (k + 1) % n.length,
      t = S.t ?? 55;
    const modes = [
      "Zoom|বড় করে দেখুন",
      "Rotate|ঘোরান",
      "Layer spacing|স্তরের দূরত্ব",
      "Site size|পরমাণুর আকার",
      "Pore filling|ছিদ্র পূরণ",
      "Crack sealing|ফাটল বন্ধ",
      "Ion travel|আয়নের গতি",
      "Ring radius|বলয়ের ব্যাসার্ধ",
      "Magnetic order|চৌম্বক বিন্যাস",
    ];
    const q = S.quiz ?? k,
      opts = [(q + 3) % 16, q, (q + 7) % 16].sort((a, b) => a - b);
    let [title, question, why, doi] = reading[k];
    const links = `<div class="read106"><small>${L("READ MORE · ENGLISH|আরও পড়ুন · ইংরেজি")}</small>
<a href="https://doi.org/${doi}" target="_blank" rel="noopener noreferrer">${title} ↗</a>
<a href="https://scholar.google.com/scholar?q=${encodeURIComponent(n[k].split("|")[0] + " " + topics[k][2].split("|")[0] + " review")}" target="_blank" rel="noopener noreferrer">${L("Find review articles on Google Scholar|Google Scholar-এ পর্যালোচনা খুঁজুন")} ↗</a></div>`;
    work.innerHTML =
      `<style>
#ih .nav106{display:flex;align-items:center;gap:9px;margin:20px 0;flex-wrap:wrap}
#ih .nav106 small{margin:auto}
#ih .read106,#ih .why106{border-left:3px solid var(--aqua);padding:14px 17px;margin:19px 0;background:#93dcd00d;border-radius:0 11px 11px 0}
#ih .why106 h3{color:var(--aqua);margin:3px 0 12px}
#ih .read106 a{display:block;color:var(--aqua);margin-top:10px;text-decoration:underline;text-underline-offset:4px;overflow-wrap:anywhere}
#ih .read106 a:hover{color:var(--goldI)}
#ih .read106 a+a{font-size:14px;color:var(--goldI)}
#ih .why106 p{margin-bottom:0}
#ih .stage103{background:radial-gradient(ellipse,#55313e,#200d17)}
#ih .panel{overflow-wrap:anywhere}
#ih .compare106{margin:18px 0 0;border-top:1px solid var(--lineI);padding-top:14px}
#ih .compare106 summary{cursor:pointer}
#ih .nav106 button{font-size:14px;padding:7px 11px}
</style><div class="nav106">${btn("‹ Previous|‹ আগেরটি", "topic", (k + 15) % 16)}<small>${String(k + 1).padStart(2, "0")} / 16</small>${btn("Next material ›|পরেরটি ›", "topic", (k + 1) % 16)}</div>` +
      split(
        sel("Discover|আবিষ্কার করুন", n, "topic", k) +
          '<div id="stage103"></div>' +
          range(
            modes[k] ||
              ([10, 14, 15].includes(k)
                ? modes[2]
                : k === 11
                  ? "Shear|শিয়ার"
                  : modes[3]),
            "t",
            0,
            100,
            t,
          ) +
          '<div class="rowI">' +
          btn("▶ Animate|▶ চালান", "motion", 1) +
          btn("Ⅱ Pause|Ⅱ থামান", "motion", 0) +
          "</div><small>" +
          L("Conceptual model · relative scale|ধারণাগত মডেল · আপেক্ষিক স্কেল") +
          "</small>" +
          links,
        "<h2>" +
          L(n[k]) +
          "</h2><p>" +
          L(topics[k][1]) +
          "</p>" +
          `<div class="why106"><h3>${L(question)}</h3><p>${L(why)}</p></div>` +
          result(
            application(k) +
              "<small>" +
              L("Application|ব্যবহার") +
              "</small><br>" +
              L(topics[k][2]),
          ) +
          "<h3>"+L("Where it works and what comes next|আজকের ব্যবহার ও আগামীর সম্ভাবনা")+"</h3><p>"+L(outlook117[k].slice(1).join("|"))+"</p>"+
          "<h3>" +
          L("Research challenge|গবেষণার চ্যালেঞ্জ") +
          "</h3>" +
          L(topics[k][3]) +
          `<details class="compare106" ${S.compare != null ? "open" : ""}><summary>${L("Compare materials|তুলনা করুন")}</summary>` +
          sel("Compare with|তুলনা করুন", n, "compare", j) +
          L(topics[j][1]) +
          "<br>" +
          L(topics[j][2]) +
          "</details>",
      ) +
      '<div class="panel" style="position:relative;top:6pt"><small>' +
      L("Discovery quiz|আবিষ্কারের কুইজ") +
      "</small><h3>" +
      L("Which example fits this use?|এই ব্যবহারের সঙ্গে কোনটি মেলে?") +
      " " +
      L(topics[q][2]) +
      "</h3>" +
      tabs(
        opts.map((i) => n[i]),
        "answer",
        S.answer,
      ) +
      (S.answer == null
        ? ""
        : result(
            L(
              opts[S.answer] === q
                ? "Correct|সঠিক"
                : "Try again|আবার চেষ্টা করুন",
            ) +
              " · " +
              L(
                opts[S.answer] === q
                  ? reading[q][2]
                  : topics[opts[S.answer]][2],
              ),
          ) +
          (opts[S.answer] === q
            ? btn("Next|পরের প্রশ্ন", "quiz", (q + 5) % 16)
            : "")) +
      "</div>";
    work.querySelector("[data-s=compare]").options[k].disabled = true;
    work
      .querySelectorAll(".nav106 button")
      .forEach((b) => b.setAttribute("aria-label", L(n[+b.dataset.i])));
    explore103(
      100 + k,
      Array(3).fill(L(n[k])),
      0,
      0,
      null,
      L("Drag to rotate|টেনে ঘোরান"),
    );
    structure103(k, t / 100);
    A.act = (a, v) => {
      cancelAnimationFrame(A.raf);
      if (a === "motion") {
        work
          .querySelectorAll('[data-act="motion"]')
          .forEach((b) => b.setAttribute("aria-pressed", +b.dataset.i === v));
        if (v) {
          let initial = (S.t ?? t) >= 100 ? 0 : (S.t ?? t),
            start = performance.now() - initial * 40,
            r = $("[data-r=t]"),
            last = -1;
          function play(time) {
            let q = matchMedia("(prefers-reduced-motion: reduce)").matches
              ? 1
              : Math.max(0, Math.min(1, (time - start) / 4000));
            if (time - last > 45 || q === 1) {
              last = time;
              S.t = Math.round(q * 100);
              r.value = S.t;
              r.previousElementSibling.value = S.t;
              structure103(k, q);
            }
            if (q < 1) A.raf = requestAnimationFrame(play);
            else
              work
                .querySelectorAll("[data-act=motion]")
                .forEach((b) => b.setAttribute("aria-pressed", false));
          }
          A.raf = requestAnimationFrame(play);
        }
        return;
      }
      S[a] = v;
      if (a === "topic") {
        S.compare = null;
        S.quiz = null;
        S.answer = null;
        S.t = 55;
      }
      if (a === "quiz") S.answer = null;
      render();
      if (a === "topic") {
        work.querySelector(".nav106").scrollIntoView({ block: "nearest" });
      }
    };
    A.slide = (a, v) => {
      cancelAnimationFrame(A.raf);
      work
        .querySelectorAll("[data-act=motion]")
        .forEach((b) => b.setAttribute("aria-pressed", false));
      S.t = v;
      structure103(k, v / 100);
    };
  };
})();
