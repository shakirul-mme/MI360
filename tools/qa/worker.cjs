'use strict';
// Simulated service worker lifecycle and CacheStorage, with actual precache file checks.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'../..'),scope='https://example.invalid/mi360/';
const prefix='mi360-shell:'+scope+':';
const handlers={},lists=['other-app',prefix+'v81-scroll-morph-research-platforms-20261222','mi360-shell:https://example.invalid/elsewhere/:v39'];
let claim=0,waiting=0,precache=[],version;
const cache={add:async request=>{assert.equal(request.cache,'reload');const file=new URL(request.url).pathname.slice(new URL(scope).pathname.length);assert(fs.existsSync(path.join(root,file||'index.html')),file);if(!precache.includes(request.url))precache.push(request.url)},
 addAll:async requests=>{for(const request of requests)await cache.add(request)},
 match:async(r,opt)=>{const url=new URL(r.url||r,scope);if(opt?.ignoreSearch)url.search='';return precache.includes(url.href)?url.href:null}};
const context={URL,Request,Response,self:{addEventListener:(type,fn)=>handlers[type]=fn,location:new URL(scope),registration:{scope},skipWaiting:()=>waiting++,clients:{claim:()=>claim++}},caches:{
 open:async name=>{version=name;if(!lists.includes(name))lists.push(name);return cache},keys:async()=>[...lists],delete:async name=>{lists.splice(lists.indexOf(name),1)}},fetch:async()=>{throw Error('offline')}};
vm.runInNewContext(fs.readFileSync(path.join(root,'sw.js'),'utf8'),context);
async function run(name,data={}){let result;handlers[name]({...data,waitUntil:v=>result=v,respondWith:v=>result=v});return result}
const get=(file,mode='navigate',method='GET')=>run('fetch',{request:{url:new URL(file,scope).href,method,mode}});
(async()=>{
 await run('install');assert.equal(waiting,1);assert(version.includes('v82-directional-morph-research-tools-20261222'));assert.equal(new Set(precache).size,precache.length);
 console.log('PASS | '+precache.length+' precache paths exist and are unique');
 await run('activate');assert.equal(claim,1);assert.deepEqual(lists,['other-app','mi360-shell:https://example.invalid/elsewhere/:v39',version]);console.log('PASS | activation retires RC1 and preserves unrelated cache and other scoped site');
 assert.equal(await get('course.html?code=MME%20121'),scope+'course.html');assert.equal(await get('research.html'),scope+'research.html');assert.equal(await get('dft-academy.html'),scope+'dft-academy.html');assert.equal(await get('qe-academy.html'),scope+'qe-academy.html');console.log('PASS | offline navigation and course query match');
 for(const src of fs.readFileSync(path.join(root,'research.html'),'utf8').matchAll(/(?:src|href)="((?:css|js|data)\/[^"]+\.(?:js|css))"/g))assert.equal(await get(src[1],'same-origin'),scope+src[1]);
 console.log('PASS | every local research script and stylesheet hits the simulated precache');
 assert.equal(await get('https://other.invalid/test'),undefined);assert.equal(await get('index.html','navigate','POST'),undefined);assert.equal(await get('unknown.js','same-origin'),undefined);
 precache=precache.filter(url=>!url.endsWith('/js/app.js'));assert.equal((await get('js/app.js','same-origin')).type,'error');
 console.log('PASS | external, POST and unknown URLs bypass worker; missing JS never receives home HTML');
})().catch(e=>{console.error(e);process.exitCode=1});
