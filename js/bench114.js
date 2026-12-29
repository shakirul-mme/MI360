(()=>{
'use strict'
const T=window.MI3D
if(!T)return
const {sin,cos,PI,abs,max,min,sqrt,pow,floor,round,exp}=Math,tau=2*PI,cl=x=>min(1,max(0,x)),phase=(x,a,b)=>cl((x-a)/(b-a)),fract=x=>x-floor(x),rand=i=>fract(sin(68.391*i+4.31)*50147.6),V=(...args)=>new T.Vector3(...args),up=V(0,1,0),lerp=(a,b,f)=>a+(b-a)*f
const silver=0xc4d1df,iron=0x58677c,black=0x1c2434,gold=0xf3b544,teal=0x2cbcac,sky=0x67c9f4,copper=0xcd6837,red=0xe83c39,hot=0xff6c14,cream=0xffe8c1,white=0xf1f4ff,blue=0x335cba,green=0x83cf59,violet=0xb875d7
function mix(a,b,t){return new T.Color(a).lerp(new T.Color(b),cl(t)).getHex()}
const chartKeys=['atoms','vac','grain','bragg','cell','balance','cloud','front','rod','crack','neck','wave','film','case','cool','probe','peak','arc','battery','nano','press','mould']
window.createBench114=host=>{
 let renderer
 try{renderer=new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'})}catch{return null}
 const canvas=renderer.domElement,scene=new T.Scene(),cam=new T.OrthographicCamera(-5,5,3,-3,.1,80),root=new T.Group()
 scene.add(root);cam.position.z=22
 renderer.setPixelRatio(min(1.5,devicePixelRatio));renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.07
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap
 let light=new T.DirectionalLight(0xffe1bd,2.9),rim=new T.DirectionalLight(0x8de8ff,2.2)
 light.position.set(-5,9,7);light.castShadow=true;light.shadow.mapSize.set(512,512);Object.assign(light.shadow.camera,{left:-7,right:7,top:7,bottom:-7,near:.5,far:32});light.shadow.camera.updateProjectionMatrix();light.shadow.normalBias=.018;light.shadow.bias=-.00035
 rim.position.set(4,4,-5);scene.add(light,rim,new T.HemisphereLight(0xfff6ea,0x864853,1.05))
 scene.environment=studio()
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
 const pool=new Map(),geos=new Map(),mat=new Map(),temp=new T.Object3D(),shade=new T.Color()
 function shape(k,make){if(!geos.has(k))geos.set(k,make());return geos.get(k)}
 function polygon(k,pts,bevel=.012){
 return shape(k,()=>{let f=new T.Shape();pts.forEach(([x,y],i)=>i?f.lineTo(x,y):f.moveTo(x,y));f.closePath()
 return new T.ExtrudeGeometry(f,{depth:1,bevelEnabled:!!bevel,bevelSize:bevel,bevelThickness:bevel,bevelSegments:2}).translate(0,0,-.5)})
 }
 const cube=polygon('base',[[-.48,-.48],[.48,-.48],[.48,.48],[-.48,.48]],.02),ball=new T.SphereGeometry(1,32,20),bead=new T.SphereGeometry(1,14,10),tube=new T.CylinderGeometry(1,1,1,32),cone=new T.CylinderGeometry(.01,1,1,20)
 const props={metal:[.79,.265],satin:[.52,.38],clay:[.09,.62],glass:[.22,.15,.24],water:[.1,.24,.48],glow:[.14,.31],dark:[.18,.42],fog:[.12,.19,.105]}
 function place(geo,c,x,y,z,w,h,d,finish='metal',rz=0,rx=0,ry=0,Q=null){
 if(min(w,h,d)<.00005)return
 const batch=geo===ball||geo===bead||geo===cube||geo===tube||geo===cone
 const key=geo.id+finish
 let layer=pool.get(key)
 if(!layer){
 if(!mat.has(finish)){const [metalness,roughness,opacity=1]=props[finish];mat.set(finish,new T.MeshStandardMaterial({metalness,roughness,transparent:opacity!==1,opacity,depthWrite:opacity===1,side:opacity<1?T.DoubleSide:T.FrontSide,emissive:finish==='glow'?0x512514:0}))}
 const o=new T.InstancedMesh(geo,mat.get(finish),batch?(geo===bead?1150:512):64)
 o.count=0;o.frustumCulled=false;o.castShadow=!o.material.transparent;o.receiveShadow=true;root.add(o);pool.set(key,o);layer=o
 }
 const j=layer.count++
 temp.position.set(x,y,z);temp.scale.set(w,h,d)
 if(Q)temp.quaternion.copy(Q);else temp.rotation.set(rx,ry,rz,'YXZ')
 temp.updateMatrix();layer.setMatrixAt(j,temp.matrix);layer.setColorAt(j,shade.set(c))
 }
 const box=(x,y,z,w,h,d,c,f,rz,rx,ry)=>place(cube,c,x,y,z,w,h,d,f,rz,rx,ry)
 const orb=(x,y,z,r,c,f='satin',sy=1,sz=1)=>place(r<.16?bead:ball,c,x,y,z,r,r*sy,r*sz,f)
 const cyl=(x,y,z,r,h,c,f,rx=0,rz=0)=>place(tube,c,x,y,z,r,h,r,f,rz,rx)
 const ring=(x,y,z,r,t,c,rx=0)=>place(shape('ring',()=>new T.TorusGeometry(1,.058,10,48)),c,x,y,z,r,r,r*t, 'metal',0,rx)
 function line(a,b,r,c,f='satin',geo=tube){const v=V(...b).sub(V(...a)),l=v.length();if(l<1e-6)return;let p=V(...a).lerp(V(...b),.5);place(geo,c,p.x,p.y,p.z,r,l,r,f,0,0,0,new T.Quaternion().setFromUnitVectors(up,v.normalize()))}
 function arrow(a,b,c,r=.038){const m=V(...b).lerp(V(...a),min(.46,4*r/V(...a).distanceTo(V(...b)))).toArray();line(a,m,r,c,'glow');line(m,b,2.7*r,c,'glow',cone)}
 function path(pts,r,c,f){for(let i=1;i<pts.length;i++)line(pts[i-1],pts[i],r,c,f)}
 function grid(n,fn){return Array.from({length:n},(_,i)=>fn(i))}
 function march(pts,n,u,r,c){let curve=new T.CurvePath();pts.slice(1).forEach((p,i)=>curve.add(new T.LineCurve3(V(...pts[i]),V(...p))));for(let j=0;j<n;j++)orb(...curve.getPoint(fract(j/n+u)).toArray(),r,c,'glow')}
 function frame(x,y,z,w,h,d,c=silver,r=.025){
 for(let i of [-1,1])for(let j of [-1,1]){
 line([x-w/2,y+i*h/2,z+j*d/2],[x+w/2,y+i*h/2,z+j*d/2],r,c)
 line([x+i*w/2,y-h/2,z+j*d/2],[x+i*w/2,y+h/2,z+j*d/2],r,c)
 line([x+i*w/2,y+j*h/2,z-d/2],[x+i*w/2,y+j*h/2,z+d/2],r,c)
 }}
 function bath(x,w){box(x,-1.52,0,w,.16,1.7,iron);for(let i of [-1,1])box(x+i*(w/2-.04),-.22,0,.09,2.65,1.65,silver);box(x,-.48,0,w-.15,1.94,1.5,sky,'glass');frame(x,-.18,0,w,2.7,1.6,sky,.018)}
 function split(x,y,w,h,a,c,depth=.9){
 const outline=[[0,0],[w,0],[w,h],[0,h]],s=new T.Shape(outline.map(([x,y])=>new T.Vector2(x,y))),hole=new T.Path()
 if(a>.002){hole.moveTo(w/2-a,h/2);hole.lineTo(w/2,h/2+.05);hole.lineTo(w/2+a,h/2);hole.lineTo(w/2,h/2-.05);hole.closePath();s.holes.push(hole)}
 const geo=new T.ExtrudeGeometry(s,{depth:1,bevelEnabled:false}).translate(-w/2,-h/2,-.5)
 transient.push(geo);place(geo,c,x,y,0,1,1,depth,'satin')
 }
 function cells(n,w,h,k=0){
 const pts=grid(n,i=>[(rand(i+2)-.5)*w,(rand(i+182)-.5)*h])
 return pts.map(([x,y],i)=>{
 let v=[[-w/2,-h/2],[w/2,-h/2],[w/2,h/2],[-w/2,h/2]]
 for(let [a,b] of pts){
 if(x===a&&y===b)continue
 const dist=([X,Y])=>(X-(x+a)/2)*(a-x)+(Y-(y+b)/2)*(b-y),p=[]
 v.forEach((A,j)=>{let B=v[(j+1)%v.length],u=dist(A),t=dist(B);if(u<=0)p.push(A);if((u<=0)!==(t<=0))p.push([lerp(A[0],B[0],u/(u-t)),lerp(A[1],B[1],u/(u-t))])});v=p
 }
 return {x,y,geo:polygon('vor'+k+':'+n+':'+i,v.map(([a,b])=>[a-x,b-y]),0)}
 })
 }
 let m,key,slider,L,stage,caption,original,bar,observer,resize,raf=0,active=false,drag,mode=0,target=0,u=0,b=0,tu=0,tb=0,pitch,yaw,zoom,home,hover=0,aim=0,transient=[],cellCache=new Map(),first=true,chart,diag=false
 const reduce=matchMedia('(prefers-reduced-motion:reduce)')
 function wake(){if(!raf&&stage&&active&&!diag&&!document.hidden)raf=requestAnimationFrame(draw)}
 function clear(){for(const g of transient){for(const [k,o] of pool)if(o.geometry===g){root.remove(o);o.dispose();pool.delete(k)}g.dispose()}transient=[]}
 function detach(){active=false;observer?.disconnect();resize?.disconnect();cancelAnimationFrame(raf);raf=0;drag=null;stage=null;clear()
 for(let [k,o] of pool){root.remove(o);o.dispose()}pool.clear()
 for(let [k,g] of geos)if(k!=='base'){g.dispose();geos.delete(k)}
 cellCache.clear()}
 function reset(){pitch=home[0];yaw=home[1];zoom=1;wake()}
 function attach(model,k,node,range,locale){
 canvas.style.filter='';m=model;key=k;slider=range;L=locale;original=node;first=true;diag=false;aim=hover=0
 home=key==='471-2'?[.08,0]:key==='121-2'?[.36,.53]:m.art==='cell'?[.45,-.55]:[.24,-.31];reset()
 stage=document.createElement('div');stage.className='stage114';stage.append(canvas);canvas.tabIndex=0;canvas.setAttribute('aria-label',L(m.name));canvas.setAttribute('role','img');canvas.style.touchAction=key==='471-2'?'none':'pan-y'
 caption=document.createElement('div');caption.className='cap114'
 bar=document.createElement('div');bar.className='bar114'
 const panel=host.querySelector('.panes77'),plot=host.querySelector('.plot77'),embedded=key==='317-0'||key==='471-2'
 node.before(stage);stage.after(caption,bar)
 if(key==='317-0'){const row=document.createElement('div');row.className='pair114';node.before(row);row.append(node,stage);row.after(caption,bar)}
 function button(text,label,cb){const btn=document.createElement('button');btn.type='button';btn.textContent=text;btn.title=L(label);btn.setAttribute('aria-label',btn.title);btn.onclick=cb;bar.append(btn);return btn}
 let view=button('2D','Annotated view|লেবেলসহ চিত্র',()=>{diag=!diag;sync();if(diag)node.redraw992?.();wake()});view.className='first114'
 function sync(){
 stage.hidden=diag;caption.hidden=diag;view.textContent=diag?'3D':'2D';view.setAttribute('aria-pressed',diag)
 node.classList.toggle('hide114',!diag&&!embedded);node.classList.toggle('ref114',!diag&&key==='471-2')
 if(embedded){node.style.overflow='hidden';node.setAttribute('viewBox',diag?'0 0 320 160':key==='317-0'?'0 0 167 155':'8 105 306 51')
 if(key==='317-0'){node.style.maxWidth=diag?'':'min(100%, 290px)';node.parentElement.style.display=diag?'block':'';node.style.overflow='hidden'}}
 for(const b of bar.querySelectorAll('[data-camera]'))b.hidden=diag
 }
 if(panel){
 let show=chartKeys.includes(m.art)
 const plotButton=button(L('Graph|গ্রাফ'),'Graph|গ্রাফ',()=>{show=!show;toggle()})
 function toggle(){plot.classList.toggle('hide114',!show);panel.classList.toggle('solo114',!show);plotButton.setAttribute('aria-pressed',show)}
 toggle()
 }
 for(const [s,label,run] of [['−','Zoom out|ছোট করুন',()=>zoom=max(.55,zoom/1.18)],['+','Zoom in|বড় করুন',()=>zoom=min(2.8,zoom*1.18)],['⤾','Reset view|আগের দৃশ্য',reset]])button(s,label,()=>{run();wake()}).dataset.camera=''
 sync()
 host.querySelector('.reset77').addEventListener('click',reset)
 observer=new IntersectionObserver(([e])=>{active=e.isIntersecting;wake()},{rootMargin:'120px'});observer.observe(stage)
 resize=new ResizeObserver(()=>wake());resize.observe(stage)
 }
 function change(x,y,d){tu=x;tb=y;mode=round(y);target=d;if(first||reduce.matches){u=x;b=y;first=false}wake()}
 canvas.onpointerenter=()=>{aim=1;wake()};canvas.onpointerleave=()=>{aim=0;wake()}
 canvas.onpointerdown=e=>{drag=[e.clientX,e.clientY,yaw,pitch];canvas.setPointerCapture(e.pointerId);canvas.onpointermove(e)}
 canvas.onpointermove=e=>{if(!drag)return
 if(key==='471-2'){let r=canvas.getBoundingClientRect();slider.value=1000*cl(.5+(e.clientX-r.left-r.width*.5)*span/(6.2*zoom*r.width));slider.oninput();return}
 yaw=drag[2]+(e.clientX-drag[0])*.012;pitch=drag[3]+(e.clientY-drag[1])*.012;wake()}
 canvas.onlostpointercapture=()=>drag=null
 canvas.onkeydown=e=>{if(e.key.startsWith('Arrow')){e.preventDefault();if(e.key==='ArrowLeft'||e.key==='ArrowRight')yaw+=e.key==='ArrowLeft'?-.15:.15;else pitch+=e.key==='ArrowUp'?-.15:.15;wake()}}
 document.addEventListener('visibilitychange',wake)
 let span=9
 function draw(){
 raf=0;if(!active||!stage||diag||document.hidden)return
 let w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return
 const damp=(x,y)=>reduce.matches||abs(x-y)<.001?y:lerp(x,y,.34)
 u=damp(u,tu);b=damp(b,tb);hover=damp(hover,aim)
 const fit=key==='121-2'||m.art==='cell'||m.art==='roll' ? .89 : 1
 const f=(key==='471-2'?1:1+.035*hover)*fit
 span=max(8.9,5.1*w/h)/f
 Object.assign(cam,{left:-span/2,right:span/2,top:span*h/w/2,bottom:-span*h/w/2,zoom});cam.updateProjectionMatrix()
 if(canvas.width!==floor(w*renderer.getPixelRatio())||canvas.height!==floor(h*renderer.getPixelRatio()))renderer.setSize(w,h,false)
 root.rotation.set(pitch,yaw+(key==='121-2'?tau*u:0),0,'YXZ')
 clear();for(const o of pool.values())o.count=0
 let label=''
 const note=s=>label=L(s)
 const p=m.paint?0:lerp(m.param[2],m.param[3],b),x=m.paint?0:lerp(m.xaxis[2],m.xaxis[3],u),y=m.paint?0:m.fn(x,p),v=m.paint?u:cl((y-m.yaxis[2])/(m.yaxis[3]-m.yaxis[2]))
 const z=m.paint?key:m.art
 const sides=[-1,1],d2=(a,b)=>[a,b,0]
 function fracture(x,y,h,width,depth,t=0){let pts=grid(13,i=>[x+width*(rand(i+9)-.5)+t*i/12,y-i*h/12,depth]);path(pts,.032,black);return pts}
 function slab(c=silver){box(0,-.6,0,6.6,1.35,1.8,c,'satin')}
 function grips(l){for(let s of sides){box(l*s,0,0,.46,1.42,1.22,iron);for(let i of sides)cyl(l*s,i*.44,.64,.11,.06,silver,'metal',PI/2)}}
 function torch(X,Y){cyl(X,Y+.98,0,.27,1.15,iron);cyl(X,Y+.47,0,.21,.49,copper);cyl(X,Y+.1,0,.07,.46,silver);orb(X,Y-.21,0,.21,white,'glow');orb(X,Y-.2,0,.62,sky,'fog');grid(14,i=>{let t=fract(u*6+rand(i)),dx=t*1.2*sin(4*i);orb(X+dx,Y-.18+t*(1.9-t)*rand(i+2),.27*sin(i),.025,hot,'glow')})}
 function fluid(x,y,w,h,c=sky,d=1.35){box(x,y+h/2,0,w,h,d,c,'water')}
 function tile(x,y,w,h,d,c){box(x,y,0,w,h,d,c,'satin');box(x,y-h/2-.07,0,w+.16,.12,d+.14,iron)}
 function drops(x,y,n,s,c){grid(n,i=>{let t=fract(i/n+u*2);orb(x+.14*sin(i*5+t*7),y+t*s,.13*cos(i),.05+.04*rand(i),c,'glow')})}
 const fade=phase(u,.12,.81)
 switch(z){
 case 'atoms':case '415-1':{
 const dist=z==='atoms'?(key.startsWith('111')?x*.69:x*1.39):2.36-1.72*u
 for(const s of sides){orb(s*dist,0,0,z==='atoms'?.65:.26,s<0?gold:teal)
 if(z!=='atoms')for(let i=0;i<3;i++)orb(s*dist,0,0,.7+.24*i,sky,'fog')}
 if(z==='atoms'){let equilibrium=key.startsWith('111')?2.5:2**(1/6),push=x<equilibrium
 line([-dist,0,0],[dist,0,0],.022+.073*b,gold)
 if(abs(x-equilibrium)>.015)for(let s of sides)arrow([s*dist,-1,0],[s*(dist+(push?1:-1)*(.25+.51*b)),-1,0],push?red:teal)
 note('r = '+x.toFixed(2)+(key.startsWith('111')?' Å':' σ'))
 }else{orb(0,0,0,.88*u,teal,'water',.69,.69);grid(130,i=>{let s=i%2?1:-1;orb(s*dist*(1-.66*u)+(.5-rand(i))*2.3,.84*sin(i*8)*rand(i+85),.72*cos(i*1.2),.026,sky,'glow')})}
 break}
 case 'vac':case '317-0':case '225-3':case '313-0':{
 const slip=z==='225-3',glass=z==='317-0',k=glass?phase(u,.31,.39):0,tt=min(.8,u),temp=1-abs(2*u-1)
 grid(11*6*3,i=>{let j=i%11,h=floor(i/11)%6,l=floor(i/66),X=(j-5)*.54,Y=(h-2.5)*.54,Z=(l-1)*.54,r=.199,c=slip&&h===3?gold:h===2&&slip?teal:silver
 if(slip){let front=13*u-1;X+=.54*cl(.5+.65*(front-j))*(h>2?1:0)-.27*u;Y+=.075*exp(-((front-j)**2))*(h>2?1:-1)}
 if(glass){X+=k*.26*sin(rand(i)*tau+tt*22);Y+=k*.26*cos(rand(i+170)*tau+tt*23);Z+=k*.26*sin(rand(i+491)*tau+tt*21);c=mix(u>=.35?teal:gold,hot,temp)}
 if(z==='vac'){if((i*43+17)%198<round(44*v**5)){ring(X,Y,Z,.17,1,red);return}
 X+=u*.053*sin(i*5+u*20);Y+=u*.04*cos(i+u*32);c=mix(silver,copper,u)}
 orb(X,Y,Z,r,c)})
 if(glass)note(u<.35?'Crystal|স্ফটিক':u<.5?'Melt|গলন':u<.8?'Cooling liquid|শীতল তরল':'Glass|গ্লাস')
 if(slip){box(0,0,0,6,.025,1.8,teal,'glass');arrow([-2,1.95,0],[2,1.95,0],gold)}
 break}
 case 'grain':case '317-2':{
 const glass=z==='317-2',n=glass?(mode?170:14):8+round(13*(1-u)) * 5
 if(!cellCache.has(n))cellCache.set(n,cells(n,6.35,3.1))
 cellCache.get(n).forEach(({x:X,y:Y,geo},i)=>{
 let f=glass?phase(u,Math.hypot(X,Y)*.16,.95):0,k=glass?1-.05*f:.977
 place(geo,glass?mix(sky,silver,rand(i)):mix(iron,gold,rand(i)*.85),X*(1+.05*f),Y*(1+.06*f)-.28*f*f,(rand(i)-.5)*f,k,k,glass?.17:.48+.06*rand(i),glass?'glass':'metal',.09*f*sin(i),f*.6*sin(i*4),f*.33*cos(i))})
 if(!glass){box(0,0,-.31,6.35,3.1,.08,black);arrow([-2.7,-.28,.44],[-2.7+1.85*sqrt(x/100),-.28,.44],teal,.05)}
 else note(mode?'Tempered|টেম্পার্ড':'Annealed|অ্যানিলড')
 break}
 case 'bragg':case 'peak':{
 const theta=z==='peak'?x/2:y,r=theta*PI/180
 for(let j=0;j<(z==='peak'?1:3);j++){let Y=-.44-j*(.31+.4*u)
 box(0,Y,0,5.3,.06,1.68,sky,'glass');grid(48,i=>orb(-2.42+.44*(i%12),Y,(floor(i/12)-1.5)*.44,.115,j===0?gold:silver))}
 for(let s of sides){
 let X=3.45*s*cos(r),Y=-.44+3.45*sin(r);cyl(X,Y,0,.31,.64,iron,'metal',0,s*(PI/2-r));orb(X,Y,.01,.29,s===1?teal:gold,'glow')
 const pt=[X,Y,0],o=[0,-.44,0];arrow(s>0?o:pt,s>0?pt:o,s>0?teal:gold,.036+(z==='peak'&&s>0?.072*v:0))}
 note('θ = '+theta.toFixed(2)+'°   ·   2θ = '+(theta*2).toFixed(2)+'°');break}
 case 'cell':case '121-2':{
 const fcc=z==='cell',r=fcc?x*3:1.32
 frame(0,0,0,r*2,r*2,r*2,silver,.025)
 for(let i of sides)for(let j of sides)for(let l of sides)orb(i*r,j*r,l*r,fcc?.28:.12,gold)
 if(fcc){for(let i of sides)for(let j=0;j<3;j++){let P=[0,0,0];P[j]=r*i;orb(...P,.28,teal)}
 note('8 × ⅛ + 6 × ½ = 4')}
 else{
 const plane=[[[1,0,0],[1,1,0],[1,1,1],[1,0,1]],[[1,0,0],[0,1,0],[0,1,1],[1,0,1]],[[1,0,0],[0,1,0],[0,0,1]]][mode].map(([X,Y,Z])=>[(2*X-1)*r,(2*Z-1)*r,(1-2*Y)*r])
 const geo=shape('hkl'+mode,()=>{const g=new T.BufferGeometry().setFromPoints(plane.map(p=>V(...p)));g.setIndex(mode===2?[0,1,2]:[0,1,2,2,3,0]);g.computeVertexNormals();return g})
 place(geo,teal,0,0,0,1,1,1,'water');path([...plane,plane[0]],.043,teal)
 for(const [i,c] of [red,green,sky].entries()){let q=[-r,-r,r];q[[0,2,1][i]]=i===1?-1.96:1.96;arrow([-r,-r,r],q,c,.04)}
 note(['(100)','(110)','(111)'][mode]+'   ·   x 🔴   y 🟢   z 🔵')}
 break}
 case 'balance':{
 let h=x*p/1000*.02;box(0,-1.55,0,5.7,.22,1.8,iron)
 for(let i of sides){let H=i<0?1.6:h;box(i*1.23,-1.44+H*.5,0,1.55,H,1.22,i<0?gold:teal)}
 line([-2.5,.16,.8],[2.5,.16,.8],.018,cream)
 note('ΔH = 80   ·   TΔS = '+(h*50).toFixed(1)+' kJ/mol');break}
 case 'heat':case 'cool':{
 const h=z==='heat'?u:(y-20)/80
 box(0,-.05,0,5.4,2.18,1.6,mix(iron,hot,h),'satin')
 grid(60,i=>{orb(i%12*.43-2.35+h*.078*sin(i+u*57),floor(i/12)*.41-.87+h*.08*cos(i+u*35),.81,.144,mix(silver,gold,h))})
 for(let j=0;j<5;j++){let X=j*1.1-2.2;arrow([X,z==='heat'?-1.9:1.13,0],[X,z==='heat'?-1.15:1.22+.8*h,0],z==='heat'?hot:sky,.03+.025*(z==='heat'?b:h))}
 break}
 case 'cloud':case '329-0':{
 let tracer=z==='cloud',t=tracer?v:phase(u,.06,.98)
 frame(0,0,0,6.9,2.8,1.86,iron)
 if(!tracer)box(0,1.83*phase(u,0,.15),0,.07,2.75*(1-phase(u,0,.15)),1.8,silver)
 grid(260,i=>{const s=i%2?1:-1,j=rand(i+32),q=tracer?2.6*t*(rand(i)+rand(i+9)+rand(i+94)-1.5):lerp(s*(.13+3*j),(rand(i+88)-.5)*6.2,t)+.16*t*sin(i+54*u)
 orb(min(3.32,max(-3.32,q)),(rand(i+22)-.5)*2.36+.1*sin(i+u*43),1.54*(rand(i+78)-.5),.075,tracer?gold:s<0?sky:gold)})
 break}
 case 'front':case 'case':{
 box(-3.17,0,0,.29,2.8,1.7,iron)
 box(0,0,0,6,2.5,1.4,z==='case'?silver:hot,'satin')
 if(z==='front'){box(-3+3*v,0,0,6*v,2.54,1.52,teal,'satin');grid(45,i=>orb(-3+v*6*rand(i),2.3*(rand(i+12)-.5),.77,.061*v,silver))}
 else grid(245,i=>{let d=abs(rand(i)+rand(i+5)-1);orb(-3+6*v*d,(rand(i+22)-.5)*2.32,.74,.051*cl(v*20),black)})
 break}
 case 'rod':case 'neck':{
 const pull=z==='neck',s=pull?u:(u-.5)*2,l=pull?2.52*(1+x*.01):2.43+.68*s
 const verts=grid(65,i=>{const t=i/32-1;return new T.Vector2((pull?.69/sqrt(1+x/100)*(1-.6*phase(x,15,25)*exp(-22*t*t)):.66-.16*s)+.11*abs(t)**7,l*t)})
 let geo=new T.LatheGeometry(verts,48);transient.push(geo);place(geo,pull?silver:teal,0,0,0,1,1,1,'metal',PI/2)
 grips(l);for(let i of sides)if(abs(s)>.001)arrow([i*(s>0?l+.18:l+1.03),0,0],[i*(s>0?l+.92:l+.22),0,0],gold,.055)
 break}
 case 'crack':{
 let h=1.78+.56*b+.39*v;split(0,0,6.1-.37*b,h,1.89*u,silver,.51)
 for(const s of sides){for(let j=-2;j<3;j++)arrow([j*1.1,s*(h/2+.03),0],[j*1.1,s*(h/2+.4+.38*b),0],gold)
 orb(s*1.88*u,0,.27,.37*v,hot,'water')}
 break}
 case 'mould':case 'tank':case '311-2':{
 const casting=z==='311-2',f=casting?phase(u,0,.53):z==='tank'?v:u,w=z==='mould'?4.6:5.24,H=2.13*f,c=casting?mix(hot,silver,phase(u,.6,1)):hot
 box(0,-1.32,0,w+.74,.32,2.1,iron)
 for(let i of sides)box(i*(w/2+.16),-.1,0,.32,2.45,2.1,iron)
 box(0,0,-1,w,2.3,.14,iron);box(0,-1.15+H/2,0,w*(z==='mould'?u:1),H,1.86,c,'satin')
 if(z==='mould'){grid(5,i=>arrow([i-.5*4,-1.25,0],[i-2,-1.95,0],sky))}
 else{let a=-1.7;box(a,1.77,0,1.1,.43,1,iron);if(f<1)cyl(a,.2+H/2,0,casting?.145:.06+b*.14,2.7-H,hot,'glow')
 if(casting){let t=phase(u,.45,.75);cyl(1.43,1.43,0,.54,1.12,iron,'glass');cyl(1.43,.98+.49*t,0,.43,.98*t,mix(hot,silver,phase(u,.8,1)));orb(1.43,1.97,0,.35*phase(u,.73,1),black,'clay',.47)}}
 break}
 case 'wave':{
 const wavelength=max(.2,y*1.42)
 const pts=grid(132,i=>{let X=(i/131-.5)*6.6;return [X,.92*sin(tau*X/wavelength),0]})
 path(pts,.022,teal);grid(44,i=>orb(...pts[i*3],.075,gold));break}
 case 'wire':case 'probe':{
 const four=z==='probe'
 cyl(0,-.42,0,.49,6.28,copper,four?'metal':'glass',0,PI/2)
 if(four){for(const s of sides){for(let j=0;j<2;j++){let X=s*(j?1.07:2.55);path([[X,.04,0],[X,j?.91:1.65,0],[0,j?.91:1.65,0]],.058,j?teal:gold);orb(X,.04,0,.13,silver)}}
 cyl(0,.92,0,.54,.19,iron,'metal',PI/2);cyl(0,.92,.1,.44,.08,white,'clay',PI/2);let t=2.55-v*2.05;arrow([0,.8,.18],[.35*cos(t),.8+.35*sin(t),.18],red,.023);note('I⁺   ·   V⁺   ·   V⁻   ·   I⁻')}
 else{for(let i of sides)cyl(i*3.12,-.42,0,.54,.14,copper,'metal',0,PI/2);grid(36,i=>orb(-3+6*fract(i/36-v),-.4+.28*cos(i*4),.28*sin(i*4),.071,teal,'glow'));arrow([-2,.83,0],[-1.97+4.1*v,.83,0],gold,.053);note('I →    ·    e⁻ ←')}
 break}
 case '313-2':{
 box(0,0,-.2,6.6,2.92,.4,iron)
 grid(72,i=>{let j=i%12,h=floor(i/12),k=(j<4+4*u?0:j<8+2*u?1:2)+(h>2?3:0),t=[0,1.57,3,0,-1.9,2.35][k]*(1-phase(u,.42,1)),X=(j-5.5)*.525,Y=(h-2.5)*.46
 arrow([X-.19*cos(t),Y-.19*sin(t),.13],[X+.19*cos(t),Y+.19*sin(t),.13],abs(t)<.5?gold:teal,.033)})
 arrow([-3,1.86,0],[-2.9+6*u,1.86,0],sky);break}
 case 'film':case 'layers':{
 tile(0,-1.08,5.65,.42,2.6,silver)
 const h=2.15*v,n=z==='film'?1:max(1,Math.ceil(x/5))
 grid(n,i=>box(0,-.87+(i+.5)*h/n,0,5.63,h/n,2.6,i%2?sky:teal,'satin'))
 grid(13,i=>{let t=fract(i/13+u*4);orb((i-6)*.428,1.86-(2.7-h)*t,.42*sin(i),.055,gold)})
 break}
 case '315-1':case '315-2':case '327-3':{
 const dual=z==='315-2',plating=z==='315-1',X=dual?1.85:0,w=dual?3.28:6.5,l=X-w*.29,r=X+w*.29
 bath(X,w)
 const wire=[[l,-.34,.24],[l,1.58,.24],[r,1.58,.24],[r,-.32,.24]]
 path(wire,.055,copper)
 if(plating){box(0,1.55,.19,1.45,.48,.56,iron);for(let s of sides)orb(s*.43,1.55,.5,.11,s<0?red:teal)}
 box(l,.01,0,(dual?.72:1)*(1-.72*u),2,.43,silver)
 box(r,.01,0,dual?.7:1,2,.43,plating||dual?iron:copper)
 march(wire.map(([x,y,z])=>[x,y,z+.076]),10,u*2,.079,gold)
 if(plating){
 for(let s of sides)box(r+s*(.5+.075*u),-.26,0,.15*u,1.48,.46,sky)
 box(r,-.25,.23,1,1.5*u,.045,sky,'satin')
 grid(18,i=>{let f=fract(rand(i)+u*1.6);orb(lerp(l+.53,r-.59,f),-.19+.61*sin(i*3+.91*f),.27,.066,sky,'glow')})
 note('Zn (+)    ·    Zn²⁺ →    ·    Fe (−)')
 }else if(dual){
 bath(-1.85,w)
 box(-1.85,-.15,0,1,.06+1.73,.4,iron)
 frame(-1.85,-.15,0,1.04,1.8,.44,teal,.026+u*.037)
 for(let s of sides)box(-1.85+s*1.02,-.22,0,.19,1.25,.35,silver)
 path([[-2.87,.4,0],[-2.87,1.63,0],[-.83,1.63,0],[-.83,.4,0]],.038,gold)
 cyl(-1.85,1.35,0,.37,.4,iron,'metal',PI/2)
 line([-1.85,1.35,.21],[-1.93+u*.24,1.58,.21],.029,teal)
 line([-1.85,.71,0],[-1.85,1.18,0],.04,gold)
 note('Anodic · passive film　 /　 Cathodic · Zn → Fe|অ্যানোডিক · নিষ্ক্রিয় স্তর　 /　 ক্যাথোডিক · Zn → Fe')
 }else{drops(r-.61,-.92,13,1.65,white);drops(l+.58,-.77,10,1.1,teal);note('Fe → e⁻ → Cu　 ·　 H₂ ↑')}
 break}
 case 'pores':{
 const plate=shape('ceramic'+round(u*50),()=>{let s=new T.Shape();s.moveTo(-3,-1.5);s.lineTo(3,-1.5);s.lineTo(3,1.5);s.lineTo(-3,1.5);s.closePath()
 const R=.75*sqrt(round(u*50)/100/PI)
 if(R>0)grid(32,i=>{let hole=new T.Path();hole.absarc(-2.625+.75*(i%8),-1.125+.75*floor(i/8),R,0,tau,true);s.holes.push(hole)})
 return new T.ExtrudeGeometry(s,{depth:1,curveSegments:9,bevelEnabled:false}).translate(0,0,-.5)})
 place(plate,mix(cream,iron,b*.58),0,0,0,1,1,1.1,'clay');break}
 case '321-0':{
 for(let j=0;j<2;j++){let Y=j?-.83:.83,h=2.27+u*(j?.13:.59),gap=j?.075*phase(u,.64,1):.5*phase(u,.43,.96)
 for(let s of sides){box((h+gap)*s/2,Y,0,h-gap,.89,.88,sky,j?'glass':'satin');box(h*s,Y,0,.31,1.14,1.08,iron);arrow([(h+.16)*s,Y,0],[(h+.4+.63*u)*s,Y,0],gold)}
 if(j)grid(15,i=>line([-h,Y+(i%5-2)*.153,(floor(i/5)-1)*.245],[h,Y+(i%5-2)*.153,(floor(i/5)-1)*.245],.057,gold))
 }
 note('Matrix alone   /   Continuous fibres|শুধু ম্যাট্রিক্স   /   অবিচ্ছিন্ন ফাইবার');break}
 case '321-1':{
 const pt=(i,j)=>[(i-6)*.49+.43*sin(u*13+j*4)*(1-u),(j-2)*.73+.13*sin(i*1.5+j),.42*cos(i*.87+j)]
 grid(5,j=>{path(grid(13,i=>pt(i,j)),.055,silver);grid(13,i=>{let P=pt(i,j);orb(...P,.135,j%2?teal:sky);if(j&&i%4===j%4)line(P,pt(i,j-1),.081*cl(u*3-rand(i*j)*2),gold,'glow')})})
 break}
 case 'roll':{
 const H=p*.12,h=y*.12,r=1.09
 for(let s of sides){let Y=s*(r+h/2)
 cyl(0,Y,0,r,2.12,silver,'metal',PI/2);cyl(0,Y,1.22,.35,.46,iron,'metal',PI/2)
 ring(0,Y,1.075,.8,1,gold)
 grid(6,i=>{let a=i*PI/3+u*s*tau;orb(.58*cos(a),Y+.58*sin(a),1.085,.064,iron)})}
 const left=-sqrt(r*r-(r-(H-h)/2)**2)
 box((-3.35+left)/2,0,0,3.35+left,H,1.58,copper)
 box(1.67,0,0,3.36,h,1.58,copper)
 if(left<0){let geo=polygon('strip'+left,[ [left,H/2],[0,h/2],[0,-h/2],[left,-H/2]],0);transient.push(geo);geos.delete('strip'+left);place(geo,copper,0,0,0,1,1,1.58)}
 arrow([-3.24,1,0],[-1.59,1,0],gold);arrow([1.5,.97,0],[3.31,.97,0],teal);break}
 case '323-2':{
 box(0,0,-.34,6.75,3.42,.57,0x9b4754,'satin')
 grid(24,j=>{let X=(j%6-2.5)*1.08,Y=(floor(j/6)-1.5)*.81,F=cl(2*u-rand(j)),A=rand(j+12)*PI
 box(X,Y,-.04,1.06,.795,.11,mix(0xa0535b,iron,F),'clay')
 grid(8,i=>{let a=mode===0?A:mode===1?A+.28*sin(i):rand(i+j*9)*PI,h=(i-3.5)*.084
 let X1=X-h*sin(a),Y1=Y+h*cos(a)
 if(!mode)box(X1,Y1,.055,.56*F,.039,.07,i%2?silver:gold,'metal',a)
 else line([X1-.31*F*cos(a),Y1-.29*F*sin(a),.04],[X1+.31*F*cos(a),Y1+.29*F*sin(a),.091],mode===1?.044:.034,mode===1?teal:sky,'satin',cone)})})
 note('γ → '+['Pearlite|পার্লাইট','Bainite|বেইনাইট','Martensite|মার্টেনসাইট'][mode]);break}
 case '325-0':case '325-1':{
 const blast=z==='325-0'
 const outer=blast?[[1,-1.94],[1,-1.2],[1.42,-.51],[1.42,-.15],[.84,1.92],[.84,2.13]]:[[.52,-1.82],[1.24,-1.6],[1.45,-1.19],[1.45,.73],[.94,1.49],[.94,1.65]]
 let shell=shape(z,()=>new T.LatheGeometry([...outer,...outer.slice().reverse().map(([r,h])=>[r-.19,h]),outer[0]].map(t=>new T.Vector2(...t)),64,PI*.32,PI*1.36))
 place(shell,iron,0,0,0,1,1,1)
 const lip=shape(z+'lip',()=>new T.TorusGeometry(1,.044,12,64,PI*1.36).rotateZ(-PI*.18).rotateX(-PI/2))
 for(const [r,Y] of outer)place(lip,silver,0,Y,0,r,1,r)
 if(blast){
 for(let s of sides){
 path([[s*2,-.54,0],[s*2,-1.85,0],[s*1.43,-1.85,0]],.22,iron)
 cyl(2*s,-1.33,0,.26,.12,copper)
 for(let j=0;j<3;j++){let a=s*(1.13+.54*j)
 line([1.46*sin(a),-.32,1.46*cos(a)],[1.09*sin(a),1.11,1.09*cos(a)],.048,copper)}
 }
 }else for(let s of sides){cyl(s*1.62,0,0,.39,.66,silver,'metal',0,PI/2);box(s*1.91,-1,0,.34,2,.73,iron)}
 const h=blast?-.99:-.42
 cyl(0,h-.36,0,blast?.78:1.19,.73,hot,'glow');cyl(0,h+.082,0,blast?.81:1.2,.15,gold,'satin')
 if(blast){
 grid(110,i=>{let f=fract(u+rand(i+13)),a=i*2.4,r=(.46+.44*f)*sqrt(rand(i+22))
 orb(r*cos(a),1.9-2.66*f,r*sin(a),.124,[black,copper,cream][i%3],'clay')})
 for(let s of sides){line([2*s,-.52,0],[1.1*s,-.72,0],.19,silver);arrow([2.36*s,-.39,.2],[s*.64,-.82,.2],gold,.061)}
 for(let i of sides)arrow([i*.5,-.44,.91],[i*.39,1.84,.85],hot,.044)
 path([[.71,-1.49,0],[1.73,-1.72,0],[2.75,-1.79,0]],.102,hot,'glow')
 note('Ore · coke · flux ↓　 /　 Gas ↑　 /　 Slag · Fe|আকরিক · কোক · ফ্লাক্স ↓　 /　 গ্যাস ↑　 /　 স্ল্যাগ · Fe')
 }else{
 const tip=1.5-1.21*phase(u,0,.4)
 cyl(0,(tip+2.14)/2,0,.19,2.14-tip,silver);cyl(0,tip,0,.21,.11,copper)
 for(let s of sides){arrow([0,tip,0],[s*.39,h,.13],sky,.046);drops(s*.55,h,13,1.49,cream)}
 note('O₂ ↓   ·   CO ↑')}
 break}
 case 'loss':{
 box(0,-1.27+.255*y,0,5.6,.51*y,1.92,mix(silver,copper,u),'satin')
 frame(0,0,0,5.6,2.56,1.92,iron)
 grid(50,i=>orb((rand(i)-.5)*5.3,-1.27+.51*y,.8*sin(i*55),.125*sin(PI*u)*rand(i+44),copper,'clay'))
 break}
 case '327-1':{
 let R=.02+1.07*u,pt=[[-3.26,.68],[-R*.33,.68]]
 for(let i=0;i<=28;i++){let angle=2.04+(tau- .94)*i/28;pt.push([R*cos(angle),.68-R*1.08+R*sin(angle)])}
 pt.push([R*.33,.68],[3.26,.68],[3.26,-1.7],[-3.26,-1.7])
 const g=polygon('p',pt,0);geos.delete('p');transient.push(g);place(g,silver,0,0,0,1,1,1.45)
 for(let s of sides)box(s*(1.63+R*.18),.723,0,3.26-R*.36,.08,1.51,teal)
 fluid(0,.77,6.6,1.05)
 grid(24,i=>orb((rand(i+11)-.5)*R,.68-fract(i*.14+u*2)*1.78*R,.66,.058,hot,'glow'))
 note('Cl⁻ ↓   ·   H⁺');break}
 case '327-2':case '425-1':case '471-0':case '471-1':{
 const mag=z==='471-1',dye=z==='471-0',cold=z==='425-1',hyd=z==='327-2'
 const h=hyd?1.05+.45*u:1
 box(0,-.42,0,6.31,2*h,1.56,cold?mix(hot,copper,u):silver,'satin')
 let top=h-.42
 if(cold){box(0,top+.05,0,6.31,.1,1.56,mix(hot,sky,fade),'satin');grid(28,i=>orb(rand(i)*6-3,top+.17+fract(i*.16-u*4),0,.066,sky))}
 const reach=(hyd?.17+.88*phase(u,.52,.99):cold?phase(u,.36,1):.77)
 if(!reach)break;let pts=fracture(0,top,reach*1.83,.26,.808)
 path([[pts[0][0],top+.02,.8],[0,top+.02,0],[-.12,top+.02,-.8]],.045,black)
 if(hyd){grid(60,i=>{const j=rand(i+34),a=u**.7;orb((1-a)*(rand(i)-.5)*5.87+.26*sin(i),lerp(j*1.89-1.14,top-1.85*reach,a)+.18*sin(i*45),.865,.052,teal,'glow')})
 for(let s of sides)arrow([s*.59,top+.26,0],[s*2,top+.26,0],gold)}
 if(dye){let f=phase(u,0,.3),wipe=phase(u,.3,.64),show=phase(u,.62,.91)
 box(3*wipe,top+.038,0,6*(1-wipe)*f,.074,1.58,red)
 path(pts,.066*f,red);box(0,top+.061,0,6*show,.088,1.64,white,'clay')
 orb(0,top+.13,0,.27*show,red,'satin',.19,2.9)
 if(u>.3&&u<.64)box(-3+6*wipe,top+.23,0,.68,.39,2,cream,'clay')}
 if(mag){for(let s of sides)box(s*2.28,1.18,0,.67,1.18,.98,s<0?red:blue);box(0,1.86,0,5.21,.28,.85,iron)
 grid(5,j=>path(grid(22,i=>{const X=i*.18-1.89;return [X,.19-.165*j+(.75+.09*j)*exp(-X*X*4),.86]}),.017,gold))
 grid(68,i=>orb((rand(i)-.5)*(5.25-4.97*u),.68+.1*rand(i+7),.74*sin(i),.054,black,'clay'))}
 break}
 case '329-2':{
 box(-2.94,0,0,.5,3.17,1.62,hot,'glow')
 grid(48,i=>box(-2.65+i*.122,0,0,.125,.49,1.22,mix(blue,hot,cl(2*u-.9*i/48)*exp(-1.4*i/48)),'satin'))
 for(let s of sides)grid(3,j=>{let y=s*(.64+.45*j)
 arrow([-2.33,y,0],[3.25,y,0],sky,.027)
 grid(6,i=>orb(-2.27+5.31*fract(i/6+2*u),y,.06,.061,sky,'glow'))})
 break}
 case '411-2':{
 const f=1+4*u
 canvas.style.filter='grayscale(1) contrast(1.17) blur('+abs(.52-b/100)*8+'px)'
 grid(350,i=>{const X=(i%22-10.6+.32*sin(i*45))*.48*f,Y=(floor(i/22)-7.5+.34*cos(i*31))*.43*f
 if(abs(X)<5+f*.4&&abs(Y)<3+f*.4)orb(X,Y,f*.31*rand(i),(.16+.14*rand(i+5))*f,i%3?silver:iron,'satin')})
 note(f.toFixed(1)+'×　 ·　 SEM');break}
 case 'arc':case '413-2':{
 let X=-2.88+u*5.76,r=z==='arc'?.19+.44*v:.39
 for(let s of sides)box(0,-.84,s*.86,6.77,.63,1.68,iron)
 box(0,-.51,0,6.78,.03,.12,black)
 torch(X,-.16)
 for(let s of sides)box(-2.9+2.9*u,-.52,s*r,5.82*u,.054,r,mix(blue,copper,u),'satin')
 grid(50,i=>{if(i/50<=u)orb(-2.9+i*.116,-.47,0,.23,mix(silver,hot,cl(1-(u-i/50)*12)),'metal',.55,r/.28)})
 orb(X,-.435,0,r,hot,'glow',.43,.8)
 break}
 case 'weld':{
 let h=1.78*x/10,d=3*p/100
 box(0,-1.05,0,4.82,.41,d,silver);box(-1.93,.49,0,.42,2.67,d,silver)
 const g=polygon('triangle',[[0,0],[1,0],[0,1]],0)
 place(g,copper,-1.72,-.845,0,h,h,d,'satin')
 line([-1.72,-.845,d/2+.05],[-1.72+h/2,-.845+h/2,d/2+.05],.033,teal,'glow')
 note('z / √2 = '+(x/sqrt(2)).toFixed(2)+' mm');break}
 case '421-0':{
 grid(3,i=>{const X=(i-1)*2.38;tile(X,-1.34,1.99,.24,1.98,iron);frame(X,.07,0,1.57,2.61,1.54,silver,.018);box(X,-1.22+1.3*u,0,1.53,2.6*u,1.51,[silver,0xb4948c,iron][i])})
 note('Al '+round(270*u)+' g　 ·　 Ti '+round(450*u)+' g　 ·　 Steel '+round(785*u)+' g');break}
 case '421-1':{
 for(let j=0;j<2;j++){let X=j?1.98:-1.98,t=j?.39:.079,d=(j?.16:.92)*u
 for(let s of sides)cyl(X+s*1.46,-.58,0,.168,1.36,iron,'metal',PI/2)
 const Y=a=>-.41+t-d*(1-a*a)
 grid(28,i=>{let a=(i-13.5)/14,x=X+1.54*a,r=Math.atan(2*d*a/1.54)
 for(let s of sides)box(x,Y(a)+s*t,0,.12/cos(r),.095,1.13,silver,'metal',r)
 if(j)box(x,Y(a),0,.104,.72,1.06,gold,'satin',i%2?.095:-.095)})
 arrow([X,1.59,0],[X,Y(0)+t+.11,0],hot,.061)}
 break}
 case '423-0':{
 cyl(0,0,0,1.81,1.67,silver,'glass',PI/2);ring(0,0,.86,1.83,1,silver)
 grid(12,i=>{let a=tau*(i/12+u);box(1.67*cos(a),1.67*sin(a),0,.27,.11,1.71,iron,'metal',a)})
 grid(14,i=>{let t=fract(u*2+i/14),s=phase(t,0,.64),a=-PI/2+s*2.38,k=phase(t,.64,1)
 orb(1.33*cos(a)-1.37*k,1.33*sin(a)-2.21*k*k,(i%3-1)*.48,.244,silver)})
 grid(135,i=>{let X=2.5*(rand(i)-.5);orb(X,-1.48+X*X*.44+rand(i*7)*.67+.08*sin(i+u*54),.6*sin(i),.13-.082*u,gold,'clay')})
 for(let s of sides)cyl(s*1.15,-1.67,0,.29,1.62,iron,'metal',PI/2);break}
 case 'press':{
 let ht=x*.57
 for(let s of sides)box(1.48*s,0,0,.53,3.66,1.64,iron)
 box(0,-1.63,0,2.48,.35,1.61,silver)
 box(0,-1.31+ht,0,2.37,.29,1.6,silver);cyl(0,ht/2+.48,0,.56,3.24-ht,silver)
 grid(300,i=>{let k=i%10,j=floor(i/10)%10,l=floor(i/100)
 orb((k-4.5)*.227,-1.44+ht*(j+.5)/10,(l-1)*.48,.069+.052*b,copper,'satin',min(1.01,ht/2))})
 break}
 case '423-2':{
 for(let s of sides){
 for(let j=0;j<9;j++){
 let X=s*1.89+(j%3-1)*(.99-.11*u),Y=(floor(j/3)-1)*(.99-.11*u)
 orb(X,Y,0,.475,s<0?silver:cream,s<0?'metal':'clay')
 if(j%3<2)line([X,Y,0],[X+.94,Y,0],.334*u,s<0?silver:teal)
 if(j<6)line([X,Y,0],[X,Y+.94,0],.334*u,s<0?silver:teal)}
 if(s>0)box(1.89,0,0,2.73,2.75,.94,teal,'glass',0,0,0)
 }
 grid(4,i=>orb(1.89+(i%2-.5)*.95,(floor(i/2)-.5)*.95,0,.415*u,mix(hot,teal,fade),'water'));break}
 case '425-0':{
 for(let s of sides){const f=.235-.147*u
 place(shape('anvil'+s,()=>new T.CylinderGeometry(s===1?1.46:.44,s===1?.44:1.46,1,12)),sky,0,(f+.63)*s,0,1,1.26,1,'water')
 cyl(0,(f+1.51)*s,0,1.47,.48,iron)
 grid(12,i=>{let A=tau*i/12;line([.44*sin(A),f*s,.44*cos(A)],[1.46*sin(A),(f+1.26)*s,1.46*cos(A)],.013,white)})
 arrow([s*2.15,s*1.56,0],[s*2.15,s*(.55-.38*u),0],gold,.055)}
 cyl(0,0,0,1.5,.44-.31*u,iron,'glass');cyl(0,0,0,.39,.47-.294*u,red,'glow');break}
 case '425-2':{
 const outline=[[-1.14,-1.65],[-1.3,-.29],[-1.06,1.83],[1.29,1.83],[.98,.19],[1.16,-1.65]]
 place(polygon('blade',outline,.04),silver,0,0,-.26,1,1,.56)
 place(polygon('blade',outline),silver,0,0,.28,1,1,.45,'glass')
 box(0,-1.73,0,3.03,.27,1.26,iron)
 box(0,-2.01,0,1.71,.38,.94,silver)
 const route=[[-.78,-2.1,.13],[-.78,1.34,.13],[-.64,1.55,.13],[-.13,1.55,.13],[0,1.34,.13],[0,-1.18,.13],[.16,-1.35,.13],[.56,-1.35,.13],[.71,-1.18,.13],[.71,1.55,.13]]
 path(route,.143,blue,'water');march(route,22,u,.092,sky)
 grid(13,i=>{let Y=-1.27+i*.211;for(let X of [-.39,.36])box(X,Y,.126,.34,.047,.21,iron,'metal',i%2?.22:-.22)})
 for(let j=0;j<3;j++)box(0,-1.83-.14*j,0,2.19-j*.22,.068,1.16,iron)
 
 grid(7,i=>{let h=-1.17+i*.416;let p=[[.71,h,.13],[1.24,h+.09,.14],[1.45,h+.65,.17]]
 path(p.slice(0,2),.058,teal,'water');march(p,3,u*4,.056,sky)})
 grid(9,i=>{let Y=1.94-fract(i/9+u*2)*3.31;arrow([-1.62,Y,0],[-1.65,Y-.31,0],hot,.035)})
 break}
 case 'solar':case '461-2':{
 if(z==='solar'){
 tile(0,-.81,5.7,.22,2.86,silver)
 grid(24,i=>{let X=(i%8-3.5)*.692,Z=(floor(i/8)-1)*.89
 box(X,-.64,Z,.65,.085,.841,mix(0x0d2147,blue,u))
 grid(4,j=>box(X+(j-1.5)*.13,-.586,Z,.012,.021,.817,silver))})
 grid(9,i=>{let X=i*.58-2.36;arrow([X-.64,1.48,0],[X,-.45,0],gold,.042*u)})
 line([-2.5,-1.39,0],[-2.5+5*v,-1.39,0],.067,teal,'glow')
 }else{
 box(0,-.03,0,5.7,.66,1.52,blue);box(0,-.71,0,5.7,.67,1.52,copper)
 for(let s of sides)box(0,-.37+.75*s,0,5.73,.106,1.56,silver)
 let t=phase(u,0,.56),q=phase(u,.56,1)
 if(mode||u<=.56){const top=1.94-(mode?3.96*u:2.27*t);path(grid(30,i=>[.118*sin(i*(mode?.5:1.24)),top+.5*i/29,.91]),.03,gold)}
 else for(let s of sides)orb(s*q*1.81,-.36+s*q*.72,.9,.16,s>0?teal:gold,'glow')
 note(mode?'hν < Eg':'hν ≥ Eg　 ·　 e⁻ + h⁺')}
 break}
 case 'battery':{
 cyl(0,0,0,1.13,5.27,silver,'glass',0,PI/2)
 for(let s of sides)cyl(2.61*s,0,0,1.14,.21,iron,'metal',0,PI/2)
 cyl(2.83,0,0,.55,.28,gold,'metal',0,PI/2)
 cyl(-2.5+v*2.5,0,0,.95,5*v,v>.25?teal:red,'satin',0,PI/2)
 arrow([-2.5,1.58,0],[-1.72+4*b,1.58,0],gold)
 note(round(100*v)+'%');break}
 case 'nano':{
 const n=max(1,round(100/x)),r=1.1/n
 grid(n**3,i=>{orb(-1.87+((i%n)+.5-n/2)*2.1*r,(floor(i/n)%n+.5-n/2)*2.1*r,(floor(i/n/n)+.5-n/2)*2.1*r,.99*r,teal)})
 orb(1.91,0,0,1.089,gold)
 note(n**3+' × '+x.toFixed(0)+' nm   /   1 × '+(n*x).toFixed(0)+' nm   ·   ρ = '+p.toFixed(1)+' g/cm³');break}
 case 'shell':{
 let r=p*.025,R=y*.025;orb(0,0,0,r,gold);orb(0,0,0,R,sky,'glass')
 ring(0,0,0,R,.8,teal);if(x>.1)arrow([r,0,R],[R,0,R],cream,.028)
 break}
 case '463-2':{
 const f=phase(u,0,.54),X=-1.35+1.35*f,Y=1.35-1.04*f
 grid(24,i=>{let x=i*.28-3.26;for(let j of sides){orb(x,-1.14+.25*j,0,.128,teal);line([x,-1.14+.25*j,0],[x,-1.14,0],.039,silver)}})
 for(let s of sides){path([[s*.68,-1,0],[s*.68,-.52,0],[s*.52,-.42,0]],.091,copper)
 line([X+s*.33,Y-.48,0],[X+s*.53,Y-.72,0],.054,gold)}
 orb(X,Y,0,.68,sky,'glass')
 grid(24,i=>{let q=phase(u,.54+rand(i)*.18,.96);orb(X+.47*sin(4*i)*rand(i+32)*(1+q),Y+.35*cos(3*i)-1.98*q,.15*sin(i),.073,gold,'glow')})
 break}
 case '465-0':{
 frame(0,0,0,6.42,3.27,1.6,iron)
 grid(179,i=>{let c=i%3,j=floor(i/3),a=i*2.4,s=c===0?fade:sin(u*PI),R=c===0?.185*sqrt(j):.102*sqrt(j)
 const X=lerp(6*(rand(i)-.5),[0,-2.16,2.16][c]+.72*R*cos(a),s),Y=lerp(2.93*(rand(i+45)-.5),R*sin(a),s)
 orb(X,Y,.52*cos(i*7),.098,c===0&&u>.46?gold:teal)})
 ring(0,0,0,.83,1,white);break}
 case '471-2':{
 let X=6.2*(u-.5),F=6.2*(target-.5)
 box(0,-.72,0,7.2,1.73,1.97,silver,mode?'glass':'satin')
 box(0,.18,0,7.22,.08,2,teal,'glass')
 cyl(X,.56,0,.37,.73,iron);cyl(X,.29,0,.384,.14,teal);cyl(X,1.02,0,.23,.22,silver)
 path(grid(26,i=>[X+(4-X)*i/25,1.13+.59*sin(min(1,i/9)*PI/2),0]),.068,black)
 if(mode){path([[F-.32,-.72,0],[F,-.62,0],[F+.12,-.67,0],[F+.3,-.54,0]],.051,red);place(cone,sky,X,-.66,0,.37,1.73,.37,'glass')}
 break}
 case '473-0':{
 box(-.4,1.53,0,2.22,.61,1.18,red)
 box(-1.85,.25,0,3.75,.22,1.32,iron)
 for(let i of sides){box(i*1.71,-1.49,0,2.61,.16,1.6,silver);for(let j of sides)box(i*1.71+j*1.25,-1.1,0,.14,.89,1.54,iron)}
 grid(27,i=>{let s=fract(u+i/27),Fe=i%2===0,drop=phase(s,.53,1),X=lerp(-3.49,-.4,phase(s,0,.53)),Y=.51
 if(Fe){Y+=.52*phase(s,.3,.52);X-=drop*1.5}else X+=drop*2.19
 Y-=(Fe?2.29:1.72)*drop**2
 box(X,Y,.47*sin(i*2),.25,.17,.25,Fe?silver:copper,'metal',s*9)})
 note('Fe　 /　 Nonmagnetic|Fe　 /　 অচৌম্বক');break}
 case '473-1':{
 const f=phase(u,.39,.82),cold=phase(u,.82,1)
 cyl(-1.88,-.1,0,1.07,2.47,iron,'glass')
 grid(24,i=>box(-1.88+.69*cos(i*3.3),-.8+rand(i)*1.4,.62*sin(i),.48*(1-fade),.29*(1-fade),.43*(1-fade),silver,'metal',i))
 cyl(-1.88,-1.31+.99*(1-f),0,.96,1.96*(1-f),mix(silver,hot,phase(u,0,.33)),'satin')
 if(f<1)cyl(-1.88,-1.27+1.98*(1-f),0,.94,.091,black)
 if(f>0&&f<1)path([[-1.74,.48,0],[-1.65,1.46,0],[1.46,1.46,0],[1.46,-1.32+1.69*f,0]],.103,hot,'glow')
 tile(1.61,-1.5,2.49,.22,1.73,iron);box(1.61,-1.35+.82*f,0,2.12,1.64*f,1.44,mix(hot,silver,cold))
 break}
 case '475-0':case '475-1':{
 bath(0,5.58)
 const foam=z==='475-0'
 if(foam){grid(45,i=>{let f=fract(u*1.4+rand(i)),X=(rand(i+85)-.5)*4.71,Y=-1.28+2.33*f
 orb(X,Y,.44*cos(i),.15,sky,'glass');orb(X+.11,Y+.1,.46*cos(i),.074,gold)
 orb((rand(i)-.5)*5,-1.29+.44*rand(i*5),.61*sin(i),.093,iron,'clay')
 orb(2.46*sin(i*6.1),.8+.22*rand(i),.5*cos(i),.23,white,'glass')})}
 else{let f=phase(u,.46,.94),q=phase(u,.07,.48)
 fluid(0,.43,5.36,.53,gold)
 grid(105,i=>{let org=i%4!==0,y=lerp(-1.21+1.48*rand(i),-.09+sin(u*17+i),q)
 orb(2.42*sin(i*7+q*(1-f)*u*15),lerp(y,org?.56+.26*rand(i):-.47+.58*sin(i),f),.56*cos(i),.052,gold,'glow')})
 cyl(0,.66+.93*f,0,.064,2.47,silver);box(0,-.5+.93*f,0,2.29,.21,.21,iron,'metal',0,0,u*28)}
 break}
 default:throw Error('Unhandled Visual Lab '+key+' '+z)
 }
 if(caption.textContent!==label)caption.textContent=label
 for(let layer of pool.values()){layer.visible=!!layer.count;if(layer.visible){layer.instanceMatrix.needsUpdate=true;layer.instanceColor.needsUpdate=true}}
 renderer.render(scene,cam)
 if(u!==tu||b!==tb||hover!==aim)wake()
 }
 return {attach,change,detach}
}
})()
