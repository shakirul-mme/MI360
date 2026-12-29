(()=>{
'use strict';
const {sin,cos,PI,pow,sqrt,abs,exp,min,max,floor}=Math,tau=PI*2;
const clamp=x=>min(1,max(0,x)),phase=(t,a,b)=>clamp((t-a)/(b-a)),rnd=n=>{const a=sin(123.52*n+22)*45678;return a-floor(a)};
const white='#fff4df',mint='#79efdd',gold='#ffc282',navy='#10131e',hot='#ff8754';
const powder=new Image();
let texture,fracture;
function fragments(){
 const points=Array.from({length:390},(_,i)=>[81+rnd(i*3)*547,39+rnd(i*3+1)*214]);
 return points.map(([x,y],i)=>{
  let cell=[[80,36],[630,36],[630,294],[80,294]];
  for(const [a,b] of points){
   const dx=a-x,dy=b-y;if(dx*dx+dy*dy>8000||(!dx&&!dy))continue;
   const d=([u,v])=>(u-(a+x)/2)*dx+(v-(b+y)/2)*dy;
   const clipped=[];
   cell.forEach((P,j)=>{let Q=cell[(j+1)%cell.length],l=d(P),r=d(Q);
    if(l<=0)clipped.push(P);
    if((l<=0)!==(r<=0))clipped.push([P[0]+(Q[0]-P[0])*l/(l-r),P[1]+(Q[1]-P[1])*l/(l-r)])
   });cell=clipped
  }
  return {cell,d:Math.hypot(x-342,y-163)+rnd(i)*16}
 }).sort((a,b)=>a.d-b.d)
}

function grain(){
 if(texture)return texture;
 const c=document.createElement('canvas');c.width=512;c.height=512;
 const ctx=c.getContext('2d'),a=ctx.createImageData(512,512);
 for(let i=0;i<a.data.length;i+=4){a.data[i]=a.data[i+1]=a.data[i+2]=255*Math.random();a.data[i+3]=14}
 ctx.putImageData(a,0,0);return texture=c
}
function scene(canvas,id,t,mode=0,tilt=0){
 const c=canvas.getContext('2d',{alpha:false}),w=canvas.width/720;
 c.setTransform(w,0,0,w,0,0);c.clearRect(0,0,720,360);
 const each=(n,f)=>{for(let i=0;i<n;i++)f(i)};
 function grad(g,s){s.forEach((col,i)=>g.addColorStop(i/(s.length-1),col));return g}
 const linear=(x,y,X,Y,...s)=>grad(c.createLinearGradient(x,y,X,Y),s);
 const radial=(x,y,r,...s)=>grad(c.createRadialGradient(x,y,0,x,y,r),s);
 function paint(f,stroke,l=1){if(f){c.fillStyle=f;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=l;c.stroke()}}
 function rect(x,y,a,b,f,r=0,s){c.beginPath();c.roundRect(x,y,a,b,r);paint(f,s)}
 function oval(x,y,a,b,f,s,l=1,ang=0){c.beginPath();c.ellipse(x,y,max(.001,a),max(.001,b),ang,0,tau);paint(f,s,l)}
 function poly(p,f,s,l=1){c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));if(f)c.closePath();paint(f,s,l)}
 const line=(x,y,a,b,s,l)=>poly([[x,y],[a,b]],null,s,l);
 const steel=(x,y,X,Y)=>linear(x,y,X,Y,'#404557','#b7c1ca','#fff3dd','#8c959f','#505668','#252433','#84919a');
 function glow(x,y,r,col){oval(x,y,r,r,radial(x,y,r,col,col.slice(0,7)+'00'))}
 function ball(x,y,r,color){oval(x+1,y+r*.3,r,r,'#0006');oval(x,y,r,r,radial(x-r*.35,y-r*.42,1.6*r,'#fffdeb',color,'#151323'));oval(x-r*.33,y-r*.44,.18*r,.12*r,'#fff9')}
 function text(x,y,s,color=white,size=17,align='center'){c.textAlign=align;c.font='500 '+size+'px system-ui,sans-serif';c.fillStyle=color;c.fillText(s.split('|')[document.documentElement.lang==='bn'?1:0]||s.split('|')[0],x,y)}
 function arrow(x,y,X,Y,col){let a=Math.atan2(Y-y,X-x);line(x,y,X,Y,col,2);poly([[X,Y],[X-10*cos(a-.45),Y-10*sin(a-.45)],[X-10*cos(a+.45),Y-10*sin(a+.45)]],col)}
 function spark(x,y,i,scale){let u=(t*6+rnd(i))%1,v=(rnd(i+99)-.5)*scale*2.6,h=scale*(.3+rnd(i*7));const p=q=>[x+q*v,y-2.8*q*h+q*q*scale*2.7];line(...p(u),...p(u+.045),i%3?'#ffb45b':'#fff8c3',1.6)}
 rect(0,0,720,360,radial(320,180,440,'#343242','#171724','#0a0b12'));
 c.lineJoin='round';c.lineCap='round';
 if(id===111){
  const r=13*sqrt(t/PI),dx=242,dy=-83;
  const face=[[70,125],[382,125],[382,281],[70,281]];
  const back=face.map(([x,y])=>[x+dx,y+dy]);
  poly(back,'#214853','#92f5e4');
  poly([face[1],back[1],back[2],face[2]],'#205861','#87e0dc');
  for(let j=0;j<12;j++)for(let i=0;i<24;i++){
   let x=76.5+13*i,y=131.5+j*13;
   if(r>.1){line(x,y,x+dx,y+dy,linear(x-r*.33,y-r,x+r*.33,y+r,'#1b525a','#eeffff','#48bcbf','#153d4c'),2*r)}
  }
  poly([face[0],back[0],back[1],face[1]],linear(80,130,75,38,'#5aabaa77','#e5ffff55','#2d959788'),'#d0ffffbb');
  poly([face[1],back[1],back[2],face[2]],'#12485c77','#85d8df88');
  poly(face,linear(75,120,311,270,'#36636b','#183b47','#235a61'),'#b2ffea');
  if(r>.1)each(288,i=>{let x=76.5+i%24*13,y=131.5+13*floor(i/24);oval(x,y,r,r,radial(x-2,y-2,9,'#fffef5','#94e6eb','#408797'))});
  arrow(410,302,643,222,gold);text(534,293,'E₁',gold,23);text(213,324,'Vf   '+Math.round(100*t)+'%',mint,21)
 }
 if(id===225){
  const core=114+475*t;
  each(11,j=>{
   const y=44+j*27,upper=j<5;
   each(21,i=>{
    const x=76+i*28;
    const slip=1/(1+exp((x-core)/(25+abs(y-179)*.24)));
    const X=x+(upper?28*slip:0),Y=y+(upper?-1:1)*8*exp(-((x-core)**2)/1500)*exp(-abs(y-179)/60);
    
    ball(X,Y,12,upper?'#76c9df':'#e2a776')
   })
  });
  glow(core,166,47,'#ff885a99');line(64,166,662,166,'#ffce8588',1.2);
  arrow(115,17,287,17,mint);arrow(596,335,433,335,gold);
  text(363,343,'Slip|স্লিপ',white)
 }
 if(id===311){
  const fill=phase(t,0,.52),cool=phase(t,.48,1);
  rect(104,81,512,224,linear(0,80,0,300,'#b49771','#6a4c3d','#42302b'),10);
  each(4200,i=>oval(106+507*rnd(i),83+220*rnd(i+22),.4+rnd(i+35)*1.2,.85,i%2?'#29181273':'#ffdfad5a'));
  const cavity=[[151,79],[196,79],[196,231],[245,231],[245,129],[445,129],[445,80],[510,80],[510,263],[149,263]];
  poly(cavity,'#160e13','#37292c',5);c.save();c.clip();
  rect(145,263-156*fill,374,160,linear(0,108,0,255,'#ff8e2c','#ffdb59','#fb591b','#9e2715'));
  if(t<.51){rect(156,78,30,184,fire(156,30));glow(171,244,60,'#ffbf5d')}
  c.save();c.globalAlpha=cool;poly(cavity,steel(0,116,0,255));c.restore();
  if(cool>0){let h=81*cool;poly([[446,106],[510,106],[486,110+h*.8],[474,110+h],[460,110+h*.4]],'#281719')}
  c.restore();
  if(t<.51){poly([[96,25],[167,34],[157,53],[87,48]],steel(0,25,0,50));rect(157,39,27,43,fire(157,27));glow(175,71,63,'#ff8a2377')}
  text(475,60,'Riser|রাইজার',gold);text(360,336,t<.5?'Filling|ছাঁচ পূরণ':cool<.85?'Solidifying|জমাট বাঁধছে':'Shrinkage in riser|রাইজারে সংকোচন গহ্বর')
 }
 function fire(x,d){return linear(x,0,x+d,0,'#fc6925','#fff6a3','#ffa131','#de370a')}
 if(id===313){
  const seeds=Array.from({length:15},(_,i)=>[97+116*(i%5)+44*rnd(i),71+85*floor(i/5)+21*rnd(i+9),(i===1||i===8||i===10||i===12)?0:rnd(i+3)*tau-PI]);
  rect(52,40,616,272,steel(0,40,0,310),15);
  for(let j=0;j<15;j++)for(let i=0;i<36;i++){
   const x=80+16*i,y=63+16*j;
   let best=Infinity,k=0;seeds.forEach(([X,Y,a],n)=>{let d=(x-X)**2+(y-Y)**2+(a?48500*t*t:0);if(d<best){best=d;k=n}});
   const a=seeds[k][2]*(1-t*t);
   const color=a===0?mint:gold;oval(x,y,8.2,8.2,a===0?'#18444f':'#56363d');
   line(x-5*cos(a),y-5*sin(a),x+4*cos(a),y+4*sin(a),color,1.7);oval(x+5*cos(a),y+5*sin(a),2.1,2.1,color)
  }
  arrow(72,334,100+526*t,334,mint);text(360,27,'Magnetic field →|চৌম্বক ক্ষেত্র →')
 }
 if(id===317){
  const p=phase(t,.28,.98),x=342,y=163;
  rect(76,33,557,267,linear(76,28,602,320,'#9dbeca','#233341','#526e7b','#17292f'),9,'#dcfaff');
  rect(85,42,539,249,linear(85,45,560,296,'#35454c','#192931','#73969d','#263c49'),5,'#bce5e3');
  c.save();c.clip();
  each(4,i=>line(220+i*87,32,25+i*87,301,'#f3ffff17',32));
  if(t<.29){glow(x,y,26+22*t,'#ffffff88');ball(x,y,11+14*(1-t/.29),'#838994')}
  if(p>0){
   if(mode){
    fracture??=fragments();
    for(const {cell,d} of fracture){if(d>p*365)break;poly(cell,'rgba(207,242,255,'+(rnd(d)*.24)+')','#cfebfbaa',.94)}
   }
   const n=mode?9:14;
   each(n,i=>{let a=tau*(i+rnd(i)*.7)/n,r=0,X=x,Y=y;
    each(23,j=>{let d=min(410*p,18*(j+1));if(d<=r)return;
     const q=a+(rnd(i*31+j)-.5)*.055;
     const u=x+d*cos(q),v=y+d*sin(q);line(X,Y,u,v,'#dcffffc9',.8);
     if(!mode&&rnd(i+j)>.86)line(u,v,x+d*cos(a+tau/n),y+d*sin(a+tau/n),'#e1ffffaa',.75);
     X=u;Y=v;r=d
    })
   })
  } c.restore();text(357,334,mode?'Tempered glass|টেম্পার্ড কাচ':'Annealed glass|অ্যানিলড কাচ',mint)
 }
 if(id===325){
  const h=65+106*t;
  poly([[227,32],[270,32],[202,132],[221,260],[297,299],[424,299],[500,260],[519,132],[450,32],[493,32],[563,127],[540,279],[437,337],[286,337],[181,279],[158,127]],steel(160,0,537,0),'#efc49c',3);
  poly([[264,38],[215,135],[230,252],[295,288],[425,288],[488,252],[505,135],[454,38]],'#251b1b','#c58158',9);
  rect(346,0,28,h,steel(346,0,374,0));
  each(3,i=>line(360,h,350+(i-1)*38,225,'#bceaffb0',7));
  poly([[228,205],[492,205],[483,251],[423,284],[296,284],[236,249]],linear(0,205,0,290,'#fff583','#ff6c17','#9a2715'));
  each(62,i=>oval(242+i*3.84,202+7*wave(i),5,8+rnd(i)*7,i%2?'#f69427':'#88412c'));
  each(38,i=>{const f=(t*3+rnd(i))%1;oval(360+113*sin(i*8)*f,203-173*f,4+11*f,6+17*f,'#ffb05622')});
  glow(360,204,127,'#ff962faa');c.save();rect(233,7,254,204,null);c.clip();each(70,i=>spark(360,203,i,99));c.restore();text(300,39,'O₂',mint,21);text(98,171,'CO ↑',gold);text(601,211,'Slag|স্ল্যাগ',gold);text(360,263,'Fe',navy,21)
 }
 function wave(i){return sin(29*t+i*7)}
 if(id===327){
  const lost=t*38;
  rect(66,155,588,147,linear(0,155,0,302,'#294e65','#132534'),10,'#79adbf');
  poly([[188,147],[188,48],[528,48],[528,146]],null,'#cea579',6);
  rect(147,109,82,166,steel(147,0,229,0),4);rect(487,109,82,166,linear(487,0,569,0,'#79321d','#ffbf8a','#ae5734'),4);
  rect(146,155,lost,121,'#1f3747');rect(230-lost,155,lost,121,'#1f3747');
  each(190,i=>{let f=(rnd(i)+t)%1;oval(188+(i%2?-1:1)*(41-lost+38*f),160+rnd(i+24)*115,1.7,1.7,'#8deadaaa')});
  each(32,i=>{let f=(rnd(i)+t*2)%1;oval(528+sin(i*31)*(44+21*f),274-f*113,1+f*3,1+f*3,null,'#bcfafa77')});
  each(10,i=>{let d=(i/10+t*2)%1*464;ball(188+clamp((d-62)/340)*340,48+max(0,62-d,d-402),4,mint)});
  text(157,98,'Fe');text(557,98,'Cu');text(358,31,'e⁻ →',mint);text(188,333,'Fe → Fe²⁺ + 2e⁻',gold);text(528,333,'2H⁺ + 2e⁻ → H₂',mint)
 }
 if(id===411){
  const zoom=1+4*t,focus=mode/100,blur=abs(.52-focus)*16;
  c.save();rect(21,18,678,324,'#101014',14);c.clip();
  if(powder.naturalWidth){
   c.filter='blur('+blur*w+'px)';c.drawImage(powder,360-365*zoom,180-243*zoom,730*zoom,486*zoom);c.filter='none'
  }else if(!powder.src){powder.onload=()=>canvas.isConnected&&canvas.redraw992?.();powder.src='assets/v992/powder.webp'}
  rect(0,0,720,360,radial(360,180,390,'#00000000','#010310ad'));
  line(22,22+310*((2*t)%1),698,22+310*((2*t)%1),'#faffff44',2);
  rect(21,294,678,48,'#0d1014db');text(120,325,'SEM   ·   '+zoom.toFixed(1)+'×',white,19);text(508,325,'Simulated surface|কৃত্রিম নমুনা',mint);
  c.restore();each(4,i=>{let x=i%2?385:335,y=i<2?155:205;line(x,y,x+(i%2?-12:12),y,white,1.2);line(x,y,x,y+(i<2?12:-12),white,1.2)})
 }
 if(id===413){
  const x=105+500*t;
  rect(40,86,640,220,steel(0,86,0,306),8);
  each(530,i=>line(43,89+rnd(i)*215,677,89+rnd(i)*215,i%3?'#11101f12':'#fff2cd11',.6));
  rect(40,192,640,14,'#261f2a');
  const haz=linear(0,141,0,257,'#23213400','#245090a6','#b67629','#e16829','#b67629','#245090a6','#23213400');
  rect(80,141,x-65,116,haz,18);
  for(let i=87;i<x;i+=8)oval(i,199,19,20+2*sin(i),steel(i-19,192,i+19,206),'#36242b');
  glow(x,199,111,'#ff5c30db');oval(x,199,42,25,fire(x-42,84));
  c.save();c.translate(x,194);c.rotate(.31);
  rect(-30,-246,60,119,steel(-30,0,30,0));rect(-25,-140,50,97,linear(-25,0,25,0,'#5a2819','#eca16d','#fff2dd','#9c4b23','#311e1b'),5);
  each(4,i=>rect(-26,-124+i*5,52,2,'#2213159a'));rect(-4,-44,8,40,'#fac08b');c.restore();
  c.save();rect(0,0,720,305,null);c.clip();each(54,i=>spark(x,190,i,139));c.restore();glow(x,179,83,'#45bbffb0');glow(x,188,38,'#f4ffff');oval(x,189,10,16,'#fff');
  text(360,338,'Weld bead   ·   Heat-affected zone   ·   Base metal|জোড়   ·   তাপপ্রভাবিত অঞ্চল   ·   মূল ধাতু')
 }
 if(id===461){
  const enough=!mode;
  glow(72,45,99,'#ffbc4099');
  poly([[80,144],[161,95],[632,95],[551,144]],linear(80,144,520,95,'#112960','#4788c1','#163477'),'#9ebfff');
  each(21,i=>line(85+i*23,142,161+i*23,96,'#c9e8fbbb',1.3));
  rect(80,144,471,49,linear(0,144,0,193,'#589ed0','#203c6b'));
  rect(80,193,471,87,linear(0,193,0,280,'#ac5b67','#613343'));
  poly([[551,144],[632,95],[632,231],[551,280]],'#222d4a');line(80,193,551,193,white,2);
  rect(80,280,471,8,steel(0,280,0,288));text(101,176,'n');text(101,250,'p');
  each(5,i=>{
   const X=162+i*80,u=(t*2+i*.19)%1;
   if(u<.48||!enough){
    const f=u/.48,x=X-83+83*f,y=12+176*f;
    if(y>305)return;const color=enough?'#9ce5ff':'#f34224';glow(x,y,23,color);line(x-19,y-39,x,y,color,3);ball(x,y,4,color)
   }else{let f=(u-.48)/.52;ball(X,190-f*45,6,mint);oval(X,200+f*75,6,6,null,gold,2)}
  });
  text(360,322,enough?'hν ≥ Eɡ    ·    e⁻ / h⁺':'hν < Eɡ',enough?mint:hot,21)
 }
 if(id===463){
  const cell=radial(514,120,258,'#bd6981','#773b64','#3b244e');
  oval(612,180,224,231,cell,'#dd96ab',9);
  each(114,i=>{let a=2.26+i*.0155;ball(612+225*cos(a),180+231*sin(a),5,'#cf7295')});
  oval(623,177,66,93,radial(598,144,111,'#aa83b0','#522456','#321b42'),'#e2a6dd66');
  each(144,i=>{let x=rnd(i)*700,y=rnd(i+374)*360;oval(x,y,1+3*rnd(i+19),2,'#ffc7dc33')});
  each(21,i=>{let a=i*.79,x=121+112*cos(a),y=185+67*sin(a);oval(x,y,27,13,'#93284245',null,1,a)});
  const f=phase(t,0,.55),collapse=phase(t,.68,1),x=80+247*f,y=170+25*sin(t*11)*(1-f);
  each(3,i=>{const Y=143+i*27;poly([[395,Y],[378,Y],[371,Y-6]],null,mint,4);line(378,Y,371,Y+6,mint,4)});
  c.save();c.globalAlpha=1-collapse*.8;
  ball(x,y,42,'#347c94');
  each(24,i=>{let a=i*tau/24;line(x+39*cos(a),y+39*sin(a),x+47*cos(a),y+47*sin(a),gold,2);ball(x+46*cos(a),y+46*sin(a),3,gold)});c.restore();
  each(17,i=>{let a=i*2.4;ball(x+sqrt(i)*6*cos(a)+collapse*(156+44*cos(i)),y+sqrt(i)*6*sin(a)+collapse*52*sin(i*4),4.3,'#ffd062')});
  text(183,315,t<.55?'Approach|কাছে আসা':t<.68?'Binding|সংযুক্তি':'Cargo delivery|ওষুধ সরবরাহ',mint)
 }
 c.fillStyle=c.createPattern(grain(),'repeat');c.fillRect(0,0,720,360)
}
window.studio992=scene;
})();
