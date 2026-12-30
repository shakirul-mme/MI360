(()=>{
'use strict';
const $=(q,n=document)=>n.querySelector(q), all=(q,n=document)=>[...n.querySelectorAll(q)];
const reduce=matchMedia('(prefers-reduced-motion:reduce)');
const file=location.pathname.split('/').pop().replace('.html','');
const make=(cls,html='')=>{const el=document.createElement('div');el.className=cls;el.setAttribute('aria-hidden','true');el.innerHTML=html;return el};
if(file==='materials-impact'){
 const intro=$('#pageIntro');intro.classList.add('v97host');
 if(!intro.querySelector('.impactFan'))intro.append(make('v97art impactFan','<div class="v97fan" aria-hidden="true"><div class="v97rotor"><img src="assets/v97/rotor.webp" alt=""><img class="v97blur" src="assets/v97/blur.webp" alt=""></div><img src="assets/v97/intake.webp" alt=""></div>'))
}
const fan=$('.v97fan'),atom=$('.atom-art');
if(fan||atom){
 const dots=all('.electron-dots circle',atom||document),rotor=$('.v97rotor'),blur=$('.v97blur');
 let phase=0,spin=0,rate=0,boost=0,last=0,id=0,visible=true,tap=0,hover=false;
 if(fan){fan.onpointerenter=e=>{if(e.pointerType!=='touch')hover=true};
 fan.onpointerleave=()=>hover=false;
 fan.onpointerdown=e=>{if(e.pointerType==='touch')tap=performance.now()+2000}}
 function frame(now){
  id=0;
  const dt=last?Math.min(.05,(now-last)*.001):0; last=now;
  const fast=!!fan&&(hover||now<tap||fan.matches(':focus-visible'));
  rate+=(+fast-rate)*(1-Math.exp(-dt*(fast?4:2)));
  boost+=(Number(!!atom?.matches(':hover,:focus-visible'))-boost)*(1-Math.exp(-dt*4));
  spin=(spin+dt*(45+675*rate))%360;
  phase=(phase+dt*2*Math.PI*(1/15+boost*(1/3.2-1/15)))%(2*Math.PI);
  if(fan){rotor.style.transform='rotate('+spin+'deg)';
  blur.style.opacity=rate*.82;
  fan.style.setProperty('--zoom',1+.06*rate)}
  // Rotate the same point on a single ellipse by 120 and 240 degrees.
  const x=110*Math.sin(phase),y=-75*Math.cos(phase);
  dots.forEach((d,i)=>{const a=2*Math.PI*i/3;
   d.setAttribute('cx',150+x*Math.cos(a)-y*Math.sin(a));
   d.setAttribute('cy',130+x*Math.sin(a)+y*Math.cos(a))});
  if(!reduce.matches&&visible&&!document.hidden)id=requestAnimationFrame(frame)
 }
 function restart(){cancelAnimationFrame(id);last=0;frame(performance.now())}
 document.addEventListener('visibilitychange',restart);reduce.addEventListener('change',restart);
 new IntersectionObserver(([e])=>{visible=e.isIntersecting;restart()}).observe(fan||atom);restart()
}
const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const path=(d,cl='')=>'<path class="'+cl+'" d="'+d+'"/>', dot=(x,y,r=3,cl='')=>'<circle class="gem '+cl+'" cx="'+x+'" cy="'+y+'" r="'+r+'"/>';
const axes=path('M19 12V87H184','dim');
const net=seq(6,i=>path('M'+(23+i*25)+' 22l25 29 -25 27V22h25v56h-25'))+path('M23 51H173');
const lattice=path('M47 32H126V87H47ZM47 32L76 12H155V67L126 87M126 32L155 12M76 12V67L47 87M76 67H155')+[[47,32],[126,32],[126,87],[47,87],[76,12],[155,12],[155,67],[76,67]].map(v=>dot(...v,5)).join('');
const phaseMap=axes+path('M19 22Q61 34 95 67Q129 29 184 14M19 67H184')+path('M120 17V84','dim')+dot(120,47,4,'fall');
const charts=[
 path('M13 28Q40 68 66 28M13 38Q40 78 66 38M80 25H120V72H80ZM99 25L108 40L94 52L102 72M137 48H190M146 39L137 48L146 57M181 39L190 48L181 57')+dot(40,52),
 lattice,axes+path('M25 16L172 78')+path('M25 40L172 54','blue')+dot(98.5,47,5),
 phaseMap,path('M28 19L68 29L49 55L14 39ZM68 29Q104 27 104 68M69 49V85H176V49M79 58V74H166V58Z')+path('M81 68H164','hot'),
 axes+path('M24 77L62 22H124L135 76H178')+dot(124,22,4,'quench'),
 axes+path('M20 79H46L54 54L60 79H80L88 12L95 79H110L118 35L125 79H145L149 58L155 79H183'),
 path('M14 22H83V85H14ZM37 13H60V28H37ZM48 29V56L39 48M30 61L64 53')+path('M92 80H113L118 40L125 80H153L159 20L167 80H188','blue'),
 seq(5,i=>'<ellipse cx="100" cy="50" rx="'+(43+9*i)+'" ry="'+(13+7*i)+'" class="contour"/>')+dot(67,50,8)+dot(133,50,8),
 seq(12,i=>dot(27+i%4*48+(i%3)*6,18+30*Math.floor(i/4),4,'soft'))+path('M24 72L44 38L75 52L96 18L125 55L143 38L173 74','blue')+dot(96,18,6,'hop'),
 '<g class="bend">'+net+'</g>'+dot(123,51,6),
 '<circle cx="100" cy="50" r="18" class="solid"/>'+seq(8,i=>{let j=i<4?i-4:i-3,y=50+j*6,k=50+Math.sign(j)*18+j*6;return path('M7 '+y+' C64 '+y+' 57 '+k+' 100 '+k+' S136 '+y+' 193 '+y,'flow')}),
 phaseMap,
 '<g class="coupled99"><path d="M22 63H179M22 63V84H179V63" stroke="#aa7863" stroke-dasharray="2 4"/><g class="flex99"><path d="M28 59H176V80H28Z" fill="#532939" stroke="#e9b885"/>'+seq(12,i=>'<path d="M'+(33+12*i)+' 62v15" stroke="hsl('+(188-15*i)+' 86% 64%)" stroke-width="9"/>')+'<path d="M28 57H177" class="current99" stroke="#fff4aa" stroke-width="3"/></g><path d="M13 47H28V91H13Z" fill="#9b7d7a"/><path class="thermal99" d="M120 40q-6 -6 0 -12t0 -12M140 40q-6 -6 0 -12t0 -12M160 40q-6 -6 0 -12t0 -12" stroke="#ff9471" stroke-width="2.6"/><path d="M56 10L43 30H55L48 43L70 20H57L63 10Z" fill="#ffcf69"/></g>',

 path('M16 21H184V79H16ZM100 21V79M78 21V79M122 21V79')+seq(8,i=>dot(32+(i%2)*24+(i>3?109:0),37+(i%4)*10,3,i>3?'warm':'soft')),
 axes+path('M27 78L172 13','dim')+seq(15,i=>dot(33+9*i,74-3.9*i+Math.sin(i*3.6)*11,3)),
 path('M100 50C28 9 172 9 100 50C28 91 172 91 100 50','route')+seq(8,i=>{const t=[.14,.36,.64,.86][i%4];return dot(100+216*t*(1-t)*(2*t-1),50+(i<4?-123:123)*t*(1-t),3.6,'node')}),
 '<path d="M94 6L44 88H147Z" fill="url(#GLASS)"/>'+path('M94 6L110 15L160 80L147 88M110 15L147 88','dim')+path('M2 45H68L125 55','ray')+['#fc7373','#ffa469','#ffe490','#76f7b9','#52cbff','#b793ff'].map((c,i)=>'<path stroke="'+c+'" d="M125 55L199 '+(32+i*10)+'"/>').join(''),
 axes+path('M25 15L51 54L78 68L105 72L130 73L178 73')+seq(5,i=>dot(51+26*i,[54,68,72,73,73][i]))
];
let serial=0;
function plot(index){
 const k='metal'+(++serial);
 return '<svg class="v97plot" viewBox="0 0 200 100" preserveAspectRatio="xMidYMid meet"><defs><radialGradient id="'+k+'"><stop stop-color="#fffbe1"/><stop offset=".45" stop-color="#8de8d5"/><stop offset="1" stop-color="#419790"/></radialGradient><linearGradient id="'+k+'g" x2="1" y2=".7"><stop stop-color="#fbe2b2" stop-opacity=".75"/><stop offset=".5" stop-color="#73bdbf" stop-opacity=".13"/><stop offset="1" stop-color="#b1dfff" stop-opacity=".48"/></linearGradient></defs><g style="--gem:url(#'+k+')">'+charts[index].replace('GLASS',k+'g')+'</g></svg>'
}
const photo=name=>'<img src="assets/v97/'+name+'.png" alt="" decoding="async">';
function hero(el,key){
 if(!el)return;
 const art=make('v97art',typeof key==='string'?photo(key):plot(key));
 el.classList.add('v97host');el.append(art);return art
}
function bind(el,enter,exit){
 for(const ev of ['pointerenter','focusin'])el.addEventListener(ev,enter);
 for(const ev of ['pointerleave','focusout'])el.addEventListener(ev,exit)
}
const types={creator:'infinity',phenomena:17};
const art=Object.hasOwn(types,file)?hero($('#pageIntro'),types[file]):null;
if(art&&file==='phenomena'){
 const spectrum=['#ff554c','#ff962e','#ffe360','#70ee94','#56ceff','#767cff','#bc76ff'];
 art.innerHTML='<svg class="prism99" viewBox="0 0 320 170"><image href="assets/v992/glass.png" opacity=".88" width="320" height="170" x="0" y="0"/><g fill="none" stroke-linecap="round"><path class="beam99" pathLength="1" d="M6 116L108 83" stroke="#fffdf7" stroke-width="3"/>'+spectrum.map((c,i)=>'<path class="beam99 split99" pathLength="1" d="M108 83L'+(202+i*1.35)+' '+(85+i*2.5)+'" stroke="'+c+'" stroke-width="2"/><path class="beam99 out99" pathLength="1" d="M'+(202+i*1.35)+' '+(85+i*2.5)+'L313 '+(102+i*10)+'" stroke="'+c+'" stroke-width="2.7"/>').join('')+'</g></svg>';
 art.classList.add('optics99');
 const play=()=>{if(reduce.matches)return;all('.beam99',art).forEach(el=>{
 el.getAnimations().forEach(a=>a.cancel());
 el.animate([{strokeDashoffset:1},{strokeDashoffset:0}],{duration:el.matches('.split99')?480:720,delay:el.matches('.out99')?1200:el.matches('.split99')?720:0,fill:'both',easing:'ease-in-out'})
 })};
 play();art.onpointerenter=play;art.ontouchstart=play
}
if(art&&file==='apparatus'){
 art.classList.add('scope99');art.append(make('v97beam'));
 art.onpointerdown=()=>{if(!reduce.matches)$('img',art).animate([{scale:1},{scale:1.09},{scale:1}],{duration:1100})}
}
if(art&&file==='research')art.append(make('v97scan'));
if(file==='workspace'&&$('#wsToast')){
 new MutationObserver(()=>{if(!reduce.matches) $('.v97mini')?.animate([{filter:'brightness(1)'},{filter:'brightness(1.85)'},{filter:'brightness(1)'}],{duration:850})}).observe($('#wsToast'),{childList:true,subtree:true})
}

if(file==='computational'){

 const cards=all('.ch-method-family-card');
 cards.forEach((card,i)=>{
  $('strong',card).after(make('v97method',plot(i+8)));

 });
 all('.ch-method-table tbody tr').forEach((row,i)=>{
  const j=[0,1,2,3,5,4,4,6,6,1,7][i];if(j==null)return;
  bind(row,()=>cards[j].classList.add('lit'),()=>cards[j].classList.remove('lit'))
 });
 all('.ch-learning-card').forEach((el,i)=>{
  el.classList.add('v97step');

 })
}
})();
;(()=>{
const c=document.getElementById('folder118'),T=window.MI3D
if(!c||!T)return
let r
try{r=new T.WebGLRenderer({canvas:c,alpha:true,antialias:true})}catch{c.hidden=true;return}
const scene=new T.Scene(),cam=new T.PerspectiveCamera(33,1.32,.1,40),folder=new T.Group()
scene.add(folder);cam.position.z=7.65
r.setPixelRatio(Math.min(2,devicePixelRatio));r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap
const key=new T.DirectionalLight(0xffeed7,2.5);key.position.set(-3,5,5);key.castShadow=true;key.shadow.mapSize.set(1024,1024);key.shadow.bias=-.0005
const rim=new T.DirectionalLight(0xffce91,2);rim.position.set(4,2,-2)
scene.add(key,rim,new T.HemisphereLight(0xfff7ed,0xa97986,1.45))
const env=document.createElement('canvas');env.width=512;env.height=256
const ctx=env.getContext('2d'),grad=ctx.createLinearGradient(0,0,0,256)
;['#ffefd2','#6d3942','#ffebbf','#361724','#efbd82'].forEach((v,i)=>grad.addColorStop(i/4,v));ctx.fillStyle=grad;ctx.fillRect(0,0,512,256);ctx.fillStyle='white';ctx.fillRect(80,0,55,210);ctx.fillRect(380,25,110,110)
const tex=new T.CanvasTexture(env);tex.mapping=T.EquirectangularReflectionMapping;tex.colorSpace=T.SRGBColorSpace;scene.environment=tex
const mat=(color,m=.05,rough=.55)=>new T.MeshStandardMaterial({color,metalness:m,roughness:rough})
const gold=mat(0xe8ad53,.8,.24),leather=mat(0x681a2e,.14,.36),paper=mat(0xfff4db),ink=mat(0x63465a),pale=mat(0xb39389)
function box(parent,m,w,h,d,x,y,z,rad=.02){
const obj=new T.Mesh(new T.RoundedBoxGeometry(w,h,d,2,rad),m)
obj.position.set(x,y,z);obj.castShadow=obj.receiveShadow=true;parent.add(obj);return obj}
box(folder,leather,3.9,2.6,.13,0,0,-.27,.06)
box(folder,leather,1.34,.4,.12,-1.28,1.32,-.27,.06)
box(folder,gold,.92,.052,.016,-1.28,1.39,-.195)
box(folder,gold,3.88,.13,.63,0,-1.25,0,.06)
const sheets=[]
for(let i=0;i<5;i++){
 const page=new T.Group();folder.add(page);sheets.push(page)
 box(page,paper,3.48,2.42,.028,0,0,0)
 box(page,ink,1.25,.085,.009,-.9,.94,.02)
 for(let j=0;j<8;j++)box(page,pale,1.25+.18*Math.cos(i+j),.024,.008,-.82,.69-j*.155,.02)
 for(let j=0;j<6;j++){const h=.22+.11*j+.14*Math.sin(i+j);box(page,j%2?gold:leather,.14,h,.008,.22+.225*j,.08+h/2,.02)}
}
const flap=new T.Group();folder.add(flap);flap.position.set(0,-1.22,.26)
box(flap,leather,3.91,2.16,.115,0,1.08,0,.052)
box(flap,gold,3.83,.039,.023,0,2.11,.061)
box(flap,gold,3.82,.019,.02,0,.1,.061)
box(flap,gold,1.25,.58,.054,0,1.16,.068)
box(flap,leather,1.19,.52,.026,0,1.16,.096)
const path=new T.CatmullRomCurve3(Array.from({length:80},(_,i)=>{const t=i*Math.PI/40;return new T.Vector3(.39*Math.sin(t),1.16+.14*Math.sin(2*t),.14+.022*Math.cos(t))}),true)
flap.add(new T.Mesh(new T.TubeGeometry(path,128,.024,10,true),gold))
let open=false,hover=false,f=0,x=0,y=0,frame=0
const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches
function draw(){
 frame=0;const goal=+(open||hover),a=reduced?1:.12;f+=(goal-f)*a
 const rx=.14+.13*f+y*.13,ry=-.28+.24*f+x*.38
 folder.rotation.x+=(rx-folder.rotation.x)*a;folder.rotation.y+=(ry-folder.rotation.y)*a
 folder.rotation.z=-.057+.05*f;folder.position.y=-.12-.18*f
 flap.rotation.x=.09+.66*f
 sheets.forEach((o,i)=>{o.position.set((i-2)*.095*f,.05+.055*i+f*(.71-.095*i),-.17+.085*i);o.rotation.z=(2-i)*(.022+.065*f)})
 r.render(scene,cam)
 if(Math.abs(goal-f)+Math.abs(rx-folder.rotation.x)+Math.abs(ry-folder.rotation.y)>.001)wake()
}
function wake(){if(!frame)frame=requestAnimationFrame(draw)}
new ResizeObserver(()=>{if(c.clientWidth){r.setSize(c.clientWidth,c.clientHeight,false);wake()}}).observe(c)
c.onpointermove=e=>{if(e.pointerType==='touch')return;hover=true;x=e.offsetX/c.clientWidth*2-1;y=e.offsetY/c.clientHeight*2-1;wake()}
c.onpointerleave=()=>{hover=false;x=y=0;wake()}
c.onclick=()=>{open=!open;hover=false;c.setAttribute('aria-pressed',String(open));wake()}
c.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();c.click()}}
})()
