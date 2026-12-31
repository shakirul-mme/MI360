(()=>{
'use strict';
const {sqrt,exp,cos,sin,PI,log10,abs,asin,pow,round,min,max}=Math;
const catalog={};
function add(code,topic,name,art,param,xaxis,yaxis,equation,fn,hint){
 (catalog[code]??=[]).push({topic,name,art,param,xaxis,yaxis,equation,fn,hint})
}
const time=(n,u='s')=>['Time|সময়',u,0,n,n/100],length=['Length|দৈর্ঘ্য','m',0,2,.02],temp=['Temperature|তাপমাত্রা','K',300,1200,10],diam=['Diameter|ব্যাস','nm',10,100,1],mass=['Feed|কাঁচামাল','kg',0,100,1],current=['Current|কারেন্ট','A',0,10,.1],area=['Area|ক্ষেত্রফল','cm²',0,100,1],heat=['Temperature rise|তাপমাত্রা বৃদ্ধি','°C',0,200,2],thick=['Thickness|পুরুত্ব','mm',1,10,.1],den=['Density|ঘনত্ব','g/cm³',2,8,.1],volt=['Voltage|ভোল্টেজ','V',0,5,.05],load=['Force|বল','kN',0,10,.1],flow=['Rate|হার','kg/min',1,5,.1];
const bond=(x,p)=>p*((1-exp(-2*(x-2.5)))**2-1);
add(111,2,'An atomic bond|পরমাণুর বন্ধন','atoms',['Bond energy|বন্ধন শক্তি','eV',1,5,.1],['Separation|দূরত্ব','Å',2,4,.02],['Energy|শক্তি','eV',-5,10],'U = D[(1 − exp(−2(r − 2.5)))² − 1]',bond,'Move the atoms to 2.5 Å. Increasing D deepens the energy well without moving its minimum.|দূরত্ব ২.৫ Å করো। D বাড়ালে শক্তির সর্বনিম্ন মান কমে, কিন্তু সেই দূরত্ব একই থাকে।')
add(111,3,'Vacancies in a crystal|স্ফটিকে শূন্যস্থান','vac',['Formation energy|গঠন শক্তি','eV',.5,1.5,.01],temp,['log₁₀ fraction|ভগ্নাংশের log₁₀','',-26,0],'log₁₀ c = −Q / (kBT ln 10)',(x,p)=>-p/(8.617333e-5*x*Math.LN10),'Heat the lattice. A rise of one on this scale means ten times as many vacancies. Empty sites are exaggerated. Entropy prefactor = 1.|তাপ বাড়াও। এই স্কেলে এক ধাপ ওপরে মানে দশ গুণ বেশি শূন্যস্থান। বোঝাতে ফাঁকা স্থান বড় করে দেখানো হয়েছে। গুণক ১।')
add(111,6,'Grain boundaries|দানার সীমানা','grain',['k','MPa·√m',.2,.6,.01],['Grain size|দানার আকার','µm',4,100,1],['Yield stress|স্থায়ী বিকৃতি শুরুর পীড়ন','MPa',0,400],'σᵧ = 80 MPa + k / √d  (d in m)',(x,p)=>80+1000*p/sqrt(x),'Make the grains smaller. More boundaries obstruct slip, raising the yield stress in this size range.|দানা ছোট করো। এই সীমায় বেশি সীমানা স্লিপে বাধা দেয়, তাই স্থায়ী বিকৃতি শুরু করতে বেশি পীড়ন লাগে।')
add(121,5,'Bragg reflection|ব্র্যাগ প্রতিফলন','bragg',['Wavelength|তরঙ্গদৈর্ঘ্য','nm',.1,.2,.002],['Plane spacing|তল ব্যবধান','nm',.12,.36,.002],['Angle|কোণ','°',0,60],'2d sin θ = λ  ·  n = 1',(x,p)=>asin(p/(2*x))*180/PI,'Spread the planes apart. The first reflection requires a smaller angle to the plane. The detector reads 2θ.|তলগুলোর ব্যবধান বাড়াও। প্রথম প্রতিফলনের জন্য তলের সঙ্গে ছোট কোণ লাগে। ডিটেক্টরে দেখা যায় 2θ।')
add(121,1,'Inside a cubic cell|ঘনক কোষের ভেতর','cell',['Molar mass|মোলার ভর','g/mol',30,70,1],['Cell edge|বাহু','nm',.3,.5,.002],['Density|ঘনত্ব','g/cm³',0,18],'ρ = 4M / (Nₐ a³)  ·  FCC',(x,p)=>4*p/(602.214*x**3),'Expand a conventional FCC cell. The same four atoms now share more volume, so density falls.|FCC কোষ বড় করো। একই চারটি পরমাণু বেশি আয়তনে ছড়িয়ে পড়ায় ঘনত্ব কমে।')
add(211,3,'When does ΔG change sign?|কখন ΔG-এর চিহ্ন বদলায়?','balance',['ΔS','J/(mol·K)',60,140,1],temp,['ΔG','kJ/mol',-90,70],'ΔG = ΔH − TΔS  ·  ΔH = 80 kJ/mol',(x,p)=>80-x*p/1000,'Compare ΔH in gold with TΔS in green. When green wins, ΔG is negative. This says nothing about reaction speed. Assume constant ΔH and ΔS.|সোনালি ΔH ও সবুজ TΔS তুলনা করো। সবুজ বড় হলে ΔG ঋণাত্মক। এতে বিক্রিয়ার গতি জানা যায় না। ΔH ও ΔS ধ্রুব।')
add(211,2,'Heating a solid|কঠিন বস্তুতে তাপ','heat',['Heat capacity|তাপধারণ ক্ষমতা','J/K',10,50,1],heat,['Heat|তাপ','kJ',0,10],'Q = C ΔT',(x,p)=>p*x/1000,'Double the heat capacity. The same temperature rise needs twice the heat if no phase change occurs.|তাপধারণ ক্ষমতা দ্বিগুণ করো। দশা না বদলালে একই তাপমাত্রা বৃদ্ধির জন্য দ্বিগুণ তাপ লাগে।')
add(223,5,'Tracer diffusion|কণার বিস্তার','cloud',['Diffusivity|ব্যাপন সহগ','µm²/s',1,9,.1],time(50),['RMS distance|গড় বর্গদূরত্বের বর্গমূল','µm',0,30],'ℓ = √(2Dt)',(x,p)=>sqrt(2*p*x),'Watch a narrow band spread in one dimension. Four times the time doubles its RMS distance. D is constant.|একটি সরু স্তর কীভাবে ছড়ায় দেখো। একই D-তে সময় চার গুণ হলে একমাত্রায় গড় বর্গদূরত্বের বর্গমূল দ্বিগুণ হয়।')
add(223,6,'Nucleation & solidification|স্ফটিকের সূচনা ও কঠিনীভবন','front',['Rate constant k|হারের ধ্রুবক k','s⁻¹',.09,.21,.01],['Time|সময়','s',0,20,.05],['Solid fraction|কঠিন অংশ','%',0,100],'X = 1 − exp[−(kt)³]',(t,k)=>100*(1-exp(-((k*t)**3))),'Press Play. Silver nuclei grow into branching crystals. Where their arms meet, grains form a boundary. Increase k to reach the same fraction sooner. Idealized isothermal Avrami kinetics, n = 3. The surface is illustrative.|চালু করলে গলিত ধাতুতে রুপালি স্ফটিকের সূচনা দেখবেন। শাখাগুলো বাড়তে বাড়তে পরস্পরের মুখোমুখি হলে দানার সীমানা তৈরি হয়। k বাড়ালে একই পরিমাণ ধাতু জমতে কম সময় লাগে। এটি স্থির তাপমাত্রায় অ্যাভ্রামি মডেলের একটি উদাহরণ, n = ৩।')
add(225,1,'Push or pull?|চাপ না টান?','rod',['Elastic modulus|স্থিতিস্থাপক গুণাঙ্ক','GPa',50,200,5],['Strain|বিকৃতি','%',-.1,.1,.002],['Stress|পীড়ন','MPa',-200,200],'σ = E ε',(x,p)=>x*p*10,'Cross zero to switch from compression to tension. A stiffer sample needs more stress for the same strain. Shape change is magnified, elastic regime only.|শূন্য পেরিয়ে চাপ থেকে টানে যাও। একই বিকৃতির জন্য বেশি দৃঢ় নমুনায় বেশি পীড়ন লাগে। শুধু স্থিতিস্থাপক অঞ্চলের পরিবর্তন বড় করে দেখানো হয়েছে।')
add(225,5,'A sharp crack|তীক্ষ্ণ ফাটল','crack',['Stress|পীড়ন','MPa',40,160,2],['Half crack length|ফাটলের অর্ধদৈর্ঘ্য','mm',0,10,.1],['KⅠ','MPa√m',0,30],'KⅠ = σ √(πa)',(x,p)=>p*sqrt(PI*x/1000),'Double the half-length of a central crack. K rises by √2 at fixed stress. Wide plate, linear elasticity, no fracture threshold assumed.|মাঝের ফাটলের অর্ধদৈর্ঘ্য দ্বিগুণ করো। একই পীড়নে K বাড়ে √২ গুণ। প্রশস্ত পাত ও রৈখিক স্থিতিস্থাপকতা ধরা হয়েছে।')
add(311,4,'Cooling a casting|ঢালাই ঠান্ডা হওয়া','mould',['Mould constant|ছাঁচ ধ্রুবক','min/cm²',1,4,.1],['V/A','cm',0,3,.03],['Freezing time|জমাট বাঁধার সময়','min',0,36],'t = B (V/A)²',(x,p)=>p*x*x,'Double the casting modulus V/A. The casting takes four times as long to freeze in this Chvorinov model.|আয়তন ও শীতল পৃষ্ঠের অনুপাত দ্বিগুণ করো। এই মডেলে জমাট বাঁধতে চার গুণ সময় লাগে।')
add(311,5,'Filling a mould|ছাঁচে ধাতু ঢালা','tank',['Flow|প্রবাহ','L/s',.2,1,.02],time(10),['Fill volume|ভরা আয়তন','L',0,10],'V = q t',(x,p)=>p*x,'Fill a 10 L cavity. Compare slow and fast pouring at five seconds. Assume steady flow with no leakage.|১০ লিটারের ছাঁচে ৫ সেকেন্ড ধরে ধীরে ও দ্রুত ঢালার ফল তুলনা করো। প্রবাহ ধ্রুব, কোনো ক্ষরণ নেই।')
add(313,2,'Lattice waves|স্ফটিকের কম্পন','wave',['Wave speed|তরঙ্গের বেগ','km/s',2,6,.1],['Frequency|কম্পাঙ্ক','GHz',1,10,.1],['Wavelength|তরঙ্গদৈর্ঘ্য','µm',0,6],'λ = v / f',(x,p)=>p/x,'Raise the frequency. Wave crests move closer together at fixed sound speed. Long-wavelength acoustic approximation.|বেগ একই রেখে কম্পাঙ্ক বাড়াও। তরঙ্গের চূড়াগুলো কাছে আসে। এটি দীর্ঘ তরঙ্গের ধ্বনিক মডেল।')
add(313,3,'Current in a metal|ধাতুতে তড়িৎপ্রবাহ','wire',['Resistance|রোধ','Ω',1,5,.05],volt,['Current|কারেন্ট','A',0,5],'I = V / R',(x,p)=>x/p,'Raise the resistance at fixed voltage. Less charge passes each second. The wire stays at constant temperature.|ভোল্টেজ একই রেখে রোধ বাড়াও। প্রতি সেকেন্ডে কম চার্জ যায়। তারের তাপমাত্রা ধ্রুব।')
add(315,4,'Oxide growth|অক্সাইডের বৃদ্ধি','film',['kₚ','µm²/h',1,9,.1],time(16,'h'),['Oxide|অক্সাইড','µm',0,12],'x² = kₚ t',(x,p)=>sqrt(x*p),'Watch the oxide thicken. Diffusion through an intact layer slows further growth. Initial thickness is zero.|অক্সাইড পুরু হলে অক্ষত স্তর পেরিয়ে ব্যাপন ধীর হয়। শুরুতে পুরুত্ব শূন্য।')
catalog[317]=new Array(1);
add(317,1,'Pores in a ceramic|সিরামিকে ছিদ্র','pores',['Solid density|কঠিন অংশের ঘনত্ব','g/cm³',2,6,.1],['Porosity|ছিদ্রের পরিমাণ','%',0,50,1],['Bulk density|বাল্ক ঘনত্ব','g/cm³',0,6],'ρ = ρₛ (1 − P)',(x,p)=>p*(1-x/100),'Increase the pore fraction without changing outer volume. Air adds almost no mass, so bulk density falls.|বাইরের আয়তন একই রেখে ছিদ্র বাড়াও। বাতাসের ভর নগণ্য, তাই মোট ঘনত্ব কমে।')
add(323,4,'Carburising steel|ইস্পাতে কার্বন প্রবেশ','case',['Diffusivity|ব্যাপন সহগ','µm²/s',5,25,.5],time(4,'h'),['Length scale|ব্যাপন দূরত্ব','mm',0,1.2],'ℓ = 2√(Dt)',(x,p)=>2*sqrt(p*x*3600)/1000,'Compare one and four hours. Carbon penetrates farther, but this diffusion length is not a measured hardness depth.|এক ও চার ঘণ্টার ফল তুলনা করো। কার্বন গভীরে যায়। এই দূরত্ব থেকে সরাসরি শক্ত স্তরের গভীরতা জানা যায় না।')
add(323,1,'Cold rolling|ঠান্ডা অবস্থায় রোলিং','roll',['Entry thickness|প্রাথমিক পুরুত্ব','mm',2,10,.1],['Reduction|হ্রাস','%',0,60,1],['Exit thickness|শেষ পুরুত্ব','mm',0,10],'h₁ = h₀ (1 − r)',(x,p)=>p*(1-x/100),'Narrow the roll gap. A 50% reduction halves thickness. Width spread and elastic recovery are ignored.|রোলের ফাঁক কমাও। ৫০% হ্রাসে পুরুত্ব অর্ধেক হয়। প্রস্থের পরিবর্তন ও স্থিতিস্থাপক প্রত্যাবর্তন বাদ।')
add(327,3,'Uniform corrosion|সমান ক্ষয়','loss',['Loss rate|ক্ষয়ের হার','mm/y',.1,.5,.01],time(10,'y'),['Wall left|অবশিষ্ট দেয়াল','mm',0,5],'h = 5 mm − rt',(x,p)=>5-p*x,'Watch one side of a plate recede. A local pit could penetrate earlier than this uniform model suggests.|পাতের এক পাশ ক্ষয়ে যাচ্ছে। স্থানীয় গর্ত হলে এই সমান ক্ষয়ের হিসাবের আগেই ফুটো হতে পারে।')
catalog[329]=new Array(1);
add(329,4,'Cooling in air|বাতাসে শীতল হওয়া','cool',['Time constant|সময় ধ্রুবক','s',10,60,1],time(120),['Temperature|তাপমাত্রা','°C',0,100],'T = 20 + 80 exp(−t/τ)',(x,p)=>20+80*exp(-x/p),'A small object cools fastest at first. Increase τ to slow cooling. Internal temperature is uniform.|ছোট বস্তু প্রথমে দ্রুত ঠান্ডা হয়। τ বাড়ালে ধীর হয়। ভেতরের তাপমাত্রা সর্বত্র সমান ধরা হয়েছে।')
add(413,3,'Arc heat input|আর্কের তাপ','arc',['Power|ক্ষমতা','kW',1,5,.1],['Travel speed|চলার বেগ','mm/s',2,12,.1],['Heat input|তাপ','kJ/mm',0,2],'H = 0.8 P / v',(x,p)=>.8*p/x,'Move the arc faster. Less energy goes into each millimetre. Efficiency is fixed at 80%. Glow indicates energy, not pool dimensions.|আর্ক দ্রুত চালাও। প্রতি মিলিমিটারে কম শক্তি যায়। দক্ষতা ৮০%। আলো শক্তির ইঙ্গিত দেয়, গলিত অংশের মাপ নয়।')
add(413,8,'Fillet weld throat|ফিলেট জোড়ের গলা','weld',['Weld length|জোড়ের দৈর্ঘ্য','mm',20,100,2],['Leg size|বাহু','mm',1,10,.1],['Throat area|গলার ক্ষেত্রফল','mm²',0,710],'A = L z / √2',(x,p)=>x*p/sqrt(2),'Trace the shortest path from root to face. An equal-leg triangular fillet has a throat about 71% of its leg. Geometry only.|মূল থেকে তল পর্যন্ত ক্ষুদ্রতম পথ দেখো। সমান বাহুর ত্রিভুজে গলার মাপ বাহুর প্রায় ৭১%। এটি শুধু জ্যামিতি।')
add(415,2,'Pair interaction|দুই কণার মিথস্ক্রিয়া','atoms',['ε','eV',.1,.5,.01],['r/σ','',.95,2,.01],['Potential|বিভব','eV',-.5,1],'U = 4ε [(σ/r)¹² − (σ/r)⁶]',(x,p)=>4*p*(x**-12-x**-6),'Start near r/σ = 1.12. Push closer to see repulsion. This Lennard-Jones pair is an idealised interaction.|r/σ প্রায় ১.১২ থেকে শুরু করো। আরও কাছে আনলে বিকর্ষণ দেখবে। এটি আদর্শ লেনার্ড–জোন্স মডেল।')
add(461,1,'Sunlight to power|আলো থেকে বিদ্যুৎ','solar',['Efficiency|দক্ষতা','%',10,25,.5],['Irradiance|আলোক শক্তি প্রবাহ','W/m²',0,1000,10],['Output|ক্ষমতা','W',0,250],'P = η G A  ·  A = 1 m²',(x,p)=>x*p/100,'Absorbed photons above the band gap create electron-hole pairs. The junction separates carriers. Increase sunlight on a one-square-metre panel. The output doubles when irradiance doubles at constant efficiency.|ব্যান্ড গ্যাপের বেশি শক্তির ফোটন শোষিত হলে ইলেকট্রন ও হোল তৈরি হয়। সংযোগস্থলের বৈদ্যুতিক ক্ষেত্র এদের আলাদা করে। এক বর্গমিটার প্যানেলে আলো বাড়াও। দক্ষতা স্থির থাকলে আলোর তীব্রতা দ্বিগুণ করলে ক্ষমতাও দ্বিগুণ হয়।')
add(463,1,'Nanoparticle surface|ন্যানোকণার পৃষ্ঠ','nano',den,diam,['Specific area|নির্দিষ্ট ক্ষেত্রফল','m²/g',0,300],'S = 6000 / (ρ d)',(x,p)=>6000/(p*x),'Compare equal masses of smaller and larger solid spheres. Smaller particles expose more surface per gram. No aggregation.|সমান ভরের ছোট ও বড় গোলক তুলনা করো। ছোট কণায় প্রতি গ্রামে বেশি পৃষ্ঠ পাওয়া যায়। কণা জোট বাঁধেনি।')
add(463,4,'A shell around a core|কণার চারপাশে আবরণ','shell',['Core diameter|কেন্দ্রের ব্যাস','nm',10,50,1],['Shell thickness|আবরণের পুরুত্ব','nm',0,15,.25],['Outer diameter|বাইরের ব্যাস','nm',0,80],'D = d + 2h',(x,p)=>p+2*x,'Add a uniform surface layer. One extra nanometre on each side increases diameter by two. Geometry alone cannot establish compatibility.|চারপাশে সমান আবরণ দাও। দুই পাশে ১ ন্যানোমিটার করে বাড়লে ব্যাস বাড়ে ২। শুধু আকার দেখে জৈব সামঞ্জস্য জানা যায় না।')
catalog[465]=new Array(1);
add(465,5,'Film growth by cycles|চক্রে ফিল্ম বৃদ্ধি','layers',['Growth per cycle|প্রতি চক্রে বৃদ্ধি','nm',.05,.2,.005],['Cycles|চক্র','',0,100,1],['Thickness|পুরুত্ব','nm',0,20],'h = N g',(x,p)=>x*p,'Count deposition cycles. Saturated cycles add a repeatable thickness after nucleation. Colour bands group several cycles.|চক্র গুনে দেখো। নিউক্লিয়েশনের পরে সম্পূর্ণ চক্রে একই পুরুত্ব যোগ হয়। এক রঙের স্তর কয়েকটি চক্র বোঝায়।')
catalog[423]=new Array(1);
add(423,6,'Powder compaction|গুঁড়া চাপ দিয়ে গড়া','press',['Mass|ভর','g',10,40,1],['Height|উচ্চতা','cm',1,5,.05],['Density|ঘনত্ব','g/cm³',0,4],'ρ = m / (A h)  ·  A = 10 cm²',(x,p)=>p/(10*x),'Lower the punch to reduce height. The powder occupies less volume at the same mass. Geometry only, no pressure law.|পাঞ্চ নামিয়ে উচ্চতা কমাও। একই ভরের গুঁড়া কম জায়গা নেয়। এখানে চাপের সমীকরণ ব্যবহার করা হয়নি।')
add(225,2,'Yield to necking|স্থায়ী বিকৃতি থেকে সরু হয়ে যাওয়া','neck',['Yield stress|স্থায়ী বিকৃতি শুরুর পীড়ন','MPa',150,350,5],['Strain|বিকৃতি','%',0,25,.1],['Stress|পীড়ন','MPa',0,600],'σ = F / A₀  ·  E = 200 GPa',(x,p)=>x<=p/2000?2000*x:x<=15?p+200*sqrt((x-p/2000)/(15-p/2000)):p+200-14*(x-15),'Pull past yield. After 15% strain this illustrative specimen narrows locally. Engineering stress falls as the load drops. The curve ends just before rupture.|ইয়িল্ডের পরও টানো। এই উদাহরণে ১৫% বিকৃতির পর মাঝখান সরু হয়। বল কমলে প্রাথমিক ক্ষেত্রফল দিয়ে মাপা পীড়নও কমে। রেখা ভাঙার ঠিক আগে শেষ হয়।')
const G='#f3bf77',M='#70e1cf',H='#ff937c',W='#fff3de',D='#24121e',S='#846476',V='#b69bee',B='#78b9f1';
const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const rect=(x,y,w,h,c,r=3,o=1)=>'<rect x="'+x+'" y="'+y+'" width="'+max(0,w)+'" height="'+max(0,h)+'" rx="'+r+'" fill="'+c+'" opacity="'+o+'"/>',
dot=(x,y,r,c,o=1)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" opacity="'+o+'"/>',
path=(d,c,w=2,fill='none',dash='')=>'<path d="'+d+'" fill="'+fill+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="'+dash+'"/>',
ln=(x,y,a,b,c,w=2,d='')=>path('M'+x+' '+y+'L'+a+' '+b,c,w,'none',d),
label=(x,y,t,c=W,align='middle',s=12)=>'<text x="'+x+'" y="'+y+'" font-size="'+s+'" text-anchor="'+align+'" fill="'+c+'">'+t+'</text>',
arrow=(x,y,a,b,c=G,w=2)=>{let t=Math.atan2(b-y,a-x);return ln(x,y,a,b,c,w)+many(2,i=>ln(a,b,a-8*cos(t-.5+i),b-8*sin(t-.5+i),c,w))},
ball=(x,y,r,c)=>dot(x,y,r+4,c,.1)+dot(x,y,r,c)+dot(x-r*.3,y-r*.35,r*.32,W,.4),
metal=(x,y,w,h,c=V)=>rect(x,y,w,h,c,2,.78)+rect(x,y,w,h*.18,W,2,.3)+rect(x,y+.8*h,w,.2*h,D,1,.22),
grid=(nx,ny,f)=>many(nx*ny,i=>f(i%nx,Math.floor(i/nx),i)),
box=(x,y,w,h,c=S)=>path('M'+x+' '+y+'h'+w+'v'+h+'h-'+w+'Z',c,1.3,'none','4 4'),
dim=(x,a,y)=>ln(x,y,a,y,W,1)+ln(x,y-5,x,y+5,W,1)+ln(a,y-5,a,y+5,W,1),
tray=(x,y,w,h)=>path('M'+x+' '+y+'v'+h+'h'+w+'v-'+h,S,4),
ins=(v,axis)=>(v-axis[2])/(axis[3]-axis[2]);
function art(m,x,p,v){
 let u=ins(x,m.xaxis),a=ins(v,m.yaxis),b=ins(p,m.param),h=110*a,w=220*a,z=m.art;
 const beads=(n,y,c)=>many(n,i=>ball(43+((i*29+u*230)%234),y,4,c));
 const heatDots=()=>many(9,i=>dot(70+i*22,76+14*sin(i*2.5+u*8),3+4*a,H,.35+.6*a));
 switch(z){
 case 'atoms':{let d=38+u*76;return ln(160-d,80,160+d,80,G,1+b*5,'5 5')+ball(160-d,80,23,B)+ball(160+d,80,23,M)+dim(160-d,160+d,123)+label(160,145,'r')}
 case 'vac':return grid(10,5,(i,j,k)=>{let X=43+i*26,Y=34+24*j;return ((k*17+23)%50)<12*a**5?dot(X,Y,9,H)+dot(X,Y,7,D):ball(X+u*3*sin(k+u*23),Y+u*3*cos(k-u*19),7,M)})
 case 'grain':{let d=18+46*u;return '<svg x="30" y="20" width="260" height="120" viewBox="0 0 260 120" style="overflow:hidden!important;clip-path:inset(0)">'+grid(Math.ceil(260/d)+2,Math.ceil(120/d)+1,(i,j)=>{let X=i*d-j%2*d/2,Y=j*d*.85;return path('M'+X+' '+(Y-d*.57)+'l'+(d/2)+' '+d*.285+'v'+d*.57+'l-'+d/2+' '+d*.285+'l-'+d/2+' -'+d*.285+'v-'+d*.57+'Z',G,.6+b*1.6,[S,D,'#54374b'][i%3])+ln(X-d*.27,Y+4,X+d*.27,Y-4,M,1)})+'</svg>'}
 case 'bragg':{let r=v*PI/180,t=112*cos(r),s=112*sin(r);return many(3,j=>many(11,i=>ball(35+25*i,96+j*(12+14*u),4,M)))+arrow(160-t,96-s,160,96)+arrow(160,96,160+t,96-s)+label(214,91,'θ',G)}
 case 'cell':{let d=65+u*45,X=145-d/2,Y=90-d/2;return many(2,i=>{let l=X+30*i,t=Y-22*i;return box(l,t,d,d,M)+grid(2,2,(j,k)=>ln(X+d*j,Y+d*k,X+d*j+30,Y+d*k-22,S,1)+ball(l+d*j,t+d*k,5+2*b,G))+ball(l+d/2,t+d/2,7,M)})+ball(X+15,Y+d/2-11,6,M)+ball(X+15+d/2,Y-11,6,M)+ball(X+d+15,Y+d/2-11,6,M)+ball(X+15+d/2,Y+d-11,6,M)}
 case 'balance':return ln(40,134,280,134,S)+metal(73,84,66,50,G)+metal(181,134-x*p/1600,66,x*p/1600,M)+label(106,151,'ΔH')+label(214,151,'TΔS')+ln(42,84,278,84,W,1,'3 4')
 case 'heat':case 'cool':return metal(53,52,172,66,B)+rect(53,52,172,66,H,3,z==='heat'?u:a)+grid(7,3,(i,j,k)=>dot(66+24*i+3*a*sin(k+20*u),64+21*j+3*a*cos(k+20*u),4,W,.8))+rect(250,19,15,117,S,8)+rect(253,131-h,9,h,H,5)+dot(257,135,12,H)
 case 'cloud':return many(76,i=>dot(160+59*a*(sin(9*i)+cos(2*i)),23+(i*39)%112,3.3,i%4?M:G,.8))+ln(160,13,160,148,W,1,'3 5')+dim(160,160+59*a,146)
 case 'front':{
 const f=art.section127??=grains127(241,131,14)
 const c=document.createElement('canvas');c.width=241;c.height=131
 const ctx=c.getContext('2d'),im=ctx.createImageData(241,131)
 for(let j=0;j<f.rank.length;j++){const solid=f.rank[j]<a,r=f.noise[j]*19+(solid?f.boundary[j]*78+(f.grain[j]*27)%45:0)
 im.data.set(solid?[75+r,80+r,90+r,255]:[251+r,104+r,18+r,255],4*j)}
 ctx.putImageData(im,0,0)
 return '<image x="15" y="2" width="290" height="156" href="'+c.toDataURL()+'"/>'}
 case 'case':return rect(42,34,236,94,z==='case'?S:H)+metal(25,26,16,110,B)+rect(42,34,236*a,94,M,1,.85)+grid(16,6,(i,j)=>dot(49+i*14.6,44+j*14,3,(i+.5)/16<a?D:W,.48))+ln(42+236*a,24,42+236*a,136,G,3)
 case 'rod':{let f=x*10,l=75+36*f,r=19-6*f;return box(85,61,150,38)+metal(160-l,80-r,l*2,r*2,M)+many(2,i=>{let j=i*2-1,X=160+j*l;return metal(X-9,46,18,68,G)+(f?arrow(f>0?X:X+36*j,80,f>0?X+36*j:X,80,H,2+b*2):'')})}
 case 'neck':{
 let l=73+u*37,r=24/sqrt(1+x/100),n=max(0,x-15)*1.55;
 return box(87,56,146,48)+path('M'+(160-l)+' '+(80-r)+'H115 Q160 '+(80-r+2*n)+' 205 '+(80-r)+'H'+(160+l)+'V'+(80+r)+'H205 Q160 '+(80+r-2*n)+' 115 '+(80+r)+'H'+(160-l)+'Z',M,1,M)+many(2,i=>{let j=i*2-1,X=160+j*l;return metal(X-8,42,16,76,G)+arrow(X,80,X+j*(9+29*a),80,H,3)})+dim(160-l,160+l,133)}
 case 'crack':{
  const stretch=6*b+13*a,top=48-stretch,left=38+stretch*.42;
  return box(38,48,244,64)+metal(left,top,320-2*left,160-2*top,B)+many(9,i=>ln(62+24*i,top+3,62+24*i,157-top,'#ffffff33',.6))+path('M'+(160-97*u)+' 80Q160 '+(80-28*a)+' '+(160+97*u)+' 80Q160 '+(80+28*a)+' '+(160-97*u)+' 80',D,1.3,D)+many(4,i=>arrow(70+i*60,top-3,70+i*60,top-17-8*b,G)+arrow(70+i*60,163-top,70+i*60,177-top+8*b,G))
 }
 case 'mould':{let d=104*u;return rect(64,12,192,136,S)+rect(160-d/2,80-d/2,d,d,H,1)+many(4,i=>arrow(160+d*.5*cos(i*PI/2),80+d*.5*sin(i*PI/2),160+64*cos(i*PI/2),80+64*sin(i*PI/2),G,3-2*b))}
 case 'tank':return tray(63,26,194,111)+rect(66,135-h,188,h,H,0)+rect(105,11,4+b*9,124-h,G)+metal(36,6,85,14)
 case 'wave':return ln(30,80,290,80,S,1,'3 5')+path('M'+many(261,i=>(30+i)+' '+(80-34*sin(i*.028/v))+' '),M,2)+many(21,i=>ball(30+i*13,80-34*sin(i*13*.028/v),4,G))
 case 'wire':return metal(34,62,252,36,S)+beads(8,80,M)+arrow(50,42,51+w,42,G)+label(160,127,'I')
 case 'film':case 'deposit':case 'layers':return metal(46,125,228,20)+rect(46,125-h*.8,228,h*.8,M,1,.7)+many(10,i=>z==='layers'?ln(46,125-i*h*.08,274,125-i*h*.08,D,1):dot(62+i*21,18+(i*13+90*u)%(107-h*.8),4,z==='film'?H:G))+dim(46,274,151)
 case 'capacitor':return metal(38,32,128,14,G)+metal(166-128*u,114,128,14,M)+rect(38,46,256,68,V,1,.15+b*.45)+many(8,i=>(i+.5)/8<u?arrow(158-i*16,54,158-i*16,105,G):'')
 case 'pores':return metal(40,20,240,120,M)+grid(8,4,(i,j)=>dot(55+30*i,35+30*j,sqrt(900*x/100/PI),D))+rect(40,146,w,4,G)
 case 'fibres':return rect(40,25,240,110,S)+many(10,i=>rect(40,26+i*11,240,x*.11,M,0,.58+.42*b))+arrow(40,80,10,80)+arrow(280,80,310,80)
 case 'chain':return many(x,i=>{let X=43+26*(Math.floor(i/10)%2?9-i%10:i%10),Y=35+40*Math.floor(i/10)+6*(i%2);return (i?ln(X,Y,X+(i%10?Math.floor(i/10)%2?26:-26:0),Y-(i%10?0:40)+(i%2?-6:6),G,3):'')+ball(X,Y,7+3*b,M)})
 case 'roll':{let t=4*p,r=4*v;return path('M20 '+(80-t)+'H120L170 '+(80-r)+'H300v'+2*r+'H170L120 '+(80+t)+'H20Z',M,1,M)+many(2,i=>{let y=80+(2*i-1)*(r+19);return ball(170,y,19,G)+ln(170,y,170+16*cos(12*u),y+16*sin(12*u)*(2*i-1),D,3)})+arrow(229,22,290,22)}
 case 'ore':return tray(26,39,92,87)+tray(202,39,92,87)+grid(6,6,(i,j,k)=>k<round(u*36)?ball(37+i*14,115-j*13,5,k%3?S:G):'')+arrow(130,80,190,80)+metal(206,123-80*a,84,80*a,M)+label(70,146,'m₀')+label(247,146,'m')
 case 'slab':return tray(34,12,76,68)+rect(38,24,68,53,H)+path('M72 70V92Q72 119 99 119H'+(99+190*a),G,21)+many(8,i=>ball(102+i*26,139,8,S))+arrow(144,82,215+b*58,82)
 case 'loss':case 'anode':case 'copper':{let t=z==='anode'?1-a:a;return rect(36,16,248,127,B,4,.18)+box(48,27,224,105)+metal(48,132-100*t,224,100*t,z==='copper'?H:M)+many(13,i=>dot(60+i*16,19+(i*21+u*60)%(110-100*t),3,G))}
 case 'wall':case 'rays':{let d=150*x/m.xaxis[3];return rect(160-d/2,19,d,122,V,1,.62)+metal(21,22,14,116,H)+metal(285,22,14,116,B)+many(6,i=>ln(35,35+i*18,160-d/2,35+i*18,G,2)+arrow(160-d/2,35+i*18,279,35+i*18,M,.2+3.5*a))}
 case 'probe':return metal(32,99,256,28,M)+path('M54 99V16H266V99',G,2)+path('M104 99V54H216V99',B,2)+ball(160,54,22,S)+label(160,59,'V')+arrow(72,16,90+u*138,16,G,3)+rect(100,136,120*a,5,B)
 case 'peak':{let t=(x-40)*.0174533+1.22173;return metal(87,124,146,15)+ln(32,77,160,124,G,3)+path('M160 6Q265 6 297 98',S,1)+ln(160,124,160+125*sin(t),124-125*cos(t),M,1+5*a)+ball(160+125*sin(t),124-125*cos(t),8+7*a,M)}
 case 'arc':{let X=58+u*204;return metal(24,102,272,29)+metal(X-9,16,18,56)+path('M'+X+' 72l-6 10 12 6 -6 14',G,3)+ln(30,105,X,105,H,3+14*a)+dot(X,95,10+22*a,H,.36)+dot(X,98,5+9*a,W)}
 case 'weld':{let t=x*10;return metal(70,14,21,121)+metal(70,126,196,17)+path('M91 126v-'+t+'l'+t+' '+t+'Z',G,1,G)+ln(91,126,91+t/2,126-t/2,D,3)+dim(91,91+t,151)+rect(250,120-p,8,p,M)}
 case 'step':return ln(35,80,285,80,S)+many(x+1,i=>dot(35+i*p*250/150,80,2.2,G))+ball(35+250*a,80,10,M)+dim(35,35+250*a,115)
 case 'solar':return ball(60,35,10+14*u,G)+many(6,i=>arrow(87+i*26,32,114+i*26,81,G,.3+3*u))+grid(8,2,(i,j)=>rect(53+i*27,90+j*20,25,18,B,1,.75))+rect(53,139,215*a,6,M)
 case 'battery':return box(49,40,218,80,W)+metal(267,61,12,38)+rect(55,46,206*a,68,a<.25?H:M)+label(160,85,round(a*100)+'%',a>.6?D:W)+arrow(50,25,105+154*b,25)
 case 'nano':{let r=6+16*u,n=round(260/(2*r+4));return grid(n,Math.floor(116/(2*r+1)),(i,j)=>ball(30+(i+.5)*260/n,28+r+j*(2*r+1),r,M))+rect(30,148,260*a,4,G)}
 case 'shell':return dot(160,79,1.65*v,M,.65)+ball(160,79,1.65*p,G)+dim(160+1.65*p,160+1.65*v,79)
 case 'rods':return metal(160-x*.6,80-p*.6,1.2*x,1.2*p,M)+dim(160-x*.6,160+x*.6,129)
 case 'tie':return metal(49,80-35*sqrt(a),222,70*sqrt(a),M)+arrow(49,80,45-35*u,80)+arrow(271,80,275+35*u,80)
 case 'mass':{let t=110*Math.cbrt(u);return metal(160-t/2,133-t,t,t,B)+grid(6,6,(i,j)=>dot(160-t/2+t*(i+.5)/6,133-(j+.5)*t/6,4*u**.33,G,.3+.7*b))+ln(63,135,257,135,W)}
 case 'lathe':return metal(32,57,149,66)+metal(181,67,100,46)+metal(17,39,30,102,S)+path('M172 32H250V48L181 67Z',G,1,G)+path('M180 63q-28 -4 -21 -21t-14 -20',M,1+6*a)+arrow(270,20,250-83*b,20)+ln(65,90+27*sin(19*u),166,90+27*sin(19*u),W)
 case 'press':{let y=132-20*x;return tray(75,20,170,114)+rect(79,y,162,132-y,M,0,.27+.72*a)+grid(10,5,(i,j)=>dot(88+16*i,130-j*4*x,2+b,G))+metal(78,y-14,164,14)+metal(142,4,36,y-18)}
 case 'pressure':return box(107,27,106,106)+metal(107+24*a,27+24*a,106-48*a,106-48*a,M)+many(4,i=>{let c=cos(i*PI/2),s=sin(i*PI/2);return arrow(160+74*c,80+74*s,160+(57-24*a)*c,80+(57-24*a)*s,G,2+2*u)})
 case 'expand':return box(39,61,140,38)+metal(39,61,140+102*a,38,H)+metal(24,35,15,90)+ln(179,34,179,121,W,1,'3 4')+dim(179,179+102*a,119)
 case 'echo':return rect(40,30,240,115,B,4,.26)+metal(111,11,98,19)+metal(101,37+97*a,118,6,G)+arrow(143,31,143,36+97*a,M)+arrow(177,36+97*a,177,31,M)
 case 'mix':return grid(10,5,(i,j,k)=>rect(43+i*24,25+j*20,21,17,k<round(u*50)?M:G))+rect(43,136,237*a,6,W)
 case 'reuse':return grid(10,2,(i,j,k)=>k<x?rect(42+24*i,73+j*62-51*a,20,51*a,M,2)+rect(42+24*i,73+j*62,20,4,G):'')+ln(42,140,280,140,S)
 default:throw Error(z)
 }
}
const L=t=>t.split('|')[document.documentElement.lang==='bn'?1:0]||t.split('|')[0],fmt=v=>String(+v.toFixed(4)),unit=k=>L(k[0])+(k[1]?' ('+k[1]+')':''),mid=k=>k[2]+round((k[3]-k[2])*.5/k[4])*k[4];
// Normalized time drives each process. Only numerical comparisons use axes.
const stages={},clamp=x=>max(0,min(1,x)),step=(u,l,r)=>clamp((u-l)/(r-l)),wave=(u,i=0)=>sin(2*PI*u+i);
function lesson(code,index,topic,name,hint,paint){
 const m={topic,name,hint,paint,art:'process'};
 (stages[code]??=[])[index]=m
}
const cap=(x,y,s,c=W,size=10)=>label(x,y,L(s),c,'middle',size);
const steel='url(#steel98)',fire='url(#heat98)',water='url(#water98)';
const defs='<defs>'+[['steel98','#faf0dc','#8593a8','#41445b'],['heat98','#ffea88','#fb7736','#962333'],['water98','#386785','#20485b','#152335']].map(([id,a,b,c])=>'<linearGradient id="'+id+'" x2="0%" y2="100%"><stop stop-color="'+a+'"/><stop offset=".48" stop-color="'+b+'"/><stop offset="1" stop-color="'+c+'"/></linearGradient>').join('')+'</defs>';
const bath=(x,y,w,h)=>rect(x,y,w,h,water)+tray(x,y-7,w,h+7);
const ring=(x,y,r,c,w=1.4)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" stroke="'+c+'" stroke-width="'+w+'" fill="none"/>';
const spin=(x,y,a,s)=>'<g transform="rotate('+a+' '+x+' '+y+')">'+s+'</g>';
const grain=(x,y,r,c)=>path('M'+(x-r)+' '+y+'l'+r*.7+' '+(-r)+' '+r+' '+r*.35+' '+r*.3+' '+r+' '+(-r)+' '+r*.5+'Z',c,1,c);
lesson(315,1,2,'Zinc electroplating|জিঙ্ক ইলেক্ট্রোপ্লেটিং','Zinc dissolves at the positive anode. Zinc ions gain electrons and coat the steel cathode.|ধনাত্মক অ্যানোডে জিঙ্ক দ্রবীভূত হয়। জিঙ্ক আয়ন ইলেকট্রন নিয়ে ইস্পাতের ক্যাথোডে জমে।',u=>
 bath(24,62,272,68)+path('M65 45V16H255V45',G)+rect(129,5,62,23,S)+cap(160,20,'+   DC   −')+rect(50+10*u,39,30-10*u,81,steel)+rect(239,39,30,81,steel)+rect(239-10*u,62,10*u,58,M)+rect(269,62,10*u,58,M)+many(12,i=>ball(86+138*((i*.271+u)%1),72+i%3*17+wave(u,i)*4,2.8,M))+cap(160,52,'Zn²⁺ + 2e⁻ → Zn',M)+cap(64,149,'Zn  (+)')+cap(247,149,'Steel (−)|ইস্পাত (−)'));

lesson(317,0,5,'From crystal to glass|স্ফটিক থেকে গ্লাস','Melt the crystal first. Cool fast enough to avoid crystallization. Near Tg, structural relaxation slows and the volume curve changes slope.|আগে স্ফটিক গলাও। দ্রুত শীতল করলে পুনরায় স্ফটিক গঠন এড়ানো যায়। Tg-এর কাছে বিন্যাস বদল ধীর হয় ও আয়তন রেখার ঢাল বদলায়।',u=>{
 const t=u<.5?2*u:2-2*u,liquid=u>=.35,dis=step(u,.31,.39),x=22+125*t,y=liquid?(t>.4?102-65*t:84-20*t):118-22*t;
 return path('M22 14V127H156',S)+path('M22 118L109.5 102.6V56.5L147 37',G)+path('M147 37L72 76L22 84',M)+ln(72,76,72,127,M,1,'3 3')+cap(72,140,'Tg',M)+cap(110,140,'Tm',G)+cap(149,140,'T')+cap(17,11,'V')+ball(x,y,4,W)+box(177,19,132,107)+grid(6,5,(i,j,k)=>{let q=min(u,.8);return ball(191+20*i+dis*(6*sin(k*8)+3*wave(q*5,k)),33+19*j+dis*(6*cos(k*7)+3*wave(q*4,k)),5,liquid?t>.4?H:M:G)})+cap(242,143,!liquid?'Crystal|স্ফটিক':u<.5?'Melt|গলন':t>.4?'Cooling liquid|শীতল তরল':'Glass|গ্লাস',M)
});

lesson(321,1,1,'Crosslinked polymer|ক্রসলিংকড পলিমার','Covalent bridges join neighboring chains. Watch the links restrict relative sliding.|সমযোজী সেতু পাশের শৃঙ্খলগুলোকে যুক্ত করে। বন্ধন বাড়লে শৃঙ্খলের আপেক্ষিক সরে যাওয়া কমে।',u=>{
 const pt=(i,j)=>[27+i*19+(1-u)*12*wave(2*u,j*2),26+j*32+6*sin(i*1.1+j)];
 return grid(3,3,(i,j,k)=>{let a=pt(2+i*4+j%2,j),b=pt(2+i*4+j%2,j+1),f=step(u,k/11,(k+2)/11);return ln(...a,a[0]+f*(b[0]-a[0]),a[1]+f*(b[1]-a[1]),G,3)})+grid(15,4,(i,j)=>(i?ln(...pt(i-1,j),...pt(i,j),S,3):'')+ball(...pt(i,j),4,j%2?B:M))+cap(160,151,'Crosslinks|আন্তঃশৃঙ্খল বন্ধন',G)
});
lesson(325,0,1,'Blast furnace|ব্লাস্ট ফার্নেস','Ore, coke and flux descend while reducing gas rises. Hot blast enters at the tuyeres. Slag floats above molten iron.|আকরিক, কোক ও ফ্লাক্স নামে। বিজারক গ্যাস ওপরে ওঠে। টুইয়ার দিয়ে গরম বায়ু ঢোকে। গলিত লোহার ওপর স্ল্যাগ ভাসে।',u=>
 path('M131 9L102 94L117 123V151H203V123L218 94L189 9',S,6,'#451f24')+many(11,i=>{let y=13+(i+u)*8,w=22+.31*y;return rect(160-w,y,w*2,6,[H,'#24232b',G][i%3])})+rect(120,123,80,9,G)+rect(120,132,80,16,fire)+many(2,i=>{let k=2*i-1;return arrow(160+k*92,110,160+k*32,110,M,3)+many(9,j=>ball(160+k*(26+7*sin(j)),110-100*((u*2+j/9)%1),2,M))})+many(6,i=>grain(142+i*7,3+11*((i/6+u*3)%1),3,G))+ln(84,27,122,27,G)+cap(45,29,'Charge|কাঁচামাল')+cap(43,75,'Fe₂O₃ → Fe',H)+cap(52,100,'Hot blast|গরম বায়ু',M)+cap(263,46,'CO ↑',M)+ln(201,126,227,126,G,4)+cap(255,129,'Slag|স্ল্যাগ',G)+ln(201,143,227,147,H,4)+cap(264,150,'Iron|লোহা',H));
lesson(327,1,3,'Pitting corrosion|পিটিং ক্ষয়','Local film breakdown exposes metal. An acidic chloride-rich pit can deepen beneath a small opening.|সুরক্ষা স্তর স্থানীয়ভাবে ভাঙে। ক্লোরাইডসমৃদ্ধ অম্লীয় গর্ত সরু মুখের নিচে গভীর হতে পারে।',u=>
 rect(16,19,288,51,water)+rect(16,70,288,75,steel)+rect(16,66,134,4,M)+rect(170,66,134,4,M)+path('M150 68Q'+(160-77*u)+' '+(70+64*u)+' 160 '+(72+65*u)+'Q'+(160+73*u)+' '+(70+64*u)+' 170 68',H,1,'#501c2c')+many(7,i=>dot(154+12*sin(i),35+(30+50*u)*((u+i/7)%1),2,G))+cap(160,30,'Cl⁻ ↓',G)+cap(77,53,'Passive film|নিষ্ক্রিয় স্তর',M)+cap(239,111,'Fe → Fe²⁺ + 2e⁻',D));
lesson(327,2,3,'Hydrogen embrittlement|হাইড্রোজেন ভঙ্গুরতা','Hydrogen migrates toward stressed regions. Under tension, a crack can advance with little plastic deformation.|হাইড্রোজেন উচ্চ পীড়নের অঞ্চলে জমে। টানে সামান্য স্থায়ী বিকৃতিতেই ফাটল বাড়তে পারে।',u=>{
 const x=98+116*step(u,.35,1);
 return grid(16,6,(i,j)=>ball(26+18*i,35+18*j,6,S))+path('M16 68L65 77L'+x+' 80L65 84L16 93',H,1.4,D)+many(15,i=>{let f=step(u,i*.018,.7+i*.018);return ball((286-i*8)*(1-f)+(x+6+i%5*6)*f,80+(1-f)*50*sin(i*7)+11*cos(i),2.3,M)})+arrow(160,29,160,6)+arrow(160,131,160,154)+cap(256,16,'H',M)+cap(55,148,'Crack tip|ফাটলের অগ্রভাগ',H)
});


lesson(465,0,3,'Nucleation from supersaturation|অতিসম্পৃক্ত দ্রবণে নিউক্লিয়েশন','Small clusters tend to dissolve. Once an embryo exceeds the critical radius, growth is favored.|ছোট গুচ্ছ ভেঙে যেতে পারে। সংকট ব্যাসার্ধ পেরোলে কণার বৃদ্ধি অনুকূল হয়।',u=>
 bath(14,18,292,110)+many(54,i=>{let f=i<33?step(u,i/68,.52+i/69):0;return dot((1-f)*(28+i*73%261+6*wave(u,i))+f*(218+5*sqrt(i)*cos(i*2.4)),(1-f)*(28+i*31%89+5*cos(i+u*9))+f*(72+5*sqrt(i)*sin(i*2.4)),2+2*f,i<33?G:M)})+ring(218,72,17,W)+many(8,i=>ball(86+(6+38*u)*sin(i),72+(6+38*u)*cos(i),3,M))+cap(83,147,'Dissolution|গুচ্ছ ভাঙন')+cap(220,147,'r* · '+L('Critical radius|সংকট ব্যাসার্ধ'),G));
lesson(421,0,4,'Alloy selection · equal volume|সমান আয়তনে সংকর ধাতু বাছাই','Fill three identical billets. Compare mass for a lightweight design, then check stiffness, strength and cost separately.|সমান আয়তনের তিনটি বিলেটের ভর তুলনা করো। হালকা নকশার জন্য দৃঢ়তা, শক্তি ও খরচ আলাদাভাবে যাচাই করো।',u=>
 many(3,i=>{let x=60+i*100,h=68*u,c=[B,V,steel][i];return cap(x,19,['Al ','Ti ','Steel '][i]+round([270,450,785][i]*u)+' g',G,14)+box(x-25,29,50,68)+rect(x-25,97-h,50,h,c,1)+rect(x-21,97-h,5,h,W,1,.3)+metal(x-38,99,76,12,S)})+cap(160,150,'V = '+round(100*u)+' cm³',G));
lesson(421,1,5,'Sandwich panel design|স্যান্ডউইচ প্যানেল নকশা','Under the same central load, separating the stiff skins with a bonded light core increases bending stiffness. Deflections are illustrative.|একই ভারে হালকা কোর দিয়ে শক্ত বাইরের স্তর দুটি দূরে রাখলে বাঁক প্রতিরোধ বাড়ে। বিকৃতি উদাহরণমাত্র।',u=>
 many(2,i=>{let x=12+158*i,y=80,d=u*(i?9:35);const arc=off=>'M'+x+' '+(y+off)+'q68 '+2*d+' 136 0';return many(2,j=>path('M'+(x+136*j)+' 90l-8 14h16Z',S,1,steel))+path(arc(0),steel,6)+(i?path(arc(-12),G,19)+many(12,j=>ln(x+11*j+5,76+d*sin(PI*(j+.5)/12),x+11*j+8,60+d*sin(PI*(j+.5)/12),D,1))+path(arc(-24),steel,6):'')+arrow(x+68,13,x+68,70-24*i+d,H,2+u*2)+cap(x+68,145,i?'Sandwich|স্যান্ডউইচ':'Thin sheet|পাতলা পাত',i?M:G)}));
lesson(423,0,6,'Ball milling|বল মিলিং','A rotating drum lifts the grinding balls. Impacts and abrasion break brittle powder into smaller particles.|ঘূর্ণমান ড্রাম বলগুলো ওপরে তোলে। আঘাত ও ঘর্ষণে ভঙ্গুর গুঁড়া সূক্ষ্ম হয়।',u=>
 dot(87,78,64,steel)+dot(87,78,57,D)+spin(87,78,-520*u,many(10,i=>spin(87,78,i*36,rect(84,21,7,9,S))))+many(7,i=>{let t=(u*2+i/7)%1,a=PI*(.65-t*1.42),q=step(t,.59,1);return ball(t<.59?87+45*cos(a):124-57*q, t<.59?78+45*sin(a):53+68*q*q,8,steel)})+many(35,i=>grain(53+(i*31%67),112+i%4*4+4*wave(5*u,i),3,G))+arrow(161,80,188,80)+many(10+round(u*38),i=>grain(206+i*43%92+4*sin(i*9),36+i*29%74+4*cos(i*7),7-5*u,G))+cap(246,139,'Powder|গুঁড়া',G));
lesson(423,2,6,'Sintering & vitrification|সিন্টারিং ও ভিট্রিফিকেশন','Metal particles form necks by diffusion. In a glass-forming ceramic, a viscous liquid fills pores and cools into glass. Ordinary metal sintering need not form glass.|ধাতব কণায় ব্যাপন সংযোগ তৈরি করে। কাচ গঠনকারী সিরামিকে সান্দ্র তরল ছিদ্র ভরে ঠান্ডায় কাচ হয়। সাধারণ ধাতব সিন্টারিংয়ে কাচ তৈরি আবশ্যক নয়।',u=>
 many(2,j=>{let x=82+155*j,d=34-8*u;return (j?rect(x-44,119-85*u,88,85*u,u>.85?M:H,13,.7):'')+grid(3,3,(i,k)=>{let a=x+(i-1)*d,b=76+(k-1)*d;return (i<2?ln(a,b,a+d,b,j?H:G,1+19*u):'')+(k<2?ln(a,b,a,b+d,j?H:G,1+19*u):'')+ball(a,b,14,j?V:steel)})+cap(x,146,j?'Glass phase|কাচ দশা':'Metal necks|ধাতব সংযোগ',j?M:G)}));
lesson(425,0,1,'Diamond anvil cell|ডায়মন্ড অ্যানভিল সেল','Opposed diamond tips squeeze a sample inside a gasket. The small contact area concentrates pressure.|দুটি হীরার অগ্রভাগ গ্যাসকেটের ভেতর নমুনাকে চাপ দেয়। ক্ষুদ্র স্পর্শক্ষেত্রে চাপ কেন্দ্রীভূত হয়।',u=>
 many(2,i=>spin(160,80,i*180,'<g transform="translate(0 '+13*u+')">'+path('M88 18H232L184 61H136Z',B,2,'#467690')+path('M88 18L160 61L232 18M136 61L160 18L184 61',M,1)+rect(82,5,156,13,steel)+'</g>'))+rect(129,61+13*u,62,38-26*u,fire)+many(2,i=>rect(70+121*i,61+13*u,59,38-26*u,steel))+arrow(48,16,48,51+13*u)+arrow(48,144,48,109-13*u)+cap(267,43,'Diamond|হীরা',M)+cap(274,84,'Gasket|গ্যাসকেট')+cap(264,128,'P = F/A',G));
lesson(425,1,2,'Thermal shock|তাপীয় আঘাত','Rapid cooling contracts the surface while the core remains hot. Tensile stress can crack a brittle tile.|দ্রুত শীতল হলে পৃষ্ঠ সংকুচিত হয় কিন্তু ভেতর গরম থাকে। টান থেকে ভঙ্গুর টালিতে ফাটল ধরতে পারে।',(u,slow)=>
 rect(36,42,248,85,slow&&u>.6?B:fire)+many(9,i=>rect(36,42+i*4,248,5,B,0,clamp(2*u-i/6)))+many(slow?0:10,i=>arrow(48+25*i,6+14*((3*u+i*.4)%1),48+25*i,35,M))+many(slow?0:4,i=>path('M'+(64+61*i)+' 42l-6 14 10 13 -8 22',D,2,'none',(49+i*5)*step(u,.28+.08*i,1)+' 100'))+cap(160,111,slow?'Gentle cooling|ধীর শীতলীকরণ':'Hot core|উত্তপ্ত কেন্দ্র',D)+cap(160,148,slow?'Smaller temperature gradient|তাপমাত্রার পার্থক্য কম':'Surface tensile stress|পৃষ্ঠে টানজনিত পীড়ন',M));
lesson(471,0,2,'Dye penetrant inspection|রঞ্জক দিয়ে ত্রুটি শনাক্তকরণ','Dye enters a surface-breaking crack. Wipe off excess dye and apply developer to draw a visible indication.|পৃষ্ঠের খোলা ফাটলে রঞ্জক ঢোকে। অতিরিক্ত রঞ্জক মুছে ডেভেলপার দিলে দাগ ফুটে ওঠে।',u=>{
 let f=step(u,.35,.65),g=step(u,.64,.86);
 return rect(17,64,286,69,steel)+path('M151 64L168 84L158 95L173 119',D,5)+path('M151 64L168 84L158 95L173 119','#ff4267',3,'none',75*step(u,0,.42)+' 100')+rect(17+286*f,56,286*(1-f),8,'#f53b66')+(u>.35&&u<.65?rect(4+286*f,37,28,27,W):'')+rect(17,55,286*g,9,W)+rect(151-26*g,55,52*g,9,'#ff265d',3,g)+cap(160,23,u<.35?'Penetrant|রঞ্জক':u<.65?'Wipe|মুছে ফেলো':'Developer|ডেভেলপার',G)+cap(160,149,'Cross section|প্রস্থচ্ছেদ')
});
lesson(471,1,3,'Magnetic flux leakage|চৌম্বক ফ্লাক্স লিকেজ','A transverse flaw diverts magnetic flux out of steel. Magnetic particles gather at the leakage field.|আড়াআড়ি ত্রুটিতে ইস্পাতের বাইরে ফ্লাক্স ছড়িয়ে পড়ে। সেখানে চৌম্বক কণা জমে।',u=>
 rect(16,69,288,70,steel)+path('M154 68L160 114L166 68',D,1,D)+many(5,i=>path('M32 '+(81+i*9)+'H116C139 '+(81+i*9)+' 131 '+(16+i*6)+' 160 '+(16+i*6)+'S181 '+(81+i*9)+' 204 '+(81+i*9)+'H287',M,1.5))+many(40,i=>dot(24+(i*73%270)*(1-u)+u*(136+14*sin(i)),55+8*cos(i),2,G))+cap(34,126,'N',D,16)+cap(284,126,'S',D,16));
lesson(473,0,3,'Float or sink? Sorting plastics|ভাসবে না ডুববে? প্লাস্টিক বাছাই','Compare clean, unfilled flakes in fresh water. PP (about 0.90 g/cm³) floats while PET (about 1.38 g/cm³) sinks. Additives or trapped air can change the result.|মিঠা পানিতে বিশুদ্ধ পিপি (প্রায় ০.৯০ গ্রাম/ঘনসেমি) ভাসে, আর পিইটি (প্রায় ১.৩৮ গ্রাম/ঘনসেমি) ডোবে। বাড়তি উপাদান বা আটকে থাকা বাতাস ফল বদলাতে পারে।',u=>
 rect(29,23,262,108,water)+tray(24,18,272,114)+many(32,i=>grain(42+i%16*15,75+23*sin(i)+(i%2?49-23*sin(i):-48-23*sin(i))*step(u,.13,.89),4,i%2?M:G))+cap(160,14,'PP · 0.90',G)+cap(160,150,'PET · 1.38',M))
lesson(473,1,6,'Compacting empty cans|খালি ক্যান সংকোচন','Drag the slider to lower the press, then lift it. Compare stack height before and after compaction. Less space is needed for transport even though no metal is removed.|স্লাইডার টেনে চাপ দাও, তারপর প্রেস তুলে নাও। আগে ও পরে উচ্চতা তুলনা করো। ধাতু না সরিয়েও পরিবহনের জায়গা বাঁচে।',u=>{
 const h=80-60*step(u,.16,.74),y=124-h+60*step(u,.76,1)*-1
 return rect(43,125,234,10,steel)+many(4,i=>rect(58+52*i,124-h,46,h,i%2?M:G,4)+many(6,j=>rect(58+52*i,124-h+j*h/6,46,1,D)))+rect(46,y-9,228,9,steel)+rect(148,5,24,y-14,steel)+cap(160,150,'8 cans · same mass|৮টি ক্যান · একই ভর',G)})
lesson(475,0,1,'Froth flotation|ফেনা ভাসন','Hydrophobic mineral grains attach to rising air bubbles. Water-wet gangue largely remains in the slurry.|জলবিমুখ খনিজ বায়ুবুদবুদে লেগে ওপরে ওঠে। জলসিক্ত বর্জ্য প্রধানত স্লারিতে থাকে।',u=>
 bath(25,42,192,98)+many(35,i=>grain(36+i*53%170,118+12*sin(i+u*4),3,S))+many(22,i=>{let t=(i/22+u)%1,x=42+i*17%150+6*sin(t*8+i),y=128-100*t;return ring(x,y,5+t*3,M)+grain(x+5,y-4,2.6,G)})+many(14,i=>dot(34+i*14,34+3*sin(i+u*9),8,W,.4))+tray(238,73,65,54)+many(7,i=>{let t=(i/7+u*2)%1;return grain(205+70*t,33+86*t*t,4,G)})+cap(115,16,'Froth|ফেনা',M)+cap(269,146,'Concentrate|ঘনীভূত আকরিক',G,9));
lesson(475,1,2,'Solvent extraction|দ্রাবক নিষ্কাশন','Mix two immiscible phases to transfer metal into the organic extractant. Let the lighter organic layer separate.|দুটি অমিশ্রণীয় দশা মেশালে ধাতু জৈব নিষ্কাশকে যায়। স্থির রাখলে হালকা জৈব স্তর আলাদা হয়।',u=>{
 let mix=sin(PI*u)**2;
 return bath(60,29,195,112)+rect(62,29,191,52,G,0,.63)+rect(155,5,7,99,steel)+rect(159-43*abs(cos(23*u)),96,86*abs(cos(23*u)),7,steel)+many(55,i=>ball(77+i*61%158+11*mix*sin(i+u*26),105+17*cos(i)-53*step(u,.17,.92)+mix*27*sin(i+u*21),2.5,M))+cap(29,55,'Org',G)+cap(29,114,'Aq',B)+cap(284,80,u<.58?'Mix|মিশ্রণ':'Settle|বিভাজন')
});
lesson(315,2,2,'Anodic vs cathodic protection|অ্যানোডিক ও ক্যাথোডিক সুরক্ষা','Left, controlled potential keeps a passivating alloy in its passive range. Right, sacrificial zinc feeds electrons to steel.|বামে নিয়ন্ত্রিত বিভবে সংকর ধাতুতে নিষ্ক্রিয় স্তর থাকে। ডানে ক্ষয়শীল জিঙ্ক ইস্পাতকে ইলেকট্রন দেয়।',u=>
 bath(9,56,139,83)+bath(172,56,139,83)+path('M28 76V19H124V76M76 19V65M204 66V19H280V66',G)+rect(42,7,68,24,S)+cap(76,23,'E control|বিভব নিয়ন্ত্রণ')+rect(23,65,10,43,steel)+rect(119,65,10,43,steel)+rect(55,60,42,48,M)+rect(56+4*u,61+4*u,40-8*u,46-8*u,steel)+cap(106,48,'Ref')+rect(187+13*u,64,34-26*u,44,steel)+rect(261,64,38,44,steel)+many(6,i=>{let d=((u*2+i/6)%1)*166;return ball(204+min(76,max(0,d-45)),19+max(0,45-d,d-121),2.2,M)})+cap(242,12,'e⁻ →',M)+cap(204,120,'Zn')+cap(280,120,'Fe')+cap(77,122,'Passive film|নিষ্ক্রিয় স্তর',M,9)+cap(218,133,'Sacrificial anode|ক্ষয়শীল অ্যানোড',G,8));
lesson(321,0,7,'Fibre reinforcement under tension|টানে ফাইবারের শক্তিবৃদ্ধি','Compare equal tensile loads. Bonded continuous fibres carry much of the axial load and bridge matrix cracks. The benefit depends on alignment and bonding.|একই টানে তুলনা করো। ভালোভাবে যুক্ত লম্বালম্বি ফাইবার ভারের বড় অংশ নেয় ও ফাটল জুড়ে রাখে। ফল নির্ভর করে দিক ও বন্ধনের ওপর।',u=>
 many(2,j=>{let y=44+j*73,a=j?5*u:18*u,g=j?3*step(u,.65,1):22*step(u,.44,.82),l=74-a,r=246+a;
 return cap(160,y-23,j?'Continuous fibres|অবিচ্ছিন্ন ফাইবার':'Matrix alone|শুধু ম্যাট্রিক্স',j?M:W)+rect(l,y-16,r-l,32,water)+many(2,k=>rect(k?r:l-13,y-20,13,40,steel))+many(2,k=>arrow(k?r+14:l-14,y,k?r+25+22*u:l-25-22*u,y,H,1+2*u))+(g?path('M'+(160-g)+' '+(y-16)+'l-5 10 7 10 -4 12h'+(2*g)+'l4 -12 -7 -10 5 -10Z',H,1,D):'')+(j?many(6,i=>ln(l,y-12+5*i,r,y-12+5*i,'hsl('+(165-120*u)+' 86% 68%)',2.2)):'')}));
lesson(329,0,7,'Diffusion across an interface|সীমান্ত পেরিয়ে ভর পরিবহন','Remove the divider. Random molecular motion creates net transfer from high to low concentration until the mixture approaches uniformity.|বিভাজক সরাও। অণুর এলোমেলো গতিতে বেশি ঘনত্ব থেকে কম ঘনত্বের দিকে নিট ভর পরিবহন হয়।',u=>{
 const mix=1-exp(-3.5*u);
 return bath(15,30,290,105)+rect(17,31,143,101,'#26ded4',0,.27-.14*mix)+rect(160,31,143,101,'#26ded4',0,.13*mix)+many(135,i=>{
 let x=9+i*71%130+mix*(142*sin(i*3.78)+110*sin(i*1.23))+6*wave(6*u,i),y=49+i*31%69+7*wave(4*u,i*7);
 return dot(23+275-abs(((x+550)%550)-275),y,1.5+i%3*.5,M,.8)})+rect(158,30,4,105*max(0,1-6*u),steel)+cap(160,20,'Mass transfer|ভর পরিবহন',M)+cap(160,151,'J = −D ∇c',G)
});
lesson(329,2,2,'Heat through a metal fin|ধাতব ফিনে তাপ পরিবহন','A hot base warms a metal fin by conduction. Moving air carries energy away by convection. Colours represent relative temperature.|গরম ভিত্তি থেকে পরিবহনে ধাতব ফিন গরম হয়। প্রবাহিত বাতাস পরিচলনে তাপ সরায়। রং আপেক্ষিক তাপমাত্রা দেখায়।',u=>
 rect(23,27,32,107,fire)+many(3,k=>many(89,i=>rect(54+2.55*i,42+k*34,2.7,10,'hsl('+(205-199*exp(-i/(5+65*u)))+' 83% 60%)',0)))+many(44,i=>{let x=(u*2+i*.618)%1;return ln(60+234*x,32+34*(i%4)+4*sin(x*10+i),65+234*x,32+34*(i%4)+4*sin(x*10+i),x<u*.86?G:B,1.6)})+cap(155,16,'Airflow →|বায়ুপ্রবাহ →',B)+cap(45,150,'Hot base|উত্তপ্ত ভিত্তি',H)+cap(208,150,'Conduction →|পরিবহন →',G));
lesson(415,1,4,'DFT · charge redistribution|ঘনত্ব ফাংশনাল তত্ত্ব · আধানের পুনর্বিন্যাস','Bring two hydrogen atoms together. Electron density builds between the nuclei as the bonding orbital forms. The 3D view approximates redistribution with two 1s orbitals. It is not a computed DFT result.|দুটি হাইড্রোজেন পরমাণু কাছে আনো। বন্ধন অরবিটাল গঠনের সময় নিউক্লিয়াসের মাঝে ইলেকট্রন ঘনত্ব বাড়ে। দুটি ১s অরবিটাল দিয়ে পরিবর্তনটি বোঝানো হয়েছে। এখানে ডিএফটি গণনার ফল দেখানো হয়নি।',u=>{
 const d=84-63*u;
 return '<defs><radialGradient id="cloud99"><stop stop-color="#fffce1"/><stop offset=".23" stop-color="#ffd68a" stop-opacity=".93"/><stop offset=".6" stop-color="#df647a" stop-opacity=".54"/><stop offset="1" stop-color="#602379" stop-opacity="0"/></radialGradient></defs>'+many(2,i=>dot(160+(i?d:-d),77,71,'url(#cloud99)'))+dot(160,77,43,'url(#cloud99)',u**4)+many(5,k=>{let r=13+10*k;return many(2,j=>{let x=160+(j?d:-d);if(d>=r)return ring(x,77,r,G,.5);let h=sqrt(r*r-d*d);return path('M160 '+(77-h)+'A'+r+' '+r+' 0 1 '+j+' 160 '+(77+h),G,.6)})})+many(2,i=>ball(160+(i?d:-d),77,5,M))+cap(160,153,u>.84?'H₂ · σ₁ₛ':'H   +   H',W,13)
});
const planes99=[[[1,0,0],[1,1,0],[1,1,1],[1,0,1]],[[1,0,0],[0,1,0],[0,1,1],[1,0,1]],[[1,0,0],[0,1,0],[0,0,1]]];
lesson(121,2,3,'3D Miller indices|ত্রিমাত্রিক মিলার সূচক','Choose a plane and drag to rotate the unit cell. A zero index means the plane is parallel to that axis.|তল বেছে নিয়ে ঘনকটি টেনে ঘোরাও। শূন্য সূচক মানে তলটি সেই অক্ষের সমান্তরাল।',(u,k=0)=>{
 const a=u*2*PI+.62,project=([x,y,z])=>{x-=.5;y-=.5;z-=.5;return [157+82*(x*cos(a)-y*sin(a)),80+33*(x*sin(a)+y*cos(a))-74*z]};
 const pts=Array.from({length:8},(_,i)=>project([i&1,i>>1&1,i>>2&1]));
 return many(8,i=>many(3,j=>i&(1<<j)?'':ln(...pts[i],...pts[i|1<<j],S,1.4)))+path('M'+planes99[k].map(v=>project(v).join(' ')).join('L')+'Z',M,2,'#54eccb66')+many(8,i=>ball(...pts[i],3.5,G))+many(3,i=>{let v=[0,0,0];v[i]=1.16;let [x,y]=project(v);return ln(...pts[0],...project(v),[H,B,G][i],1.8)+cap(x+(i===2?8:0),min(156,max(10,y+(i===2?-3:-5))),'xyz'[i],[H,B,G][i])})+cap(40,32,['(100)','(110)','(111)'][k],M,14)
});
lesson(323,2,2,'Austenite transformations|অস্টেনাইটের রূপান্তর','Choose a cooling path. Slow cooling produces lamellar pearlite in eutectoid steel. An intermediate hold favours bainite. Rapid quenching below Ms produces martensite.|ইউটেকটয়েড ইস্পাত ধীরে ঠান্ডা করলে স্তরযুক্ত পার্লাইট, মধ্যবর্তী তাপমাত্রায় ধরে রাখলে বেইনাইট ও দ্রুত Ms-এর নিচে নামালে মার্টেনসাইট গঠিত হয়।',(u,k=0)=>{
 let f=step(u,[.16,.30,.46][k],.94);
 return cap(160,14,['Slow cooling|ধীরে শীতলীকরণ','Isothermal hold|স্থির তাপমাত্রা','Quench|দ্রুত শীতলীকরণ'][k],G)+grid(7,3,(i,j,n)=>{
 let x=34+42*i,y=41+39*j,t=clamp(f*2.2-(n*17%21)/17);
 const corner=(h,v)=>[13+42*h+(h>0&&h<7?9*sin(h*81+v*29):0),21.5+39*v+(v>0&&v<3?8*cos(h*7+v*12):0)];
 const border='M'+[corner(i,j),corner(i+1,j),corner(i+1,j+1),corner(i,j+1)].map(pt=>pt.join(' ')).join('L')+'Z';
 return '<defs><clipPath id="grain'+n+'"><path d="'+border+'"/></clipPath></defs><g clip-path="url(#grain'+n+')">'+rect(x-32,y-32,64,64,['#764656','#573349','#955967'][n%3])+'<g opacity="'+t+'">'+rect(x-32,y-32,64,64,'#364557')+spin(x,y,n*47,k===0?many(12,l=>ln(x-32,y-27+l*5,x+32,y-27+l*5,G,2.3)):k===1?many(7,l=>path('M'+(x-22)+' '+(y+l*5)+'l42 -28 -38 29Z',M,1,M)):many(14,l=>spin(x,y,(l%3)*52+13*sin(l*n+2),path('M'+(x-27+7*sin(l*5+n))+' '+(y+17*sin(l*7+n))+'l46 -5 -30 7Z',B,.55,l%3?W:'#9fc2d6'))))+'</g></g>'+path(border,'#261626',.9)
 })+cap(160,155,'γ → '+L(['Pearlite|পার্লাইট','Bainite|বেইনাইট','Martensite|মার্টেনসাইট'][k]),M)
});
lesson(425,2,2,'Turbine blade cooling|টারবাইন ব্লেড শীতলীকরণ','Follow compressor air through serpentine passages. Small outlets form a protective cooling film along the blade surface.|কম্প্রেসরের বাতাস আঁকাবাঁকা পথ ধরে এগোয়। ছোট ছিদ্র দিয়ে বেরিয়ে ব্লেডের গায়ে শীতল বায়ুর স্তর গড়ে তোলে।',u=>{
 const route='M131 149V40Q131 22 146 22T161 40V104Q161 117 177 117T193 104V31';
 return many(14,i=>{let t=(u*2+i*.17)%1;return ln(83+i%3*7,20+97*t,80+i%3*7,29+97*t,H,2)})+path('M108 10Q96 63 110 128H220Q198 75 211 10Z',G,2,steel)+rect(98,125,135,10,steel)+rect(114,135,101,13,steel)+path(route,D,16)+path(route,B,9)+path(route,M,4,'none','3 10').replace('<path ','<path stroke-dashoffset="'+(-130*u)+'" ')+many(5,i=>{let y=36+17*i;return ln(131,y,104,y-7,B,3)+dot(104,y-7,2,M)+dot(101-5*sin(PI*u),y-7-17*((u*4+i*.2)%1),2,M)})+cap(41,66,'Hot gas|গরম গ্যাস',H)+cap(265,42,'Air ↑|বায়ু ↑',B)+arrow(245,47,199,47,B)+cap(55,145,'Film|বায়ুস্তর',M)+arrow(58,132,96,112,M)
});
lesson(471,2,4,'Find the hidden crack|লুকানো ফাটল খোঁজো','Drag the probe across the plate. Look for an echo before the back wall. Blue waves travel down. An amber echo returns from the flaw.|প্রোব টেনে পাত স্ক্যান করো। তলদেশের প্রতিধ্বনির আগে আরেকটি সংকেত খোঁজো। নীল তরঙ্গ নিচে যায়। ফাটল থেকে সোনালি প্রতিধ্বনি ফিরে আসে।',(u,k=0,target=.72)=>{
 let x=36+248*u,c=36+248*target,a=clamp(1-abs(x-c)/20);
 return rect(16,47,288,55,steel)+rect(14,44,292,4,M)+rect(x-15,22,30,22,water)+rect(x-11,18,22,7,steel)+path('M'+x+' 19q0 -12 20 -12h'+(294-x),S,3)+path('M'+(x-5)+' 48l-8 53h26l-8 -53Z',M,.7,'#7affdf55')+(a>.25?arrow(x+3,70,x+3,49,G):'')+(k?path('M'+(c-14)+' 72l4 -2 3 1 4 -2 5 3 6 -1 5 1',D,3):'')+path('M16 149H34L37 118L40 149H139L143.48 '+(149-31*a)+'L148 149H275L279 '+(117+25*a)+'L283 149H305',M,1.6)+cap(46,113,'0',G)+cap(270,113,'50 mm',G)+cap(143.48,113,a>.3?'22 mm':'-',H)
});

for(const [code,list] of Object.entries(stages)){
 catalog[code]??=[];
 list.forEach((m,i)=>catalog[code][i]=m);
 if(code==='325')catalog[code].length=1;
}

const studioModels=[
[225,4,'Slip by dislocation motion|ডিসলোকেশনের মাধ্যমে স্লিপ','Move the dislocation across the slip plane. Only a small region rearranges at a time, leaving a permanent offset.|স্লিপ তল ধরে ডিসলোকেশন সরাও। অল্প কিছু পরমাণু একবারে স্থান বদলায় এবং স্থায়ী সরণ তৈরি হয়।'],
[311,4,'Inside a casting|ঢালাইয়ের ভেতরে','Follow the melt into the mould. The riser feeds the shrinking casting and the last liquid leaves a cavity in the riser.|ছাঁচে তরল ধাতুর প্রবাহ দেখো। সংকোচন পূরণে রাইজার ধাতু সরবরাহ করে এবং শেষে রাইজারে গহ্বর থাকে।'],
[313,6,'Magnetic domains|চৌম্বক ডোমেইন','Increase the field. Favourably aligned domains grow, then the remaining moments rotate toward the field.|ক্ষেত্র বাড়াও। অনুকূল ডোমেইন বড় হয়, এরপর বাকি চৌম্বক ভ্রামক ক্ষেত্রের দিকে ঘোরে।'],
[317,5,'Glass fracture|কাচের ভাঙন','Compare two panes after a fracture starts. Stored stress in tempered glass drives extensive branching.|ফাটল শুরুর পর দুই ধরনের কাচ তুলনা করো। টেম্পার্ড কাচের সঞ্চিত পীড়ন ফাটলের বহু শাখা তৈরি করে।'],
[325,3,'Basic oxygen furnace|বেসিক অক্সিজেন ফার্নেস','Lower the lance and follow the oxygen jets. Dissolved carbon reacts to form rising gas, while slag collects above the metal.|ল্যান্স নামিয়ে অক্সিজেনের প্রবাহ দেখো। দ্রবীভূত কার্বন বিক্রিয়ায় গ্যাস তৈরি করে। ধাতুর ওপরে স্ল্যাগ জমে।'],
[327,2,'Galvanic corrosion|গ্যালভানিক ক্ষয়','In dilute non-oxidizing acid, iron dissolves and electrons travel through the wire to copper, where hydrogen bubbles form.|পাতলা অজারক অ্যাসিডে লোহা দ্রবীভূত হয়। ইলেকট্রন তার দিয়ে তামায় পৌঁছালে সেখানে হাইড্রোজেন বুদবুদ তৈরি হয়।'],
[463,8,'Targeted drug delivery|লক্ষ্যভিত্তিক ওষুধ সরবরাহ','Follow a carrier as it binds to matching receptors and releases cargo near the cell membrane. This is a simplified delivery pathway.|বাহকটি নির্দিষ্ট রিসেপ্টরে যুক্ত হয়ে কোষের ঝিল্লির কাছে ওষুধ ছাড়ে। এটি সরবরাহের একটি সরলীকৃত পথ।']
];
for(const [number,topic,name,hint] of studioModels){
 catalog[number].push({topic,name,hint,studio:number,art:'studio',paint:()=>''})
}

catalog[411]=[];
// Standalone illustrations are also used by the WebGL fallback.
function lab124(c,i,topic,name,hint,art){
 catalog[c][i]={topic,name,hint,art:'process',paint:art}
}
lab124(411,0,1,'XRD · Bragg reflection|এক্স-রে ব্যতিচার ও ব্র্যাগের সূত্র','Sweep the grazing angle θ. For λ = 0.154 nm and d = 0.200 nm, the first maximum occurs near θ = 22.64°. The detector moves through 2θ.|আপতিত রশ্মি ও স্ফটিক তলের মধ্যকার কোণ বদলাও। তরঙ্গদৈর্ঘ্য ০.১৫৪ ও তলের ব্যবধান ০.২০০ ন্যানোমিটার হলে প্রথম প্রবল সংকেত মেলে প্রায় ২২.৬৪° কোণে।',u=>{
 let a=(8+30*u)*PI/180,X=112*cos(a),Y=112*sin(a)
 return many(4,j=>many(15,i=>dot(34+18*i,83+j*15,4,S)))+arrow(160-X,83-Y,160,83,G)+arrow(160,83,160+X,83-Y,M)+cap(160,17,'2θ = '+(16+60*u).toFixed(1)+'°')
})
lab124(411,1,3,'AFM · a surface in profile|এএফএম দিয়ে পৃষ্ঠের উচ্চতা মাপা','Follow the sharp tip over a thin film. A feedback loop adjusts its height to maintain the force setpoint. The gold trace shows the idealized height profile.|সূক্ষ্ম অগ্রভাগটি সরিয়ে দেখো। বল নির্দিষ্ট রাখতে যন্ত্রটি অগ্রভাগের উচ্চতা বদলায়। সোনালি রেখায় পৃষ্ঠের উঁচুনিচু অংশ দেখা যায়।',u=>{
 const h=t=>90-15*sin(12*t)-9*cos(23*t),X=30+260*u
 return many(100,i=>rect(30+2.6*i,h(i/100),3,145-h(i/100),S))+path('M'+X+' '+h(u)+'l-9 -25h18Z',G,1,G)+rect(X-6,h(u)-30,70,5,M)+many(100,i=>i/100<u?dot(30+2.6*i,h(i/100)-5,1,G):'')
})
lab124(411,2,4,'EDS · identify an inclusion|ইডিএস দিয়ে ভিন্ন কণা চেনা','Scan across a copper inclusion in iron. The electron beam excites characteristic X-rays. Compare Fe Kα near 6.40 keV with Cu Kα near 8.05 keV. This is a simplified line scan.|লোহার ভেতরে তামার কণাটির ওপর ইলেকট্রন রশ্মি সরাও। নির্গত এক্স-রের শক্তি দেখে লোহা ও তামা আলাদা করে চেনো।',u=>metal(24,99,272,40,S)+rect(128,99,64,40,G)+arrow(30+260*u,19,30+260*u,99,M)+arrow(30+260*u,99,260,28,G)+cap(160,155,abs(u-.5)<.12?'Cu Kα · 8.05 keV':'Fe Kα · 6.40 keV'))
lab124(413,2,4,'Friction stir welding|ঘর্ষণ ও আলোড়নে জোড়া লাগানো','A rotating shoulder and pin soften and stir the adjoining edges below melting. Follow the overlapping tool marks left behind the shoulder.|ঘূর্ণায়মান টুলের চাপে ও ঘর্ষণে ধাতু নরম হয়। দুই পাশের ধাতু না গলেই মিশে যায়। পেছনে টুলের বাঁকানো দাগ লক্ষ করো।',u=>metal(20,31,280,47,S)+metal(20,81,280,47,S)+many(60,i=>i<60*u?path('M'+(34+i*4)+' 62q18 18 0 36',W,2):'')+dot(34+240*u,80,20,G)+dot(34+240*u,80,12,D))
lab124(421,2,3,'Same load · which beam bends more?|একই ভারে কোন বিম বেশি বাঁকে?','Compare identical cantilevers under the same tip load. Bending varies inversely with Young’s modulus. Deflections are magnified and assumed elastic.|এক প্রান্তে আটকানো সমান মাপের তিনটি বিমে একই ভার দাও। স্থিতিস্থাপক সীমার মধ্যে যে ধাতুর ইয়ং গুণাঙ্ক বেশি, তার বিম কম বাঁকে। এখানে বাঁক বড় করে দেখানো হয়েছে।',u=>many(3,i=>cap(37,25+48*i,['Al','Ti','Steel'][i])+path('M68 '+(21+48*i)+'q108 0 215 '+28*u*[1,.636,.35][i],[S,G,M][i],7)))
lab124(461,1,2,'PEM fuel cell|হাইড্রোজেন ফুয়েল সেল','Hydrogen splits at the anode. Protons cross the membrane while electrons power the external circuit. At the cathode they combine with oxygen to form water.|অ্যানোডে হাইড্রোজেন ভেঙে যায়। প্রোটন ঝিল্লি পেরোয়, ইলেকট্রন বাইরের বর্তনী দিয়ে যায়। ক্যাথোডে অক্সিজেনের সঙ্গে বিক্রিয়ায় পানি তৈরি হয়।',u=>rect(118,54,84,87,S)+rect(145,54,30,87,M)+arrow(91,95,216,95,G)+path('M118 65V29H202V65',G,2)+dot(118+84*u,29,4,W)+cap(160,17,'e⁻')+cap(160,85,'H⁺',D)+cap(65,97,'H₂')+cap(249,97,'O₂ → H₂O'))
lab124(461,2,8,'Inside a supercapacitor|সুপারক্যাপাসিটরে আধান সঞ্চয়','Charge two porous carbon electrodes. Positive ions gather near the negative electrode and negative ions near the positive one. The separator lets ions pass but blocks electrons.|ছিদ্রযুক্ত কার্বনের ঋণাত্মক পৃষ্ঠে ধনাত্মক আয়ন আর ধনাত্মক পৃষ্ঠে ঋণাত্মক আয়ন জমে। মাঝের পর্দা দিয়ে আয়ন চলতে পারে, ইলেকট্রন পারে না।',u=>metal(40,25,43,118,S)+metal(237,25,43,118,S)+rect(156,25,8,118,M)+many(32,i=>dot((i%2?1:-1)*(15+46*sin(i)**2+u*(52-46*sin(i)**2))+160,35+6*(i>>1),3,i%2?G:M))+cap(61,17,'+')+cap(258,17,'−'))
lab124(465,2,4,'Nanowire growth · VLS|বাষ্প থেকে ন্যানোতার তৈরি','Vapour supplies atoms to a liquid catalyst droplet. Supersaturation drives precipitation at the liquid-solid interface, extending the wire beneath the droplet.|বাষ্প থেকে পরমাণু তরল অনুঘটক বিন্দুতে জমে। অতিসম্পৃক্ত হলে তরল ও কঠিনের সংযোগস্থলে স্ফটিক গড়ে ওঠে। এভাবেই ন্যানোতারটি লম্বা হয়।',u=>metal(24,132,272,13,S)+many(5,i=>rect(47+i*53,130-85*u,13,85*u+2,M)+dot(53+i*53,128-85*u,10,G)+arrow(53+i*53,8,53+i*53,110-85*u,W)))
lab124(465,3,2,'Surface sites · nanoparticle catalyst|ন্যানোকণার পৃষ্ঠে অনুঘটন','Watch two reactants bind to neighbouring surface sites, combine and leave as a product. The sites become available again. This model shows one possible pathway.|দুটি বিক্রিয়ক পাশাপাশি সক্রিয় স্থানে আটকে বিক্রিয়া করে। উৎপাদটি সরে গেলে স্থান দুটি আবার খালি হয়। এটি অনুঘটনের একটি সম্ভাব্য পথ।',u=>many(4,j=>many(10,i=>dot(52+24*i,85+18*j,10,S)))+many(2,i=>dot(160+(i?1:-1)*(8+35*max(0,1-3*u)),65-45*max(0,abs(2*u-1)-.28),8,i?G:M)))

function model129(host,models,i,show){
 const T=window.MI3D,fe=models[i].fe,t=(a,b)=>document.documentElement.lang==='bn'?b:a,q=k=>host.querySelector(k)
 const hint=fe?t('A tetragonal BaTiO₃ domain stays polarized at zero field. Reverse the field beyond the coercive threshold, then remove it. Watch the Ti ion and the direction of polarization.','বাহ্যিক ক্ষেত্র না থাকলেও টেট্রাগোনাল BaTiO₃-এর একটি ডোমেইনে মেরুকরণ থাকে। বিপরীত দিকে যথেষ্ট শক্তিশালী ক্ষেত্র প্রয়োগ করে তা সরিয়ে নিন। টাইটানিয়াম আয়নের অবস্থান ও মেরুকরণের দিক লক্ষ করুন।'):t('Pour into the open sand mould. Heat flows into the moist sand. Water evaporates and escapes through connected pores, forming a mist as it cools in air.','খোলা বালুর ছাঁচে ধাতু ঢালুন। ধাতুর তাপে স্যাঁতসেঁতে বালুর পানি বাষ্প হয়ে কণার ফাঁক দিয়ে বের হয়। বাতাসে ঠান্ডা হলে সেই বাষ্পের কিছু অংশ ক্ষুদ্র জলকণায় পরিণত হয়।')
 host.innerHTML='<div class="top77"><span>MI 360 / '+t('Visual lab','ভিজ্যুয়াল ল্যাব')+'</span><button class="back77">'+t('Read topic','বিষয়টি পড়ুন')+' ↗</button><button class="reset77">↺ '+t('Reset','শুরুতে ফিরুন')+'</button></div><div class="choices77">'+models.map((m,j)=>'<button aria-pressed="'+(i===j)+'">'+(j+1)+' · '+L(m.name)+'</button>').join('')+'</div><p class="hint77">'+hint+'</p><div class="frame128 new129"><div class="stage128"></div><div class="tools128"><button aria-label="Zoom out">−</button><button aria-label="Zoom in">+</button><button aria-label="Reset view">⤾</button></div></div><div class="views129"></div><div class="read128"></div><div class="sliders77"><label>'+(fe?t('Electric field E / Ec','বৈদ্যুতিক ক্ষেত্র E / Ec'):t('Casting progress','ঢালাইয়ের অগ্রগতি'))+'<output></output><input type="range" min="'+(fe?-1.5:0)+'" max="'+(fe?1.5:100)+'" step="'+(fe?.01:.1)+'"></label><button class="run77"></button></div><div class="actions128"></div><p class="note128"></p>'
 host.querySelectorAll('.choices77 button').forEach((b,j)=>b.onclick=()=>show(j))
 q('.back77').onclick=()=>{const d=document.querySelectorAll('#courseTopics > details')[models[i].topic-1];if(d){d.open=true;d.scrollIntoView({block:'start'})}}
 q('.note128').textContent=fe?t('Gold Ba · cyan Ti · red O. The large arrow shows spontaneous polarization. Idealized single domain, below the Curie temperature. Ionic shifts are enlarged. Ec is the coercive field.','সোনালি Ba, আকাশি Ti, লাল O। বড় তীরটি স্বতঃস্ফূর্ত মেরুকরণের দিক দেখায়। কুরি তাপমাত্রার নিচে একটি আদর্শ ডোমেইন দেখানো হয়েছে। আয়নের সরণ বড় করে দেখানো হয়েছে। Ec হলো মেরুকরণ উল্টানোর জন্য প্রয়োজনীয় ক্ষেত্রের মান।'):t('Orthographic view · Drag to rotate. Amber shows the heated zone. Sand grains and vapour paths are enlarged for clarity. The casting cools from its edges inward.','সমান্তরাল প্রক্ষেপণ। টেনে ঘোরান। কমলা আভা উত্তপ্ত অংশ নির্দেশ করে। বালুকণা ও বাষ্পের পথ বড় করে দেখানো হয়েছে। ধাতু কিনারা থেকে ভেতরের দিকে ঠান্ডা হয়।')
 let renderer
 try{renderer=new T.WebGLRenderer({alpha:true,antialias:true})}catch{}
 const canvas=renderer?.domElement||document.createElement('canvas'),stage=q('.stage128'),s=q('input'),run=q('.run77'),status=q('.read128')
 stage.append(canvas);canvas.tabIndex=0;canvas.setAttribute('aria-label',hint)
 let x=fe?0:35,pol=1,dy=1,clock=0,play=false,frame=0,last=0,visible=true,zoom=1,ax=fe?.27:.64,ay=-.48,cut=false,update
 const bound=v=>max(0,min(1,v))
 const button=(where,label,action)=>{let b=document.createElement('button');b.textContent=label;b.onclick=action;q(where).append(b);return b}
 if(renderer){
 const scene=new T.Scene(),root=new T.Group(),cam=new T.OrthographicCamera(-5,5,3,-3,.1,100)
 cam.position.z=25;scene.add(root)
 const key=new T.DirectionalLight(0xffebc8,2.6),rim=new T.DirectionalLight(0xb5defc,3)
 key.position.set(-3,7,4);rim.position.set(3,3,-5);scene.add(key,rim,new T.HemisphereLight(0xfff8ee,0x956c6a,1.38))
 const mat=(color,m=.3,r=.38)=>new T.MeshStandardMaterial({color,metalness:m,roughness:r})
 function mesh(g,m,a=0,b=0,c=0){let obj=new T.Mesh(g,m);obj.position.set(a,b,c);root.add(obj);return obj}
 const ball=new T.SphereGeometry(1,40,28)
 function atom(m,r,...p){let o=mesh(ball,m,...p);o.scale.setScalar(r);return o}
 let move
 if(fe){
 const ba=mat(0xe6ac58,.54,.21),ti=mat(0x37cdf3,.38,.16),ox=mat(0xe85746,.28,.22),wire=mat(0xc09872),os=[]
 const a=1.35,b=1.42
 for(let j of [-1,1])for(let k of [-1,1]){
 for(let h of [-1,1])atom(ba,.26,a*j,b*k,a*h)
 mesh(new T.CylinderGeometry(.014,.014,b*2),wire,a*j,0,a*k)
 mesh(new T.CylinderGeometry(.014,.014,a*2),wire,0,b*j,a*k).rotation.z=PI/2
 mesh(new T.CylinderGeometry(.014,.014,a*2),wire,a*k,b*j,0).rotation.x=PI/2
 }
 for(let j of [-1,1])for(let p of [[j*a,0,0],[0,j*b,0],[0,0,j*a]])os.push([atom(ox,.21,...p),p[1]])
 const core=atom(ti,.32,0,0,0)
 const bonds=os.map(()=>mesh(new T.CylinderGeometry(.032,.032,1,10),mat(0x9bcecf)))
 const up=new T.Vector3(0,1,0),arrow=new T.ArrowHelper(up,new T.Vector3(2.28,-1,0),2,0xffd683,.44,.32)
 root.add(arrow)
 const shaft=mesh(new T.CylinderGeometry(.052,.052,1),mat(0xffcb64),2.28,0,0)
 move=()=>{
 core.position.y=dy*.26+.035*x
 os.forEach(([o,y],j)=>{o.position.y=y-.055*dy;let dir=o.position.clone().sub(core.position),bond=bonds[j];bond.position.copy(core.position).addScaledVector(dir,.5);bond.scale.y=dir.length();bond.quaternion.setFromUnitVectors(up,dir.normalize())})
 arrow.position.y=-dy*1.18;arrow.setDirection(new T.Vector3(0,dy<0?-1:1,0));arrow.setLength(2.36*abs(dy),.46*abs(dy),.36*abs(dy));shaft.scale.y=1.7*abs(dy);shaft.position.y=-.23*dy
 }
 }else{
 const pts=[[-2.78,-1.12],[-1.65,-1.12],[-1.11,-.49],[1.11,-.49],[1.65,-1.12],[2.78,-1.12],[2.78,1.12],[1.65,1.12],[1.11,.49],[-1.11,.49],[-1.65,1.12],[-2.78,1.12]]
 const path=(shape,list)=>{for(const [idx,p] of list.entries())idx?shape.lineTo(...p):shape.moveTo(...p);shape.closePath();return shape}
 const form=path(new T.Shape(),[[-3.55,-2.02],[3.55,-2.02],[3.55,2.02],[-3.55,2.02]])
 form.holes.push(path(new T.Path(),pts))
 let seed=243;const random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
 function map(n,paint){const el=document.createElement('canvas');el.width=el.height=n;paint(el.getContext('2d'),n);const tex=new T.CanvasTexture(el);tex.colorSpace=T.SRGBColorSpace;return tex}
 const grit=map(512,(c,n)=>{let d=c.createImageData(n,n);for(let j=0;j<d.data.length;j+=4){let k=78+random()*134;d.data.set([k,k*.79,k*.56,255],j)}c.putImageData(d,0,0)})
 grit.wrapS=grit.wrapT=T.RepeatWrapping;grit.repeat.set(.46,.46)
 const sand=new T.MeshStandardMaterial({map:grit,bumpMap:grit,bumpScale:.033,roughness:1})
 const wall=mesh(new T.ExtrudeGeometry(form,{depth:.85,bevelThickness:.02,bevelSize:.025,bevelSegments:3}),sand,0,-.6);wall.rotation.x=-PI/2
 mesh(new T.BoxGeometry(7.1,.55,4.04),sand,0,-.88)
 const grains=new T.InstancedMesh(new T.SphereGeometry(.035,6,4),mat(0xc59f72,0,.88),6400),dummy=new T.Group();root.add(grains)
 let count=0
 for(let j=0;j<6400;j++){let u=random()*7.06-3.53,w=random()*4-2;if(abs(u)<2.8&&abs(w)<.51+.63*bound((abs(u)-1.11)/.54))continue
 dummy.position.set(u,.245+random()*.022,w);dummy.scale.setScalar(.44+random()*.64);dummy.updateMatrix();grains.setMatrixAt(count++,dummy.matrix)}
 grains.count=count
 const melt=mat(0xffb031,.36,.29),pool=mesh(new T.ExtrudeGeometry(path(new T.Shape(),pts),{depth:.8,bevelEnabled:false}),melt,0,-.595);pool.rotation.x=-PI/2
 const progress={value:0}
 melt.onBeforeCompile=sh=>{
 sh.uniforms.coolProgress=progress
 sh.vertexShader='varying vec2 localXY;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nlocalXY=position.xy;')
 sh.fragmentShader='varying vec2 localXY; uniform float coolProgress;\n'+sh.fragmentShader.replace('#include <emissivemap_fragment>',`
 vec2 p=abs(localXY);
 float d=min(2.78-p.x,0.49+0.63*smoothstep(1.11,1.65,p.x)-p.y);
 float ripple=sin(p.x*21.+sin(p.y*13.))*sin(p.y*24.+p.x*9.);
 float skin=smoothstep(-.09,.08,coolProgress-d+.036*ripple);
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.33,.295,.27)*(.86+.12*ripple),skin);
 totalEmissiveRadiance*=(1.-skin)*(.85+.13*ripple);
 `)
 }
 const stream=mesh(new T.CylinderGeometry(.11,.074,1,24),mat(0xffcf63),-2.12,0,0);stream.material.emissive.set(0xff6208)
 const heat=new T.PointLight(0xff7012,6,6);root.add(heat)
 const mist=map(128,c=>{let g=c.createRadialGradient(64,64,0,64,64,63);g.addColorStop(0,'white');g.addColorStop(.48,'#e6dcd655');g.addColorStop(1,'#ffffff00');c.fillStyle=g;c.fillRect(0,0,128,128)})
 const vapor=Array.from({length:128},(_,j)=>{let obj=new T.Sprite(new T.SpriteMaterial({map:mist,transparent:true,depthWrite:false}));root.add(obj);let u=random()*5.3-2.65;return [obj,u,(j%2?1:-1)*(.56+.63*bound((abs(u)-1.11)/.54)+random()*.38),random()]})
 const silver=new T.Color(0x9e9691),gold=new T.Color(0xffa030)
 move=()=>{
 const fill=bound(x/27),hot=bound((96-x)/58)*bound(x/10),fog=bound((x-8)/25)*bound((96-x)/46)
 progress.value=(x-36)*.022;wall.material.transparent=cut;wall.material.depthWrite=!cut;wall.material.opacity=cut?.21:1;grains.visible=!cut
 pool.visible=x>0;pool.scale.z=max(.001,fill);melt.color.copy(silver).lerp(gold,hot);melt.emissive.set(0xff5705);melt.emissiveIntensity=hot*1.24
 stream.visible=x>0&&x<27;stream.scale.y=2.8-.8*fill;stream.position.y=2.2-stream.scale.y/2;stream.scale.x=stream.scale.z=bound((27-x)/3)
 heat.position.set(-2.12+2.12*fill,.51,0);heat.intensity=hot*3
 vapor.forEach(([obj,u,w,b])=>{let f=(clock*.35+b)%1;obj.position.set(u+.22*f*sin(6*f+27*b),-.29+f*2.76,w+.14*sin(8*f+44*b));obj.scale.setScalar(.095+.86*f);obj.material.opacity=fog*(f<.23?.84:.62)*(1-f)*bound(f*16);obj.visible=fog>0})
 }
 }
 update=()=>{
 const w=stage.clientWidth||600,h=w/(w<480?1.28:1.8),v=max(fe?2.63:3.14,(fe?3.28:4.35)*h/w)/zoom
 if(canvas.width!==round(w*1.5)){renderer.setSize(round(w*1.5),round(h*1.5),false)}
 cam.top=v;cam.bottom=-v;cam.right=v*w/h;cam.left=-cam.right;cam.updateProjectionMatrix();root.rotation.set(ax,ay,0,'XYZ');move();renderer.render(scene,cam)
 }
 update.dispose=()=>{root.traverse(o=>{o.geometry?.dispose();o.material?.map?.dispose();o.material?.dispose()});renderer.dispose();renderer.forceContextLoss()}
 }else{
 canvas.width=900;canvas.height=500
 const c=canvas.getContext('2d');q('.tools128').hidden=true
 update=()=>{c.clearRect(0,0,900,500);c.fillStyle='#ffdcab';c.font='24px serif';c.fillText(t('Section · WebGL unavailable','ছেদচিত্র · WebGL অনুপস্থিত'),22,37)
 if(fe){for(let [a,b,r,color] of [[300,120,24,'gold'],[600,120,24,'gold'],[300,420,24,'gold'],[600,420,24,'gold'],[300,270,22,'salmon'],[600,270,22,'salmon'],[450,120,22,'salmon'],[450,420,22,'salmon'],[450,270-38*dy,36,'cyan']]){c.fillStyle=color;c.beginPath();c.arc(a,b,r,0,2*PI);c.fill()}c.font='96px serif';c.fillText(dy>0?'↑':'↓',710,306)}
 else{c.fillStyle='#a67c54';c.fillRect(70,230,760,220);c.fillStyle='#21121c';c.fillRect(224,230,450,144);c.fillStyle=x<58?'orange':'silver';c.fillRect(224,374-140*bound(x/27),450,140*bound(x/27));if(x>0&&x<27)c.fillRect(270,80,16,295-140*bound(x/27));if(x>8&&x<96)for(let j=0;j<60;j++){let f=(j/60+clock*.36)%1;c.fillStyle='rgba(255,255,255,'+(1-f)*.6+')';c.beginPath();c.arc((j%2?175:720)+26*sin(f*10+j),305-250*f,3+f*10,0,2*PI);c.fill()}}}
 }
 function render(){
 if(fe&&abs(x)>=1)pol=Math.sign(x)
 s.value=x;q('output').textContent=x.toFixed(fe?2:1)+(fe?' Ec':'%')
 let labels=fe?['E / Ec = '+x.toFixed(2),'P '+(pol>0?'↑':'↓'),abs(x)<.005?t('Remanent polarization','অবশিষ্ট মেরুকরণ'):abs(x)>=1?t('Field aligned','ক্ষেত্রের দিকে'):t('Below switching threshold','দিক বদলানোর সীমার নিচে')]:[x===0?t('Empty mould','খালি ছাঁচ'):x<27?t('Pouring','ধাতু ঢালা'):x<96?t('Cooling','শীতল হচ্ছে'):t('Cooled casting','ঠান্ডা ঢালাই'),x>8&&x<96?t('Vapour escapes','বাষ্প বের হচ্ছে'):t('Moist sand mould','ভেজা বালুর ছাঁচ')]
 status.innerHTML=labels.map(a=>'<span>'+a+'</span>').join('');update()
 if(visible&&(play||abs(dy-pol)>.002)&&!frame)frame=requestAnimationFrame(step)
 }
 function stop(){play=false;run.textContent=t('▷ Play','▷ চালান')}
 function step(now){
 frame=0;if(!visible)return
 const dt=last?min(.09,(now-last)/1000):.016;last=now
 if(play){clock+=dt;x=fe?-1.5*sin(clock*PI/4):min(100,x+dt*5);if(fe?clock>=8:x>=100){if(fe)x=0;stop()}}
 dy+=(pol-dy)*(1-exp(-dt*10));render()
 }
 function set(n){stop();x=n;clock=fe?0:x/5;render()}
 run.onclick=()=>{if(play)return stop();if((fe&&clock>=8)||x>=100||x===35)clock=x=0;play=true;last=0;run.textContent=t('Ⅱ Pause','Ⅱ থামান');render()}
 s.oninput=()=>set(+s.value)
 for(let [label,n] of fe?[[t('Negative field','ঋণাত্মক ক্ষেত্র'),-1.5],[t('Remove field','ক্ষেত্র সরান'),0],[t('Positive field','ধনাত্মক ক্ষেত্র'),1.5]]:[[t('Empty','খালি'),0],[t('Pour','ঢালা'),15],[t('Vapour','বাষ্প'),38],[t('Cooled','ঠান্ডা'),100]])button('.actions128',label,()=>set(n))
 function reset(){ax=fe?.27:.64;ay=-.48;zoom=1;render()}
 q('.reset77').onclick=()=>{pol=dy=1;cut=false;set(fe?0:35);reset()}
 if(renderer){
 for(let [label,a,b] of [[t('Front','সামনে'),0,0],[t('Back','পেছনে'),0,PI],[t('Left','বাম'),0,PI/2],[t('Right','ডান'),0,-PI/2],[t('Top','ওপর'),PI/2,0],[t('Bottom','নিচ'),-PI/2,0]])button('.views129',label,()=>{ax=a;ay=b;render()})
 if(!fe)button('.views129',t('See through sand','বালুর ভেতর দেখুন'),()=>{cut=!cut;render()})
 const scale=k=>{zoom=max(.56,min(3.4,zoom*k));render()}
 host.querySelectorAll('.tools128 button').forEach((b,k)=>b.onclick=()=>k===2?reset():scale(k?1.18:1/1.18))
 let drag
 canvas.onpointerdown=e=>{drag=[e.clientX,e.clientY,ax,ay];canvas.setPointerCapture(e.pointerId)}
 canvas.onpointermove=e=>{if(drag){ay=drag[3]+.011*(e.clientX-drag[0]);ax=drag[2]+.011*(e.clientY-drag[1]);render()}}
 canvas.onlostpointercapture=()=>drag=null
 canvas.onwheel=e=>{e.preventDefault();scale(exp(-e.deltaY*.001))};canvas.onkeydown=e=>{if(e.key.startsWith('Arrow')){e.preventDefault();ay+=e.key==='ArrowRight'?.12:e.key==='ArrowLeft'?-.12:0;ax+=e.key==='ArrowDown'?.12:e.key==='ArrowUp'?-.12:0;render()}}
 }
 const resize=new ResizeObserver(render),io=new IntersectionObserver(([e])=>{visible=e.isIntersecting;last=0;if(visible)render()})
 resize.observe(stage);io.observe(stage);stop();render()
 return ()=>{resize.disconnect();io.disconnect();cancelAnimationFrame(frame);update.dispose?.()}
}

function lab128(host,models,i,show){
 if(models[i].special)return model129(host,models,i,show)
 const {floor}=Math
 const pn=models[i].pn,feed=false,chill=i===2&&!pn,cool=false
 const pick=(en,bn)=>document.documentElement.lang==='bn'?bn:en
 const start=pn?0:i===0?34:72
 let pos=start,rate=1,option=true,playing=false,raf=0,prev=0,visible=true,drag,rx=0,ry=0,zoom=1
 const q=s=>host.querySelector(s),t=pick
 const copy=pn?t('Set the voltage of P relative to N. Forward bias lowers the barrier and narrows the depleted layer. Reverse bias widens it. The fixed ions stay in the crystal.','N পাশের তুলনায় P পাশের বিভব বদলান। সম্মুখ বায়াসে বিভব বাধা কমে এবং নিঃশেষিত অঞ্চল সরু হয়। বিপরীত বায়াসে অঞ্চলটি চওড়া হয়। আয়নগুলো স্ফটিকের নির্দিষ্ট স্থানেই থাকে।'):[
 t('Follow the pour through the basin, tapered sprue and bottom gate. Once the cavity fills, metal rises into the feeder. Watch the feeder level fall as the casting freezes.','তরল ধাতু প্রথমে ঢালার পাত্র থেকে সরু হতে থাকা নালি বেয়ে নিচের গেট দিয়ে ছাঁচে ঢোকে। ছাঁচের গহ্বর ভরলে রাইজারে ধাতু ওঠে। ঢালাই জমার সময় রাইজারের স্তর কীভাবে নামে, দেখুন।'),
 t('Compare an open feed path with a neck that freezes too early. Liquid replaces the volume lost during freezing. If the path closes, a shrinkage cavity can remain.','রাইজারের সংযোগপথ খোলা থাকলে সংকোচনের ফলে কমে যাওয়া আয়তন তরল ধাতু দিয়ে পূরণ হয়। পথ আগেই জমে গেলে ঢালাইয়ের ভেতরে গহ্বর থেকে যেতে পারে।'),
 t('Change the relative cooling rate at the same elapsed time. Silver marks the solid shell. The last liquid should remain connected to the insulated feeder.','একই সময়ে শীতল হওয়ার হার বদলে দেখুন। রুপালি অংশটুকু জমে গেছে। শেষ পর্যন্ত তরল থাকা অংশের সঙ্গে তাপরোধী রাইজারের সংযোগ থাকা প্রয়োজন।'),
 t('Switch the external chills on and off at the same time step. Metal inserts draw heat out of the hot spot from three sides, directing the last liquid toward the riser.','একই সময়ে চিল বসিয়ে ও সরিয়ে দেখুন। ছাঁচের তিন পাশে বসানো ধাতব চিল হটস্পট থেকে দ্রুত তাপ সরায়। ফলে রাইজারের দিকের অংশটি শেষে জমে।')][chill?3:i]
 host.innerHTML='<div class="top77"><span>MI 360 / '+t('Visual lab','ভিজ্যুয়াল ল্যাব')+'</span><button class="back77">'+t('Read topic','বিষয়টি পড়ুন')+' ↗</button><button class="reset77">↺ '+t('Reset','শুরুতে ফিরুন')+'</button></div><div class="choices77">'+models.map((m,j)=>'<button aria-pressed="'+(i===j)+'">'+(j+1)+' · '+L(m.name)+'</button>').join('')+'</div><p class="hint77">'+copy+'</p><div class="frame128"><div class="stage128"></div><div class="tools128"><button aria-label="Zoom out">−</button><button aria-label="Zoom in">+</button><button aria-label="Reset view">⤾</button></div></div><div class="read128" role="status"></div><div class="sliders77"><label>'+ (pn?t('Applied voltage','প্রয়োগ করা বিভব'):t('Elapsed time','অতিবাহিত সময়'))+'<output></output><input type="range" min="'+(pn?-2:0)+'" max="'+(pn?.55:100)+'" step="'+(pn?.01:.1)+'"></label>'+(pn?'':'<label>'+t('Relative cooling rate','শীতল হওয়ার আপেক্ষিক হার')+'<output></output><input type="range" min=".65" max="1.6" step=".05"></label>')+'<button class="run77"></button></div><div class="actions128"></div><p class="note128"></p>'
 host.querySelectorAll('.choices77 button').forEach((b,j)=>b.onclick=()=>{show(j);host.querySelectorAll('.choices77 button')[j].focus({preventScroll:true})})
 q('.back77').onclick=()=>{const d=document.querySelectorAll('#courseTopics > details')[models[i].topic-1];if(d){d.open=true;d.scrollIntoView({block:'start'})}}
 const stage=q('.stage128'),status=q('.read128'),play=q('.run77'),[s,r]=host.querySelectorAll('input'),[o,v]=host.querySelectorAll('output')
 const sheet=document.createElement('canvas');sheet.width=1000;sheet.height=500
 const ctx=sheet.getContext('2d'),T=window.MI3D
 let renderer,scene,cam,root,tex,fluid,charge=[]
 try{renderer=new T.WebGLRenderer({alpha:true,antialias:true})}catch{}
 const screen=renderer?.domElement||sheet;stage.append(screen)
 const clamp=x=>min(1,max(0,x)),pct=(x,a,b)=>clamp((x-a)/(b-a))
 const poly=[[0,0],[54,0],[115,96],[130,414],[315,414],[315,405],[340,405],[340,435],[885,435],[885,190],[792,190],[792,152],[842,124],[842,0],[1000,0],[1000,500],[0,500]]
 const inner=[[260,0],[691,0],[691,124],[741,152],[741,190],[340,190],[340,376],[315,376],[315,384],[158,384],[172,96]]
 const outlines=[poly,inner]
 const sand=document.createElement('canvas');sand.width=1000;sand.height=500
 const dust=sand.getContext('2d'),data=dust.createImageData(1000,500)
 let seed=388
 const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 for(let j=0;j<data.data.length;j+=4){
  const x=j/4%1000,y=floor(j/4000),k=109+66*rnd()+12*sin(x*.05)*cos(y*.08)-y*.068+(y===288||y===289?-68:0)
  data.data.set([k,k*.86,k*.68,255],j)
 }
 dust.putImageData(data,0,0)
 if(!pn){
  dust.textAlign='center';dust.font='bold 25px "Noto Serif Bengali",Cambria,serif'
  function tag(s,x,y,X,Y){
   const w=dust.measureText(s).width+22
   dust.strokeStyle='#ffedc4';dust.lineWidth=2;dust.beginPath();dust.moveTo(x,y);dust.lineTo(X,Y);dust.stroke()
   dust.fillStyle='#29191be0';dust.fillRect(x-w/2,y-19,w,38);dust.fillStyle='#ffedc4';dust.fillText(s,x,y+8)
  }
  tag(t('Sprue','স্প্রু'),248,146,166,184)
  tag(t('Runner','রানার'),218,462,191,415)
  tag(t('Riser','রাইজার'),918,80,843,95)
  tag(t('Casting','ঢালাই'),644,476,689,436)
  if(chill)tag(t('Chills','চিল'),423,75,442,139)
  else tag(t('Gate','গেট'),255,335,316,375)
 }
 const shape=(pts)=>{ctx.beginPath();pts.forEach(([x,y])=>ctx.lineTo(x,y));ctx.closePath()}
 if(renderer){
  scene=new T.Scene();root=new T.Group();scene.add(root)
  cam=new T.OrthographicCamera(-600,600,335,-335,.5,3200);cam.position.z=1800
  renderer.setPixelRatio(min(2,devicePixelRatio));renderer.setSize(1080,600,false)
  const light=new T.DirectionalLight(0xffe6c3,2.45);light.position.set(-4,8,6);scene.add(light,new T.HemisphereLight(0xf4faff,0x865e4b,1.45))
  const mesh=(g,m,x,y,z)=>{const a=new T.Mesh(g,m);a.position.set(x-500,250-y,z);root.add(a);return a}
  function block(x,y,z,w,h,d,color,metal=.45){return mesh(new T.BoxGeometry(w,h,d),new T.MeshStandardMaterial({color,metalness:metal,roughness:.46}),x,y,z)}
  tex=new T.CanvasTexture(sheet);tex.colorSpace=T.SRGBColorSpace
  mesh(new T.PlaneGeometry(1000,500),new T.MeshBasicMaterial({map:tex,transparent:true,alphaTest:.1}),500,250,0)
  if(!pn){
   block(500,250,-195,999,499,64,0x69503b,.1)
   const stone=new T.CanvasTexture(sand);stone.colorSpace=T.SRGBColorSpace
   for(const pts of outlines){
    const form=new T.Shape(pts.map(([x,y])=>new T.Vector2(x,-y)))
    const geo=new T.ExtrudeGeometry(form,{depth:180,bevelSize:2,bevelThickness:2,bevelSegments:3})
    const uv=geo.attributes.uv
    for(let n=0;n<uv.count;n++)uv.setXY(n,uv.getX(n)/1000,1+uv.getY(n)/500)
    stone.wrapS=stone.wrapT=T.RepeatWrapping
    mesh(geo,new T.MeshStandardMaterial({map:stone,bumpMap:stone,bumpScale:2,roughness:.88}),0,0,-163)
   }
   fluid=mesh(new T.CylinderGeometry(12,16,76,24),new T.MeshStandardMaterial({color:0xffae39,emissive:0xff7711,emissiveIntensity:1.2,metalness:.38,roughness:.23}),155,-21,-35)
   if(chill)for(const [x,y,w,h] of [[452,165,174,48],[452,460,174,48],[311,278,56,148]])charge.push(block(x,y,-57,w,h,168,0x659fc2))
  }else{
   block(500,250,-74,880,238,142,0x39485a)
   for(let x of [47,953])block(x,250,-60,26,249,167,0xd5a472,.72)
   const sphere=new T.SphereGeometry(8,22,16)
   for(let n=0;n<64;n++)charge.push(mesh(n<32?new T.TorusGeometry(7,2.6,10,24):sphere,new T.MeshStandardMaterial({color:n<32?0xffbe75:0x61e2ff,metalness:.29,roughness:.21}),0,0,12))
  }
 }else q('.tools128').hidden=true
 const fill=(color,x,y,w,h)=>{ctx.fillStyle=color;ctx.fillRect(x,y,w,h)}
 function text(str,x,y,size=21,color='#fff4dc'){
  ctx.font='600 '+size+'px "Noto Serif Bengali",Cambria,serif';ctx.textAlign='center';ctx.fillStyle=color;ctx.fillText(str,x,y)
 }
 function gradient(x,y,w,h,...stops){const g=ctx.createLinearGradient(x,y,x+w,y+h);stops.forEach((s,i)=>g.addColorStop(i/(stops.length-1),s));return g}
 const gold=gradient(0,0,0,100,'#fffab9','#ffb332','#eb550c'),steel=gradient(0,195,0,230,'#77818c','#d5dfe9','#858990','#434b56')
 const n=273,m=123,field=new Float32Array(n*m),speck=new Float32Array(n*m)
 const layer=document.createElement('canvas');layer.width=n;layer.height=m
 const lc=layer.getContext('2d'),image=lc.createImageData(n,m)
 function cooling(){
  let last=0
  for(let j=0;j<field.length;j++){
   const x=j%n*2,y=floor(j/n)*2
   const distance=min(x,545-x,245-y,Math.hypot(max(0,26-abs(x-426)),y))
   const hot=exp(-(((x-101)/98)**2+((y-122)/90)**2))
   const sink=chill&&option?1+1.65*exp(-((x/175)**2)):1
   const neck=exp(-(((x-426)/99)**2+(y/90)**2))
   const noise=sin(x*.22+sin(y*.29))*cos(y*.31)+sin(x*.07+y*.06)
   field[j]=max(.001,((distance/128)**1.7*(.56+.24*x/545+(chill?.55:.19)*hot)+neck*.91+.024*noise)/sink)
   last=max(last,field[j]);speck[j]=rnd()-.5
  }
  for(let j=0;j<field.length;j++)field[j]/=last
 }
 cooling()
 function casting(){
  const time=pos/100,progress=clamp((time-.44)*rate/.55),level=pct(time,.12,.36),rise=pct(time,.36,.44)
  const open=!feed||option
  if(fluid){fluid.visible=time>0&&time<.44;fluid.scale.x=.93+.065*sin(217*time);fluid.position.x=-345+sin(time*99)*2}
  let count=0
  for(let j=0;j<field.length;j++){
   const a=field[j],solid=progress>=a
   count+=Number(solid)
   const x=j%n,y=floor(j/n),b=4*j,glint=speck[j]*26+8*sin(.24*x+y*.05)+5*cos(y*.45)
   const heat=clamp((a-progress)*6)
   const s=107+glint+54*(1-progress)+24*cos(.1*x+.06*y)
   image.data[b]=solid?s:255;image.data[b+1]=solid?s+6:76+heat*81+glint;image.data[b+2]=solid?s+14:10+heat*26+glint*.38;image.data[b+3]=255
  }
  lc.putImageData(image,0,0)
  const fraction=count/field.length
  const drop=open?fraction*545*245*.05/.95/151:0
  ctx.clearRect(0,0,1000,500);fill('#29191a',0,0,1000,500)
  const channel=progress>.13?steel:gradient(117,0,55,0,'#f16c12','#ffde68','#ff821d')
  if(time>0){
   fill(channel,0,0,315,min(416,416*time/.075))
   fill(channel,130,384,186*pct(time,.075,.114),30)
   if(time>.114)fill(channel,315,376,26*pct(time,.114,.12),30)
   if(progress>.17)fill(steel,0,0,340,415)
   if(time>.44)ctx.clearRect(55,0,202,19)
   if(time<.44){
    ctx.fillStyle='#fff4a0'
    for(let j=0;j<7;j++){const d=(time*1390+j*81)%566
      if(d<390&&d<416*time/.075)ctx.fillRect(143,d,4,12)
      else if(d>=390&&d-390<184*pct(time,.075,.114))ctx.fillRect(138+d-390,394,10,3)}
   }
   if(level>0){
    const h=245*level;ctx.drawImage(layer,0,m*(1-level),n,m*level,340,435-h,545,h)
    if(level<1)fill('#ffef98',340,435-h,545,4)
   }
   if(rise>0){
    const top=190-163*rise+drop
    fill(gradient(690,0,153,0,'#de4914','#ffb629','#fff086','#f58b11','#db4214'),690,top,153,191-top)
    fill('#fff8aa',691,top,151,4)
    if(progress>=1)fill(steel,741,152,51,39)
    if(!open&&time>.44)fill(steel,741,152,51,39)
    if(open&&progress>0&&progress<1){
     ctx.fillStyle='#fff3b4'
     for(let j=0;j<4;j++){const y=94+(progress*380+j*34)%135;shape([[756,y],[766,y+9],[776,y],[766,y+16]]);ctx.fill()}
    }
   }
  }
  if(!open&&fraction>0){
   ctx.beginPath()
   for(let j=0;j<80;j++){const a=j*PI/40,r=sqrt(fraction)*(1+.105*sin(9*a)+.07*sin(19*a));ctx.lineTo(766+54*r*cos(a),244+35*r*sin(a))}
   ctx.closePath();ctx.fillStyle='#26141a';ctx.fill();ctx.strokeStyle='#9e613a';ctx.lineWidth=3;ctx.stroke()
  }
  if(renderer){
   for(const pts of outlines){ctx.save();shape(pts);ctx.clip();ctx.clearRect(0,0,1000,500);ctx.restore()}
   for(const o of charge)o.visible=option
  }else{
   for(const pts of outlines){ctx.save();shape(pts);ctx.clip();ctx.drawImage(sand,0,0);ctx.restore()}
   if(chill&&option){fill('#75acc8',365,141,174,49);fill('#75acc8',365,435,174,49);fill('#75acc8',283,204,57,148)}
  }
  return [time<.12?t('Sprue & runner','স্প্রু ও রানার'):time===.36?t('Cavity full','ছাঁচ পূর্ণ'):time<.36?t('Cavity filling','ছাঁচ ভরছে'):time<.44?t('Riser filling','রাইজার ভরছে'):progress>=1?t('Casting solid','ঢালাই জমেছে'):open?t('Feeding','ঘাটতি পূরণ'):t('Shrinkage cavity','সংকোচন গহ্বর'),t('Solid','কঠিন')+' '+(100*fraction).toFixed(1)+'%',t('Riser drop','রাইজারের স্তর নেমেছে')+' '+(drop/97*100).toFixed(1)+'%']
 }
 function junction(){
  const voltage=pos,N=1e16,vt=.02585,barrier=vt*Math.log((N/1e10)**2)-voltage
  const W=1e4*sqrt(4*11.7*8.854e-14*barrier/(1.602e-19*N)),half=W*295
  ctx.clearRect(0,0,1000,500)
  fill(gradient(0,130,0,240,'#c27156','#63313a','#9e5247'),60,130,440,240)
  fill(gradient(0,130,0,240,'#367eaa','#163652','#26698f'),500,130,440,240)
  fill('#331c2d',500-half,130,half,240);fill('#102438',500,130,half,240)
  for(let sign of [-1,1]){
   const x=500+sign*half
   fill('#ffdb96',x,106,2,281)
   for(let k=0;k<floor(half/35);k++)for(let j=0;j<5;j++)text(sign<0?'−':'+',500+sign*(k*35+19),166+46*j,27,sign<0?'#ffbd85':'#94e9ff')
   const terminal=voltage===0?'':sign*voltage>0?' −':' +'
   text((sign<0?'P':'N')+terminal,500+sign*389,92,34)
   if(!renderer)fill('#d6a873',sign<0?35:940,130,25,240)
  }
  fill('#ffdb96',500-half,108,half*2,2);text('W = '+W.toFixed(3)+' µm',500,73,26)
  text(t('Holes','হোল'),182,429,25,'#ffc995');text(t('Electrons','ইলেকট্রন'),818,429,25,'#93edff')
  text(t('Fixed ions','স্থির আয়ন'),500,429,23)
  for(let j=0;j<64;j++){
   const sign=j<32?-1:1,phase=j*2.399
   const x=500+sign*(half+14+(j*73%101)/101*(407-half)),y=149+(j*79%196)+5*sin(phase+pos*4)
   if(renderer)charge[j].position.set(x-500,250-y,13+9*(1+sin(phase)))
   else{ctx.beginPath();ctx.arc(x,y,8,0,2*PI);ctx.fillStyle='#69dffa';ctx.strokeStyle='#ffbc73';ctx.lineWidth=4;sign<0?ctx.stroke():ctx.fill()}
  }
  return [voltage===0?t('Equilibrium','সাম্যাবস্থা'):voltage>0?t('Forward bias','সম্মুখ বায়াস'):t('Reverse bias','বিপরীত বায়াস'),t('Barrier','বিভব বাধা')+' '+barrier.toFixed(3)+' V', 'W = '+W.toFixed(3)+' µm']
 }
 function paint(){
  if(!renderer)return
  root.rotation.set((pn?.08:.17)+rx,(pn?-.08:-.22)+ry,0,'YXZ')
  cam.zoom=zoom;cam.updateProjectionMatrix();renderer.render(scene,cam)
 }
 function draw(){
  if(!pn)s.max=Math.max(100,Math.ceil(44+55/rate));pos=min(+s.max,pos)
  s.value=pos;o.textContent=pos.toFixed(pn?2:1)+(pn?' V':' s')
  if(r){r.value=rate;v.textContent=rate.toFixed(2)+'×'}
  const a=pn?junction():casting()
  if(pn)Array.from(row.children).forEach((b,j)=>b.setAttribute('aria-pressed',j===Math.sign(pos)+1))
  status.innerHTML=a.map(s=>'<span>'+s+'</span>').join('')
  screen.setAttribute('aria-label',a.join(' · '))
  if(renderer)tex.needsUpdate=true
  paint()
 }
 function pause(){playing=false;cancelAnimationFrame(raf);raf=0;play.textContent=t('▷ Play','▷ চালান')}
 function tick(now){
  if(!playing||!visible)return
  if(prev)pos=min(+s.max,pos+min(120,now-prev)*(pn?.00023:.005))
  prev=now;draw()
  if(pos>=+s.max)pause();else raf=requestAnimationFrame(tick)
 }
 play.onclick=()=>{if(playing)return pause();if(pos>=+s.max||pos===start)pos=+s.min;prev=0;playing=true;play.textContent=t('Ⅱ Pause','Ⅱ থামান');raf=requestAnimationFrame(tick)}
 s.oninput=()=>{pause();pos=+s.value;draw()}
 if(r)r.oninput=()=>{rate=+r.value;draw()}
 const row=q('.actions128')
 if(pn){row.className='bias129';q('.frame128').append(row)}
 function btn(label,click){const b=document.createElement('button');b.textContent=label;b.onclick=click;row.append(b);return b}
 const preset=pn?[[t('Reverse','বিপরীত'),-1],[t('Zero','শূন্য'),0],[t('Forward','সম্মুখ'),.5]]:[[t('Pour','ঢালা'),6],[t('Full cavity','পূর্ণ ছাঁচ'),36],[t('Feed','ঘাটতি পূরণ'),62],[t('End','শেষ'),100]]
 for(let [name,value] of preset)btn(name,()=>{pause();pos=value===100?+s.max:value;draw()})
 let toggle
 function update(){
  if(toggle){toggle.textContent=feed?(option?t('Neck open','সংযোগ খোলা'):t('Neck frozen','সংযোগ জমেছে')):(option?t('Chills on','চিল আছে'):t('Chills off','চিল নেই'));toggle.setAttribute('aria-pressed',option)}
  draw()
 }
 if(feed||chill)toggle=btn('',()=>{option=!option;cooling();update()})
 q('.note128').textContent=pn?t('Abrupt silicon junction at 300 K · Nₐ = Nᴅ = 10¹⁶ cm⁻³. Depletion approximation. Ring and sphere counts are illustrative.','৩০০ কেলভিনে সিলিকনের আকস্মিক সংযোগ। দুই পাশে ডোপিং ১০¹⁶ cm⁻³। নিঃশেষন সন্নিকটন ব্যবহার করা হয়েছে। কণার সংখ্যা প্রতীকী।'):t('Left to right: basin, sprue, runner, gate, casting and riser. Amber = liquid, silver = solid. Insulated feeder, 5% volumetric shrinkage. Drop is relative to the initial liquid column above the neck. Time and heat flow are illustrative.','বাঁ থেকে ঢালার পাত্র, স্প্রু, রানার, গেট, ঢালাই ও রাইজার। সোনালি অংশ তরল, রুপালি অংশ কঠিন। তাপরোধী রাইজার ও ৫% আয়তন সংকোচন ধরা হয়েছে। স্তরের পতন সংযোগপথের ওপরের প্রাথমিক তরল স্তম্ভের তুলনায় দেখানো হয়েছে। সময় ও তাপপ্রবাহ উদাহরণমাত্র।')
 function reset(){rx=ry=0;zoom=1;paint()}
 q('.reset77').onclick=()=>{pause();pos=start;rate=1;option=true;cooling();reset();update()}
 screen.tabIndex=0
 screen.onpointerdown=e=>{drag=[e.clientX,e.clientY,rx,ry];screen.setPointerCapture(e.pointerId)}
 screen.onpointermove=e=>{if(drag){rx=clamp(.5+(e.clientY-drag[1])*.004+drag[2])-.5;ry=clamp(.5+(e.clientX-drag[0])*.004+drag[3])-.5;paint()}}
 screen.onlostpointercapture=()=>drag=null
 screen.onkeydown=e=>{if(e.key.startsWith('Arrow')){e.preventDefault();ry=clamp(.5+ry+(e.key==='ArrowRight'?.08:e.key==='ArrowLeft'?-.08:0))-.5;rx=clamp(.5+rx+(e.key==='ArrowDown'?.08:e.key==='ArrowUp'?-.08:0))-.5;paint()}}
 host.querySelectorAll('.tools128 button').forEach((b,k)=>b.onclick=()=>{if(k===2)return reset();zoom=min(1.65,max(.75,zoom+(k?.1:-.1)));paint()})
 const observer=new IntersectionObserver(([e])=>{visible=e.isIntersecting;cancelAnimationFrame(raf);if(visible&&playing){prev=0;raf=requestAnimationFrame(tick)}})
 observer.observe(host);pause();update()
 return ()=>{pause();observer.disconnect();if(renderer){root.traverse(a=>{a.geometry?.dispose();a.material?.map?.dispose();a.material?.dispose()});renderer.dispose();renderer.forceContextLoss()}}
}

catalog[311]=['Mould filling & feeding|ছাঁচ ভরাট ও ঘাটতি পূরণ','Sand mould · heat & vapour|বালুর ছাঁচে তাপ ও বাষ্প','Chills & hot spots|চিল ও হটস্পট'].map((name,i)=>({name,topic:i===0?5:4,custom:true,paint:true}))
catalog[311][1].special=true
catalog[317][1]={name:'Ferroelectricity · switching polarization|ফেরোইলেকট্রিক পদার্থে মেরুকরণের দিক বদল',custom:true,special:true,fe:true,paint:true,topic:3}
catalog[313][1]={name:'P-N junction · depletion width|পি-এন সংযোগ ও নিঃশেষিত অঞ্চল',topic:3,custom:true,pn:true,paint:true}
function mount(host,models,code){
 let dispose128;

 let index=0,timer=0,engine;
 const q=s=>host.querySelector(s);
 host.classList.add('bench77');
 const states=models.map(m=>m.paint?[500]:[mid(m.param),m.art==='front'?5:m.art==='rod'?.06:mid(m.xaxis)]);
 function pause(){cancelAnimationFrame(timer);timer=0;if(q('.run77'))q('.run77').textContent=L('▷ Play|▷ চালাও')}
 function show(i){
  dispose128?.();dispose128=null;engine?.detach();
  pause();host.removeAttribute('data-paused');index=i;const m=models[i],state=states[i],X=m.xaxis,Y=m.yaxis,P=m.param;
  if(m.custom){dispose128=lab128(host,models,i,show);return}
  const control=(k,j)=>'<label><span>'+L(k[0])+'</span><output></output><input type="range" aria-label="'+unit(k)+'" min="'+k[2]+'" max="'+k[3]+'" step="'+k[4]+'" value="'+fmt(state[j])+'"></label>';
  const topic=" · "+L("Topic|টপিক")+" "+m.topic;
  if(m.paint){
   host.innerHTML='<div class="top77"><span>MI 360 / '+L('Visual lab|ভিজ্যুয়াল ল্যাব')+topic+'</span><button class="back77">'+L('Read topic|টপিক পড়ো')+' '+m.topic+' ↓</button><button class="reset77">'+L('↺ Reset|↺ শুরুতে ফিরি')+'</button></div>'+
    (models.length===1?'<h3>'+L(m.name)+'</h3>':'<div class="choices77">'+models.map((r,j)=>'<button aria-pressed="'+(i===j)+'">'+(j+1)+' &nbsp; '+L(r.name)+'</button>').join('')+'</div>')+
    '<p class="hint77">'+L(m.hint)+'</p><div class="process98"><svg viewBox="0 0 320 160" role="img" aria-label="'+L(m.name)+'"></svg></div><div class="sliders77"><label><span>'+L('Progress|অগ্রগতি')+'</span><output></output><input type="range" min="0" max="1000" value="'+state[0]+'"></label><button class="run77"></button></div>';
   host.querySelectorAll('.choices77 button').forEach((b,j)=>b.onclick=()=>{show(j);q('.choices77 [aria-pressed=true],.run77')?.focus({preventScroll:true})});
   const slider=q('input'),svg=q('svg'),out=q('output');
   const key=code+'-'+i;
   const options={'425-1':['Quench|দ্রুত শীতলীকরণ','Slow cool|ধীরে শীতলীকরণ'],'425-2':['Cutaway|ছেদচিত্র','Exterior|বাইরের পৃষ্ঠ'],'317-2':['Annealed|অ্যানিলড','Tempered|টেম্পার্ড'],'121-2':['(100)','(110)','(111)'],'323-2':['Pearlite|পার্লাইট','Bainite|বেইনাইট','Martensite|মার্টেনসাইট'] }[key];
   const probe=key==='471-2',cube=key==='121-2';
   if(probe)state[1]=1;
   if(options||probe){
    const row=document.createElement('div');row.className='modes99';
    const sync=()=>row.querySelectorAll('button').forEach((button,j)=>button.setAttribute('aria-pressed',j===(state[1]||0)));
    (options||[]).forEach((name,j)=>{let b=document.createElement('button');b.textContent=L(name);b.onclick=()=>{state[1]=j;sync();draw98()};row.append(b)});
    sync();if(!probe)q('.process98').before(row);
    if(probe||cube){
     q('label span').textContent=L(probe?'Probe position|প্রোবের অবস্থান':'Rotation|ঘূর্ণন');
     svg.style.touchAction='none';svg.style.cursor='grab';
     let start;
     const move=e=>{if(!start)return;const r=svg.getBoundingClientRect();slider.value=probe?1000*((e.clientX-r.left)*320/r.width-36)/248:(start.value+1000*(e.clientX-start.x)/r.width+10000)%1000;slider.oninput()};
     svg.onpointerdown=e=>{start={value:+slider.value,x:e.clientX};svg.setPointerCapture(e.pointerId);move(e)};
     svg.onpointermove=move;svg.onlostpointercapture=()=>start=null;
    }
   }
   if(probe)state[2]??=.5;
   let screen;
   if(m.studio){
    screen=document.createElement('canvas');screen.width=1440;screen.height=720;screen.setAttribute('role','img');screen.setAttribute('aria-label',L(m.name));screen.redraw992=draw98;svg.replaceWith(screen);
   }
   engine??=window.createBench114?.(host);
   engine?.attach(m,code+'-'+i,screen||svg,slider,L);
   function draw98(){state[0]=+slider.value;engine?.change(state[0]/1000,state[1]||0,state[2]||0);out.textContent=cube?round(state[0]*.36)+'°':round(state[0]/10)+'%';if(screen){if(!screen.classList.contains("hide114"))window.studio992(screen,m.studio,state[0]/1000,state[1]??0);return}svg.innerHTML=defs+m.paint(state[0]/1000,state[1]||0,state[2])}

   q('.back77').onclick=()=>{pause();const d=document.querySelectorAll('#courseTopics > details')[m.topic-1];if(d){d.open=true;d.querySelector('summary')?.focus({preventScroll:true});d.scrollIntoView({block:'start'})}};
   slider.oninput=()=>{pause();draw98();host.setAttribute('data-paused','')};
   q('.reset77').onclick=()=>{pause();slider.value=0;if(key.startsWith('425-')&&options||m.studio===317)q('.modes99 button').click();if(probe){state[2]=.18+.64*Math.random()}draw98()};
   q('.run77').onclick=()=>{
    if(timer){pause();host.setAttribute('data-paused','');return}
    const start=performance.now(),from=host.hasAttribute('data-paused')&&state[0]<1000?state[0]:0;let last=-100;
    host.removeAttribute('data-paused');q('.run77').textContent=L('Ⅱ Pause|Ⅱ থামাও');
    function tick(now){if(now-last>=32){last=now;slider.value=min(1000,from+max(0,now-start)/9);draw98()}if(state[0]<1000)timer=requestAnimationFrame(tick);else pause()}
    timer=requestAnimationFrame(tick)
   };
   pause();draw98();return
  }
  const ref=P[2]+round(.23*(P[3]-P[2])/P[4])*P[4];
  host.innerHTML='<div class="top77"><span>MI 360 &nbsp; / &nbsp; '+L('Visual lab|ভিজ্যুয়াল ল্যাব')+topic+'</span><button class="reset77">'+L('↺ Reset|↺ শুরুতে ফিরি')+'</button></div>'+
    (models.length>1?'<div class="choices77">'+models.map((r,j)=>'<button aria-pressed="'+(i===j)+'">'+(j+1)+' &nbsp; '+L(r.name)+'</button>').join('')+'</div>':'<h3>'+L(m.name)+'</h3>')+
    '<p class="hint77">'+L(m.hint)+'</p><div class="panes77"><div><div class="cap77">'+unit(Y)+'<output class="value77"></output></div><svg class="plot77" role="img" aria-label="'+unit(Y)+' / '+unit(X)+'" viewBox="0 0 332 193"></svg><div class="legend77"><span>'+L('Current|এখন')+'</span><span>'+L('Reference|তুলনা')+' · '+fmt(ref)+' '+P[1]+'</span></div></div><div><div class="cap77">'+L('Schematic · not to scale|ধারণাচিত্র · মাপ আনুপাতিক নয়')+'</div><svg role="img" class="scene77" aria-label="'+L(m.name)+'" viewBox="0 0 320 160"></svg><div class="eq77">'+(document.documentElement.lang==='bn'?m.equation.replace('(d in m)','(d মিটারে)'):m.equation)+'</div></div></div>'+
    '<div class="sliders77">'+control(P,0)+control(X,1)+'<button class="run77"></button></div><div class="foot77">'+L('Teaching model · fixed axes. Play sweeps the horizontal axis.|শেখার মডেল · স্কেল স্থির। চালালে অনুভূমিক অক্ষের মান ধাপে ধাপে বদলাবে।')+'</div>';
  host.querySelectorAll('.choices77 button').forEach((button,j)=>button.onclick=()=>{show(j);host.querySelectorAll('.choices77 button')[j].focus({preventScroll:true})});
  const [par,slider]=host.querySelectorAll('input'),[o1,o2]=host.querySelectorAll('label output'),plot=q('.plot77'),scene=q('.scene77'),result=q('.value77');
  const xx=x=>45+260*ins(x,X),yy=y=>147-133*ins(y,Y);
  function curve(p,stop=X[3]){
   if(m.art==='neck'){const xs=[0,p/2000,...Array.from({length:144},(_,i)=>p/2000+(15-p/2000)*(i+1)/144),25].filter(x=>x<stop);return 'M'+[...xs,stop].map(x=>xx(x)+' '+yy(m.fn(x,p))).join(' ')}
   const n=150;
   return 'M'+many(n+1,j=>{let x=X[2]+(stop-X[2])*j/n;return xx(x).toFixed(2)+' '+yy(m.fn(x,p)).toFixed(2)+' '});
  }
  const ticks=(k,f)=>many(5,j=>f(k[2]+(k[3]-k[2])*j/4));
  const axis=ticks(Y,y=>ln(45,yy(y),305,yy(y),y===0?S:'#422535',1)+label(40,yy(y)+4,fmt(y),'#dac5bf','end',11))+
   ticks(X,x=>ln(xx(x),14,xx(x),147,'#422535',1)+label(xx(x),163,fmt(x),'#dac5bf','middle',11))+
   label(175,185,unit(X))+(Y[2]<0?ln(45,yy(0),305,yy(0),S,1.4):'');
  plot.innerHTML=axis+'<path class="full77" stroke="'+M+'" stroke-width="2" opacity=".44" fill="none"/><path class="trace77" stroke="'+M+'" stroke-width="3" fill="none"/>'+path(curve(ref),G,1.8,'none','5 5')+'<g class="point77"></g>';
  const trace=q('.trace77'),full=q('.full77'),point=q('.point77');
  let old;
  engine??=window.createBench114?.(host);
  engine?.attach(m,code+'-'+(code==='111'?m.topic:i),scene,slider,L);
  function draw(){
   const p=+par.value,x=+slider.value,y=m.fn(x,p),X0=xx(x),Y0=yy(y);
   if(old!==p){old=p;full.setAttribute('d',curve(p))}
   state[0]=p;state[1]=x;o1.textContent=fmt(p)+' '+P[1];o2.textContent=fmt(x)+' '+X[1];
   result.textContent=fmt(+y.toPrecision(4))+' '+Y[1];
   trace.setAttribute('d',curve(p,x));point.innerHTML=ln(X0,147,X0,Y0,M,1,'3 3')+ln(45,Y0,X0,Y0,M,1,'3 3')+dot(X0,Y0,9,M,.17)+dot(X0,Y0,5,M)+dot(X0,Y0,2,D);
   engine?.change(ins(x,X),ins(p,P),0);
   if(m.art!=='front'||!engine||!scene.classList.contains('hide114'))scene.innerHTML=art(m,x,p,y);
   scene.setAttribute('aria-label',L(m.name)+' · '+L(X[0])+' '+o2.textContent+' · '+L(Y[0])+' '+result.textContent);
   par.setAttribute('aria-valuetext',o1.textContent);slider.setAttribute('aria-valuetext',o2.textContent);
  }
  if(m.art==='front')scene.redraw992=draw;slider.oninput=()=>{pause();draw()};par.oninput=draw;pause();draw();
  q('.reset77').onclick=()=>{pause();host.removeAttribute("data-paused");slider.value=m.art==='front'?0:m.art==='rod'?.06:mid(X);par.value=mid(P);draw()};
  if(code!=='111'){
   const link=document.createElement('button');link.className='back77';link.textContent=L('Read topic|টপিক পড়ো')+' '+m.topic+' ↓';
   link.onclick=()=>{pause();const d=document.querySelectorAll('#courseTopics > details')[m.topic-1];d.open=true;d.querySelector('summary').focus({preventScroll:true});d.scrollIntoView({block:'start'})};
   q('.top77').firstChild.after(link);
  }
  q('.run77').onclick=()=>{
   if(timer){host.setAttribute('data-paused','');pause();return}
   let start=performance.now(),last=-100;
   let frac=ins(+slider.value,X);
   if(frac>=.999||!host.hasAttribute('data-paused'))frac=0;host.removeAttribute('data-paused');
   function step(t){
    let u=min(1,frac+max(0,t-start)/(m.art==="front"?11500:6500));
    if(t-last>=32||u===1){last=t;let before=slider.value;slider.value=X[2]+(X[3]-X[2])*u;if(before!==slider.value)draw()}
    if(u<1)timer=requestAnimationFrame(step);else pause();
   }
   q('.run77').textContent=L('Ⅱ Pause|Ⅱ থামাও');timer=requestAnimationFrame(step)
  }
 }
 show(0);
 new MutationObserver(()=>show(index)).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
 if(window.IntersectionObserver)new IntersectionObserver(entries=>{if(!entries[0].isIntersecting)pause()}).observe(host);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
 if(code!=='111'){
  function connect(){
   
   models.forEach((m,i)=>{
    const body=document.querySelectorAll('#courseTopics .topic-body')[m.topic-1];if(!body||body.querySelector('.jump77'))return;
    const button=document.createElement('button');button.className='jump77';button.textContent=L('Explore|পরীক্ষা করো')+' · '+L(m.name)+' ↗';
    button.onclick=()=>{show(i);host.scrollIntoView({block:'start'});q('.choices77 [aria-pressed=true],.run77')?.focus({preventScroll:true})};
    body.querySelector('.topic-key,.topic-relevance')?.after(button)
   })
  }
  connect();new MutationObserver(connect).observe(document.getElementById('courseTopics'),{childList:true})
 }
}
const id=new URLSearchParams(location.search).get('code')?.toUpperCase().trim().replace(/^MME\s+/,'');
const order99=window.MI360_COURSE_DATA?.levels.flatMap(level=>level.courses.map(c=>c.code))||['MME 111','MME 121'];
const at99=order99.indexOf(document.querySelector('.mi111-main')?'MME 111':'MME '+id);
if(at99>=0){
 const nav=document.createElement('nav');nav.className='courseNav99';nav.setAttribute('data-no-font-floor','');
 for(const dir of [-1,1]){
  const code=order99[at99+dir];if(!code)continue;
  const link=document.createElement('a');link.href=code==='MME 111'?'mme111.html':'course.html?code='+encodeURIComponent(code);
  link.textContent=dir<0?'← '+code:code+' →';if(dir>0)link.style.marginLeft='auto';nav.append(link)
 }
 document.querySelector('main').after(nav)
}
if(document.querySelector('#courseLab')&&Object.hasOwn(catalog,id))mount(document.querySelector('#courseLab'),catalog[id],id);
document.querySelectorAll('[data-bench]').forEach(n=>mount(n,[catalog[111].find(m=>m.topic===+n.dataset.bench)],'111'))
})();
