(() => {
  const samples = [
    // E (GPa), idealized yield, peak, strain at peak, break strain, stress just before rupture
    ["Mild steel · A36|মৃদু ইস্পাত · A36", 200, 250, 420, 0.16, 0.28, 310],
    ["Al 6061-T6", 69, 276, 310, 0.08, 0.12, 260],
    ["Annealed Cu C110|অ্যানিল করা তামা C110", 117, 70, 220, 0.33, 0.47, 170],
    ["Ti-6Al-4V", 114, 880, 950, 0.08, 0.13, 820],
    ["Polymer · HDPE", 1, 23, 23, 0.08, 0.8, 18],
    ["UD glass / epoxy ∥", 40, 0, 800, 0.02, 0.02, 800],
  ];
  const metal = "url(#metalI)",
    gold = "#eab575",
    aqua = "#85ebd6";
  const rect = (x, y, w, h, c = metal, r = 3) =>
    '<rect x="' +
    x +
    '" y="' +
    y +
    '" width="' +
    w +
    '" height="' +
    h +
    '" rx="' +
    r +
    '" fill="' +
    c +
    '"/>';
  const dot = (x, y, r, c) =>
    '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '"/>';
  const path = (d, c, w = 2, f = "none") =>
    '<path d="' +
    d +
    '" fill="' +
    f +
    '" stroke="' +
    c +
    '" stroke-width="' +
    w +
    '"/>';
  const svg = (s, h = 245) =>
    '<svg viewBox="0 0 400 ' +
    h +
    '"><defs><linearGradient id="metalI"><stop stop-color="#454456"/><stop offset=".17" stop-color="#a2b8cd"/><stop offset=".32" stop-color="#f9fbf6"/><stop offset=".54" stop-color="#b0b2bf"/><stop offset=".9" stop-color="#45445a"/><stop offset="1" stop-color="#aca594"/></linearGradient></defs>' +
    s +
    "</svg>";
  const num = (n) => Number(n.toFixed(3));
  function graph(points, x, y, xmin, xmax, ymax, xlabel, ylabel) {
    const X = (v) => 60 + (316 * (v - xmin)) / (xmax - xmin),
      Y = (v) => 175 - (136 * v) / ymax;
    const tick = (v) => Number(v.toPrecision(3));
    let lines = "",
      labels = "";
    for (let i = 0; i <= 4; i++) {
      let a = xmin + ((xmax - xmin) * i) / 4,
        b = (ymax * i) / 4;
      lines += path(
        "M60 " + Y(b) + "H376 M" + X(a) + " 39V175",
        "#ffffff22",
        1,
      );
      labels +=
        '<text x="51" y="' +
        (Y(b) + 5) +
        '" text-anchor="end">' +
        tick(b) +
        '</text><text text-anchor="middle" x="' +
        X(a) +
        '" y="197">' +
        tick(a) +
        "</text>";
    }
    return (
      '<svg viewBox="0 0 400 232"><g font-size="15" fill="#f6dfce"><text x="60" y="22">' +
      ylabel +
      '</text><text text-anchor="middle" x="218" y="224">' +
      xlabel +
      "</text>" +
      labels +
      "</g>" +
      lines +
      path("M60 39V175H376", "#ffedce", 1) +
      path(
        points
          .map(([a, b], i) => (i ? "L" : "M") + X(a) + " " + Y(b))
          .join(" "),
        "#9be9dc61",
        2,
      ) +
      path(
        [...points.filter(([a]) => a < x), [x, y]]
          .map(([a, b], i) => (i ? "L" : "M") + X(a) + " " + Y(b))
          .join(" "),
        aqua,
        3,
      ) +
      dot(X(x), Y(y), 5, gold) +
      "</svg>"
    );
  }
  const tests = [
    "UTM|ইউটিএম",
    "Hardness|কঠোরতা",
    "Impact|আঘাত",
    "Corrosion|ক্ষয়",
    "Heat treatment|তাপ প্রক্রিয়া",
    "Fatigue|ক্লান্তি",
    "Creep|ক্রিপ",
    "Torsion|মোচড়",
    "Wear|ঘর্ষণজনিত ক্ষয়",
    "Fracture toughness|ফাটল প্রতিরোধ",
  ];
  const names = [
    "Universal Testing Machine|ইউনিভার্সাল টেস্টিং মেশিন",
    "Hardness tester|কঠোরতা পরীক্ষক",
    "Pendulum impact tester|দোলক আঘাত পরীক্ষক",
    "",
    "",
    "Servo-hydraulic fatigue tester|চক্রীয় ভার পরীক্ষক",
    "High-temperature creep frame|উচ্চ তাপমাত্রায় ক্রিপ পরীক্ষা",
    "Torsion tester|মোচড় পরীক্ষক",
    "Pin-on-disc tribometer|পিন-অন-ডিস্ক ট্রাইবোমিটার",
    "Compact tension · C(T)|কম্প্যাক্ট টেনশন · C(T)",
  ];
  let studio, host;
  const fmt = (n) => Number(n.toPrecision(4)).toString(),
    clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  function curve(fn, x, min, max, ymax, xlabel, ylabel) {
    let pts = Array.from({ length: 101 }, (_, i) => {
      let u = min + ((max - min) * i) / 100;
      return [u, fn(u)];
    });
    return graph(pts, x, fn(x), min, max, ymax, xlabel, ylabel);
  }
  window.IHmodule = (A) => {
    const {
      work,
      S,
      L,
      tabs,
      btn,
      sel,
      range,
      split,
      result,
      render,
      loop,
      $,
    } = A;
    cancelAnimationFrame(A.raf);
    const k = S.test ?? 0,
      D = (S.d ??= {}),
      m = D.mat || 0,
      method = D.method || 0;
    let controls = "",
      paint,
      driver;
    function control(key, name, min, max, init, step = 1) {
      D[key] ??= init;
      controls += range(name, key, min, max, D[key], step);
    }
    function choice(key, name, list) {
      D[key] ??= 0;
      controls += sel(name, list, key, D[key]);
    }
    const report = (s, t, desc, plot = "") => {
      if (k === 3 || k === 4) $("#labScene").innerHTML = svg(s);
      else if (studio) studio.show(k, D.fixture ?? method, m, s);
      $("#labOut").innerHTML = "<h3>" + t + "</h3>" + plot + result(desc);
    };
    const fixtures = [
      "Tensile|টান",
      "Compression|সংকোচন",
      "3-point bending · Flexural|৩ বিন্দুতে বাঁকানো",
      "4-point bending · Flexural|৪ বিন্দুতে বাঁকানো",
      "Double shear|ডাবল শিয়ার",
      "90° peel|৯০° পিল",
    ];
    if (k === 0) choice("fixture", "Fixture|ফিক্সচার", fixtures);
    if (k === 0 && !D.fixture) {
      choice(
        "mat",
        "Specimen|নমুনা",
        samples.map((s) => s[0]),
      );
      const [, E, y, u, p, b, f] = samples[m],
        e = y / (1000 * E);
      const stress = (x) =>
        !y || x <= e
          ? 1000 * E * x
          : x <= p
            ? y + (u - y) * Math.pow((x - e) / (p - e), 0.52)
            : u - ((u - f) * (x - p)) / (b - p);
      control("area", "A₀ (mm²)", 10, 80, 25);
      control("length", "L₀ (mm)", 25, 100, 50);
      control(
        "travel",
        "Extension to break (%)|ভাঙা পর্যন্ত অগ্রগতি (%)",
        0,
        100,
        25,
        0.01,
      );
      control(
        "force",
        "F / Fₘₐₓ (%) · set on rising branch|F / Fₘₐₓ (%) · বাড়তি বলের শাখায় সেট করুন",
        0,
        100,
        num((stress((D.travel * b) / 100) / u) * 100),
        0.01,
      );
      driver = "travel";
      paint = (key) => {
        if (key === "force") {
          let v = (u * D.force) / 100;
          D.travel =
            (100 *
              (v === u
                ? p
                : v <= y || !y
                  ? v / (1000 * E)
                  : e + (p - e) * Math.pow((v - y) / (u - y), 1 / 0.52))) /
            b;
          D.travel = Math.min(100, D.travel);
        }
        let x = Math.min(b, (D.travel * b) / 100),
          s = stress(x),
          broken = D.travel >= 100,
          neck = p === b ? 0 : Math.max(0, (x - p) / (b - p)),
          scene = {
            q: D.travel / 100,
            fracture: broken,
            neck,
            L: D.length,
            width: (Math.sqrt(D.area) * 0.038) / Math.sqrt(1 + x),
          };
        if (key !== "force") D.force = broken ? 0 : (100 * s) / u;
        if (broken) D.force = 0;
        for (let id of ["travel", "force"]) {
          let el = $('[data-r="' + id + '"]');
          el.value = D[id];
          el.previousElementSibling.value = num(D[id]);
        }
        let points = [
          [0, 0],
          [e, y],
          ...Array.from({ length: 61 }, (_, i) => {
            let a = e + ((p - e) * i) / 60;
            return [100 * a, stress(a)];
          }),
          [100 * b, f],
        ];
        points[1][0] *= 100;
        report(
          scene,
          L(
            broken
              ? y
                ? "Ductile rupture|নমনীয় ভাঙন"
                : "Fibre fracture|আঁশ ভেঙেছে"
              : x > p
                ? "Necking|স্থানীয় সরু হওয়া"
                : y && x >= e
                  ? "Plastic flow|স্থায়ী বিকৃতি"
                  : "Elastic response|স্থিতিস্থাপক বিকৃতি",
          ),
          "F = " +
            (broken ? 0 : num((s * D.area) / 1000)) +
            " kN · ΔL = " +
            num(x * D.length) +
            " mm<br>σ = F/A₀ = " +
            (broken ? 0 : num(s)) +
            " MPa · ε = ΔL/L₀ = " +
            num(100 * x) +
            "%<hr>E = " +
            E +
            " GPa · " +
            L("Yield|স্থায়ী বিকৃতির শুরু") +
            " " +
            (y ? y + " MPa" : "-") +
            " · UTS " +
            u +
            " MPa · " +
            L("Break strain|ভাঙার বিকৃতি") +
            " " +
            num(100 * b) +
            "%<p>" +
            L(
              "Room temperature. Nominal A36, annealed C110, Ti grade 5, generic HDPE and unidirectional glass/epoxy along fibres. Ideal elastic, power-law hardening and linear softening branches. Use extension past peak. At rupture the marker shows the last intact state. Dimensions exaggerated.|ঘরের তাপমাত্রায় A36, অ্যানিল করা C110, Ti গ্রেড ৫, সাধারণ HDPE ও আঁশ বরাবর গ্লাস/ইপক্সির উদাহরণ। আদর্শ স্থিতিস্থাপক অংশ, ঘাত সূত্রে শক্তিবৃদ্ধি ও সরলরৈখিক পতন। সর্বোচ্চ বলের পর প্রসারণ বাড়ান। ভাঙলে বিন্দুটি শেষ অক্ষত অবস্থা দেখায়। মাত্রা বাড়িয়ে দেখানো।",
            ) +
            "</p>",
          graph(
            points,
            100 * x,
            s,
            0,
            100 * b,
            Math.ceil(u / 20) * 20,
            "ε (%)",
            "σ (MPa)",
          ),
        );
      };
    } else if (k === 0) {
      const sub = D.fixture;
      driver = "load";
      if (sub === 5) {
        choice("mat", "Adhesive tape|আঠালো টেপ", [
          "Acrylic|অ্যাক্রিলিক",
          "Rubber-based|রাবারভিত্তিক",
        ]);
        control("width", "Width (mm)|প্রস্থ (mm)", 10, 40, 20);
        control("load", "Peel distance (mm)|ছাড়ানোর দূরত্ব (mm)", 0, 100, 35);
        paint = () => {
          let f = (x) =>
              D.width *
              (m ? 0.78 : 1.23) *
              (1 - Math.exp(-x / 4)) *
              (1 + 0.037 * Math.sin(x * 0.63)),
            F = f(D.load);
          report(
            { q: D.load / 100 },
            L("Steady peeling|টেপ ছাড়ানো"),
            "F = " +
              num(F) +
              " N · F/b = " +
              num(F / D.width) +
              " N/mm<p>" +
              L(
                "The clamp travels along the strip. At steady 90° peel, force per width approximates release energy for a flexible, inextensible backing. Illustrative trace.|ক্ল্যাম্প টেপ বরাবর সরে। নমনীয় ও অপ্রসারণশীল টেপে স্থির ৯০° কোণে একক প্রস্থে বল আনুমানিক বিচ্ছেদ শক্তি নির্দেশ করে।",
              ) +
              "</p>",
            curve(f, D.load, 0, 100, D.width * 1.4, "x (mm)", "F (N)"),
          );
        };
      } else {
        choice(
          "mat",
          "Specimen|নমুনা",
          samples.slice(0, 4).map((s) => s[0]),
        );
        const [, GPa, Y, U] = samples[m],
          E = GPa * 1000;
        if (sub === 1) {
          control("area", "A₀ (mm²)", 50, 200, 100);
          control("load", "Load / limit (%)|বল / সীমা (%)", 0, 100, 49);
          paint = () => {
            let end = 0.12,
              fn = (x) => Math.min(E * x, Y + 0.016 * E * (x - Y / E)),
              limit = fn(end),
              s = (D.load * limit) / 100,
              e = s <= Y ? s / E : Y / E + (s - Y) / (0.016 * E);
            report(
              { q: e / end },
              L(
                e < Y / E
                  ? "Elastic compression|স্থিতিস্থাপক সংকোচন"
                  : "Barrelling|মাঝখানে স্ফীতি",
              ),
              "F = " +
                num((s * D.area) / 1000) +
                " kN · σ = " +
                num(s) +
                " MPa · ε = " +
                num(100 * e) +
                "%<p>" +
                L(
                  "Compression magnitudes are positive here. Platen friction restrains the ends. A bilinear model approximates hardening.|সংকোচনের মান ধনাত্মক দেখানো। ঘর্ষণ দুই প্রান্তের বিস্তার কমায়। দুটি সরলরেখায় শক্তিবৃদ্ধি দেখানো হয়েছে।",
                ) +
                "</p>",
              curve(
                (x) => fn(x / 100),
                100 * e,
                0,
                12,
                Math.ceil(limit),
                "ε (%)",
                "σ (MPa)",
              ),
            );
          };
        } else if (sub <= 3) {
          control("span", "Span L (mm)|ব্যবধান L (mm)", 90, 180, 120, 5);
          control("thick", "Thickness h (mm)|পুরুত্ব h (mm)", 3, 9, 6);
          control(
            "load",
            "Total force / yield force (%)|মোট বল / ইয়েল্ড বল (%)",
            0,
            100,
            70,
          );
          paint = () => {
            let l = D.span,
              h = D.thick,
              b = 12,
              a = l / (sub === 2 ? 2 : 3),
              I = (b * h ** 3) / 12,
              lim = (Y * b * h * h) / (3 * a),
              F = (lim * D.load) / 100,
              fn = (z) => (z * a * (3 * l * l - 4 * a * a)) / (48 * E * I),
              delta = fn(F);
            report(
              { q: D.load / 100 },
              L("Elastic flexure|স্থিতিস্থাপক বাঁক"),
              "F = " +
                num(F) +
                " N · σ = " +
                num((3 * F * a) / (b * h * h)) +
                " MPa<br>δ = " +
                fmt(delta) +
                " mm · b = 12 mm · a = " +
                num(a) +
                " mm<p>" +
                L(
                  "The total load acts symmetrically. The nearest load is a from its support. Small deflection model up to first yield, σ = 3Fa/(bh²).|মোট বল সমানভাবে বণ্টিত। সাপোর্ট থেকে নিকটতম ভারের দূরত্ব a। প্রথম ইয়েল্ড পর্যন্ত অল্প বাঁক ধরা হয়েছে।",
                ) +
                "</p>",
              curve(fn, F, 0, lim, fn(lim) * 1.1, "F (N)", "δ (mm)"),
            );
          };
        } else {
          control("dia", "Pin Ø (mm)|পিনের ব্যাস (mm)", 4, 16, 8);
          control(
            "load",
            "Force / break force (%)|বল / ভাঙার বল (%)",
            0,
            100,
            55,
          );
          paint = () => {
            let A = (Math.PI * D.dia ** 2) / 4,
              lim = 0.6 * U,
              q = D.load / 100,
              fn = (x) => (x * 1000) / (2 * A),
              top = (2 * A * lim) / 1000;
            report(
              { q, fracture: q === 1 },
              L(
                q === 1
                  ? "Pin sheared|পিন কেটে গেছে"
                  : "Two shear planes|দুটি শিয়ার তল",
              ),
              "F = " +
                num(q * top) +
                " kN · τ = F/(2A) = " +
                num(q * lim) +
                " MPa<p>" +
                L(
                  "Two sections share the force. The assumed shear limit is 0.6 times tensile strength. The last point is just before separation.|দুটি তল বল ভাগ করে। শিয়ারের সীমা টান শক্তির ০.৬ গুণ ধরা হয়েছে। শেষ বিন্দু বিচ্ছেদের ঠিক আগে।",
                ) +
                "</p>",
              curve(fn, q * top, 0, top, lim * 1.1, "F (kN)", "τ (MPa)"),
            );
          };
        }
      }
    } else if (k === 1) {
      choice("method", "Indenter|চাপ দেওয়ার অগ্রভাগ", [
        "Brinell · HBW",
        "Vickers · HV",
        "Rockwell · HRB",
        "Knoop · HK",
      ]);
      choice(
        "mat",
        "Specimen|নমুনা",
        samples.slice(0, 3).map((s) => s[0]),
      );
      const H = [
        [125, 95, 50],
        [132, 107, 52],
        [70, 60, 30],
        [139, 112, 58],
      ][method][m];
      if (!method) {
        let max = [3000, 2500, 1500][m];
        D.load = Math.min(D.load ?? 1000, max);
        control("load", "F (kgf)", 1000, max, 1000, 500);
      }
      if (method === 1) control("load", "F (kgf)", 5, 50, 20, 5);
      if (method === 3) control("load", "F (gf)", 25, 500, 100, 25);
      control("stroke", "Cycle (%)|চক্র (%)", 0, 100, 100);
      driver = "stroke";
      paint = () => {
        let F = [D.load, D.load, 100, D.load / 1000][method],
          z = (2 * F) / (Math.PI * 10 * H),
          d = [
            Math.sqrt(20 * z - z * z),
            Math.sqrt((1.8544 * F) / H),
            (130 - H) * 0.002,
            Math.sqrt((14.229 * F) / H),
          ][method];
        let t = D.stroke,
          frac = (x) => clamp((x - 28) / 37),
          force = (x) =>
            method === 2
              ? x < 28
                ? (10 * x) / 28
                : x <= 65
                  ? 10 + 90 * frac(x)
                  : 100 - 90 * clamp((x - 65) / 24)
              : F * (x <= 65 ? frac(x) : 1 - clamp((x - 65) / 24));
        let size = [0.053 * d, 0.28 * d, 1.25 * d, 1.32 * d][method];
        report(
          {
            press:
              Math.min(1, t / 28) - (method === 2 ? 0 : clamp((t - 89) / 11)),
            mark: frac(t),
            imprint: clamp(size, 0.044, 0.52),
          },
          t === 100
            ? H + " " + ["HBW 10/" + F, "HV " + F, "HRB", "HK " + F][method]
            : L("Test in progress|পরীক্ষা চলছে"),
          "Fₘₐₓ = " +
            fmt(F) +
            " kgf ≈ " +
            fmt(F * 9.80665) +
            " N<br>" +
            [
              "HBW = 2F / [πD(D − √(D² − d²))] · D = 10 mm",
              "HV = 1.8544 F/d²",
              "HRB = 130 − h/0.002 · 1/16″ · 10 → 100 → 10 kgf",
              "HK = 14.229 F/d²",
            ][method] +
            "<br>" +
            (t === 100
              ? L(
                  [
                    "Diameter|ব্যাস",
                    "Mean diagonal|গড় কর্ণ",
                    "Residual depth|অবশিষ্ট গভীরতা",
                    "Long diagonal|লম্বা কর্ণ",
                  ][method],
                ) +
                " ≈ " +
                fmt(d) +
                " mm"
              : "") +
            "<p>" +
            L(
              "The imprint is enlarged. A reference hardness gives the expected mark under load. Equations use kgf and mm.|ছাপ বড় করে দেখানো। উদাহরণের কঠোরতা থেকে প্রত্যাশিত ছাপের মাপ হিসাব করা হয়। সূত্রে kgf ও mm ব্যবহৃত।",
            ) +
            " " +
            L(
              [
                "A carbide ball leaves a round dent.|কার্বাইড বল গোল ছাপ ফেলে।",
                "A square diamond pyramid leaves four edges.|হীরার পিরামিড চার ধারযুক্ত ছাপ ফেলে।",
                "HRB uses fixed loads. Read depth under the restored minor load.|HRB-তে নির্দিষ্ট বল লাগে। ছোট বল ফিরিয়ে এনে গভীরতা মাপা হয়।",
                "A shallow diamond impression suits thin layers.|অগভীর হীরার ছাপ পাতলা স্তরে উপযোগী।",
              ][method],
            ) +
            "</p>",
          curve(force, t, 0, 100, F * 1.1, L("Cycle (%)|চক্র (%)"), "F (kgf)"),
        );
      };
    } else if (k === 2) {
      choice("method", "Fixture|ফিক্সচার", ["Charpy", "Izod"]);
      choice("mat", "Ferritic steel|ফেরিটিক ইস্পাত", [
        "Fine grain|সূক্ষ্ম দানা",
        "Coarse grain|মোটা দানা",
      ]);
      control("temp", "T (°C)", -120, 120, -10);
      control("swing", "Swing (%)|দোল (%)", 0, 100, 0);
      driver = "swing";
      paint = () => {
        let Tc = (m ? 20 : -30) + (method ? 8 : 0),
          fn = (t) =>
            (method ? 7 : 10) +
            (method ? 97 : 150) / (1 + Math.exp(-(t - Tc) / 14)),
          energy = fn(D.temp),
          beta = Math.acos(Math.cos(2.2) + energy / (20 * 9.81 * 0.75)),
          q = D.swing / 100,
          theta =
            q < 0.5
              ? -2.2 * Math.cos(Math.PI * q)
              : beta * Math.sin((q - 0.5) * Math.PI);
        let ductile = 1 / (1 + Math.exp(-(D.temp - Tc) / 14));
        report(
          { theta, flight: clamp((q - 0.5) * 3), ductile },
          L(
            q < 0.5
              ? "Pendulum release|দোলক ছাড়ুন"
              : ductile < 0.25
                ? "Brittle fracture|ভঙ্গুর ভাঙন"
                : ductile > 0.75
                  ? "Ductile fracture|নমনীয় ভাঙন"
                  : "Transition region|রূপান্তর অঞ্চল",
          ),
          L(
            q < 0.5
              ? "Predicted absorption|সম্ভাব্য শোষণ"
              : "Absorbed energy|শোষিত শক্তি",
          ) +
            " ≈ " +
            fmt(energy) +
            " J · T₅₀ = " +
            Tc +
            " °C<br>E = mgR(cos β − cos α)<br>20 kg · 0.75 m · α = 126.05° · β = " +
            fmt((beta * 180) / Math.PI) +
            "°<p>" +
            L(
              method
                ? "Izod clamps one end vertically. The striker hits above the notch.|আইজডে নমুনা খাড়াভাবে আটকানো হয়। খাঁজের ওপরে আঘাত লাগে।"
                : "Charpy supports a horizontal bar at both ends. The striker hits opposite the notch.|শার্পিতে দুই প্রান্তে রাখা নমুনার খাঁজের উল্টো দিকে আঘাত লাগে।",
            ) +
            " " +
            L(
              "Cold steel absorbs less energy. The illustrative transition curves depend on grain size and fixture. Friction ignored.|ঠান্ডায় ইস্পাত কম শক্তি শোষণ করে। উদাহরণের রূপান্তর রেখা দানার মাপ ও ফিক্সচার অনুযায়ী বদলায়। ঘর্ষণ উপেক্ষিত।",
            ) +
            "</p>",
          curve(fn, D.temp, -120, 120, 160, "T (°C)", "E (J)"),
        );
      };
    } else if (k === 3) {
      choice("env", "Environment|পরিবেশ", [
        "Air|বাতাস",
        "Dilute acid|পাতলা অম্ল",
        "Salt water|লবণপানি",
        "Moist air|আর্দ্র বাতাস",
      ]);
      choice("mode", "Steel surface|ইস্পাতের পৃষ্ঠ", [
        "Uniform|সুষম ক্ষয়",
        "Pitting|গর্ত",
        "Galvanic · Cu/Fe|তামার সংস্পর্শ",
        "Crevice|সরু ফাঁক",
      ]);
      choice("coat", "Barrier|আবরণ", ["Bare|খোলা", "Coated|প্রলেপযুক্ত"]);
      control("time", "Relative exposure (%)|আপেক্ষিক সংস্পর্শ (%)", 0, 100, 55);
      driver = "time";
      paint = () => {
        let mode = D.mode,
          t =
            (D.time / 100) * [0.23, 1, 0.85, 0.56][D.env] * (D.coat ? 0.08 : 1);
        let scene =
          rect(25, 48, 350, 150) +
          rect(
            25,
            48,
            350,
            150,
            "rgba(132,56,18," + (mode ? 0 : t * 0.85) + ")",
          );
        for (let i = 0; i < 380; i++) {
          let x = 39 + ((i * 79) % 322),
            y = 62 + ((i * 43) % 122);
          if (mode === 2) x = 215 + ((i * 29) % 61);
          if (mode === 3) y = 122 + ((i * 17) % 25);
          if (mode === 1 && i % 17) continue;
          let r = (mode === 1 ? 14 : 6) * t * (0.5 + Math.sin(i) * 0.48);
          scene += dot(x, y, r, "#ab5224") + dot(x, y, 0.62 * r, "#472125");
        }
        if (mode === 2) scene += rect(253, 48, 122, 150, "#bd704c");
        if (mode === 3) scene += rect(75, 56, 250, 76);
        if (D.coat) scene += rect(25, 48, 350, 150, "#40e5e54d");
        report(
          scene,
          L(
            [
              "Distributed metal loss|পুরো পৃষ্ঠে ক্ষয়",
              "Local film breakdown|স্থানীয় আবরণ ভাঙন",
              "Steel acts as anode|ইস্পাত অ্যানোড",
              "Restricted transport|চলাচলে বাধা",
            ][mode],
          ),
          L(
            [
              "Wet steel oxidizes over exposed areas.|ভেজা ইস্পাতের উন্মুক্ত অংশে জারণ হয়।",
              "Chlorides promote pits under vulnerable films.|ক্লোরাইড দুর্বল আবরণে গর্ত তৈরি করতে পারে।",
              "Connected copper can accelerate attack on wet steel. Isolate the metals.|তামার সংযোগে ভেজা ইস্পাত দ্রুত ক্ষয় হতে পারে। ধাতু দুটি আলাদা রাখুন।",
              "Oxygen depletion inside a wet gap can localize attack. Seal or drain it.|ভেজা ফাঁকে অক্সিজেন কমলে ক্ষয় কেন্দ্রীভূত হয়। ফাঁক বন্ধ করুন বা পানি সরান।",
            ][mode],
          ) +
            "<p>" +
            L(
              "Assumes a conducting wet film, intermittent outdoors. Colour indicates damage, not rust chemistry or rate. A continuous barrier limits contact.|বাইরে মাঝে মাঝে এবং অন্যত্র পরিবাহী আর্দ্র স্তর ধরা হয়েছে। রং শুধু ক্ষতির চিহ্ন। অখণ্ড প্রলেপ সংস্পর্শ কমায়।",
            ) +
            "</p>",
        );
      };
    } else if (k === 4) {
      choice("method", "Treatment|প্রক্রিয়া", [
        "Anneal|অ্যানিলিং",
        "Normalize|নরমালাইজিং",
        "Harden|হার্ডেনিং",
        "Temper|টেম্পারিং",
      ]);
      choice("cool", "Cooling|শীতলকরণ", [
        "Furnace|চুল্লি",
        "Air|বাতাস",
        "Fast quench|দ্রুত কুইঞ্চ",
      ]);
      control(
        "temp",
        "T (°C)",
        method === 3 ? 150 : 650,
        method === 3 ? 650 : 950,
        method === 3 ? 450 : 820,
        10,
      );
      control("hold", "Hold (min)|সময় (মিনিট)", 0, 120, 40, 5);
      driver = "hold";
      paint = () => {
        const c = D.cool,
          h = D.hold,
          T = D.temp,
          ix = !h
            ? 4
            : method === 3
              ? 3
              : T < 730
                ? 4
                : T < 780 || h < 15
                  ? 5
                  : c;
        let grain = ix === 0 ? 43 : ix === 1 ? 24 : 32;
        if (T > 875 && h > 60) grain *= 1.3;
        let scene = rect(20, 12, 360, 218, "#998a81");
        for (let i = 0; i < 260; i++) {
          let x = 32 + ((i * 157) % 325),
            y = 26 + ((i * 67) % 181);
          if (ix === 2 || ix === 3 || (ix === 5 && i % 2))
            scene += path(
              "M" +
                x +
                " " +
                y +
                "l" +
                Math.sin(i) * 24 +
                " " +
                Math.cos(i) * 21,
              i % 2 ? "#38303b" : "#efe5d0",
              ix === 3 ? 1 : 3,
            );
          else if (i < (360 * 210) / (grain * grain))
            scene +=
              '<g transform="translate(' +
              x +
              " " +
              y +
              ") rotate(" +
              i * 43 +
              ')">' +
              loop(7, (j) =>
                rect(
                  -grain * 0.42,
                  (j * grain) / 10 - grain * 0.3,
                  grain * 0.84,
                  grain * 0.05,
                  j % 2 ? "#493443" : "#f1ddc5",
                ),
              ) +
              "</g>";
        }
        if (ix === 3) {
          const maturity = ((T - 150) / 500) * 0.7 + (h / 120) * 0.3;
          for (let j = 0; j < 150; j++)
            scene += dot(
              25 + ((j * 113) % 343),
              16 + ((j * 173) % 201),
              0.65 + 2.3 * maturity,
              "#2c2531",
            );
        }
        report(
          '<clipPath id="grainI">' +
            rect(20, 12, 360, 218) +
            '</clipPath><g clip-path="url(#grainI)">' +
            scene +
            "</g>",
          L(
            [
              "Coarse pearlite|মোটা পার্লাইট",
              "Fine pearlite|সূক্ষ্ম পার্লাইট",
              "Mostly martensite|মূলত মার্টেনসাইট",
              "Tempered martensite|টেম্পার্ড মার্টেনসাইট",
              "No assured transformation|রূপান্তর নিশ্চিত নয়",
              "Partial or mixed structure|মিশ্র বা আংশিক গঠন",
            ][ix],
          ),
          L(
            [
              "Slow cooling gives wider lamellae and lower hardness.|ধীরে ঠান্ডা হলে স্তরের ফাঁক বাড়ে, কঠোরতা কমে।",
              "Air cooling generally refines pearlite and increases strength.|বাতাসে ঠান্ডা হলে সাধারণত সূক্ষ্ম পার্লাইট হয় ও শক্তি বাড়ে।",
              "A sufficiently rapid quench suppresses diffusion. Hard but prone to cracking.|দ্রুত ঠান্ডায় ব্যাপন বাধা পায়। কঠোরতা বাড়ে, ফাটলের ঝুঁকিও বাড়ে।",
              "Start with quenched steel. Increasing time or temperature usually reduces hardness and improves toughness.|কুইঞ্চ করা ইস্পাত দিয়ে শুরু। সময় বা তাপ বাড়ালে সাধারণত কঠোরতা কমে, ভাঙন সহ্য করার ক্ষমতা বাড়ে।",
              "Check soak and critical temperature.|সময় ও সংকট তাপমাত্রা যাচাই করুন।",
              "Austenitization may be incomplete.|অস্টেনাইট গঠন অসম্পূর্ণ হতে পারে।",
            ][ix],
          ) +
            "<p>" +
            L(
              "Thin eutectoid steel. Cooling overrides the preset. Qualitative regions only, actual kinetics need a CCT diagram. Excess heat and time promote grain growth.|পাতলা ইউটেকটয়েড ইস্পাত। ফল নির্ভর করে নির্বাচিত শীতলকরণে। প্রকৃত রূপান্তর জানতে CCT ডায়াগ্রাম লাগে। অতিরিক্ত সময় ও তাপে দানা বড় হয়।",
            ) +
            "</p>",
        );
      };
    } else if (k === 5) {
      control(
        "amp",
        "Stress amplitude σₐ (MPa)|পীড়নের বিস্তার σₐ (MPa)",
        110,
        240,
        190,
        5,
      );
      control("mean", "Mean stress σₘ (MPa)|গড় পীড়ন σₘ (MPa)", -20, 80, 40, 5);
      const cycleLimit = () =>
        Math.round(1000 * ((430 * (1 - D.mean / 600)) / D.amp) ** 9);
      control(
        "cycles",
        "Number of cycles · N|চক্রের সংখ্যা · N",
        0,
        cycleLimit(),
        Math.round(0.35 * cycleLimit()),
      );
      driver = "cycles";
      paint = () => {
        const Nf = cycleLimit(),
          slider = $('[data-r="cycles"]');
        slider.max = Nf;
        D.cycles = Math.min(Nf, D.cycles);
        slider.value = D.cycles;
        slider.previousElementSibling.value = D.cycles;
        let N = D.cycles,
          q = N / Nf,
          C = 430 * (1 - D.mean / 600),
          fn = (z) => C * 10 ** ((3 - z) / 9),
          phase = Math.sin(2 * Math.PI * q * 12);
        report(
          {
            q,
            damage: q,
            wave: (phase * D.amp) / 240 + D.mean / 240,
            neck: 0,
            fracture: q >= 1,
          },
          L(
            q === 1
              ? "Fatigue failure|ক্লান্তিজনিত ভাঙন"
              : q > 0.32
                ? "Crack growth|ফাটল বৃদ্ধি"
                : "Crack initiation|ফাটলের সূচনা",
          ),
          "N = " +
            N.toLocaleString("en-US") +
            " / " +
            Nf.toLocaleString("en-US") +
            " " +
            L("cycles|চক্র") +
            "<br>σₘᵢₙ = " +
            (D.mean - D.amp) +
            " MPa · σₘₐₓ = " +
            (D.mean + D.amp) +
            " MPa<p>" +
            L(
              "Model steel, UTS 600 MPa. Repeated stress can grow a crack below yield. Higher tensile mean stress reduces life. The S–N point gives predicted failure life. Motion and crack onset are illustrative.|মডেল ইস্পাতের চূড়ান্ত টান শক্তি ৬০০ MPa। ইয়েল্ডের নিচেও বারবার টানে ফাটল বাড়তে পারে। গড় টান বাড়লে আয়ু কমে। S–N বিন্দুতে সম্ভাব্য ভাঙনের চক্র দেখুন। দোলন ও ফাটলের সূচনা প্রতীকী।",
            ) +
            "</p>σₐ = 430(1 − σₘ/600)(Nf/10³)⁻¹ᐟ⁹ MPa",
          curve(fn, Math.log10(Nf), 3, 10, 460, "log₁₀ Nf", "S–N · σₐ (MPa)"),
        );
      };
    } else if (k === 6) {
      control("temp", "Temperature (°C)|তাপমাত্রা (°C)", 500, 700, 600, 5);
      control(
        "stress",
        "Constant stress (MPa)|স্থির পীড়ন (MPa)",
        70,
        160,
        100,
        5,
      );
      const rupture = () =>
        Math.round(
          1000 *
            (100 / D.stress) ** 4 *
            Math.exp((140000 / 8.314) * (1 / (D.temp + 273.15) - 1 / 873.15)) *
            100,
        ) / 100;
      control(
        "hours",
        "Exposure (h)|সময় (ঘণ্টা)",
        0,
        rupture(),
        num(0.38 * rupture()),
        0.01,
      );
      driver = "hours";
      paint = () => {
        let life = rupture(),
          slider = $('[data-r="hours"]');
        slider.max = life;
        D.hours = Math.min(life, D.hours);
        slider.value = D.hours;
        slider.previousElementSibling.value = D.hours;
        let q = D.hours / life,
          strain = (z) => 1.1 * (1 - Math.exp(-z * 17)) + 2.2 * z + 8 * z ** 10,
          e = strain(q),
          div = life > 10000 ? 1000 : 1;
        report(
          {
            q: e / strain(1),
            neck: q ** 8,
            heat: (D.temp - 500) / 200,
            fracture: q === 1,
          },
          L(
            q === 1
              ? "Creep rupture|ক্রিপ ভাঙন"
              : q < 0.2
                ? "Primary · slowing|প্রাথমিক · হার কমে"
                : q < 0.7
                  ? "Secondary · nearly steady|দ্বিতীয় · হার প্রায় স্থির"
                  : "Tertiary · accelerating|তৃতীয় · হার দ্রুত বাড়ে",
          ),
          "t = " +
            fmt(q * life) +
            " h · tᵣ ≈ " +
            fmt(life) +
            " h<br>εᶜ = " +
            num(e) +
            "%<p>" +
            L(
              "Hot turbine and boiler parts can stretch under steady stress. Raise temperature to shorten rupture time. Model alloy, normalized three-stage curve without initial elastic strain.|টারবাইন ও বয়লারের গরম অংশ স্থির পীড়নেও লম্বা হয়। তাপমাত্রা বাড়িয়ে ভাঙনের সময় কমতে দেখুন। উদাহরণের সংকরে তিনটি পর্যায় দেখানো। শুরুর স্থিতিস্থাপক বিকৃতি বাদ।",
            ) +
            "</p>tᵣ = 10³(100/σ)⁴ exp[(140000/R)(1/T − 1/873.15)] h · T (K)",
          curve(
            (x) => strain((x * div) / life),
            (q * life) / div,
            0,
            life / div,
            12,
            div === 1 ? "t (h)" : "t (10³ h)",
            "εᶜ (%)",
          ),
        );
      };
    } else if (k === 7) {
      choice("mat", "Model shaft|নমুনা দণ্ড", [
        "Steel|ইস্পাত",
        "Aluminium|অ্যালুমিনিয়াম",
        "Copper|তামা",
      ]);
      control("dia", "Ø (mm)", 8, 18, 12);
      control("len", "L (mm)", 75, 300, 160, 5);
      control(
        "torque",
        "Torque / break torque (%)|টর্ক / ভাঙনের টর্ক (%)",
        0,
        100,
        54,
        0.1,
      );
      driver = "torque";
      paint = () => {
        const G = [79, 26, 44][m],
          yieldS = [160, 100, 60][m],
          strength = [268, 169, 132][m],
          r = D.dia / 2,
          J = (Math.PI * r ** 4) / 2,
          Tmax = (strength * J) / r / 1000,
          T = (Tmax * D.torque) / 100;
        const gammaAt = (t) => {
          let stress = (t * 1000 * r) / J;
          return (
            (Math.min(stress, yieldS) + 8 * Math.max(0, stress - yieldS)) /
            (G * 1000)
          );
        };
        let gamma = gammaAt(T),
          angle = (gamma * D.len) / r,
          tau = (T * 1000 * r) / J,
          broken = D.torque === 100;
        report(
          { twist: angle * 6, dia: D.dia, fracture: broken },
          L(
            broken
              ? "Shaft fracture|দণ্ডের ভাঙন"
              : tau > yieldS
                ? "Plastic twist|স্থায়ী মোচড়"
                : "Elastic twist|স্থিতিস্থাপক মোচড়",
          ),
          "T = " +
            fmt(T) +
            " N·m · θ = " +
            fmt((angle * 180) / Math.PI) +
            "°<br>τₙ = " +
            num(tau) +
            " MPa · γ = " +
            fmt(gamma) +
            "<br>G = " +
            G +
            " GPa · " +
            L("Nominal torsional strength|নামমাত্র মোচড় শক্তি") +
            " = " +
            strength +
            " MPa<p>" +
            L(
              "The stripe magnifies twist 6×. After shear yield, a reduced slope models plastic flow. Tr/J is then a nominal stress. Values at break are the last intact state.|দাগে মোচড় ৬ গুণ বাড়িয়ে দেখানো। ইয়েল্ডের পর কম ঢালে স্থায়ী বিকৃতি দেখানো হয়েছে। তখন Tr/J নামমাত্র পীড়ন। ভাঙার সময় শেষ অক্ষত অবস্থার মান দেখানো।",
            ) +
            "</p>τₙ = Tr/J · γ = rθ/L · J = πd⁴/32",
          curve(
            (x) => (((gammaAt(x) * D.len) / r) * 180) / Math.PI,
            T,
            0,
            Tmax,
            ((((gammaAt(Tmax) * D.len) / r) * 180) / Math.PI) * 1.1,
            "T (N·m)",
            "θ (°)",
          ),
        );
      };
    } else if (k === 8) {
      choice("mat", "Steel pin / disc|ইস্পাত পিন / ডিস্ক", [
        "Steel|ইস্পাত",
        "Aluminium|অ্যালুমিনিয়াম",
        "Copper|তামা",
      ]);
      control("load", "Normal force (N)|লম্ব বল (N)", 2, 50, 20);
      control(
        "speed",
        "Sliding speed (m/s)|পিছলানোর গতি (m/s)",
        0.1,
        2,
        0.8,
        0.1,
      );
      control("time", "Time (s)|সময় (s)", 0, 300, 80, 0.1);
      driver = "time";
      paint = () => {
        let H = [2200, 960, 540][m],
          K = [0.00014, 0.00026, 0.00021][m],
          mu = [0.52, 0.41, 0.46][m] + 0.037 * Math.log(1 + D.speed),
          W = D.load,
          s = D.speed * D.time,
          fn = (x) => (K * W * x) / H;
        report(
          { rotation: -s * 0.43, wear: clamp(fn(s) * 70), load: W / 50 },
          L("Sliding wear|পিছলে ঘর্ষণজনিত ক্ষয়"),
          "s = " +
            num(s) +
            " m · μ ≈ " +
            num(mu) +
            " · Fᶠ = " +
            num(mu * W) +
            " N<br>V = " +
            fmt(fn(s)) +
            " mm³ · dV/ds = " +
            fmt(fn(1)) +
            " mm³/m<br>dV/dt = " +
            fmt(fn(D.speed)) +
            " mm³/s<p>" +
            L(
              "Dry contact model. Speed changes distance per second and the assumed friction coefficient. Archard wear volume scales with load and distance. Disc rotation is slowed.|শুষ্ক সংযোগে গতি বদলালে প্রতি সেকেন্ডে দূরত্ব ও অনুমিত ঘর্ষণ সহগ বদলায়। আর্চার্ড মডেলে ভার ও দূরত্বের সঙ্গে ক্ষয় বাড়ে। ডিস্কের গতি কমিয়ে দেখানো।",
            ) +
            "</p>V = KWs/H · K = " +
            K +
            " · H = " +
            H +
            " MPa",
          curve(
            (z) => fn(z) * 1000,
            s,
            0,
            D.speed * 300,
            fn(D.speed * 300) * 1100,
            "s (m)",
            "V (10⁻³ mm³)",
          ),
        );
      };
    } else if (k === 9) {
      choice("mat", "Model alloy|মডেল সংকর", [
        "High-strength steel|উচ্চ শক্তির ইস্পাত",
        "Aluminium alloy|অ্যালুমিনিয়াম সংকর",
      ]);
      control(
        "crack",
        "Initial crack a (mm)|প্রাথমিক ফাটল a (mm)",
        22.5,
        27.5,
        25,
        0.1,
      );
      control("load", "Applied force (kN)|প্রয়োগকৃত বল (kN)", 0, 40, 16, 0.1);
      driver = "load";
      paint = () => {
        let ratio = D.crack / 50,
          Kc = m ? 25 : 45,
          Y =
            ((2 + ratio) *
              (0.886 +
                4.64 * ratio -
                13.32 * ratio ** 2 +
                14.72 * ratio ** 3 -
                5.6 * ratio ** 4)) /
            (1 - ratio) ** 1.5;
        let f = (P) => (P * 0.001 * Y) / (0.025 * Math.sqrt(0.05)),
          limit = Kc / f(1),
          P = Math.min(D.load, limit),
          q = P / limit;
        let points = [
          [0, 0],
          [limit, Kc],
        ];
        report(
          { q, ratio: q >= 1 ? 1 : ratio, fracture: q >= 1 },
          L(
            q >= 1
              ? "Unstable crack growth|অনিয়ন্ত্রিত ফাটল বৃদ্ধি"
              : "Mode I · opening|মোড ১ · ফাটল খোলা",
          ),
          "K<sub>I</sub> = " +
            fmt(f(P)) +
            " MPa√m · K<sub>IC</sub> = " +
            Kc +
            " MPa√m<br>P꜀ ≈ " +
            fmt(limit) +
            " kN · B = 25 mm · W = 50 mm<p>" +
            L(
              "A longer crack needs less load to reach the assumed plane-strain toughness. The curve ends at unstable propagation. Only the last intact state is reported. No standard qualification implied.|ফাটল লম্বা হলে ধরা ভাঙনসীমায় পৌঁছাতে কম বল লাগে। অনিয়ন্ত্রিত বিস্তারে রেখা থামে। শেষ অক্ষত অবস্থার হিসাব দেখানো। এটি মানদণ্ড অনুযায়ী যাচাই করা ফল নয়।",
            ) +
            "</p>K<sub>I</sub> = P f(a/W)/(B√W) · f = " +
            fmt(Y),
          graph(
            points,
            P,
            f(P),
            0,
            Math.ceil(limit * 1.12),
            Kc * 1.16,
            "P (kN)",
            "K (MPa√m)",
          ),
        );
      };
    }
    const legacy = k === 3 || k === 4;
    const order = [0, 1, 2, 5, 6, 7, 8, 9, 3, 4];
    const actionBar =
      '<div class="rowI labPlay">' +
      btn("▶ Run|▶ চালান", "run", 1) +
      btn("Ⅱ Pause|Ⅱ থামান", "stop", 0) +
      btn("↺ Reset|↺ শুরুতে", "reset", 0) +
      "</div>";
    const machine =
      '<div class="labView" id="labMount"></div><div class="labTools">' +
      btn("−", "camera", -1) +
      btn("+", "camera", 1) +
      btn("Focus|কাছে দেখুন", "camera", 2) +
      btn("↺ 3D", "camera", 0) +
      "</div>";
    work.innerHTML =
      '<div class="rowI labNav">' +
      order.map((i) => btn(tests[i], "test", i, k === i)).join("") +
      "</div>" +
      '<p class="note">' +
      L(
        "Simplified teaching models · illustrative inputs and predictions, no measured data. Method context|সরলীকৃত শিক্ষামূলক মডেল · উদাহরণভিত্তিক মান ও পূর্বাভাস। পরীক্ষালব্ধ ডেটা নয়। সহায়ক পাঠ",
      ) +
      " · " +
      [
        D.fixture ? "Mechanics of Materials" : "ASTM E8/E8M, D638, D3039",
        "ASTM E10, E92, E18, E384",
        method ? "ASTM E23 · Izod" : "ASTM E23 · Charpy",
        "ASM Handbook 13A",
        "ASM Handbook 4A",
        "Basquin / Goodman",
        "Norton / Arrhenius",
        "Saint-Venant",
        "Archard",
        "ASTM E399 · C(T)",
      ][k] +
      "</p>" +
      (legacy
        ? split(
            '<div class="screen" id="labScene"></div>' + actionBar + controls,
            '<div id="labOut"></div>',
          )
        : '<div class="labGrid"><div class="panel bench"><h2>' +
          L(names[k]) +
          '</h2><div class="viewport">' +
          machine +
          '</div><div class="note">' +
          L(
            "Drag to rotate · Pinch or scroll to zoom · Motion and marks enlarged|টেনে ঘোরান · দুই আঙুল বা স্ক্রলে জুম করুন · গতি ও দাগ বাড়িয়ে দেখানো",
          ) +
          "</div>" +
          actionBar +
          '</div><div class="panel settings">' +
          controls +
          '</div><div class="panel" id="labOut"></div></div>');
    if (!legacy) {
      let el = $("#labMount");
      if (host) el.replaceWith(host);
      else {
        host = el;
        try {
          studio = MILabScene(host);
        } catch {
          host.textContent = L(
            "WebGL 2 is required for 3D. The controls and plots remain available.|3D দেখতে WebGL 2 প্রয়োজন। নিয়ন্ত্রণ ও গ্রাফ ব্যবহার করা যাবে।",
          );
        }
      }
      studio?.resize();
    }
    paint();
    A.slide = (key, v) => {
      cancelAnimationFrame(A.raf);
      A.paused = null;
      D[key] = v;
      paint(key);
    };
    A.act = (key, v) => {
      if (key === "camera") {
        studio?.action(v);
        return;
      }
      cancelAnimationFrame(A.raf);
      if (key === "stop") {
        A.paused = +$('[data-r="' + driver + '"]').value;
        return;
      }
      if (key === "run") {
        let el = $('[data-r="' + driver + '"]'),
          from = A.paused != null && A.paused < +el.max ? A.paused : +el.min,
          end = +el.max;
        A.paused = null;
        let start = performance.now(),
          last = -100;
        function step(t) {
          let q = matchMedia("(prefers-reduced-motion: reduce)").matches
            ? 1
            : clamp(
                (t - start) /
                  ((k === 5 ? 12500 : k === 2 ? 3900 : 7800) *
                    Math.max(0.05, (end - from) / (end - Number(el.min)))),
              );
          if (q === 1 || t - last >= 32) {
            last = t;
            el.value = from + q * (end - from);
            D[driver] = +el.value;
            el.previousElementSibling.value = el.value;
            paint(driver);
          }
          if (q < 1) A.raf = requestAnimationFrame(step);
        }
        step(start);
        return;
      }
      A.paused = null;
      if (key === "test") {
        S.test = v;
        S.d = {};
      } else if (key === "reset") {
        S.d = { fixture: D.fixture, method: D.method, mat: D.mat };
        if (k === 4) S.d.cool = [0, 1, 2, 1][method];
      } else if (key === "fixture") {
        S.d = { fixture: v };
      } else if (key === "method") {
        S.d = { method: v, mat: D.mat };
        if (k === 4) S.d.cool = [0, 1, 2, 1][v];
      } else D[key] = v;
      render();
    };
  };
})();
