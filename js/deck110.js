(()=>{
const host=document.getElementById('deck110'), $=s=>host.querySelector(s), face=$('.face110'),mount=$('.view110')
const data=[
['Flight|উড়ান','Look up. How can such a heavy plane fly so fast?|আকাশে তাকান। এত ভারী বিমান এত দ্রুত ওড়ে কীভাবে?',
['Wings|ডানা','Air moving around the wings creates lift. Carbon fibre composites keep the wings light, while strong aluminium alloys help the body carry loads.|ডানার চারপাশে বায়ুপ্রবাহ বিমানকে ওপরে তোলে। কার্বন ফাইবার কম্পোজিট ডানা হালকা রাখে, আর শক্ত অ্যালুমিনিয়াম সংকর কাঠামোর ভার সামলায়।'],
['Turbine|টারবাইন','The engines provide thrust. Deep inside, nickel superalloys resist creep, the slow stretching of hot turbine blades under sustained load.|ইঞ্জিন বিমানকে সামনে ঠেলে দেয়। ভেতরে প্রচণ্ড তাপ ও একটানা চাপে টারবাইন ব্লেডের ধীর বিকৃতি বা ক্রিপ ঠেকাতে নিকেল সুপারঅ্যালয় কাজে লাগে।'],
['Impact|আঘাত','This jet has fans. On propeller aircraft, tough metal edges help protect lightweight composite blades from debris impacts.|এই জেটে ফ্যান আছে। প্রপেলারচালিত বিমানে হালকা কম্পোজিট ব্লেডের সামনের ধার ধাতু দিয়ে মজবুত করলে ছোট কণার আঘাতে ক্ষতি কমে।']],
['Structures|স্থাপনা','How can a building sway in a quake and survive salty air?|ভূমিকম্পের ঝাঁকুনি আর নোনা বাতাস কীভাবে সামলায় ভবন?',
['Sway|দুলুনি','In a well-detailed frame, ductile steel reinforcement bends and absorbs energy. Closely spaced ties help stop concrete columns from breaking apart.|সঠিক নকশায় নমনীয় রড বেঁকে কম্পনের শক্তি শোষণ করে। ঘন করে বাঁধা রিং কলামের কংক্রিটকে ভেঙে ছড়িয়ে পড়া থেকে রক্ষা করে।'],
['Strength|শক্তি','Cement binds sand and stone into concrete. Concrete carries compression, while steel bars take tension as beams bend.|সিমেন্ট বালি আর পাথরকে বেঁধে কংক্রিট তৈরি করে। বিম বাঁকলে কংক্রিট চাপ নেয় আর ইস্পাতের রড টান সামলায়।'],
['Salt|লবণ','Chlorides can make buried steel rust. Dense, well-cured concrete and enough cover slow their path to the bars.|লবণের ক্লোরাইড রডে মরিচা ধরাতে পারে। সঠিক কিউরিং ও রডের ওপর যথেষ্ট পুরু, ঘন কংক্রিটের স্তর ক্লোরাইড ঢোকার গতি কমায়।']],
['Electronics|ইলেকট্রনিকস','How does one phone display, compute and store energy?|এক ফোনেই ছবি দেখা, হিসাব আর শক্তি সঞ্চয় কীভাবে হয়?',
['Screen|পর্দা','The glass lets light through. A compressed surface layer makes it harder for a scratch to grow into a crack.|কাচের ভেতর দিয়ে আলো যায়। পৃষ্ঠের সংকোচনজনিত চাপ আঁচড় থেকে ফাটল ছড়ানো কঠিন করে তোলে।'],
['Chip|চিপ','Tiny silicon transistors switch current on and off. Together they process each photo you take.|সিলিকনের ক্ষুদ্র ট্রানজিস্টর বিদ্যুৎপ্রবাহ চালু ও বন্ধ করে। অসংখ্য ট্রানজিস্টর মিলে আপনার তোলা ছবি প্রক্রিয়া করে।'],
['Battery|ব্যাটারি','Charging moves lithium ions into layers of graphite in many phone batteries. They move back out as the phone powers your screen.|অনেক ফোনে চার্জ দেওয়ার সময় লিথিয়াম আয়ন গ্রাফাইটের স্তরের ফাঁকে ঢোকে। পর্দা চালাতে ব্যাটারি শক্তি দিলে আয়নগুলো আবার বেরিয়ে আসে।']],
['Materials Infinity|ম্যাটেরিয়ালস ইনফিনিটি','Where else can materials take us?|ম্যাটেরিয়ালসের সম্ভাবনা আর কোথায়?',
['Daily life|দৈনন্দিন জীবন','A filter that makes water safer, a lighter bus, a longer-lasting joint implant. Changing a material can make everyday life easier in countless ways.|পানি পরিশোধনের ফিল্টার, হালকা বাস কিংবা দীর্ঘস্থায়ী কৃত্রিম অস্থিসন্ধি। ম্যাটেরিয়ালস বদলে জীবন সহজ ও আধুনিক করার সম্ভাবনা অসীম।'],
['Research|গবেষণা','Could a window also generate electricity? Researchers are designing transparent solar cells that collect energy while letting light through.|জানালা দিয়েই কি বিদ্যুৎ তৈরি হতে পারে? গবেষকেরা এমন স্বচ্ছ সৌরকোষ বানাচ্ছেন যা আলো যেতে দেয়, আবার সেই আলো থেকে শক্তিও সংগ্রহ করে।']]]
const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches,L=s=>s.split('|')[document.documentElement.lang==='bn'?1:0]
let pending=0,index=0,option=0,paused=reduced,visible=false,elapsed=0,time=0,last=0,frame,hover=0,hot=0,busy=false,scene,renderer,cam,active,models=[],yaw=0,tilt=0,drag
function hold(){ $('#hold110').textContent=paused?L('▶ Play|▶ চালান'):L('Ⅱ Pause|Ⅱ থামান');$('#hold110').setAttribute('aria-pressed',String(paused)) }
function explain(i){
 option=i;elapsed=0
 const answer=$('.answer110')
 answer.textContent=L(data[index][i+2][1])
 const roles=[
 ['Materials engineers test how light a wing can be without sacrificing strength.|ম্যাটেরিয়ালস ইঞ্জিনিয়ার পরীক্ষা করেন, শক্তি বজায় রেখে ডানা কতটা হালকা করা যায়।','Materials engineers test alloys for creep at turbine temperatures.|ম্যাটেরিয়ালস ইঞ্জিনিয়ার টারবাইনের তাপমাত্রায় সংকরের ক্রিপ প্রতিরোধ পরীক্ষা করেন।','Materials engineers test blade edges for impact damage.|ম্যাটেরিয়ালস ইঞ্জিনিয়ার আঘাতে ব্লেডের ধারের ক্ষতি পরিমাপ করেন।'],
 ['Materials engineers test how rebar bends under repeated loading.|ম্যাটেরিয়ালস ইঞ্জিনিয়ার বারবার বল প্রয়োগে রড কীভাবে বাঁকে তা পরীক্ষা করেন।','Materials engineers test concrete mixes and steel grades for the loads expected.|ম্যাটেরিয়ালস ইঞ্জিনিয়ার প্রয়োজনীয় ভারের জন্য কংক্রিটের মিশ্রণ ও রডের গ্রেড পরীক্ষা করেন।','Materials engineers measure how fast chlorides enter concrete.|ম্যাটেরিয়ালস ইঞ্জিনিয়ার কংক্রিটে ক্লোরাইড প্রবেশের হার মাপেন।'],
 ['Materials engineers strengthen the glass by exchanging ions near its surface.|ম্যাটেরিয়ালস ইঞ্জিনিয়ার পৃষ্ঠের আয়ন বিনিময়ের মাধ্যমে কাচ শক্ত করেন।','Materials engineers control impurities in silicon to tune its conductivity.|ম্যাটেরিয়ালস ইঞ্জিনিয়ার সিলিকনে নির্দিষ্ট পরিমাণ অপদ্রব্য যোগ করে পরিবাহিতা নিয়ন্ত্রণ করেন।','Materials engineers track electrode damage over hundreds of charge cycles.|ম্যাটেরিয়ালস ইঞ্জিনিয়ার শত শত চার্জ চক্রে ইলেকট্রোডের ক্ষয় পরীক্ষা করেন।']]
 if(index<3){const line=document.createElement('span');line.className='role110';line.textContent=L(roles[index][i]);answer.append(line)}
 $('.choices110').querySelectorAll('button').forEach((b,k)=>b.setAttribute('aria-pressed',String(k===i)))
}
function fill(){
 const d=data[index]
 $('.section-kicker').textContent=L(d[0]);$('.count110').textContent='0'+(index+1)+' / 04'
 $('h3').textContent=L(d[1]);$('.choices110').replaceChildren()
 d.slice(2).forEach(([s],i)=>{let b=document.createElement('button');b.textContent=L(s);b.onclick=()=>explain(i);$('.choices110').append(b)})
 $('.links110').innerHTML=index===3?'<a href="roadmap.html">'+L('8-Term Roadmap|৮-টার্মের রোডম্যাপ')+' ↗</a><a href="research.html">'+L('Research Arena|রিসার্চ এরিনা')+' ↗</a>':index===2?'<a href="first-steps.html">'+L('Try a materials challenge|নিজে ম্যাটেরিয়ালস বেছে দেখুন')+' →</a>':''
 $('[data-step="-1"]').style.visibility=index?'visible':'hidden'
 $('[data-step="-1"]').ariaLabel=L('Previous card|আগের কার্ড');$('[data-step="1"]').ariaLabel=L('Next card|পরের কার্ড')
 mount.setAttribute('aria-label',L(d[1]));hold();explain(option)
}
async function change(step){
 if(busy){pending=step;return}
 busy=true
 if(!reduced)await face.animate([{transform:'none'},{transform:'translate(8%,15%) rotate(5deg) scale(.94)',opacity:0}],{duration:280,easing:'ease-in',fill:'forwards'}).finished
 index=(index+step+4)%4;option=0;time=yaw=tilt=0;fill();show()
 face.getAnimations().forEach(a=>a.cancel())
 if(!reduced)await face.animate([{transform:'translate(-6%,37%) rotate(-7deg) scale(.91)',opacity:.12},{transform:'translate(0,-1%) rotate(.4deg)',opacity:1,offset:.8},{transform:'none'}],{duration:640,easing:'cubic-bezier(.18,.76,.22,1)'}).finished
 busy=false;last=performance.now();if(pending){const next=pending;pending=0;change(next)}
}
host.querySelectorAll('[data-step]').forEach(b=>b.onclick=()=>change(+b.dataset.step))
$('#hold110').onclick=()=>{paused=!paused;hold()}
addEventListener('mi360:language-change',fill)
const T=window.MI3D,pi=Math.PI,V=(...a)=>new T.Vector3(...a)
function group(p,x=0,y=0,z=0){let g=new T.Group();p?.add(g);g.position.set(x,y,z);return g}
const mat=(color,metalness=.32,roughness=.32)=>new T.MeshStandardMaterial({color,metalness,roughness,side:T.DoubleSide})
function mesh(p,geo,m,x=0,y=0,z=0){let o=new T.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p.add(o);return o}
const box=(p,m,x,y,z,w,h,d)=>mesh(p,new T.BoxGeometry(w,h,d),m,x,y,z)
function ball(p,m,x,y,z,a,b,c){let o=mesh(p,new T.SphereGeometry(1,40,26),m,x,y,z);o.scale.set(a,b,c);return o}
function loft(p,m,rings){
 const points=[],idx=[]
 rings.forEach(([z,w,h,y],i)=>{for(let j=0;j<64;j++){
  let a=j*pi/32;points.push(w*Math.cos(a),y+h*Math.sin(a),z)
  if(i){let n=(i-1)*64+j,k=(i-1)*64+(j+1)%64;idx.push(n,k,n+64,k,k+64,n+64)}
 }})
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(points,3));geo.setIndex(idx);geo.computeVertexNormals();return mesh(p,geo,m)
}
function air(){
 let p=group(),white=mat(0xe6edf3,.42,.24),titanium=mat(0xa8bbc8,.86,.22),blue=mat(0x123b56,.6),dark=mat(0x090f18,.3),windowMat=mat(0x122636,.65,.12),fans=[]
 loft(p,white,[[-5.8,.02,.02,.36],[-4,.48,.46,.12],[-2,.69,.69,0],[2.6,.7,.7,0],[3.25,.67,.67,-.01],[3.7,.57,.53,-.09],[4,.42,.37,-.17],[4.22,.21,.19,-.23],[4.28,0,0,-.25]])
 const foil=(parent,m,rows)=>{
 const geo=new T.BufferGeometry(),pts=[],inds=[]
 rows.forEach(([x,y,z,d,h],i)=>{for(let j=0;j<24;j++){
 let a=pi*j/12;pts.push(x,y+h*Math.sin(a),z+d*Math.cos(a))
 if(i){let u=(i-1)*24+j,v=(i-1)*24+(j+1)%24;inds.push(u,u+24,v,v,u+24,v+24)}
 }})
 geo.setAttribute('position',new T.Float32BufferAttribute(pts,3));geo.setIndex(inds);geo.computeVertexNormals();mesh(parent,geo,m)}
 for(let side of [-1,1]){
 const wing=group(p);wing.scale.x=side
 foil(wing,white,[[.42,-.19,.2,1.57,.21],[2.2,-.04,-.22,1.02,.13],[5.55,.36,-2.05,.34,.052],[6.1,.5,-2.32,.21,.035]])
 foil(wing,blue,[[6.09,.5,-2.32,.21,.035],[6.32,.98,-2.49,.085,.02],[6.35,1.1,-2.5,.01,.01]])
 foil(wing,white,[[0,.23,-4.35,.84,.11],[2.32,.62,-5.42,.215,.04]])
 const lamp=mat(side===1?0xff413b:0x37ffd2);lamp.emissive.copy(lamp.color);ball(wing,lamp,6.09,.52,-2.11,.047,.047,.047)
 for(let j=0;j<22;j++)ball(wing,windowMat,.686,.132,2.54-j*.231,.019,.058,.042)
 for(let i=0;i<2;i++){
 const glassPoints=[],triangles=[]
 for(let j=0;j<=16;j++)for(let k=0;k<=6;k++){
  const x=(i?.313:.014)+j*(i?.222:.269)/16
  const y=.212-.066*(x/.54)**2+(.159-.045*(x/.54)**2)*k/6
  let lo=3.2,hi=4.12
  for(let n=0;n<15;n++){
   let z=(lo+hi)/2,u=z<3.7?(z-3.25)/.45:(z-3.7)/.3
   let w=z<3.7?.67-.1*u:.57-.15*u,h=z<3.7?.67-.14*u:.53-.16*u,c=z<3.7?-.01-.08*u:-.09-.08*u
   if((x/w)**2+((y-c)/h)**2>1)hi=z;else lo=z
  }
  glassPoints.push(V(x,y,lo+.023))
  if(j&&k){let n=j*7+k;triangles.push(n-8,n-1,n,n-8,n,n-7)}
 }
 let pane=new T.BufferGeometry().setFromPoints(glassPoints);pane.setIndex(triangles);pane.computeVertexNormals();mesh(wing,pane,windowMat)
 }
 let e=group(p,side*2.13,-.666,.85);e.scale.setScalar(1.08)
 box(e,titanium,0,.525,-.25,.19,.51,1.21)
 loft(e,blue,[[-1.31,.4,.4,0],[-.58,.59,.59,0],[.65,.62,.62,0],[.91,.6,.6,0]])
 loft(e,titanium,[[.9,.6,.6,0],[1,.573,.573,0],[1.02,.542,.542,0],[.98,.516,.516,0]])
 loft(e,dark,[[.98,.516,.516,0],[.55,.52,.52,0]])
 ball(e,dark,0,0,.612,.53,.53,.028)
 let rotor=group(e,0,0,.76);fans.push(rotor)
 let blade=new T.Shape();blade.moveTo(.07,0);blade.bezierCurveTo(.22,-.025,.37,.03,.51,.13);blade.lineTo(.46,.237);blade.quadraticCurveTo(.31,.066,.075,.053)
 let bladeMetal=mat(0x62768a,.79,.33),shape=new T.ExtrudeGeometry(blade,{depth:.012,bevelEnabled:false,curveSegments:10})
 for(let j=0;j<22;j++){let b=mesh(rotor,shape,bladeMetal);b.rotation.order='ZXY';b.rotation.z=j*pi/11;b.rotation.x=.48}
 ball(rotor,dark,0,0,.073,.132,.132,.16)
 let line=Array.from({length:44},(_,j)=>{let a=j*.2,r=j*.0022;return V(r*Math.cos(a),r*Math.sin(a),.078+.16*Math.sqrt(1-(r/.132)**2))})
 mesh(rotor,new T.TubeGeometry(new T.CatmullRomCurve3(line),42,.01,6,false),white)
 }
 let tail=group(p);tail.rotation.z=pi/2
 foil(tail,blue,[[0,0,-4,1.34,.12],[1.1,0,-4.66,.81,.078],[2.35,0,-5.42,.29,.034]])
 return {p,width:13.7,height:4.95,run(t,dt,h){p.rotation.set(.058+.028*Math.sin(t),yaw+.12*h+.028*Math.sin(t*.7),-.035*h);p.position.y=-.36+.06*Math.sin(t*1.4);for(let f of fans)f.rotation.z-=dt*(1.62+7*h)}}
}
function building(){
 const p=group(),base=group(p,0,-2.45),concrete=mat(0xded5bf,.1,.62),steel=mat(0x637786,.74,.25),glass=mat(0x28607a,.69,.16),bronze=mat(0xb88251,.64),lv=[]
 box(base,steel,0,-.12,0,5.2,.22,3.65)
 box(base,concrete,0,.035,0,4.92,.12,3.47)
 for(let i=0;i<6;i++){
  const f=group(base,0,.1+i*.76)
  lv.push(f)
  box(f,glass,0,.36,0,3.48,.69,2.17)
  box(f,concrete,0,.704,0,3.98,.112,2.66)
  for(let side of [-1,1]){
   for(let j=-5;j<=5;j++)box(f,j%5?steel:bronze,j*.347,.362,side*1.108,j%5?.027:.105,.7,.088)
   for(let j=-2;j<=2;j++)box(f,steel,side*1.763,.36,j*.43,.051,.68,.034)
   for(let k of [-1,1])box(f,concrete,side*1.808,.36,k*1.17,.122,.7,.15)
   box(f,bronze,0,.16,side*1.135,3.55,.03,.028)
  }
 }
 box(lv[5],steel,.4,.95,0,1.55,.4,1.18);box(lv[5],concrete,.4,1.17,0,1.64,.06,1.28)
 for(let j=-1;j<=1;j++)box(lv[5],concrete,-1.07,.9,j*.5,.58,.28,.36)
 return {p,width:7,height:6.65,run(t,dt,h){
 p.rotation.set(.21+tilt,-.48+yaw+.28*h+.06*Math.sin(t*.9),0)
 let shake=(.68+.32*Math.sin(t*1.4))*(.85+.5*h)
 base.position.x=shake*.096*Math.sin(t*8)
 let sway=shake*(.38*Math.sin(t*6.3-.9)+.06*Math.sin(t*10))
 lv.forEach((f,i)=>{const def=j=>sway*Math.sin(j*pi/13)
 f.matrixAutoUpdate=false;f.matrix.set(1,(def(i+1)-def(i))/.76,0,def(i),0,1,0,.1+i*.76,0,0,1,0,0,0,0,1);f.matrixWorldNeedsUpdate=true})
 }}
}
function mobile(){
 let p=group(),parts=window.deckModels.phone();p.add(...parts)
 return {p,width:8.5,height:7.95,run(t,dt,h){
 let u=Math.min(1,Math.max(0,(t-.62)/2.15));u=u*u*(3-2*u)
 p.rotation.set(.22+tilt,-.34-u*.64+yaw+h*.33+.105*Math.sin(t*1.3),-.1)
 parts.forEach(o=>o.position.copy(o.userData.out).multiplyScalar((1.31+.11*h)*u))
 }}
}
function loop(){
 let p=group(),gold=mat(0xffbf66,.82,.2),aqua=mat(0x52e4da,.54,.22)
 function pos(t){return V(3.02*Math.sin(t),1.38*Math.sin(t*2),.55*Math.cos(t))}
 const path=new T.CatmullRomCurve3(Array.from({length:180},(_,i)=>pos(i*pi/90)),true)
 mesh(p,new T.TubeGeometry(path,210,.148,18,true),gold)
 return {p,width:8.3,height:4.75,run(t,dt,h){
 p.rotation.set(tilt+.18*h,yaw+.42*h,-.05*h);p.scale.setScalar(1+.09*h)
 }}
}
function init(){
 if(renderer||!T)return
 try{
 renderer=new T.WebGLRenderer({alpha:true,antialias:true})
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.65))
 renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=.83;renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap
 mount.replaceChildren(renderer.domElement)
 scene=new T.Scene();cam=new T.OrthographicCamera(-5,5,3,-3,.1,70);cam.position.z=20
 scene.environment=window.deckModels.studio();scene.environmentIntensity=.69
 const sun=new T.DirectionalLight(0xfff1d9,2.5),rim=new T.DirectionalLight(0x98d9ff,2.24)
 sun.position.set(-5,8,6);rim.position.set(5,4,-4);sun.castShadow=true;sun.shadow.mapSize.set(512,512)
 Object.assign(sun.shadow.camera,{left:-7,right:7,top:7,bottom:-7,near:.1,far:35});sun.shadow.camera.updateProjectionMatrix();sun.shadow.normalBias=.012
 scene.add(sun,rim,new T.HemisphereLight(0xf8faff,0x916a76,1.46))
 new ResizeObserver(size).observe(mount)
 }catch(e){renderer=null}
}
function size(){
 if(!active||!mount.clientHeight)return
 const w=mount.clientWidth,h=mount.clientHeight,aspect=w/h,y=Math.max(active.height,active.width/aspect)/2
 renderer.setSize(w,h,false);Object.assign(cam,{left:-y*aspect,right:y*aspect,top:y,bottom:-y});cam.updateProjectionMatrix()
}
function show(){
 if(!renderer){const img=new Image();img.alt='';img.src='assets/deck110/'+index+'.png';img.style.cssText='width:100%;height:100%;object-fit:contain';mount.replaceChildren(img);return}
 if(active)scene.remove(active.p)
 active=models[index]??=[air,building,mobile,loop][index]()
 scene.add(active.p);size()
}
function tick(now){
 if(!visible||document.hidden)return
 frame=requestAnimationFrame(tick)
 let delta=Math.max(0,now-last);if(delta<30)return
 last=now
 if(!paused&&!busy&&!drag){elapsed+=delta;if(elapsed>=8000)change(1)}
 $('.bar110 i').style.transform='scaleX('+Math.min(1,elapsed/8000)+')'
 let dt=reduced?0:Math.min(delta/1000,.1)
 time+=reduced?0:Math.min(delta,700)/1000;hover+=(hot-hover)*.13
 if(active){active.run(reduced?4:time,dt,hover);renderer.render(scene,cam)}
}
function sync(){
 cancelAnimationFrame(frame)
 if(!visible||document.hidden)return
 if(!active){init();show()}
 last=performance.now();frame=requestAnimationFrame(tick)
}
mount.onpointerenter=()=>hot=1;mount.onpointerleave=()=>hot=0
mount.onpointerdown=e=>{mount.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,yaw,tilt];elapsed=0}
mount.onlostpointercapture=()=>drag=null
mount.onpointermove=e=>{if(drag){yaw=drag[2]+.011*(e.clientX-drag[0]);tilt=Math.max(-.56,Math.min(.56,drag[3]+.007*(e.clientY-drag[1])))}}
document.addEventListener('visibilitychange',sync)
fill()
new IntersectionObserver(([e])=>{visible=e.intersectionRatio>=.32;sync()},{threshold:[0,.32]}).observe(host)
})()
