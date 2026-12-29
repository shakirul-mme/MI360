const {setup,root}=require('./dom.cjs'),fs=require('node:fs');
(async()=>{const dir=process.argv[2];fs.mkdirSync(dir,{recursive:true});
 const a=await setup();const {w,q,all,tab,click,signal,next,complete}=a;
 const snap=(name)=>{const main=q('#research').cloneNode(true);main.querySelectorAll('[hidden],.rax-panel:not(.active)').forEach(n=>n.remove());if(name.startsWith('guide'))main.querySelector('#raxScopeResults')?.remove();
 fs.writeFileSync(dir+'/'+name+'.html','<!doctype html><html lang="'+a.d.documentElement.lang+'"><meta charset="utf-8"><body data-page="research" class="'+a.d.body.className+'"><main>'+main.outerHTML+'</main></body></html>')};
 snap('overview');tab('discover');signal('solar-electricity');snap('selection');w.innerWidth=390;w.dispatchEvent(new w.Event('resize'));q('[data-rax-signal="solar-electricity"]').closest('details').open=true;snap('narrow');next();snap('question');complete();snap('passport');click('#languageToggle');snap('passport-bn');click('#raxPassportContent [data-rax-open-niche]');snap('guide-bn');click('#languageToggle');snap('guide');a.close()
})().catch(e=>{console.error(e);process.exitCode=1})
