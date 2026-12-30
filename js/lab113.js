window.lab113=function(el,id,g,t,trace){
 const pull=id==='lammps',water=id==='gromacs',md=water||id==='lammps'||id==='ovito',T=window.MI3D,red=matchMedia('(prefers-reduced-motion:reduce)').matches
 let rows=pull?[[0.0, -0.0016320861], [0.2, 0.19017366], [0.4, 0.38050837], [0.6, 0.56746241], [0.8, 0.75108032], [1.0, 0.93140617], [1.2, 1.1084835], [1.4, 1.2823554], [1.6, 1.4530645], [1.8, 1.6206529], [2.0, 1.7851622]]:md?(water?window.frames113[1]:trace):g===7?Array.from({length:5},(_,i)=>[i*.0005,i*35]):g===2?Array.from({length:21},(_,i)=>{let x=i/20;return [x,i===0||i===20?0:8.314* (x*Math.log(x)+(1-x)*Math.log(1-x))]}):id==='ase'?[[3.9,.0050815347],[4,-.00484625],[4.1,.00701445]]:null
 const label=pull?'ε (%) / σxx (LJ)':md?(water?'ps / K':'Step / T*'):g===2?'x / ΔG mix (kJ/mol) · 1000 K':g===7?'ε / σ (MPa)':id==='ase'?'Å / eV per atom':''
 const caption=pull?t('320 atoms · axial strain · extension shown ×10','৩২০ পরমাণু · অক্ষীয় বিকৃতি · প্রসারণ ১০ গুণ বড় করে দেখানো'):md?(water?'SPC/E · 466 H₂O · GROMACS':'864 LJ · LAMMPS'):g===2?t('Ideal solution · illustrative','আদর্শ দ্রবণ · উদাহরণ'):g===3?t('Axial extension · exaggerated','অক্ষীয় প্রসারণ · বড় করে দেখানো'):g===6?t('Device layers · exploded view','ডিভাইসের স্তর · আলাদা করে দেখুন'):g===7?t('Synthetic tensile data','টান পরীক্ষার কৃত্রিম ডেটা'):g===0?t('Diamond Si · conventional cell and basis','সিলিকন · প্রচলিত কোষ ও বিন্যাস'):id==='ase'?'Al · ASE / EMT':id==='vesta'?t('FCC · first neighbour shell','FCC · প্রথম প্রতিবেশী স্তর'):t('FCC supercell · one vacancy','FCC সুপারসেল · একটি শূন্যস্থান')
 const max=rows?rows.length-1:100
 el.innerHTML='<small>'+caption+'</small>'+(g!==7?'<div class="stage"></div>':'')+(rows?'<div class="plot"></div>':'')+'<div class="row"><button class="before">'+t('Before','আগে')+'</button><input type="range" aria-label="'+caption+'" min="0" max="'+max+'" value="0"><button class="after">'+t('After','পরে')+'</button></div><output></output><p></p>'
 const q=x=>el.querySelector(x),input=q('input')
 let set=()=>{}
 function update(){
 const i=+input.value
 if(rows){
 const xs=rows.map(r=>r[0]),ys=rows.map(r=>r[1]),min=Math.min(...ys),span=Math.max(...ys)-min||1,X=j=>53+320*(xs[j]-xs[0])/(xs[max]-xs[0]),Y=j=>105-90*(ys[j]-min)/span
 q('.plot').innerHTML='<svg viewBox="0 0 400 137"><path d="M53 8V110H390" stroke="#bca497" fill="none"/><g font-size="11" fill="#f6dfbf"><text x="48" y="14" text-anchor="end">'+Number((min+span).toPrecision(3))+'</text><text x="48" y="105" text-anchor="end">'+Number(min.toPrecision(3))+'</text><text x="53" y="126">'+xs[0]+'</text><text x="374" y="126" text-anchor="end">'+xs[max]+'</text></g><polyline fill="none" stroke="#d4ac70" stroke-width="2" points="'+rows.map((_,j)=>X(j)+','+Y(j)).join(' ')+'"/><circle cx="'+X(i)+'" cy="'+Y(i)+'" r="5" fill="#92f7e0"/></svg>'
 q('output').textContent=label+'   ·   '+rows[i][0]+' / '+Number(rows[i][1].toPrecision(6))
 }else q('output').textContent=i+'%'
 set(i/max)
 }
 q('.before').onclick=()=>{input.value=0;update()};q('.after').onclick=()=>{input.value=max;update()};input.oninput=update;update()
 if(rows){let table=document.createElement('details');table.innerHTML='<summary>'+t('Data table','ডেটা সারণি')+'</summary><table><thead><tr>'+label.split(' / ').map(x=>'<th>'+x+'</th>').join('')+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map(n=>'<td>'+Number(n.toPrecision(6))+'</td>').join('')+'</tr>').join('')+'</tbody></table>';el.append(table)}
 if(g===7)return ()=>{}
 const host=q('.stage')
 let r
 try{r=new T.WebGLRenderer({alpha:true,antialias:true})}catch{const still=document.createElement('img');still.className='render116';still.src='assets/deck116/'+g+'.webp';still.alt=caption;host.append(still);q('p').textContent=t('WebGL unavailable. Use the input and analysis above.','WebGL পাওয়া যায়নি। উপরের ইনপুট ও বিশ্লেষণ দেখুন।');return ()=>{}}
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(33,1,.1,80),model=new T.Group(),canvas=r.domElement
 scene.add(model);host.append(canvas);cam.position.z=10;model.rotation.set(.35,-.5,.02)
 r.setPixelRatio(Math.min(devicePixelRatio,1.45));r.toneMapping=T.ACESFilmicToneMapping;r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap
 const key=new T.DirectionalLight(0xffead2,2.6);key.position.set(3,6,5);key.castShadow=true;key.shadow.mapSize.set(512,512)
 const rim=new T.DirectionalLight(0x9de5ff,2);rim.position.set(-4,1,-4)
 scene.add(key,rim,new T.HemisphereLight(0xffffff,0x613d38,1));scene.environment=studio()
 const gold=0xe3a24f,blue=0x369aa3,silver=0xc9d0dc
 const metal=color=>new T.MeshStandardMaterial({color,roughness:.29,metalness:.63})
 function mesh(geo,c,x,y,z){
 let o=new T.Mesh(geo,metal(c));o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;model.add(o);return o}
 const ball=new T.SphereGeometry(1,32,20),box=new T.BoxGeometry(),moves=[]
 function beam(a,b){
 let dir=b.clone().sub(a),o=mesh(new T.CylinderGeometry(.022,.022,dir.length(),10),silver,0,0,0);o.position.lerpVectors(a,b,.5);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),dir.normalize());return o}
 if(pull){
 const crystal=new T.InstancedMesh(new T.SphereGeometry(1,16,12),metal(0xffffff),320);crystal.castShadow=crystal.receiveShadow=true;const d=new T.Object3D()
 model.add(crystal);crystal.frustumCulled=false;cam.position.z=11.5
 moves.push(x=>{let k=0
 for(let i=0;i<10;i++)for(let j=0;j<8;j++)for(let z=0;z<8;z++)if((i+j+z)%2===0){
 d.position.set((i-4.5)*.392*(1+.20*x),(j-3.5)*.392,(z-3.5)*.392)
 d.scale.setScalar(.245);d.updateMatrix();crystal.setMatrixAt(k,d.matrix);crystal.setColorAt(k++,new T.Color(i===0||i===9?gold:blue))}
 crystal.instanceMatrix.needsUpdate=true;crystal.instanceColor.needsUpdate=true})
 }else if(md){
 const frames=window.frames113[0],n=frames[0].length,L=water?2.4:10.077577
 const m=new T.InstancedMesh(new T.SphereGeometry(1,14,10),metal(0xffffff),n),d=new T.Object3D()
 m.frustumCulled=false;model.add(m)
 for(let j=0;j<n;j++)m.setColorAt(j,new T.Color(water?(j%3?silver:0xd94231):gold))
 let last=-1
 moves.push(x=>{if(x===last)return;last=x;const pos=x*max,i=Math.floor(pos),f=pos-i
 frames[i].forEach((a,j)=>{const b=frames[Math.min(max,i+1)][j];d.position.fromArray(a.map((u,k)=>{let delta=b[k]-u;return ((u+f*(delta-L*Math.round(delta/L))+L)%L/L-.5)*3.36}));d.scale.setScalar(water?(j%3?.064:.118):.133);d.updateMatrix();m.setMatrixAt(j,d.matrix)});m.instanceMatrix.needsUpdate=true})
 }else if(g===3){
 for(let j=0;j<22;j++){let o=mesh(box,j===0||j===21?gold:silver,0,0,0);moves.push(x=>{o.position.y=(j-10.5)*(.155+.032*x);o.scale.set(j%21?1-.06*x:1.37,.151+.032*x,.65-.036*x)})}
 }else if(g===6){
 ;[silver,0x25436f,0x355778,blue,gold].forEach((c,i)=>{let o=mesh(box,c,0,0,0);o.scale.set(3.2,[.12,.38,.12,.09,.04][i],2.4);moves.push(x=>o.position.y=[-.35,-.1,.15,.255,.32][i]+(i-2)*x*.52)})
 for(let j=-4;j<=4;j++){let grid=mesh(box,gold,j*.35,0,0);grid.scale.set(.032,.026,2.4);moves.push(x=>grid.position.y=.355+x*1.04)}
 }else if(g===2){
 for(let j=0;j<100;j++){let o=mesh(ball,blue,(j%5-2)*.69,(Math.floor(j/5)%5-2)*.69,(Math.floor(j/25)-1.5)*.69);o.scale.setScalar(.3);moves.push(x=>o.material.color.set(j<Math.round(x*100)?gold:blue))}
 }else{
 const diamond=g===0,near=id==='vesta',atoms=[]
 for(let i=0;i<=4;i++)for(let j=0;j<=4;j++)for(let k=0;k<=4;k++){
 const fcc=[i,j,k].every(c=>c%2===0)&&(i+j+k)%4===0,sub=[i,j,k].every(c=>c%2)&&(i+j+k)%4===3
 if(diamond?!(fcc||sub):near?((i-2)**2+(j-2)**2+(k-2)**2!==2&&!(i===2&&j===2&&k===2)):((i+j+k)%2||(!['ase'].includes(id)&&Math.max(i,j,k)>3)))continue
 let o=mesh(ball,diamond&&sub?blue:i+j+k===0?gold:silver,0,0,0),pos=new T.Vector3(i,j,k).subScalar(near||diamond||id==='ase'?2:1.5).multiplyScalar(.75)
 o.position.copy(pos);atoms.push(o)
 moves.push(x=>{o.scale.setScalar(diamond?.24:near?.365:.287*(i+j+k===0&&id!=='ase'?1-x:1));if(id==='ase')o.position.copy(pos).multiplyScalar((3.9+.2*x)/4);if(near)o.position.copy(pos).multiplyScalar(1+.26*x)})}
 if(diamond)atoms.forEach((o,i)=>atoms.slice(i+1).forEach(u=>{if(o.position.distanceTo(u.position)<1.4){const m=beam(o.position,u.position);moves.push(x=>m.scale.x=m.scale.z=.1+2.6*x)}}))
 }
 let dest=0,curr=0,raf,drag,over=false,visible=true,dirty=true
 function draw(){raf=0;if(!visible)return;let diff=dest-curr;curr=red||Math.abs(diff)<.001?dest:curr+.16*diff
 if(over&&!red&&!drag)model.rotation.y+=.005
 if(dirty||diff||over){moves.forEach(fn=>fn(curr));r.render(scene,cam);dirty=false}
 if(curr!==dest||over&&!red&&!drag)wake()}
 function wake(){if(!raf)raf=requestAnimationFrame(draw)}
 set=x=>{dest=x;dirty=true;wake()}
 let ro=new ResizeObserver(()=>{let w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;r.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();set(dest)});ro.observe(host)
 let io=new IntersectionObserver(([x])=>{visible=x.isIntersecting;if(visible)set(dest)});io.observe(host)
 canvas.onpointerenter=()=>{over=true;wake()};canvas.onpointerleave=()=>over=false
const controls=document.createElement('div');controls.className='row'
 for(let [symbol,action] of [['−',()=>cam.zoom=Math.max(.55,cam.zoom/1.15)],['+',()=>cam.zoom=Math.min(2.6,cam.zoom*1.15)],['↺',()=>{cam.zoom=1;model.rotation.set(.35,-.5,.02)}]]){
 const button=document.createElement('button');button.textContent=symbol;button.title=symbol==='↺'?t('Reset camera','ক্যামেরা আগের অবস্থায় নিন'):'Zoom '+symbol;button.onclick=()=>{action();cam.updateProjectionMatrix();set(dest)};controls.append(button)}
 host.after(controls)
 canvas.onpointerdown=e=>{drag=[e.clientX,e.clientY,model.rotation.x,model.rotation.y];canvas.setPointerCapture(e.pointerId)}
 canvas.onpointermove=e=>{if(drag){model.rotation.x=drag[2]+(e.clientY-drag[1])*.012;model.rotation.y=drag[3]+(e.clientX-drag[0])*.012;set(dest)}}
 canvas.onpointerup=canvas.onpointercancel=()=>{drag=null;wake()}
 canvas.tabIndex=0;canvas.setAttribute('aria-label',caption);canvas.onkeydown=e=>{if(e.key.startsWith('Arrow')){e.preventDefault();model.rotation['ArrowLeft,ArrowRight'.includes(e.key)?'y':'x']+=['ArrowUp','ArrowLeft'].includes(e.key)?-.12:.12;set(dest)}}
 q('p').textContent=t('Drag to rotate · slider changes the view. ','ঘোরাতে টানুন। স্লাইডার দিয়ে দৃশ্য বদলান। ')+(pull?t('Measured box strain applied to ideal sites. Stress comes from the run.','আদর্শ জালকে প্রসারণ দেখানো হয়েছে। পীড়ন সরাসরি রান থেকে নেওয়া।'):md?t('Recorded frames with interpolated motion.','রেকর্ড করা ফ্রেমের মধ্যবর্তী গতি আনুমানিক।'):t('Illustration only.','ধারণা বোঝানোর মডেল।'))
 update()
 return ()=>{visible=false;cancelAnimationFrame(raf);ro.disconnect();io.disconnect();scene.traverse(x=>{x.geometry?.dispose();x.material?.dispose();if(x.isInstancedMesh)x.dispose()});scene.environment.dispose();r.dispose();r.forceContextLoss()}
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
}
