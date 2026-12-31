(function startHero(){
const el=document.querySelector('.hero1101'),T=window.MI3D
if(!el)return
const entrance=el.getAnimations?.().find(a=>a.animationName==='miWelcome125')
if(entrance?.playState==='running'){
 const start=()=>requestAnimationFrame(startHero)
 entrance.finished.then(start,start)
 return
}
const name=el.dataset.model,pi=Math.PI,red=matchMedia('(prefers-reduced-motion:reduce)').matches
function fallback(){if(name==='book'){el.classList.add('flat112');const update=()=>{el.innerHTML='<div class="open112">'+Array.from({length:8},(_,i)=>{const b=document.documentElement.lang==='bn',d=n=>b?'০১২৩৪৫৬৭৮৯'[n]:n;return '<button type="button">'+(b?'লেভেল ':'Level-')+d(1+(i>>1))+(b?' টার্ম ':' Term-')+d(1+i%2)+'</button>'}).join('')+'</div>';el.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{if(document.querySelectorAll('.term-card').length===8)document.querySelectorAll('.term-card')[i].scrollIntoView({block:'center',behavior:red?'instant':'smooth'})})};update();window.addEventListener('mi360:language-change',update);return}const img=new Image();img.src='assets/hero1101/'+name+'.png';img.alt=el.ariaLabel||name;el.replaceChildren(img)}
let renderer
try{renderer=new T.WebGLRenderer({alpha:true,antialias:true})}catch{fallback();return}
const scene=new T.Scene(),cam=new T.OrthographicCamera(-5,5,4,-4,.1,60),canvas=renderer.domElement
cam.position.z=18
renderer.setPixelRatio(Math.min(1.65,devicePixelRatio))
renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=.9
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap
el.append(canvas)
const light=new T.DirectionalLight(0xffefe1,2.65),rim=new T.DirectionalLight(0x84ceff,2.05)
light.position.set(-4,7,6);rim.position.set(5,3,-5);light.castShadow=true
light.shadow.mapSize.set(512,512);light.shadow.normalBias=.012;light.shadow.bias=-.00018
scene.add(light,rim,new T.HemisphereLight(0xfffaff,0x897588,1))
scene.environment=studio();scene.environmentIntensity=.74
const V=(...args)=>new T.Vector3(...args)
function group(parent,x=0,y=0,z=0){let g=new T.Group();parent.add(g);g.position.set(x,y,z);return g}
const root=group(scene)
const mat=(color,metalness=.4,roughness=.32)=>new T.MeshStandardMaterial({color,metalness,roughness})
const gold=mat(0xf3b65f,.82,.22),steel=mat(0xb4c6da,.88,.23),white=mat(0xd7e2e5,.34,.24),dark=mat(0x1c2431,.53),ink=mat(0x090b12,.29),teal=mat(0x28b6b1,.63,.24)
function mesh(p,g,m,x=0,y=0,z=0){
 let o=new T.Mesh(g,m);p.add(o);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;return o
}
const box=(p,m,x,y,z,w,h,d)=>mesh(p,new T.BoxGeometry(w,h,d),m,x,y,z)
function rounded(p,m,x,y,z,w,h,d,r){
 let s=new T.Shape(),a=w/2-r,b=h/2-r
 s.moveTo(-a,-h/2);s.lineTo(a,-h/2);s.quadraticCurveTo(w/2,-h/2,w/2,-b);s.lineTo(w/2,b);s.quadraticCurveTo(w/2,h/2,a,h/2);s.lineTo(-a,h/2);s.quadraticCurveTo(-w/2,h/2,-w/2,b);s.lineTo(-w/2,-b);s.quadraticCurveTo(-w/2,-h/2,-a,-h/2)
 return mesh(p,new T.ExtrudeGeometry(s,{depth:d,bevelThickness:.018,bevelSize:.018,bevelSegments:3}),m,x,y,z-d/2)
}
const cylinder=(p,m,x,y,z,r,h,b=r)=>mesh(p,new T.CylinderGeometry(r,b,h,48),m,x,y,z)
function rod(p,m,a,b,r){
 const d=b.clone().sub(a),o=cylinder(p,m,0,0,0,r,d.length());o.position.lerpVectors(a,b,.5);o.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());return o
}
function texture(w,h,paint){
 const c=document.createElement('canvas');c.width=w;c.height=h;paint(c.getContext('2d'),w,h)
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;return map
}
const paper=map=>new T.MeshStandardMaterial({map,roughness:.86})
const ease=v=>{v=Math.min(1,Math.max(0,v));return v*v*(3-2*v)}
let hover=0,hot=0,mouseX=0,mouseY=0,yaw=0,pitch=0,drag,action=()=>{},started=0,dirty=true
function cell(){
 const a=1.32
 const dots=[],edges=[]
 for(let x of [-a,a])for(let y of [-a,a])for(let z of [-a,a]){
  let v=V(x,y,z);dots.push(mesh(root,new T.SphereGeometry(.35,36,22),gold,x,y,z))
  for(let axis of ['x','y','z'])if(v[axis]<0){let end=v.clone();end[axis]=a;edges.push(rod(root,steel,v,end,.045))}
 }
 for(let j=0;j<3;j++)for(let k of [-a,a]){
  let pt=[0,0,0];pt[j]=k
  dots.push(mesh(root,new T.SphereGeometry(.373,36,22),teal,...pt))
 }
 let reveal=0,spread=false
 action=()=>spread=!spread
 return [5.85,5.58,t=>{
 reveal+=(Number(spread)-reveal)*.1
 root.rotation.set(.38+pitch+hover*mouseY*.2,.58+yaw+t*.17,.04)
 root.scale.setScalar(1*(1+.055*hover))
 dots.forEach((o,i)=>{let k=1;o.scale.setScalar(.01+k*(1+reveal*.18))})
 edges.forEach(o=>o.scale.x=o.scale.z=1-.68*reveal)
 }]
}
function microscope(){
 const p=group(root,0,-.12),platform=group(p,0,-1.54,0)
 const base=rounded(p,white,0,-2.17,0,3.34,2.54,.38,.36);base.rotation.x=-pi/2
 rounded(p,dark,0,-2.37,0,3.21,2.47,.14,.32).rotation.x=-pi/2
 for(let x of [-1.25,1.25])for(let z of [-.91,.91])cylinder(p,ink,x,-2.48,z,.17,.14)
 let path=new T.CatmullRomCurve3([V(0,-2,-.75),V(0,-1.2,-.95),V(0,.45,-1.16),V(0,1.38,-.92),V(0,1.53,.06)])
 mesh(p,new T.TubeGeometry(path,55,.38,32),white)
 for(let side of [-1,1]){
 const dial=group(p,side*.5,-.83,-.77);dial.rotation.z=-side*pi/2
 cylinder(dial,dark,0,0,0,.43,.45);cylinder(dial,steel,0,.22,0,.395,.04);cylinder(dial,ink,0,.33,0,.245,.22);cylinder(dial,gold,0,.45,0,.13,.028)
 for(let j=0;j<34;j++)cylinder(dial,ink,.426*Math.cos(j*pi/17),0,.426*Math.sin(j*pi/17),.018,.4)
 }
 cylinder(p,dark,0,-1.83,.41,.49,.36);cylinder(p,steel,0,-1.62,.41,.47,.085)
 const glow=new T.MeshBasicMaterial({color:0xb8fffa})
 cylinder(p,glow,0,-1.565,.41,.39,.04)
 platform.position.set(0,-.54,.36)
 rounded(platform,dark,0,0,0,2.85,1.89,.16,.12).rotation.x=pi/2
 cylinder(platform,steel,0,.087,0,.42,.025)
 box(platform,teal,0,.115,0,1.48,.042,.56)
 for(let x of [-.84,.84]){box(platform,steel,x,.162,0,.36,.06,.106);cylinder(platform,gold,x,.21,0,.052,.061)}
 const turret=group(p,0,1.09,.36)
 cylinder(turret,dark,0,.09,0,.73,.25,.66);cylinder(turret,steel,0,-.085,0,.69,.11)
 for(let i=0;i<4;i++){
 let u=group(turret);u.rotation.y=i*pi/2
 let barrel=group(u,0,-.15,.39);barrel.rotation.x=i?-.5:0
 cylinder(barrel,steel,0,-.3,0,.168,.61,.143)
 cylinder(barrel,[gold,teal,mat(0xa72135),white][i],0,-.46,0,.159,.07)
 cylinder(barrel,dark,0,-.65,0,.128,.16,.085)
 }
 cylinder(p,white,0,1.56,.31,.54,.68,.63);cylinder(p,gold,0,1.84,.31,.55,.047)
 const head=group(p,0,1.85,.26);head.rotation.x=.76
 rounded(head,white,0,.17,0,1.35,.62,.73,.22)
 for(let x of [-.34,.34]){
 cylinder(head,dark,x,.79,0,.219,.87);cylinder(head,steel,x,1.06,0,.23,.074)
 cylinder(head,ink,x,1.28,0,.26,.34,.235);cylinder(head,teal,x,1.453,0,.167,.017)
 }
 const cone=mesh(p,new T.CylinderGeometry(.075,.35,1.59,32,1,true),new T.MeshBasicMaterial({color:0x6affef,transparent:true,opacity:.09,depthWrite:false}),0,-.48,.36)
 let focus=false,turn=0
 action=()=>{focus=!focus;turn+=pi/2}
 return [5.45,6.25,t=>{
 root.rotation.set(.22+pitch,-.58+yaw+.12*Math.sin(t*.65)+hover*.37,0)
 turret.rotation.y+=(turn-turret.rotation.y)*.08
 platform.position.y+=((focus?-.21:-.54)+.13*hover-platform.position.y)*.09
 cone.material.opacity=.045+.11*hover+.028*Math.sin(t*2)
 root.scale.setScalar(1+hover*.045)
 }]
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
function book(){
 const bn=()=>document.documentElement.lang==='bn'
 const digits=v=>String(v).replace(/[0-9]/g,i=>'০১২৩৪৫৬৭৮৯'[i])

 const leather=mat(0x67162c,.42,.44),page=mat(0xeaddbb,.04,.8)
 let width=3.15,h=4.35
 function pageMap(start){
 return texture(720,1000,(c,w,h)=>{
 c.fillStyle='#fff1cf';c.fillRect(0,0,w,h)
 let gradient=c.createLinearGradient(start===1?w:0,0,start===1?w-105:105,0)
 gradient.addColorStop(0,'#64331277');gradient.addColorStop(1,'#fff0d000');c.fillStyle=gradient;c.fillRect(0,0,w,h)
 c.strokeStyle='#b48c55';c.lineWidth=3;c.strokeRect(36,36,w-72,h-72)
 c.textAlign='center';c.fillStyle='#854424';c.font='bold 31px Georgia';c.fillText(bn()?'এমএমই  /  রোডম্যাপ':'M M E    /    R O A D M A P',360,126)
 for(let j=0;j<4;j++){
 const k=start+j
 c.font='bold 67px Georgia';c.fillStyle='#3c1721'
 c.fillText(bn()?'লেভেল '+digits(Math.ceil(k/2))+'   টার্ম '+digits(k%2?1:2):'Level-'+Math.ceil(k/2)+'  Term-'+(k%2?1:2),360,282+j*173,595)
 c.fillStyle='#b67d40';c.fillRect(126,327+j*173,468,2)
 }
 c.font='32px Georgia';c.fillText(bn()?(start===1?'০১':'০২'):start===1?'01':'02',360,916)
 })
 }
 let coverMap=texture(720,1000,(c,w,h)=>{
 c.fillStyle='#571329';c.fillRect(0,0,w,h)
 for(let i=0;i<55000;i++){c.fillStyle=i%2?'#ffcc9814':'#00000019';c.fillRect(Math.random()*w,Math.random()*h,2,2)}
 c.strokeStyle='#e9bc75';c.lineWidth=5;c.strokeRect(54,45,620,910);c.lineWidth=1.8;c.strokeRect(67,59,594,882)
 c.textAlign='center';c.fillStyle='#ffe0a0';c.font='bold 164px Georgia';c.fillText('MME',363,510)
 for(let a of [0,pi/3,-pi/3]){c.beginPath();c.ellipse(360,259,99,39,a,0,2*pi);c.stroke()}
 c.beginPath();c.arc(360,259,10,0,2*pi);c.fill()
 c.fillRect(165,562,390,4);c.font='bold 32px Georgia';c.fillText('M I   3 6 0',360,836)
 })
 const left=paper(pageMap(1)),right=paper(pageMap(5))
 function refreshBook(){
  for(const [m,i] of [[left,1],[right,5]]){m.map.dispose();m.map=pageMap(i);m.needsUpdate=true}
  dirty=true
 }
 window.addEventListener('mi360:language-change',refreshBook)
 document.fonts.load('700 67px "Noto Serif Bengali"','টার্ম').then(refreshBook)
 const back=group(root,0,0,-.25)
 rounded(back,leather,width/2,0,0,width+.12,h+.14,.095,.078)
 rounded(back,page,width/2,0,.155,width,h,.21,.04)
 cylinder(root,leather,0,0,-.1,.15,h+.13)
 for(let y of [-1.88,-1.68,1.68,1.88])cylinder(root,gold,0,y,-.1,.154,.038)
 let leaves=[],clicks=[]
 const front=group(root)
 rounded(front,leather,width/2,0,0,width+.12,h+.14,.09,.074)
 mesh(front,new T.PlaneGeometry(width,h),paper(coverMap),width/2,0,.068)
 rounded(front,page,width/2,0,-.16,width,h,.18,.045)
 leaves.push(front)
 let rightPage=mesh(root,new T.PlaneGeometry(width,h),right,width/2,0,.041)
 clicks.push(rightPage)
 for(let i=1;i<=5;i++){
 let g=group(root)
 const geo=new T.PlaneGeometry(width,h,36,1);geo.translate(width/2,0,0)
 const sheet=mesh(g,geo,i===5?left:page.clone())
 sheet.material.side=T.DoubleSide
 if(i===5){
 let uv=geo.attributes.uv
 for(let n=0;n<uv.count;n++)uv.setX(n,1-uv.getX(n))
 clicks.push(sheet)
 }
 leaves.push(g)
 }
 let epoch=0,opened=false
 action=e=>{
 if(opened&&e?.clientX!=null){
 const ray=new T.Raycaster();ray.setFromCamera({x:mouseX,y:-mouseY},cam)
 const hit=ray.intersectObjects(clicks)[0]
 if(hit&&hit.uv.y>.125&&hit.uv.y<.83){
 const number=(hit.object===rightPage?4:0)+Math.min(3,Math.floor((.83-hit.uv.y)/.175))
 const term=document.querySelectorAll('.term-card')[number]
 if(term&&document.querySelectorAll('.term-card').length===8){term.scrollIntoView({block:'center',behavior:red?'instant':'smooth'});return}
 }}
 epoch=performance.now();opened=false
 }
 return [7.9,5.52,t=>{
 if(t>0&&!epoch)epoch=performance.now()
 let now=red?6:epoch?(performance.now()-epoch)/1000:0
 opened=now>2.78
 let open=ease((now-1)/1.12)
 root.position.x=-width/2*(1-open)
 root.rotation.set(-.135+pitch+mouseY*hover*.085,-.22*(1-open)+yaw+mouseX*hover*.14,.02*(1-open))
 root.scale.setScalar(1+.07*(1-open)+.025*hover)
 leaves.forEach((g,i)=>{
 let f=ease((now-1-i*.16)/.91)
 g.rotation.y=-f*pi
 if(!i){g.position.z=.33-.61*f;return}
 g.position.z=.062+(5-i)*.012+f*(.024*i-.073)
 const geo=g.children[0].geometry,pos=geo.attributes.position
 if(g.userData.f===f)return
 g.userData.f=f
 for(let j=0;j<pos.count;j++){
 const x=pos.getX(j)/width;pos.setZ(j,-Math.sin(pi*x)*Math.sin(f*pi)*.42)
 }
 pos.needsUpdate=true;geo.computeVertexNormals()
 })
 }]
}
function lens(){
 const p=group(root)
 let chart=texture(960,720,()=>{}),cx=chart.image.getContext('2d')
 function draw(t){
 const c=cx
 c.fillStyle='#f7e9ca';c.fillRect(0,0,960,720)
 c.fillStyle='#562a2d';c.font='bold 32px Georgia';c.fillText('MI 360    /    RESEARCH',68,79)
 for(let i=0;i<4;i++){c.fillStyle='#b8a584';c.fillRect(635,39+i*14,245-i*24,4)}
 c.strokeStyle='#cabb99';c.lineWidth=2
 for(let i=0;i<9;i++){c.beginPath();c.moveTo(70,131+i*61);c.lineTo(885,131+i*61);c.stroke()}
 let bars=[.24,.45,.32,.55,.43,.69,.37,.78,.59,.89,.73,.94]
 for(let j=0;j<12;j++){
 const h=bars[j]*307
 c.fillStyle='hsl(39 85% '+(41+9*Math.sin(3*t+j))+'%)';c.fillRect(85+j*67,620-h,37,h)
 }
 for(let k=0;k<2;k++){
 const y=k?[155,192,168,242,282,263,320,358,321,338,427,401]:[448,367,343,374,301,310,213,204,262,182,222,144]
 c.lineWidth=8;c.strokeStyle=k?'#8a5537':'#da9219';c.beginPath()
 y.forEach((v,i)=>c.lineTo(100+i*68,v));c.stroke()
 y.forEach((v,i)=>{c.beginPath();c.arc(100+i*68,v,10+2*Math.sin(t*4+i),0,pi*2);c.fillStyle='#ffce56';c.fill();c.lineWidth=3;c.stroke()})
 }
 c.fillStyle='#9f7841';c.fillRect(70,675,820,3);chart.needsUpdate=true
 }
 draw(0)
 rounded(p,mat(0x744432),0,0,-.12,5.85,4.42,.11,.1)
 const sheet=mesh(p,new T.PlaneGeometry(5.76,4.32),new T.MeshBasicMaterial({map:chart,toneMapped:false}))
 const handle=group(p,0,0,.46)
 mesh(handle,new T.TorusGeometry(1.095,.098,16,88),gold)
 mesh(handle,new T.TorusGeometry(1.014,.034,12,84),dark,0,0,.02)
 const enlarged=chart.clone();enlarged.needsUpdate=true;enlarged.repeat.set(2.03/5.76/1.75,2.03/4.32/1.75)
 mesh(handle,new T.CircleGeometry(1.014,96),new T.MeshBasicMaterial({map:enlarged,toneMapped:false}),0,0,.013)
 const glass=mesh(handle,new T.SphereGeometry(1,48,24),new T.MeshPhysicalMaterial({color:0xccfaff,transparent:true,opacity:.115,clearcoat:1,roughness:.11,depthWrite:false}),0,0,.033);glass.scale.set(1.01,1.01,.12);glass.castShadow=false
 mesh(handle,new T.TorusGeometry(.88,.021,8,48,1.39),white,0,0,.112).rotation.z=1.25
 const grip=group(handle);grip.rotation.z=.82
 cylinder(grip,gold,0,-1.35,0,.117,.47);cylinder(grip,dark,0,-2.15,0,.183,1.34,.206)
 for(let y of [-1.53,-1.66,-2.76,-2.84])cylinder(grip,gold,0,y,0,.213,.062)
 let locked=false,x=-.43,y=.25,last=-1
 action=()=>locked=!locked
 return [8.5,6.48,t=>{
 root.rotation.set(-.23,-.06,.095);root.position.x=-.22
 if(!locked){
 x+=(hover*(mouseX*2-.3)+(1-hover)*(.97*Math.sin(t*.94)-.32)-x)*.1
 y+=(-hover*mouseY*.98+(1-hover)*(.33*Math.cos(t*1.37)+.1)-y)*.1
 }
 handle.position.set(x,y,.46)
 enlarged.offset.set(.5+x/5.76-enlarged.repeat.x/2,.5+y/4.32-enlarged.repeat.y/2)
 if(t-last>.09){draw(t);enlarged.needsUpdate=true;last=t}
 }]
}
const [width,height,render]=({cell,microscope,scope:microscope,book,lens})[name]()
let bookWidth=0,bookHeight=0
function size(){
 const w=el.clientWidth,h=el.clientHeight
 if(!w||!h)return
 {
  if(w===bookWidth&&h===bookHeight)return
  bookWidth=w;bookHeight=h
 }
 const r=w/h,b=Math.max(height,width/r)/2
 Object.assign(cam,{left:-b*r,right:b*r,top:b,bottom:-b});cam.updateProjectionMatrix()
 renderer.setSize(w,h,false);dirty=true
 // Resizing resets the backing buffer. Repaint before the next display refresh.
 if(canvas.classList.contains('ready112'))renderer.render(scene,cam)
}
new ResizeObserver(size).observe(el);size()
if(el.clientWidth && el.clientHeight){
 render(red?4:0)
 renderer.render(scene,cam)
 canvas.classList.add('ready112')
 el.classList.add('ready112')
}
let frame,previous=0,visible=false
function tick(now){
 if(!visible||document.hidden)return
 frame=requestAnimationFrame(tick)
 if(now-previous<32)return
 previous=now
 if(!started)started=now
 hover+=(hot-hover)*.12
 if(red&&!dirty)return
 render(red?4:(now-started)/1000)
 renderer.render(scene,cam);if(!canvas.classList.contains('ready112')){canvas.classList.add('ready112');el.classList.add('ready112')}dirty=false
}
function sync(){cancelAnimationFrame(frame);if(visible&&!document.hidden)frame=requestAnimationFrame(tick)}
new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync()}).observe(el)
document.addEventListener('visibilitychange',sync)
function point(e){let b=el.getBoundingClientRect();mouseX=2*(e.clientX-b.left)/b.width-1;mouseY=2*(e.clientY-b.top)/b.height-1;dirty=true}
el.onpointerenter=e=>{hot=1;point(e)};el.onpointerleave=()=>hot=0
el.onpointerdown=e=>{point(e);drag=[e.clientX,e.clientY,yaw,pitch];el.setPointerCapture(e.pointerId)}
el.onpointermove=e=>{point(e);if(drag&&name!=='lens'){yaw=drag[2]+(e.clientX-drag[0])*.01;pitch=Math.min(.68,Math.max(-.68,drag[3]+(e.clientY-drag[1])*.009))}}
el.onpointerup=e=>{point(e);if(drag&&Math.hypot(e.clientX-drag[0],e.clientY-drag[1])<6)action(e);drag=null}
el.onpointercancel=()=>drag=null
el.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();action();dirty=true}}
})()
