(()=>{
// Restrict the first face to Bengali glyphs. Keep the existing Latin family.
const face='"Noto Serif Bengali"',bn=/[\u0980-\u09ff]/
const pending=new Set()
function mark(e){
 if(!e||e.nodeType!==1||/^(SCRIPT|STYLE|NOSCRIPT|TITLE|META|LINK|HEAD|HTML)$/.test(e.tagName))return
 if(!(bn.test(e.placeholder||'')||bn.test(e.getAttribute('value')||'')||Array.from(e.childNodes).some(n=>n.nodeType===3&&bn.test(n.data))))return
 pending.add(e)
}
function flush(){
 const updates=[]
 for(const e of pending){
 if(!e.isConnected)continue
 const family=getComputedStyle(e).fontFamily
 if(!family.startsWith(face))updates.push([e,family])
 }
 pending.clear()
 for(const [e,family] of updates)e.style.setProperty('font-family',face+','+family,'important')
}
function scan(n){
 if(n.nodeType===3){mark(n.parentElement);return}
 if(n.nodeType!==1)return
 mark(n)
 n.querySelectorAll('*').forEach(mark)
}
function start(){
 scan(document.body);flush()
 new MutationObserver(rs=>{for(const r of rs)if(r.type==='childList')r.addedNodes.forEach(scan);else scan(r.target);flush()}).observe(document.body,{subtree:true,characterData:true,childList:true,attributes:true,attributeFilter:['placeholder','value']})
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start()
for(const C of [window.CanvasRenderingContext2D,window.OffscreenCanvasRenderingContext2D]){
 if(!C)continue
 for(const key of ['fillText','strokeText','measureText']){
 const orig=C.prototype[key]
 C.prototype[key]=function(text,...args){
 if(!bn.test(text))return orig.call(this,text,...args)
 const before=this.font
 this.font=before.replace(/(\d+(?:\.\d+)?px\s+)/,'$1'+face+',')
 try{return orig.call(this,text,...args)}finally{this.font=before}
 }
 }
}
})()
