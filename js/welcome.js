(() => {
  const intro=document.getElementById('welcomeScreen');
  if(!intro)return;
  if(location.hash==='#home'){intro.remove();document.body.classList.remove('welcome-active');return}
  const skip=document.getElementById('welcomeSkip'), body=document.body;
  const reduced=matchMedia('(prefers-reduced-motion:reduce)');
  const behind=Array.from(body.children).filter(el=>el!==intro&&el.matches('a,header,main,footer,button')&&!el.inert);
  let phase='intro', timer, cleanup;
  function remove(){
    if(phase==='done')return;
    phase='done';
    clearTimeout(timer);clearTimeout(cleanup);
    const restore=intro.contains(document.activeElement);
    intro.remove();
    window.dispatchEvent(new Event('mi360:intro-complete'));
    body.classList.remove('welcome-active');
    behind.forEach(el=>el.inert=false);
    window.removeEventListener('wheel',stop);
    window.removeEventListener('keydown',keys);
    if(restore) document.querySelector('.brand')?.focus({preventScroll:true});
  }
  function finish(fast=false){
    if(phase!=='intro')return;
    phase='leaving';
    clearTimeout(timer);
    if(reduced.matches){remove();return;}
    intro.addEventListener('transitionend',e=>{
      if(e.target===intro && e.propertyName==='opacity')remove();
    });
    intro.classList.toggle('is-skipped',fast);
    intro.classList.add('is-leaving');
    cleanup=setTimeout(remove,fast?480:1040);
  }
  function stop(e){if(!e.ctrlKey)e.preventDefault();}
  function keys(e){
    if(e.key==='Escape')finish(true);
    if(['PageDown','PageUp','ArrowUp','ArrowDown','Home','End'].includes(e.key))stop(e);
  }
  if(reduced.matches||location.hash||new URLSearchParams(location.search).has('page')){remove();return;}
  behind.forEach(el=>el.inert=true);
  window.addEventListener('wheel',stop,{passive:false});
  window.addEventListener('keydown',keys);
  skip.addEventListener('click',()=>finish(true));
  reduced.addEventListener?.('change',()=>{if(reduced.matches)remove();});
  window.addEventListener('pagehide',remove,{once:true});
  function launch(){
    if(phase!=='intro')return;
    const fonts=document.fonts?.ready || Promise.resolve();
    Promise.all([new Promise(resolve=>{timer=setTimeout(resolve,2350)}),Promise.race([fonts,new Promise(resolve=>setTimeout(resolve,2800))])])
      .then(()=>requestAnimationFrame(()=>requestAnimationFrame(()=>finish())));
  }
  document.addEventListener('DOMContentLoaded',launch,{once:true});
})();
