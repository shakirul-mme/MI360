/* MI360_PAGE_ENTRY_NAVIGATION_V84
   One-time same-tab page-entry reveal. Only page titles and their decorative
   title frames are animated here. Body copy, research questions and controls
   are deliberately excluded.
*/
(()=>{
  const KEY='mi360:page-entry:v84';
  const root=document.documentElement;
  const current=location.pathname+location.search;
  let entered=false;
  try{
    const raw=sessionStorage.getItem(KEY);
    sessionStorage.removeItem(KEY);
    if(raw){
      const state=JSON.parse(raw);
      entered=state&&state.to===current&&state.from!==current&&
        Number.isFinite(state.at)&&(Date.now()-state.at)<15000;
    }
  }catch(_){entered=false;}
  // Referrer fallback covers storage-restricted environments, but not reloads.
  if(!entered){
    try{
      const nav=performance.getEntriesByType?.('navigation')?.[0];
      const ref=document.referrer?new URL(document.referrer):null;
      entered=Boolean(ref&&ref.origin===location.origin&&ref.pathname!==location.pathname&&nav?.type!=='reload'&&nav?.type!=='back_forward');
    }catch(_){entered=false;}
  }
  window.MI360_PAGE_ENTRY=Boolean(entered);
  document.addEventListener('click',event=>{
    if(event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
    const link=event.target?.closest?.('a[href]');
    if(!link||link.hasAttribute('download')||link.getAttribute('target')&&link.getAttribute('target').toLowerCase()!=='_self')return;
    let next;
    try{next=new URL(link.href,location.href);}catch(_){return;}
    if(next.origin!==location.origin||!/^https?:$/.test(next.protocol))return;
    const destination=next.pathname+next.search;
    if(destination===current||!(/\.html?$/i.test(next.pathname)))return;
    try{sessionStorage.setItem(KEY,JSON.stringify({from:current,to:destination,at:Date.now()}));}catch(_){/* same-origin referrer is the fallback */}
  },true);
})();
(() => {
  'use strict';
  const doc = document, root = doc.documentElement, header = doc.querySelector('.site-header');
  const menu=doc.getElementById('menuToggle'), panel=doc.getElementById('mobileNav');
  const lang=header.querySelector('.language-toggle');
  const isApp = location.hostname === 'appassets.androidplatform.net';
  if (isApp) doc.querySelector('.mi-apk')?.remove();
  // Each page visit rechecks replaceable PNGs. The service worker stores one offline copy per path.
  if (!isApp && /^https?:$/.test(location.protocol)) {
    const revision=Date.now();
    doc.querySelectorAll('main img[title][src^="assets/"]').forEach(img=>{
      if(img.matches("#creatorPhoto,.thanks-portrait"))return;
      img.src=img.getAttribute('src').split('?')[0]+'?v='+revision;
    });
  }
  const labels=()=>{
    const bn=root.lang==='bn';
    doc.getElementById('welcomeScreen')?.setAttribute('aria-label',bn?'ম্যাটেরিয়ালস ইনফিনিটিতে স্বাগতম':'Welcome to Materials Infinity');
    doc.querySelector('.back-to-top')?.setAttribute('aria-label',bn?'পাতার শুরুতে ফিরুন':'Back to top');
    header.querySelector('.brand')?.setAttribute('aria-label',bn?'ম্যাটেরিয়ালস ইনফিনিটি হোম':'Materials Infinity home');
    doc.querySelector('[data-model="book"]')?.setAttribute('aria-label',bn?'এমএমই বইটি আবার খুলুন':'Replay the MME book');
    lang.setAttribute('aria-checked',String(bn));
    lang.setAttribute('aria-label',bn?'বাংলা ভাষা':'Bengali language');
    lang.title=bn?'Switch to English':'বাংলায় দেখুন';
    menu.setAttribute('aria-label',panel.classList.contains('open')?(bn?'মেনু বন্ধ করুন':'Close menu'):(bn?'মেনু খুলুন':'Open menu'));
    panel.setAttribute('aria-label',bn?'মেনু':'Menu');
    header.querySelector('nav').setAttribute('aria-label',bn?'প্রধান নেভিগেশন':'Main navigation');
    doc.querySelectorAll('[data-translation]').forEach(el=>{
      if(el.dataset.painted!==root.lang){el.innerHTML=bn?el.dataset.translation:el.dataset.original;el.dataset.painted=root.lang;}
    });
  };
  function setMenu(open) {
    panel.classList.toggle('open',open);
    menu.setAttribute('aria-expanded',String(open));
    if(open) panel.scrollTop=0;
    labels();
  }
  menu.addEventListener('click',()=>setMenu(!panel.classList.contains('open')));
  doc.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&panel.classList.contains('open')) {setMenu(false);menu.focus();}
  });
  doc.addEventListener('click',e=>{
    if(panel.classList.contains('open')&&(!header.contains(e.target)||e.target.closest('a'))) setMenu(false);
    if(e.target.closest('a[href="#miWorksheet"]')){e.preventDefault();doc.getElementById('miWorksheet')?.showModal();}
  });
  doc.addEventListener('focusin',e=>{
    if(panel.classList.contains('open')&&!header.contains(e.target))setMenu(false);
  });
  window.addEventListener('resize',()=>{if(panel.classList.contains('open')&&!menu.offsetWidth)setMenu(false);});
  const portal=doc.querySelector('#portalSection');
  function localize(el,bn) { if(el?.querySelector(":scope > .rm-en + .rm-bn"))return; if(el){el.dataset.original=el.innerHTML;el.dataset.translation=bn;} }
  localize(doc.querySelector('a.skip-link'),'মূল লেখায় যান');
  doc.querySelectorAll('[data-mi-label]').forEach(el=>localize(el,el.dataset.miLabel));
  if(portal) {
    localize(portal.querySelector('h2'),'এগোনোর <em>পথ বেছে নিন</em>');
    localize(portal.querySelector('.section-kicker'),'ম্যাটেরিয়ালস সায়েন্সের জগৎ ঘুরে দেখুন');
    localize(portal.querySelector('.section-heading p'),'একটি কোর্স, একটি প্রশ্ন কিংবা হাতে-কলমে কোনো পরীক্ষা দিয়ে শুরু করুন।');
    const cards=[["৮-টার্মের রোডম্যাপ", "পরমাণুর গঠন থেকে শুরু করে বাস্তব পণ্যের জন্য ম্যাটেরিয়ালসের নকশা পর্যন্ত আট টার্মে কী কী পড়বেন, দেখে নিন।", "দেখুন"], ["ম্যাটেরিয়ালস প্রভাব", "জেট ইঞ্জিন, সেতু আর চিকিৎসায় ব্যবহৃত ইমপ্ল্যান্টে কেন ভিন্ন ম্যাটেরিয়ালস লাগে, উদাহরণসহ দেখুন।", "দেখুন"], ["রিসার্চ এরিনা", "ম্যাটেরিয়ালস নিয়ে কৌতূহল থেকে গবেষণার বিষয় বাছুন। শিখুন কীভাবে গবেষণাপত্র পড়তে হয়।", "দেখুন"], ["কম্পিউটেশনাল হাব", "কম্পিউটার মডেল দিয়ে পরমাণু ও যন্ত্রাংশের আচরণ কীভাবে অনুমান করা যায়, জানুন।", "দেখুন"], ["যন্ত্রপাতি ও ল্যাব ডিকোডার", "কোন যন্ত্রে কী মাপা হয় আর পরীক্ষার ফল কীভাবে বুঝবেন, শিখে নিন।", "দেখুন"], ["বিবিধ", "থ্রিডিতে একটি যন্ত্রের অংশগুলো খুলে দেখুন, ভার্চুয়াল ল্যাবে পরীক্ষা করুন বা পড়াশোনা ও কাজের সুযোগ খুঁজুন।", "দেখুন"]];
    portal.querySelectorAll('.portal-card').forEach((el,i)=>{
      ['h3','p','b'].forEach((s,j)=>localize(el.querySelector(s),cards[i][j]+(j===2?' ↗':'')));
    });
  }
  localize(doc.querySelector('.page-intro a[href="index.html"]'),'← হোমে ফিরুন');
  if(doc.body.dataset.page==='roadmap') {
    localize(doc.querySelector('#pageIntroTitle'),'৮-টার্মের রোডম্যাপ');
    localize(doc.querySelector('#pageIntroText'),'আটটি টার্মে কীভাবে ম্যাটেরিয়ালস সায়েন্সের মৌলিক ধারণা থেকে ম্যাটেরিয়ালস ইঞ্জিনিয়ারিংয়ের উন্নত পর্যায়ে পৌঁছাবেন, তা দেখে নিন।');
  }
  // Restore the latest language when returning via the browser back/forward cache.
  window.addEventListener('pageshow',event=>{
    if(!event.persisted)return;
    try{
      const saved=localStorage.getItem('mi360-language');
      if(['en','bn'].includes(saved)&&saved!==root.lang)lang.click();
    }catch(_){}
    if(panel.classList.contains('open'))setMenu(false);
  });
  const reduced=matchMedia('(prefers-reduced-motion:reduce)');
  const motion=()=>Array.from(doc.querySelectorAll('svg')).filter(svg=>svg.querySelector('animateMotion')).forEach(svg=>reduced.matches?svg.pauseAnimations():svg.unpauseAnimations());
  motion(); reduced.addEventListener?.('change',motion);
  labels();
  doc.addEventListener('DOMContentLoaded',()=>{
    labels();
    new MutationObserver(labels).observe(root,{attributes:true,attributeFilter:['lang']});
    if(!isApp&&'serviceWorker' in navigator&&window.isSecureContext&&/^https?:$/.test(location.protocol)){
      const install=()=>navigator.serviceWorker.register('./sw.js').catch(err=>console.warn('Offline support',err));
      window.addEventListener('load',()=>{
        if(doc.getElementById('welcomeScreen'))window.addEventListener('mi360:intro-complete',install,{once:true});
        else install();
      },{once:true});
    }
  });
})();

(()=>{
 const main=document.querySelector('main'), motion=matchMedia('(prefers-reduced-motion: reduce)');
 if(!main||motion.matches||!window.IntersectionObserver)return;
 const q='h1,h2,h3,h4,h5,h6,[role="heading"],.term-name,.course-friendly,.course-official-heading,.rax-journey-title,.rax-paper-title,.creator-name,.mi111-subheading,.term-title,.card-title,.section-title,.topic-title,.software-name,.apparatus-name,.course-title,.panel-title,.box-title,.stage-title,.ch-card-title,.lesson-title,.rax-country-title,.rax-guide-title,.rax-publication-category-title,.rax-publication-paper-title,.rax-publication-type-heading,.rax-why-myth-heading,.rax-why-problem-heading';
 const tracked=new WeakSet();
 const io=new IntersectionObserver(es=>es.forEach(e=>{
   if(!e.isIntersecting||!e.target.textContent.trim())return;
   const el=e.target;
   io.unobserve(el);
   if(!motion.matches){
    el.classList.remove('mi-title-wait');
    el.classList.add('mi-scroll-morphing');
    setTimeout(()=>el.classList.remove('mi-scroll-morphing'),780)
   }
 }),{threshold:0});
 function track(el){
   if(el?.matches('main h1:not(#heroTitle)'))return;
   if(!el||tracked.has(el)||!el.textContent.trim()||el.closest('svg,pre,code,textarea,select,[data-no-morph]')||el.querySelector('p,article,section,ul,form,h1,h2,h3,h4,h5,h6')||el.parentElement?.closest('h1,h2,h3,h4,h5,h6,[role=heading]'))return;
   tracked.add(el);io.observe(el)
 }
 function scan(n=main){
   if(n.nodeType===1)track(n.closest(q));
   n.querySelectorAll?.(q).forEach(track)
 }
 function start(){
   scan();new MutationObserver(rs=>{for(const r of rs)for(const n of r.addedNodes)if(n.nodeType===1)scan(n);else if(n.nodeType===3)track(r.target.closest(q))}).observe(main,{childList:true,subtree:true})
 }
 window.MI360ScrollMorph={scan};
 if(document.body.classList.contains('welcome-active'))window.addEventListener('mi360:intro-complete',start,{once:true});else start();
})();

(()=>{
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 const photos=document.querySelectorAll('#creator .creator-visual-column,#creator .super110');
 for(const box of photos){
  const img=box.querySelector('img');
  const ready=img.decode?img.decode().catch(()=>{}):new Promise(done=>{if(img.complete)done();else img.addEventListener('load',done,{once:true})});
  const show=()=>ready.then(()=>box.classList.add('portrait115'));
  if(!window.IntersectionObserver||motion.matches)show();
  else {const io=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){io.disconnect();show()}});io.observe(box)}
 }
})();
(()=>{
 const mq=matchMedia('(max-width:759px)'),atom=document.querySelector('.hero-section .atom-art'),hero=document.querySelector('.hero-content');
 const marker=atom&&document.createComment('orbit');
 if(atom)atom.before(marker);
 function align(){
  if(atom&&hero){if(mq.matches)hero.prepend(atom);else marker.after(atom)}
  for(const e of document.querySelectorAll('.footer-brand,.footer-brand *,.footer-right,.footer-right *,.brand-copy strong,.brand-copy small')){
   if(mq.matches&&e.dataset.miFontFloor){e.style.removeProperty('font-size');e.dataset.small115='1'}
   else if(!mq.matches&&e.dataset.small115)e.style.setProperty('font-size','13.34px','important')
  }
 }
 document.addEventListener('DOMContentLoaded',()=>queueMicrotask(align));
 mq.addEventListener('change',align);
})();

;(()=>{
function start121(){
 const rocket=document.createElement('div')
 rocket.id='flight121';rocket.setAttribute('aria-hidden','true')
 rocket.innerHTML=`<svg viewBox="0 0 24 58"><defs><linearGradient id="metal121"><stop stop-color="#6f6a72"/><stop offset=".33" stop-color="#fff7e8"/><stop offset=".65" stop-color="#d3c7bc"/><stop offset="1" stop-color="#574952"/></linearGradient><linearGradient id="burn121" x2="0" y2="1"><stop stop-color="#fffbd0"/><stop offset=".54" stop-color="#ffad28"/><stop offset="1" stop-color="#fb4522"/></linearGradient></defs>
 <g class="fire121"><path fill="url(#burn121)" d="M8 42Q8 49 12 58Q16 49 16 42Z"/><path fill="#fffadb" d="M10 42L12 53L14 42Z"/></g>
 <path d="M8 26L2 37V43L10 38H14L22 43V37L16 26" fill="#963348" stroke="#f9bc89" stroke-width=".6"/>
 <path fill="url(#metal121)" d="M12 1Q5 10 8 39H16Q19 10 12 1M10 39L8 43H16L14 39"/>
 <path fill="#ac3945" d="M12 1Q9 5 8.4 10H15.6Q15 5 12 1M7.6 32H16.4V35H7.6"/>
 <circle cx="12" cy="17" r="3.1" fill="#203042" stroke="#998479"/><path d="M10 17Q10 15 12 15" stroke="#acf6ff" fill="none"/><path d="M12 26V41" stroke="#804857"/></svg>`
 document.body.append(rocket)
 let last=0,top121=80
 const header=document.querySelector(".site-header")
 if(header)new ResizeObserver(()=>{top121=header.offsetHeight+7;fly()}).observe(header)
 function fly(){
 const max=document.documentElement.scrollHeight-innerHeight,y=Math.max(0,scrollY)
 rocket.hidden=max<2
 if(rocket.hidden)return
 rocket.style.transform='translateY('+(top121+Math.min(1,y/max)*(innerHeight-rocket.offsetHeight-top121-8))+'px)'
 if(Math.abs(y-last)>1||!y)rocket.firstChild.style.rotate=y<last?'0deg':'180deg'
 last=y
 }
 addEventListener('scroll',fly,{passive:true});addEventListener('resize',fly)
 new ResizeObserver(fly).observe(document.body);fly()
 const hero=document.querySelector('#ih[data-module="0"] .heroI')
 if(hero){
 hero.addEventListener('pointermove',e=>{const r=hero.getBoundingClientRect();hero.style.setProperty('--hx',(e.clientX-r.left)+'px');hero.style.setProperty('--hy',(e.clientY-r.top)+'px')})
 const grid=document.querySelector('.gridI')
 function deal(){
 const cards=[...grid.querySelectorAll('.tile')]
 if(!cards.length)return
 cards.forEach((c,i)=>{
 if(c.dataset.dealt)return;c.dataset.dealt='1'
 const a=cards[0].getBoundingClientRect(),b=c.getBoundingClientRect()
 if(!matchMedia('(prefers-reduced-motion:reduce)').matches)c.animate([{opacity:0,transform:'translate('+(a.x-b.x)+'px,'+(a.y-b.y+28)+'px) rotate('+(-6+i*1.3)+'deg) scale(.87)'},{opacity:1,transform:'none'}],{duration:680,delay:75*i,easing:'cubic-bezier(.18,.73,.23,1)',fill:'backwards'})
 })
 }
 new MutationObserver(deal).observe(grid,{childList:true});deal()
 }
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start121);else start121()
})()
