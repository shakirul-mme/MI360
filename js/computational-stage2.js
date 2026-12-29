(function(){
  "use strict";
  const $=s=>document.querySelector(s);
  const $$=s=>Array.from(document.querySelectorAll(s));
  let lang="en";
  try{lang=localStorage.getItem('mi360-language')==='bn'?'bn':'en';}catch(_){}
  const btn=$("#stage2Language")||$("#stage3Language");
  function applyLanguage(next){
    lang=next;
    try{localStorage.setItem('mi360-language',lang);}catch(_){}
    document.documentElement.lang=lang;
    document.body.classList.toggle("lang-bn",lang==="bn");
    if(btn){
      btn.querySelector(".lang-en").classList.toggle("active",lang==="en");
      btn.querySelector(".lang-bn").classList.toggle("active",lang==="bn");
      btn.setAttribute("aria-label",lang==="en"?"Switch language to Bengali":"Switch language to English");
    }
    window.dispatchEvent(new CustomEvent('mi360:language-change',{detail:{language:lang}}));
  }
  if(btn) btn.addEventListener("click",()=>applyLanguage(lang==="en"?"bn":"en"));
  $$("[data-copy]").forEach(button=>button.addEventListener("click",async()=>{
    const target=document.getElementById(button.dataset.copy);
    if(!target)return;
    const text=target.innerText;
    try{
      await navigator.clipboard.writeText(text);
      const old=button.textContent;button.textContent=lang==="bn"?"কপি হয়েছে":"Copied";
      setTimeout(()=>button.textContent=old,1400);
    }catch(e){
      const range=document.createRange();range.selectNodeContents(target);
      const selection=window.getSelection();selection.removeAllRanges();selection.addRange(range);
      button.textContent=lang==="bn"?"নির্বাচন করা হয়েছে":"Select and copy";
    }
  }));
  $$(".stage2-image-slot img").forEach(img=>{
    img.addEventListener("load",()=>{img.hidden=false;img.parentElement.classList.add("has-image");},{once:true});
    img.addEventListener("error",()=>{img.hidden=true;},{once:true});
    if(img.complete&&img.naturalWidth>0){img.hidden=false;img.parentElement.classList.add("has-image");}
  });
  const year=$("#chYear");if(year)year.textContent=new Date().getFullYear();
  applyLanguage(lang);
})();