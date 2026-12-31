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
 if(a>.002){hole.moveTo(w/2-a,h/2);for(let k=1;k<96;k++){const j=k>48?96-k:k,t=j/48;hole.lineTo(w/2+a*(2*t-1),h/2+Math.sin(PI*t)*(.075*(rand(j+94)-.5)+(k>48?-1:1)*(.012+.043*rand(j+2))))}hole.closePath();s.holes.push(hole)}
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
 let alloy127
 function cast127(v){
  const w=241,h=131
  if(!alloy127){
   const geo=new T.PlaneGeometry(6.75,3.56,w-1,h-1)
   geo.setAttribute('color',new T.BufferAttribute(new Float32Array(w*h*3),3))
   const material=new T.MeshStandardMaterial({vertexColors:true,roughness:.32,metalness:.64,side:T.DoubleSide})
   const mesh=new T.Mesh(geo,material)
   mesh.receiveShadow=true;root.add(mesh)
   alloy127={mesh,...grains127(w,h,14)}
  }
  const {mesh,rank,grain,noise,boundary}=alloy127
  const {position:P,color:C}=mesh.geometry.attributes
  const cool=cl((v-.6)*2.5)
  for(let i=0;i<w*h;i++){
   const x=i%w,y=floor(i/w),a=rank[i],f=cl((v-a)*120+.5),edge=1-cl(abs(v-a)*48)
   const ripple=sin(x*.18+sin(y*.22)+u*14)+.55*cos(y*.36+u*20+x*.11)
   const shade=(.38+.17*sin(9*grain[i])+.16*noise[i]+.19*cos(x*.15+y*.06))*(.42+.58*boundary[i])
   const liquid=1+.07*ripple+.07*noise[i]+.4*edge
   P.setZ(i,.35+(1-f)*.009*ripple+f*(.052+.045*(1-a)+.009*noise[i]-.047*(1-boundary[i])+.024*edge))
   C.setXYZ(i,lerp(1.32*liquid,shade+.15*(1-cool),f),lerp(.19*liquid*liquid,shade*.95,f),lerp(.012*liquid,shade*(.81+.34*cool),f))
  }
  P.needsUpdate=C.needsUpdate=true;mesh.geometry.computeVertexNormals()
  box(0,0,-.06,6.85,3.68,.74,mix(0xc75415,iron,v),'satin')
  for(let i of [-1,1]){
   box(0,i*1.88,0,7.15,.2,1,iron)
   box(i*3.47,0,0,.2,3.6,1,iron)
   box(0,i*1.89,.51,7.1,.035,.02,silver)
   box(i*3.46,0,.51,.035,3.62,.02,silver)
  }
 }
 let rollGeo,labels=[],clock=0,lastTime=0;function detach(){if(alloy127){const {mesh}=alloy127;root.remove(mesh);mesh.geometry.dispose();mesh.material.dispose();alloy127=null}rollGeo=null;labels=[];active=false;observer?.disconnect();resize?.disconnect();cancelAnimationFrame(raf);raf=0;drag=null;stage=null;clear()
 for(let [k,o] of pool){root.remove(o);o.dispose()}pool.clear()
 for(let [k,g] of geos)if(k!=='base'){g.dispose();geos.delete(k)}
 cellCache.clear()}
 function reset(){pitch=home[0];yaw=home[1];zoom=1;wake()}
 function attach(model,k,node,range,locale){
 canvas.style.filter='';m=model;key=k;slider=range;L=locale;original=node;first=true;diag=false;aim=hover=0
 renderer.shadowMap.enabled=!['471-2','323-2','415-1'].includes(key)
 home=m.art==='front'?[.39,-.18]:key==='413-2'?[.79,-.4]:key==='323-2'||key==='421-0'||key==='421-2'||key==='411-0'?[.09,0]:key==='323-1'?[.15,-.21]:['471-0','471-1'].includes(key)?[.51,-.17]:key==='471-2'?[.08,0]:key==='121-2'?[.36,.53]:m.art==='cell'?[.45,-.55]:[.24,-.31];reset()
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
 let show=m.art!=='front'&&chartKeys.includes(m.art)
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
 function change(x,y,d){tu=x;tb=y;mode=round(y);target=d;if(key==='471-2')u=tu;if(first||reduce.matches){u=x;b=y;first=false}wake()}
 canvas.onpointerenter=()=>{aim=1;wake()};canvas.onpointerleave=()=>{aim=0;wake()}
 canvas.onpointerdown=e=>{drag=[e.clientX,e.clientY,yaw,pitch];canvas.setPointerCapture(e.pointerId);canvas.onpointermove(e)}
 canvas.onpointermove=e=>{if(!drag)return
 if(key==='471-2'){let r=canvas.getBoundingClientRect();slider.value=1000*cl(.5+(e.clientX-r.left-r.width*.5)*span/(6.2*zoom*r.width));slider.oninput();return}
 yaw=drag[2]+(e.clientX-drag[0])*.012;pitch=drag[3]+(e.clientY-drag[1])*.012;wake()}
 canvas.onlostpointercapture=()=>drag=null
 canvas.onkeydown=e=>{if(key==='471-2'&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();slider.value=+slider.value+(e.key==='ArrowLeft'?-10:10);slider.oninput();return}if(e.key.startsWith('Arrow')){e.preventDefault();if(e.key==='ArrowLeft'||e.key==='ArrowRight')yaw+=e.key==='ArrowLeft'?-.15:.15;else pitch+=e.key==='ArrowUp'?-.15:.15;wake()}}
 document.addEventListener('visibilitychange',wake)
 let span=9
 function draw(){
 raf=0;if(!active||!stage||diag||document.hidden)return
 let w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return
 const now=performance.now(),anim=!reduce.matches&&['323-1','471-2','461-0'].includes(key)
 if(anim)clock+=min(.16,(now-lastTime)/1000);lastTime=now
 const damp=(x,y)=>reduce.matches||abs(x-y)<.001?y:lerp(x,y,.34)
 u=damp(u,tu);b=damp(b,tb);hover=damp(hover,aim)
 const fit=key==='121-2'||m.art==='cell'||m.art==='roll' ? .89 : 1
 const f=(key==='471-2'?1:1+.035*hover)*fit
 span=max(8.9,5.1*w/h)/f
 Object.assign(cam,{left:-span/2,right:span/2,top:span*h/w/2,bottom:-span*h/w/2,zoom});cam.updateProjectionMatrix()
 if(canvas.width!==floor(w*renderer.getPixelRatio())||canvas.height!==floor(h*renderer.getPixelRatio()))renderer.setSize(w,h,false)
 root.rotation.set(pitch+(key.startsWith('411-')?.035*hover:0),yaw+(key.startsWith('411-')?.095*hover:0)+(key==='121-2'?tau*u:0),0,'YXZ')
 clear();for(const o of pool.values())o.count=0
 let label=''
 const note=s=>label=L(s)
 const p=m.paint?0:lerp(m.param[2],m.param[3],b),x=m.paint?0:lerp(m.xaxis[2],m.xaxis[3],u),y=m.paint?0:m.fn(x,p),v=m.paint?u:cl((y-m.yaxis[2])/(m.yaxis[3]-m.yaxis[2]))
 const z=m.paint?key:m.art
 const sides=[-1,1],d2=(a,b)=>[a,b,0]
 // A repeatable, tapered crack with oblique secondary fissures and light-catching lips.
 function fissure(x,y,endX,endY,z,seed,w=.047,tint=0x180f14,branches=true){
  const dx=endX-x,dy=endY-y,d=Math.hypot(dx,dy)
  if(d<.008)return []
  const count=branches?27:10, nx=-dy/d,ny=dx/d
  const pts=grid(count+1,i=>{
   const a=i/count,j=(rand(seed+i)-.5)*min(.113,d*.13)*sin(PI*a)+sin(a*12+seed)*.045*min(1,d)*sin(PI*a)
   return [x+dx*a+nx*j,y+dy*a+ny*j,z]
  })
  for(let i=0;i<count;i++){
   let r=w*(1-i/count)**.66*(.68+.54*rand(seed+41+i)),A=pts[i],B=pts[i+1]
   line(A,B,r,tint,'clay');orb(...A,r,tint,'clay')
   if(branches&&i%4!==0)line([A[0]+nx*r,A[1]+ny*r,z+.003],[B[0]+nx*r,B[1]+ny*r,z+.003],r*.21,0xe8dac5,'satin')
   if(branches&&[5,12,17].includes(i)){
    const q=(i===12?-1:1)*.13
    fissure(A[0],A[1],A[0]+dx*.16-dy*q,A[1]+dy*.16+dx*q,z,seed+30+i,r*.48,tint,false)
   }
  }
  return pts
 }
 function slab(c=silver){box(0,-.6,0,6.6,1.35,1.8,c,'satin')}
 function grips(l){for(let s of sides){box(l*s,0,0,.46,1.42,1.22,iron);for(let i of sides)cyl(l*s,i*.44,.64,.11,.06,silver,'metal',PI/2)}}
 function torch(X,Y){cyl(X,Y+.98,0,.27,1.15,iron);cyl(X,Y+.47,0,.21,.49,copper);cyl(X,Y+.1,0,.07,.46,silver);orb(X,Y-.21,0,.21,white,'glow');orb(X,Y-.2,0,.62,sky,'fog');grid(14,i=>{let t=fract(u*6+rand(i)),dx=t*1.2*sin(4*i);orb(X+dx,Y-.18+t*(1.9-t)*rand(i+2),.27*sin(i),.025,hot,'glow')})}
 function fluid(x,y,w,h,c=sky,d=1.35){box(x,y+h/2,0,w,h,d,c,'water')}
 function tile(x,y,w,h,d,c){box(x,y,0,w,h,d,c,'satin');box(x,y-h/2-.07,0,w+.16,.12,d+.14,iron)}
 function drops(x,y,n,s,c){grid(n,i=>{let t=fract(i/n+u*2);orb(x+.14*sin(i*5+t*7),y+t*s,.13*cos(i),.05+.04*rand(i),c,'glow')})}
 const fade=phase(u,.12,.81)
 switch(z){
 case '411-0':{
 const angle=8+30*u,a=angle*PI/180,peak=exp(-((angle-22.644)**2)/1.4)
 cyl(0,-1.26,0,1.94,.27,iron);cyl(0,-1.07,0,1.69,.14,silver)
 grid(3,j=>grid(12,i=>grid(4,k=>orb((i-5.5)*.28,-.43-j*.23,(k-1.5)*.29,.109,j===0?copper:silver))))
 for(let s of sides){
 let pos=r=>[s*r*cos(a),-.31+r*sin(a),0]
 line(pos(2.61),pos(3.66),.36,iron)
 grid(6,i=>line(pos(2.67+i*.15),pos(2.72+i*.15),.38,i===1?copper:silver))
 line(pos(2.43),pos(2.64),.17,gold)
 line(pos(2.39),pos(2.43),.16,s<0?sky:mix(black,teal,peak),'glow')
 line(pos(0),pos(2.39),s<0?.029:.009+.05*peak,s<0?gold:mix(iron,teal,peak),'glow')
 if(s<0||peak>.04)march([pos(s<0?2.4:0),pos(s<0?0:2.4)],5,4*u,.054,s<0?cream:sky)
 }
 note('θ = '+angle.toFixed(2)+'°    ·    2θ = '+(angle*2).toFixed(2)+'°    ·    '+L('Relative signal (illustrative)|আপেক্ষিক সংকেত (উদাহরণ)')+' '+round(peak*100)+'%')
 break}
 case '411-1':{
 let H=(x,z)=>-.55+.34*sin(2*x)*cos(z*2)+.14*cos(4.5*x+z)+.18*sin(z*4-x)
 tile(0,-1.41,6.65,.21,2.9,iron)
 const geo=shape('relief',()=>{let g=new T.PlaneGeometry(6.45,2.7,144,68).rotateX(-PI/2),p=g.attributes.position;for(let i=0;i<p.count;i++)p.setY(i,H(p.getX(i),p.getZ(i)));g.computeVertexNormals();return g})
 place(geo,copper,0,0,0,1,1,1,'satin')
 let X=5.6*u-2.8,Y=H(X,0)
 path(grid(60,i=>{let x=-2.8+5.6*u*i/59;return [x,H(x,0)+.038,0]}),.027,gold,'glow')
 line([X,Y+.82,0],[X,Y+.025,0],.24,silver,'metal',cone)
 box(X+.36,Y+.85,0,1.36,.092,.54,gold)
 box(X+.93,Y+1.16,0,.44,.58,.7,iron)
 path([[X-.76,Y+2.31,0],[X,Y+.92,0],[X+.76,Y+2.31,0]],.021,red,'glow')
 note('Red · reflected laser    /    Gold · scan line|লাল · প্রতিফলিত লেজার    /    সোনালি · স্ক্যানের পথ');break}
 case '411-2':{
 let X=5.4*u-2.7,cu=abs(X)<.65
 tile(0,-1.24,6.53,.25,2.9,iron)
 box(0,-.78,0,6.27,.65,2.65,silver)
 cyl(0,-.74,0,.65,.61,copper)
 cyl(X,1.91,0,.53,.65,iron)
 grid(4,i=>cyl(X,1.56+i*.1,0,.55,.035,silver))
 cyl(X,1.42,0,.29,.26,silver)
 line([X,1.3,0],[X,-.43,0],.024,sky,'glow')
 orb(X,-.42,0,.085,white,'glow')
 let det=[X+1.12,.77,0]
 line(det,[X+1.7,1.38,0],.28,iron);line(det,[X+1.18,.83,0],.30,gold)
 march([[X,-.42,0],det],6,u*15,.049,cu?hot:teal)
 note(cu?'Cu Kα   ·   8.05 keV':'Fe Kα   ·   6.40 keV');break}
 case '413-2':{
 let X=-2.76+5.52*u
 for(let s of sides)box(0,-.67,s*.842,6.96,.72,1.66,s<0?0x89949f:silver)
 box(0,-1.16,0,7.06,.23,3.53,iron)
 grid(floor(60*u),i=>{let x=-2.76+.092*i;path(grid(9,j=>[x+.095*cos((j-4)*.34),-.296,.41*sin((j-4)*.34)]),.021,0xc7c2b6)})
 cyl(X,.99,0,.35,1.89,iron);cyl(X,1.52,0,.58,.68,silver)
 cyl(X,-.13,0,.52,.35,0x82766b)
 grid(8,i=>{let a=i*PI/4+u*42;line([X+.35*cos(a),.12,.35*sin(a)],[X+.35*cos(a),1.19,.35*sin(a)],.024,silver)})
 cyl(X,-.57,0,.146,.55,copper)
 grid(26,i=>{let a=i*2.4+u*42;orb(X+.51*cos(a),-.289,.51*sin(a),.032,copper)})
 note('Rotating shoulder · solid-state seam|ঘূর্ণায়মান টুলের নিচে কঠিন অবস্থাতেই জোড় তৈরি হয়');break}
 case '421-2':{
 let f=u*1.1
 for(let i=0;i<3;i++){
 let Y=1.55-i*1.37,k=[70,110,200][i],d=f*70/k
 box(-3.02,Y,0,.51,1.01,1.11,iron)
 for(let s of sides)cyl(-3.02,Y+s*.31,.59,.085,.11,silver,'metal',PI/2)
 const pos=t=>[-2.83+t*5.23,Y-d*t*t*(3-t)/2,0]
 grid(36,j=>{let a=pos(j/36),b=pos((j+1)/36);box((a[0]+b[0])/2,(a[1]+b[1])/2,0,.16,.175,.81,[silver,copper,iron][i],'satin',Math.atan2(b[1]-a[1],b[0]-a[0]))})
 arrow([2.35,Y+.59-d,0],[2.35,Y+.1-d,0],gold,.046)
 }
 note('Al 70 GPa    /    Ti 110 GPa    /    Steel 200 GPa');break}
 case '461-1':{
 for(let s of sides){
 box(s*1.49,-.31,0,.34,2.29,1.55,iron)
 grid(11,i=>box(s*1.71,.69-i*.2,0,.135,.09,1.58,silver))
 box(s*.72,-.31,0,.22,2.14,1.48,black)
 grid(60,i=>orb(s*.606,-1.27+i%12*.17,(floor(i/12)-2)*.31,.076,gold))
 }
 box(0,-.32,0,.88,2.3,1.49,sky,'glass')
 let wire=[[-1.5,.84,0],[-1.5,1.6,0],[1.5,1.6,0],[1.5,.84,0]]
 path(wire,.061,copper);march(wire,12,2*u,.085,teal)
 grid(12,i=>{let a=i/12*tau;line([-.59+.098*i,1.61+.14*sin(2*a),.14*cos(2*a)],[-.49+.098*i,1.61+.14*sin(2*a+1),.14*cos(2*a+1)],.038,gold)})
 grid(5,i=>{
 let y=.4-i*.37,f=fract(2*u+i*.37),x=-3.5+1.61*f
 orb(x,y,0,.094,white);orb(x+.16,y,0,.094,white)
 orb(-.59+1.18*f,y,.83,.087,gold,'glow')
 if(i<2){orb(-x,y,0,.139,red);orb(-x+.226,y,0,.139,red)}
 else{let a=1.99+1.51*f;orb(a,y,0,.13,red);for(let s of sides)orb(a+s*.123,y-.107,0,.084,white)}
 })
 note('H₂ → 2H⁺ + 2e⁻     /     ½O₂ + 2H⁺ + 2e⁻ → H₂O');break}
 case '461-2':{
 for(let s of sides){
 box(s*2.36,0,0,.17,3.18,1.49,copper)
 grid(8,i=>box(s*2.35,1.32-i*.375,.77,.19,.037,.04,cream))
 grid(200,i=>{let j=i%10;orb(s*(2.16-.145*(j%5)+.057*sin(i*27)),(floor(i/10)-9.5)*.146,.35*sin(i*51),.115,[0x333943,0x47505f,0x232734][i%3],'clay')})
 grid(56,i=>{let q=phase(u,rand(i)*.38,.66+rand(i)*.34)
 let x=lerp(s*1.33*rand(i+24),s*(1.27+.07*cos(i)),q)
 orb(x,1.37*sin(i*5+s*.69),.65*cos(i*31)+.12*sin(u*5+i),.09,s>0?teal:gold,'satin')})
 }
 grid(28,i=>box(0,-1.46+i*.11,0,.107,.053,1.52,silver))
 note('Positive carbon · Anions (gold)   /   Cations (teal) · Negative carbon|বামে ধনাত্মক কার্বন ও ঋণায়ন (সোনালি), ডানে ঋণাত্মক কার্বন ও ধনায়ন (সবুজ)');break}
 case '465-2':{
 tile(0,-1.68,6.15,.24,2.83,iron)
 grid(18,i=>{
 let X=(i%6-2.5)*.96,Z=(floor(i/6)-1)*.83,h=.23+2.88*u*(.57+.43*rand(i))
 cyl(X,-1.55+h/2,Z,.137,h,sky)
 orb(X,h-1.46,Z,.214,gold)
 grid(4,j=>{let t=fract(u*4+j/4+rand(i));orb(X+.31*(1-t)*sin(i+j),lerp(2.31,h-1.3,t),Z,.04,teal)})
 })
 note('Vapour → droplet → solid wire|বাষ্প → তরল বিন্দু → কঠিন ন্যানোতার');break}
 case '465-3':{
 grid(6,k=>grid(37,i=>{let t=i*2.39996,r=.34*sqrt(i);orb(r*cos(t),-1.42+k*.29,r*sin(t),.207,i%4?silver:iron)}))
 for(let j=0;j<5;j++){
 let a=j*tau/5,X=1.26*cos(a),Z=1.26*sin(a)
 orb(X,.158,Z,.23,gold)
 for(let s of sides){let y=.523+1.51*(1-phase(u,.02,.33)+phase(u,.72,1)),d=.56-.394*phase(u,.14,.64)
 orb(X+s*d,y,Z,.176,s>0?teal:red)
 if(s>0&&u>.54)line([X-d,y,Z],[X+d,y,Z],.054,cream)}
 }
 note('A + B → AB   ·   '+L(u<.33?'Adsorption|অধিশোষণ':u<.72?'Surface reaction|পৃষ্ঠে বিক্রিয়া':'Desorption|পৃষ্ঠ থেকে বিচ্ছিন্ন হওয়া'));break}

 case '415-1':{
 const d=2.18-1.54*u,overlap=exp(-2*d)*(1+2*d+4*d*d/3)
 for(let side of sides){
 orb(side*d,0,0,.185,cream,'glow')
 for(let i=0;i<4;i++)orb(side*d,0,0,.45+.23*i,sky,'fog')
 grid(330,i=>{
 let j=i+400*(side+1),r=-.28*Math.log(.012+.988*rand(j)),t=i*2.39996,a=2*rand(i+51)-1
 let X=d+r*a,R=sqrt(1-a*a)*r
 let A=exp(-r),B=exp(-Math.hypot(X+d,R)),delta=(2*A*B-overlap*(A*A+B*B))/(1+overlap)
 orb(side*X,R*cos(t),R*sin(t),.01+.029*min(1,abs(delta)*15),delta>0?gold:sky,'glow')
 })
 }
 for(let i=0;i<5;i++){let R=.19+i*.104;orb(0,0,0,R*1.26*overlap,0xffb639,'fog',.8,.8)}
 note('1s model · gold: gain / blue: loss relative to isolated H atoms|১s মডেল · বিচ্ছিন্ন পরমাণুর তুলনায় সোনালি অংশে ঘনত্ব বেড়েছে, নীল অংশে কমেছে');break}
 case 'atoms':{
 const dist=key.startsWith('111')?x*.69:x*1.39
 for(const s of sides)orb(s*dist,0,0,.65,s<0?gold:teal)
 let equilibrium=key.startsWith('111')?2.5:2**(1/6),push=x<equilibrium
 line([-dist,0,0],[dist,0,0],.022+.073*b,gold)
 if(abs(x-equilibrium)>.015)for(let s of sides)arrow([s*dist,-1,0],[s*(dist+(push?1:-1)*(.25+.51*b)),-1,0],push?red:teal)
 note('r = '+x.toFixed(2)+(key.startsWith('111')?' Å':' σ'))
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
 else {if(u>.025)grid(mode?14:6,i=>{let angle=i*2.4,r=phase(u,.02,.59)*min(2.76,1.37/(abs(sin(angle))+.01));fissure(0,0,r*cos(angle),r*sin(angle),.095,i+3,.016*(1-phase(u,.54,.95)),black,i<5)})}
 if(glass)note(mode?'Tempered|টেম্পার্ড':'Annealed|অ্যানিলড')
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
 case 'front':{
 cast127(v)
 note(v<.0001?'Liquid melt|গলিত ধাতু':v<.055?'Nucleation|স্ফটিকের সূচনা':v<.64?'Dendritic growth|শাখা বিস্তার':v<.998?'Grain impingement|দানাগুলোর মিলন':'Solid grains|কঠিন স্ফটিক দানা')
 break}
 case 'case':{
 box(-3.17,0,0,.29,2.8,1.7,iron)
 box(0,0,0,6,2.5,1.4,z==='case'?silver:hot,'satin')
 grid(245,i=>{let d=abs(rand(i)+rand(i+5)-1);orb(-3+6*v*d,(rand(i+22)-.5)*2.32,.74,.051*cl(v*20),black)})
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
 const h=2.36+.38*u,D=phase(u,.27,.77),gap=.53*phase(u,.77,1)**1.5
 for(let s of sides){
 let seam=grid(36,i=>[sin(i*.71)*.047+(rand(i+8)-.5)*.211,.49-.98*i/35])
 let geo=polygon('fracture'+s,[[s*2.36,.49],...seam,[s*2.36,-.49]],0)
 place(geo,0xa5cadd,s*gap,.88,0,h/2.36,1,.91,'satin')
 box(s*(h+gap),.88,0,.29,1.18,1.1,iron)
 arrow([s*(h+gap+.15),.88,0],[s*(h+gap+.59),.88,0],gold)
 if(s>0)for(let i=0;i<35*D;i++){
 let X=j=>[seam[j][0]*h/2.36,.88+seam[j][1],.463]
 if(gap<.018)line(X(i),X(i+1),.016+.019*D,0x1b1110,'clay')
 if(i%8===3)fissure(X(i)[0]+(i%3?1:-1)*gap,X(i)[1],(i%3?1:-1)*(.29+gap),X(i)[1]-.11,.46,i,.014,black,false)
 }
 box(s*2.5,-.86,0,.29,1.13,1.1,iron)
 arrow([s*2.66,-.86,0],[s*3.14,-.86,0],gold)
 }
 box(0,-.86,0,4.92,.89,.86,sky,'glass')
 grid(15,i=>line([-2.45,-.86+(i%5-2)*.153,(floor(i/5)-1)*.245],[2.45,-.86+(i%5-2)*.153,(floor(i/5)-1)*.245],.057,gold))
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
 grid(6,i=>{let a=i*PI/3+(clock*.94+u*3)*s;orb(.58*cos(a),Y+.58*sin(a),1.085,.064,iron)})}
 const left=-sqrt(r*r-(r-(H-h)/2)**2)
 box((-3.35+left)/2,0,0,3.35+left,H,1.58,copper)
 box(1.67,0,0,3.36,h,1.58,copper)
 const Hx=X=>X<left?H:X>=0?h:h+2*(r-sqrt(max(0,r*r-X*X)))
 if(left<0){let v=grid(21,i=>[left*(1-i/20),Hx(left*(1-i/20))/2])
 let id='strip'+H+':'+h
 if(rollGeo&&rollGeo.id!==id){
 const old=rollGeo.g;for(let [k,o] of pool)if(o.geometry===old){root.remove(o);o.dispose();pool.delete(k)}
 geos.delete(rollGeo.id);old.dispose()
 }
 let geo=polygon(id,[...v,...v.reverse().map(([a,b])=>[a,-b])],0)
 rollGeo={id,g:geo};place(geo,copper,0,0,0,1,1,1.58)}
 const speed=.8,travel=(speed*clock+3*u),step=.52
 for(let i=0;i<15;i++){
 const q=fract(travel/(step*15)+i/15)*step*15-3.64
 let X=q<0?q:q*H/h
 if(abs(X)>3.31)continue
 let H1=Hx(X)
 box(X,0,.819,.04,H1*.94,.027,0x6a3217)
 if(X<left||X>0)box(X,H1/2+.014,0,.04,.018,1.57,0x904326)
 }
 note(p.toFixed(1)+' mm → '+y.toFixed(2)+' mm     ·     v₂/v₁ = '+(H/h).toFixed(2));break}
 case '323-2':{
 const micro=shape('metallography',()=>{
 let g=new T.PlaneGeometry(6.9,3.79,380,208),pos=g.attributes.position
 let C=grid(56,i=>[(rand(i+1)-.5)*7,(rand(i+115)-.5)*4,rand(i+333)*PI])
 let samples=grid(pos.count,i=>{
 let X=pos.getX(i),Y=pos.getY(i),d=99,e=99,k=0
 C.forEach(([a,b],j)=>{let D=(X-a)**2+(Y-b)**2;if(D<d){e=d;d=D;k=j}else e=min(e,D)})
 let [a,b,A]=C[k],x=X-a,y=Y-b,t=x*cos(A)+y*sin(A),r=x*sin(A)-y*cos(A)
 let noise=rand(i+55),grain=rand(k+685)
 let lam=.49+.23*sin(77*(t+.036*sin(8*r)))+.15*noise
 let sheaf=exp(-18*(t-.12*sin(r*4))**2)
 let bain=.65-.35*sheaf+.22*cos((t+.24*abs(r))*101)+.12*noise
 let mart=.77-.49*pow(abs(cos(t*29+r*9)),7)-.28*pow(abs(sin(r*35-t*9)),9)
 let edge=e-d<.013+.009*noise?.35:1
 return [edge*(.53+.22*grain+.07*noise),edge*lam,edge*bain,edge*mart,.55*grain+.44*sqrt(d)+.044*noise]
 })
 g.userData.samples=samples;g.setAttribute('color',new T.BufferAttribute(new Float32Array(pos.count*3),3));return g})
 let col=micro.attributes.color
 if(micro.userData.last!==u+mode*2){
 micro.userData.last=u+mode*2
 micro.userData.samples.forEach((a,i)=>{let f=cl((u*1.23-a[4])*26),l=lerp(a[0],a[mode+1],f)**2;col.setXYZ(i,l*1.03,l,l*.92)})
 col.needsUpdate=true}
 place(micro,white,0,0,.05,1,1,1,'clay')
 const obj=pool.get(micro.id+'clay')
 if(!obj.material.vertexColors){obj.material=obj.material.clone();obj.material.vertexColors=true;obj.material.metalness=0;obj.material.roughness=1;micro.addEventListener('dispose',()=>obj.material.dispose())}
 box(0,0,-.13,7.14,4,.26,iron)
 note(L('Illustration|মডেল')+' · '+L(['Pearlite · alternating lamellae|পার্লাইট · পর্যায়ক্রমিক পাতলা স্তর','Bainite · ferrite sheaves|বেইনাইট · গুচ্ছবদ্ধ ফেরাইট','Martensite · interlocking plates|মার্টেনসাইট · পরস্পর ছেদকারী পাত'][mode]))
 break}
 case '325-0':case '325-1':{
 const blast=z==='325-0'
 const outer=blast?[[1,-1.94],[1,-1.2],[1.42,-.51],[1.42,-.15],[.84,1.92],[.84,2.13]]:[[.52,-1.82],[1.24,-1.6],[1.45,-1.19],[1.45,.73],[.94,1.49],[.94,1.65]]
 let shell=shape(z,()=>new T.LatheGeometry([...outer,...outer.slice().reverse().map(([r,h])=>[r-.19,h]),outer[0]].map(t=>new T.Vector2(...t)),64,PI*.32,PI*1.36))
 place(shell,iron,0,0,0,1,1,1)
 place(shell,0x974c36,0,0,0,.932,.989,.932,'clay')
 grid(12,j=>{
 let y=-1.51+j*.272,i=outer.findIndex(e=>e[1]>=y)
 if(i<1)return
 let [R,Y]=outer[i-1],[r,h]=outer[i],rad=lerp(R,r,(y-Y)/(h-Y))
 grid(22,k=>{let a=1.025+k*.2;orb((rad+.006)*sin(a),y,(rad+.006)*cos(a),.031,silver)})
 })
 if(blast){for(let s of sides){
 path([[s*.56,1.52,-.48],[s*1.17,2.05,-.48],[s*2.36,2.05,-.48],[s*2.36,.11,-.48]],.17,iron)
 grid(6,j=>cyl(s*2.36,.36+j*.278,-.48,.206,.065,silver))
 box(s*1.77,.57,-.43,.12,3.28,.24,iron)
 }}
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
 grid(69,i=>{let f=fract(u+rand(i+13)),a=i*2.4,r=(.46+.44*f)*sqrt(rand(i+22))
 orb(r*cos(a),1.9-2.66*f,r*sin(a),.033+.03*rand(i+49),[black,copper,cream][i%3],'clay')})
 for(let s of sides){line([2*s,-.52,0],[1.1*s,-.72,0],.19,silver);arrow([2.36*s,-.39,.2],[s*.64,-.82,.2],gold,.061)}
 for(let i of sides)arrow([i*.5,-.44,.91],[i*.39,1.84,.85],hot,.044)
 path([[.71,-1.49,0],[1.73,-1.72,0],[2.75,-1.79,0]],.102,hot,'glow')
 note('Ore · coke · flux ↓　 /　 Gas ↑　 /　 Slag · Fe|আকরিক · কোক · ফ্লাক্স ↓　 /　 গ্যাস ↑　 /　 স্ল্যাগ · Fe')
 }else{
 const tip=1.5-1.21*phase(u,0,.4)
 grid(21,i=>{let a=i*2.4,q=fract(u*1.46+rand(i)),r=.22+.56*rand(i+44);orb(r*cos(a),h+.16+q*(1.28-.39*r),r*sin(a),.021+.038*(1-q),cream,'glow')})
 for(let s of sides)path([[s*1.48,.45,0],[s*1.79,.45,0],[s*1.79,-.24,0]],.075,copper)
 cyl(0,(tip+2.14)/2,0,.19,2.14-tip,silver);cyl(0,tip,0,.21,.11,copper)
 for(let s of sides){arrow([0,tip,0],[s*.39,h,.13],sky,.046);drops(s*.55,h,6,.66,hot)}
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
 case '425-1':{
 const f=phase(u,.08,.96),reach=phase(u,.38,.98),cool=mode===1
 // Cut through a plate. Each lamina represents a depth, not a different material.
 grid(32,i=>{
 const y=.65-i*.078
 const drop=cool?f*(.87-.12*i/32):cl(f*2.4)*exp(-i/(2.5+f*8))
 let tone=mix(0xf18638,0xffd4a3,cl(drop*2))
 if(drop>.5)tone=mix(tone,0x419dc7,(drop-.5)*2)
 box(0,y,0,5.76,.081,1.62,tone,'clay')
 })
 for(const s of sides){
 box(2.49*s,-1.99,0,.57,.34,1.81,iron)
 if(f>.12)arrow([.18*s,.93,0],[s*(.25+(cool?.46:1.62)*f),.93,0],gold)
 }
 if(!cool){
 cyl(0,2.01,0,.125,5.6,iron,'metal',0,PI/2)
 grid(8,i=>{
 let x=-2.42+i*.69
 cyl(x,1.86,0,.095,.19,silver)
 if(u>.04&&u<.95)grid(6,j=>{let t=fract(j/6+u*5+rand(i));orb(x+.09*sin(j)*t,1.76-t*1.02,.11*cos(i),.053,sky,'water',1.64)})
 })
 for(const [x,q,dir] of [[-.34,1,.24],[1.69,.59,-.24],[-1.94,.34,-.16]]){
 const depth=phase(reach,1-q,1)*q
 if(depth>0){fissure(x,.69,x+dir*depth,.69-2.21*depth,.82,round(80+x*21),.045*min(1,depth*6))
 path([[x,.696,.81],[x+.044,.696,.41],[x-.067,.696,.21],[x+.05,.696,-.36],[x,.696,-.81]],.023*min(1,depth*8),black)}
 }
 }
 note(cool?'Slow cooling · smaller temperature differences|ধীরে শীতল করলে তাপমাত্রার পার্থক্য কম থাকে':u<.08?'Hot ceramic · initially uniform|শুরুতে সিরামিকের সর্বত্র একই তাপমাত্রা':u<.39?'Blue surface contracts first · hot core restrains it|নীল পৃষ্ঠ আগে সংকুচিত হতে চায়, উত্তপ্ত ভেতরের অংশ বাধা দেয়':'Surface tension opens flaws · cracks grow inward|পৃষ্ঠের টানে সূক্ষ্ম ত্রুটি থেকে ভেতরের দিকে ফাটল ছড়ায়')
 break}
 case '327-2':case '471-0':case '471-1':{
 const mag=z==='471-1',dye=z==='471-0',hyd=z==='327-2',h=hyd?1.05+.45*u:1,top=h-.42
 box(0,-.42,0,6.31,2*h,1.56,silver,'satin')
 for(let s of sides)box(s*2.54,-.57-h,0,.66,.28,1.83,iron)
 const reach=hyd?.17+.88*phase(u,.52,.99):.77
 const pts=fissure(0,top,.13*reach,top-reach*1.83,.785,61,.035)
 const seam=grid(24,i=>[.054*sin(i*.98)+.021*sin(i*2),top+.009,.78-i*1.56/23])
 path(seam,.02,black)
 if(hyd){grid(60,i=>{const j=rand(i+34),a=u**.7;orb((1-a)*(rand(i)-.5)*5.87+.26*sin(i),lerp(j*1.89-1.14,top-1.85*reach,a)+.18*sin(i*45),.865,.052,teal,'glow')})
 for(let s of sides)arrow([s*.59,top+.26,0],[s*2,top+.26,0],gold)}
 if(dye){
 let f=phase(u,0,.24),wipe=phase(u,.35,.6),show=phase(u,.62,.84),bleed=phase(u,.78,1)
 if(u<.27){let X=-3+6*f;cyl(X,top+1.09,0,.32,.88,red);cyl(X,top+.61,0,.14,.15,iron)
 grid(9,j=>orb(X+.08*sin(j),top+.12+.42*fract(j*.3-u*9),.63*cos(j),.044,red))}
 box(3.1*(f+wipe-1),top+.021,0,6.2*(f-wipe),.034,1.55,0xc51739,'satin')
 if(u>.35&&u<.6)box(-3.1+6.2*wipe,top+.18,0,.58,.34,1.72,cream,'clay')
 if(u>.125)path(pts.slice(0,2+floor(25*phase(u,.125,.36))),.031,0xcf1232,'satin')
 box(-3.1+3.1*show,top+.035,0,6.2*show,.057,1.57,white,'clay')
 if(bleed>0)seam.forEach(([x,y,z],i)=>orb(x,top+.069,z,.035+bleed*(.04+.044*rand(i)),0xbf1032,'clay',.14,1.22))
 note(u<.27?'1 · Apply penetrant to a clean, dry surface|১ · পরিষ্কার ও শুকনো পৃষ্ঠে রঞ্জক দাও':u<.35?'2 · Allow time for capillary entry|২ · সরু ফাটলে রঞ্জক ঢোকার সময় দাও':u<.62?'3 · Remove excess surface dye|৩ · পৃষ্ঠের বাড়তি রঞ্জক মুছে ফেলো':u<.8?'4 · Apply a thin developer layer|৪ · ডেভেলপারের পাতলা স্তর দাও':'5 · Red bleed-out marks the opening, not the depth|৫ · লাল দাগ ফাটলের মুখ দেখায়, গভীরতা নয়')
 }
 if(mag){
 for(let s of sides){box(s*2.28,1.21,0,.67,1.25,.98,iron);box(s*2.28,.74,0,.7,.32,1,s<0?red:blue);grid(9,i=>box(s*2.28,1.03+i*.077,0,.79,.058,1.09,copper))}
 box(0,1.92,0,5.21,.32,1,iron)
 const on=phase(u,.06,.38)
 if(on>0)grid(5,j=>{let arc=grid(33,i=>{const X=i*.14-2.24;return [X,.45-.163*j+on*(.81+.06*j)*exp(-X*X*6),.82]});path(arc,.011,gold);arrow(arc[8],arc[11],gold,.018)})
 grid(120,i=>{let a=cl(phase(u,.23,.89)*1.27-rand(i+318)*.23),x=(rand(i)-.5)*4.18
 orb(lerp(x,.06*sin(i)+.1*(rand(i+34)-.5),a),top+.036+.04*a*rand(i+22),.73*sin(i*3),.034,black,'clay')})
 note(u<.24?'Steel · field across a surface crack|ইস্পাতের ফাটল বরাবর নয়, আড়াআড়িভাবে চৌম্বক ক্ষেত্র প্রয়োগ':u<.7?'Gold lines · local flux leakage at the gap|সোনালি রেখা দেখায় ফাটলের কাছে চৌম্বক ফ্লাক্স বাইরে ছড়িয়ে পড়ে':'Dark particles gather along the flaw|ফাটলের মুখ বরাবর কালো চৌম্বক কণা জমে')
 }
 break}
 case '329-2':{
 box(-2.94,0,0,.5,3.17,1.62,hot,'glow')
 grid(48,i=>box(-2.65+i*.122,0,0,.125,.49,1.22,mix(blue,hot,cl(2*u-.9*i/48)*exp(-1.4*i/48)),'satin'))
 for(let s of sides)grid(3,j=>{let y=s*(.64+.45*j)
 arrow([-2.33,y,0],[3.25,y,0],sky,.027)
 grid(6,i=>orb(-2.27+5.31*fract(i/6+2*u),y,.06,.061,sky,'glow'))})
 break}
 case 'arc':{
 let X=-2.88+u*5.76,r=z==='arc'?.19+.44*v:.39
 for(let s of sides)box(0,-.84,s*.86,6.77,.63,1.68,iron)
 box(0,-.51,0,6.78,.03,.12,black)
 torch(X,-.16)
 for(let s of sides)box(-2.9+2.9*u,-.52,s*r,5.82*u,.054,r,mix(blue,copper,u),'satin')
 grid(50,i=>{if(i/50<=u)orb(-2.9+i*.116,-.47,0,.23,mix(silver,hot,cl(1-(u-i/50)*12)),'metal',.55,r/.28)})
 orb(X,-.435,0,r,hot,'glow',.43,.8)
 break}
 case 'weld':{
 const h=1.95*x/10,d=3.45*p/100,X=-1.07,Y=-.87
 box(0,Y-.21,0,5.37,.42,d,silver);box(X-.21,Y+1.18,0,.42,2.36,d,silver)
 const g=polygon('triangle',[[0,0],[1,0],[0,1]],0)
 place(g,0x684a38,X,Y,0,h,h,d,'satin')
 grid(26,i=>path(grid(11,j=>{let t=j/10;return [X+t*h,Y+h*(1-t),d*(i/26-.48)+.045*sin(t*PI)]}),h*.012,0x977456))
 line([X,Y,d/2+.065],[X+h/2,Y+h/2,d/2+.065],.05,0x00919e,'glow')
 path([[X,Y+h,d/2+.03],[X,Y,d/2+.03],[X+h,Y,d/2+.03]],.021,gold)
 note('z = '+x.toFixed(1)+' mm    /    z ÷ √2 = '+(x/sqrt(2)).toFixed(2)+' mm');break}
 case '421-0':{
 grid(3,i=>{const X=(i-1)*2.65;tile(X,-1.34,1.99,.24,1.98,iron);frame(X,.07,0,1.57,2.61,1.54,silver,.018);box(X,-1.22+1.3*u,0,1.53,2.6*u,1.51,[silver,0xb4948c,iron][i])})
 note('V = '+round(u*100)+' cm³');break}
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
 const outline=[[-1.36,-1.66],[-1.4,-.82],[-1.32,.12],[-1.19,.98],[-1.12,1.92],[1.28,1.92],[1.22,1.16],[1.08,.24],[1.08,-.64],[1.21,-1.66]]
 const shell=mode===1
 place(polygon('foil123',outline,.03),0x87929f,0,0,-.23,1,1,.49)
 place(polygon('foil123',outline,.03),0xc6ad87,0,0,.33,1,1,.3,shell?'metal':'glass')
 for(let i of [0,1,2,3,5,6,7,8])line([...outline[i],.16],[...outline[i+1],.16],.098,silver)
 box(0,-1.69,0,3.37,.22,1.52,silver)
 box(0,-1.98,0,1.71,.56,.94,iron)
 grid(3,j=>box(0,-1.83-.16*j,0,2.25-j*.24,.075,1.16,silver))
 const pts=[[-.83,-2.27,.22],[-.83,1.21,.22],...grid(13,i=>[-.44-.39*cos(i*PI/12),1.21+.37*sin(i*PI/12),.22]),[-.05,-1,.22],...grid(13,i=>[.325-.375*cos(i*PI/12),-1-.33*sin(i*PI/12),.22]),[.7,1.71,.22]]
 path(pts,.184,0x174960,'satin')
 grid(12,i=>{for(let X of [-.83,-.05,.7])box(X,-.96+i*.188,.395,.32,.026,.035,0x98bccc,'metal',i%2?.31:-.31)})
 march(pts,34,u*1.5,.082,sky)
 for(let i=0;i<7;i++){
 let y=-1.14+i*.406,X=1.16+max(0,y)*.092
 const hole=[[.7,y,.22],[X,y-.11,.26],[X+.24,y-.34,.28],[X+.32,y-.77,.28]]
 path(hole.slice(0,2),.065,teal)
 cyl(X,y-.11,.43,.064,.14,black,'dark',PI/2)
 march(hole,5,u*5,.044,teal)
 }
 grid(5,i=>{let x=-.91+i*.44;cyl(x,1.935,.03,.079,.053,black)})
 for(const s of sides)grid(13,i=>{let t=fract(i/13+u*2),Y=2.21-t*3.66,X=s*(1.94+.21*sin(i*7)+.07*cos(t*6))
 line([X,Y,.07],[X+.06,Y-.27,.07],.026,mix(gold,red,t),'glow')})
 note(shell?'Teal jets form a cooling film along the blade|সবুজাভ বায়ুধারা ব্লেডের পৃষ্ঠে শীতল স্তর তৈরি করে':'Blue air rises, turns twice and exits · orange gas flows outside|নীল বায়ু ভেতরে দুবার দিক বদলে বের হয়। কমলা গ্যাস বাইরে প্রবাহিত হয়।')
 break}
 case 'solar':{
 box(-.54,.01,0,4.56,.52,1.91,0x1b4e92)
 box(-.54,-.37,0,4.56,.22,1.91,0x7353a8)
 box(-.54,-.93,0,4.56,.9,1.91,0xba5139)
 box(-.54,-1.47,0,4.68,.18,1.98,silver)
 grid(14,i=>box(-2.69+i*.33,.32,0,.04,.08,1.88,silver))
 box(-.54,.34,.62,4.64,.094,.12,silver)
 const lead=[[1.77,.34,.62],[2.72,.34,.62],[2.72,-1.49,.62],[1.77,-1.49,.62]]
 path(lead,.043,copper)
 cyl(2.72,-.54,.62,.217,.83,iron)
 grid(7,i=>cyl(2.72,-.85+.101*i,.62,.231,.043,mix(iron,gold,v)))
 if(u>0)march(lead,5,clock*.4+u,.082,teal)
 grid(Math.ceil(7*u),i=>{
 let t=fract(clock*.65+i*.381+u),x=-2.49+.612*i
 if(t<.47){
 let y=2.02-2.39*t/.47
 path(grid(20,j=>[x+.074*sin(.83*j),y+.024*j,1.05]),.022,gold,'glow')
 }else{
 let a=phase(t,.47,.97)
 orb(x,-.37+.71*a,1.05,.09,teal,'glow')
 orb(x,-.37-1.04*a,1.05,.10,gold,'glow');orb(x,-.37-1.04*a,1.127,.064,black)
 if(a<.25)orb(x,-.37,1.045,.17,white,'fog')
 }
 })
 note('Photovoltaic effect · electrons ↑ to n-side / holes ↓ to p-side|ফোটোভোল্টাইক প্রভাব · ইলেকট্রন ওপরে n অঞ্চলে, হোল নিচে p অঞ্চলে যায়');break}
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
 let approach=phase(u,0,.49),release=phase(u,.57,.97),X=-1.71*(1-approach),Y=1.33-.96*approach
 grid(37,i=>{
 let x=(i-18)*.184,y=-1.48+.063*sin(x*4)
 for(let s of sides){
 orb(x,y+s*.29,0,.094,teal)
 for(let j of sides)path([[x,y+s*.22,0],[x+.042*j,y+s*.13,0],[x+.061*j,y,0]],.021,cream)
 }})
 for(let x of [-2.91,-1.89,-.41,.41,1.82,2.69]){
 cyl(x,-1.22,0,.083,.86,violet)
 for(let s of sides)line([x,-.82,0],[x+s*.146,-.595,0],.058,violet)
 }
 orb(X,Y,0,.762,sky,'glass')
 grid(170,i=>{
 let a=i*2.39996,t=2*(i+.5)/170-1,r=sqrt(1-t*t),p=[r*cos(a),t,r*sin(a)]
 if(p[2]>.54||t<-.79&&release>.12)return
 orb(X+p[0]*.762,Y+t*.762,p[2]*.762,.069,0x4985a7)
 line([X+p[0]*.695,Y+t*.695,p[2]*.695],[X+p[0]*.58,Y+t*.58,p[2]*.58],.021,silver)
 })
 for(let s of sides){
 line([X+s*.36,Y-.62,0],[X+s*.41,Y-1.03,0],.038,gold)
 orb(X+s*.41,Y-1.03,0,.094,gold)
 }
 grid(27,i=>{
 let t=cl(1.72*release-rand(i)*.7)
 orb(X+lerp(.44*cos(i*31)*rand(i),.31*sin(i*2),t),Y+lerp(.42*sin(i*41),-1.37+.19*rand(i),t),.36*cos(i),.062,hot,'glow')
 })
 note(u<.49?'Ligand approaches receptor|লিগ্যান্ড রিসেপ্টরের দিকে এগোয়':u<.57?'Binding at the membrane|কোষঝিল্লির রিসেপ্টরে যুক্ত হয়েছে':'Local release · uptake is a separate step|ঝিল্লির কাছে ওষুধ বের হচ্ছে। কোষে প্রবেশ আলাদা ধাপ।');break}
 case '465-0':{
 const f=phase(u,.21,.96)
 cyl(0,-1.69,0,2.37,.15,iron)
 for(let y of [-1.55,1.27,1.74])ring(0,y,0,2.26,.57,silver,PI/2)
 cyl(0,-.155,0,2.22,2.84,0x1b649f,'fog')
 cyl(0,1.255,0,2.22,.025,sky,'glass')
 grid(236,i=>{
 let a=i*2.39996,r=1.94*sqrt(rand(i+17)),X=r*cos(a),Z=r*sin(a),Y=2.58*rand(i+68)-1.46
 let t=i<125?phase(f,Math.hypot(i%5-2,floor(i/5)%5-2,floor(i/25)-2)*.20,.34+Math.hypot(i%5-2,floor(i/5)%5-2,floor(i/25)-2)*.19):0
 let j=i-125,g=j>=0&&j<19?sin(PI*phase(u,.02,.66)):0
 let xx=lerp(X,1.29+.17*cos(i*2.4),g),yy=lerp(Y,.52+.17*sin(i*2.4),g)
 orb(lerp(xx,((i%5)-2)*.33,t),lerp(yy,(floor(i/25)-2)*.33,t),lerp(Z*(1-g),((floor(i/5)%5)-2)*.33,t),.063+.101*t,t>.83?(i%2?gold:teal):sky,'satin')
 })
 note(u<.44?'A small cluster can redissolve|ক্ষুদ্র গুচ্ছ আবার দ্রবীভূত হতে পারে':'Stable nucleus → ordered crystal growth|স্থিতিশীল কেন্দ্রকে ঘিরে সুশৃঙ্খল স্ফটিকের বৃদ্ধি');break}
 case '471-2':{
 const X=6.2*(u-.5),F=6.2*(target-.5),hit=cl(1-abs(u-target)*248/20),Y=.145-1.73*.44
 box(0,-.72,0,7.2,1.73,1.97,silver,'glass')
 box(0,.16,0,7.22,.03,2,teal,'glass')
 grid(31,i=>box(-3+i*.2,.15,.947,.015,.027,i%5?.08:.19,black))
 cyl(X,.58,0,.37,.76,iron);cyl(X,.27,0,.384,.18,teal);cyl(X,1.05,0,.21,.22,silver)
 grid(6,i=>cyl(X,.51+i*.067,0,.387,.028,black))
 path(grid(28,i=>[X+(4-X)*i/27,1.15+.64*sin(min(1,i/10)*PI/2),0]),.053,black)
 {
 fissure(F-.38,Y+.04,F+.38,Y-.04,.018,34,.048)
 box(F,Y,0,.7,.035,.88,black,'clay',-.07)
 const depth=hit>.25?.761:1.73
 cyl(X,.145-depth/2,0,.24,depth,sky,'fog')
 let t=fract(clock*.75+.72+u*4)
 for(let i=0;i<4;i++){
 let a=fract(t-i*.035),back=a>.5,dist=back?2-2*a:2*a
 ring(X,.145-depth*dist,0,.135+a*.163,.8,back?(hit>.25?0xff7800:teal):0x218eff,PI/2)
 }
 for(let j=0;j<3;j++){
 let f=fract(t+j/3),y=.13-f*depth
 path([[X-.39,y+.052,1.02],[X-.22,y,1.02],[X-.05,y+.052,1.02]],.029,0x137ce5,'satin')
 if(hit>.25){
 let rise=Y+f*depth
 path([[X+.05,rise-.052,1.02],[X+.22,rise,1.02],[X+.39,rise-.052,1.02]],.034,0xff9815,'glow')
 }}
 if(hit>.25)orb(X,Y,.02,.09,gold,'glow')
 }
 note(hit>.25?'Early echo · 22 mm below the surface. Back wall · 50 mm.|আগাম প্রতিধ্বনি পৃষ্ঠের ২২ মিমি নিচে। পাতের পুরুত্ব ৫০ মিমি।':'Scan sideways · the far peak is the back wall at 50 mm|প্রোব সরাও। ডানের শিখরটি ৫০ মিমি গভীর তলদেশের প্রতিধ্বনি।')
 break}
 case '473-0':{
 const settle=phase(u,.13,.89)
 box(0,-1.66,0,6.66,.26,2.42,iron)
 for(let s of sides){box(s*3.16,-.17,0,.14,2.97,2.24,silver);if(s<0)box(0,-.17,s*1.1,6.32,2.93,.06,sky,'glass')}
 box(0,-.31,-.96,6.24,2.42,.15,0x164469,'satin')
 box(0,.905,0,6.22,.031,2.09,sky,'water')
 frame(0,-.17,0,6.4,2.92,2.27,silver,.033)
 grid(10,i=>box(-2.93,-1.28+i*.225,1.15,i%3?.12:.29,.022,.014,white))
 const chip=polygon('chip123',[[-.22,-.094],[-.12,.086],[.13,.1],[.23,.01],[.13,-.09]],.006)
 grid(42,i=>{
 const pp=i%2===0,j=floor(i/2),a=phase(settle,0,.66+.34*rand(133+i)),X=-2.55+(j%7)*.85+.21*sin(i),Z=-.74+floor(j/7)*.72
 const y=lerp(-.95+1.43*rand(i+320),pp?.825:-1.397,a)
 place(chip,pp?0xff9610:0x008451,X+.12*sin(5*u+i)*(1-a),y,Z,1,1,.22,'clay',lerp(i%5,.18*sin(i),a),.15*sin(i),.53*cos(i))
 })
 grid(15,i=>{let t=fract(i*.24+u*1.6);orb(2.73*sin(4*i),-1.42+2.24*t,.89,.03+.012*sin(i),sky,'glass')})
 note(u<.18?'Mixed flakes in water · gold PP, green PET|পানিতে মেশানো টুকরা। সোনালি পিপি, সবুজ পিইটি।':u<.76?'Less dense PP rises · denser PET sinks|পানির চেয়ে হালকা পিপি ভাসে, ভারী পিইটি তলিয়ে যায়।':'Skim PP from the surface · collect PET at the bottom|ওপর থেকে পিপি আর তলা থেকে পিইটি সংগ্রহ করো।')
 break}
 case '473-1':{
 const crush=phase(u,.16,.74),lift=phase(u,.76,1),height=2.34-1.75*crush,Y=-1.59+height+lift*1.56+.39*(1-phase(u,0,.16))
 box(0,-1.82,0,6.56,.45,2.46,iron)
 for(let s of sides){box(s*2.67,0,0,.39,3.98,2.06,iron);for(let k of sides)cyl(s*2.32,.13,k*.84,.1,3.81,silver)
 grid(5,i=>cyl(s*2.68,-1.54+i*.78,1.036,.092,.06,silver,'metal',PI/2))}
 box(0,2.03,0,6.15,.36,2.3,iron)
 box(0,Y+.123,0,4.16,.246,1.96,gold)
 cyl(0,(Y+2.096)/2,0,.33,1.604-Y,silver)
 cyl(0,1.72,0,.59,.47,iron)
 grid(8,i=>{
 let x=(i%4-1.5)*.95,z=i<4?-.45:.45
 const c=[0x118477,0xac3940,0x3976a6,0xb78e40][i%4]
 grid(14,j=>{let a=j/13,r=.362+crush*(.047*sin(j*4+i)+.032),y=-1.59+height*(j+.5)/14
 cyl(x+crush*.048*sin(i+j*3),y,z,r,height/14*1.04,j===0||j===13?silver:c,'metal',0,crush*.11*sin(i+j))
 })
 cyl(x,-1.59+height-.018,z,.31,.025,silver);ring(x,-1.59+height,z,.31,.5,silver,PI/2)
 })
 note(u<.16?'8 empty cans · air occupies most of the volume|৮টি খালি ক্যানের ভেতরে বেশির ভাগ জায়গা বাতাসে ভরা।':u<.76?'Compression folds the walls · aluminium mass stays constant|চাপে দেয়াল ভাঁজ হয়। অ্যালুমিনিয়ামের ভর একই থাকে।':'Same metal mass · about 75% less stack height in this model|ধাতুর ভর একই। এই মডেলে স্তূপের উচ্চতা প্রায় ৭৫% কমেছে।')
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
 if(key==='421-0'){
 root.updateMatrixWorld();cam.updateMatrixWorld()
 grid(3,i=>{
 if(!labels[i]){let el=document.createElement('strong');el.style.cssText='position:absolute;transform:translate(-50%,-100%);font:700 clamp(12px,1.7vw,21px) Cambria,serif;white-space:nowrap;pointer-events:none;color:#ffe09a;background:#280d1ded;padding:2px 5px;border-radius:5px';stage.append(el);labels.push(el)}
 let el=labels[i],P=V((i-1)*2.65,1.48,0).applyMatrix4(root.matrixWorld).project(cam)
 el.textContent=['Al ','Ti ','Steel '][i]+round([270,450,785][i]*u)+' g'
 el.style.left=(P.x+1)*50+'%';el.style.top=(1-P.y)*50+'%'
 })
 }
 if(caption.textContent!==label)caption.textContent=label
 for(let layer of pool.values()){layer.visible=!!layer.count;if(layer.visible){layer.instanceMatrix.needsUpdate=true;layer.instanceColor.needsUpdate=true}}
 renderer.render(scene,cam)
 if(anim||u!==tu||b!==tb||hover!==aim)wake()
 }
 return {attach,change,detach}
}
})()
