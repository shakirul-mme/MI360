(() => {
  const MIN_PX = 13.34; // 10 pt
  const SKIP = 'script,style,svg,canvas,pre,code,[aria-hidden="true"],[hidden],[data-no-font-floor]';
  function apply(root) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const touched = new Set();
    let node;
    while ((node = walker.nextNode())) {
      if (!node.nodeValue.trim()) continue;
      const el = node.parentElement;
      if (!el || el.closest(SKIP) || ((matchMedia("(max-width:759px)").matches && el.closest(".footer-right,.footer-brand,.brand-copy")) || (matchMedia("(max-height:520px) and (pointer:coarse)").matches && el.closest(".site-footer")))) continue;
      if (el.matches('p,li,blockquote,dd,dt') || el.closest('p,li,blockquote,dd,dt')) continue;
      touched.add(el);
    }
    const changes=[];
    touched.forEach(el => {
      const size = Number.parseFloat(getComputedStyle(el).fontSize);
      if (Number.isFinite(size) && size > 0 && size < MIN_PX) {
        changes.push(el);
      }
    });
    changes.forEach(el=>{el.style.setProperty('font-size', MIN_PX+'px','important');el.dataset.miFontFloor='10pt';});
  }
  const start = () => {
    apply(document.body);
    const observer = new MutationObserver(records => records.forEach(record => {
      record.addedNodes.forEach(node => { if (node.nodeType === 1) apply(node); else if (node.nodeType === 3 && node.parentElement) apply(node.parentElement); });
    }));
    observer.observe(document.body, { childList: true, subtree: true });
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
  else start();
})();
