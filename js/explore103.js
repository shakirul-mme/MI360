(() => {
  let host, view, pick, timer, identity, activeMode;
  const bn = () => document.documentElement.lang === "bn";
  window.explore103 = (key, labels, mode, selected, onPick, caption) => {
    const target = document.querySelector("#stage103");
    if (!target) return;
    const hero = key === 33;
    if (!host) {
      host = document.createElement("div");
      host.className = "stage103";
      host.innerHTML =
        '<div class="render103"></div><span class="tip103" hidden></span>';
    }
    target.replaceWith(host);
    const area = host.firstChild;
    pick = onPick;
    if (!view) {
      try {
        view = MIViewer(area, host.children[1], (id) => pick?.(id));
      } catch {
        if (hero)
          area.innerHTML = '<img src="assets/infinity/chip103.png" alt="">';
        else
          area.textContent = bn()
            ? "3D দেখতে WebGL 2 চালু করুন।"
            : "Enable WebGL 2 to inspect in 3D.";
        return;
      }
      area.querySelector("canvas").tabIndex = 0;
      area.onkeydown = (e) => {
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          e.preventDefault();
          view.rotate(e.key === "ArrowRight" ? 1 : -1);
        }
      };
      if (hero) {
        area.onpointerenter = () => view.hoverSpin(true);
        area.onpointerleave = () => view.hoverSpin(false);
        area.onpointerdown = () => view.hoverSpin(false);
      }
    }
    if (hero && identity === key) return;
    clearTimeout(timer);
    view.change(key, hero ? 0 : mode, Math.max(0, selected), labels, false);
    identity = key;
    activeMode = mode;
    if (hero) {
      timer = setTimeout(() => view.change(key, 1, 0, labels), 450);
      return;
    }
    host.querySelector(".tools103")?.remove();
    let tools = document.createElement("div");
    tools.className = "tools103";
    const toggle = bn() ? "আলাদা করে দেখুন" : "Separate parts",
      join = bn() ? "একসঙ্গে দেখুন" : "Bring together";
    tools.innerHTML =
      '<span></span><button type="button">−</button><button type="button">+</button><button type="button"></button>';
    tools.firstChild.textContent = caption;
    let [minus, plus, parts] = tools.querySelectorAll("button");
    minus.onclick = () => view.zoom(0.83);
    plus.onclick = () => view.zoom(1.2);
    minus.setAttribute("aria-label", bn() ? "ছোট করুন" : "Zoom out");
    plus.setAttribute("aria-label", bn() ? "বড় করুন" : "Zoom in");
    parts.textContent = mode ? join : toggle;
    parts.onclick = () => {
      activeMode = activeMode ? 0 : 1;
      view.change(key, activeMode, selected, labels);
      parts.textContent = activeMode ? join : toggle;
    };
    host.append(tools);
  };
  window.structure103 = (k, q) => {
    if (!view) return;
    view.structure(k, q);
  };
})();
