(() => {
  "use strict";
  const root = document.querySelector("#ih"),
    nav = document.querySelector("#ihNav"),
    id = root ? +root.dataset.module : 2;

const pair125=(en,bd)=>'<span class="pair125"><span lang="en">'+en+'</span><span lang="bn">'+bd+'</span></span>'
const dual125=s=>pair125(...s.split('|'))
  const paths = [
    "infinity",
    "anatomy",
    "phenomena",
    "virtual-lab",
    "matchmaker",
    "tomorrow",
    "failure","bangladesh","worldwide",
  ];
  const names = [
    "Miscellaneous|বিবিধ",
    "Anatomy of Technology|প্রযুক্তির ভেতরের গঠন",
    "Phenomenal|ফেনোমেনাল",
    "Virtual Materials Lab|ভার্চুয়াল ম্যাটেরিয়ালস ল্যাব",
    "Materials Matchmaker|ম্যাটেরিয়ালস নির্বাচন",
    "Materials of Tomorrow|আগামীর ম্যাটেরিয়ালস",
    "Failure Investigation|ক্ষতির কারণ অনুসন্ধান","MME/MSE in Bangladesh|বাংলাদেশে MME/MSE","Materials Worldwide|বিশ্বজুড়ে ম্যাটেরিয়ালস",
  ];
  const intros = [
    "Explore the Materials Behind Everything.|চারপাশের সবকিছু তৈরিতে কোন কোন ম্যাটেরিয়ালস লাগে, তা ঘুরে দেখুন।",
    "Take a device apart. Find out why each layer belongs there.|যন্ত্রের অংশগুলো আলাদা করে দেখুন। জেনে নিন, কোন স্তরটি কেন দরকার।",
    "Play with light, heat and surfaces in 94 demonstrations.|৯৪টি প্রদর্শনীতে আলো, তাপ আর বিভিন্ন পৃষ্ঠের বৈশিষ্ট্য নিয়ে পরীক্ষা করুন।",
    "Pull, indent, break, expose and heat a specimen.|নমুনা টেনে দেখুন, চাপ দিয়ে ছাপ ফেলুন বা ভেঙে দেখুন। বিভিন্ন পরিবেশে আর তাপে কী ঘটে, তা পরীক্ষা করুন।",
    "Choose an engineering brief and weigh the trade-offs.|একটি প্রকৌশল সমস্যা বেছে নিন। সমাধানের জন্য বিভিন্ন ম্যাটেরিয়ালসের সুবিধা ও সীমাবদ্ধতা তুলনা করুন।",
    "Connect atomic structure to an emerging application.|পরমাণুর বিন্যাস কীভাবে নতুন প্রযুক্তিতে কাজে লাগে, তা জানুন।",
    "Inspect a broken part. Which clue explains the damage?|ভাঙা যন্ত্রাংশটি পরীক্ষা করুন। কোন সূত্র থেকে ক্ষতির কারণ বোঝা যায়?",
  ];
  intros.push("Explore departments, laboratories and careers across Bangladesh.|বাংলাদেশে সংশ্লিষ্ট বিভাগ, গবেষণাগার ও পেশার সুযোগ সম্পর্কে জানুন।","Discover industries, research and graduate study around the world.|বিশ্বের বিভিন্ন দেশে শিল্প, গবেষণা ও উচ্চশিক্ষার সুযোগ খুঁজে দেখুন।");
  const S = {},
    $ = (q) => document.querySelector(q),
    all = (q) => [...document.querySelectorAll(q)],
    L = (s) =>
      String(s).split("|")[document.documentElement.lang === "bn" ? 1 : 0] ||
      String(s).split("|")[0];
  const loop = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
  const btn = (label, key, i, on = false) =>
    '<button type="button" data-act="' +
    key +
    '" data-i="' +
    i +
    '" aria-pressed="' +
    on +
    '">' +
    L(label) +
    "</button>";
  const tabs = (a, key, i) =>
    '<div class="rowI">' +
    a.map((v, j) => btn(v, key, j, i === j)).join("") +
    "</div>";
  const sel = (label, a, key, i) =>
    "<label>" +
    L(label) +
    '<select data-s="' +
    key +
    '">' +
    a
      .map(
        (v, j) =>
          '<option value="' +
          j +
          '" ' +
          (j === i ? "selected" : "") +
          ">" +
          L(v) +
          "</option>",
      )
      .join("") +
    "</select></label>";
  const range = (title, key, min, max, v, step = 1) =>
    "<label>" +
    L(title) +
    " <output>" +
    v +
    '</output><input type="range" data-r="' +
    key +
    '" min="' +
    min +
    '" max="' +
    max +
    '" step="' +
    step +
    '" value="' +
    v +
    '"></label>';
  const panel = (s) => '<div class="panel">' + s + "</div>",
    split = (a, b) => '<div class="split">' + panel(a) + panel(b) + "</div>",
    result = (t) => '<div class="result" aria-live="polite">' + t + "</div>";
  const stack = (name, n) =>
    '<div class="stack">' +
    loop(
      n,
      (i) =>
        '<img alt="" draggable="false" src="assets/infinity/' +
        name +
        i +
        '.png">',
    ) +
    "</div>";
  const api = {
    root,
    S,
    $,
    all,
    L,
    loop,
    btn,
    tabs,
    sel,
    range,
    panel,
    split,
    result,
    stack,
    render,
  };
  let hubLocale;
  function render() {
    if(id===0 && hubLocale===document.documentElement.lang)return;
    hubLocale=document.documentElement.lang;
    nav.innerHTML = id
      ? '<a href="infinity.html">← ' +
        L("Back to Miscellaneous|বিবিধে ফিরুন") +
        '</a><select aria-label="' +
        L("Switch module|মডিউল বদলান") +
        '">' +
        names
          .map(
            (s, i) =>
              '<option value="' +
              paths[i] +
              '.html" ' +
              (i === id ? "selected" : "") +
              ">" +
              L(s) +
              "</option>",
          )
          .join("") +
        "</select>"
      : "";
    if (id)
      nav.querySelector("select").onchange = (e) =>
        (location.href = e.target.value);
    if (!root) return;
    document.title = L(names[id]) + " | MI 360";
    if (id === 0) {
      root.querySelector('.gridI').innerHTML =
        loop(8, (j) => {
          let k = j + 1;
          return (
            '<a class="tile" href="' +
            paths[k] +
            '.html"><small>' +
            L('0'+k+'|০'+'০১২৩৪৫৬৭৮'[k]) +
            '</small>' + (k===5?'<div data-geo="carbon"></div>':k>=7?'<div data-geo="'+(k===7?'map':'world')+'"></div>':'<img alt="" src="assets/'+["infinity/phone103.png","v992/glass.png","infinity/test.png","infinity/alloys103.png","infinity/pores103.png","infinity/shaft103.png"][j]+'">')+'<h2>'+
            L(names[k]) +
            "</h2><p>" +
            L(intros[k]) +
            "</p><b>" +
            L("Explore|দেখুন") +
            " ↗</b></a>"
          );
        });
      const slot=document.getElementById('stage103');
      const open=()=>requestAnimationFrame(()=>{if(slot?.isConnected)explore103(33,Array(8).fill(""),0,0,null,"")});
      const entrance=slot?.closest('.welcome-chip125')?.getAnimations?.().find(a=>a.animationName==='miWelcome125');
      if(entrance)entrance.finished.then(open,open);else open();
      return;
    }
    if (!$("#ihWork"))
      root.innerHTML = '<div id="ihTop"></div><div id="ihWork"></div>';
    $("#ihTop").innerHTML =
      '<div class="tag">Miscellaneous　 /　0' +
      id +
      "</div><h1>" +
      dual125(names[id]) +
      "</h1><p>" +
      dual125(intros[id]) +
      "</p>";
    api.work = $("#ihWork");
    window.IHmodule(api);
  }
  if (root) {
    root.addEventListener("click", (e) => {
      const b = e.target.closest("[data-act]");
      if (!b || id === 0) return;
      const { act, i } = b.dataset;
      const y = b.getBoundingClientRect().top;
      api.act?.(act, +i);
      const next = root.querySelector(
        '[data-act="' + act + '"][data-i="' + i + '"]',
      );
      if (next && next !== b) {
        next.focus({ preventScroll: true });
        scrollBy(0, next.getBoundingClientRect().top - y);
      }
    });
    root.onchange = (e) => {
      let k = e.target.dataset.s;
      if (k) {
        api.act(k, +e.target.value);
        root
          .querySelector('[data-s="' + k + '"]')
          ?.focus({ preventScroll: true });
      }
    };
    root.oninput = (e) => {
      let k = e.target.dataset.r;
      if (k) {
        e.target.previousElementSibling.value = e.target.value;
        api.slide(k, +e.target.value);
      }
    };
  }
  window.addEventListener("mi360:language-change", render);
  render();
})();
