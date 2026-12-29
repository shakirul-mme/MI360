(() => {
  // title, service, material, surface, decisive observation, mechanism, mitigation
  const cases = [
    [
      "Pump shaft|পাম্পের শ্যাফট",
      "Alternating bending at 25 °C. No single large shock.|২৫ °C-এ বারবার বিপরীত দিকে বাঁকে। বড় আঘাত নেই।",
      "Medium-carbon steel with a sharp keyway.|মাঝারি কার্বন ইস্পাত, তীক্ষ্ণ খাঁজ।",
      "Smooth arcs fan out from the keyway into a rough final zone.|খাঁজ থেকে ছড়ানো মসৃণ বাঁক শেষে রুক্ষ অংশে মিশেছে।",
      "Successive crack fronts share one origin under cyclic load.|চক্রীয় ভারে একই বিন্দু থেকে ফাটল ধাপে ধাপে এগিয়েছে।",
      "Each cycle extended the crack until the remaining section tore.|প্রতি চক্রে ফাটল বেড়ে শেষে অবশিষ্ট অংশ ছিঁড়েছে।",
      "Round the notch, align the shaft and inspect periodically.|খাঁজ গোল করুন, অক্ষ মিলিয়ে নিয়মিত পরীক্ষা করুন।",
    ],
    [
      "Leaking tube|ছিদ্র হওয়া নল",
      "Stagnant salty water, 40 °C. Pressure stayed steady.|৪০ °C-এ স্থির নোনা পানি। চাপ অপরিবর্তিত।",
      "304 stainless steel. Deposits cover part of the bore.|৩০৪ স্টেইনলেস স্টিল। ভেতরে আংশিক আস্তরণ।",
      "Tiny openings hide deep cavities with intact walls nearby.|সূক্ষ্ম মুখের নিচে গভীর গর্ত, পাশে অক্ষত দেয়াল।",
      "Chlorides and a deep isolated pit at the leak.|ক্লোরাইড ও লিকের জায়গায় গভীর বিচ্ছিন্ন গর্ত।",
      "The protective film failed locally and attack deepened.|সুরক্ষাস্তর স্থানীয়ভাবে ভেঙে ক্ষয় গভীর হয়েছে।",
      "Remove deposits and check an alloy for this chloride level.|আস্তরণ সরিয়ে লবণমাত্রা অনুযায়ী সংকর যাচাই করুন।",
    ],
    [
      "Winter bracket|শীতের ব্র্যাকেট",
      "A small impact at −45 °C. No earlier cycling.|−৪৫ °C-এ ছোট আঘাত। আগে চক্রীয় ভার ছিল না।",
      "Coarse ferritic steel with a sharp corner.|মোটা দানার ফেরিটিক ইস্পাত, তীক্ষ্ণ কোণ।",
      "Flat bright facets. Little shape change.|সমতল চকচকে তল। আকার খুব কম বদলেছে।",
      "Cleavage facets coincide with low cold impact energy in sister samples.|একই ধরনের নমুনায় ঠান্ডায় কম আঘাত শক্তির সঙ্গে ক্লিভেজ তল মিলেছে।",
      "A fast crack split grains before much plastic flow.|বেশি বিকৃতির আগেই দ্রুত ফাটল দানা চিরেছে।",
      "Qualify impact toughness at service temperature and round corners.|ব্যবহারের তাপমাত্রায় আঘাত সহনশীলতা যাচাই ও কোণ গোল করুন।",
    ],
    [
      "Steam header|বাষ্পের হেডার",
      "Steady pressure for years near 560 °C. External oxide present.|বছরের পর বছর প্রায় ৫৬০ °C-এ স্থির চাপ। বাইরে অক্সাইড আছে।",
      "Cr–Mo steel. Oxide is thin compared with wall thickness.|Cr–Mo ইস্পাত। দেয়ালের তুলনায় অক্সাইড পাতলা।",
      "Slow bulging with chains of cavities on grain boundaries.|ধীরে ফুলে উঠছে, দানার সীমানায় সারি সারি শূন্যস্থান।",
      "Permanent strain accumulated under nearly constant hot load.|প্রায় অপরিবর্তিত ভার ও উচ্চ তাপে স্থায়ী বিকৃতি জমেছে।",
      "Time-dependent deformation linked cavities into cracks.|সময়ের সঙ্গে বিকৃতি বেড়ে শূন্যস্থান জুড়ে ফাটল হয়েছে।",
      "Reduce metal temperature or stress and monitor dimensional change.|ধাতুর তাপমাত্রা বা পীড়ন কমিয়ে আকার পর্যবেক্ষণ করুন।",
    ],
    [
      "Lifting pin|উত্তোলনের পিন",
      "One severe pull at room temperature.|ঘরের তাপমাত্রায় একবার প্রচণ্ড টান।",
      "Ductile low-carbon steel. No prior crack detected.|নমনীয় কম কার্বনের ইস্পাত। আগের ফাটল মেলেনি।",
      "Necking and a dimpled cup-and-cone surface.|সরু হয়ে যাওয়া অংশে অসংখ্য ক্ষুদ্র গর্ত ও কাপ-কোন আকৃতি।",
      "Recorded peak exceeded section capacity in one pull.|এক টানেই ধারণক্ষমতা ছাড়িয়েছে।",
      "Plastic flow joined microscopic voids into a tear.|স্থায়ী বিকৃতিতে অতি ছোট শূন্যস্থান জুড়ে ছিঁড়েছে।",
      "Limit load and size the pin for shock as well.|ভার সীমিত রাখুন এবং আঘাত ধরে পিনের মাপ ঠিক করুন।",
    ],
    [
      "Sliding guide|স্লাইডিং গাইড",
      "Dusty travel at 30 °C with failing lubrication.|৩০ °C-এ ধুলোর মাঝে চলাচল, পিচ্ছিলকারক কম।",
      "Hardened steel. Hard silica grains in grease.|শক্ত করা ইস্পাত। গ্রিজে কঠিন সিলিকা কণা।",
      "Parallel grooves match the sliding direction.|চলার দিকে সমান্তরাল আঁচড়।",
      "Hard particles trapped between moving faces cut grooves.|চলন্ত তলের মাঝে আটকে থাকা শক্ত কণা দাগ কেটেছে।",
      "Abrasive particles ploughed out surface material.|ঘর্ষক কণা পৃষ্ঠ কেটে উপাদান সরিয়েছে।",
      "Seal against grit, filter and restore lubrication.|ধুলো আটকান, ছেঁকে নিন ও পিচ্ছিলকারক দিন।",
    ],
    [
      "Plated bolt|প্রলেপ দেওয়া বোল্ট",
      "Delayed fracture under constant preload after acid cleaning and plating at ambient temperature.|অম্লে পরিষ্কার ও প্রলেপের পর ঘরের তাপমাত্রায় স্থির টানে কিছুক্ষণ পরে ভাঙন।",
      "High-strength martensitic steel. A thread root concentrates stress.|উচ্চ শক্তির মার্টেনসিটিক ইস্পাত। প্যাঁচের গোড়ায় পীড়ন বেশি।",
      "Intergranular cracks. A notch alone could also initiate brittle failure.|দানার সীমানায় ফাটল। খাঁজ থেকেও ভঙ্গুর ভাঙন শুরু হতে পারে।",
      "Diffusible hydrogen is elevated versus unplated controls. Only plated bolts failed after a delay.|প্রলেপহীন নমুনার চেয়ে ব্যাপনযোগ্য হাইড্রোজেন বেশি। শুধু প্রলেপযুক্ত বোল্ট পরে ভেঙেছে।",
      "Hydrogen assisted cracking under sustained tension.|স্থির টানে হাইড্রোজেন ফাটল বৃদ্ধিতে সহায়তা করেছে।",
      "Qualify low-hydrogen plating and prompt relief baking where specified.|কম হাইড্রোজেনের প্রক্রিয়া যাচাই ও নির্দেশিত ক্ষেত্রে দ্রুত বেকিং করুন।",
    ],
    [
      "Welded joint|ঝালাই সংযোগ",
      "Room-temperature proof test. No service cycles. Surface rust visible.|ঘরের তাপমাত্রায় প্রথম ভার পরীক্ষা। চক্রীয় ব্যবহার হয়নি। পৃষ্ঠে মরিচা আছে।",
      "Structural steel. Weld preparation records incomplete.|কাঠামোর ইস্পাত। ঝালাই প্রস্তুতির নথি অসম্পূর্ণ।",
      "A flat internal seam runs along the fusion boundary.|গলন সীমানায় সমতল অভ্যন্তরীণ ফাঁক।",
      "Cross-section shows unmelted groove faces. The seam predates the test.|প্রস্থচ্ছেদে খাঁজের অগলিত তল। পরীক্ষার আগেই ফাঁক ছিল।",
      "Incomplete fusion reduced the effective load-bearing area.|আংশিক জোড়া লাগায় ভার বহনের ক্ষেত্রফল কমেছে।",
      "Qualify the weld procedure and inspect fusion ultrasonically.|ঝালাই পদ্ধতি যাচাই করে আলট্রাসাউন্ডে সংযোগ পরীক্ষা করুন।",
    ],
  ];
  const extra = [
    [
      "A shaft snapped during routine pumping.|স্বাভাবিক কাজের সময় পাম্পের শ্যাফট ভেঙেছে।",
      "A keyway is a slot in the shaft. Its sharp edge concentrates stress.|কিওয়ে হলো শ্যাফটের খাঁজ। ধারালো কিনারায় পীড়ন বেশি হয়।",
      "Follow the curved marks back to the notch. A small rough patch records the final tear.|বাঁকা দাগ ধরে খাঁজে ফিরে দেখো। অমসৃণ অংশটি শেষবার ছিঁড়েছে।",
      "Repeated loading grew a small crack.|বারবার ভারে ছোট ফাটল বেড়েছে।",
      "The smooth arcs show earlier growth. A single pull cannot explain the whole surface.|মসৃণ বাঁকগুলো আগেই ফাটল বাড়ার চিহ্ন। একবারের টানে সব দাগ ব্যাখ্যা করা যায় না।",
      "4,2",
    ],
    [
      "A tube began dripping even though pressure stayed steady.|চাপ একই থাকলেও নল থেকে পানি ঝরছে।",
      "The bore is the inside of the tube. Deposits trap salty water against its protective film.|নলের ভেতরের পৃষ্ঠে জমা ময়লা সুরক্ষা স্তরের পাশে নোনা পানি আটকে রাখে।",
      "Look for isolated spots. A small opening can hide a much larger hollow beneath it.|আলাদা দাগগুলো দেখো। ছোট মুখের নিচে বড় গর্ত থাকতে পারে।",
      "Local chemical attack made a deep pit.|স্থানীয় রাসায়নিক ক্ষয়ে গভীর গর্ত হয়েছে।",
      "Deep isolated cavities point to pitting. Sliding grit would leave tracks along its path.|বিচ্ছিন্ন গভীর গর্ত পিটিংয়ের লক্ষণ। ঘষা লাগলে গতির দিকে রেখা থাকত।",
      "5,4",
    ],
    [
      "A support broke after a light knock on a freezing morning.|প্রচণ্ড ঠান্ডায় সামান্য ধাক্কায় সাপোর্ট ভেঙেছে।",
      "Ferritic steel can lose impact toughness in the cold. A sharp corner amplifies local stress.|ঠান্ডায় ফেরিটিক স্টিলের আঘাত সহ্যক্ষমতা কমতে পারে। তীক্ষ্ণ কোণায় পীড়ন বাড়ে।",
      "Turn the broken face toward you. Flat facets are small planes where crystals split.|ভাঙা তল ঘুরিয়ে দেখো। সমতল অংশগুলো স্ফটিক ভাঙার তল।",
      "A rapid crack spread with little bending.|খুব কম বিকৃতিতে দ্রুত ফাটল ছড়িয়েছে।",
      "Cold impact results and flat facets agree. There was no repeated loading to support fatigue.|ঠান্ডায় কম আঘাত শক্তি ও সমতল ভাঙন মিলছে। বারবার ভারের প্রমাণ নেই।",
      "0,4",
    ],
    [
      "A hot steam pipe slowly swelled over several years.|বছরের পর বছর গরম বাষ্পের পাইপ ধীরে ফুলেছে।",
      "A header distributes steam. Its hot wall carries pressure even when the pressure is steady.|হেডার বাষ্প বিতরণ করে। চাপ স্থির থাকলেও গরম দেয়ালে ভার থাকে।",
      "Inspect the bulge. The tiny cavities between metal grains were found under magnification.|ফোলা অংশ দেখো। ধাতব দানার মাঝের গর্ত পরীক্ষায় বড় করে দেখা গেছে।",
      "Heat and sustained load caused slow deformation.|তাপ ও দীর্ঘস্থায়ী ভারে ধীরে বিকৃতি হয়েছে।",
      "Thin oxide cannot explain the expanding wall. The permanent shape change accumulated over years.|পাতলা অক্সাইড দেয়াল ফোলার ব্যাখ্যা দেয় না। স্থায়ী বিকৃতি বহু বছর ধরে জমেছে।",
      "1,4",
    ],
    [
      "A pin broke while lifting a heavy load.|ভার তোলার সময় পিন ভেঙেছে।",
      "Ductile steel can change shape permanently before it separates.|নমনীয় স্টিল ভাঙার আগে স্থায়ীভাবে বিকৃত হতে পারে।",
      "The narrow waist is called necking. Tiny dimples form when small internal holes join.|সরু অংশকে নেকিং বলে। ভেতরের ছোট ছিদ্র জুড়ে ক্ষুদ্র গর্তের ছাপ পড়ে।",
      "One excessive pull stretched and tore the part.|একবার অতিরিক্ত টানে অংশটি লম্বা হয়ে ছিঁড়েছে।",
      "The load record and narrowing agree. A rapid brittle split usually leaves far less permanent stretching.|ভার ও সরু হওয়া মিলছে। ভঙ্গুর ভাঙনে এত প্রসারণ হয় না।",
      "2,0",
    ],
    [
      "A sliding guide no longer moves smoothly.|স্লাইডিং গাইড মসৃণভাবে চলে না।",
      "Grease should separate the moving faces. Hard particles in it can act like cutting tools.|গ্রিজ দুই পৃষ্ঠকে আলাদা রাখে। ভেতরের শক্ত কণা কাটার যন্ত্রের মতো কাজ করে।",
      "Follow the straight grooves along the direction of motion.|গতির দিকে সোজা খাঁজগুলো লক্ষ করো।",
      "Trapped grit scraped material away.|আটকে থাকা শক্ত কণা ঘষে উপাদান সরিয়েছে।",
      "The parallel scratches match the travel direction. Chemical pits would not trace that motion.|সমান্তরাল আঁচড় গতির সঙ্গে মেলে। রাসায়নিক গর্ত এমন পথ অনুসরণ করত না।",
      "1,3",
    ],
    [
      "A newly coated bolt broke hours after tightening.|নতুন আবরণ দেওয়া বোল্ট আঁটার কয়েক ঘণ্টা পরে ভেঙেছে।",
      "Preload is the tension left after tightening. Hydrogen can enter steel during surface treatment.|আঁটার পর বোল্টে থাকা টান হলো প্রিলোড। পৃষ্ঠ প্রক্রিয়ায় স্টিলে হাইড্রোজেন ঢুকতে পারে।",
      "Inspect the threads. Cracks between grains alone do not identify the cause.|থ্রেড দেখো। শুধু দানার মাঝের ফাটল দিয়ে কারণ নিশ্চিত হয় না।",
      "Hydrogen assisted delayed cracking.|হাইড্রোজেনের প্রভাবে দেরিতে ফাটল হয়েছে।",
      "The delay and extra hydrogen in coated bolts distinguish this from a simple impact fracture.|আবরণ দেওয়া বোল্টে দেরিতে ভাঙন ও বেশি হাইড্রোজেন একে সাধারণ আঘাত থেকে আলাদা করে।",
      "2,4",
    ],
    [
      "A new weld opened during its first load check.|প্রথম ভার পরীক্ষায় নতুন জোড়া খুলেছে।",
      "The fusion boundary is where molten weld metal should join the parent metal.|গলিত ওয়েল্ড ও মূল ধাতুর মিলনস্থলকে ফিউশন সীমানা বলে।",
      "Separate the pieces and inspect the joint line. A surface stain does not tell you what happened inside.|অংশ আলাদা করে জোড়া দেখো। বাইরের দাগে ভেতরের ঘটনা বোঝা যায় না।",
      "The joint never fused completely.|জোড়াটি পুরোপুরি গলেনি।",
      "Unmelted faces date the flaw to welding. The proof test exposed a weakness that was already there.|না গলা তল দেখায় ত্রুটি জোড়া দেওয়ার সময়ের। পরীক্ষায় আগের দুর্বলতা ধরা পড়েছে।",
      "0,1",
    ],
  ];
  const phases = [
    "Incident|ঘটনা",
    "Evidence|সূত্র",
    "Diagnosis|কারণ",
    "Prevention|প্রতিরোধ",
    "Review|ফলাফল",
  ];
  const clueNames = [
    "Service history|কাজের পরিবেশ",
    "Material|উপাদান",
    "Surface marks|পৃষ্ঠের চিহ্ন",
    "Lab report|পরীক্ষার ফল",
  ];
  const simple = [
    "Fatigue|ক্লান্তিজনিত ভাঙন",
    "Pitting corrosion|গর্ত সৃষ্টিকারী ক্ষয়",
    "Brittle fracture|ভঙ্গুর ভাঙন",
    "Creep|ক্রিপ",
    "Ductile overload|অতিরিক্ত টানে নমনীয় ভাঙন",
    "Abrasive wear|ঘর্ষণজনিত ক্ষয়",
    "Hydrogen embrittlement|হাইড্রোজেনজনিত ভঙ্গুরতা",
    "Lack of fusion|অসম্পূর্ণ সংযোজন",
  ];
  let i = -1,
    p = 0,
    e = 0,
    guess = -1,
    fix = -1,
    done = new Set(),
    work,
    L,
    started = false;
  const B = (txt, k, v = 0, on = false, cls = "") =>
    `<button type="button" data-key="${k}" data-value="${v}" aria-pressed="${on}" class="${cls}">${L(txt)}</button>`;
  function save(push) {
    history[push ? "pushState" : "replaceState"](
      { ...history.state, fi: [i, p, e, guess, fix] },
      "",
    );
  }
  function show() {
    const row = (t) => '<div class="fr">' + t + "</div>",
      go = (s, k, v) => B(s, k, v, false, "primary"),
      num = (n) => String(n + 1).padStart(2, "0");
    let html = "";
    if (i < 0) {
      html = `<div class="desk"><div><small>MI 360　/　${L("CASE FILES|কেস ফাইল")}</small><h2>${L("Why did the shaft break?|শ্যাফট কেন ভাঙল?")}</h2><p>${L("Start with a broken pump shaft. Rotate the sample, read four clues and decide how to prevent a repeat. Every choice comes with an explanation.|ভাঙা পাম্প শ্যাফট দিয়ে শুরু করো। নমুনা ঘোরাও, চারটি সূত্র পড়ো, তারপর কারণ ও প্রতিরোধ বেছে নাও। প্রতিটি সিদ্ধান্তের ব্যাখ্যা পাবে।")}</p>${go(done.has(0) ? "Review the first case →|প্রথম কেস আবার দেখো →" : "Start with the pump →|পাম্প দিয়ে শুরু করো →", "open", 0)}</div><img src="assets/infinity/shaft103.png" alt=""></div>
<div class="fr"><h3>${L("Choose a case|ঘটনা বেছে নাও")}</h3><small>${done.size} / 8 · ${L("Completed this visit|এইবার সম্পন্ন")}</small></div>
<div class="shelf">${cases.map((c, j) => `<button data-key="open" data-value="${j}"><small>${num(j)}　${done.has(j) ? "✓" : "↗"}</small><b>${L(c[0])}</b>${L(extra[j][0])}</button>`).join("")}</div>`;
    } else {
      let c = cases[i],
        x = extra[i],
        answers = [i, ...x[5].split(",").map(Number)],
        out = "";
      let options = (type) => {
        let pick = type === "guess" ? guess : fix,
          ids = answers.slice(),
          r = (i * 2 + (type === "guess" ? 1 : 2)) % 3;
        ids.push(...ids.splice(0, r));
        return (
          '<div class="answers">' +
          ids
            .map((j, n) =>
              B(
                "ABC"[n] +
                  "　" +
                  (type === "guess"
                    ? "<b>" + L(simple[j]) + "</b><br>" + L(extra[j][3])
                    : L(cases[j][6])),
                type,
                j,
                pick === j,
              ),
            )
            .join("") +
          "</div>" +
          (pick < 0
            ? ""
            : `<div role="status" class="why"><strong>${L(pick === i ? "That fits the evidence.|সূত্রের সঙ্গে মিলেছে।" : "Look again.|আবার দেখো।")}</strong><p>${pick === i ? L(type === "guess" ? x[4] : c[5]) : L(type === "guess" ? "For this answer we would expect|এই উত্তরের পক্ষে যে প্রমাণ দরকার" : "This action is better suited to|এই পদক্ষেপটি বেশি কাজে লাগে") + " " + (type === "guess" ? L(cases[pick][4]) : L(simple[pick])) + "<br><br>" + L("In this case|এই ঘটনায়") + " - " + L(type === "guess" ? c[4] : c[5])}</p></div>`) +
          (pick === i
            ? go(
                type === "guess"
                  ? "Choose prevention →|প্রতিরোধ বাছাই →"
                  : "See case review →|ফলাফল দেখো →",
                "next",
              )
            : "")
        );
      };
      if (p === 0)
        out =
          "<h2>" +
          L(x[0]) +
          "</h2><p>" +
          L(c[1]) +
          '</p><div class="why">' +
          L(
            "First, rotate the object. Look for where the damage began. The final break may hide an earlier problem.|প্রথমে বস্তুটি ঘোরাও। ক্ষতির শুরু কোথায় খুঁজে দেখো। শেষ ভাঙনের আড়ালে আগের সমস্যা থাকতে পারে।",
          ) +
          "</div>" +
          row(go("Inspect four clues →|চারটি সূত্র দেখো →", "next"));
      if (p === 1)
        out =
          "<small>" +
          L("CLUE|সূত্র") +
          " " +
          (e + 1) +
          " / 4</small><h2>" +
          L(clueNames[e]) +
          "</h2><p>" +
          L(c[e + 1]) +
          '</p><div class="why">' +
          L(
            [
              [
                "Repeated bending can slowly grow a crack even without a large impact.|বড় আঘাত না পেলেও বারবার বাঁকলে ফাটল বাড়তে পারে।",
                "Steady pressure makes a sudden pressure spike less likely. Check what was touching the tube.|চাপ স্থির ছিল। তাই হঠাৎ চাপ বাড়ার সম্ভাবনা কম। নলের সংস্পর্শে কী ছিল দেখো।",
                "Compare this temperature with the temperature at which the metal was tested.|ধাতুটি কোন তাপমাত্রায় পরীক্ষা করা হয়েছিল তার সঙ্গে এই তাপমাত্রা মেলাও।",
                "Look at the time scale. Did the damage take seconds or years?|কত সময় লেগেছে দেখো। ক্ষতি কি কয়েক সেকেন্ডে নাকি কয়েক বছরে হয়েছে?",
                "Check the largest force in the load record. The average can hide a single peak.|সর্বোচ্চ বল দেখো। গড় মানে একবারের বড় টান ধরা নাও পড়তে পারে।",
                "Think about what can get between two moving surfaces when a seal fails.|সিল নষ্ট হলে দুই চলমান পৃষ্ঠের মাঝে কী ঢুকতে পারে ভাবো।",
                "Notice the delay between tightening and fracture. Compare coated and uncoated parts.|আঁটা ও ভাঙার মাঝের সময় লক্ষ করো। আবরণসহ আর আবরণ ছাড়া অংশ তুলনা করো।",
                "The first load can expose a flaw left over from fabrication. Check the joint itself.|প্রথম ভারেই তৈরির সময়ের ত্রুটি ধরা পড়তে পারে। জোড়াটি দেখো।",
              ][i],
              x[1],
              x[2],
              "Compare the lab result with the surface and service history. Does one explanation fit all three?|পরীক্ষার ফলের সঙ্গে পৃষ্ঠের চিহ্ন ও কাজের ইতিহাস মেলাও। একটি কারণ কি তিনটির সঙ্গেই মেলে?",
            ][e],
          ) +
          "</div>" +
          row(
            go(
              e === 3
                ? "Choose the cause →|কারণ বেছে নাও →"
                : "Next clue →|পরের সূত্র →",
              "next",
            ),
          );
      if (p === 2)
        out =
          "<h3>" +
          L(
            "Which cause explains all four clues?|কোন কারণটি চারটি সূত্রের সঙ্গেই মেলে?",
          ) +
          "</h3>" +
          options("guess");
      if (p === 3)
        out =
          "<small>" +
          L(simple[i]) +
          "</small><h3>" +
          L("How could we prevent a repeat?|আবার এমন ঘটনা ঠেকাতে কী করবে?") +
          "</h3>" +
          options("fix");
      if (p === 4)
        out =
          "<h2>✓ " +
          L(simple[i]) +
          "</h2>" +
          [
            "How it started|যেভাবে শুরু",
            "Decisive evidence|নির্ণায়ক প্রমাণ",
            "Why it fits|কেন মেলে",
            "Prevention|প্রতিরোধ",
          ]
            .map(
              (t, j) =>
                "<small>" +
                L(t) +
                "</small><p>" +
                L([c[5], c[4], x[4], c[6]][j]) +
                "</p>",
            )
            .join("") +
          row(
            go(
              i === 7 ? "All cases →|সব ঘটনা →" : "Next case →|পরের ঘটনা →",
              "open",
              i === 7 ? -1 : i + 1,
            ) + B("Replay|আবার করো", "open", i),
          );
      html =
        row(
          B("← Back|← আগের ধাপ", "back") +
            B("All cases|সব ঘটনা", "open", -1) +
            "<small>" +
            num(i) +
            " / 08　" +
            L(c[0]) +
            "</small>",
        ) +
        '<div class="track">' +
        phases
          .map(
            (t, j) =>
              '<span class="' +
              (j <= p ? "active" : "") +
              '">' +
              (j < p ? "✓ " : num(j) + " ") +
              L(t) +
              "</span>",
          )
          .join("") +
        '</div><div class="fiGrid"><div><div id="stage103"></div><p>' +
        L(
          "The 3D sample illustrates the part. Microscopic findings come from the lab report.|থ্রিডি নমুনাটি যন্ত্রাংশ বোঝায়। আণুবীক্ষণিক তথ্য পরীক্ষার রিপোর্ট থেকে এসেছে।",
        ) +
        "</p>" +
        (p
          ? "<details " +
            (p >= 2 ? "open" : "") +
            "><summary>" +
            L("Evidence notebook|সূত্রের খাতা") +
            "</summary>" +
            clueNames
              .slice(0, p === 1 ? e + 1 : 4)
              .map(
                (s, j) =>
                  "<small>" + L(s) + "</small><p>" + L(c[j + 1]) + "</p>",
              )
              .join("") +
            "</details>"
          : "") +
        '</div><section class="panel">' +
        out +
        "</section></div>";
    }
    work.innerHTML =
      "<style>" + css + '</style><div id="fi">' + html + "</div>";
    if (i >= 0)
      explore103(
        200 + i,
        [L(cases[i][0]), L("Damage detail|ক্ষতির অংশ")],
        p > 1 || (p === 1 && e >= 2) ? 1 : 0,
        0,
        (id) => {
          let t = work.querySelector(".inspect");
          if (!t) {
            t = document.createElement("div");
            t.className = "inspect why";
            work.querySelector(".stage103").after(t);
          }
          t.textContent = L(extra[i][p === 0 ? 1 : id ? 2 : 1]);
        },
        L("Drag to rotate · Tap to inspect|ঘোরাতে টানো · দেখতে চাপ দাও"),
      );
  }
  const css = `#fi .desk,#fi .fiGrid{display:grid;grid-template-columns:1.05fr 1fr;gap:22px;align-items:start}
#fi .desk{align-items:center;background:radial-gradient(ellipse at 75% 45%,#67303a,#280f1d 64%);padding:clamp(18px,4vw,44px);border:1px solid var(--lineI);border-radius:20px}
#fi img{width:100%;max-height:245px;object-fit:contain}
#fi .shelf{display:grid;gap:12px;grid-template-columns:repeat(4,1fr)}
#ih #fi .shelf button,#ih #fi .answers button{display:block;width:100%;text-align:left;line-height:1.5;padding:15px;background:linear-gradient(140deg,#401926,#230d19);color:#ddc8bc;transition:.2s}
#fi .shelf b{display:block;color:#fff1dd;font:23px Georgia,serif;margin:12px 0}
#ih #fi button:is(:hover,[aria-pressed=true]){background:#522337;color:#fff;border-color:var(--aqua)}
#fi .fr{display:flex;align-items:center;flex-wrap:wrap;gap:9px;margin:18px 0}
#fi .fr small{margin-left:auto}
#ih #fi button.primary{background:var(--goldI);color:#280f1a;font-weight:700}
#fi .why,#fi details{padding:14px 17px;border-left:3px solid var(--aqua);background:#93dcd010;border-radius:0 10px 10px 0;margin:14px 0}
#fi .track{display:flex;gap:6px;margin-bottom:14px}
#fi .track span{flex:1;padding:9px 0;color:#cbb3ad;font-size:14px;border-top:3px solid #68404b}
#fi .track .active,#fi strong{color:var(--aqua);border-color:var(--aqua)}
#fi .answers{display:grid;gap:8px}
#fi .stage103{margin-top:0;background:radial-gradient(ellipse,#57303a,#200d17)}
#fi summary{cursor:pointer;margin-bottom:10px}
#fi .fiGrid>*{min-width:0}
@media(max-width:950px){#fi .shelf{grid-template-columns:1fr 1fr}}
@media(max-width:760px){#fi .desk,#fi .fiGrid{grid-template-columns:1fr}#fi .track span{font-size:11px;overflow-wrap:anywhere}#fi .render103{height:222px}#fi .desk img{max-height:135px}#fi .fiGrid{gap:6px}}
@media(max-width:480px){#fi .shelf{grid-template-columns:1fr}}`;
  window.IHmodule = (A) => {
    work = A.work;
    L = A.L;
    function restore(st) {
      [i, p, e, guess, fix] = st;
      if (p === 4) done.add(i);
    }
    function focusStep() {
      const el =
        work.querySelector(
          p >= 2 && innerWidth <= 760 ? ".fiGrid section" : "#fi",
        ) || work;
      el.style.scrollMarginTop = "96px";
      el.tabIndex = -1;
      el.focus({ preventScroll: true });
      el.scrollIntoView({ block: "start" });
    }
    if (!started) {
      started = true;
      history.scrollRestoration = "manual";
      if (history.state?.fi) {
        restore(history.state.fi);
        if (p === 4) done.add(i);
      } else save(false);
      addEventListener("popstate", (ev) => {
        if (ev.state?.fi) {
          restore(ev.state.fi);
          show();
          focusStep();
        }
      });
    }
    work.onclick = (ev) => {
      let b = ev.target.closest("[data-key]");
      if (!b) return;
      let k = b.dataset.key,
        v = +b.dataset.value;
      if (k === "back") return history.back();
      if (k === "open") {
        i = v;
        p = e = 0;
        guess = fix = -1;
      }
      if (k === "next") {
        if (p === 1 && e < 3) e++;
        else if (p < 2 || (p === 2 && guess === i) || (p === 3 && fix === i))
          p++;
        if (p === 4) done.add(i);
      }
      if (k === "guess") {
        guess = v;
        fix = -1;
      }
      if (k === "fix") fix = v;
      let moving = k === "open" || k === "next";
      save(moving);
      show();
      if (moving) focusStep();
      else {
        let status = work.querySelector("[role=status]");
        if (status) {
          status.tabIndex = -1;
          status.focus({ preventScroll: true });
          status.scrollIntoView({ block: "nearest" });
        }
      }
    };
    show();
  };
})();
