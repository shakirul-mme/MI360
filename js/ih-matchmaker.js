(() => {
  // Ratings are teaching categories, not design allowables. Last digit = affordability.
  const props = [
    "Low mass|হালকা",
    "Strength|ভার বহনের ক্ষমতা",
    "Stiffness|বিকৃতির প্রতিরোধ",
    "Hardness|পৃষ্ঠের কঠোরতা",
    "Toughness|ভাঙার আগে শক্তি শোষণ",
    "Thermal stability|তাপে স্থিতি",
    "Corrosion resistance|ক্ষয় প্রতিরোধ",
    "Formability / processing|তৈরির সুবিধা",
    "Fatigue resistance|চক্রীয় ভার সহ্য",
    "Low cost|কম খরচ",
  ];
  const data = [
    [
      "Al 6061-T6",
      2.7,
      69,
      "4222224424",
      "Light, easily machined. Welding softens the heat-affected zone.|হালকা, কাটতে সুবিধা। ঝালাইয়ের তাপে পাশের অংশ নরম হয়।",
    ],
    [
      "Ti-6Al-4V",
      4.43,
      114,
      "3434345242",
      "Strong for its mass with a protective oxide. Costly to machine.|ওজনের তুলনায় শক্তিশালী। অক্সাইড ক্ষয় ঠেকায়। কাটার খরচ বেশি।",
    ],
    [
      "316L stainless",
      7.99,
      193,
      "1242544433",
      "Tough and weldable. Chlorides can cause local pits.|সহজে ভাঙে না, ঝালাই করা যায়। ক্লোরাইডে ছোট গর্ত হতে পারে।",
    ],
    [
      "UD carbon / epoxy",
      1.56,
      135,
      "5531215141",
      "Very stiff along fibres. Weak across layers and sensitive to heat.|আঁশ বরাবর দৃঢ়। স্তরের মাঝে দুর্বল এবং তাপে সংবেদনশীল।",
    ],
    [
      "Alloy 718",
      8.19,
      200,
      "1544454241",
      "Retains strength at elevated temperatures. Heavy and difficult to cut.|উচ্চ তাপেও শক্তি ধরে রাখে। ভারী ও কাটা কঠিন।",
    ],
    [
      "Mg AZ31B",
      1.77,
      45,
      "5211212323",
      "Very light. Needs corrosion control and often warm forming.|খুব হালকা। ক্ষয়রোধ ও অনেক সময় গরম করে গড়ার প্রয়োজন।",
    ],
    [
      "Alumina",
      3.95,
      370,
      "3155155113",
      "Hard and wear resistant. Impact can shatter it.|কঠিন ও ঘর্ষণ সহনশীল। আঘাতে ভেঙে যেতে পারে।",
    ],
    [
      "Low-carbon steel",
      7.85,
      205,
      "1242431535",
      "Easy to join and inexpensive. Exposed surfaces rust.|সস্তা, জোড়া দেওয়া সহজ। খোলা পৃষ্ঠে মরিচা ধরে।",
    ],
    [
      "Crystalline Si",
      2.33,
      130,
      "4135114113",
      "Established absorber with mature processing. Brittle wafers need support.|আলো শোষণে প্রতিষ্ঠিত প্রযুক্তি। ভঙ্গুর পাতের জন্য সাপোর্ট লাগে।",
    ],
    [
      "CdTe",
      5.85,
      52,
      "2112112113",
      "Absorbs in a thin film. Requires careful cadmium recovery.|পাতলা স্তরেই আলো শোষণ করে। ক্যাডমিয়াম নিরাপদে পুনরুদ্ধার জরুরি।",
    ],
    [
      "WC–Co",
      14.5,
      550,
      "1455342122",
      "Hard carbide with a tougher binder. Binder softens in extreme heat.|কার্বাইড কঠিন, বাইন্ডার ভাঙন কমায়। অতিরিক্ত তাপে বাইন্ডার নরম হয়।",
    ],
    [
      "Cu C110",
      8.94,
      117,
      "1131433523",
      "Conducts heat rapidly. Heavy and vulnerable in some waters.|দ্রুত তাপ ছড়ায়। ভারী এবং কিছু পানিতে ক্ষয় হয়।",
    ],
    [
      "Alloy 625",
      8.44,
      207,
      "1343455231",
      "Resists marine attack and hot oxidation. High nickel cost.|নোনা পানি ও গরমে জারণ সহ্য করে। নিকেলের দাম বেশি।",
    ],
  ];
  data.push([
    "Si thin film (a-Si:H)",
    2.2,
    85,
    "4123113113",
    "A thin absorber for coated surfaces. Lower typical efficiency.|পাতলা আবরণে আলো শোষণ করে। দক্ষতা তুলনামূলক কম।",
  ]);
  const tasks = [
    [
      "Aircraft wing|বিমানের ডানা",
      "Keep the wing skin light and limit bending on repeated flights.|বারবার উড্ডয়নের সময় ডানার ওজন ও বাঁক কম রাখো।",
      [0, 3, 1, 7],
      [0, 2, 8],
      "Wing load / kN|ডানার ভার / kN",
      100,
      "Flights|ফ্লাইট",
      50000,
      "A stiffer skin bends less. Carbon fibres must run along the load.|দৃঢ় আবরণ কম বাঁকে। কার্বন আঁশ ভারের দিকে বসাতে হয়।",
    ],
    [
      "Smartphone frame|ফোনের ফ্রেম",
      "Protect the corners in a fall without adding bulk.|পড়ে গেলে কোণগুলো বাঁচাও, ওজনও কম রাখো।",
      [0, 1, 5, 2],
      [4, 0, 1],
      "Drop / m|উচ্চতা / m",
      3,
      "Tilt / °|কোণ / °",
      90,
      "A corner hit concentrates force in a small area. Toughness helps absorb energy.|কোণায় আঘাত অল্প জায়গায় পড়ে। টাফনেস শক্তি শোষণে সাহায্য করে।",
    ],
    [
      "Bicycle frame|সাইকেলের ফ্রেম",
      "Balance mass, road shocks and price.|ওজন, রাস্তার ঝাঁকুনি ও খরচ মিলিয়ে দেখো।",
      [7, 0, 3, 1],
      [8, 0, 9],
      "Rider / kg|ওজন / kg",
      150,
      "Road roughness / %|রাস্তার অসমতা / %",
      100,
      "Repeated shocks can start cracks near joints. A light frame still needs durable connections.|ঝাঁকুনিতে জোড়ায় ফাটল শুরু হতে পারে। হালকা ফ্রেমেও মজবুত জোড়া লাগে।",
    ],
    [
      "Cooking pan|রান্নার প্যান",
      "Spread heat from the burner to the rim. Assume a food-safe lining.|নিরাপদ আস্তরণসহ প্যানের কিনারা পর্যন্ত তাপ ছড়াও।",
      [2, 11, 0, 7],
      [10, 0, 9],
      "Burner / W|তাপশক্তি / W",
      2000,
      "Heating / s|সময় / s",
      120,
      "Heat diffuses quickly through copper. Stainless steel alone tends to leave a hot centre.|তামায় তাপ দ্রুত ছড়ায়। স্টিলে মাঝখান বেশি গরম থাকতে পারে।",
    ],
    [
      "EV battery casing|ব্যাটারি কেস",
      "Keep the case light while resisting crush and heat.|চাপ ও তাপ সহ্য করে এমন হালকা কেস বানাও।",
      [0, 7, 3, 1],
      [1, 5, 0],
      "Crush / kN|চাপ / kN",
      80,
      "Case / °C|তাপ / °C",
      300,
      "Crushing can pinch cells. Heat can soften a polymer matrix even when the fibres stay strong.|চাপে সেল ক্ষতিগ্রস্ত হয়। তাপে রেজিন নরম হতে পারে।",
    ],
    [
      "Artificial hip|কৃত্রিম হিপ",
      "Choose a joint head for repeated sliding against a liner.|বারবার ঘর্ষণের জন্য জয়েন্টের মাথা বেছে নাও।",
      [1, 6, 2, 7],
      [3, 6, 4],
      "Joint load / kN|ভার / kN",
      6,
      "Million steps|দশ লক্ষ পদক্ষেপ",
      10,
      "A hard polished head limits wear. Ceramics resist scratching but need protection from impact. Implant grades require separate validation.|শক্ত মসৃণ মাথায় ক্ষয় কম। সিরামিকের আঘাত সহ্যক্ষমতা কম। মেডিকেল গ্রেড আলাদাভাবে যাচাই জরুরি।",
    ],
    [
      "Marine structure|সামুদ্রিক কাঠামো",
      "Protect a submerged support from salt water.|লবণাক্ত পানিতে খুঁটির ক্ষয় কমাও।",
      [7, 2, 12, 1],
      [6, 1, 9],
      "Salt / g/L|লবণ / g/L",
      60,
      "Years|বছর",
      30,
      "Chlorides can break down protective films. Pits then deepen locally.|ক্লোরাইডে সুরক্ষা স্তর ভাঙলে গর্ত গভীর হয়।",
    ],
    [
      "Heat exchanger|তাপ বিনিময়ক",
      "Move heat across tubing that must also resist corrosion.|ক্ষয় ঠেকিয়ে নলের ভেতর দিয়ে তাপ সরাও।",
      [11, 2, 0, 12],
      [10, 6, 9],
      "ΔT / K",
      150,
      "Flow / L/min|প্রবাহ / L/min",
      30,
      "Heat crosses the tube wall. A conductive tube helps, but fluid films also limit transfer.|নলের দেয়াল দিয়ে তাপ যায়। তরলের স্তরও তাপ চলাচল সীমিত করে।",
    ],
    [
      "Jet turbine blade|টারবাইন ব্লেড",
      "Keep a spinning blade from stretching under prolonged heat.|দীর্ঘ সময় তাপে ঘূর্ণায়মান ব্লেডের প্রসারণ কমাও।",
      [0, 1, 4, 7],
      [5, 1, 8],
      "Metal / °C|ধাতু / °C",
      1000,
      "Speed / rpm|গতি / rpm",
      16000,
      "Hot metal can slowly stretch under steady stress. Cooling lowers the metal temperature.|স্থির পীড়নে গরম ধাতু ধীরে লম্বা হয়। শীতল করলে এই ঝুঁকি কমে।",
    ],
    [
      "Cutting tool|কাটার টুল",
      "Keep an insert sharp during a continuous cut.|একটানা কাটার সময় ধার ধরে রাখো।",
      [7, 10, 6, 1],
      [3, 5, 4],
      "Speed / m/min|গতি / m/min",
      400,
      "Feed / mm/rev|ফিড / mm/rev",
      0.5,
      "Hard edges resist abrasion. A tough binder helps carbide survive interrupted contact.|কঠিন ধারে ঘর্ষণ কম। বাইন্ডার কার্বাইডের ভাঙন কমায়।",
    ],
    [
      "Pressure vessel|চাপপাত্র",
      "Prevent an existing flaw from opening in a pressurised shell.|চাপের ফলে পাত্রের ফাটল ছড়ানো ঠেকাও।",
      [2, 7, 1, 6],
      [4, 1, 6],
      "Pressure / MPa|চাপ / MPa",
      20,
      "Crack / mm|ফাটল / mm",
      25,
      "A longer crack increases stress intensity at its tip. Toughness limits sudden fracture.|বড় ফাটলের ডগায় পীড়নের তীব্রতা বাড়ে। টাফনেস হঠাৎ ভাঙন ঠেকায়।",
    ],
    [
      "Solar cell|সৌরকোষ",
      "Collect electrical power from sunlight on one square metre.|এক বর্গমিটারে সূর্যের আলো থেকে বিদ্যুৎ সংগ্রহ করো।",
      [8, 9, 13, 11],
      [11, 5, 9],
      "Sunlight / W/m²|আলো / W/m²",
      1200,
      "Cell / °C|তাপ / °C",
      90,
      "Absorption must create separated charges. Copper conducts current but cannot replace the semiconductor junction.|আলো থেকে চার্জ আলাদা হতে হয়। তামা বিদ্যুৎ চালায়, কিন্তু জাংশনের কাজ করে না।",
    ],
  ];
  props.push("Heat conduction|তাপ পরিবাহিতা", "Solar conversion|সৌর রূপান্তর");
  const colors = [
    0xd1deec, 0x999aa3, 0xb0c0cf, 0xffffff, 0x9899a3, 0xdddedd, 0xfff1ce,
    0x8796a4, 0x233c86, 0x633047, 0x626776, 0xe58b56, 0xb6b6b0, 0x422859,
  ];
  const kappa = [167, 7, 16, 5, 11, 96, 28, 51, 148, 6, 80, 391, 10, 2],
    eff = { 8: 0.21, 9: 0.17, 13: 0.09 };
  const rate = (m, p) =>
    p < 10
      ? +data[m][3][p]
      : p === 10
        ? 1 + [12, 40, 100, 250].filter((x) => kappa[m] >= x).length
        : { 8: 5, 9: 4, 13: 2, 30: 3 }[m] || 1;
  const clamp = (x) => Math.max(0, Math.min(1, x));
  let idx = 0,
    step = 0,
    a = 0,
    b = 3,
    filter = 0,
    advanced = false,
    priority = -1,
    u = 0.5,
    v = 0.5,
    hours = 500,
    progress = 0,
    running = false,
    micro = 0,
    focus = 0,
    sync = true,
    views = [],
    renderer,
    env,
    last = 0,
    frame,
    host,
    L,
    weights = [3, 2, 1],
    free = false;
  const task = () => tasks[idx],
    name = (m) => data[m][0],
    val = (x, n = 2) => +x.toFixed(n);
  // Representative grades for the specified component, in addition to the library.
  const grades = [
    [
      "Alclad 2024-T3",
      2.78,
      73,
      "4332324333",
      121,
      0xc6d3de,
      "Clad sheet combines fatigue resistance with a protective skin.|আবৃত পাত ক্লান্তি ও ক্ষয় সামলায়।",
    ],
    [
      "Al 7075-T6",
      2.81,
      72,
      "4533323223",
      130,
      0xc6c8c9,
      "High strength in thin sections. Surface protection limits corrosion.|পাতলা অংশও শক্তিশালী। ক্ষয় ঠেকাতে আবরণ লাগে।",
    ],
    [
      "AISI 4130",
      7.85,
      205,
      "1443433344",
      43,
      0x999da3,
      "Thin steel tubes are tough and repairable but need paint.|পাতলা নল আঘাত সহে। মরিচা ঠেকাতে রং লাগে।",
    ],
    [
      "Ti-3Al-2.5V",
      4.48,
      105,
      "3333345341",
      8,
      0x999695,
      "Corrosion-resistant tubing saves weight over steel at a price.|ক্ষয়রোধী নল স্টিলের চেয়ে হালকা ও ব্যয়বহুল।",
    ],
    [
      "Al 3003",
      2.73,
      69,
      "4121224525",
      193,
      0xd6d4cc,
      "A formable pan core spreads heat with little mass.|সহজে গঠনযোগ্য হালকা প্যান তাপ ছড়ায়।",
    ],
    [
      "DP600 steel",
      7.85,
      210,
      "1443433344",
      45,
      0x948f93,
      "Dual-phase sheet absorbs crash energy but adds mass.|দুই দশার পাত আঘাত শোষণ করে তবে ভারী।",
    ],
    [
      "CoCrMo · F1537",
      8.3,
      230,
      "1544445241",
      14,
      0xa6b0ba,
      "Polished implant alloy resists wear. Metal debris requires control.|ক্ষয় কম হলেও ধাতব কণা নিয়ন্ত্রণ জরুরি।",
    ],
    [
      "ZTA ceramic",
      4.37,
      350,
      "3255355121",
      20,
      0xffeed5,
      "Hard ceramic bearing with improved crack resistance over alumina.|অ্যালুমিনার চেয়ে ফাটল প্রতিরোধী সিরামিক।",
    ],
    [
      "Duplex 2205",
      7.8,
      200,
      "1443444242",
      19,
      0x9caab5,
      "Duplex steel resists chloride pits better than 316L.|ক্লোরাইডে 316L এর তুলনায় গর্ত কম হয়।",
    ],
    [
      "CuNi 90/10",
      8.94,
      130,
      "1132435432",
      40,
      0xcb977a,
      "A protective film develops in clean flowing seawater.|পরিষ্কার চলমান সাগরজলে সুরক্ষা স্তর তৈরি হয়।",
    ],
    [
      "CMSX-4",
      8.7,
      128,
      "1534454141",
      10,
      0xaba29c,
      "A single crystal avoids grain boundary sliding. Hot blades still need coatings and cooling.|একক স্ফটিকে দানার সীমানা নেই। তবু আবরণ ও শীতলকরণ লাগে।",
    ],
    [
      "IN 738 LC",
      8.11,
      205,
      "1544454241",
      12,
      0xadaca6,
      "Cast turbine alloy resists hot corrosion and creep.|ঢালাই সংকর উচ্চ তাপে ক্ষয় ও ক্রিপ ঠেকায়।",
    ],
    [
      "René 80",
      8.16,
      200,
      "1544454241",
      12,
      0xb1aca0,
      "Precipitates slow creep in rotating turbine blades.|প্রেসিপিটেট ব্লেডে ক্রিপ কমায়।",
    ],
    [
      "M2 HSS",
      8.16,
      210,
      "1545442233",
      23,
      0x938e92,
      "Tough cutting steel loses hardness at high cutting speeds.|বেশি গতিতে কাটার সময় কঠোরতা কমে।",
    ],
    [
      "Coated carbide",
      14.4,
      540,
      "1455353232",
      70,
      0xc69c54,
      "A hard coating reduces contact wear on a carbide core.|কার্বাইডের শক্ত আবরণ ঘর্ষণ কমায়।",
    ],
    [
      "SA-516 Gr 70",
      7.85,
      200,
      "1343532444",
      51,
      0x909ca5,
      "Weldable pressure plate needs toughness checks at service temperature.|চাপপাত্রের পাতের টাফনেস যাচাই জরুরি।",
    ],
    [
      "CIGS",
      5.7,
      75,
      "2122112112",
      5,
      0x30434c,
      "Thin absorber films can coat lightweight substrates.|হালকা পৃষ্ঠে পাতলা স্তর আলো শোষণ করে।",
    ],
    [
      "Al 5083-H116",
      2.66,
      71,
      "4322324443",
      117,
      0xc8cad0,
      "Marine plate tolerates seawater but dissimilar joints need isolation.|সাগরজলে টেকে। ভিন্ন ধাতুর সংযোগে নিরোধক লাগে।",
    ],
    [
      "17-4 PH H1150",
      7.75,
      196,
      "1544443342",
      18,
      0x89989e,
      "High strength with a heat treatment dependent toughness.|তাপ প্রক্রিয়ায় টাফনেস বদলায়।",
    ],
    [
      "Ti Grade 2",
      4.51,
      105,
      "3233345442",
      16,
      0xaba5a0,
      "Passive tubing withstands chloride exposure but conducts less heat than copper.|লবণ সহনশীল নল তামার চেয়ে কম তাপ চালায়।",
    ],
    [
      "Al 6082-T6",
      2.7,
      70,
      "4322324433",
      180,
      0xc4ccd4,
      "Structural extrusions offer low mass. Weld zones can soften.|হালকা কাঠামোর জোড়ায় শক্তি কমতে পারে।",
    ],
  ];
  grades.forEach(([s, d, e, r, k, c, n]) => {
    data.push([s, d, e, r, n]);
    colors.push(c);
    kappa.push(k);
  });
  eff[30] = 0.155;
  const sets = [
    [14, 3, 15, 1],
    [0, 1, 15, 2],
    [16, 0, 3, 17],
    [2, 11, 18, 7],
    [0, 19, 34, 7],
    [20, 6, 21, 2],
    [7, 2, 22, 31],
    [11, 2, 33, 23],
    [24, 25, 26, 4],
    [27, 10, 6, 28],
    [29, 2, 32, 22],
    [8, 9, 13, 30],
  ];
  sets.forEach((s, i) => (tasks[i][2] = s));
  tasks[5][1] =
    "Select a femoral head for a polymer liner. Compare bearing surfaces only.|পলিমার লাইনারের জন্য হিপের গোলকের পৃষ্ঠ বেছে নাও।";
  tasks[6][1] =
    "Compare bare support surfaces in aerated salt water.|লবণাক্ত পানিতে আবরণবিহীন কাঠামোর ক্ষয় তুলনা করো।";
  tasks[9][1] =
    "Turn steel in a steady continuous cut.|একটানা স্টিল কাটার জন্য ধার বেছে নাও।";
  tasks[11][8] =
    "A hotter junction generally delivers less power under the same light.|একই আলোতে তাপ বাড়লে সাধারণত বিদ্যুৎ কমে।";
  tasks[0][8] =
    "With the same geometry, a higher modulus limits bending. Repeated loads also matter.|একই আকারে বেশি মডুলাস বাঁক কমায়। বারবার ভারও গুরুত্বপূর্ণ।";
  tasks[3][8] =
    "High thermal diffusivity spreads heat quickly. A low burner setting can still leave the entire pan cool.|তাপ দ্রুত ছড়ালেও অল্প তাপে পুরো প্যান ঠান্ডা থাকতে পারে।";
  const reasons = [
    [
      "Bending or repeated loading exceeds the wing budget. Reduce load or increase section stiffness.",
      "ডানার বাঁক বা পুনরাবৃত্ত ভার বেশি। ভার কমাও বা দৃঢ়তা বাড়াও।",
    ],
    [
      "A tilted fall concentrates impact at the corner. Reduce the height or add a bumper.",
      "কোণায় আঘাত বেশি। উচ্চতা কমাও বা বাম্পার দাও।",
    ],
    [
      "Road shocks raise repeated joint loads. Reduce rider load or use a reinforced joint.",
      "ঝাঁকুনিতে জোড়ায় ভার বেশি। ভার কমাও বা জোড়া মজবুত করো।",
    ],
    [
      "The rim heats too slowly. Allow more time or use a faster spreading core.",
      "কিনারা ধীরে গরম হয়। সময় বাড়াও বা বেশি তাপ পরিবাহী স্তর নাও।",
    ],
    [
      "Heat lowers the crush margin. Reduce case temperature or reinforce the rails.",
      "তাপে চাপ সহ্যক্ষমতা কমে। তাপ কমাও বা রেল মজবুত করো।",
    ],
    [
      "Sliding load accumulates with each step. Check wear of the complete bearing pair.",
      "পদক্ষেপে ঘর্ষণ বাড়ে। দুই পৃষ্ঠের ক্ষয় যাচাই করো।",
    ],
    [
      "Salt exposure raises local corrosion risk. Shorten inspection intervals or protect the surface.",
      "লবণে ক্ষয় বাড়ে। দ্রুত পরিদর্শন করো বা আবরণ দাও।",
    ],
    [
      "Heat duty falls short. Increase flow, temperature difference or exchange area.",
      "তাপ প্রবাহ কম। প্রবাহ, তাপের পার্থক্য বা ক্ষেত্রফল বাড়াও।",
    ],
    [
      "High metal temperature, speed and time promote creep. Cool the blade or reduce speed.",
      "তাপ, গতি ও সময় ক্রিপ বাড়ায়। ব্লেড ঠান্ডা করো বা গতি কমাও।",
    ],
    [
      "The cut exceeds the speed and feed budget. Reduce speed or feed.",
      "কাটার গতি বা ফিড বেশি। যেকোনোটি কমাও।",
    ],
    [
      "Crack driving force or hoop stress exceeds the assumed limit. Reduce pressure and inspect the flaw.",
      "ফাটলের তীব্রতা বা পীড়ন বেশি। চাপ কমাও ও ফাটল পরীক্ষা করো।",
    ],
    [
      "The light and cell temperature do not support the power target. Increase area or illumination.",
      "এই আলো ও তাপে শক্তি কম। ক্ষেত্রফল বা আলো বাড়াও।",
    ],
  ];
  function experiment(m, U = u, W = v, H = hours) {
    let u = U,
      v = W,
      hours = H;
    const q = task(),
      x = u * q[5],
      y = v * q[7],
      j = q[2].indexOf(m),
      get = (...xs) => xs[j];
    if (j < 0) throw Error("Material outside component set");
    let z,
      unit = "",
      limit,
      high = false,
      eq,
      label,
      extra = "",
      other = 0;
    switch (idx) {
      case 0:
        z = (100 * x) / data[m][2];
        unit = "mm";
        limit = 85;
        label = "Tip bend|ডগার বাঁক";
        eq = "FL³/3EI · L = 3 m · I = 9 × 10⁻⁵ m⁴";
        other = Math.max(
          (x * Math.sqrt(y / 25000)) / get(69, 98, 74, 88),
          data[m][1] / 3.6,
        );
        extra =
          "Mass per cm³ · " +
          data[m][1] +
          " / 3.6 g · Cyclic demand / budget · " +
          val((x * Math.sqrt(y / 25000)) / get(69, 98, 74, 88)) +
          " ≤ 1";
        break;
      case 1:
        z = 0.2 * 9.81 * x;
        limit = get(3.2, 5.2, 4.5, 4) / (1 + 0.35 * sin((y * pi) / 180));
        unit = "J";
        label = "Impact energy|আঘাতের শক্তি";
        eq = "mgh · 200 g · corner allowance varies with tilt";
        break;
      case 2:
        z = x * (1 + 2 * v);
        limit = get(210, 158, 245, 222);
        unit = "kg";
        label = "Equivalent load|সমতুল্য ভার";
        eq = "Rider mass × (1 + 2 × roughness fraction)";
        break;
      case 3:
        z = Math.sqrt(get(4, 113, 80, 14) * y);
        unit = "mm";
        limit = 48;
        high = true;
        label = "Diffusion length|তাপ বিস্তারের দৈর্ঘ্য";
        eq = "√(αt) · α in mm²/s";
        extra = "Heat input · " + val((x * y) / 1000) + " kJ";
        other = 20e3 / (x * y);
        break;
      case 4:
        z = x;
        limit =
          get(57, 86, 64, 51) * Math.max(0.25, 1 - y / get(420, 950, 460, 750));
        unit = "kN";
        label = "Crush load|চাপ বল";
        eq = "Fixed rail allowance × thermal reduction";
        break;
      case 5:
        z = x * y;
        limit = get(23, 29, 34, 8);
        unit = "kN · M";
        label = "Load × million steps|ভার × দশ লক্ষ পদক্ষেপ";
        eq = "Relative wear screen with fixed liner and sliding path";
        if (m === 2) other = 1.5;
        break;
      case 6:
        z = x * y;
        limit = get(40, 270, 820, 650);
        unit = "g·yr/L";
        label = "Exposure index|ক্ষয় সূচক";
        eq = "Salinity × years · uncoated surfaces";
        break;
      case 7:
        z = x / (0.002 / kappa[m] + 0.002 / Math.sqrt(v));
        limit = 23000;
        unit = "W/m²";
        label = "Heat flux|তাপ প্রবাহ";
        high = true;
        eq = "ΔT / (0.002/k + 0.002/√flow fraction)";
        break;
      case 8:
        z = x;
        limit =
          get(1030, 865, 915, 640) / (1 + 0.14 * v * v + (0.07 * hours) / 1000);
        unit = "°C";
        label = "Metal temperature|ধাতুর তাপ";
        eq = "Illustrative temperature budget adjusted for rpm and hours";
        break;
      case 9:
        z = x * (0.7 + 1.2 * v);
        limit = get(45, 210, 340, 310);
        unit = "m/min";
        label = "Feed-adjusted speed|ফিড অনুযায়ী গতি";
        eq = "Speed × (0.7 + 1.2 × feed fraction)";
        other = y / get(0.35, 0.42, 0.27, 0.45);
        extra = "Feed limit · " + get(0.35, 0.42, 0.27, 0.45) + " mm/rev";
        break;
      case 10:
        z = 1.12 * x * 20 * Math.sqrt((pi * y) / 1000);
        unit = "MPa√m";
        limit = get(80, 120, 85, 110);
        label = "Stress intensity|পীড়নের তীব্রতা";
        eq = "K = 1.12 σ√(πa) · σ = 20P";
        other = (x * 20) / get(260, 170, 725, 450);
        extra =
          "Hoop stress · " +
          val(x * 20) +
          " / " +
          get(260, 170, 725, 450) +
          " MPa";
        break;
      case 11:
        z = x * eff[m] * (1 - get(0.004, 0.0028, 0.002, 0.0035) * (y - 25));
        limit = 85;
        high = true;
        unit = "W";
        label = "Power|ক্ষমতা";
        eq = "Gη[1 + β(T − 25)] × 1 m²";
        break;
    }
    let risk = Math.max(other, high ? limit / Math.max(0.001, z) : z / limit);
    if (!Number.isFinite(risk)) throw Error("Invalid operating point");
    let grade =
      risk > 1
        ? "Unsuitable|অনুপযুক্ত"
        : risk > 0.85
          ? "Conditional|শর্তসাপেক্ষ"
          : "Suitable|উপযুক্ত";
    let why =
      idx === 0 && m === 1
        ? "This titanium skin exceeds the mass budget. Its strength can still be useful in local fittings.|টাইটানিয়ামের পাত ওজনের সীমা ছাড়িয়েছে। স্থানীয় সংযোগে এর শক্তি কাজে লাগে।"
        : idx === 5 && m === 2
          ? "316L is used in implants but is a poor choice for this sliding head because of surface wear.|ইমপ্ল্যান্টে 316L ব্যবহৃত হলেও এই ঘর্ষণ পৃষ্ঠে ক্ষয় বেশি।"
          : idx === 3 && other > 1
            ? "Heat input below 20 kJ. Raise power or heat for longer.|তাপ ২০ কিলোজুলের কম। সময় বা শক্তি বাড়াও।"
            : risk > 1
              ? reasons[idx].join("|")
              : risk > 0.85
                ? "Within the target, but less than 15% reserve. Check the margin before increasing demand.|লক্ষ্যের মধ্যে, তবে বাড়তি সামর্থ্য ১৫% এর কম। শর্ত বদলানোর আগে যাচাই করো।"
                : "Meets the stated target with at least 15% reserve.|লক্ষ্য পূরণের পরও অন্তত ১৫% বাড়তি সামর্থ্য আছে।";
    return {
      risk,
      grade,
      why,
      z,
      unit,
      eq,
      limit,
      extra,
      label,
      high,
      pass: risk <= 1,
    };
  }

  function texture(w, h, fn) {
    const el = document.createElement("canvas");
    el.width = w;
    el.height = h;
    fn(el.getContext("2d"), w, h);
    let tex = new T.CanvasTexture(el);
    tex.colorSpace = T.SRGBColorSpace;
    tex.anisotropy = 4;
    return tex;
  }
  function studio() {
    const w = 256,
      h = 128,
      data = new Float32Array(w * h * 4);
    for (let i = 0; i < w * h; i++) {
      let x = (i % w) / w,
        y = Math.floor(i / w) / h;
      let v = 0.08 + 0.52 * y,
        tint = 0;
      for (const [cx, cy, sx, sy, k, r] of [
        [0.25, 0.72, 0.105, 0.11, 5, 0.1],
        [0.81, 0.61, 0.028, 0.27, 10, -0.22],
        [0.58, 0.52, 0.06, 0.2, 4, 0.16],
        [0.05, 0.47, 0.009, 0.27, 11, 0],
        [0.42, 0.29, 0.15, 0.018, 2, -0.25],
        [0.53, 0.86, 0.33, 0.036, 3, 0],
      ]) {
        let a = k * Math.exp(-(((x - cx) / sx) ** 8 + ((y - cy) / sy) ** 8));
        v += a;
        tint += a * r;
      }
      data.set([v + tint, v, v - tint, 1], 4 * i);
    }
    let tex = new T.DataTexture(data, w, h, T.RGBAFormat, T.FloatType);
    tex.mapping = T.EquirectangularReflectionMapping;
    tex.needsUpdate = true;
    return tex;
  }

  function model(k, m, level) {
    let n = 1;
    const groups = Array.from({ length: n }, (_, i) => {
      let g = new T.Group();
      g.userData.id = i;
      return g;
    });
    let g,
      angle = [0.43, 0.3],
      mats = {},
      maps = [];
    function part(i, dx = 0, dy = 0, dz = 0, outer = false) {
      g = groups[i];
      Object.assign(g.userData, { out: V(dx, dy, dz), outer });
      return g;
    }
    function paint(
      color,
      metalness = 0.65,
      roughness = 0.28,
      map = null,
      alpha = 1,
    ) {
      if (map) maps.push(map);
      return { color, metalness, roughness, map, alpha };
    }
    let steel = paint(0xbcc7d5, 0.91, 0.22),
      brass = paint(0xf6b259, 0.88, 0.23),
      copper = paint(0xe58146, 0.82, 0.22),
      white = paint(0xe7edf3, 0.36, 0.24),
      dark = paint(0x202838, 0.6, 0.35),
      black = paint(0x10111a, 0.15, 0.53),
      blue = paint(0x176093, 0.77, 0.23),
      aqua = paint(0x42b6ba, 0.48),
      ruby = paint(0xc83034),
      glass = paint(0x9ce8ff, 0.4, 0.12, null, 0.15),
      carbon = paint(
        0xffffff,
        0.45,
        0.37,
        texture(128, 128, (c) => {
          for (let y = 0; y < 32; y++)
            for (let x = 0; x < 32; x++) {
              c.fillStyle = (x + y) % 4 < 2 ? "#202634" : "#454e59";
              c.fillRect(x * 4, y * 4, 4, 4);
            }
        }),
      );
    function mesh(geo, mat, x = 0, y = 0, z = 0, rot = [0, 0, 0]) {
      let key = g.userData.id + ":" + (mat.id ??= Object.keys(mats).length + 1);
      if (!mats[key]) {
        let { alpha, id, ...cfg } = mat;
        let m = (mats[key] = new T.MeshStandardMaterial({
          ...cfg,
          side: T.DoubleSide,
          opacity: alpha,
          transparent: alpha < 1,
          depthWrite: alpha === 1,
        }));
        m.userData = { alpha };
      }
      let o = new T.Mesh(geo, mats[key]);
      o.position.set(x, y, z);
      o.rotation.set(...rot);
      o.castShadow = mat.alpha === 1;
      o.receiveShadow = true;
      g.add(o);
      return o;
    }
    function box(x, y, z, w, h, d, m, b = 0, r) {
      return mesh(
        b
          ? new T.RoundedBoxGeometry(w, h, d, 2, b)
          : new T.BoxGeometry(w, h, d),
        m,
        x,
        y,
        z,
        r,
      );
    }
    function plate(x, y, z, w, h, d, m, b = 0.12) {
      let s = new T.Shape(),
        a = w / 2 - b,
        c = h / 2 - b;
      s.moveTo(-a, -h / 2);
      s.lineTo(a, -h / 2);
      s.absarc(a, -c, b, -pi / 2, 0);
      s.absarc(a, c, b, 0, pi / 2);
      s.absarc(-a, c, b, pi / 2, pi);
      s.absarc(-a, -c, b, pi, 1.5 * pi);
      let geo = new T.ExtrudeGeometry(s, {
        depth: d,
        bevelSegments: 2,
        bevelSize: 0.006,
        bevelThickness: 0.005,
        curveSegments: 10,
      });
      geo.center();
      return mesh(geo, m, x, y, z);
    }
    function ball(x, y, z, a, b, c, m) {
      let o = mesh(new T.SphereGeometry(1, 40, 24), m, x, y, z);
      o.scale.set(a, b, c);
      return o;
    }
    function rod(p, q, r, m, end = r, seg = 36) {
      let u = V(...p),
        v = V(...q),
        a = v.clone().sub(u),
        o = mesh(
          new T.CylinderGeometry(end, r, a.length(), seg),
          m,
          ...u.lerp(v, 0.5).toArray(),
        );
      o.quaternion.setFromUnitVectors(V(0, 1, 0), a.normalize());
      return o;
    }
    function disk(x, y, z, r, d, m, r2 = r) {
      return rod([x, y, z - d / 2], [x, y, z + d / 2], r, m, r2, 64);
    }
    function ring(x, y, z, r, t, m, rot) {
      return mesh(new T.TorusGeometry(r, t, 12, 72), m, x, y, z, rot);
    }
    function pipe(points, r, m) {
      return mesh(
        new T.TubeGeometry(
          new T.CatmullRomCurve3(points.map((p) => V(...p))),
          36,
          r,
          10,
        ),
        m,
      );
    }
    function lathe(x, y, z, pts, m, rot) {
      return mesh(
        new T.LatheGeometry(
          pts.map((p) => new T.Vector2(...p)),
          72,
        ),
        m,
        x,
        y,
        z,
        rot,
      );
    }

    part(0);
    const M =
      m === 3
        ? carbon
        : paint(
            colors[m],
            [6, 8, 9, 13].includes(m) ? 0.12 : 0.87,
            m === 6 ? 0.17 : 0.28,
          );
    const anim = [],
      hot = paint(0xff642a, 0.28, 0.3),
      mist = paint(0x59dded, 0.1, 0.2, null, 0.34);
    function crack(x, y, z) {
      let length = [0.64, 0.84, 0.16, 0, 0, 0, 0, 0, 0, 0, 0.72][k],
        pts = [],
        faces = [],
        side = [],
        edge = [];
      for (let i = 0; i <= 36; i++) {
        let t = i / 36,
          bend = 0.028 * sin(i * 2.43) + 0.06 * sin(i * 0.54),
          w = 0.055 * (1 - t) + 0.006;
        for (let s of [-1, 1]) {
          let X = x + bend + w * s,
            Y = y - length * t,
            Z = z;
          if (k === 10) {
            Y = 0.36 - length * t;
            Z = Math.sqrt(0.91 ** 2 - Y ** 2) + 0.007;
          }
          if (k === 0) {
            X = -0.91 + bend + s * w;
            Z = 1.27 - length * t * 2;
            let f = (Z + 0.32 * X) / 1.144;
            Y = 0.16 * 1.144 * Math.sqrt(1 - f * f) * (1 + 0.55 * f) + 0.008;
          }
          pts.push(X, Y, Z);
          side.push(X, Y, Z, X, Y, Z - 0.05);
          edge.push(X + s * 0.013, Y, Z + 0.004);
        }
        if (i) {
          let j = i * 2;
          faces.push(j - 2, j - 1, j, j, j - 1, j + 1);
        }
      }
      function sheet(vertices, mat) {
        let geo = new T.BufferGeometry();
        geo.setAttribute("position", new T.Float32BufferAttribute(vertices, 3));
        geo.setIndex(faces);
        geo.computeVertexNormals();
        return mesh(geo, mat);
      }
      let wallGeo = new T.BufferGeometry(),
        wallFaces = [];
      for (let i = 0; i < 36; i++)
        for (let j of [0, 2]) {
          let n = i * 4 + j;
          wallFaces.push(n, n + 1, n + 4, n + 4, n + 1, n + 5);
        }
      wallGeo.setAttribute("position", new T.Float32BufferAttribute(side, 3));
      wallGeo.setIndex(wallFaces);
      wallGeo.computeVertexNormals();
      let seam = mesh(wallGeo, paint(0x57493d, 0.4, 0.89));
      let lip = sheet(edge, paint(0x766354, 0.72, 0.77)),
        cut = sheet(pts, paint(0x0b0808, 0.02, 0.92));
      let chips = Array.from({ length: 14 }, (_, i) =>
        mesh(
          new T.IcosahedronGeometry(0.012 + 0.023 * Math.abs(sin(i)), 0),
          i % 2 ? M : dark,
        ),
      );
      anim.push((p, d) => {
        let growth =
          step >= 3 && experiment(m).risk > 1 && !(k === 0 && m === 1)
            ? clamp((p - (k === 1 ? 0.71 : 0.42)) * (k === 1 ? 4 : 2))
            : 0;
        for (let o of [lip, cut, seam]) {
          o.visible = growth > 0;
          o.geometry.setDrawRange(
            0,
            (o === seam ? 12 : 6) * Math.floor(growth * 36),
          );
          o.position.y = k === 0 ? 0.034 * p * d + (o === cut ? 0.006 : 0) : 0;
          o.position.z =
            k === 10
              ? 0.044 * p * d + (o === cut ? 0.006 : 0)
              : o === cut
                ? 0.009
                : 0;
        }
        chips.forEach((o, i) => {
          o.visible = growth > 0.08;
          let j = i * 12;
          o.position.set(
            pts[j] + growth * 0.2 * sin(i * 33),
            pts[j + 1] - growth ** 2 * 0.38,
            pts[j + 2] + growth * 0.24,
          );
          o.rotation.x = growth * i;
        });
      });
    }

    function stretch(o, axis, amount) {
      let s = o.scale[axis];
      anim.push((p, d) => (o.scale[axis] = s * (1 + amount * p * d)));
    }
    function glow(o) {
      anim.push((p, d) =>
        o.material.emissive.setRGB(p * d * 0.92, p * d * 0.105, 0.004 * p),
      );
    }
    function flow(path, mat, count = 10) {
      let curve = new T.CatmullRomCurve3(path.map((q) => V(...q)));
      repeat(count, (i) => {
        let dot = ball(0, 0, 0, 0.066, 0.066, 0.066, mat);
        anim.push((p, d) => {
          dot.visible = p > 0 && (k !== 11 || d > i / count);
          dot.position.copy(
            curve.getPoint((i / count + p * (0.25 + v) * 2) % 1),
          );
        });
      });
    }
    if (k === 13) {
      let rotor = new T.Group();
      let nacelle = lathe(
        0,
        0,
        0,
        [
          [0, -2],
          [0.74, -1.91],
          [0.93, -1.54],
          [0.98, -0.9],
          [0.95, -0.23],
          [0.83, -0.11],
          [0.56, -0.08],
          [0.54, -0.22],
          [0, -0.23],
        ],
        steel,
        [pi / 2, 0, 0],
      );
      disk(0, 0, -0.087, 0.77, 0.13, black);
      for (let z of [-1.66, -1.43, -0.62, -0.39])
        ring(0, 0, z, z < -1.6 ? 0.88 : 0.973, 0.022, dark);
      repeat(24, (_, t) =>
        disk(0.865 * cos(t), 0.865 * sin(t), -0.14, 0.027, 0.045, brass),
      );
      let base = g.children.length;
      disk(0, 0, 0.13, 0.58, 0.54, steel);
      function airfoil(lo, hi, mat) {
        let pts = [],
          ix = [];
        for (let i = 0; i <= 32; i++)
          for (let j = 0; j <= 24; j++) {
            let t = lo + ((hi - lo) * i) / 32,
              r = (j * pi) / 12,
              w = 0.13 + 0.22 * sin(t * pi) ** 0.67 - 0.09 * t,
              tw = 0.85 - 0.76 * t,
              h = w * cos(r);
            pts.push(
              0.49 * t * t + h * cos(tw),
              0.7 + t * 3.06,
              0.16 + h * sin(tw) + sin(r) * (0.07 - 0.049 * t),
            );
            if (i * j) {
              let n = i * 25 + j;
              ix.push(n - 26, n - 1, n, n - 26, n, n - 25);
            }
          }
        let geo = new T.BufferGeometry().setFromPoints([]);
        geo.setAttribute("position", new T.Float32BufferAttribute(pts, 3));
        geo.setIndex(ix);
        geo.computeVertexNormals();
        return mesh(geo, mat);
      }
      repeat(5, (_, t) => {
        let start = g.children.length;
        rod([0, 0.41, 0.17], [0, 1, 0.17], 0.21, steel, 0.14);
        rod([0, 0.71, 0.17], [0, 0.78, 0.17], 0.21, brass);
        airfoil(0, 0.87, dark);
        airfoil(0.87, 0.895, white);
        airfoil(0.895, 0.96, brass);
        airfoil(0.96, 1, dark);
        for (let o of g.children.slice(start)) {
          o.position.applyAxisAngle(V(0, 0, 1), t);
          o.rotateOnWorldAxis(V(0, 0, 1), t);
        }
      });
      lathe(
        0,
        0,
        0,
        [
          [0.65, 0.23],
          [0.65, 0.32],
          [0.61, 0.54],
          [0.5, 0.77],
          [0.33, 0.98],
          [0.18, 1.12],
          [0, 1.19],
        ],
        steel,
        [pi / 2, 0, 0],
      );
      ring(0, 0, 0.34, 0.65, 0.021, brass);
      repeat(18, (_, t) =>
        disk(0.593 * cos(t), 0.593 * sin(t), 0.5, 0.025, 0.08, dark),
      );
      rotor.add(...g.children.slice(base));
      g.add(rotor);
      g.userData.rotor = rotor;
    } else if (level === 1) {
      disk(0, 0, 0, 1.32, 0.45, M);
      ring(0, 0, 0.23, 1.29, 0.025, brass);
      repeat(36, (i) => ring(0, 0, 0.226, 0.12 + i * 0.031, 0.003, M));
    } else if (level === 2) {
      if (m === 3) {
        repeat(12, (i, t) =>
          rod(
            [-1.55, 0.84 * cos(t), 0.84 * sin(t)],
            [1.55, 0.84 * cos(t), 0.84 * sin(t)],
            0.18,
            carbon,
          ),
        );
        rod([-1.4, 0, 0], [1.4, 0, 0], 1.1, mist);
      } else if (m === 4) {
        repeat(64, (i) =>
          box(
            (i % 4) - 0.0 - 1.5,
            (Math.floor(i / 4) % 4) - 1.5,
            Math.floor(i / 16) - 1.5,
            0.79,
            0.79,
            0.79,
            brass,
            0.1,
          ),
        );
        box(0, 0, 0, 4, 4, 4, mist);
      } else {
        let seeds = Array.from({ length: 26 }, (_, i) => [
          sin(i * 32.39) * 1.6,
          cos(i * 12.89) * 1.6,
        ]);
        let tex = texture(512, 512, (ctx, w) => {
          for (let i = 0; i < w; i += 2)
            for (let j = 0; j < w; j += 2) {
              let d = 99,
                e = 99,
                n = 0;
              seeds.forEach(([x, y], l) => {
                let r = (x - i / 160 + 1.6) ** 2 + (y - j / 160 + 1.6) ** 2;
                if (r < d) {
                  e = d;
                  d = r;
                  n = l;
                } else e = Math.min(e, r);
              });
              ctx.fillStyle =
                e - d < 0.017
                  ? "#151b25"
                  : m === 7 && n % 3 === 0
                    ? "#374052"
                    : "hsl(" +
                      (m === 1 ? 32 : 207) +
                      " 22% " +
                      (36 + ((n * 13) % 52)) +
                      "%)";
              ctx.fillRect(i, j, 2, 2);
            }
        });
        box(0, 0, 0, 3, 3, 0.55, paint(0xffffff, 0.38, 0.45, tex), 0.05);
      }
    } else if (level === 3) {
      if (m === 3) {
        repeat(5, (j) =>
          repeat(10, (i) => {
            let x = (i - 4.5) * 0.36,
              y = j * 0.5 - 1 + 0.11 * (-1) ** i;
            ball(x, y, 0, 0.14, 0.14, 0.14, M);
            if (i)
              rod([x - 0.36, y - 0.22 * (-1) ** i, 0], [x, y, 0], 0.04, steel);
          }),
        );
      } else {
        const bcc = [7, 16, 19, 29, 32].includes(m),
          hcp = [1, 5, 17, 33].includes(m),
          fcc = [0, 2, 4, 11, 12, 14, 15, 18, 23, 24, 25, 26, 31, 34].includes(
            m,
          );
        for (let i = 0; i < 3; i++)
          for (let j = 0; j < 3; j++)
            for (let l = 0; l < 3; l++) {
              if (
                (fcc && (i + j + l) % 2) ||
                (bcc && !(i % 2 === j % 2 && j % 2 === l % 2))
              )
                continue;
              ball(
                i - 1 + (hcp ? (j % 2) * 0.5 : 0),
                j - 1,
                l - 1,
                0.24,
                0.24,
                0.24,
                i + j + l === 3 ? brass : M,
              );
            }
        for (let i of [-1, 1])
          for (let j of [-1, 1]) {
            rod([i, j, -1], [i, j, 1], 0.012, aqua);
            rod([i, -1, j], [i, 1, j], 0.012, aqua);
            rod([-1, i, j], [1, i, j], 0.012, aqua);
          }
      }
    } else if (k === 0) {
      let foil = (x, s) => {
        let pts = [];
        repeat(48, (_, t) =>
          pts.push(
            V(
              x,
              0.16 * s * sin(t) * (1 + 0.55 * cos(t)),
              s * cos(t) - 0.32 * x,
            ),
          ),
        );
        return pts;
      };
      let pts = [],
        faces = [],
        uv = [];
      for (let i = 0; i <= 37; i++) {
        let r = i > 10 ? i - 1 : i,
          x = r / 9 - 2;
        let arr = foil(x, 1.36 - r * 0.022);
        arr.forEach((pt, j) => {
          if (r === 10) pt.x += 0.027 * sin(j * 17) + 0.018 * sin(j * 4.4);
          pts.push(pt);
          uv.push(r / 36, j / 48);
        });
        if (i && i !== 11)
          repeat(48, (j) => {
            let n = i * 48 + j,
              l = i * 48 + ((j + 1) % 48);
            faces.push(n - 48, n, l, l, l - 48, n - 48);
          });
      }
      for (let start of [0, 480, 528, 1776])
        for (let j = 1; j < 47; j++)
          faces.push(start, start + j, start + j + 1);

      let geo = new T.BufferGeometry().setFromPoints(pts);
      geo.setIndex(faces);
      geo.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
      geo.computeVertexNormals();
      let skin = mesh(geo, M);
      let pos = geo.attributes.position;
      anim.push((p, d) => {
        let f =
          step >= 3 && m !== 1
            ? clamp((experiment(m).risk - 1) * 3) * clamp((p - 0.63) * 3)
            : 0;
        pts.forEach((q, i) => {
          let h = i >= 528 ? f : 0;
          pos.setXYZ(
            i,
            q.x + h * 0.135,
            q.y + 0.46 * p * d * ((q.x + 2) / 4) ** 2 + h * (q.x + 0.89) * 0.21,
            q.z,
          );
        });
        pos.needsUpdate = true;
        geo.computeVertexNormals();
        skin.material.transparent = step === 1;
        skin.material.opacity = step === 1 ? 0.38 : 1;
      });
      repeat(10, (i) => {
        let x = i * 0.4 - 1.95;
        let rib = pipe(foil(x, 1.3 - i * 0.085), 0.017, brass);
        anim.push((p, d) => {
          let h =
            step >= 3 && m !== 1 && x > -0.89
              ? clamp((experiment(m).risk - 1) * 3) * clamp((p - 0.63) * 3)
              : 0;
          rib.position.set(
            h * 0.135,
            0.46 * p * d * ((x + 2) / 4) ** 2 + h * (x + 0.89) * 0.21,
            0,
          );
        });
      });
      for (let t of [-0.32, 0.32]) {
        let beam = rod([-2, 0, 0.64 + t], [2, 0, -0.64 + t], 0.045, steel);
        anim.push((p, d) => (beam.visible = p < 0.025));
      }
    } else if (k === 1) {
      let body = box(0, 0, 0, 1.86, 3.72, 0.26, M, 0.126);
      let screen = box(0, 0, 0.132, 1.71, 3.55, 0.03, black, 0.015);
      let basePositions = body.geometry.attributes.position,
        baseline = basePositions.array.slice();
      anim.push((p, d) => {
        let dent = clamp((p - 0.69) * 6) * Math.max(0, d - 0.84);
        for (let i = 0; i < basePositions.count; i++) {
          let x = baseline[3 * i],
            y = baseline[3 * i + 1],
            z = baseline[3 * i + 2],
            impact = dent * Math.exp(-6 * ((x + 0.88) ** 2 + (y - 1.82) ** 2));
          basePositions.setXYZ(
            i,
            x + 0.18 * impact,
            y - 0.14 * impact,
            z + 0.056 * impact,
          );
        }
        basePositions.needsUpdate = true;
        body.geometry.computeVertexNormals();
      });
      box(0, 1.58, 0.16, 0.51, 0.12, 0.028, dark, 0.014);
      disk(0.16, 1.58, 0.18, 0.043, 0.01, blue);
      for (let x of [-0.48, 0.15])
        for (let y of [0.7, 1.32]) {
          disk(x, y, -0.2, 0.29, 0.16, M);
          disk(x, y, -0.29, 0.24, 0.04, black);
          disk(x, y, -0.32, 0.145, 0.02, blue);
        }
      box(0.94, 0.46, 0, 0.04, 0.57, 0.11, M, 0.02);
      crack(-0.69, 1.7, 0.158);
      anim.push((p, d) => {
        body.parent.position.y = p
          ? 0.83 -
            1.25 * Math.min(1, p * p * 2) +
            0.18 * Math.max(0, sin((p - 0.71) * 18)) * (p > 0.71)
          : 0;
        body.parent.rotation.z = v * p * 1.57;
        body.scale.x = 1 - 0.02 * d * Math.max(0, p - 0.7);
      });
    } else if (k === 2) {
      for (let x of [-1.65, 1.65]) {
        ring(x, -0.4, 0, 1, 0.09, black);
        ring(x, -0.4, 0, 0.91, 0.038, steel);
        repeat(20, (_, t) =>
          rod(
            [x, -0.4, 0],
            [x + 0.91 * cos(t), -0.4 + 0.91 * sin(t), 0],
            0.009,
            steel,
          ),
        );
      }
      let P = [
        [-1.65, -0.4, 0],
        [-0.44, 0.99, 0],
        [0, -0.57, 0],
        [1.2, 1.17, 0],
        [1.65, -0.4, 0],
      ];
      for (let [i, j] of [
        [0, 1],
        [0, 2],
        [1, 2],
        [1, 3],
        [2, 3],
        [3, 4],
      ]) {
        let tube = rod(P[i], P[j], i ? 0.091 : 0.048, M);
        if (i === 1 && j === 3) {
          let vec = tube.geometry.attributes.position,
            original = vec.array.slice();
          anim.push((p, d) => {
            let strain = clamp((p - 0.48) * 2) * Math.max(0, d - 0.86);
            for (let q = 0; q < vec.count; q++) {
              let f = original[q * 3 + 1];
              vec.setX(q, original[q * 3] + (f < 0 ? 0.18 * strain : 0));
            }
            vec.needsUpdate = true;
            tube.geometry.computeVertexNormals();
          });
        }
      }

      rod(P[1], [-0.58, 1.47, 0], 0.064, steel);
      ball(-0.58, 1.47, 0, 0.39, 0.09, 0.17, black);
      ring(0, -0.57, 0.12, 0.27, 0.04, steel);
      pipe(
        [
          [1.2, 1.17, 0],
          [1.16, 1.48, 0],
          [1.53, 1.5, 0],
          [1.52, 1.21, 0],
        ],
        0.06,
        black,
      );
      anim.push(
        (p, d) => (g.scale.y = 1 - 0.09 * d * Math.abs(sin(p * 23)) * p),
      );
      crack(-0.4, 1, 0.1);
    } else if (k === 3) {
      lathe(
        -0.65,
        0,
        0,
        [
          [0, -0.34],
          [1.39, -0.34],
          [1.56, -0.26],
          [1.75, 0.33],
          [1.76, 0.39],
          [1.66, 0.39],
          [1.46, -0.17],
          [0, -0.17],
        ],
        M,
      );
      box(1.96, 0.25, 0, 2.2, 0.17, 0.37, black, 0.08);
      box(1.28, 0.23, 0, 0.84, 0.19, 0.39, M, 0.08);
      repeat(22, (i) => {
        let o = ring(
          -0.65,
          -0.15,
          0,
          0.04 + i * 0.063,
          0.034,
          paint(colors[m], 0.7),
          [pi / 2, 0, 0],
        );
        anim.push((p) => {
          let s = u * p * Math.exp(-i / (1 + experiment(m).z * p * 0.25));
          o.material.emissive.setRGB(s * 2, s * 0.3, 0);
        });
      });
    } else if (k === 4) {
      box(0, -0.34, 0, 4, 0.22, 2.5, M, 0.08);
      for (let z of [-1.16, 1.16])
        stretch(box(0, 0, z, 4, 0.69, 0.18, M, 0.04), "y", -0.34);
      for (let x of [-1.91, 1.91]) box(x, 0, 0, 0.18, 0.69, 2.3, M, 0.04);
      repeat(40, (i) => {
        let x = (i % 8) * 0.44 - 1.55,
          z = Math.floor(i / 8) * 0.39 - 0.78;
        glow(rod([x, -0.23, z], [x, 0.19, z], 0.18, blue));
        rod([x, 0.19, z], [x, 0.23, z], 0.1, steel);
      });
      let lid = box(0, 0.41, 0, 4, 0.1, 2.5, M, 0.04),
        plate = lid.geometry.attributes.position,
        before = plate.array.slice();
      anim.push((p, d) => {
        lid.position.y = 0.41 + 1.18 * (1 - p) - 0.15 * p * d;
        for (let i = 0; i < plate.count; i++) {
          let x = before[3 * i],
            z = before[3 * i + 2];
          plate.setY(
            i,
            before[3 * i + 1] -
              0.39 *
                clamp((p - 0.6) * 2.5) *
                Math.max(0, d - 0.81) *
                Math.exp(-0.71 * x * x - 0.51 * z * z),
          );
        }
        plate.needsUpdate = true;
        lid.geometry.computeVertexNormals();
      });
    } else if (k === 5) {
      rod([-0.5, -2, 0], [-0.45, 0.38, 0], 0.14, steel, 0.42);
      rod([-0.45, 0.34, 0], [0.47, 1, 0], 0.31, steel, 0.16);
      let head = ball(0.5, 1, 0, 0.61, 0.61, 0.61, M);
      let surf = head.geometry.attributes.position,
        xyz = surf.array.slice();
      anim.push((p, d) => {
        for (let i = 0; i < surf.count; i++) {
          let x = xyz[3 * i],
            y = xyz[3 * i + 1],
            z = xyz[3 * i + 2],
            wear = Math.max(0, x * 0.6 + y * 0.8 - 0.72) * d * p;
          surf.setXYZ(i, x - 0.23 * wear, y - 0.32 * wear, z);
        }
        surf.needsUpdate = true;
        head.geometry.computeVertexNormals();
      });
      repeat(15, (i) => {
        let particle = mesh(
          new T.IcosahedronGeometry(0.018, 0),
          grayWear(),
          0.6,
          0.8,
          0.4,
        );
        anim.push((p, d) => {
          particle.visible = p * d > 0.73 + i * 0.045;
          particle.position.set(
            1 + 0.26 * sin(i),
            0.99 - 0.62 * p + 0.24 * cos(i),
            0.4 + 0.33 * sin(i * 3),
          );
        });
      });
      function grayWear() {
        return paint(0x9b8771, 0.36, 0.54);
      }

      let cup = mesh(
        new T.SphereGeometry(0.76, 48, 24, 0, TAU, 0, pi / 2),
        white,
        0.5,
        1,
        0,
      );
      anim.push((p) => (cup.rotation.z = -0.63 + 0.45 * sin(p * 20)));
    } else if (k === 6) {
      for (let x of [-1, 1])
        for (let z of [-0.62, 0.62]) {
          rod([x, -1.6, z], [x, 1.25, z], 0.2, M);
          rod([x, 1, z], [x, 1.23, z], 0.28, brass);
          repeat(16, (i) => {
            let o = mesh(
              new T.IcosahedronGeometry(1, 1),
              paint(m === 7 ? 0x9b4220 : 0x524942, 0.32, 0.81),
              x + 0.194 * cos(i),
              sin(i * 17) * 0.85,
              z + 0.194 * sin(i),
            );
            anim.push((p, d) => {
              let r = (0.042 + 0.024 * sin(i * 5)) * p * d;
              o.scale.set(r, r * 1.5, r * 0.58);
            });
          });
        }
      for (let i of [-1, 1]) rod([i, -1.32, 0.62], [-i, 1, 0.62], 0.093, M);
      box(0, 1.38, 0, 2.92, 0.3, 2, steel, 0.06);
      box(0, -0.54, 0, 3.45, 1.75, 2.6, mist);
    } else if (k === 7) {
      rod([-1.65, 0, 0], [1.65, 0, 0], 1, mist);
      for (let s of [-1, 1]) {
        rod([s * 1.6, 0, 0], [s * 1.85, 0, 0], 1.08, steel);
        rod([s * 1.85, 0, 0], [s * 2.32, 0, 0], 0.33, M);
        repeat(12, (_, t) =>
          rod(
            [s * 1.85, 0.9 * cos(t), 0.9 * sin(t)],
            [s * 1.94, 0.9 * cos(t), 0.9 * sin(t)],
            0.07,
            brass,
            0.07,
            6,
          ),
        );
      }
      repeat(9, (_, t) => {
        let y = 0.63 * cos(t),
          z = 0.63 * sin(t);
        rod([-1.6, y, z], [1.6, y, z], 0.112, M);
        flow(
          [
            [-1.6, y, z + 0.14],
            [0, y, z + 0.14],
            [1.6, y, z + 0.14],
          ],
          y > 0 ? hot : aqua,
          4,
        );
      });
    } else if (k === 8) {
      let geo = bladeShape();
      let blade = mesh(geo, M);
      glow(blade);
      let attr = geo.attributes.position,
        orig = attr.array.slice();
      anim.push((p, d) => {
        let creep = p ** 2 * (0.018 * d + 0.26 * Math.max(0, d - 0.95));
        for (let j = 0; j < attr.count; j++) {
          let h = (orig[3 * j + 1] + 1.02) / 2.95;
          attr.setY(j, orig[3 * j + 1] + h * creep);
          attr.setX(j, orig[3 * j] + h * h * creep);
        }
        attr.needsUpdate = true;
        geo.computeVertexNormals();
      });
      box(0, -1.08, 0, 1.94, 0.21, 1.08, M, 0.055);
      repeat(4, (i) =>
        box(
          0,
          -1.3 - i * 0.19,
          0,
          1.5 - i * 0.15,
          0.21,
          0.93,
          M,
          0.06,
          [0, 0, 0],
        ),
      );

      for (let i of [-1, 1])
        flow(
          [
            [i * 1.3, -0.8, -1],
            [i * 1.1, 0.25, 0.1],
            [i * 1.17, 1.4, 1],
          ],
          hot,
        );
    } else if (k === 9) {
      let shaft = rod([-2, 0.4, 0], [1.22, 0.4, 0], 0.86, steel);
      repeat(18, (i) =>
        ring(-1.9 + i * 0.144, 0.4, 0, 0.861, 0.009, dark, [0, pi / 2, 0]),
      );
      box(0.64, -0.78, 0.83, 2.18, 0.57, 0.68, dark, 0.07);
      let insert = box(
        0.02,
        -0.32,
        0.78,
        0.88,
        0.21,
        0.89,
        M,
        0.05,
        [0, 0.72, 0],
      );
      stretch(insert, "x", -0.16);
      repeat(18, (i) => {
        let o = mesh(new T.IcosahedronGeometry(0.028 + 0.012 * cos(i), 0), M);
        anim.push((p, d) => {
          let t = clamp((p - 0.53 - i * 0.016) * 4);
          o.visible = d > 1 && t > 0;
          o.position.set(
            -0.36 - t * 0.41,
            0.01 + t * 0.18 * sin(i) - t * t * 0.5,
            0.85 + t * 0.67 * cos(i),
          );
          o.rotation.z = i * t;
        });
      });
      let chip = pipe(
        [
          [0, -0.24, 0.89],
          [-0.21, 0.13, 1.24],
          [-0.66, 0.4, 1.24],
          [-0.85, 0.1, 1.24],
          [-0.62, -0.02, 1.24],
        ],
        0.057,
        brass,
      );
      anim.push((p) => {
        chip.scale.setScalar(p);
        shaft.rotation.x = p * u * 45;
      });
    } else if (k === 10) {
      // Split the cylindrical shell along a ragged axial seam and expose the wall thickness.
      let vertices = [],
        indices = [],
        curves = [];
      for (let i = 0; i <= 72; i++) {
        let x = ((i - 36) * 1.38) / 36,
          offset = 0.022 * sin(12 * i) + 0.019 * sin(3 * i);
        for (let j = 0; j <= 64; j++) {
          let t =
            (TAU * j) / 64 + offset * Math.max(0, 1 - Math.min(j, 64 - j) / 2);
          for (let r of [0.91, 0.845]) {
            vertices.push(x, r * sin(t), r * cos(t));
            curves.push([x, t, r, j]);
          }
          let n = vertices.length / 3 - 2;
          if (i && j)
            for (let l of [n, n + 1])
              indices.push(l - 132, l - 130, l, l - 132, l, l - 2);
          if (i && (j === 0 || j === 64))
            indices.push(n - 130, n - 129, n, n, n - 129, n + 1);
        }
      }
      let shell = new T.BufferGeometry();
      shell.setAttribute("position", new T.Float32BufferAttribute(vertices, 3));
      shell.setIndex(indices);
      shell.computeVertexNormals();
      mesh(shell, M);
      anim.push((p, d) => {
        let growth =
          step >= 3 ? Math.max(0, d - 1) * clamp((p - 0.43) * 1.9) : 0;
        let width = 0.014 * v + growth * 0.28,
          length = 0.12 + v * 0.39 + growth * 0.88;
        curves.forEach(([x, t, r, j], i) => {
          let slit =
            width *
            Math.sqrt(Math.max(0, 1 - (x / length) ** 2)) *
            Math.max(0, 1 - Math.min(j, 64 - j) / 5) *
            (j < 32 ? 1 : -1);
          shell.attributes.position.setXYZ(
            i,
            x,
            r * sin(t + slit),
            r * cos(t + slit),
          );
        });
        shell.attributes.position.needsUpdate = true;
        shell.computeVertexNormals();
      });
      for (let s of [-1, 1]) {
        ball(s * 1.38, 0, 0, 0.54, 0.91, 0.91, M);
        ring(s * 1.38, 0, 0, 0.91, 0.045, steel, [0, pi / 2, 0]);
        box(s * 1.11, -0.94, 0, 0.28, 0.47, 1, steel, 0.04);
      }
      rod([0, 0.8, 0], [0, 1.3, 0], 0.19, steel);
      ring(0, 1.36, 0, 0.35, 0.042, ruby, [pi / 2, 0, 0]);
      anim.push((p, d) => (g.scale.y = 1 + 0.05 * p * d));
    } else if (k === 11) {
      box(0, 0, 0, 4, 2.65, 0.17, steel, 0.07);
      repeat(24, (i) => {
        let x = ((i % 6) - 2.5) * 0.648,
          y = (Math.floor(i / 6) - 1.5) * 0.64;
        box(x, y, 0.1, 0.625, 0.62, 0.07, M, 0.033);
        for (let s of [-1, 1])
          box(x + s * 0.15, y, 0.14, 0.009, 0.61, 0.01, white);
        if (i % 2)
          flow(
            [
              [x, y, 1.4],
              [x, y, 0.18],
              [x + 0.3, y, 0.17],
            ],
            brass,
            3,
          );
      });
    } else {
      box(0, 0, 0, 2, 1.2, 1.3, M, 0.12);
      repeat(6, (i) =>
        box(0, -0.47 + i * 0.19, 0.653, 1.73, 0.008, 0.008, steel),
      );
    }
    g.traverse((o) => {
      if (
        o.material?.color.getHex() === colors[m] &&
        o.material !== undefined
      ) {
        o.material.userData.hero = true;
        o.material.userData.base = o.material.color.clone();
      }
    });
    if (m !== 3) carbon.map.dispose();
    return { g, anim, maps };
  }
  function bladeShape() {
    let pts = [],
      uv = [],
      ix = [];
    for (let j = 0; j <= 32; j++)
      for (let i = 0; i <= 64; i++) {
        let t = j / 32,
          f = i / 64,
          q = f * TAU,
          x = cos(q),
          z = 0.142 * sin(q) * (1 - 0.52 * x) + 0.18 * (1 - x * x);
        pts.push(
          x * (0.85 - 0.18 * t) + t * t * 0.16,
          -1.02 + 2.95 * t,
          z + x * (0.51 * t - 0.19),
        );
        uv.push(f, t);
        if (i * j) {
          let n = j * 65 + i;
          ix.push(n - 66, n - 1, n, n - 66, n, n - 65);
        }
      }
    let geo = new T.BufferGeometry();
    geo.setAttribute("position", new T.Float32BufferAttribute(pts, 3));
    geo.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
    geo.setIndex(ix);
    geo.computeVertexNormals();
    return geo;
  }
  let runStart = 0,
    previousMaterial = null;
  let T,
    pi = Math.PI,
    TAU = 2 * pi,
    { sin, cos } = Math,
    V = (...q) => new T.Vector3(...q),
    repeat = (n, f) => {
      for (let i = 0; i < n; i++) f(i, (i * TAU) / n);
    };
  function clear() {
    cancelAnimationFrame(frame);
    views.forEach(({ scene, maps }) => {
      scene.traverse((o) => {
        o.geometry?.dispose();
        o.material?.dispose();
      });
      maps.forEach((t) => t.dispose());
    });
    views = [];
  }
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  function mount(c) {
    let [k, m, level] = c.dataset.obj.split(",").map(Number),
      hero = c.classList.contains("hero"),
      thumb = c.classList.contains("thumb"),
      small = c.classList.contains("sample");
    if (!renderer) {
      try {
        renderer = new T.WebGLRenderer({ alpha: true, antialias: true });
        renderer.toneMapping = T.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.22;
        renderer.shadowMap.enabled = true;
        env = studio();
      } catch {
        c.replaceWith(
          L(
            "3D requires WebGL. You can still run the calculations.|থ্রিডির জন্য WebGL লাগবে। হিসাব চালু আছে।",
          ),
        );
        return;
      }
    }
    let { g, anim, maps } = model(k, m, level),
      scene = new T.Scene(),
      cam = new T.PerspectiveCamera(32, 1, 0.01, 120),
      lamp = new T.DirectionalLight(0xfff2dc, 3),
      pivot = new T.Group();
    scene.environment = env;
    lamp.position.set(3, 5, 4);
    lamp.castShadow = !thumb && !small;
    lamp.shadow.mapSize.set(512, 512);
    scene.add(lamp, new T.HemisphereLight(0xe5efff, 0x685249, 1.05), pivot);
    let bounds = new T.Box3().setFromObject(g),
      radius = bounds.getBoundingSphere(new T.Sphere()).radius,
      center = bounds.getCenter(V());
    let inner = new T.Group();
    inner.add(g);
    inner.position.copy(center).negate();
    pivot.add(inner);
    let camera = {
      x: [0, 1, 2, 5, 6, 9, 10, 11].includes(k) ? 0.29 : 0.56,
      y: -0.48,
      zoom: 1,
    };
    let view = {
      scene,
      maps,
      c,
      cam,
      pivot,
      anim,
      camera,
      k,
      m,
      hero,
      thumb,
      small,
      radius,
      dirty: true,
      hover: false,
      age: 0,
      context: c.getContext("2d"),
      born: performance.now(),
    };
    views.push(view);
    let points = new Map(),
      dist = () => {
        let [i, j] = [...points.values()];
        return Math.hypot(i.clientX - j.clientX, i.clientY - j.clientY);
      };
    const move = (dx, dy, s) => {
      for (let o of sync && !thumb && !small
        ? views.filter((t) => !t.thumb && !t.small)
        : [view]) {
        o.camera.y += dx;
        o.camera.x += dy;
        o.camera.zoom = Math.max(0.52, Math.min(3.8, o.camera.zoom * s));
        o.dirty = true;
      }
    };
    view.move = move;
    c.onpointerenter = () => (view.hover = true);
    c.onpointerleave = () => (view.hover = false);
    if (thumb || small) return;
    c.onpointerdown = (e) => {
      points.set(e.pointerId, e);
      c.setPointerCapture(e.pointerId);
    };
    c.onpointermove = (e) => {
      let prev = points.get(e.pointerId);
      if (!prev) return;
      let d = points.size === 2 ? dist() : 0;
      points.set(e.pointerId, e);
      if (d) move(0, 0, dist() / d);
      else
        move(
          (e.clientX - prev.clientX) * 0.012,
          (e.clientY - prev.clientY) * 0.012,
          1,
        );
    };
    c.onlostpointercapture = (e) => points.delete(e.pointerId);
    c.onwheel = (e) => {
      e.preventDefault();
      move(0, 0, Math.exp(-e.deltaY * 0.0015));
    };
    c.onkeydown = (e) => {
      if (
        ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "+", "-"].includes(
          e.key,
        )
      ) {
        e.preventDefault();
        move(
          e.key === "ArrowLeft" ? -0.15 : e.key === "ArrowRight" ? 0.15 : 0,
          e.key === "ArrowUp" ? -0.15 : e.key === "ArrowDown" ? 0.15 : 0,
          e.key === "+" ? 1.2 : e.key === "-" ? 0.83 : 1,
        );
      }
    };
  }
  function tick(now) {
    frame = requestAnimationFrame(tick);
    let dt = Math.min(0.08, (now - last) / 1000);
    last = now;
    if (running) {
      progress = clamp((now - runStart) / 3000);
      host.querySelector("progress").value = progress;
      if (progress === 1) {
        running = false;
        if (step === 3) {
          step = 4;
          save(true);
        } else save(false);
        draw();
        host.scrollIntoView({ block: "start" });
        return;
      }
    }
    for (let o of views) {
      let {
          c,
          hero,
          thumb,
          small,
          cam,
          camera,
          scene,
          pivot,
          radius,
          anim,
          m,
          k,
        } = o,
        rect = c.getBoundingClientRect();
      if (!rect.width || rect.bottom < 0 || rect.top > innerHeight) continue;
      let spin = !reduced && (hero ? true : thumb && o.hover);
      let ratio = Math.min(devicePixelRatio, thumb || small ? 1.25 : 1.75),
        w = Math.round(rect.width * ratio),
        h = Math.round(rect.height * ratio);
      let intro = reduced ? 1 : clamp((now - o.born) / 640);
      if (
        !o.dirty &&
        !spin &&
        !running &&
        intro === 1 &&
        o.done &&
        w === c.width &&
        h === c.height
      )
        continue;
      o.dirty = false;
      o.done = intro === 1;
      if (spin) {
        camera.y += dt * (hero ? 0.19 : 0.78);
        o.age += dt;
      }
      if (previousMaterial != null && !thumb && !hero && !small && !micro) {
        pivot.traverse((obj) => {
          let mat = obj.material;
          if (mat?.userData.hero)
            mat.color
              .set(colors[previousMaterial])
              .lerp(mat.userData.base, intro);
        });
      }
      if (hero) {
        pivot.children[0].children[0].userData.rotor.rotation.z = -o.age * 1.1;
        c.nextElementSibling.hidden = true;
      }
      let p =
        thumb || hero || small || free || micro
          ? 0
          : step === 1
            ? (0.33 + 0.24 * focus) * intro
            : progress;
      if (!hero && !thumb && !small && !free && !micro) {
        let d =
          step === 1
            ? 0.82
            : idx === 0
              ? Math.max(experiment(m).z / 85, u * Math.sqrt(v))
              : idx === 11
                ? experiment(m).z / 135
                : experiment(m).risk;
        anim.forEach((fn) => fn(p, Math.min(1.75, d)));
      }
      pivot.rotation.set(camera.x, camera.y - 0.43 * (1 - intro) ** 2, 0);
      pivot.scale.setScalar(1 - 0.22 * (1 - intro) ** 2);
      cam.aspect = w / h;
      cam.position.z =
        (radius * (hero ? 3.36 : 3.89)) / Math.min(1, cam.aspect) / camera.zoom;
      cam.updateProjectionMatrix();
      if (renderer.domElement.width !== w || renderer.domElement.height !== h)
        renderer.setSize(w, h, false);
      renderer.render(scene, cam);
      if (c.width !== w || c.height !== h) {
        c.width = w;
        c.height = h;
      }
      o.context.clearRect(0, 0, w, h);
      o.context.drawImage(renderer.domElement, 0, 0);
    }
  }

  const style = `#ihTop{display:none}#ihNav .exitMM{border:1px solid #edbc8357;padding:8px 14px;border-radius:10px;background:#351321}
#mm .names{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:15px}
#ih #mm .names button{font-size:13px;padding:6px;line-height:1.3;overflow-wrap:anywhere}
#mm details{margin-block:8px}#mm .panelM{overflow-wrap:anywhere}

#ih #mm{--ink:#f7efdf;--edge:#f5cb9e30;--sea:#86e4d2;color:var(--ink);background:#220c17;border-radius:22px;overflow:hidden;line-height:1.5;padding:clamp(14px,3vw,40px);border:1px solid var(--edge)}
#mm *{box-sizing:border-box;min-width:0}
#ih #mm p{color:#d9c2bd;margin:10px 0 18px}
#ih #mm h1{font-size:clamp(39px,5.2vw,76px)}
#mm em,#mm strong{color:var(--sea)}
#ih #mm button,#ih #mm select{border:1px solid var(--edge);background:#351321;color:var(--ink);padding:9px 14px;border-radius:11px;transition:.25s;font-size:15px}
#ih #mm button:is(:hover,[aria-pressed=true]){background:#542334;border-color:var(--sea);color:var(--sea);transform:translateY(-2px)}
#ih #mm button.cta{background:#efc78f;color:#131720;font-weight:700}
#mm .row,#mm .bar{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:12px 0}
#mm .bar{justify-content:space-between}
#mm .grid,#mm .duo,#mm .split{display:grid;gap:16px;grid-template-columns:repeat(3,1fr)}
#mm .duo{grid-template-columns:1fr 1fr}
#mm .split{grid-template-columns:1.45fr 1fr;align-items:center}
#mm .panelM,#ih #mm .tileM{padding:18px;background:linear-gradient(135deg,#411b29,#2a0e1c);border:1px solid var(--edge);border-radius:16px;text-align:left;overflow:hidden}
#mm .tileM b{font:normal 23px Georgia,serif;display:block;margin:10px 0}
#mm .tileM span{color:#e4c7bd;font-size:14px}
#mm canvas{display:block;width:100%;height:clamp(265px,33vw,430px);touch-action:none;cursor:grab;background:radial-gradient(ellipse at 50% 87%,#13030bab,transparent 32%),radial-gradient(ellipse,#75374870,transparent 72%)}
#mm canvas.thumb,#mm canvas.sample{height:185px;touch-action:pan-y;cursor:pointer}
#mm canvas.sample{height:85px}
#mm .stage{text-align:center;background:radial-gradient(ellipse at 50% 45%,#512333,#220c17 77%);border-radius:16px;position:relative;overflow:hidden}
#mm .stage:fullscreen canvas{height:85vh}#mm .stage small{display:block;padding:10px}
#mm .pick{display:grid;grid-template-columns:repeat(auto-fit,minmax(137px,1fr));gap:8px;margin-block:14px}
#mm hr{border:none;border-top:1px solid var(--edge);margin:27px 0}
#mm label{display:block;margin:15px 0;color:#f2dfd1}
#mm input,#mm progress{width:100%;accent-color:var(--sea);display:block;margin-top:9px}
#mm output{float:right;color:var(--sea)}
#mm .meter{background:#582736;height:6px;border-radius:6px;overflow:hidden;margin-bottom:10px}
#mm .meter i{background:linear-gradient(90deg,#438e93,#a0eed2);display:block;height:100%}
#mm .note{font-size:14px;color:#d9c2bd;margin:14px 0}
#mm .chart{width:100%;max-width:620px;display:block}
#mm summary{cursor:pointer}
#mm .flag{color:#ffc18d}
#mm .row small{letter-spacing:.09em}
@media(max-width:950px){#mm .grid{grid-template-columns:1fr 1fr}#mm .split{grid-template-columns:1fr}}
@media(max-width:620px){#mm .grid,#mm .duo{grid-template-columns:1fr}#mm canvas.hero{height:230px}#mm .pick{grid-template-columns:1fr 1fr}#ih #mm button{font-size:14px;padding:8px}#mm .panelM{padding:12px}}`;
  const btn = (txt, key, on = false, cls = "") =>
      `<button type="button" class="${cls}" data-do="${key}" aria-pressed="${on}">${L(txt)}</button>`,
    go = (txt, key) => btn(txt, key, false, "cta"),
    row = (s) => '<div class="row">' + s + "</div>",
    panel = (s) => '<div class="panelM">' + s + "</div>",
    cv = (k, m, cls = "", level = 0) =>
      `<canvas class="${cls}" data-obj="${k},${m},${level}" tabindex="${["sample", "thumb"].includes(cls) ? -1 : 0}" aria-label="${L(tasks[k]?.[0] || "Material")} · ${name(m)}"></canvas>`;
  const diff = [
      "All|সব",
      "Beginner|প্রাথমিক",
      "Intermediate|মধ্যবর্তী",
      "Advanced|উচ্চতর",
    ],
    choices = () => (free ? data.map((_, i) => i) : task()[2]);
  function home() {
    return `<div class="duo" style="align-items:center"><div><h1>${L("Materials|উপাদান")} <em>${L("Matchmaker|বাছাই")}</em></h1><p>${L("Every material has a strength. Every application has a demand. Can you find the right match?|একেক উপাদানের একেক গুণ। কাজের চাহিদা মিলিয়ে সঠিকটি খুঁজে বের করো।")}</p>${go("Start exploring ↓|শুরু করো ↓", "start")}</div><div class="stage">${cv(13, 0, "hero")}<small></small></div></div>
<hr><div id="missions"><small>01 / 05</small><h2>${L("What would you like to build?|কী তৈরি করতে চাও?")}</h2>
<div class="grid">${tasks
      .map((q, i) => {
        let d = 1 + Math.floor(i / 4);
        return filter && d !== filter
          ? ""
          : `<button class="tileM" data-do="open:${i}"><div class="bar"><small>${String(i + 1).padStart(2, "0")} · ${L(diff[d])}</small><strong>↗</strong></div>${cv(i, [14, 1, 3, 11, 0, 6, 22, 11, 24, 10, 29, 8][i], "thumb")}<b>${L(q[0])}</b><span>${L(q[1])}</span></button>`;
      })
      .join(
        "",
      )}</div></div><hr><h2>${L("Explore freely|নিজে ঘুরে দেখো")}</h2>${row(btn("Material library|উপাদান সংগ্রহ", "library") + btn("Compare materials|তুলনা করো", "free"))}`;
  }
  const notes = [
    "Equal volumes weigh less at lower density.|সমান আয়তনে ঘনত্ব কম হলে ওজন কম।",
    "Strength limits the stress before damage.|ক্ষতির আগে কত পীড়ন নেওয়া যায়।",
    "Stiffness limits elastic bending.|স্থিতিস্থাপক বাঁক কমায়।",
    "Hard surfaces resist indentation.|চাপের দাগ প্রতিরোধ করে।",
    "Tough materials absorb energy before breaking.|ভাঙার আগে শক্তি শোষণ করে।",
    "Properties persist when hot.|তাপেও গুণ বজায় থাকে।",
    "Slows damage from the environment.|পরিবেশের ক্ষতি কমায়।",
    "Ease of shaping and joining.|আকার দেওয়া ও জোড়া লাগানোর সুবিধা।",
    "Resists damage over repeated loads.|বারবার ভারে ক্ষতি ঠেকায়।",
    "Higher means more affordable.|বেশি মান মানে কম দাম।",
    "Heat crosses the material more readily.|তাপ সহজে চলে।",
    "A larger fraction of sunlight becomes electricity.|বেশি আলো বিদ্যুতে রূপান্তরিত হয়।",
  ];
  function meters(m) {
    return (
      (free ? props.map((_, i) => i) : task()[3])
        .map(
          (p) =>
            `<details><summary>${L(props[p])} · ${rate(m, p)}/5 ⓘ</summary>${L(notes[p])}</details><div class="meter"><i style="width:${rate(m, p) * 20}%"></i></div>`,
        )
        .join("") +
      (advanced
        ? `ρ = ${data[m][1]} g/cm³ · E = ${data[m][2]} GPa · k ≈ ${kappa[m]} W/mK`
        : "")
    );
  }
  function picker(m, key) {
    return (
      '<div class="pick">' +
      choices()
        .map((i) => btn(cv(12, i, "sample") + name(i), key + ":" + i, m === i))
        .join("") +
      "</div>"
    );
  }
  function stage(m) {
    return `<div class="stage">${cv(free ? 12 : idx, m, "", micro)}<small>${name(m)} · ${L("Drag to rotate · Pinch or scroll to zoom|টেনে ঘোরাও · জুম করতে স্ক্রল করো")}</small>${row(btn("−", "minus:" + m) + btn("+", "plus:" + m) + btn("↺", "reset:" + m) + btn("⛶", "full:" + m))}</div>`;
  }
  function slider(s, key, n, max, low = 0.05) {
    return `<label>${L(s)} <output>${val(n * max, 3)}</output><input type="range" data-knob="${key}" min="${low}" max="1" step=".01" value="${n}"></label>`;
  }
  function controls() {
    let q = task();
    return (
      slider(q[4], "u", u, q[5]) +
      slider(q[6], "v", v, q[7]) +
      (idx === 8 ? slider("Hours|ঘণ্টা", "hours", hours / 1000, 1000) : "") +
      '<progress max="1" value="' +
      progress +
      '"></progress>' +
      row(
        go(
          step === 5
            ? "▶ Test both|▶ একসাথে চালাও"
            : "▶ Run simulation|▶ চালাও",
          "run",
        ) + btn("↺ Reset|↺ রিসেট", "restart"),
      )
    );
  }

  function report(m) {
    let r = experiment(m);
    let q = task();
    return `<h3>${name(m)} · <span class="${r.pass ? "" : "flag"}">${L(r.grade)}</span></h3>
<div class="note">${L(q[4])} · ${val(q[5] * u, 3)}　 ${L(q[6])} · ${val(q[7] * v, 3)} ${idx === 8 ? hours + " h" : ""}</div><p>${L(r.why)}</p><strong>${L(r.label)} · ${val(r.z)} ${r.unit}</strong><br>${L("Target|লক্ষ্য")} ${r.high ? "≥" : "≤"} ${val(r.limit)} ${r.unit}
<div>${r.extra}</div><p>${L(data[m][4])}</p>
<details><summary>${L("How this was assessed|কীভাবে যাচাই করা হয়েছে")}</summary><p>${r.eq}</p>${L("The highest demand relative to its limit governs. Above 1 fails, above 0.85 through 1 is conditional. Ratings only rank passing options.|সীমার তুলনায় সর্বোচ্চ চাহিদা ফল নির্ধারণ করে। ১ ছাড়ালে অনুপযুক্ত। ০.৮৫ এর বেশি থেকে ১ পর্যন্ত শর্তসাপেক্ষ। রেটিং শুধু পাস করা উপাদানের ক্রম ঠিক করে।")}<p>${meters(m)}</p></details>`;
  }
  function referenceOption() {
    let target = idx === 7 ? 0.6 : 0.5;
    let m = choices().find(
      (id) => experiment(id, 0.5, target, 500).risk <= 0.85,
    );
    return (
      '<div class="note">' +
      L("Suitable at reference conditions|প্রাথমিক শর্তে উপযুক্ত") +
      " · <strong>" +
      name(m) +
      "</strong><br>" +
      L(task()[4]) +
      " · " +
      task()[5] / 2 +
      "<br>" +
      L(task()[6]) +
      " · " +
      val(task()[7] * target) +
      (idx === 8 ? " · 500 h" : "") +
      row(btn("Load reference conditions|প্রাথমিক শর্তে ফিরুন", "reference")) +
      "</div>"
    );
  }
  function rank() {
    let list = choices().filter((m) => experiment(m).pass),
      score = (m) =>
        task()[3].reduce(
          (s, p, j) =>
            s +
            rate(m, p) * (advanced ? weights[j] : 1) * (priority === p ? 4 : 1),
          0,
        );
    list.sort(
      (x, y) =>
        Number(experiment(x).risk > 0.85) - Number(experiment(y).risk > 0.85) ||
        score(y) - score(x),
    );
    return list.length
      ? L(
          "Best weighted fit among test passes|পরীক্ষায় উত্তীর্ণদের মধ্যে অগ্রাধিকার অনুযায়ী সেরা",
        ) +
          " · <strong>" +
          name(list[0]) +
          " · " +
          L(experiment(list[0]).grade) +
          "</strong><p>" +
          L(data[list[0]][4]) +
          "</p>" +
          (experiment(list[0]).risk > 0.85 ? referenceOption() : "")
      : L(
          "No option meets these conditions. Return to the reference run to see a working example.|এই শর্তে কেউ পাস করেনি। উপযুক্ত উদাহরণ দেখতে প্রাথমিক শর্তে ফিরে যাও।",
        ) + referenceOption();
  }
  function requirements() {
    return (
      "<h3>" +
      L("What matters most?|কোনটি বেশি জরুরি?") +
      "</h3>" +
      row(
        btn("Balanced|ভারসাম্য", "priority:-1", priority === -1) +
          task()[3]
            .map((i) => btn(props[i], "priority:" + i, priority === i))
            .join(""),
      ) +
      (advanced
        ? task()[3]
            .map(
              (p, i) =>
                `<label>${L(props[p])} × <output>${weights[i]}</output><input type="range" min="1" max="5" value="${weights[i]}" data-knob="w${i}"></label>`,
            )
            .join("")
        : "") +
      '<div id="rank">' +
      rank() +
      "</div>" +
      L(
        "Priority multiplies one rating by four. The test must still pass.|অগ্রাধিকার দেওয়া গুণের ওজন চারগুণ। পরীক্ষায় পাস করা জরুরি।",
      )
    );
  }
  function chart() {
    let list = choices();
    return panel(
      `<h3>${L("Ashby chart · stiffness and density|অ্যাশবি চার্ট · দৃঢ়তা ও ঘনত্ব")}</h3><svg class="chart" viewBox="0 0 400 225" role="img" aria-label="Young’s modulus versus density"><path d="M42 10V190H385" fill="none" stroke="#d9c2bd"/><g font-size="11" fill="#ebddcb"><text x="4" y="10">GPa</text><text x="307" y="220">ρ g/cm³</text>${[0, 100, 200, 300, 400, 500].map((i) => '<text x="12" y="' + (190 - i * 0.31) + '">' + i + "</text>").join("")}${[0, 3, 6, 9, 12, 15].map((i) => '<text x="' + (42 + i * 22) + '" y="204">' + i + "</text>").join("")}${list.map((m) => `<circle tabindex="0" role="button" aria-label="${name(m)}" data-do="point:${m}" cx="${42 + 22 * data[m][1]}" cy="${190 - 0.31 * data[m][2]}" r="${a === m ? 7 : 4}" fill="${a === m ? "#ffc579" : "#84e3d0"}"><title>${name(m)}</title></circle>`).join("")}</g></svg>${L("Select a point|বিন্দু বেছে নাও")} · <span class="pointInfo">${name(a)} · ${data[a][1]} g/cm³ · ${data[a][2]} GPa</span>`,
    );
  }
  function inside() {
    if (step === 2)
      return (
        row(
          btn("Component|যন্ত্রাংশ", "micro:0", !micro) +
            btn("Atoms|পরমাণু", "micro:3", micro === 3),
        ) +
        (micro
          ? L(
              "Representative atomic arrangement. Alloy phases and bonds are simplified.|পরমাণুর ধারণামূলক বিন্যাস। দশা ও বন্ধন সরলীকৃত।",
            )
          : "")
      );

    let desc =
      a === 3
        ? "Fibres transfer load along their length. The chain view represents the resin.|আঁশ লম্বালম্বি ভার নেয়। চেইনটি রেজিনের মডেল।"
        : a === 4
          ? "Ordered precipitates obstruct slip. The lattice shows the FCC matrix.|প্রেসিপিটেট স্লিপে বাধা দেয়। জালকটি FCC ম্যাট্রিক্স।"
          : a === 7
            ? "Ferrite with darker pearlite regions. The lattice shows BCC ferrite.|ফেরাইট ও গাঢ় পার্লাইট। জালকে BCC ফেরাইট।"
            : [0, 2, 11, 12].includes(a)
              ? "Grains have different orientations. The FCC cell has atoms on each face.|দানার দিক আলাদা। FCC কোষের সব তলে পরমাণু আছে।"
              : [1, 5].includes(a)
                ? "Offset rows illustrate close packing in the alpha phase.|সরে থাকা সারি আলফা দশার ঘন বিন্যাস বোঝায়।"
                : "Illustrative grain and atom spacing only. The actual bonding and unit cell depend on the phase.|দানার সীমানা ও পরমাণুর দূরত্বের ধারণা। প্রকৃত জালক দশার ওপর নির্ভর করে।";
    return (
      row(
        [
          "Component|যন্ত্রাংশ",
          "Surface|পৃষ্ঠ",
          "Microstructure|অণুগঠন",
          "Atoms|পরমাণু",
        ]
          .map((s, i) => btn(s, "micro:" + i, micro === i))
          .join(""),
      ) + (micro ? "<p>" + L(desc) + "</p>" : "")
    );
  }
  function workspace() {
    let q = task(),
      titles = [
        "",
        "Understand the need|প্রয়োজন বোঝো",
        "Choose a material|উপাদান বাছাই",
        "Test your decision|পরীক্ষা করো",
        "Discover the why|কারণ জানো",
        "Compare materials|তুলনা করো",
        "Material library|উপাদান সংগ্রহ",
      ];
    let out =
      row(
        btn("← Back|← পূর্ববর্তী", "back") +
          (step === 5 ? btn("Link rotation|একসঙ্গে ঘোরাও", "link", sync) : ""),
      ) +
      `<small>${step <= 4 ? "0" + (step + 1) + " / 05 · " : ""}${L(titles[step])}</small><h2>${L(free ? titles[step] : q[0])}</h2>` +
      (free ? "" : "<p>" + L(q[1]) + "</p>");
    if (step === 5) {
      out +=
        '<div class="duo">' +
        [a, b]
          .map((m, j) =>
            panel(
              `<label>${j ? "B" : "A"}<select data-side="${j}">${choices()
                .map(
                  (i) =>
                    '<option value="' +
                    i +
                    '" ' +
                    (i === m ? "selected" : "") +
                    ">" +
                    name(i) +
                    "</option>",
                )
                .join("")}</select></label>` +
                stage(m) +
                (!free && progress === 1
                  ? '<div class="mmResult">' + report(m) + "</div>"
                  : "") +
                "<p>" +
                L("Mass per cm³|প্রতি ঘন সেমিতে ভর") +
                " · " +
                data[m][1] +
                " g</p>" +
                meters(m),
            ),
          )
          .join("") +
        "</div>" +
        (free ? "" : panel(controls() + L(q[8]))) +
        row(
          btn(
            "Try another material|আবার বেছে নাও",
            free ? "library" : "choose",
          ),
        );
    } else {
      let side = "";
      if (step === 1)
        side =
          "<h3>" +
          L("What matters here?|কী জরুরি?") +
          "</h3>" +
          row(
            q[3]
              .map((p, i) => btn(props[p], "focus:" + i, i === focus))
              .join(""),
          ) +
          "<p>" +
          L(notes[q[3][focus]]) +
          "</p>" +
          L(q[8]) +
          row(go("Choose a material →|বেছে নাও →", "choose"));
      if (step === 2 || step === 6)
        side =
          (step === 2
            ? "<div class=names>" +
              choices()
                .map((i) => btn(name(i), "a:" + i, i === a))
                .join("") +
              "</div>"
            : "") +
          "<h3>" +
          name(a) +
          "</h3>" +
          L(data[a][4]) +
          "<hr>" +
          meters(a) +
          row(
            free
              ? go("Compare →|তুলনা →", "compare")
              : go("Test my choice →|পরীক্ষা →", "test"),
          );
      if (step === 3)
        side =
          "<h3>" + name(a) + "</h3>" + controls() + "<p>" + L(q[8]) + "</p>";
      if (step === 4)
        side =
          report(a) +
          row(
            go("Compare →|তুলনা →", "compare") +
              btn("Try again|আবার চেষ্টা", "choose") +
              btn("Change conditions|শর্ত বদলাও", "test"),
          );
      out +=
        '<div class="split"><div>' +
        stage(a) +
        ([2, 6].includes(step) ? inside() : "") +
        "</div>" +
        panel(side) +
        "</div>";
      if (step === 6) out += picker(a, "a");
      if (step === 4)
        out +=
          "<hr><h3>" +
          L("Why this happened|কেন এমন হলো") +
          "</h3><p>" +
          L(q[8]) +
          "</p>" +
          panel(requirements()) +
          row(
            go("Next challenge →|পরের চ্যালেঞ্জ →", "open:" + ((idx + 1) % 12)),
          );
    }
    if ([2, 4, 6].includes(step))
      out +=
        "<details><summary>" +
        L("Explore properties · Ashby chart|প্রপার্টি ও অ্যাশবি চার্ট") +
        "</summary>" +
        chart() +
        "</details>";
    return (
      out +
      '<div class="note">' +
      L(
        "Illustrative models with exaggerated motion. Limits, costs and 1–5 ratings are teaching assumptions. Application thresholds and animation are illustrative, not measured failure limits. Typical bulk properties near 20 °C, along fibres for UD and [100] for Si. Grade and processing matter. Reference context: ASM Handbook 1–2 and Ashby, Materials Selection in Mechanical Design.|শিক্ষামূলক মডেল। গতি বাড়িয়ে দেখানো হয়েছে। সীমা, দাম ও ১–৫ রেটিং উদাহরণভিত্তিক। প্রায় ২০°C তে সাধারণ মান, UD আঁশ বরাবর ও Si [100] দিকে। গ্রেড ও প্রক্রিয়ায় মান বদলায়।",
      ) +
      "</div>"
    );
  }
  function draw() {
    clear();
    host.innerHTML =
      "<style>" +
      style +
      '</style><div id="mm"><div class="bar"><small>MISCELLANEOUS　 /　04</small>' +
      "" +
      "</div>" +
      (step ? workspace() : home()) +
      "</div>";
    host.querySelectorAll("canvas").forEach(mount);
    frame = requestAnimationFrame(tick);
  }
  let initialized = false;
  function save(push) {
    let mm = {
      idx,
      step,
      a,
      b,
      filter,
      priority,
      u,
      v,
      hours,
      progress,
      micro,
      focus,
      sync,
      free,
    };
    history[push ? "pushState" : "replaceState"]({ ...history.state, mm }, "");
  }
  function restore(mm) {
    running = false;
    previousMaterial = null;
    ({
      idx,
      step,
      a,
      b,
      filter,
      priority,
      u,
      v,
      hours,
      progress,
      micro,
      focus,
      sync,
      free,
    } = mm);
  }
  function act(e) {
    previousMaterial = null;
    let el = e.target.closest("[data-do]");
    if (!el) return;
    let [key, n] = el.dataset.do.split(":");
    n = +n;
    if (key === "point") {
      el.closest(".panelM").querySelector(".pointInfo").textContent =
        name(n) + " · " + data[n][1] + " g/cm³ · " + data[n][2] + " GPa";
      return;
    }
    if (key === "start") {
      host.querySelector("#missions").scrollIntoView({ behavior: "smooth" });
      return;
    }
    if (["minus", "plus", "reset", "full"].includes(key)) {
      let o = views.find(
        (t) => t.c === el.closest(".stage").querySelector("canvas"),
      );
      if (!o) return;
      if (key === "full") {
        if (document.fullscreenElement) document.exitFullscreen();
        else el.closest(".stage").requestFullscreen?.();
        return;
      }
      if (key === "reset") {
        for (let t of sync ? views : [o]) {
          t.camera = { x: 0.36, y: -0.48, zoom: 1 };
          t.dirty = true;
        }
      } else o.move(0, 0, key === "plus" ? 1.25 : 0.8);
      return;
    }
    if (key === "back") {
      history.back();
      return;
    }
    if (key === "run") {
      if (!free) {
        for (let id of step === 5 ? [a, b] : [a]) {
          if (
            !choices().includes(id) ||
            ![u, v].every((t) => Number.isFinite(t) && t >= 0.05 && t <= 1) ||
            !(hours >= 50 && hours <= 1000) ||
            !Number.isFinite(experiment(id).risk)
          ) {
            draw();
            return;
          }
        }
      }
      save(false);
      host.querySelectorAll(".mmResult").forEach((o) => o.remove());
      runStart = performance.now();
      progress = 0;
      running = true;
      return;
    }
    running = false;
    save(false);
    const priorStep = step;
    switch (key) {
      case "reference":
        u = 0.5;
        v = idx === 7 ? 0.6 : 0.5;
        hours = 500;
        a = choices().find((m) => experiment(m).risk <= 0.85);
        step = 3;
        progress = 0;
        break;
      case "home":
        step = 0;
        free = false;
        break;
      case "basic":
      case "advanced":
        advanced = key === "advanced";
        break;
      case "filter":
        filter = n;
        break;
      case "open":
        idx = n;
        step = 1;
        free = false;
        [a, b] = task()[2];
        focus = progress = micro = 0;
        priority = -1;
        weights = [3, 2, 1];
        u = 0.5;
        v = idx === 7 ? 0.6 : 0.5;
        hours = 500;
        break;
      case "focus":
        focus = n;
        break;
      case "back":
        step = step === 5 ? 4 : step - 1;
        progress = step === 4 ? 1 : 0;
        micro = 0;
        break;
      case "choose":
        step = 2;
        progress = micro = 0;
        break;
      case "a":
        previousMaterial = a;
        a = n;
        if (b === a) b = choices().find((i) => i !== a);
        break;
      case "test":
        step = 3;
        progress = micro = 0;
        break;
      case "restart":
        progress = 0;
        u = 0.5;
        v = idx === 7 ? 0.6 : 0.5;
        hours = 500;
        break;
      case "priority":
        priority = n;
        break;
      case "link":
        sync = !sync;
        break;
      case "micro":
        micro = n;
        break;
      case "free":
      case "library":
        free = true;
        step = key === "free" ? 5 : 6;
        progress = micro = 0;
        break;
      case "compare":
        if (a === b) b = choices().find((id) => id !== a);
        step = 5;
        micro = 0;
        break;
    }
    save(priorStep !== step);
    draw();
    if (
      [
        "reference",
        "home",
        "open",
        "back",
        "choose",
        "test",
        "library",
        "free",
        "compare",
      ].includes(key)
    )
      host.scrollIntoView({ block: "start" });
  }
  window.IHmodule = (api) => {
    T = window.MI3D;
    host = api.work;
    L = api.L;
    document.querySelector("#ihNav").innerHTML =
      '<a class="exitMM" href="infinity.html">' +
      L("Miscellaneous|বিবিধ") +
      " ↗</a>";
    if (!initialized) {
      initialized = true;
      history.scrollRestoration = "manual";
      if (history.state?.mm) restore(history.state.mm);
      else save(false);
      window.addEventListener("popstate", (e) => {
        if (e.state?.mm) {
          restore(e.state.mm);
          draw();
          host.scrollIntoView({ block: "start" });
        }
      });
    }
    host.style.scrollMarginTop = "100px";
    host.onclick = act;
    host.onkeydown = (e) => {
      if (e.target.matches("circle") && e.key === "Enter") act(e);
    };
    host.onchange = (e) => {
      if (e.target.dataset.side != null) {
        running = false;
        if (+e.target.dataset.side) {
          if (+e.target.value === a) a = b;
          b = +e.target.value;
        } else {
          if (+e.target.value === b) b = a;
          a = +e.target.value;
        }
        save(false);
        draw();
      }
    };
    host.oninput = (e) => {
      let key = e.target.dataset.knob;
      if (!key) return;
      let n = +e.target.value,
        s = e.target.previousElementSibling;
      if (key.startsWith("w")) {
        weights[+key[1]] = n;
        s.value = n;
        host.querySelector("#rank").innerHTML = rank();
        return;
      }
      host.querySelectorAll(".mmResult").forEach((o) => o.remove());
      running = false;
      progress = 0;
      host.querySelector("progress").value = 0;
      if (key === "u") u = n;
      else if (key === "v") v = n;
      else hours = 1000 * n;
      s.value = val(
        n * (key === "u" ? task()[5] : key === "v" ? task()[7] : 1000),
        3,
      );
      save(false);
      views.forEach((o) => (o.dirty = true));
    };
    draw();
  };
})();
