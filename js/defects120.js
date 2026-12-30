(()=>{
const gate=document.getElementById('explore111'),study=document.getElementById('study111')
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
gate.onclick=()=>{
 gate.setAttribute('aria-expanded','true');study.hidden=false;gate.hidden=true
 study.focus({preventScroll:true});study.scrollIntoView({block:'start',behavior:reduce.matches?'instant':'smooth'})
 window.dispatchEvent(new Event('resize'))
 const T=window.MI3D
 if(!T)return
 const geometry=new T.SphereGeometry(1,26,18)
 const colors=[0xe1b783,0x76c9cf,0xff8461,0xf9dc80]
 let gpu
 try{gpu=new T.WebGLRenderer({alpha:true,antialias:true})}catch{}
 const cards=[...document.querySelectorAll('.defect-art')]
 cards.forEach((host,id)=>{
   const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d'),reset=document.createElement('button')
   host.className='d120';host.replaceChildren(canvas,reset)
   reset.type='button';reset.textContent='↺';canvas.tabIndex=0
   function label(){
     const bn=document.documentElement.lang==='bn'
     canvas.setAttribute('aria-label',host.nextElementSibling.textContent+(bn?'। ঘোরাতে টানুন বা তীরচিহ্নের বোতাম ব্যবহার করুন।':'. Drag or use arrow keys to rotate.'))
     reset.title=bn?'আগের অবস্থায় ফিরুন':'Reset view';reset.setAttribute('aria-label',reset.title)
   }
   label();new MutationObserver(label).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})
   const scene=new T.Scene(),group=new T.Group(),cam=new T.OrthographicCamera(-5,5,4,-4,.1,60)
   cam.position.z=18;scene.add(group,new T.HemisphereLight(0xfff6ee,0x72485c,1.45))
   for(const [x,y,z,color,k] of [[-4,7,5,0xffefd1,3.2],[3,1,-3,0xa1dbff,3.8],[3,-1,2,0xffaa86,.65]]){
     const light=new T.DirectionalLight(color,k);light.position.set(x,y,z);scene.add(light)
   }
   const atoms=[],voids=[]
   function atom(x,y,z,c=0,r=.34){atoms.push({x,y,z,c,r})}
   for(let z=-1;z<=1;z++)for(let y=-2;y<=2;y++){
     if(id===0){
       for(let x=-3;x<=3;x++){
         if(!x&&!y&&z===1){voids.push([x,y,z]);continue}
         atom(x,y,z,x===-2&&y===1&&z===1?1:0)
       }
     }else if(id===1){
       // The extra half-plane ends along z at the dislocation core.
       const top=y>=0
       for(let i=0;i<(top?7:6);i++){
         const x=i-(top?3:2.5)
         const dx=top?0:Math.sign(x)*.43*Math.exp(-.8*Math.abs(x)-.8*(-1-y))
         const dy=(top?1:-1)*.23*Math.exp(-.54*x*x-.8*Math.abs(y))
         atom(x+dx,y+dy,z,top&&!x?2:0)
       }
     }else{
       // Two equal lattices meet on a vertical tilt boundary.
       for(let side of [-1,1])for(let i=-5;i<=5;i++)for(let j=-4;j<=4;j++){
         if(y!==0)continue
         const a=.245*side,x=i*Math.cos(a)-j*Math.sin(a)+side*.88,b=i*Math.sin(a)+j*Math.cos(a)
         if(x*side>.36&&Math.abs(x)<3.65&&Math.abs(b)<2.6)atom(x,b,z,side<0?0:1)
       }
     }
   }
   if(!id)atom(1.5,-.5,.5,2,.225)
   const temp=new T.Object3D()
   for(let c=0;c<3;c++){
     const list=atoms.filter(a=>a.c===c)
     if(!list.length)continue
     const mesh=new T.InstancedMesh(geometry,new T.MeshStandardMaterial({color:colors[c],roughness:.25,metalness:.36}),list.length)
     list.forEach(({x,y,z,r},i)=>{temp.position.set(x,y,z);temp.scale.setScalar(r);temp.updateMatrix();mesh.setMatrixAt(i,temp.matrix)})
     group.add(mesh)
   }
   for(let [x,y,z] of voids){
     const marker=new T.Mesh(new T.SphereGeometry(.36,9,6),new T.MeshBasicMaterial({wireframe:true,color:0xffdd97,opacity:.42,transparent:true}))
     marker.position.set(x,y,z);group.add(marker)
   }
   if(id===2){
     const sheet=new T.Mesh(new T.PlaneGeometry(3,5.6),new T.MeshBasicMaterial({color:0xffcf89,transparent:true,opacity:.43,side:T.DoubleSide}))
     sheet.rotation.y=Math.PI/2;group.add(sheet)
   }
   let pitch=.20,yaw=-.22,hover=0,drag=null,req=0
   function draw(){
     req=0
     const w=Math.round(host.clientWidth*Math.min(devicePixelRatio,2)),h=Math.round(host.clientHeight*Math.min(devicePixelRatio,2))
     if(!w||!h)return
     canvas.width=w;canvas.height=h
     const r=Math.max(3.48,4.3*h/w)
     cam.top=r;cam.bottom=-r;cam.right=w/h*r;cam.left=-cam.right;cam.updateProjectionMatrix()
     group.rotation.set(pitch,yaw+hover,0)
     if(gpu&&!gpu.getContext().isContextLost()){
       gpu.setSize(w,h,false);gpu.render(scene,cam);ctx.drawImage(gpu.domElement,0,0);return
     }
     const k=h/(2*r)
     const positions=atoms.map(a=>({...a,p:new T.Vector3(a.x,a.y,a.z).applyEuler(group.rotation)}))
     for(const {p,c,r} of positions.sort((a,b)=>a.p.z-b.p.z)){
       const x=w/2+p.x*k,y=h/2-p.y*k,d=r*k
       const grad=ctx.createRadialGradient(x-d*.32,y-d*.36,.02*d,x,y,d)
       grad.addColorStop(0,'#fff6dd');grad.addColorStop(.38,'#'+colors[c].toString(16));grad.addColorStop(1,'#451822')
       ctx.fillStyle=grad;ctx.beginPath();ctx.arc(x,y,d,0,2*Math.PI);ctx.fill()
     }
   }
   function paint(){if(!req)req=requestAnimationFrame(draw)}
   reset.onclick=()=>{pitch=.20;yaw=-.22;hover=0;paint()}
   canvas.onpointerdown=e=>{drag=[e.clientX,e.clientY,yaw,pitch];canvas.setPointerCapture(e.pointerId)}
   canvas.onpointermove=e=>{
     if(drag){yaw=drag[2]+(e.clientX-drag[0])*.014;pitch=drag[3]+(e.clientY-drag[1])*.014}
     else if(!reduce.matches&&e.pointerType==='mouse')hover=(e.offsetX/canvas.clientWidth-.5)*.42
     paint()
   }
   canvas.onlostpointercapture=()=>{drag=null}
   canvas.onpointerleave=()=>{hover=0;paint()}
   canvas.onkeydown=e=>{
     if(!e.key.startsWith('Arrow'))return
     e.preventDefault()
     yaw+=(e.key==='ArrowLeft'?-.15:e.key==='ArrowRight'?.15:0)
     pitch+=(e.key==='ArrowUp'?-.15:e.key==='ArrowDown'?.15:0);paint()
   }
   new ResizeObserver(paint).observe(host);paint()
 })
}
})()
