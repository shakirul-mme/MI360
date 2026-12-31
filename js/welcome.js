(() => {
  const intro=document.getElementById('welcomeScreen');
  if(!intro)return;
  if(location.hash==='#home'){intro.remove();document.body.classList.remove('welcome-active');return}
  const body=document.body;
  const reduced=matchMedia('(prefers-reduced-motion:reduce)');
  const behind=Array.from(body.children).filter(el=>el!==intro&&el.matches('a,header,main,footer,button')&&!el.inert);
  const mark=intro.querySelector('.flight126'),svg=mark.querySelector('svg'),target=document.querySelector('.nav-shell .brand-mark svg');
  let flight;
  if(target && svg.setCurrentTime && target.getCurrentTime)svg.setCurrentTime(target.getCurrentTime());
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
    if(!target||!mark.animate||!window.DOMMatrix){remove();return}
    intro.classList.toggle('fast126',fast);
    intro.classList.add('dock126');
    const duration=fast?650:1450;
    let last;
    const aim=()=>{
      const b=target.getBoundingClientRect();
      const x=b.left+b.width/2,y=b.top+b.height/2,w=Math.min(b.width,b.height*100/54);
      const key=[x,y,w,innerWidth,innerHeight].join('/');
      if(last===key)return;
      last=key;
      const a=mark.getBoundingClientRect(),dx=x-a.left-a.width/2,dy=y-a.top-a.height/2;
      const from=getComputedStyle(mark).transform;
      flight?.cancel();
      const matrix=new DOMMatrix(from==='none'?undefined:from);
      const end=new DOMMatrix().translate(dx,dy).scale(w/a.width).multiply(matrix);
      flight=mark.animate([{transform:from==='none'?'scale(1)':from},{transform:end.toString()}],
        {duration:flight?420:duration,easing:'cubic-bezier(.44,.02,.18,1)',fill:'forwards'});
      flight.onfinish=remove;
    };
    aim();
    const resize=()=>{if(phase==='leaving')aim()};
    window.addEventListener('resize',resize);
    window.addEventListener('mi360:intro-complete',()=>window.removeEventListener('resize',resize),{once:true});
    cleanup=setTimeout(remove,duration+950);
  }
  function stop(e){if(!e.ctrlKey)e.preventDefault();}
  function keys(e){
    if(['Escape','Enter',' '].includes(e.key)){stop(e);finish(true)}
    if(['PageDown','PageUp','ArrowUp','ArrowDown','Home','End'].includes(e.key))stop(e);
  }
  if(reduced.matches||location.hash||new URLSearchParams(location.search).has('page')){remove();return;}
  behind.forEach(el=>el.inert=true);
  window.addEventListener('wheel',stop,{passive:false});
  window.addEventListener('keydown',keys);
  intro.addEventListener('click',()=>finish(true));
  intro.addEventListener('pointermove',e=>{
    if(phase!=='intro'||e.pointerType==='touch')return;
    intro.style.setProperty('--x',40+20*e.clientX/innerWidth+'%');
    intro.style.setProperty('--y',34+16*e.clientY/innerHeight+'%');
  });
  reduced.addEventListener?.('change',()=>{if(reduced.matches)remove();});
  window.addEventListener('pagehide',remove,{once:true});
  const countdown=intro.querySelector('circle+circle[pathLength]');
  countdown?.addEventListener('animationend',()=>finish(),{once:true});
  timer=setTimeout(()=>finish(),2600);
})();