(() => {
  const holder = document.querySelector('.nav-actions');
  if (!holder) return;

  const control = holder.querySelector('[data-text-scale-control]');
  if (!control) return;
  const steps = [0.90, 0.95, 1.00, 1.05, 1.10, 1.15, 1.20];
  const MIN_BODY_PX = 13.34; // 10 pt
  let index = 2;
  try {
    const saved = Number(localStorage.getItem('mi360-body-text-scale'));
    const found = steps.findIndex(x => Math.abs(x - saved) < 0.001);
    if (found >= 0) index = found;
  } catch (_) {}

  // Deliberately excludes headings, section labels, tabs, buttons and navigation.
  // Only readable body copy and explanatory list text responds to the size control.
  const selector = [
    'p', 'li', 'blockquote', 'dd', 'dt',
    '.topic-body', '.course-question-hint', '.course-answer-option',
    '.ra-choice-desc', '.ra-step-hint', '.ra-step-prompt'
  ].join(',');

  function collect(scope) {
    const nodes = new Set();
    if (scope.nodeType === 1 && scope.matches?.(selector)) nodes.add(scope);
    scope.querySelectorAll?.(selector).forEach(node => nodes.add(node));
    return nodes;
  }

  function apply(scope = document.body) {
    const changes=[];
    collect(scope).forEach(node => {
      if (node.closest('h1,h2,h3,h4,h5,h6,nav,button,.mobile-nav,.nav-actions,.rax-tabs,.site-header,[data-no-text-zoom],[data-text-scale-control]')) return;
      if (!node.dataset.miBodyBaseSize) {
        const computed = Number.parseFloat(getComputedStyle(node).fontSize);
        if (Number.isFinite(computed)) node.dataset.miBodyBaseSize = String(Math.max(node.matches("p,.topic-body") && node.closest("main") ? 15 : MIN_BODY_PX, computed));
      }
      const base = Number.parseFloat(node.dataset.miBodyBaseSize);
      if (Number.isFinite(base)) changes.push([node,Math.max(MIN_BODY_PX, (matchMedia('(max-width: 759px)').matches?Math.max(Math.min(base,14),base*(base>=18?.85:.9)):base)*steps[index])]);
    });
    changes.forEach(([node,size])=>{
      node.style.fontSize = (node.matches('#ih[data-module="0"] .gridI .tile p')?size*.9:size)+'px';
    });
  }

  function update() {
    apply(document.body);
    const value = control.querySelector('[data-text-size-value]');
    if (value) value.textContent = `${Math.round(steps[index] * 100)}%`;
    const down = control.querySelector('[data-text-smaller]');
    const up = control.querySelector('[data-text-larger]');
    if (down) down.disabled = index === 0;
    if (up) up.disabled = index === steps.length - 1;
    try { localStorage.setItem('mi360-body-text-scale', String(steps[index])); } catch (_) {}
  }

  control.querySelector('[data-text-smaller]')?.addEventListener('click', () => { if (index > 0) { index--; update(); } });
  control.querySelector('[data-text-larger]')?.addEventListener('click', () => { if (index < steps.length - 1) { index++; update(); } });

  const setLanguage = language => {
    const bn = language === 'bn';
    control.setAttribute('aria-label', bn ? 'মূল লেখার আকার' : 'Body text size');
    control.querySelector('[data-text-smaller]')?.setAttribute('aria-label', bn ? 'মূল লেখা ছোট করো' : 'Decrease body text size');
    control.querySelector('[data-text-larger]')?.setAttribute('aria-label', bn ? 'মূল লেখা বড় করো' : 'Increase body text size');
  };
  setLanguage(document.documentElement.lang);
  window.addEventListener('mi360:language-change', event => setLanguage(event.detail?.language));
  new MutationObserver(() => setLanguage(document.documentElement.lang)).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });

  window.addEventListener('pageshow',event=>{
    if(!event.persisted)return;
    try{
      const i=steps.indexOf(Number(localStorage.getItem('mi360-body-text-scale')));
      if(i!==-1&&i!==index){index=i;update();}
    }catch(_){}
  });
  let resizeTimer;
  window.addEventListener('resize',()=>{
    clearTimeout(resizeTimer);
    resizeTimer=setTimeout(()=>{
      document.querySelectorAll('[data-mi-body-base-size]').forEach(node=>{node.style.removeProperty('font-size');delete node.dataset.miBodyBaseSize;});
      update();
    },130);
  });
  update();
  const observer = new MutationObserver(records => {
    records.forEach(record => record.addedNodes.forEach(node => {
      if (node.nodeType === 1) apply(node);
      else if (node.nodeType === 3 && node.parentElement) apply(node.parentElement);
    }));
  });
  observer.observe(document.body, { childList: true, subtree: true });
})();
