(() => {
  const kit = [
    [
      "Smartphone|স্মার্টফোন",
      "phone",
      `Display glass|ডিসপ্লে কাচ;Aluminosilicate;Transparent and hard. Surface compression slows crack opening.|স্বচ্ছ ও শক্ত। পৃষ্ঠের সংকোচন ফাটল খুলতে বাধা দেয়।;Window glass|জানালার কাচ;Cheaper but more vulnerable to edge damage without strengthening.|সস্তা তবে শক্তিবর্ধন ছাড়া কিনারায় সহজে ক্ষতি হয়।
Touch sensor|স্পর্শ সেন্সর;ITO;Transparent conductor senses capacitance changes.|স্বচ্ছ পরিবাহী ধারকত্বের পরিবর্তন ধরতে সাহায্য করে।;Silver mesh;Flexible but lines may be visible.|নমনীয় তবে রেখা দেখা যেতে পারে।
Processor|প্রসেসর;Silicon;Doping controls charge flow in transistors.|ডোপিংয়ে ট্রানজিস্টরের চার্জ প্রবাহ নিয়ন্ত্রণ করা যায়।;GaAs;Fast carriers but harder integration.|দ্রুত চার্জবাহক তবে সমন্বয় কঠিন।
Cell|ব্যাটারি সেল;Li-ion pouch;Thin laminate saves space.|পাতলা মোড়কে জায়গা বাঁচে।;Steel can;Rigid but heavier.|দৃঢ় তবে ভারী।
Electrodes|ইলেক্ট্রোড;LCO + graphite;Reversible lithium storage in layered solids.|স্তরে লিথিয়াম জমা ও মুক্ত হয়।;LFP + graphite;Often longer life but less energy per volume.|আয়ু বেশি হতে পারে তবে একই আয়তনে শক্তি কম।
Conductors|সংযোগ;Cu;Low resistance limits heating.|কম রোধে তাপ কম হয়।;Al;Lighter but needs a larger section.|হালকা তবে বেশি ক্ষেত্রফল লাগে।
Frame|কাঠামো;Al alloy;Low density and easy machining.|হালকা ও সহজে কাটা যায়।;Ti alloy;Strong but costly to machine.|শক্তিশালী তবে কাটার খরচ বেশি।
Shell|খোলস;Polycarbonate;Tough and mouldable.|আঘাত সহে ও ছাঁচে তৈরি সহজ।;Glass;Resists scratches but can shatter.|আঁচড় কম পড়ে তবে ভাঙতে পারে।
Heat spreader|তাপ পরিবেশক;Graphite;High in-plane conductivity spreads hot spots.|তল বরাবর তাপ দ্রুত ছড়ায়।;Copper foil;Conducts in all directions but adds mass.|সবদিকে তাপ যায় তবে ওজন বাড়ে।
Lens|লেন্স;Optical polymer;Light, precise curved surfaces.|হালকা, সূক্ষ্ম বক্রতা তৈরি সহজ।;Optical glass;Thermally stable but heavier.|তাপে স্থির তবে ভারী।
Speaker|স্পিকার;NdFeB;Strong flux in limited space.|ছোট জায়গায় শক্তিশালী চৌম্বক ক্ষেত্র।;Ferrite;Low cost but bulkier.|সস্তা তবে বড় লাগে।
Surface film|আবরণ;Oleophobic silane;Low surface energy limits oily marks.|কম পৃষ্ঠশক্তিতে তেলের দাগ কমে।;Bare glass;No coating wear but more smudges.|আবরণ ক্ষয় নেই তবে দাগ বেশি।`,
    ],
    [
      "Electric vehicle|বৈদ্যুতিক গাড়ি",
      "ev",
      `Traction battery|চালনার ব্যাটারি;Li-ion cells;High specific energy helps range.|প্রতি ভরে বেশি শক্তি, বেশি পথ চলা যায়।;NiMH;Robust but lower specific energy.|টেকসই তবে প্রতি ভরে শক্তি কম।
Cathode|ক্যাথোড;NMC;High capacity supports range.|বেশি ধারণক্ষমতা দূরত্ব বাড়ায়।;LFP;Better thermal stability but often heavier per kWh.|তাপে স্থিতিশীল তবে একই শক্তিতে ওজন বাড়তে পারে।
Anode|অ্যানোড;Graphite;Reversible storage with modest swelling.|অল্প ফুলে লিথিয়াম ধরে।;Si blend;Higher capacity but more expansion.|ধারণক্ষমতা ও প্রসারণ দুইই বেশি।
Separator|বিভাজক;Porous PE;Blocks electrons while pores allow ions.|ইলেকট্রন আটকায়, ছিদ্রে আয়ন চলে।;Ceramic-coated PE;More heat resistant but costly.|তাপ বেশি সহে, দাম বেশি।
Anode collector|অ্যানোডের সংগ্রাহক;Copper foil;Conducts at low anode potentials.|অ্যানোডের নিম্ন বিভবে স্থিতিশীল পরিবাহী।;Nickel;Higher resistance.|রোধ বেশি।
Pack enclosure|প্যাকের খোলস;Al alloy;Light, stiff enclosure protects cells.|হালকা দৃঢ় খোলস সেল রক্ষা করে।;Steel;Strong but heavier.|শক্তিশালী তবে ভারী।
Motor winding|মোটর কুণ্ডলী;Copper;Low resistive loss at high current.|বেশি কারেন্টেও রোধজনিত ক্ষতি কম।;Al;Lower mass but larger winding.|হালকা তবে বড় কুণ্ডলী।
Rotor magnets|রোটরের চুম্বক;NdFeB;Strong field gives high torque density.|শক্তিশালী ক্ষেত্র ছোট মোটরে বেশি টর্ক দেয়।;Ferrite;Less rare-earth demand but lower flux.|বিরল মৌল লাগে না তবে ফ্লাক্স কম।
Inverter|ইনভার্টার;SiC;High breakdown field helps efficient switching.|উচ্চ বৈদ্যুতিক ক্ষেত্র সহে, সুইচিং ক্ষতি কমাতে পারে।;Si;Mature and cheaper but more switching loss at high frequency.|সস্তা তবে উচ্চ কম্পাঙ্কে ক্ষতি বেশি।
Body|বডি;Al alloy;Lower mass reduces acceleration energy.|ভর কমলে গতি বাড়াতে কম শক্তি লাগে।;AHSS;High strength but denser.|শক্তি বেশি তবে ঘনত্বও বেশি।
Cooling plate|শীতল পাত;Aluminium;Spreads heat to coolant to reduce cell temperature differences.|তাপ কুল্যান্টে দিয়ে সেলের তাপমাত্রার পার্থক্য কমায়।;Cu;Better conduction but more mass.|তাপ পরিবহন ভালো তবে ভারী।`,
    ],
    [
      "Aircraft|বিমান",
      "air",
      `Fuselage|মূল কাঠামো;Al 2024;Low density with useful fatigue performance when properly detailed.|হালকা ও সঠিক নকশায় চক্রীয় ভার সহনীয়।;CFRP;Lighter but damage inspection is complex.|হালকা তবে ক্ষতি পরীক্ষা জটিল।
Fan blades|ফ্যান ব্লেড;Ti alloy;High specific strength and impact tolerance.|ভরের তুলনায় শক্তি বেশি, আঘাত সহে।;Composite;Lower weight but needs edge protection.|হালকা তবে কিনারা রক্ষা জরুরি।
Wing|ডানা;CFRP;Fibres along the load path give directional stiffness.|ভারের দিকে তন্তু রাখলে দৃঢ়তা বাড়ে।;Al alloy;Simpler repair but fatigue needs attention.|মেরামত সহজ, চক্রীয় ক্ষয় নজরে রাখতে হয়।
Hot turbine|উত্তপ্ত টারবাইন;Ni superalloy;Resists creep under sustained load at high temperature.|উচ্চ তাপে দীর্ঘ ভারেও ধীর বিকৃতি প্রতিরোধ করে।;Plain steel;Cheaper but loses strength and oxidizes in hot gas.|সস্তা তবে গরম গ্যাসে শক্তি হারায় ও জারিত হয়।
Thermal barrier|তাপরোধী স্তর;YSZ;Low conductivity reduces heat reaching the blade.|কম পরিবাহিতায় ব্লেডে কম তাপ যায়।;Bare alloy;No coating spallation but runs hotter.|স্তর খসবে না তবে তাপ বাড়বে।
Brake disc|ব্রেক ডিস্ক;Carbon ceramic;Resists wear during repeated heating.|বারবার উত্তপ্ত হলেও ক্ষয় কম।;Steel;Lower price but higher mass.|সস্তা তবে ভারী।
Combustor liner|দহনকক্ষ;SiC/SiC;Light ceramic composite retains strength in heat.|হালকা সিরামিক কম্পোজিট তাপেও শক্তি ধরে।;Nickel alloy;Easier fabrication but may need more cooling.|তৈরি সহজ তবে বেশি শীতলকরণ লাগতে পারে।`,
    ],
    [
      "Semiconductor|সেমিকন্ডাক্টর",
      "chip",
      `Wafer|ওয়েফার;Single-crystal Si;Uniform substrate with a useful native oxide.|সুষম ভিত্তি, উপযোগী অক্সাইড তৈরি করে।;SiC;Higher breakdown field but expensive wafers.|বেশি ক্ষেত্র সহে তবে ওয়েফার ব্যয়বহুল।
Transistor channel|চ্যানেল;Silicon;Gate voltage controls current.|গেট বিভব কারেন্ট নিয়ন্ত্রণ করে।;SiGe;Can improve hole mobility but adds complexity.|হোলের গতি বাড়াতে পারে, প্রক্রিয়া জটিল।
Interconnect|সংযোগ;Cu;Low resistance reduces wiring delay.|কম রোধে বিলম্ব কমে।;Al;Easy patterning but higher resistivity.|প্যাটার্ন সহজ তবে রোধকতা বেশি।
Insulator|অন্তরক;Low-k organosilicate;Reduces coupling between wires.|পাশের তারের ধারকত্ব কমায়।;SiO₂;Mechanically robust but more capacitance.|মজবুত তবে ধারকত্ব বেশি।
Gate dielectric|গেট অন্তরক;HfO₂;High permittivity gives control with less tunnelling.|বেশি পারমিটিভিটিতে টানেলিং কমিয়ে নিয়ন্ত্রণ মেলে।;SiO₂;Good interface but leaks when extremely thin.|ভালো সংযোগতল তবে খুব পাতলা হলে লিকেজ হয়।
Package|প্যাকেজ;Epoxy laminate;Routes signals and supports the die.|সিগন্যাল বহন করে ও চিপ ধরে।;Ceramic;More heat tolerant but costly.|বেশি তাপ সহে তবে ব্যয়বহুল।
Thermal interface|তাপ সংযোগ;Filled silicone;Conforms to gaps and displaces insulating air.|ফাঁক ভরে অন্তরক বায়ু সরায়।;Indium foil;Conductive but costly and electrically live.|পরিবাহী তবে দামি ও বিদ্যুৎও চলে।`,
    ],
  ];
  kit.forEach((a) => (a[2] = a[2].split("\n").map((x) => x.split(";"))));
  kit[1][0] = "Electric Vehicle|বৈদ্যুতিক গাড়ি";
  kit[2][0] = "Aircraft & Jet Engine|বিমান ও জেট ইঞ্জিন";
  kit[3][0] = "Semiconductor Chip|সেমিকন্ডাক্টর চিপ";
  const records = (s) => s.split("\n").map((r) => r.split(";"));
  kit[1][2].push(
    ...records(`Roof panel|ছাদের প্যানেল;CFRP;A stiff carbon fibre roof reduces mass high on the vehicle.|কার্বন আঁশের দৃঢ় ছাদ গাড়ির ওপরের অংশের ভর কমায়।;Steel|ইস্পাত;Easier to repair but heavier.|সহজে মেরামত হয়, তবে ভারী।
Tyres & rims|টায়ার ও রিম;Reinforced rubber + Al;Rubber grips the road while the rim carries the load.|রাবার রাস্তা আঁকড়ে ধরে, রিম ভার নেয়।;Steel rim|ইস্পাতের রিম;Lower cost with more rotating mass.|কম দামে ঘূর্ণনশীল ভর বাড়ে।`),
  );
  kit[2][2].push(
    ...records(
      "Engine nacelle|ইঞ্জিনের আবরণ;Composite + Al;A smooth shell guides air into the fan.|মসৃণ আবরণ ফ্যানের দিকে বাতাস চালায়।;Al alloy;Simpler metal repair, potentially more mass.|মেরামত সহজ, ভর বাড়তে পারে।",
    ),
  );
  kit[3][2].push(
    ...records(
      "Heat spreader|তাপ ছড়ানোর ঢাকনা;Ni-plated Cu;Copper spreads die heat and nickel limits surface oxidation.|তামা তাপ ছড়ায়, নিকেল জারণ কমায়।;Al alloy;Lighter, but conducts less heat.|হালকা, তাপ পরিবাহিতা কম।",
    ),
  );
  function add(title, example, data) {
    kit.push([title, example, records(data)]);
  }
  add(
    "Medical Implants|চিকিৎসা ইমপ্ল্যান্ট",
    "Hip replacement|কৃত্রিম হিপ জয়েন্ট",
    `Femoral stem|উরুর হাড়ের ভেতরের দণ্ড;Ti-6Al-4V ELI;The passive oxide protects the load-bearing titanium implant.|টাইটানিয়ামের অক্সাইড স্তর ভারবাহী দণ্ডকে ক্ষয় থেকে বাঁচায়।;Co–Cr–Mo;Higher stiffness can shift load away from bone.|বেশি দৃঢ়তায় হাড়ে কম ভার যেতে পারে।
Porous surface|ছিদ্রযুক্ত পৃষ্ঠ;Porous titanium|ছিদ্রযুক্ত টাইটানিয়াম;Connected pores allow bone ingrowth.|সংযুক্ত ছিদ্রে হাড় গজাতে পারে।;Hydroxyapatite;Encourages attachment but coating adhesion matters.|হাড় জুড়তে সাহায্য করে, প্রলেপের বন্ধন গুরুত্বপূর্ণ।
Neck|সংযোগ অংশ;Titanium alloy|টাইটানিয়াম সংকর;A tapered junction locks the head onto the stem.|সরু হতে থাকা সংযোগে মাথা আটকে থাকে।;Cobalt alloy|কোবাল্ট সংকর;Mixed metal contacts need corrosion checks.|ভিন্ন ধাতুর সংযোগে ক্ষয় যাচাই দরকার।
Femoral head|গোলক;Zirconia-toughened alumina|জিরকোনিয়া মিশ্রিত অ্যালুমিনা;A polished ceramic ball resists scratching.|পালিশ করা সিরামিক সহজে আঁচড় খায় না।;Co–Cr;Tolerates impact but can release metal debris.|আঘাত সহে, ধাতব কণা ছাড়তে পারে।
Bearing liner|ভেতরের আস্তরণ;Cross-linked UHMWPE;Long linked polymer chains reduce sliding wear.|পরস্পর যুক্ত দীর্ঘ পলিমার শৃঙ্খল ঘর্ষণে ক্ষয় কমায়।;Alumina;Harder but susceptible to edge chipping.|কঠিন, তবে কিনারা ভাঙতে পারে।
Acetabular cup|পেলভিসের সকেট;Titanium shell|টাইটানিয়াম খোলস;A corrosion-resistant shell anchors the bearing in the pelvis.|ক্ষয়রোধী খোলস পেলভিসে বেয়ারিং ধরে রাখে।;Cemented PE cup|সিমেন্টে আটকানো পলিমার কাপ;Fixation depends on the cement interface.|বন্ধন নির্ভর করে সিমেন্টের সংযোগে।`,
  );
  add(
    "Solar Technology|সৌর প্রযুক্তি",
    "Perovskite–silicon tandem|পেরোভস্কাইট ও সিলিকনের ট্যান্ডেম সেল",
    `Cover glass|ঢাকনার কাচ;Low-iron tempered glass|কম লোহার শক্ত কাচ;Lets light through while resisting hail.|আলো ঢুকতে দেয়, শিলাবৃষ্টি সহ্য করে।;ETFE;Lighter, less rigid.|হালকা, কম দৃঢ়।
Optical coating|আলোক প্রলেপ;Porous silica|ছিদ্রযুক্ত সিলিকা;Reduces reflections at the air–glass interface.|বাতাস ও কাচের সীমানায় প্রতিফলন কমায়।;Bare glass|সাধারণ কাচ;Cheaper but reflects more light.|সস্তা, আলো বেশি ফেরায়।
Top absorber|ওপরের শোষক;Halide perovskite|হ্যালাইড পেরোভস্কাইট;Captures higher-energy photons while longer wavelengths pass to silicon.|বেশি শক্তির আলো শোষণ করে, দীর্ঘ তরঙ্গ সিলিকনে পাঠায়।;GaInP;Efficient but costly to grow.|দক্ষ, তবে তৈরি ব্যয়বহুল।
Bottom cells|নিচের কোষ;Crystalline Si|স্ফটিক সিলিকন;Turns transmitted near-infrared light into current.|ভেদ করে আসা নিকট অবলোহিত আলো থেকে বিদ্যুৎ তৈরি করে।;CIGS;Thin films require a different fabrication process.|পাতলা ফিল্মে ভিন্ন উৎপাদন পদ্ধতি লাগে।
Contact grid|পরিবাহী জাল;Silver|রুপা;Thin conductive fingers collect current with little shading.|সরু পরিবাহী রেখা কম আলো আটকে বিদ্যুৎ সংগ্রহ করে।;Cu;Cheaper, needs diffusion barriers.|সস্তা, ব্যাপন রোধের স্তর লাগে।
Encapsulant|সুরক্ষা স্তর;Polyolefin elastomer;Cushions cells and slows moisture ingress.|কোষে আঘাত ও আর্দ্রতার প্রবেশ কমায়।;EVA;Common but ageing may release acid.|প্রচলিত, পুরোনো হলে অম্ল তৈরি হতে পারে।
Frame|ফ্রেম;Anodized aluminium|অ্যানোডাইজড অ্যালুমিনিয়াম;Resists weather while carrying wind loads.|ঝড়ের চাপ ও আবহাওয়ার প্রভাব সহে।;Steel|ইস্পাত;Stiffer and heavier.|দৃঢ় ও ভারী।`,
  );
  add(
    "Wind Turbine|বায়ু টারবাইন",
    "Permanent-magnet generator|স্থায়ী চুম্বকের জেনারেটর",
    `Tower|টাওয়ার;Structural steel|কাঠামোগত ইস্পাত;Tapered sections carry bending loads from the rotor.|ক্রমশ সরু টাওয়ার রোটরের বাঁকানোর ভার বহন করে।;Concrete|কংক্রিট;Heavy but suitable for local casting.|ভারী তবে স্থানীয়ভাবে ঢালাই করা যায়।
Rotor blades|ব্লেড;Glass fibre / epoxy|কাচের আঁশ ও ইপক্সি;Long fibres resist bending while the resin transfers shear.|লম্বা আঁশ বাঁকানো ঠেকায়, রেজিন শিয়ার বহন করে।;Carbon spar|কার্বনের মূল দণ্ড;Stiffer at low mass but expensive.|কম ভরে বেশি দৃঢ়, ব্যয়বহুল।
Spinner|হাবের ঢাকনা;GFRP;A moulded cover shelters the hub from weather.|ছাঁচে গড়া খোলস হাবকে আবহাওয়া থেকে রক্ষা করে।;Aluminium|অ্যালুমিনিয়াম;Recyclable but dents easily.|পুনর্ব্যবহারযোগ্য, দাগ পড়ে সহজে।
Main shaft|মূল অক্ষ;Forged steel|ফোর্জ করা ইস্পাত;Transmits torque through repeated load cycles.|বারবার ভার বদলালেও টর্ক বহন করে।;Ductile iron|নমনীয় ঢালাই লোহা;Casting quality controls fatigue life.|ঢালাইয়ের মানে আয়ু নির্ভর করে।
Rotor magnets|রোটরের চুম্বক;NdFeB;Strong permanent fields reduce the active volume.|শক্তিশালী স্থায়ী ক্ষেত্র কম আয়তনে কাজ করে।;Ferrite|ফেরাইট;Cheaper but requires more volume.|সস্তা, বেশি জায়গা লাগে।
Stator winding|স্থির কুণ্ডলী;Copper|তামা;Changing magnetic flux induces voltage in the coils.|চৌম্বক ফ্লাক্স বদলালে কুণ্ডলীতে বিভব তৈরি হয়।;Aluminium|অ্যালুমিনিয়াম;Larger cross section for equal resistance.|একই রোধে বড় প্রস্থচ্ছেদ লাগে।
Nacelle|যন্ত্রের খোলস;GFRP shell|কাচের আঁশের খোলস;Insulates equipment from rain and spray.|বৃষ্টি ও পানির ছিটা ঠেকায়।;Coated steel|প্রলেপ দেওয়া ইস্পাত;Heavier and needs coating maintenance.|ভারী, প্রলেপের যত্ন লাগে।`,
  );
  add(
    "Spacecraft|মহাকাশযান",
    "Re-entry capsule|পৃথিবীতে ফেরার ক্যাপসুল",
    `Outer shell|বাইরের খোলস;Aluminium honeycomb|মৌচাক বিন্যাসের অ্যালুমিনিয়াম;A sandwich core adds bending stiffness with little mass.|কম ভরে বাঁকানো প্রতিরোধ করে।;CFRP;Light but impact damage can be hidden.|হালকা তবে আঘাতের ক্ষতি আড়ালে থাকতে পারে।
Heat shield|তাপঢাল;Phenolic-impregnated carbon|ফেনলিক রেজিনে ভেজানো কার্বন;The surface chars and erodes to remove re-entry heat.|ফেরার সময় পৃষ্ঠ পুড়ে ও ক্ষয়ে তাপ সরায়।;Silica tiles|সিলিকা টাইল;Insulate but tolerate different heat loads.|তাপ আটকায়, সহ্যসীমা আলাদা।
Edge tiles|কিনারার টাইল;C/SiC ceramic composite|কার্বন ও সিলিকন কার্বাইড;The ceramic matrix protects hot edges while fibres bridge cracks.|সিরামিক গরম কিনারা রক্ষা করে, আঁশ ফাটল জুড়ে রাখে।;Coated carbon–carbon|প্রলেপযুক্ত কার্বন;Excellent heat tolerance, vulnerable to coating damage.|তাপ সহে, প্রলেপ ক্ষতিগ্রস্ত হলে ঝুঁকি।
Pressure vessel|চাপপাত্র;Al–Li alloy|অ্যালুমিনিয়াম–লিথিয়াম;Light structural walls hold cabin pressure.|হালকা দেয়াল কেবিনের চাপ ধরে।;Stainless steel|স্টেইনলেস ইস্পাত;Tough but heavier.|ভাঙন সহে, ভারী।
Docking ring|সংযোগ বলয়;Ti alloy|টাইটানিয়াম সংকর;Resists repeated contact loads at low mass.|কম ভরে বারবার সংযোগের ভার সহে।;Steel|ইস্পাত;Less costly, more mass.|সস্তা, বেশি ভর।
Thruster nozzles|থ্রাস্টারের মুখ;Nb alloy + silicide|নাইওবিয়াম সংকর ও সিলিসাইড;The alloy retains hot strength and the coating limits oxidation.|উত্তাপে শক্তি থাকে, প্রলেপ জারণ কমায়।;Re–Ir;Supports hotter service at high cost.|বেশি তাপ সহে, ব্যয়বহুল।`,
  );
  add(
    "Battery Technology|ব্যাটারি প্রযুক্তি",
    "Prismatic lithium-ion cell|প্রিজম্যাটিক লিথিয়াম আয়ন সেল",
    `Case|খোলস;Al alloy|অ্যালুমিনিয়াম সংকর;A rigid enclosure limits swelling and spreads heat.|শক্ত খোলস ফোলা সীমিত করে ও তাপ ছড়ায়।;Steel|ইস্পাত;Higher strength, higher density.|বেশি শক্তি ও ঘনত্ব।
Negative collector|ঋণাত্মক সংগ্রাহক;Copper foil|তামার পাত;Stable at the low operating potential of graphite.|গ্রাফাইটের কম বিভবে স্থিতিশীল।;Nickel foil|নিকেলের পাত;Higher electrical resistance.|বৈদ্যুতিক রোধ বেশি।
Negative electrode|ঋণাত্মক ইলেকট্রোড;Graphite|গ্রাফাইট;Lithium fits between carbon sheets during charging.|চার্জে কার্বন স্তরের ফাঁকে লিথিয়াম ঢোকে।;Si blend|সিলিকন মিশ্রণ;Higher capacity, more swelling.|বেশি চার্জ ধরে, বেশি ফোলে।
Separator|বিভাজক;Microporous PE|সূক্ষ্ম ছিদ্রযুক্ত পলিইথিলিন;Blocks direct electrode contact while wet pores pass ions.|ইলেকট্রোড আলাদা রাখে, ভেজা ছিদ্রে আয়ন চলে।;Ceramic-coated film|সিরামিক প্রলেপ;Improves heat tolerance but adds thickness.|তাপ সহে, পুরুত্ব বাড়ে।
Electrolyte|ইলেকট্রোলাইট;LiPF₆ in carbonates|কার্বনেটে LiPF₆;Carries ions through pores. Shown separately for clarity.|ছিদ্রে থেকে আয়ন পরিবহন করে। বোঝার জন্য আলাদা দেখানো।;Solid electrolyte|কঠিন ইলেকট্রোলাইট;Requires different interfaces and cell design.|সংযোগ ও সেলের নকশা বদলাতে হয়।
Positive electrode|ধনাত্মক ইলেকট্রোড;NMC oxide|এনএমসি অক্সাইড;Accepts lithium ions on discharge.|ডিসচার্জে লিথিয়াম আয়ন নেয়।;LFP;Usually lower specific energy, better thermal stability.|সাধারণত একক ভরে কম শক্তি, তাপে বেশি স্থিতি।
Positive collector|ধনাত্মক সংগ্রাহক;Al foil|অ্যালুমিনিয়ামের পাত;Light foil conducts electrons at the positive electrode.|হালকা পাত ধনাত্মক দিকে ইলেকট্রন বহন করে।;Stainless steel|স্টেইনলেস ইস্পাত;Heavier and more resistive.|ভারী ও বেশি রোধ।
Terminals & cover|টার্মিনাল ও ঢাকনা;Al + Cu terminals|অ্যালুমিনিয়াম ও তামা;Low contact resistance limits heating at the terminals.|সংযোগে কম রোধ তাপ কমায়।;Plated terminals|প্রলেপযুক্ত টার্মিনাল;Surface treatment adds processing cost.|প্রলেপের জন্য খরচ বাড়ে।`,
  );
  add(
    "Sports Technology|ক্রীড়া প্রযুক্তি",
    "Road bicycle|রোড বাইক",
    `Frame|কাঠামো;Carbon fibre / epoxy|কার্বন আঁশ ও ইপক্সি;Fibre direction tunes stiffness along each tube.|আঁশের দিক বদলে নলের দৃঢ়তা নিয়ন্ত্রণ করা যায়।;Al 6061;Costs less but needs different tube sections.|খরচ কমে, নলের মাপ বদলাতে হয়।
Fork|ফর্ক;Al alloy|অ্যালুমিনিয়াম সংকর;A lightweight fork transmits steering and braking forces.|হালকা ফর্ক ঘোরানো ও ব্রেকের ভার বহন করে।;Steel|ইস্পাত;Tough but usually heavier.|ভাঙন সহে, সাধারণত ভারী।
Tyres|টায়ার;Rubber + nylon|রাবার ও নাইলন;Elastic tread grips the road and fabric supports inflation pressure.|স্থিতিস্থাপক রাবার রাস্তা ধরে, বুনন চাপ সামলায়।;Solid polymer|নিরেট পলিমার;Puncture resistant but less compliant.|ফুটো হয় না, ঝাঁকুনি বেশি।
Wheels|চাকা;CFRP + stainless spokes|কার্বন রিম ও ইস্পাতের স্পোক;Stiff rims distribute loads into tensioned spokes.|দৃঢ় রিম টানটান স্পোকে ভার ছড়ায়।;Al rim|অ্যালুমিনিয়াম রিম;Cheaper with a different mass distribution.|কম খরচে ভরের বণ্টন বদলায়।
Drivetrain|চালন ব্যবস্থা;Hardened steel|শক্ত করা ইস্পাত;Hard contact surfaces slow tooth and chain wear.|শক্ত পৃষ্ঠ দাঁত ও চেইনের ক্ষয় কমায়।;Al chainring|অ্যালুমিনিয়াম চেইনরিং;Lower mass but teeth may wear faster.|হালকা, দাঁত দ্রুত ক্ষয় হতে পারে।
Saddle & grips|আসন ও হাতল;Polyurethane foam|পলিইউরেথেন ফোম;Compressible padding distributes contact pressure.|নরম স্তর চাপ ছড়ায়।;Silicone gel|সিলিকন জেল;Conforms well but can add mass.|আকারের সঙ্গে মানায়, ভর বাড়তে পারে।`,
  );
  add(
    "Rocket|রকেট",
    "Rocket|রকেট",
    `Payload fairing|আবরণ;Carbon composite;Directional fibres add stiffness with little mass.|কম ভরে দৃঢ়তা দেয়।;Aluminium;Easier to recycle.|পুনর্ব্যবহার সহজ।
Satellite|স্যাটেলাইট;Gold film;Reflects infrared radiation.|অবলোহিত রশ্মি প্রতিফলিত করে।;Aluminium film;Cheaper with a different reflectance spectrum.|কম দামে ভিন্ন প্রতিফলন।
Stage skin|কাঠামো;Al alloy;Light, stiff shell.|হালকা দৃঢ় কাঠামো।;Steel;More mass.|ভারী।
Tanks|ট্যাংক;Al–Mg alloy;Combines low mass and formability.|হালকা ও গঠনযোগ্য।;Titanium;Stronger but expensive.|শক্তিশালী তবে দামি।
Nozzle bells|নজল;Nickel superalloy;Retains strength at high temperature.|উচ্চ তাপেও শক্তি ধরে।;Refractory alloy;Higher temperature capability but oxidation matters.|তাপ সহে তবে জারণ হয়।
Booster cases|বুস্টার;Steel;High stiffness helps preserve alignment.|দৃঢ়তায় আকার বজায় থাকে।;Al alloy;Lower mass and stiffness.|হালকা ও কম দৃঢ়।`,
  );
  add(
    "Laptop|ল্যাপটপ",
    "Laptop|ল্যাপটপ",
    `Display lid|ঢাকনা;Al alloy;Light, stiff shell.|হালকা দৃঢ় কাঠামো।;Steel;More mass.|ভারী।
Display|পর্দা;Strengthened glass;Surface compression slows crack opening.|পৃষ্ঠের চাপ ফাটল ঠেকায়।;Acrylic;Lighter but scratches easily.|হালকা, আঁচড় পড়ে।
Base|ভিত্তি;Al–Mg alloy;Combines low mass and formability.|হালকা ও গঠনযোগ্য।;Titanium;Stronger but expensive.|শক্তিশালী তবে দামি।
Keys|কী;ABS;Tough and easily moulded.|সহজে ছাঁচে তৈরি হয়।;Polycarbonate;Higher impact resistance at increased cost.|বেশি আঘাত সহে, দাম বেশি।
Cooling tubes|তাপ নল;Copper;Conducts heat and electricity efficiently.|তাপ ও বিদ্যুৎ সহজে চলে।;Aluminium;Lighter but less conductive.|হালকা, পরিবাহিতা কম।
Cell pouches|সেল;Al polymer laminate;Thin pouch blocks moisture.|পাতলা স্তর আর্দ্রতা ঠেকায়।;Steel case;Rigid but heavier.|দৃঢ় তবে ভারী।`,
  );
  add(
    "Speaker|স্পিকার",
    "Speaker|স্পিকার",
    `Cabinet|ক্যাবিনেট;MDF;Damping limits unwanted cabinet vibration.|অনাকাঙ্ক্ষিত কম্পন কমায়।;Plywood;Lighter with directional stiffness.|হালকা, দিকভেদে দৃঢ়তা বদলায়।
Magnet|চুম্বক;Ferrite;A permanent field drives the moving coil.|স্থায়ী ক্ষেত্র কুণ্ডলীর গতিতে সাহায্য করে।;NdFeB;A smaller magnet can provide similar flux.|ছোট আকারেও অনুরূপ ফ্লাক্স।
Voice coil|কুণ্ডলী;Copper;Conducts heat and electricity efficiently.|তাপ ও বিদ্যুৎ সহজে চলে।;Aluminium;Lighter but less conductive.|হালকা, পরিবাহিতা কম।
Basket|ফ্রেম;Steel;High stiffness helps preserve alignment.|দৃঢ়তায় আকার বজায় থাকে।;Al alloy;Lower mass and stiffness.|হালকা ও কম দৃঢ়।
Cone|কোন;Carbon composite;Directional fibres add stiffness with little mass.|কম ভরে দৃঢ়তা দেয়।;Aluminium;Easier to recycle.|পুনর্ব্যবহার সহজ।
Surround|কিনারা;Rubber;Flexes repeatedly with cone motion.|কোনের সাথে বারবার বাঁকে।;Foam;Lower mass but can age faster.|হালকা তবে আয়ু কম হতে পারে।`,
  );
  add(
    "Motor|মোটর",
    "Motor|মোটর",
    `Housing|আবরণ;Al alloy;Light, stiff shell.|হালকা দৃঢ় কাঠামো।;Steel;More mass.|ভারী।
Stator stack|স্টেটর;Electrical steel;Insulated laminations reduce eddy current loss.|স্তরবিন্যাসে ঘূর্ণি প্রবাহ কমে।;Soft magnetic composite;Complex shapes with different losses.|জটিল আকারে ক্ষয়ের পরিমাণ ভিন্ন।
Windings|কুণ্ডলী;Copper;Conducts heat and electricity efficiently.|তাপ ও বিদ্যুৎ সহজে চলে।;Aluminium;Lighter but less conductive.|হালকা, পরিবাহিতা কম।
Rotor cage|রোটর;Al alloy;Light, stiff shell.|হালকা দৃঢ় কাঠামো।;Steel;More mass.|ভারী।
Shaft|শ্যাফট;Steel;High stiffness helps preserve alignment.|দৃঢ়তায় আকার বজায় থাকে।;Al alloy;Lower mass and stiffness.|হালকা ও কম দৃঢ়।
End cover|ঢাকনা;Al–Mg alloy;Combines low mass and formability.|হালকা ও গঠনযোগ্য।;Titanium;Stronger but expensive.|শক্তিশালী তবে দামি।`,
  );
  add(
    "AK-47 rifle|একে-৪৭ রাইফেল",
    "AK-47 rifle|একে-৪৭ রাইফেল",
    `Stock|বাট;Laminated wood;Crossed grain reduces warping.|আড়াআড়ি আঁশে বেঁকে যাওয়া কমে।;Polymer;Less sensitive to moisture.|আর্দ্রতার প্রভাব কম।
Body|কাঠামো;Steel;High stiffness helps preserve alignment.|দৃঢ়তায় আকার বজায় থাকে।;Al alloy;Lower mass and stiffness.|হালকা ও কম দৃঢ়।
Cover|ঢাকনা;Coated steel;A coating slows corrosion on formed sheet.|আবরণ পাতের ক্ষয় কমায়।;Stainless steel;Costs more but resists corrosion.|ক্ষয় সহে, দাম বেশি।
Outer finish|পৃষ্ঠ;Oxide on steel;Dark surface reduces glare.|কালো পৃষ্ঠে ঝলক কমে।;Paint;Thicker barrier that can chip.|মোটা স্তর উঠে যেতে পারে।
Grips|গ্রিপ;Laminated wood;Crossed grain reduces warping.|আড়াআড়ি আঁশে বেঁকে যাওয়া কমে।;Polymer;Less sensitive to moisture.|আর্দ্রতার প্রভাব কম।
Magazine shell|খোলস;Coated steel;A coating slows corrosion on formed sheet.|আবরণ পাতের ক্ষয় কমায়।;Stainless steel;Costs more but resists corrosion.|ক্ষয় সহে, দাম বেশি।`,
  );
  add(
    "Refrigerator|রেফ্রিজারেটর",
    "Refrigerator|রেফ্রিজারেটর",
    `Outer cabinet|আবরণ;Coated steel;A coating slows corrosion on formed sheet.|আবরণ পাতের ক্ষয় কমায়।;Stainless steel;Costs more but resists corrosion.|ক্ষয় সহে, দাম বেশি।
Liner|আস্তরণ;ABS;Tough and easily moulded.|সহজে ছাঁচে তৈরি হয়।;Polycarbonate;Higher impact resistance at increased cost.|বেশি আঘাত সহে, দাম বেশি।
Shelves|তাক;Strengthened glass;Surface compression slows crack opening.|পৃষ্ঠের চাপ ফাটল ঠেকায়।;Acrylic;Lighter but scratches easily.|হালকা, আঁচড় পড়ে।
Doors|দরজা;Stainless steel;Chromium forms a protective surface film.|ক্রোমিয়াম সুরক্ষা স্তর তৈরি করে।;Painted steel;More colour choices but edges may chip.|রঙের বৈচিত্র্য বেশি, কিনারা ক্ষয়ে যায়।
Condenser|কনডেনসার;Copper;Conducts heat and electricity efficiently.|তাপ ও বিদ্যুৎ সহজে চলে।;Aluminium;Lighter but less conductive.|হালকা, পরিবাহিতা কম।
Compressor casing|কম্প্রেসর;Steel;High stiffness helps preserve alignment.|দৃঢ়তায় আকার বজায় থাকে।;Al alloy;Lower mass and stiffness.|হালকা ও কম দৃঢ়।`,
  );
  let viewer;
  window.IHmodule = (A) => {
    const { work, L, S, $, all, btn, tabs, sel, result } = A;
    const retained = viewer && document.querySelector("#mvStudio");
    S.tech ??= 0;
    S.part ??= 0;
    S.mode ??= 0;
    let modes = [
      "Normal View|স্বাভাবিক দৃশ্য",
      "Exploded View|বিচ্ছিন্ন দৃশ্য",
      "X-Ray View|এক্স-রে দৃশ্য",
      "Layer View|স্তরভিত্তিক দৃশ্য",
    ];
    work.innerHTML =
      '<div class="mvBar">' +
      btn("‹", "device", -1) +
      sel(
        "Technology|প্রযুক্তি",
        kit.map((t, i) => String(i + 1).padStart(2, "0") + "  /  " + L(t[0])),
        "tech",
        S.tech,
      ) +
      btn("›", "device", 1) +
      '</div><div class="mvGrid"><section class="mvPanel"><div id="mvStudio"><div class="mvModes">' +
      tabs(modes, "mode", S.mode) +
      '</div><div id="mvTip" hidden></div><div class="mvCaption"></div><div class="mvTools">' +
      btn("−", "zoom", -1) +
      btn("+", "zoom", 1) +
      btn("↺", "reset", 0) +
      '</div></div><div class="mvNote">' +
      L(
        "Drag to rotate · Pinch or scroll to zoom · Tap a part|টেনে ঘোরান · দুই আঙুল বা স্ক্রলে জুম করুন · অংশে চাপ দিন",
      ) +
      '</div><div class="mvParts"></div></section><aside class="panel" id="mvDetail"></aside></div><p class="note">' +
      L(
        "Interactive 3D study models. Layer thickness and small internal parts are enlarged for visibility.|শেখার জন্য তৈরি ইন্টার‍্যাক্টিভ 3D মডেল। বোঝার সুবিধায় পাতলা স্তর ও ভেতরের ছোট অংশ বড় করে দেখানো হয়েছে।",
      ) +
      "</p>";
    if (retained) {
      const placeholder = $("#mvStudio");
      retained
        .querySelector(".mvTools")
        .replaceWith(placeholder.querySelector(".mvTools"));
      retained
        .querySelector(".mvModes")
        .replaceWith(placeholder.querySelector(".mvModes"));
      placeholder.replaceWith(retained);
    }
    const host = $("#mvStudio"),
      tip = $("#mvTip");
    try {
      if (!viewer) viewer = MIViewer(host, tip, (id) => act("part", id));
    } catch (err) {
      console.error(err);
      host.insertAdjacentHTML(
        "beforeend",
        "<p>" +
          L(
            "Enable WebGL 2 and hardware acceleration to view the models.|মডেল দেখতে WebGL 2 ও হার্ডওয়্যার অ্যাক্সেলারেশন চালু করুন।",
          ) +
          "</p>",
      );
    }
    let canvas = host.querySelector("canvas");
    if (canvas) {
      canvas.tabIndex = 0;
      canvas.setAttribute(
        "aria-label",
        L("3D model · rotate with arrow keys|3D মডেল · তীরচিহ্ন দিয়ে ঘোরান"),
      );
      canvas.onkeydown = (e) => {
        if (["ArrowLeft", "ArrowRight"].includes(e.key))
          viewer.rotate(e.key === "ArrowRight" ? 1 : -1);
      };
    }
    for (let [j, t] of [
      "Previous device|আগের যন্ত্র",
      "Next device|পরের যন্ত্র",
      "Zoom out|ছোট করুন",
      "Zoom in|বড় করুন",
      "Reset view|আগের দৃশ্য",
    ].entries()) {
      let b = all("#ih .mvBar>button,#ih .mvTools button")[j];
      b.title = L(t);
      b.setAttribute("aria-label", L(t));
    }
    function update(mark = false, answer = false) {
      const k = S.tech,
        [name, key, parts] = kit[k],
        i = S.part,
        p = parts[i],
        n = parts.length;
      let other = (i + 1) % n;
      while (parts[other][1] === p[1]) other = (other + 1) % n;
      if (!answer) {
        $("#ih [data-s=tech]").selectedIndex = k;
        all("#ih [data-act=mode]").forEach((b, j) =>
          b.setAttribute("aria-pressed", S.mode === j),
        );
        $(".mvCaption").textContent = k < 4 ? L(name) : L(key);
        $(".mvParts").innerHTML =
          '<div class="mvStep">' +
          btn("‹", "step", -1) +
          "<b>" +
          String(i + 1).padStart(2, "0") +
          " / " +
          n +
          "　" +
          L(p[0]) +
          "</b>" +
          btn("›", "step", 1) +
          "</div>" +
          tabs(
            parts.map((a) => a[0]),
            "part",
            i,
          );
        all("#ih [data-act=step]").forEach((b, j) =>
          b.setAttribute(
            "aria-label",
            L(j ? "Next layer|পরের স্তর" : "Previous layer|আগের স্তর"),
          ),
        );
        viewer?.change(
          k,
          S.mode,
          i,
          parts.map((a) => L(a[0]) + " · " + L(a[1])),
          mark,
        );
        all("#ih [data-act=part]").forEach((b, j) => {
          b.title = L(parts[j][0]) + " · " + L(parts[j][1]);
          b.onmouseenter = () => {
            if (S.mode !== 3 || j === i)
              viewer?.show(j, 4, host.clientHeight - 10);
          };
          b.onmouseleave = () => viewer?.close();
        });
      }
      $("#mvDetail").innerHTML =
        "<small>" +
        L(name) +
        " / " +
        (i + 1) +
        "</small><h2>" +
        L(p[0]) +
        "</h2><h3>" +
        L(p[1]) +
        "</h3><p>" +
        L(p[2]) +
        "</p><h3>" +
        L("If we switch to |বিকল্প · ") +
        L(p[3]) +
        "</h3><p>" +
        L(p[4]) +
        "</p>" +
        result(
          L("Which material gives this advantage?|কোন উপাদানে এই সুবিধা?") +
            "<br>" +
            L(p[2]) +
            '<div class="rowI">' +
            [i, other]
              .sort((a, b) => a - b)
              .map((j) => btn(parts[j][1], "answer", j, S.answer === j))
              .join("") +
            "</div>" +
            (S.answer == null
              ? ""
              : L(
                  S.answer === i
                    ? "Correct. |সঠিক। "
                    : "Try again. |আবার চেষ্টা করুন। ",
                ) + L(parts[S.answer][2])),
        ) +
        (k === 0
          ? "<details><summary>" +
            L("Why not ordinary window glass?|সাধারণ জানালার কাচ কেন নয়?") +
            "</summary>" +
            L(
              "Both transmit light. Hardness resists scratches. Ion exchange puts the display surface in compression, making cracks harder to open. Toughness measures resistance to crack growth. A hard screen can still break.|দুটিই স্বচ্ছ। কঠোরতা আঁচড় ঠেকায়। আয়ন বিনিময়ে পৃষ্ঠে সংকোচন তৈরি হয় বলে ফাটল সহজে খোলে না। ফাটল বৃদ্ধি ঠেকানোর ক্ষমতা হলো টাফনেস। শক্ত কাচও ভাঙতে পারে।",
            ) +
            "</details>"
          : "") +
        (k === 2
          ? "<p>" +
            L(
              "Wings need stiffness at low mass. The pressure cabin sees repeated loads. Ordinary steel loses strength in the hot gas stream. Nickel superalloys resist creep, the slow change of shape under sustained load. One alloy cannot optimize all three.|ডানায় কম ভরে দৃঢ়তা, কেবিনে চক্রীয় ভার এবং ব্লেডে তাপজনিত ধীর বিকৃতি সামলাতে হয়। উত্তপ্ত গ্যাসে সাধারণ ইস্পাতের শক্তি কমে। নিকেল সুপারঅ্যালয় দীর্ঘস্থায়ী ভারে ধীর বিকৃতি বা ক্রিপ প্রতিরোধ করে। একই ধাতু সবক্ষেত্রে সেরা নয়।",
            ) +
            "</p>"
          : "");
    }
    function act(a, v) {
      if (a === "zoom") return viewer?.zoom(v > 0 ? 1.21 : 1 / 1.21);
      if (a === "reset") return viewer?.reset();
      if (a === "answer") {
        S.answer = v;
        update(false, true);
        return;
      }
      S.answer = null;
      if (a === "tech" || a === "device") {
        S.tech = a === "tech" ? v : (S.tech + v + kit.length) % kit.length;
        S.mode = 0;
        S.part = 0;
      } else if (a === "step") {
        let n = kit[S.tech][2].length;
        S.part = (S.part + v + n) % n;
        S.mode = 3;
      } else S[a] = v;
      update(a === "part");
    }
    A.act = act;
    update();
  };
})();
