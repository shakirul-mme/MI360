'use strict';
// Local DOM tests only. No network resources, layout or real print dialogs.
const { JSDOM, VirtualConsole }=require('jsdom');
const fs=require('node:fs'), path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(process.env.SITE||path.join(__dirname,'../..'));
const read=file=>fs.readFileSync(path.join(root,file),'utf8');
const html=read('research.html');
const scripts=Array.from(html.matchAll(/<script src="([^"]+)"/g),m=>[m[1],read(m[1])]);
async function setup({width=1440,storage={},file=false,full=false,blocked=false}={}){
 const vc=new VirtualConsole(), errors=[],warnings=[],prints=[],scrolls=[];
 for(const kind of ['jsdomError','error','warn'])vc.on(kind,(...args)=>(kind==='warn'?warnings:errors).push(args.map(x=>String(x.stack||x)).join(' ')));
 const dom=new JSDOM(html,{url:file?'file:///E:/MI%20360/MI360_Group10_work/research.html':'http://localhost:8000/research.html',runScripts:'outside-only',pretendToBeVisual:true,virtualConsole:vc});
 const w=dom.window,d=w.document,q=(s)=>d.querySelector(s),all=s=>[...d.querySelectorAll(s)];
 if(!file)Object.assign(w.localStorage,storage);
 if(blocked)Object.defineProperty(w,'localStorage',{get(){throw new w.DOMException('Storage disabled','SecurityError')}});
 w.innerWidth=width;
 w.IntersectionObserver=class{observe(){}disconnect(){}unobserve(){}};
 w.matchMedia=media=>({matches:media.includes('max-width') && w.innerWidth<=parseInt(media.match(/(\d+)px/)[1]),media,addEventListener(){}});
 w.HTMLElement.prototype.scrollIntoView=function(){scrolls.push(this.id||this.className)};
 w.scrollTo=()=>{}; w.print=()=>prints.push('print');w.confirm=()=>true;
 w.addEventListener('error',e=>errors.push(e.error?.stack||e.message));
 w.addEventListener('unhandledrejection',e=>errors.push(String(e.reason)));
 for(const [name,src] of scripts)if(full||name!=='js/text-scale.js')w.eval(src+'\n//# sourceURL='+name);
 await new Promise(res=>w.addEventListener('load',res,{once:true}));
 function clean(){if(errors.length)throw Error(errors[0]);}
 function get(s){const el=typeof s==='string'?q(s):s;assert(el,'missing '+s);return el}
 function click(s){const el=get(s);assert(!el.disabled,'disabled '+s);assert(!el.closest('[hidden]'),'hidden '+s);el.click();clean();return el}
 function change(s,v){const el=get(s);el.value=v;el.dispatchEvent(new w.Event(el.tagName==='SELECT'?'change':'input',{bubbles:true}));clean()}
 const tab=t=>click('[data-rax-tab="'+t+'"]'),next=()=>click('#raxNext');
 function signal(id){const b=get('[data-rax-signal="'+id+'"]'),group=b.closest('details');if(!group.open)click(group.querySelector('summary'));click(b)}
 const when=async test=>{for(let n=0;n<60;n++){if(test())return;await new Promise(r=>setTimeout(r,10))}throw Error('Condition timed out')};
 function complete(pick=0){
  const answers=[];
  for(let i=0;i<10;i++){
    if(q('[data-rax-tab="passport"].active'))return answers;
    const opts=all('#raxQuestion .rax-choice:not([data-rax-method]):not([data-rax-method-none])');
    if(q('[data-rax-readiness]')){change('[data-rax-readiness="budget"]','limited');}
    else if(q('[data-rax-method]'))click('[data-rax-method="computational"]');
    else if(opts.length){const b=opts[Math.min(pick,opts.length-1)];answers.push(b.dataset.raxDeepChoice||b.dataset.raxFocus||b.dataset.raxDetail||b.dataset.raxOrientation);click(b)}
    else throw Error('Unexpected question '+q('#raxQuestion h4')?.textContent);
    next();
  }throw Error('Passport not reached')
 }
 const route=(id,pick)=>{tab('discover');signal(id);next();return complete(pick)};
 const exportData=()=>w.MI360_RA_EXPORT_PASSPORT?.();
 const reset=()=>click('#raxResetDiscovery');
 const close=()=>{w.close()};
 clean();return {w,d,q,all,click,change,tab,signal,complete,route,exportData,reset,next,when,prints,scrolls,clean,close,errors,warnings}
}
module.exports={setup,root,read,assert};
