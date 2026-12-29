/* Original MI 360 explanatory models. Every diagram is computed locally from its controls. */
(()=>{
'use strict';
const host=document.querySelector('[data-mi-lab]');
if(!host)return;
const id=host.dataset.miLab;
const G='#f5c878',M='#71dfce',W='#f9ecdf',B='#af92d6',R='#ee927c',S='#6d5059',D='#210e19';
const {sin,cos,PI,sqrt,exp,log,pow,abs}=Math;
const A=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const pt=(x,y)=>x.toFixed(2)+','+y.toFixed(2);
const ln=(a,b,x,y,c=W,w=2,d='')=>'<path d="M'+pt(a,b)+' L'+pt(x,y)+'" stroke="'+c+'" stroke-width="'+w+'" stroke-dasharray="'+d+'"/>';
const path=(p,c=M,w=3,f='none')=>'<path d="'+p+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round" fill="'+f+'"/>';
const dot=(x,y,r=5,c=G)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
const ring=(x,y,r,c=G,w=2)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="none" stroke="'+c+'" stroke-width="'+w+'"/>';
const txt=(x,y,v,c=W,z=17,a='middle')=>'<text x="'+x+'" y="'+y+'" text-anchor="'+a+'" font-size="'+z+'" font-weight="500" fill="'+c+'">'+v+'</text>';
const box=(x,y,w,h,c=S,s='none',r=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'" stroke="'+s+'"/>';
const curve=(n,fn,c=M,w=3)=>path('M'+A(n+1,i=>(i?' L':'')+pt(...fn(i/n))),c,w);
const arr=(x,y,a,b,c=G,w=2)=>{let q=Math.atan2(b-y,a-x);return ln(x,y,a,b,c,w)+path('M'+pt(a-10*cos(q-.5),b-10*sin(q-.5))+' L'+pt(a,b)+' L'+pt(a-10*cos(q+.5),b-10*sin(q+.5)),c,w)};
const sphere=(x,y,r,c=G)=>dot(x,y,r,c)+dot(x,y,r,'url(#shine)')+ring(x,y,r,c,1);
const axes=(x,y)=>A(5,i=>ln(56,318-i*52,353,318-i*52,'#624156',1,'3 5'))+arr(55,319,360,319,W)+arr(55,320,55,73,W)+txt(353,348,x,G,17,'end')+txt(54,55,y,M,17,'start');
const spot=(x,y)=>ln(x,y,x,318,G,1.5,'4 5')+ring(x,y,8,G)+dot(x,y,4,W);
const frame=(body)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" aria-hidden="true" focusable="false" font-family="DejaVu Sans, sans-serif">
<defs><radialGradient id="paper"><stop stop-color="#462336"/><stop offset="1" stop-color="#210c19"/></radialGradient>
<radialGradient id="shine" cx=".31" cy=".24" r=".83"><stop stop-color="#fff" stop-opacity=".88"/><stop offset=".4" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#16071a" stop-opacity=".72"/></radialGradient>
<pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="10" cy="10" r="1" fill="#d09682" opacity=".14"/></pattern></defs>
<rect width="400" height="400" fill="url(#paper)"/><rect width="400" height="400" fill="url(#grid)"/>
<path d="M22 47V22H47 M353 22H378V47 M378 353V378H353 M47 378H22V353" stroke="#93674d" stroke-width="1.7" fill="none"/>
${body}</svg>`;
const defs={};
function add(key,title,axis,min,max,step,start,unit,formula,explain,draw){
 defs[key]={title,axis,min,max,step,start,unit,formula,explain,draw};
}
const f=(n,d=2)=>Number(n.toFixed(d)).toString();
const L=(a,b)=>[a,b];
add('DFT',L('Two peaks in a density profile','ঘনত্বের দুটি শিখর'),L('Centre spacing','কেন্দ্রের দূরত্ব'),0,4,.1,2.3,'σ','ρ(x) = g(x − d/2) + g(x + d/2)',L('Two unit-height Gaussians of width σ represent a line through a density field. Separate their centres and compare the midpoint. This sketch omits self-consistency and bonding.','একই প্রস্থের দুটি গাউসীয় বণ্টনের কেন্দ্র সরিয়ে মাঝের ঘনত্ব দেখুন। এটি ঘনত্বের রেখাচিত্র। ইলেকট্রনের স্বসংগত গণনা বা বন্ধন এখানে মডেল করা হয়নি।'),v=>{
 const g=x=>exp(-x*x/2),p=(t,s)=>g((t-.5)*8+s*v/2);
 return [axes('x / σ','ρ  (a.u.)')+curve(100,t=>[58+t*290,318-p(t,1)*106],G,2)+curve(100,t=>[58+t*290,318-p(t,-1)*106],B,2)+curve(100,t=>[58+t*290,318-(p(t,1)+p(t,-1))*106],M,4)+spot(203,318-g(v/2)*212),'ρ(0) = '+f(2*g(v/2),3)];
});
add('Quantum-ESPRESSO',L('Plane waves and the cutoff','সমতল তরঙ্গ ও শক্তিসীমা'),L('Wave index n','তরঙ্গের সূচক n'),1,6,1,3,'','Eₙ / E₁ = n²',L('A periodic cell of length L fits n wavelengths. Doubling n quadruples the kinetic energy. Test energy and forces against the cutoff for your own pseudopotential.','L দৈর্ঘ্যের পর্যাবৃত্ত কোষে nটি তরঙ্গ আঁটে। n দ্বিগুণ হলে গতিশক্তি চার গুণ হয়। নিজের সিউডোপটেনশিয়ালের জন্য শক্তি ও বলের অভিসৃতি যাচাই করুন।'),n=>[
 txt(200,72,'ψ(x) = sin(2πnx / L)',W,20)+ln(48,205,352,205,S)+A(2,i=>ln(48+304*i,105,48+304*i,302,G,2,'4 4'))+curve(240,t=>[48+304*t,205-80*sin(t*n*2*PI)],M,4)+arr(48,313,352,313,G)+txt(200,344,'L',G,20),'Eₙ = '+n*n+' E₁']);
add('VASP',L('Sampling reciprocal space','ব্যস্ত স্থানে নমুনা বিন্যাস'),L('Points per direction','প্রতি দিকে বিন্দু'),2,10,1,5,'','N = n × n',L('Each tile contributes one centred k point in this 2D example. A real calculation uses the crystal symmetry, cell shape and a third direction where needed.','দ্বিমাত্রিক উদাহরণে প্রতি ঘরের কেন্দ্রে একটি k বিন্দু আছে। বাস্তবে স্ফটিকের প্রতিসাম্য, কোষের আকৃতি ও তৃতীয় দিকও বিবেচ্য।'),n=>[
 txt(200,54,'kᵧ',M)+box(75,75,250,250,'#371728',G)+A(n-1,i=>ln(75,75+(i+1)*250/n,325,75+(i+1)*250/n,S,1)+ln(75+(i+1)*250/n,75,75+(i+1)*250/n,325,S,1))+A(n*n,i=>sphere(75+(i%n+.5)*250/n,75+(Math.floor(i/n)+.5)*250/n,Math.min(9,51/n),M))+txt(350,206,'kₓ',G)+txt(200,355,n+' × '+n,W,19),'N = '+n*n]);
add('CASTEP',L('A step towards equilibrium','সাম্যাবস্থার দিকে একটি ধাপ'),L('Bond length','বন্ধনের দৈর্ঘ্য'),1,3,.05,2.6,'Å','E = ½k(r − r₀)²,  F = −k(r − r₀)',L('Near the minimum, a spring with k = 2 eV/Å² and r₀ = 2 Å approximates a single bond. The slope sets the restoring force.','সর্বনিম্ন শক্তির কাছে একটি বন্ধনকে স্প্রিং ধরা হয়েছে। এখানে k = ২ eV/Å² ও r₀ = ২ Å। রেখার ঢাল থেকে প্রত্যাবর্তী বল বের হয়।'),r=>[
 axes('r (Å)','E (eV)')+curve(80,t=>[65+280*t,317-193*(2*t-1)**2],M,4)+spot(65+140*(r-1),317-193*(r-2)**2)+txt(205,343,'2')+txt(65,343,'1'),'F = '+f(-2*(r-2))+' eV/Å']);
add('DFT-Comparison',L('Compare cutoff conventions','কাটঅফের একক তুলনা'),L('Plane-wave cutoff','সমতল তরঙ্গের কাটঅফ'),10,100,5,50,'Ry','1 Ry ≈ 13.6057 eV',L('Convert the same energy between Quantum ESPRESSO and common VASP or CASTEP inputs. Equal units alone do not ensure equivalent bases, datasets or accuracy.','একই শক্তিকে Quantum ESPRESSO এবং VASP বা CASTEP-এর প্রচলিত এককে দেখুন। একই শক্তিসীমায়ও বেসিস, ডেটাসেট ও নির্ভুলতা আলাদা হতে পারে।'),n=>[
 A(3,i=>txt(55,84+95*i,['QE','VASP','CASTEP'][i],W,18,'start')+txt(348,84+95*i,i===0?n+' Ry':f(n*13.6057,1)+' eV',W,17,'end')+box(55,100+i*95,290,25,'#563043','none',5)+box(55,100+i*95,2.9*n,25,[G,M,B][i],'none',5)),f(n*13.6057)+' eV']);
add('Molecular-Dynamics',L('Tracking a particle','একটি কণার গতিপথ'),L('Elapsed time','অতিবাহিত সময়'),0,50,1,30,'fs','Δx = vₓ t',L('With no net force, a particle at 500 m/s travels in a straight line. In molecular dynamics, interactions change velocities at each integration step.','নিট বল শূন্য হলে ৫০০ m/s বেগে কণাটি সোজা চলে। আণবিক গতিবিদ্যায় পারস্পরিক বলের জন্য প্রতি ধাপে বেগ বদলাতে পারে।'),t=>[
 txt(200,72,'vₓ = 500 m/s',G,19)+box(48,110,304,175,'#311624',S,7)+ln(65,197,336,197,S,2,'5 4')+A(6,i=>ring(65+i*54,197,4,B))+arr(65,255,65+5.4*t,255,M)+sphere(65+5.4*t,197,19,G)+txt(65,317,'0')+txt(326,317,'0.25 Å'),'Δx = '+f(.005*t,3)+' Å']);
add('LAMMPS',L('Neighbour list and force cutoff','প্রতিবেশী তালিকা ও বলের সীমা'),L('Cutoff radius','কাটঅফ ব্যাসার্ধ'),1,2.8,.1,2.1,'a','rₗᵢₛₜ = r_c + 0.3a',L('Gold marks neighbours inside the force cutoff on a square lattice. The dashed skin lets the code reuse its neighbour list between updates.','বর্গাকার জালে সোনালি বিন্দুগুলো বলের সীমার ভেতরে। বাইরের ভাঙা রেখা পর্যন্ত বাড়তি জায়গার জন্য প্রতিটি ধাপে তালিকা বদলাতে হয় না।'),v=>{
 let count=0;
 const grid=A(49,i=>{const x=i%7-3,y=Math.floor(i/7)-3,d=Math.hypot(x,y); if(d&&d<=v)count++;return sphere(200+x*46,200+y*46,d?7:13,!d?M:d<=v?G:d<=v+.3?B:'#91687b')});
 return [grid+ring(200,200,v*46,G,2)+'<g stroke-dasharray="5 5">'+ring(200,200,(v+.3)*46,M,1.6)+'</g>','N (r ≤ r_c) = '+count];
});
add('Interatomic-Potentials',L('Lennard–Jones pair energy','লেনার্ড–জোন্স যুগল শক্তি'),L('Reduced separation','আপেক্ষিক দূরত্ব'),.95,2.5,.01,1.12,'σ','U/ε = 4[(σ/r)¹² − (σ/r)⁶]',L('The energy minimum is −ε at r = 2¹⁄⁶σ. Compression raises repulsion sharply. This potential describes a simple pair interaction.','r = ২¹⁄⁶σ দূরত্বে শক্তি সর্বনিম্ন −ε। দূরত্ব কমালে বিকর্ষণ দ্রুত বাড়ে। এটি সরল যুগল মিথস্ক্রিয়ার মডেল।'),v=>{
 const U=x=>4*(x**-12-x**-6),xy=x=>[60+185*(x-.95),202-84*U(x)];
 return [axes('r / σ','U / ε')+ln(55,202,350,202,W,1,'5 4')+txt(39,207,'0')+txt(36,292,'−1')+curve(220,t=>xy(.95+t*1.55),M,4)+spot(...xy(v))+txt(182,276,'rₘᵢₙ',G),'U / ε = '+f(U(v),3)];
});
add('MD-Analysis',L('Diffusion from displacement','সরণ থেকে ব্যাপন'),L('Diffusion coefficient','ব্যাপন সহগ'),.01,.12,.01,.07,'Å²/ps','MSD = 6Dt',L('In the 3D diffusive regime, the slope is six times D. Fit unwrapped trajectories after the ballistic interval. Here t = 10 ps.','ত্রিমাত্রিক ব্যাপনে রেখার ঢাল D-এর ছয় গুণ। শুরুর সরল গতির পর সীমানা পেরোনো পথ ঠিক করে ফিট করুন। এখানে t = ১০ ps।'),d=>[
 axes('t (ps)','MSD (Å²)')+curve(2,t=>[55+t*290,318-1800*d*t],M,4)+A(5,i=>dot(55+(i+1)*58,318-360*d*(i+1),5,G))+txt(52,344,'0')+txt(347,300-1800*d,'10',G),f(60*d)+' Å²']);
add('MD-Software-Comparison',L('Time step and trajectory length','সময়ধাপ ও গতিপথের দৈর্ঘ্য'),L('Integration time step','ইন্টিগ্রেশনের সময়ধাপ'),.25,2,.25,1,'fs','t = N Δt',L('Compare sampling at a fixed 10,000 steps. These dots illustrate sampling intervals. A longer simulated time is useful only if the integrator is stable.','১০,০০০ ধাপে মোট সময় তুলনা করুন। বিন্দুগুলো নমুনার ব্যবধান বোঝায়। ইন্টিগ্রেটর স্থিতিশীল থাকলেই দীর্ঘ সময়ের ফল কাজে লাগে।'),v=>[
 txt(200,75,'N = 10 000',W,19)+curve(160,t=>[50+300*t,200-63*sin(4*PI*t)],B,3)+A(Math.floor(16/v)+1,i=>dot(50+300*i*v/16,200-63*sin(4*PI*i*v/16),5,M))+arr(50,307,350,307,G)+txt(200,338,'t →',G,19),'t = '+f(v*10)+' ps']);
function mesh(n,warp=0){
 const at=(i,j)=>[60+280*i/n,85+230*j/n+warp*sin(i*PI/n)*j/n];
 return box(60,85,280,230,'#311725')+A(n+1,i=>A(n+1,j=>(i<n?ln(...at(i,j),...at(i+1,j),M,1.6):'')+(j<n?ln(...at(i,j),...at(i,j+1),M,1.6):'')+(i<n&&j<n?ln(...at(i,j),...at(i+1,j+1),G,1.5):'')+dot(...at(i,j),2,W)));
}
add('Engineering-Simulation-Academy',L('Mesh refinement','মেশ পরিমার্জন'),L('Segments per side','প্রতি বাহুর ভাগ'),2,12,1,5,'','N△ = 2n²',L('Each rectangle splits into two triangles. Halving the element size in both directions quadruples the count. Check the quantity of interest on successive meshes.','প্রতিটি আয়তকে দুটি ত্রিভুজে ভাগ করা হয়েছে। দুই দিকের ধাপ অর্ধেক করলে সংখ্যা চার গুণ হয়। পরপর কয়েকটি মেশে কাঙ্ক্ষিত ফল তুলনা করুন।'),n=>[mesh(n)+txt(200,55,n+' × '+n,G,21),'N = '+2*n*n]);
add('ANSYS-Mechanical',L('Cantilever deflection','ক্যান্টিলিভারের বক্রতা'),L('Tip load','প্রান্তের ভার'),0,100,5,65,'N','δ = PL³ / (3EI)',L('A slender beam has L = 0.30 m, E = 200 GPa and I = 10⁻⁸ m⁴. The tip displacement is magnified in the drawing. Use small-deflection theory.','সরু বিমে L = ০.৩০ m, E = ২০০ GPa ও I = ১০⁻⁸ m⁴। অল্প বেঁকে যাওয়ার সূত্র প্রয়োগ করা হয়েছে। চিত্রে সরণ বড় করে দেখানো হয়েছে।'),n=>[
 box(44,100,24,185,S)+A(8,i=>ln(44,120+i*21,68,101+i*21,G))+ln(68,173,335,173,S,2,'4 5')+curve(70,t=>[68+260*t,173+n*t*t*(3-t)/2],M,13)+arr(328,88,328,160+n,G,3)+txt(322,70,'P',G,22)+arr(69,312,328,312,W)+txt(193,344,'L = 300 mm'),'δ = '+f(n*.0045,4)+' mm']);
add('ANSYS-Fluent',L('Laminar pipe flow','নলে স্তরীভূত প্রবাহ'),L('Mean velocity','গড় বেগ'),.01,.18,.01,.1,'m/s','Re = ρVD / μ',L('Water-like fluid with ρ = 1000 kg/m³, μ = 0.001 Pa·s and D = 10 mm. Fully developed laminar flow has a parabolic profile with centre speed 2V.','তরলের ρ = ১০০০ kg/m³, μ = ০.০০১ Pa·s ও নলের ব্যাস ১০ mm। সুগঠিত স্তরীভূত প্রবাহে বেগের প্রোফাইল পরাবৃত্তাকার। কেন্দ্রে বেগ ২V।'),v=>[
 box(45,90,310,220,'#2a1928')+ln(45,90,355,90,G,6)+ln(45,310,355,310,G,6)+A(9,i=>arr(72,112+i*22,72+1490*v*(1-((i-4)/5)**2),112+i*22,M))+curve(60,t=>[72+1490*v*(1-(t*2-1)**2),90+220*t],W)+txt(200,60,'u(r)',G,22),'Re = '+Math.round(v*10000)]);
add('ANSYS-CFX',L('Impeller tip speed','ইমপেলারের প্রান্তের বেগ'),L('Shaft rotation','শ্যাফটের ঘূর্ণন'),300,3000,100,1700,'rpm','u = 2πrN / 60',L('For a rotor of radius 0.10 m the tip velocity is tangential. The arrow shows blade speed. The fluid velocity also depends on slip and flow conditions.','০.১০ m ব্যাসার্ধের রোটরের প্রান্তে বেগ স্পর্শক বরাবর। তীরটি ব্লেডের বেগ দেখায়। তরলের বেগ স্লিপ ও প্রবাহের অবস্থার ওপরও নির্ভর করে।'),n=>[
 ring(200,220,126,S)+A(8,i=>'<g transform="rotate('+i*45+' 200 220)">'+path('M188 196 Q166 130 200 94 Q181 141 213 195 Z',M,2,'#377278')+'</g>')+sphere(200,220,32,G)+ln(200,220,200,94,W,2,'5 5')+arr(200,94,200+n/21,94,G,4)+txt(200+n/42,70,'u',G,21),'u = '+f(PI*n/300)+' m/s']);
add('Abaqus',L('Uniaxial elastic response','এক অক্ষে স্থিতিস্থাপক সাড়া'),L('Axial strain','অক্ষীয় বিকৃতি'),0,.15,.005,.08,'%','σ = E ε',L('Assume linear elasticity with E = 100 GPa. Divide the percentage strain by 100 before multiplying. Yielding and unloading are outside this model.','E = ১০০ GPa ধরে সরল স্থিতিস্থাপক মডেল ব্যবহার করা হয়েছে। শতকরা বিকৃতিকে ১০০ দিয়ে ভাগ করুন। এখানে স্থায়ী বিকৃতি অন্তর্ভুক্ত নেই।'),v=>[
 axes('ε (%)','σ (MPa)')+ln(55,318,345,108,M,4)+spot(55+290*v/.15,318-1400*v)+txt(36,113,'150',M,14)+txt(326,87,'E',G,23)+txt(55,342,'0'),'σ = '+f(1000*v)+' MPa']);
add('OpenFOAM',L('Courant number','কুরান্ট সংখ্যা'),L('Time step','সময়ধাপ'),.1,2,.1,.8,'ms','Co = |u| Δt / Δx',L('A fluid moving at 1 m/s crosses 1 mm cells. Co counts how many cells it traverses in one step. The stable range depends on the numerical scheme.','১ m/s বেগে প্রবাহিত তরল ১ mm ঘর পার হয়। এক ধাপে কয়টি ঘর পেরোয় তা Co দেখায়। স্থিতিশীলতার সীমা সংখ্যাতাত্ত্বিক পদ্ধতির ওপর নির্ভরশীল।'),v=>[
 A(4,i=>box(46+77*i,126,77,150,'#381b2c',M))+arr(85,201,85+77*v,201,G,4)+sphere(85+77*v,201,12,G)+ln(85,113,85,290,W,1,'3 4')+txt(200,78,'u Δt',G,22)+arr(123,306,200,306,W)+txt(162,339,'Δx'),'Co = '+f(v)]);
add('COMSOL',L('Joule heating','জুল তাপ'),L('Applied voltage','প্রয়োগ করা বিভব'),0,12,.5,8,'V','P = V² / R',L('A 12 Ω resistor with temperature-independent resistance converts electrical power to heat. The glow encodes power, not a predicted temperature.','১২ Ω রোধের মান ধ্রুব ধরে বিদ্যুৎ থেকে তাপ তৈরির হার দেখুন। উজ্জ্বলতা ক্ষমতার সূচক। তাপমাত্রা জানতে তাপ পরিবহনের মডেল লাগবে।'),v=>[
 ring(200,198,56+v*6,R,1)+dot(200,198,v*8,'#f68d5540')+path('M49 198 H95 L110 168 L140 228 L170 168 L200 228 L230 168 L260 228 L290 168 L305 198 H351',G,5)+txt(200,118,'R = 12 Ω',W,19)+txt(200,345,'P ∝ V²',M,19),'P = '+f(v*v/12)+' W']);
add('Materials-Thermodynamics-Devices-Academy',L('Thermal energy scale','তাপশক্তির স্কেল'),L('Absolute temperature','পরম তাপমাত্রা'),100,1000,10,300,'K','E = k_B T',L('Compare kBT with an energy barrier. This is a thermal energy scale for one particle, not its total internal energy.','শক্তিবাধার সঙ্গে kBT তুলনা করুন। এটি একটি কণার তাপশক্তির স্কেল। মোট অভ্যন্তরীণ শক্তি আলাদাভাবে নির্ণয় করতে হয়।'),v=>[
 axes('T (K)','kBT (meV)')+ln(55,318,350,103,M,4)+spot(55+v*.295,318-.215*v)+txt(54,344,'0')+txt(335,88,'1000 K',G),'kBT = '+f(.08617333*v)+' meV']);
add('CALPHAD-Fundamentals',L('Mixing free energy','মিশ্রণের মুক্ত শক্তি'),L('Interaction parameter','মিথস্ক্রিয়া পরামিতি'),0,4,.1,2.7,'RT','ΔG/RT = x ln x + (1−x) ln(1−x) + ωx(1−x)',L('For a symmetric regular solution, ω = Ω/RT. A double well emerges above ω = 2. Equilibrium compositions require the common tangent.','প্রতিসম রেগুলার দ্রবণে ω = Ω/RT। ω দুইয়ের বেশি হলে দুটি স্থানীয় নিম্নবিন্দু দেখা যায়। সাম্য সংযুক্তি পেতে সাধারণ স্পর্শক প্রয়োজন।'),v=>{
 const g=x=>(x?x*log(x):0)+(1-x?(1-x)*log(1-x):0)+v*x*(1-x);
 return [axes('x','ΔG / RT')+ln(55,157,350,157,W,1,'4 4')+txt(37,163,'0')+curve(150,t=>[56+294*t,157-215*g(t)],M,4)+spot(203,157-215*g(.5))+txt(55,343,'0')+txt(342,343,'1'),'ΔG(½)/RT = '+f(g(.5),3)];
});
add('Semiconductor-Device-Physics',L('Band gap and photon threshold','ব্যান্ড গ্যাপ ও ফোটনের সীমা'),L('Band gap','ব্যান্ড গ্যাপ'),.7,2.5,.05,1.1,'eV','λ = hc / Eɡ',L('The photon energy equals the gap at this wavelength. Real absorption also depends on momentum, selection rules and temperature.','এই তরঙ্গদৈর্ঘ্যে ফোটনের শক্তি ব্যান্ড গ্যাপের সমান। বাস্তব শোষণ ভরবেগ, নির্বাচনের নিয়ম ও তাপমাত্রার ওপরও নির্ভরশীল।'),v=>[
 box(55,294-77*v-35,290,35,'#31685e',M,4)+box(55,294,290,35,'#744359',G,4)+txt(200,282-77*v,'E_c',W,19)+txt(200,318,'Eᵥ',W,19)+arr(200,291,200,299-77*v,W,3)+txt(231,300-38*v,'Eɡ',G,20),'λ ≈ '+Math.round(1239.842/v)+' nm']);
add('Thermo-Calc',L('The lever rule','লিভার সূত্র'),L('Overall B content','মোট B-এর পরিমাণ'),20,80,1,45,'wt%','wβ = (C₀ − Cα) / (Cβ − Cα)',L('At a fixed temperature the tie-line ends are 20 and 80 wt% B. The phase fractions here are by mass.','নির্দিষ্ট তাপমাত্রায় টাই লাইনের দুই প্রান্তে B-এর পরিমাণ ২০ ও ৮০ wt%। এখানে ভরভিত্তিক দশার ভগ্নাংশ দেখানো হয়েছে।'),v=>{
 const r=(v-20)/60;
 return [txt(78,80,'α',M,28)+txt(322,80,'β',G,28)+ln(70,152,330,152,W,3)+dot(70,152,9,M)+dot(330,152,9,G)+txt(70,184,'20')+txt(330,184,'80')+path('M'+pt(70+r*260,152)+' l-10 19 h20 Z',W,2,W)+txt(70+260*r,129,v+'%',W,18)+box(60,242,280*(1-r),40,M)+box(60+280*(1-r),242,280*r,40,G)+txt(200,325,'α + β',W,21),'wβ = '+f(100*r,1)+'%'];
});
add('Pandat',L('Ideal liquid activity','আদর্শ তরলের সক্রিয়তা'),L('Mole fraction of B','B-এর মোল ভগ্নাংশ'),.05,.95,.05,.35,'','aᵢ = γᵢxᵢ',L('Take γA = γB = 1 and a pure-component reference state. Measured or assessed activity coefficients can shift both lines away from ideality.','বিশুদ্ধ উপাদানকে মানদণ্ড ধরে γA = γB = ১ নেওয়া হয়েছে। বাস্তব দ্রবণে সক্রিয়তা সহগ ভিন্ন হলে রেখা দুটিও বদলাবে।'),v=>[
 axes('xB','aᵢ')+ln(55,318,349,102,G,4)+ln(55,102,349,318,M,4)+txt(77,94,'A',M,21)+txt(336,90,'B',G,21)+ln(55+294*v,102,55+294*v,318,W,1,'4 5')+dot(55+294*v,318-216*v,7,G)+dot(55+294*v,102+216*v,7,M),'aA = '+f(1-v)+'   ·   aB = '+f(v)]);
add('JMatPro',L('Isothermal transformation','সমতাপীয় রূপান্তর'),L('Holding time','অপেক্ষার সময়'),0,100,2,46,'s','X = 1 − exp[−(t/45 s)²]',L('An illustrative Avrami model uses exponent 2 and time scale 45 s. Fit both to material-specific data before interpreting heat treatment.','উদাহরণের অ্যাভরামি মডেলে সূচক ২ ও সময়ের স্কেল ৪৫ s। তাপপ্রক্রিয়া বিশ্লেষণের আগে নিজস্ব উপাদানের ডেটা দিয়ে মান দুটি ফিট করুন।'),v=>{
 const x=t=>1-exp(-((t/45)**2));return [axes('t (s)','X')+txt(39,111,'1')+curve(100,t=>[55+292*t,318-212*x(100*t)],M,4)+spot(55+2.92*v,318-212*x(v))+txt(55,345,'0'),'X = '+f(100*x(v),1)+'%'];
});
add('pycalphad',L('Ideal configurational entropy','আদর্শ বিন্যাসগত এনট্রপি'),L('Mole fraction of B','B-এর মোল ভগ্নাংশ'),.01,.99,.01,.5,'','ΔS = −R [x ln x + (1−x) ln(1−x)]',L('For two randomly mixed species the entropy of mixing peaks at equal fractions. Assumes one sublattice with independent sites.','দুই প্রজাতি এলোমেলোভাবে মিশলে সমান মোল ভগ্নাংশে মিশ্রণ এনট্রপি সর্বোচ্চ হয়। একটিমাত্র উপজালের স্থানগুলোকে স্বাধীন ধরা হয়েছে।'),v=>{
 const h=x=>x>0&&x<1?-8.31446*(x*log(x)+(1-x)*log(1-x)):0;
 return [axes('xB','ΔS (J mol⁻¹ K⁻¹)')+curve(100,t=>[55+295*t,318-36*h(t)],G,4)+spot(55+295*v,318-36*h(v))+txt(203,91,'R ln 2',M),f(h(v),3)+' J mol⁻¹ K⁻¹'];
});
add('SCAPS-1D',L('Power from a solar cell','সৌরকোষের বৈদ্যুতিক ক্ষমতা'),L('Operating voltage','কার্যকর বিভব'),0,.8,.01,.63,'V','P = VJ,  J = 35[1 − (V/0.8)⁸]',L('Trace a point on an illustrative current–voltage curve. Power per area vanishes at open and short circuit. The model omits material and interface losses.','উদাহরণের কারেন্ট–ভোল্টেজ রেখায় বিন্দুটি সরান। খোলা ও শর্ট সার্কিটে একক ক্ষেত্রফলের ক্ষমতা শূন্য। স্তর ও সংযোগের ক্ষতি এখানে ধরা হয়নি।'),v=>{
 const j=x=>35*(1-(x/.8)**8);
 return [axes('V (V)','J (mA/cm²)')+box(55,318-6*j(v),360*v,6*j(v),'#bc8b454d',G)+curve(100,t=>[55+288*t,318-6*j(.8*t)],M,4)+spot(55+360*v,318-6*j(v))+txt(33,114,'35')+txt(321,78,'0.8 V',G),f(j(v)*v)+' mW/cm²'];
});
add('wxAMPS',L('Light through an absorber','শোষক স্তরে আলোর ক্ষয়'),L('Film thickness','স্তরের পুরুত্ব'),0,1000,25,400,'nm','I / I₀ = exp(−αd)',L('At one wavelength, α = 5 × 10⁴ cm⁻¹. Ignore reflection and interference. Absorbed photons need not become collected charge carriers.','একটি তরঙ্গদৈর্ঘ্যে α = ৫ × ১০⁴ cm⁻¹। প্রতিফলন ও ব্যতিচার উপেক্ষা করা হয়েছে। সব শোষিত ফোটন থেকে চার্জ সংগ্রহ করা যায় না।'),v=>{
 const q=exp(-v*.005);return [axes('d (nm)','I / I₀')+box(56,93,v*.288,224,'#f5c87824')+curve(100,t=>[55+288*t,318-213*exp(-5*t)],M,4)+spot(55+.288*v,318-213*q)+txt(37,110,'1')+txt(55,342,'0'),f(100*q,1)+'%'];
});
add('Silvaco-ATLAS',L('An abrupt p–n junction','আকস্মিক p–n জাংশন'),L('Doping ratio','ডোপিংয়ের অনুপাত'),.25,4,.25,2,'','N_A xₚ = N_D xₙ',L('Set the ratio NA/ND and follow the two depletion widths. The total width is scaled to fit, so only the relative shares are shown.','NA/ND বদলে দুই পাশের নিঃশেষিত অঞ্চলের প্রস্থ দেখুন। মোট প্রস্থ স্থির স্কেলে আঁকা হয়েছে। কেবল আপেক্ষিক অংশ তুলনা করুন।'),v=>{
 const x=55+290/(1+v);return [txt(200,64,'N_A / N_D',W,19)+box(55,110,x-55,152,'#427d78',M)+box(x,110,345-x,152,'#854957',R)+ln(x,90,x,287,W,3)+txt((55+x)/2,147,'p',W,23)+txt((345+x)/2,147,'n',W,23)+A(3,i=>txt(55+(x-55)*(i+.5)/3,214,'−',W,19)+txt(x+(345-x)*(i+.5)/3,214,'+',W,19))+txt((55+x)/2,311,'xₚ',M,21)+txt((345+x)/2,311,'xₙ',R,21),'xₙ / xₚ = '+f(v)];
});
add('Synopsys-Sentaurus-TCAD',L('Ideal diode current','আদর্শ ডায়োডের তড়িৎপ্রবাহ'),L('Forward bias','সম্মুখ বায়াস'),0,.6,.01,.46,'V','I = Iₛ [exp(V/Vₜ) − 1]',L('At 300 K take VT = 25.85 mV, ideality factor 1 and IS = 1 pA. The vertical axis is logarithmic in 1 + I/IS. Real series resistance limits the rise.','৩০০ K তাপমাত্রায় VT = ২৫.৮৫ mV, আদর্শতা গুণক ১ ও IS = ১ pA। উল্লম্ব অক্ষে ১ + I/IS-এর লগ দেখানো হয়েছে। বাস্তবে রোধ প্রবাহ সীমিত করে।'),v=>[
 axes('V (V)','log₁₀(1 + I/Iₛ)')+ln(55,318,345,98,M,4)+spot(55+290*v/.6,318-220*v/.6)+txt(34,105,'10')+txt(55,344,'0'),'I = '+Math.expm1(v/.02585).toExponential(2)+' A']);
add('Supporting-Tools-Advanced-Computing',L('Memory for a 3D field','ত্রিমাত্রিক ক্ষেত্রের মেমরি'),L('Nodes along one edge','একটি ধার বরাবর নোড'),16,256,16,128,'','M = 8n³ bytes',L('One double-precision scalar is stored per grid point. Doubling each dimension uses eight times as much memory. Solver work arrays need extra space.','প্রতি বিন্দুতে একটি ৮ বাইটের মান থাকে। তিনটি মাত্রাই দ্বিগুণ করলে আট গুণ মেমরি লাগে। সলভারের কাজের জন্য বাড়তি জায়গা প্রয়োজন।'),v=>{
 const a=40+v*.64,x=200-a*.65,y=200-a*.35;
 return [A(6,i=>box(x+i*a*.06,y-i*a*.06,a,a,'#341d2a85',i===5?G:M))+txt(200,358,v+'³',W,22),f(8*v**3/1048576,4)+' MiB'];
});
add('Python-Jupyter',L('Residuals in a linear fit','রৈখিক ফিটের অবশিষ্ট ত্রুটি'),L('Trial slope m','পরীক্ষামূলক ঢাল m'),.4,1.4,.05,.75,'','SSE = Σ(yᵢ − mxᵢ)²',L('Use the five synthetic observations and keep the intercept at zero. Adjust the slope to minimise the sum of squared residuals.','পাঁচটি কৃত্রিম পর্যবেক্ষণের জন্য ছেদক শূন্য রাখুন। ঢাল বদলে অবশিষ্ট ত্রুটির বর্গের যোগফল সর্বনিম্ন করুন।'),v=>{
 const obs=[1,2.3,2.7,4.4,4.8];let s=0;
 return [axes('x','y')+ln(55,318,340,318-v*155,M,4)+A(5,i=>{const x=55+57*(i+1),y=318-31*obs[i];s+=(obs[i]-v*(i+1))**2;return ln(x,y,x,318-31*v*(i+1),R,3)+dot(x,y,6,G)}),'SSE = '+f(s,3)];
});
const cube=(a,face=false)=>{
 const p=(x,y,z)=>[200+(x-y)*a*.84,200+(x+y-1)*a*.40+(.5-z)*a];
 let s='';
 for(let i=0;i<8;i++){
  const x=i&1,y=i>>1&1,z=i>>2;
  if(!x)s+=ln(...p(x,y,z),...p(1,y,z),S,3);
  if(!y)s+=ln(...p(x,y,z),...p(x,1,z),S,3);
  if(!z)s+=ln(...p(x,y,z),...p(x,y,1),S,3);
 }
 return s+A(8,i=>sphere(...p(i&1,i>>1&1,i>>2),9,G))+(face?A(6,i=>{let v=[.5,.5,.5];v[Math.floor(i/2)]=i%2;return sphere(...p(...v),10,M)}):'');
};
add('ASE-pymatgen',L('FCC nearest neighbours','FCC স্ফটিকের নিকটতম প্রতিবেশী'),L('Cell edge a','কোষের ধার a'),3,5,.05,4.05,'Å','d = a / √2',L('Gold corner sites and green face centres make four atoms per conventional FCC cell after sharing. Half a face diagonal gives the nearest-neighbour distance.','সোনালি কোণের ও সবুজ তলকেন্দ্রের পরমাণুর অংশ মিলিয়ে প্রচলিত FCC কোষে চারটি পরমাণু। তলের কর্ণের অর্ধেক নিকটতম দূরত্ব।'),v=>[cube(v*34,true),'d = '+f(v/sqrt(2),3)+' Å']);
add('Gmsh-SALOME',L('Interior nodes and boundaries','ভেতরের ও সীমানার নোড'),L('Divisions along a side','বাহুর বিভাজন'),2,10,1,6,'','Nᵢ = (n−1)²',L('The perimeter is highlighted in gold. Count the interior nodes separately before assigning boundary conditions to a discretised region.','সোনালি রেখা বাইরের সীমানা দেখায়। সীমানার শর্ত বসানোর আগে ভেতরের নোডগুলো আলাদা করে গুনুন।'),v=>[
 mesh(v)+box(60,85,280,230,'none',G)+A(v+1,i=>dot(60+280*i/v,85,5,G)+dot(60+280*i/v,315,5,G)+dot(60,85+230*i/v,5,G)+dot(340,85+230*i/v,5,G))+txt(200,56,'N = '+(v+1)**2),'Nᵢ = '+(v-1)**2]);
add('Scientific-Visualization',L('Contour levels','সমমান রেখা'),L('Number of contours','রেখার সংখ্যা'),3,12,1,7,'','z = exp[−(x² + y²)]',L('Equally spaced values of z form concentric contours. Closely spaced curves indicate a large gradient. The colour ramp orders the levels.','z-এর সমান ধাপ থেকে সমকেন্দ্রিক রেখা তৈরি হয়। রেখাগুলো যত কাছাকাছি, স্থানীয় ঢাল তত বেশি। রং মানের ক্রম দেখায়।'),v=>[
 A(v,i=>dot(200,188,87*sqrt(-log((i+1)/(v+1))),'hsl('+(208-162*i/(v-1))+' 60% '+(24+47*i/(v-1))+'%)')+ring(200,188,87*sqrt(-log((i+1)/(v+1))),W,1))+A(v,i=>box(71+258*i/v,345,258/v,12,'hsl('+(208-162*i/(v-1))+' 60% '+(24+47*i/(v-1))+'%)'))+txt(55,358,'0')+txt(344,358,'1'),'Δz = '+f(1/(v+1),3)]);
add('Materials-Machine-Learning',L('Error on held-out data','পরীক্ষার ডেটায় ত্রুটি'),L('Systematic prediction bias','পূর্বাভাসের পক্ষপাত'),-1,1,.1,.4,'eV','RMSE = √[Σ(ŷ − y)² / n]',L('Each point is an illustrative held-out prediction. The diagonal is perfect agreement. A smaller test error alone cannot rule out leakage between related materials.','প্রতি বিন্দু আলাদা রাখা নমুনার কৃত্রিম পূর্বাভাস। কর্ণ বরাবর পূর্বাভাস নির্ভুল। ছোট ত্রুটি দিয়ে একই পরিবারের ডেটা ফাঁসের ঝুঁকি বাতিল করা যায় না।'),v=>{
 let s=0;
 return [axes('E (eV)','E predicted (eV)')+ln(55,318,349,89,G,2,'7 5')+A(9,i=>{const x=1.4+.52*i,e=(i%3-1)*.25+v;s+=e*e;return dot(55+42*x,318-229/7*(x+e),6,M)}),'RMSE = '+f(sqrt(s/9),3)+' eV'];
});
add('HPC-Computing',L('The serial bottleneck','ক্রমিক অংশের সীমাবদ্ধতা'),L('Parallel fraction','সমান্তরাল অংশ'),.5,.99,.01,.9,'','S = 1 / [(1−p) + p/N]',L('Amdahl’s law for a fixed task. The dashed line shows ideal speedup. The highlighted result uses 16 workers and ignores communication overhead.','নির্দিষ্ট কাজের জন্য অ্যামডালের সূত্র। ভাঙা রেখায় আদর্শ গতিবৃদ্ধি। ফলটি ১৬টি কর্মী ধরে হিসাব করা হয়েছে। যোগাযোগের সময় বাদ দেওয়া হয়েছে।'),v=>{
 const s=n=>1/(1-v+v/n);return [axes('N','S')+ln(55,318,348,102,G,2,'6 4')+curve(100,t=>[55+(1+15*t)*293/16,318-13.5*s(1+15*t)],M,4)+spot(348,318-13.5*s(16))+txt(38,109,'16')+txt(339,342,'16'),'S₁₆ = '+f(s(16))+'×'];
});
add('ansys-multiphysics',L('One-way thermal loading','একমুখী তাপীয় লোড'),L('Temperature rise','তাপমাত্রা বৃদ্ধি'),0,100,5,50,'K','ΔL = α L ΔT',L('A free-ended, 100 mm bar with α = 12 × 10⁻⁶ K⁻¹ expands from the left support. The offset is magnified. Constrain both ends to change the problem to thermal stress.','বাঁ প্রান্ত আটকানো ১০০ mm দণ্ডের α = ১২ × ১০⁻⁶ K⁻¹। প্রসারণ বড় করে দেখানো হয়েছে। দুই প্রান্ত আটকে দিলে তাপীয় পীড়ন তৈরি হবে।'),v=>[
 box(52,110,18,177,S)+box(70,159,198+v*.74,78,'#975551',G,4)+ln(268,93,268,292,M,2,'5 4')+txt(170,203,'100 mm',W,22)+arr(268,269,268+v*.74,269,G)+txt(204,325,'ΔL',G,22),'ΔL = '+f(v*.0012,4)+' mm']);
add('materials-studio',L('Density of an FCC cell','FCC কোষের ঘনত্ব'),L('Cell edge','কোষের ধার'),3.8,4.3,.01,4.05,'Å','ρ = 4M / (Nₐ a³)',L('Four aluminium atoms occupy the conventional cell. Use molar mass 26.98154 g/mol and convert Å³ to cm³. This checks cell geometry before any energy calculation.','প্রচলিত কোষে চারটি অ্যালুমিনিয়াম পরমাণু। মোলার ভর ২৬.৯৮১৫৪ g/mol। Å³ থেকে cm³-এ রূপান্তর করুন। শক্তি গণনার আগেই কোষ পরীক্ষা করুন।'),v=>[
 cube((v-3.8)*104+116,true),f(4*26.98154/(.602214076*v**3),4)+' g/cm³']);
add('medea',L('Energy versus volume','আয়তনের সঙ্গে শক্তির পরিবর্তন'),L('Volume per atom','প্রতি পরমাণুর আয়তন'),15,18,.05,17.25,'Å³','ΔE = B₀ (V−V₀)² / (2V₀)',L('Synthetic quadratic around V₀ = 16.5 Å³ per atom, B₀ = 0.5 eV/Å³. A fitted minimum must sit inside the sampled interval.','প্রতি পরমাণুতে V₀ = ১৬.৫ Å³ ও B₀ = ০.৫ eV/Å³ ধরে কৃত্রিম দ্বিঘাত রেখা। ফিট করা সর্বনিম্ন বিন্দু নমুনার সীমার মধ্যে থাকা উচিত।'),v=>{
 const E=t=>(t-16.5)**2/66;
 return [axes('V (Å³/atom)','ΔE (meV/atom)')+curve(100,t=>[60+288*t,314-5900*E(15+3*t)],M,4)+A(7,i=>dot(60+48*i,314-5900*E(15+.5*i),5,B))+spot(60+96*(v-15),314-5900*E(v))+txt(204,345,'16.5',G),f(1000*E(v),3)+' meV/atom'];
});
add('avogadro',L('Geometry of a water molecule','পানির অণুর জ্যামিতি'),L('H–O–H angle','H–O–H কোণ'),80,150,.5,104.5,'°','d(H,H) = 2r sin(θ/2)',L('Hold both O–H distances at 0.9572 Å and vary the angle. This construction checks coordinates. It does not optimise the molecular energy.','দুটি O–H দূরত্বই ০.৯৫৭২ Å রেখে কোণ পাল্টান। এই নির্মাণ দিয়ে স্থানাঙ্ক পরীক্ষা করা যায়। শক্তি সর্বনিম্ন করার গণনা এখানে করা হয়নি।'),v=>{
 const h=v*PI/360,x=132*sin(h),y=145+132*cos(h);
 return [ln(200,145,200-x,y,W,10)+ln(200,145,200+x,y,W,10)+curve(80,t=>[200+65*sin((t*2-1)*h),145+65*cos((t*2-1)*h)],G)+sphere(200,145,35,R)+txt(200,151,'O',D,21)+A(2,i=>sphere(200+(2*i-1)*x,y,22,W)+txt(200+(2*i-1)*x,y+6,'H',D,18))+ln(200-x,y+35,200+x,y+35,M,2,'4 4')+txt(200,344,v+'°',G,20),'d(H,H) = '+f(1.9144*sin(h),4)+' Å'];
});
const config=defs[id];
if(!config)return;
const ref=({"DFT":["Hohenberg & Kohn","https://doi.org/10.1103/PhysRev.136.B864"],"Quantum-ESPRESSO":["Quantum ESPRESSO · ecutwfc","https://www.quantum-espresso.org/Doc/INPUT_PW.html"],"VASP":["VASP · KPOINTS","https://www.vasp.at/wiki/index.php/KPOINTS"],"CASTEP":["CASTEP","https://castep-docs.github.io/castep-docs/"],"DFT-Comparison":["PWscf","https://www.quantum-espresso.org/Doc/INPUT_PW.html"],"Molecular-Dynamics":["LAMMPS · NVE","https://docs.lammps.org/fix_nve.html"],"LAMMPS":["LAMMPS · neighbour lists","https://docs.lammps.org/neighbor.html"],"Interatomic-Potentials":["LAMMPS · LJ pair style","https://docs.lammps.org/pair_lj.html"],"MD-Analysis":["LAMMPS · MSD","https://docs.lammps.org/compute_msd.html"],"MD-Software-Comparison":["LAMMPS · time step","https://docs.lammps.org/timestep.html"],"Engineering-Simulation-Academy":["Gmsh","https://gmsh.info/doc/texinfo/gmsh.html"],"ANSYS-Mechanical":["Ansys Mechanical","https://www.ansys.com/products/structures/ansys-mechanical"],"ANSYS-Fluent":["NASA · Reynolds number","https://www.grc.nasa.gov/www/k-12/airplane/reynolds.html"],"ANSYS-CFX":["Ansys CFX","https://www.ansys.com/products/fluids/ansys-cfx"],"Abaqus":["Abaqus · verification","https://docs.software.vt.edu/abaqusv2026/English/SIMACAEVERRefMap/simaver-c-ov.htm"],"OpenFOAM":["OpenFOAM · Courant number","https://doc.cfd.direct/openfoam/user-guide-v12/dambreak"],"COMSOL":["COMSOL · modelling","https://www.comsol.com/documentation"],"Materials-Thermodynamics-Devices-Academy":["PVEducation · thermal voltage","https://www.pveducation.org/pvcdrom/pn-junctions/diode-equation"],"CALPHAD-Fundamentals":["DoITPoMS · phase diagrams","https://www.doitpoms.ac.uk/tlplib/phase-diagrams/"],"Semiconductor-Device-Physics":["PVEducation · absorption","https://www.pveducation.org/pvcdrom/pn-junctions/absorption-coefficient"],"Thermo-Calc":["DoITPoMS · lever rule","https://www.doitpoms.ac.uk/tlplib/phase-diagrams/lever.php"],"Pandat":["DoITPoMS · mixtures","https://www.doitpoms.ac.uk/tlplib/phase-diagrams/"],"JMatPro":["JMatPro","https://www.sentesoftware.co.uk/jmatpro"],"pycalphad":["pycalphad","https://pycalphad.org/docs/latest/"],"SCAPS-1D":["PVEducation · power","https://www.pveducation.org/pvcdrom/solar-cell-operation/fill-factor"],"wxAMPS":["PVEducation · absorption","https://www.pveducation.org/pvcdrom/pn-junctions/absorption-coefficient"],"Silvaco-ATLAS":["PVEducation · p–n junction","https://www.pveducation.org/pvcdrom/pn-junctions/formation-of-a-pn-junction"],"Synopsys-Sentaurus-TCAD":["PVEducation · diode","https://www.pveducation.org/pvcdrom/pn-junctions/diode-equation"],"Supporting-Tools-Advanced-Computing":["HPC Wiki · scaling","https://hpc-wiki.info/hpc/Scaling"],"Python-Jupyter":["NumPy · least squares","https://numpy.org/doc/stable/reference/generated/numpy.polyfit.html"],"ASE-pymatgen":["AFLOW · FCC","https://www.aflowlib.org/prototype-encyclopedia/A_cF4_225_a.html"],"Gmsh-SALOME":["Gmsh","https://gmsh.info/doc/texinfo/gmsh.html"],"Scientific-Visualization":["Matplotlib · colour maps","https://matplotlib.org/stable/users/explain/colors/colormaps.html"],"Materials-Machine-Learning":["scikit-learn · RMSE","https://scikit-learn.org/stable/modules/generated/sklearn.metrics.root_mean_squared_error.html"],"HPC-Computing":["HPC Wiki · scaling","https://hpc-wiki.info/hpc/Scaling"],"ansys-multiphysics":["DoITPoMS · thermal expansion","https://www.doitpoms.ac.uk/tlplib/thermal-expansion/"],"materials-studio":["AFLOW · FCC","https://www.aflowlib.org/prototype-encyclopedia/A_cF4_225_a.html"],"medea":["MedeA","https://www.materialsdesign.com/medea-software"],"avogadro":["Avogadro · geometry","https://avogadro.cc/docs/optimizing-geometry/"]})[id];
const current=()=>document.documentElement.lang==='bn'?1:0;
let parameter=config.start;
function render(){
 const b=current(),q=s=>host.querySelector(s);
 host.innerHTML=`<figure class="mil-graph"><div class="mil-drawing"></div><figcaption></figcaption></figure>
 <div class="mil-notes">
 <div class="mil-tag">${b?'ইন্টার‌্যাক্টিভ মডেল':'INTERACTIVE MODEL'}</div>
 <h2>${config.title[b]}</h2>
 <p class="mil-why">${config.explain[b]}</p>
 <div class="mil-formula" dir="ltr">${config.formula}</div>
 <div class="mil-control"><label for="miVariable">${config.axis[b]}</label><b id="miInputValue"></b></div>
 <input id="miVariable" type="range" min="${config.min}" max="${config.max}" step="${config.step}" value="${parameter}" />
 <div class="mil-result"><output for="miVariable"></output><button type="button">${b?'শুরুতে ফিরুন':'Reset'}</button></div>
 <a href="${ref[1]}" target="_blank" rel="noopener noreferrer">${b?'আরও পড়ুন':'Further reading'} · ${ref[0]} ↗</a>
 </div>`;
 const input=q('input');
 function update(){
   parameter=Number(input.value);
   const [body,result]=config.draw(parameter),reading=f(parameter,5)+' '+config.unit;
   q('.mil-drawing').innerHTML=frame(body);
   q('#miInputValue').textContent=reading;
   input.setAttribute('aria-valuetext',reading);
   q('output').textContent=result;
   q('figcaption').textContent=b?'শেখার জন্য সরলীকৃত মডেল। মানগুলো উদাহরণ হিসেবে দেওয়া।':'Illustrative model with example values.';
 }
 input.addEventListener('input',update);
 q('button').onclick=()=>{input.value=config.start;update()};
 update();
}
render();
new MutationObserver(()=>{if(host.dataset.paint!==document.documentElement.lang){host.dataset.paint=document.documentElement.lang;render()}}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
})();
