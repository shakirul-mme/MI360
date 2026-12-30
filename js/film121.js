(()=>{
const hero=document.querySelector('.hero-section'),button=hero?.querySelector('.button-primary')
if(!button)return
const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const path=d=>'<path d="'+d+'"/>',circle=(x,y,r)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'"/>'
const ring=(x,y,r)=>circle(x,y,r)+circle(x,y,r*.72)+circle(x,y,r*.22)
const box=(x,y,w,h,r=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'"/>'
const group=(t,g)=>'<g transform="'+t+'">'+g+'</g>'
const mirror=g=>g+group('translate(144 0) scale(-1 1)',g)
const spokes=(x,y,r,n)=>repeat(n,i=>group('rotate('+360*i/n+' '+x+' '+y+')',path('M'+x+' '+y+'v-'+r)))
const light=g=>'<g fill="url(#sheen)" stroke="#ffdfa4">'+g+'</g>'
const fine=g=>'<g stroke-width=".58" stroke="#f5cc8e">'+g+'</g>'
const shade=g=>'<g fill="#211019">'+g+'</g>'
const mobile=box(0,0,42,78,7)+box(2,2,38,74,6)+path('M-1 13v7m0 3v10m0 3v7M43 20v15')
const lens=(x,y)=>ring(x,y,5)+light(circle(x-1,y-1,1))
const wheel=x=>shade(ring(x,63,12))+fine(circle(x,63,8)+spokes(x,63,8,10))
const solar=box(0,0,44,27)+repeat(6,i=>repeat(3,j=>box(.6+i*7.23,.5+j*8.94,6.3,8,1)))+fine(repeat(6,i=>path('M'+(3.7+i*7.23)+' 0v27')))
const lattice=()=>{
const nodes=[[32,30],[87,30],[87,85],[32,85],[57,10],[112,10],[112,65],[57,65]]
const line=(a,b)=>'M'+nodes[a]+'L'+nodes[b]
return path([[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[0,4],[1,5],[2,6]].map(v=>line(...v)).join(''))+
'<g stroke-dasharray="2 2">'+path(line(7,3)+line(7,4)+line(7,6))+'</g>'+
nodes.map(([x,y])=>'<g fill="url(#sphere)">'+circle(x,y,6.9)+'</g>').join('')
}
const graphene=()=>{
 const nodes=new Map(),lines=new Set(),r=13,h=Math.sqrt(3)*r
 for(let i=0;i<5;i++)for(let j=0;j<3;j++){
 let v=Array.from({length:6},(_,k)=>[33+i*r*1.5+r*Math.cos(k*Math.PI/3),48+h*(j-1.25+(i%2)/2)+r*Math.sin(k*Math.PI/3)].map(t=>t.toFixed(2)).join(','))
 v.forEach((a,k)=>{nodes.set(a,1);lines.add([a,v[(k+1)%6]].sort().join('L'))})}
 return group('translate(14.4 9.6) scale(.8)',path([...lines].map(x=>'M'+x).join(''))+light([...nodes.keys()].map(a=>circle(...a.split(','),2.25)).join('')))
}
const frames=[
group('translate(26 13) rotate(-9 21 39)',mobile+box(5,6,24,24,6)+lens(12,13)+lens(22,21)+lens(12,24)+circle(22,11,2)+fine(path('M7 61L24 44M7 66L34 39')))+group('translate(74 6) rotate(9 21 39)',shade(mobile)+light(box(15,5,13,3,2))+fine(repeat(6,i=>path('M3 '+(23+i*6)+'Q20 '+(54+i*4)+' 39 '+(18+i*7))))+path('M14 73H28')),
group('rotate(32 72 48)',mirror(path('M72 4Q65 11 65 23V71L63 77H72M65 30H72M65 64H72M65 47L60 34L56 47V77L55 81H65M56 51H65M56 72H65M65 20H72')+fine(path('M68 29V62M58 50V70M60 50V70M62 50V70M68 14L72 7M67 25H72M67 58H72'))+light(path('M65 51V64L60 69V57Z')))+light(path('M67 79L72 94L77 79M57 83L60 90L63 83M81 83L84 90L87 83'))),
path('M7 61L10 50Q13 46 37 43L58 31Q63 27 82 28Q93 28 109 38L127 42L132 46L134 63L120 67H17L7 64ZM45 43L60 33Q65 30 74 31V43ZM78 31Q89 30 106 42L78 43Z')+fine(path('M39 45L36 52L44 62H91L106 43M76 44L75 62M42 47L125 44M44 59Q75 60 97 51M64 49H70M91 49H97M16 60H9M126 60H133M11 54L25 52L29 48H14M121 45L131 47V51L123 50Z'))+light(path('M43 42Q40 37 48 39L52 43Z'))+wheel(30)+wheel(113)+path('M7 78H136'),
mirror(path('M72 4Q66 7 66 18V37L20 60L17 55L17 70L66 57Q66 72 69 78L52 87V92L72 87')+light(box(39,40,10,21,4))+path('M39 45H49M39 55H49M67 14L72 11V15L67 17Z')+fine(path('M22 64L37 57M50 51L65 43M23 69L23 63M32 67V60M53 60V50M62 58L61 46M54 89L69 83M70 71L72 85')+repeat(13,i=>circle(68,21+i*3.6,.52)))),
path('M67 47V79L43 88H96L78 79V49ZM56 77L34 86M98 76L113 85M28 89H118')+group('matrix(1.14 0 -.44 1 34 15)',solar+group('translate(46 0)',solar)+group('translate(0 29)',solar)+group('translate(46 29)',solar)),
path('M10 27L27 44L63 46Q80 30 106 41Q123 47 132 61Q135 68 113 69L84 68L66 58L19 50L8 54L16 44ZM87 39V28H94V39M33 27L91 25L141 28L92 29ZM78 66L74 76H118L112 69M59 76H124L131 72')+light(path('M101 43Q116 46 125 58L104 57ZM83 45H98V57H83Z'))+fine(path('M81 43H100V66H81ZM87 62H93M70 49H78V56H70ZM69 42L76 37H86M20 46L63 51'))+circle(18,42,11)+spokes(18,42,11,4),
group('rotate(-19 72 48)',path('M21 47H125M72 25V6M57 12Q72 35 87 12ZM62 67L58 79H86L82 67M64 12L72 6L80 12')+group('translate(7 34)',solar)+group('translate(93 34)',solar)+shade(box(53,27,38,40,4))+box(58,32,28,30)+ring(72,47,10)+fine(repeat(5,i=>path('M60 '+(69+i*2)+'H84')))),
shade(path('M6 45L29 40L39 41L45 37L52 34H73L76 30H80V36H97L104 39H121V34L125 33V40H138V45H101L98 49H74Q76 61 87 70L77 76Q65 65 63 50H59Q59 59 49 55L45 66L37 63L42 50L34 48L12 60L6 59ZM50 50L49 54L56 54L57 50Z'))+fine(path('M9 46L12 59M12 48L31 43L35 46L14 55M44 41H72V48H44ZM53 38H69M80 39H98V46H80ZM79 43H97M68 52Q70 63 81 71M71 51Q74 63 84 69M41 62L45 52M104 42H136'))+repeat(5,i=>circle(47+i*5,44,.7)),
path('M6 55L106 55L115 50H138L119 75H24ZM15 54V36H24V25H42V55M32 25V12M20 19H45M13 63H128M22 71H122')+repeat(4,i=>box(45+17*i,42,16,12)+box(45+17*i,29,16,12)+fine(repeat(4,j=>path('M'+(47+17*i+j*4)+' 30V54'))))+repeat(9,i=>circle(27+i*10,59,1))+path('M6 80q6-5 12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0'),
circle(72,48,38)+light(path('M72 31L89 43L82 62H62L55 43ZM59 12L72 17L85 12Q72 8 59 12M104 27L103 37L110 49M92 74L103 70L82 84ZM52 74L41 70L61 84ZM41 37L40 27L34 49Z'))+path('M72 31V17M89 43L103 37M82 62L92 74M62 62L52 74M55 43L41 37')+fine(circle(72,48,36)),
lattice(),graphene(),
circle(72,48,43)+circle(72,48,39)+circle(72,48,37)+'<g class="rot125">'+repeat(18,i=>group('rotate('+i*360/18+' 72 48)',light(path('M72 39Q86 26 77 12L83 13Q92 29 76 40Z'))))+shade(ring(72,48,10))+path('M72 48q3 3 4 0t-6 -5')+'</g>',
repeat(3,i=>group('translate('+i*31+' 0)',box(27,21,26,59,4)+box(33,16,14,5,2)+box(29,25,22,51,3)+fine(repeat(9,j=>box(31,29+j*5,18,3)))+path('M27 71H53M27 24H53'))),
box(40,16,64,64,4)+box(44,20,56,56)+light(box(50,26,44,44))+shade(box(56,32,20,20)+box(79,32,9,32))+fine(repeat(6,i=>path('M57 '+(55+i*2)+'H75M81 '+(34+i*5)+'H86')))+repeat(4,i=>group('rotate('+i*90+' 72 48)',repeat(11,j=>path('M'+(47+j*5)+' 16V8')))),
path('M69 39L64 91H80L75 39M68 60H76M66 78H78M30 92H114')+repeat(3,i=>group('rotate('+120*i+' 72 39)',light(path('M72 39Q59 26 72 3L75 34Z'))+fine(path('M71 31L72 6'))))+shade(ring(72,39,6))
]
const film=document.createElement('div')
film.className='film121';film.setAttribute('aria-hidden','true')
const cells=frames.map((g,i)=>'<div><svg viewBox="0 0 144 96" fill="none" stroke="#f6d29e" stroke-width="1.22" stroke-linecap="round" stroke-linejoin="round"><defs><linearGradient id="sheen'+i+'" x2=".28" y2="1"><stop stop-color="#986733"/><stop offset=".4" stop-color="#ffedbb"/><stop offset="1" stop-color="#b57e45"/></linearGradient><radialGradient id="sphere'+i+'" cx=".32" cy=".25" r=".8"><stop stop-color="#fff5d6"/><stop offset=".5" stop-color="#dfb775"/><stop offset="1" stop-color="#825125"/></radialGradient></defs>'+g.replaceAll('#sheen','#sheen'+i).replaceAll('#sphere','#sphere'+i)+'</svg></div>').join('')
film.innerHTML='<div class="reel121"><section>'+cells+'</section></div>'
const reel=film.firstChild
const copy=reel.firstChild.cloneNode(true)
copy.innerHTML=copy.innerHTML.replace(/(sheen|sphere)([0-9]+)/g,'$1B$2')
reel.append(copy);hero.append(film)
new ResizeObserver(()=>film.style.setProperty('--fw',button.offsetWidth*.7+'px')).observe(button)
let speed=1
function accelerate(value){speed=value;reel.getAnimations().forEach(a=>a.updatePlaybackRate(value))}
film.onpointerenter=e=>{if(e.pointerType!=='touch')accelerate(2)}
film.onpointerleave=()=>accelerate(1)
reel.onanimationstart=()=>accelerate(speed)
new IntersectionObserver(([entry])=>reel.style.animationPlayState=entry.isIntersecting?'running':'paused').observe(hero)
})()
;(()=>{
const m=matchMedia('(max-width:759px)'),f=document.querySelector('.film121')
function place(){if(m.matches)document.querySelector('.hero-content .eyebrow').before(f);else document.querySelector('.hero-section').append(f)}
place();m.addEventListener('change',place)
})()
