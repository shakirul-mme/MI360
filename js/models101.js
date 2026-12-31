(() => {
  const T = window.MI3D,
    pi = Math.PI,
    TAU = 2 * pi,
    { sin, cos } = Math,
    V = (...a) => new T.Vector3(...a),
    repeat = (n, f) => {
      for (let i = 0; i < n; i++) f(i, (i * TAU) / n);
    };
  function texture(w, h, fn) {
    const el = document.createElement("canvas");
    el.width = w;
    el.height = h;
    fn(el.getContext("2d"), w, h);
    let tex = new T.CanvasTexture(el);
    tex.colorSpace = T.SRGBColorSpace;
    tex.anisotropy = 4;
    return tex;
  }
  function studio() {
    const w = 256,
      h = 128,
      data = new Float32Array(w * h * 4);
    for (let i = 0; i < w * h; i++) {
      let x = (i % w) / w,
        y = Math.floor(i / w) / h;
      let v = 0.08 + 0.52 * y,
        tint = 0;
      for (const [cx, cy, sx, sy, k, r] of [
        [0.25, 0.72, 0.105, 0.11, 5, 0.1],
        [0.81, 0.61, 0.028, 0.27, 10, -0.22],
        [0.58, 0.52, 0.06, 0.2, 4, 0.16],
        [0.05, 0.47, 0.009, 0.27, 11, 0],
        [0.42, 0.29, 0.15, 0.018, 2, -0.25],
        [0.53, 0.86, 0.33, 0.036, 3, 0],
      ]) {
        let a = k * Math.exp(-(((x - cx) / sx) ** 8 + ((y - cy) / sy) ** 8));
        v += a;
        tint += a * r;
      }
      data.set([v + tint, v, v - tint, 1], 4 * i);
    }
    let tex = new T.DataTexture(data, w, h, T.RGBAFormat, T.FloatType);
    tex.mapping = T.EquirectangularReflectionMapping;
    tex.needsUpdate = true;
    return tex;
  }
  function build(k, n) {
    const groups = Array.from({ length: n }, (_, i) => {
      let g = new T.Group();
      g.userData.id = i;
      return g;
    });
    let g,
      angle = [0.43, 0.3],
      mats = {},
      maps = [];
    function part(i, dx = 0, dy = 0, dz = 0, outer = false) {
      g = groups[i];
      Object.assign(g.userData, { out: V(dx, dy, dz), outer });
      return g;
    }
    function paint(
      color,
      metalness = 0.65,
      roughness = 0.28,
      map = null,
      alpha = 1,
    ) {
      if (map) maps.push(map);
      return { color, metalness, roughness, map, alpha };
    }
    let steel = paint(0xbcc7d5, 0.91, 0.22),
      brass = paint(0xf6b259, 0.88, 0.23),
      copper = paint(0xe58146, 0.82, 0.22),
      white = paint(0xe7edf3, 0.36, 0.24),
      dark = paint(0x202838, 0.6, 0.35),
      black = paint(0x10111a, 0.15, 0.53),
      blue = paint(0x176093, 0.77, 0.23),
      aqua = paint(0x42b6ba, 0.48),
      ruby = paint(0xc83034),
      glass = paint(0x9ce8ff, 0.4, 0.12, null, 0.15),
      carbon = paint(
        0xffffff,
        0.45,
        0.37,
        texture(128, 128, (c) => {
          for (let y = 0; y < 32; y++)
            for (let x = 0; x < 32; x++) {
              c.fillStyle = (x + y) % 4 < 2 ? "#202634" : "#454e59";
              c.fillRect(x * 4, y * 4, 4, 4);
            }
        }),
      );
    function mesh(geo, mat, x = 0, y = 0, z = 0, rot = [0, 0, 0]) {
      let key = g.userData.id + ":" + (mat.id ??= Object.keys(mats).length + 1);
      if (!mats[key]) {
        let { alpha, id, ...cfg } = mat;
        let m = (mats[key] = new T.MeshStandardMaterial({
          ...cfg,
          side: T.DoubleSide,
          opacity: alpha,
          transparent: alpha < 1,
          depthWrite: alpha === 1,
        }));
        m.userData = { alpha };
      }
      let o = new T.Mesh(geo, mats[key]);
      o.position.set(x, y, z);
      o.rotation.set(...rot);
      o.castShadow = mat.alpha === 1;
      o.receiveShadow = true;
      g.add(o);
      return o;
    }
    function box(x, y, z, w, h, d, m, b = 0, r) {
      return mesh(
        b
          ? new T.RoundedBoxGeometry(w, h, d, 2, b)
          : new T.BoxGeometry(w, h, d),
        m,
        x,
        y,
        z,
        r,
      );
    }
    function plate(x, y, z, w, h, d, m, b = 0.12) {
      let s = new T.Shape(),
        a = w / 2 - b,
        c = h / 2 - b;
      s.moveTo(-a, -h / 2);
      s.lineTo(a, -h / 2);
      s.absarc(a, -c, b, -pi / 2, 0);
      s.absarc(a, c, b, 0, pi / 2);
      s.absarc(-a, c, b, pi / 2, pi);
      s.absarc(-a, -c, b, pi, 1.5 * pi);
      let geo = new T.ExtrudeGeometry(s, {
        depth: d,
        bevelSegments: 2,
        bevelSize: 0.006,
        bevelThickness: 0.005,
        curveSegments: 10,
      });
      geo.center();
      return mesh(geo, m, x, y, z);
    }
    function ball(x, y, z, a, b, c, m) {
      let o = mesh(new T.SphereGeometry(1, 40, 24), m, x, y, z);
      o.scale.set(a, b, c);
      return o;
    }
    function rod(p, q, r, m, end = r, seg = 36) {
      let u = V(...p),
        v = V(...q),
        a = v.clone().sub(u),
        o = mesh(
          new T.CylinderGeometry(end, r, a.length(), seg),
          m,
          ...u.lerp(v, 0.5).toArray(),
        );
      o.quaternion.setFromUnitVectors(V(0, 1, 0), a.normalize());
      return o;
    }
    function disk(x, y, z, r, d, m, r2 = r) {
      return rod([x, y, z - d / 2], [x, y, z + d / 2], r, m, r2, 64);
    }
    function ring(x, y, z, r, t, m, rot) {
      return mesh(new T.TorusGeometry(r, t, 12, 72), m, x, y, z, rot);
    }
    function pipe(points, r, m) {
      return mesh(
        new T.TubeGeometry(
          new T.CatmullRomCurve3(points.map((p) => V(...p))),
          36,
          r,
          10,
        ),
        m,
      );
    }
    function lathe(x, y, z, pts, m, rot) {
      return mesh(
        new T.LatheGeometry(
          pts.map((p) => new T.Vector2(...p)),
          72,
        ),
        m,
        x,
        y,
        z,
        rot,
      );
    }
    function loft(sections, m, steps = 40) {
      let pts = [],
        indices = [];
      sections.forEach(([x, y, z, a, b, ex = 1], j) =>
        repeat(steps, (i, t) => {
          const f = (v) => Math.sign(v) * Math.pow(Math.abs(v), ex);
          pts.push(x, y + a * f(sin(t)), z + b * f(cos(t)));
          if (j) {
            let l = (j - 1) * steps + i,
              h = (j - 1) * steps + ((i + 1) % steps);
            indices.push(l, h, l + steps, h, h + steps, l + steps);
          }
        }),
      );
      let geom = new T.BufferGeometry();
      geom.setAttribute("position", new T.Float32BufferAttribute(pts, 3));
      geom.setIndex(indices);
      geom.computeVertexNormals();
      return mesh(geom, m);
    }
    function badge(label, x, y, z, w, h, m = "#22304a") {
      const tex = texture(512, 128, (c) => {
        c.fillStyle = m;
        c.fillRect(0, 0, 512, 128);
        c.fillStyle = "#efeadc";
        c.font = "bold 61px sans-serif";
        c.textAlign = "center";
        c.fillText(label, 256, 85, 473);
      });
      mesh(new T.PlaneGeometry(w, h), paint(0xffffff, 0.1, 0.56, tex), x, y, z);
    }
    if (k === 0) {
      angle = [-0.53, 0.23];
      part(0, 0, 0, 1.68, true);
      plate(0, 0, 0.213, 2.64, 5.52, 0.042, glass, 0.31);
      part(1, 0, 0, 1.02, true);
      plate(0, 0, 0.171, 2.65, 5.53, 0.026, black, 0.31);
      let screen = texture(512, 1080, (c, w, h) => {
        let grd = c.createLinearGradient(0, 0, w, h);
        grd.addColorStop(0, "#131528");
        grd.addColorStop(0.5, "#203f60");
        grd.addColorStop(1, "#090d20");
        c.fillStyle = grd;
        c.fillRect(0, 0, w, h);
        repeat(6, (i) => {
          let gr = c.createRadialGradient(
            120 + i * 64,
            810,
            60,
            120 + i * 64,
            810,
            440,
          );
          gr.addColorStop(0, "#03091d");
          gr.addColorStop(0.78, "#122343");
          gr.addColorStop(0.97, i % 2 ? "#4bcac5" : "#ee8661");
          gr.addColorStop(1, "#ffeac6");
          c.fillStyle = gr;
          c.beginPath();
          c.arc(120 + i * 64, 810, 440 - i * 23, 0, TAU);
          c.fill();
        });
        c.fillStyle = "white";
        c.font = "104px sans-serif";
        c.textAlign = "center";
        c.fillText("09:41", 256, 224);
        c.font = "24px sans-serif";
        c.fillText("M I    3 6 0", 256, 277);
        c.fillRect(188, 1040, 136, 6);
      });
      let sm = paint(0xffffff, 0.13, 0.25, screen);
      let dis = plate(0, 0, 0.195, 2.51, 5.38, 0.005, sm, 0.25);
      let uv = dis.geometry.attributes.uv,
        P = dis.geometry.attributes.position;
      for (let i = 0; i < uv.count; i++)
        uv.setXY(i, P.getX(i) / 2.51 + 0.5, P.getY(i) / 5.38 + 0.5);
      dis.material.emissiveMap = screen;
      dis.material.emissive.setScalar(0.55);
      plate(0, 2.42, 0.21, 0.73, 0.175, 0.01, black, 0.08);
      disk(0.24, 2.42, 0.22, 0.057, 0.02, blue);
      part(2, -1.55, 0.28, 0.4);
      plate(-0.46, 1.68, 0.07, 1.37, 1.12, 0.08, paint(0x154643), 0.09);
      box(-0.58, 1.7, 0.138, 0.71, 0.69, 0.046, dark, 0.018);
      badge("MI 360", -0.58, 1.7, 0.165, 0.61, 0.16);
      repeat(7, (i) =>
        box(
          0.015,
          1.27 + 0.13 * i,
          0.132,
          0.22,
          0.08,
          0.05,
          i % 2 ? steel : brass,
        ),
      );
      part(3, 0, 0, 0.53, true);
      plate(0, -0.61, 0.064, 2.12, 3.16, 0.08, dark);
      badge("Li-ion", 0, -0.52, 0.113, 1, 0.24);
      part(4, 0.3, -0.1, -0.3);
      repeat(7, (i) =>
        box(0, -0.61, -0.032 + i * 0.007, 2, 3, 0.006, i % 2 ? copper : black),
      );
      part(5, 1.65, 0.04, 0.55);
      repeat(5, (i) =>
        box(0.41 + i * 0.092, 0.92, 0.08, 0.066, 2.31, 0.03, copper),
      );
      part(6, 0, 0, 0, true);
      for (let a of [-1, 1]) {
        box(a * 1.31, 0, 0, 0.115, 5.05, 0.4, steel, 0.055);
        box(0, a * 2.72, 0, 2.14, 0.12, 0.4, steel, 0.05);
        box(a * 1.38, 0.68, 0, 0.06, 0.7, 0.12, dark, 0.03);
        for (let b of [-1, 1])
          box(a * 1.155, b * 2.515, 0, 0.4, 0.48, 0.38, steel, 0.19);
      }
      part(7, 0, 0, -1.68, true);
      plate(0, 0, -0.184, 2.66, 5.52, 0.059, paint(0x9ca5ad, 0.71, 0.33), 0.31);
      plate(0.55, 1.85, -0.24, 1.34, 1.4, 0.09, steel, 0.24);
      part(8, 0, 0, -0.98);
      plate(0, -0.35, -0.1, 2.25, 3.86, 0.04, carbon);
      part(9, 1.12, 0.6, -2.12);
      for (let [x, y] of [
        [0.85, 2.17],
        [0.85, 1.52],
        [0.25, 1.83],
      ]) {
        disk(x, y, -0.315, 0.291, 0.17, steel);
        disk(x, y, -0.408, 0.256, 0.04, black);
        ring(x, y, -0.433, 0.17, 0.018, blue);
        ball(x, y, -0.438, 0.14, 0.14, 0.03, paint(0x172649, 0.82, 0.08));
      }
      part(10, -1, -0.4, -0.53);
      disk(-0.76, -2.43, 0, 0.205, 0.15, steel);
      ring(-0.76, -2.43, 0.085, 0.13, 0.04, black);
      part(11, 0, 0, 2.37, true);
      plate(
        0,
        0,
        0.251,
        2.62,
        5.5,
        0.009,
        paint(0x92deff, 0.42, 0.15, null, 0.1),
        0.31,
      );
    }
    if (k === 1) {
      angle = [-0.72, 0.29];
      let enamel = paint(0x3b91bd, 0.62, 0.19),
        tint = paint(0x122539, 0.52, 0.11);
      part(9, 0, 1.64, 0, true);
      loft(
        [
          [-3.31, 0.04, 0, 0.19, 0.82],
          [-3.2, 0.05, 0, 0.37, 1.17, 0.5],
          [-2.72, 0.15, 0, 0.47, 1.29, 0.55],
          [-2, 0.23, 0, 0.54, 1.34, 0.61],
          [-1.34, 0.2, 0, 0.53, 1.26, 0.56],
          [0, 0.16, 0, 0.54, 1.23, 0.52],
          [1.26, 0.19, 0, 0.6, 1.31, 0.54],
          [2, 0.24, 0, 0.61, 1.37, 0.63],
          [2.89, 0.23, 0, 0.53, 1.26, 0.52],
          [3.16, 0.21, 0, 0.42, 1.17, 0.54],
          [3.17, 0.21, 0, 0, 0],
        ],
        enamel,
      );
      box(-3.306, 0.04, 0, 0.055, 0.4, 1.65, dark, 0.026);
      box(-3.34, 0.072, 0, 0.015, 0.28, 1.25, black);
      repeat(8, (i) =>
        box(-3.36, 0.08, -0.55 + i * 0.16, 0.02, 0.21, 0.026, steel),
      );
      loft(
        [
          [-1.73, 0.6, 0, 0.015, 1],
          [-1.21, 0.76, 0, 0.19, 1.055, 0.6],
          [-0.45, 0.93, 0, 0.39, 1.01, 0.46],
          [0.15, 0.98, 0, 0.43, 0.98, 0.48],
          [0.91, 0.95, 0, 0.396, 1, 0.44],
          [1.79, 0.73, 0, 0.12, 1.105, 0.54],
          [2.22, 0.66, 0, 0, 1],
        ],
        tint,
      );
      for (let a of [-1, 1]) {
        pipe(
          [
            [-1.65, 0.63, a * 1.02],
            [-0.47, 1.27, a * 0.89],
            [0.8, 1.32, a * 0.91],
            [2.1, 0.71, a * 1.1],
          ],
          0.055,
          enamel,
        );
        rod([0.24, 0.68, 1.062 * a], [0.28, 1.36, 0.918 * a], 0.047, dark);
        box(-2.99, 0.405, 0.93 * a, 0.53, 0.104, 0.54, white, 0.05, [
          0,
          -0.25 * a,
          0.24,
        ]);
        box(3.145, 0.45, 0.82 * a, 0.08, 0.11, 0.67, ruby, 0.04);
        for (let x of [-1.16, 0.176, 1.19])
          pipe(
            [
              [x, 0.578, a * 1.173],
              [x, 0.41, a * 1.25],
              [x + 0.061, 0.089, a * 1.253],
              [x + 0.046, -0.21, a * 1.17],
            ],
            0.008,
            dark,
          );
        rod([-0.965, 0.798, a * 1.045], [-0.89, 0.817, a * 1.258], 0.056, dark);
        box(-0.88, 0.83, 1.265 * a, 0.35, 0.146, 0.29, enamel, 0.07);
        box(0, -0.29, a * 1.217, 3, 0.135, 0.14, black, 0.06);
        for (let x of [-0.12, 1.12])
          box(x, 0.45, a * 1.254, 0.28, 0.05, 0.05, steel, 0.02);
      }
      part(11, 0, 2.47, 0, true);
      loft(
        [
          [-0.57, 1.249, 0, 0.015, 0.782, 0.55],
          [-0.412, 1.302, 0, 0.031, 0.884, 0.44],
          [0.15, 1.383, 0, 0.039, 0.89, 0.37],
          [0.784, 1.348, 0, 0.036, 0.878, 0.42],
          [1.114, 1.252, 0, 0.021, 0.808, 0.51],
        ],
        carbon,
      );
      part(12, 0, -0.64, 0, true);
      for (let s of [-1, 1])
        for (let x of [-2.06, 2.03]) {
          let z = s * 1.24;
          disk(x, -0.15, z, 0.67, 0.45, black);
          ring(x, -0.15, z + 0.13 * s, 0.564, 0.126, black);
          disk(x, -0.15, 1.47 * s, 0.492, 0.052, dark);
          ring(x, -0.15, 1.507 * s, 0.47, 0.021, steel);
          repeat(10, (i, t) =>
            box(
              x + 0.28 * sin(t),
              -0.15 + 0.28 * cos(t),
              s * 1.513,
              0.058,
              0.389,
              0.045,
              steel,
              0.015,
              [0, 0, -t + 0.16],
            ),
          );
          disk(x, -0.15, 1.55 * s, 0.116, 0.05, steel);
        }
      part(0, 0, -1.23, 0);
      repeat(10, (i) =>
        box(-1.19 + i * 0.26, -0.096, 0, 0.246, 0.24, 1.86, blue, 0.02),
      );
      for (let j = 1; j <= 4; j++) {
        part(j, -1.55 + j * 0.31, -1.72 - (j - 1) * 0.44, 0);
        box(
          0,
          -0.24 - j * 0.019,
          0,
          2.56,
          0.015,
          1.88,
          [null, dark, carbon, white, copper][j],
        );
      }
      part(5, 0, -4.34, 0, true);
      box(0, -0.38, 0, 2.83, 0.11, 2.08, steel, 0.05);
      part(6, -1.31, 0, 0);
      repeat(13, (i) =>
        ring(-2, 0.12, -0.48 + i * 0.08, 0.35, 0.045, copper, [0, pi / 2, 0]),
      );
      part(7, -1.3, 0, 1.34);
      rod([-2, 0.12, -0.6], [-2, 0.12, 0.6], 0.24, steel);
      repeat(8, (i, t) =>
        box(
          -2 + 0.255 * sin(t),
          0.12 + 0.255 * cos(t),
          0,
          0.15,
          0.046,
          0.91,
          i % 2 ? blue : ruby,
          0,
          [0, 0, -t],
        ),
      );
      part(8, 1.54, 0, 0);
      box(2, 0.19, 0, 1, 0.44, 1.5, dark, 0.06);
      repeat(10, (i) =>
        box(1.58 + i * 0.09, 0.44, 0, 0.039, 0.104, 1.39, steel),
      );
      part(10, 0, -3.65, 0);
      box(0, -0.34, 0, 2.66, 0.028, 1.92, aqua);
      repeat(7, (i) =>
        box(0, -0.316, i * 0.25 - 0.75, 2.56, 0.015, 0.04, steel),
      );
    }
    if (k === 2) {
      angle = [-0.93, 0.41];
      part(0, 0, 1.19, 0, true);
      loft(
        [
          [-4.44, 0, 0, 0, 0],
          [-4.35, 0, 0, 0.17, 0.2],
          [-4.07, 0.025, 0, 0.34, 0.367],
          [-3.62, 0.088, 0, 0.527, 0.5],
          [-3.09, 0.1, 0, 0.58, 0.55],
          [2.14, 0.1, 0, 0.58, 0.55],
          [2.84, 0.18, 0, 0.48, 0.45],
          [3.77, 0.31, 0, 0.26, 0.26],
          [4.45, 0.43, 0, 0.064, 0.064],
          [4.53, 0.43, 0, 0, 0],
        ],
        white,
      );
      ball(-3.811, 0.334, 0, 0.386, 0.156, 0.382, dark);
      function foil(pts, z, m, h = 0.064) {
        let shape = new T.Shape(pts.map((v) => new T.Vector2(...v)));
        return mesh(
          new T.ExtrudeGeometry(shape, {
            depth: h,
            bevelThickness: 0.02,
            bevelSize: 0.022,
            bevelSegments: 2,
          }),
          m,
          0,
          0,
          z,
        );
      }
      foil(
        [
          [2.62, 0.43],
          [3.89, 1.93],
          [4.28, 1.94],
          [4.11, 0.39],
        ],
        -0.054,
        blue,
        0.108,
      );
      for (let s of [-1, 1]) {
        repeat(25, (i) =>
          ball(-2.93 + 0.212 * i, 0.19, 0.545 * s, 0.048, 0.071, 0.014, dark),
        );
        box(-0.11, -0.052, 0.532 * s, 6.11, 0.067, 0.018, blue);
        foil(
          [
            [2.96, 0],
            [4.05, 1.77 * s],
            [4.39, 1.77 * s],
            [4.07, 0],
          ],
          0,
          white,
        ).rotation.x = pi / 2;
        g.children.at(-1).position.y = 0.4;
      }
      part(2, 0, 0.21, 0, true);
      for (let s of [-1, 1]) {
        let a = foil(
          [
            [-1.36, 0],
            [1.59, 4.15 * s],
            [1.99, 4.18 * s],
            [1.28, 1.44 * s],
            [1.26, 0],
          ],
          0,
          steel,
          0.118,
        );
        a.rotation.x = pi / 2;
        a.position.y = -0.09;
        rod(
          [1.69, -0.116, s * 4.11],
          [1.95, 0.343, s * 4.4],
          0.09,
          blue,
          0.041,
        );
        foil(
          [
            [-1.31, -0.421],
            [-0.09, -0.136],
            [0.49, -0.135],
            [-0.629, -0.605],
          ],
          1.79 * s - 0.092,
          white,
          0.184,
        );
      }
      for (let s of [-1, 1]) {
        let z = s * 1.79,
          y = -0.823,
          R = [0, 0, -pi / 2];
        part(7, 0, -1.24, s * 1.57, true);
        lathe(
          -1,
          y,
          z,
          [
            [0.39, -0.89],
            [0.51, -0.9],
            [0.57, -0.74],
            [0.57, -0.4],
            [0.51, 0.23],
            [0.36, 0.65],
            [0.29, 0.65],
            [0.46, 0.19],
            [0.46, -0.81],
            [0.39, -0.89],
          ],
          blue,
          R,
        );
        ring(-1.86, y, z, 0.476, 0.064, steel, [0, pi / 2, 0]);
        part(1, -1.47, -1.36, 0);
        rod([-1.914, y, z], [-1.56, y, z], 0.039, dark, 0.158);
        repeat(22, (i, t) => {
          let points = [];
          repeat(9, (j) => {
            let r = 0.103 + j * 0.042,
              a = t + 0.32 * (j / 8) ** 1.7;
            points.push([
              -1.756 + (0.092 * j) / 8,
              y + r * cos(a),
              z + r * sin(a),
            ]);
          });
          let b = loftBlade(points, t);
          mesh(b, steel);
        });
        function loftBlade(pts, t) {
          let v = [],
            ind = [];
          pts.forEach(([x, y, z], i) => {
            let a = t + (0.29 * i) / 8;
            v.push(x, y, z, x + 0.063, y - 0.071 * sin(a), z + 0.071 * cos(a));
            let j = i * 2;
            if (i) ind.push(j - 2, j - 1, j, j - 1, j + 1, j);
          });
          let geo = new T.BufferGeometry();
          geo.setAttribute("position", new T.Float32BufferAttribute(v, 3));
          geo.setIndex(ind);
          geo.computeVertexNormals();
          return geo;
        }
        part(3, 1.75, -1.27, 0);
        repeat(4, (i) => {
          let u = -0.907 + i * 0.137;
          rod(
            [u, y, z],
            [u + 0.087, y, z],
            0.173 - 0.009 * i,
            steel,
            0.162 - 0.009 * i,
          );
          repeat(24, (j, t) => {
            let a = t + 0.113 * i,
              r = 0.246 - 0.016 * i;
            box(
              u + 0.05,
              y + r * cos(a),
              z + r * sin(a),
              0.076,
              0.187 - 0.02 * i,
              0.022,
              i % 2 ? steel : dark,
              0,
              [a, 0.36, 0],
            );
          });
        });
        rod([-0.48, y, z], [-0.05, y, z], 0.201, dark, 0.028);
        part(4, 1.06, -1.48, 0);
        ring(-0.951, y, z, 0.319, 0.04, white, [0, pi / 2, 0]);
        part(6, 0.28, -1.4, 0);
        lathe(
          -1.241,
          y,
          z,
          [
            [0.328, -0.198],
            [0.386, -0.14],
            [0.374, 0.149],
            [0.3, 0.21],
            [0.328, -0.198],
          ],
          copper,
          R,
        );
        part(5, 0, -2.17, 0);
        disk(0.45, -0.446, 0.31 * s, 0.183, 0.105, dark);
        ring(0.45, -0.446, 0.38 * s, 0.108, 0.029, steel);
      }
    }
    if (k === 3 || k === 33) {
      angle = [-0.55, 0.94];
      part(5, 0, -1.38, 0, true);
      box(0, -0.28, 0, 4.45, 0.24, 4.45, paint(0x105349), 0.08);
      for (let s of [-1, 1])
        repeat(20, (i) => {
          let a = -1.91 + i * 0.201;
          box(a, -0.145, 2 * s, 0.099, 0.031, 0.17, brass);
          box(2 * s, -0.145, a, 0.17, 0.031, 0.099, brass);
        });
      repeat(14, (i) =>
        repeat(14, (j) =>
          box(
            -1.94 + i * 0.3,
            -0.432,
            -1.94 + j * 0.3,
            0.154,
            0.06,
            0.154,
            brass,
          ),
        ),
      );
      part(0, 0, -0.65, 0);
      box(0, -0.074, 0, 3, 0.137, 3, paint(0x38488b, 0.85, 0.17), 0.04);
      part(1, 0, 0, 0);
      repeat(7, (i) =>
        repeat(7, (j) =>
          box(
            -1.21 + 0.406 * i,
            0.026,
            -1.21 + 0.406 * j,
            0.368,
            0.041,
            0.368,
            blue,
          ),
        ),
      );
      part(4, 0, 0.53, 0);
      box(
        0,
        0.059,
        0,
        2.91,
        0.018,
        2.91,
        paint(0x82dce3, 0.5, 0.3, null, 0.72),
      );
      part(2, 0, 1.04, 0);
      repeat(27, (i) => {
        let a = -1.32 + i * 0.101;
        box(a, 0.084, 0, 0.038, 0.023, 2.77, copper);
        box(0, 0.115, a, 2.77, 0.02, 0.022, brass);
      });
      part(3, 0, 1.63, 0);
      box(
        0,
        0.151,
        0,
        2.97,
        0.048,
        2.97,
        paint(0x5883ba, 0.51, 0.24, null, 0.66),
      );
      part(6, 0, 2.18, 0);
      box(0, 0.2, 0, 2.86, 0.047, 2.86, white);
      part(7, 0, 2.94, 0, true);
      box(0, 0.348, 0, 3.72, 0.235, 3.72, steel, 0.091);
      if (k === 3) {
        badge("MI   /   360", 0, 0.469, 0, 2.32, 0.58, "#525d69");
        g.children.at(-1).rotation.x = -pi / 2;
      } else {
        repeat(16, (i) =>
          box(-1.47 + i * 0.195, 0.471, 0, 0.064, 0.013, 3.1, steel, 0.004),
        );
      }
      for (let s of [-1, 1])
        box(s * 1.735, 0.05, 0, 0.155, 0.36, 3.38, steel, 0.041);
    }
    if (k === 4) {
      angle = [-0.37, 0.17];
      let ceramic = paint(0xffddb4, 0.15, 0.136);
      part(0, -0.2, -1.53, 0);
      lathe(
        -0.56,
        0,
        0,
        [
          [0, -3.26],
          [0.089, -3.23],
          [0.136, -3.07],
          [0.153, -2.1],
          [0.204, -1.2],
          [0.38, -0.43],
          [0.431, 0.09],
          [0.399, 0.23],
          [0, 0.234],
        ],
        steel,
      );
      part(1, -0.2, -0.87, 0);
      let porous = texture(256, 256, (c) => {
        c.fillStyle = "#827972";
        c.fillRect(0, 0, 256, 256);
        repeat(19000, (i) => {
          c.fillStyle = i % 2 ? "#a8a59b" : "#544f4b";
          c.fillRect(Math.random() * 256, Math.random() * 256, 2, 2);
        });
      });
      lathe(
        -0.56,
        0,
        0,
        [
          [0.208, -1.18],
          [0.388, -0.43],
          [0.443, 0.09],
          [0.39, 0.1],
          [0.204, -1.18],
        ],
        paint(0xffffff, 0.4, 0.69, porous),
      );
      part(2, 0.012, 0, 0);
      rod([-0.56, 0.1, 0], [0.406, 1.124, 0], 0.316, steel, 0.15);
      rod([0.027, 0.728, 0], [0.392, 1.12, 0], 0.194, brass, 0.164);
      part(3, 0.37, 0.5, 0);
      ball(0.52, 1.261, 0, 0.674, 0.674, 0.674, ceramic);
      for (let i = 4; i <= 5; i++) {
        part(i, (i - 3) * 0.53, (i - 3) * 1.03, 0, true);
        let a = i === 4 ? 0.697 : 0.88,
          b = i === 4 ? 0.866 : 1.069;
        let profile = [];
        repeat(33, (j) =>
          profile.push([b * cos((j * pi) / 64), b * sin((j * pi) / 64)]),
        );
        repeat(33, (j) =>
          profile.push([a * sin((j * pi) / 64), a * cos((j * pi) / 64)]),
        );
        profile.push([b, 0]);
        lathe(
          0.52,
          1.261,
          0,
          profile,
          i === 4 ? white : steel,
          [0.24, 0, -0.63],
        );
      }
    }
    if (k === 5) {
      angle = [0.47, 0.79];
      part(0, 0, 2.12, 0, true);
      box(0, 0.249, 0, 5.6, 0.056, 3.53, glass, 0.027);
      part(1, 0, 2.69, 0, true);
      box(
        0,
        0.298,
        0,
        5.54,
        0.026,
        3.5,
        paint(0x5556cc, 0.55, 0.22, null, 0.075),
      );
      part(2, 0, 1.53, 0, true);
      box(
        0,
        0.181,
        0,
        5.49,
        0.044,
        3.46,
        paint(0xab5460, 0.47, 0.18, null, 0.12),
      );
      part(3, 0, 0.35, 0);
      box(0, 0.029, 0, 5.53, 0.064, 3.52, white);
      repeat(8, (i) =>
        repeat(5, (j) => {
          let x = -2.377 + i * 0.679,
            z = -1.36 + j * 0.68;
          box(
            x,
            0.094,
            z,
            0.664,
            0.063,
            0.664,
            paint(i % 3 ? 0x0d204e : 0x14234d, 0.09, 0.61),
            0.03,
          );
        }),
      );
      part(4, 0, 0.94, 0);
      repeat(24, (i) =>
        box(-2.614 + i * 0.227, 0.132, 0, 0.016, 0.009, 3.39, steel),
      );
      repeat(46, (i) =>
        box(0, 0.14, -1.679 + i * 0.074, 5.42, 0.007, 0.006, steel),
      );
      part(5, 0, -0.36, 0);
      box(0, -0.037, 0, 5.57, 0.051, 3.52, paint(0xdddada, 0.09, 0.45));
      part(6, 0, -1.14, 0, true);
      for (let s of [-1, 1]) {
        box(s * 2.861, 0.069, 0, 0.12, 0.513, 3.81, steel, 0.024);
        box(0, 0.069, s * 1.84, 5.64, 0.513, 0.127, steel, 0.022);
      }
    }
    if (k === 6) {
      angle = [0.412, 0.19];
      part(0, 0, -1.25, 0, true);
      rod([0, -3.66, 0], [0, 0.72, 0], 0.198, white, 0.095);
      rod([0, -3.66, 0], [0, -3.52, 0], 0.42, steel, 0.38);
      repeat(4, (i) =>
        rod([0, -3.02 + i, 0], [0, -2.993 + i, 0], 0.188 - 0.024 * i, steel),
      );
      part(1, 0, 0.06, 1.79, true);
      repeat(3, (i, t) => {
        let a = t + 0.28,
          pts = [
            [0, 0.18],
            [0.078, 0.33],
            [0.226, 0.664],
            [0.184, 1.04],
            [0.11, 1.59],
            [0.025, 2.59],
            [-0.023, 2.64],
            [-0.05, 1.54],
            [-0.085, 0.39],
          ];
        let shape = new T.Shape(pts.map((v) => new T.Vector2(...v)));
        let geo = new T.ExtrudeGeometry(shape, {
          depth: 0.056,
          bevelSegments: 4,
          bevelSize: 0.027,
          bevelThickness: 0.027,
        });
        mesh(geo, white, 0, 0.8, 0.78, [0, 0, a]);
        rod(
          [-0.16 * sin(a), 0.8 + 0.16 * cos(a), 0.804],
          [-0.43 * sin(a), 0.8 + 0.43 * cos(a), 0.804],
          0.093,
          steel,
          0.086,
        );
        rod(
          [-2.46 * sin(a), 0.8 + 2.46 * cos(a), 0.81],
          [-2.65 * sin(a), 0.8 + 2.65 * cos(a), 0.81],
          0.052,
          ruby,
          0.014,
        );
      });
      part(2, 0, 0, 2.75, true);
      ball(0, 0.8, 0.924, 0.29, 0.29, 0.426, white);
      part(3, 0.87, 0.07, 0.292);
      disk(0, 0.8, 0.36, 0.094, 1.19, steel);
      disk(0, 0.8, 0.54, 0.242, 0.125, steel);
      part(4, 0, 0, -1.23);
      repeat(14, (i, a) =>
        box(
          0.222 * sin(a),
          0.8 + 0.222 * cos(a),
          -0.17,
          0.086,
          0.108,
          0.36,
          i % 2 ? blue : ruby,
          0.013,
          [0, 0, -a],
        ),
      );
      part(5, 0, 0, -2.37);
      repeat(10, (i) => ring(0, 0.8, -0.36 + i * 0.046, 0.305, 0.025, copper));
      part(6, 0, 1.42, -2.05, true);
      box(0, 0.8, -0.165, 0.813, 0.83, 1.618, white, 0.132);
      repeat(8, (i) =>
        box(0.406, 0.81, -0.765 + 0.052 * i, 0.013, 0.28, 0.024, dark),
      );
      box(0, 0.8, -0.973, 0.54, 0.37, 0.034, blue, 0.016);
    }
    if (k === 7) {
      angle = [0.53, 0.34];
      part(0, 0, 1.53, 0, true);
      lathe(
        0,
        0,
        0,
        [
          [2, -1.22],
          [2.06, -1.13],
          [1.097, 1.21],
          [1.02, 1.28],
          [0.94, 1.28],
          [1.962, -1.22],
        ],
        white,
      );
      for (let j = 0; j < 4; j++) {
        let t = (j * pi) / 2;
        let o = box(
          1.505 * sin(t),
          0.151,
          1.505 * cos(t),
          0.714,
          0.544,
          0.108,
          dark,
          0.053,
        );
        o.rotation.order = "YXZ";
        o.rotation.y = t;
        o.rotation.x = -0.39;
        let b = box(
          1.566 * sin(t),
          0.151,
          1.566 * cos(t),
          0.58,
          0.406,
          0.107,
          blue,
          0.048,
        );
        b.rotation.copy(o.rotation);
      }
      part(1, 0, -1.64, 0, true);
      lathe(
        0,
        0,
        0,
        [
          [0, -1.91],
          [0.68, -1.85],
          [1.34, -1.757],
          [1.95, -1.54],
          [2.09, -1.37],
          [2.06, -1.25],
          [0, -1.25],
        ],
        paint(0x442b24, 0.26, 0.7),
      );
      part(2, 0, -0.74, 0, true);
      repeat(40, (i, t) =>
        box(
          2.039 * sin(t),
          -1.212,
          2.039 * cos(t),
          0.31,
          0.269,
          0.112,
          carbon,
          0.018,
          [0, t, 0],
        ),
      );
      part(3, 0, 0.6, 0);
      rod([0, -0.961, 0], [0, 0.911, 0], 1.104, steel, 0.76);
      repeat(4, (i, t) =>
        ball(0.95 * sin(t), -0.331, 0.95 * cos(t), 0.41, 0.65, 0.41, brass),
      );
      part(4, 0, 2.64, 0, true);
      rod([0, 1.216, 0], [0, 1.517, 0], 1.089, dark, 0.851);
      repeat(3, (i) =>
        ring(0, 1.54 + i * 0.119, 0, 0.673, 0.067, steel, [pi / 2, 0, 0]),
      );
      rod([0, 1.432, 0], [0, 1.806, 0], 0.596, dark);
      repeat(12, (i, t) =>
        rod(
          [0.829 * sin(t), 1.48, 0.829 * cos(t)],
          [0.829 * sin(t), 1.62, 0.829 * cos(t)],
          0.052,
          brass,
        ),
      );
      part(5, 0, -0.23, 0);
      repeat(8, (i, t) => {
        let u = sin(t),
          v = cos(t);
        rod(
          [1.51 * u, -0.935, 1.51 * v],
          [2 * u, -0.978, 2 * v],
          0.092,
          dark,
          0.175,
        );
        rod(
          [1.972 * u, -0.974, 1.972 * v],
          [2.05 * u, -0.982, 2.05 * v],
          0.168,
          steel,
          0.18,
        );
      });
    }
    if (k === 8) {
      angle = [-0.648, 0.37];
      part(0, 0, 0, -1.96, true);
      box(0, 0, -0.484, 3.74, 4.52, 0.12, steel, 0.059);
      for (let s of [-1, 1])
        box(1.788 * s, 0, 0, 0.176, 4.46, 1.01, steel, 0.075);
      part(1, 0, 0, -1.13);
      box(0, 0, -0.36, 3.34, 4.21, 0.081, copper);
      box(-1.033, 2.28, -0.36, 0.59, 0.676, 0.096, copper);
      part(2, 0, 0, -0.51);
      box(0, 0, -0.18, 3.26, 4.083, 0.254, carbon, 0.027);
      part(3, 0, 0, 0.09);
      box(0, 0, -0.015, 3.342, 4.139, 0.06, white, 0.023);
      part(4, 0, 0, 0.64);
      box(
        0,
        0,
        0.043,
        3.308,
        4.113,
        0.045,
        paint(0x3ad6d0, 0.17, 0.11, null, 0.67),
      );
      part(5, 0, 0, 1.32);
      box(0, 0, 0.197, 3.262, 4.08, 0.223, blue, 0.036);
      part(6, 0, 0, 1.93);
      box(0, 0, 0.35, 3.34, 4.21, 0.08, steel);
      box(1.033, 2.28, 0.35, 0.59, 0.676, 0.096, steel);
      part(7, 0, 0, 2.81, true);
      box(0, 0, 0.484, 3.649, 4.49, 0.113, paint(0x176582, 0.56, 0.23), 0.055);
      box(0, 2.226, 0, 3.703, 0.175, 1.072, dark, 0.071);
      for (let s of [-1, 1]) {
        rod(
          [1.033 * s, 2.321, 0.36 * s],
          [1.033 * s, 2.63, 0.36 * s],
          0.277,
          s > 0 ? ruby : black,
        );
        rod(
          [1.033 * s, 2.63, 0.36 * s],
          [1.033 * s, 2.701, 0.36 * s],
          0.208,
          steel,
        );
      }
      badge("Li-ion   /   01", 0, 0.644, 0.547, 2.57, 0.62);
      badge("−             +", 0, 1.769, 0.547, 2.86, 0.493);
      repeat(14, (i) =>
        box(-1.307 + i * 0.202, -1.63, 0.55, 0.117, 0.34, 0.022, aqua),
      );
    }
    if (k === 9) {
      angle = [-0.31, 0.21];
      let A = [-0.62, -0.36, 0],
        B = [-1.16, 1.193, 0],
        C = [1.293, 1.08, 0],
        D = [1.477, 0.529, 0],
        E = [-2.05, -0.5, 0],
        F = [2.056, -0.5, 0];
      part(0, 0, 0.24, 0);
      for (let [p, q, r] of [
        [A, B, 0.103],
        [A, D, 0.131],
        [B, C, 0.083],
        [C, D, 0.142],
        [E, B, 0.057],
        [E, A, 0.071],
      ])
        rod(p, q, r, carbon);
      rod(B, C, 0.089, paint(0xdd491e, 0.53, 0.24));
      rod(A, [-0.949, 0.614, 0], 0.107, ruby);
      part(1, 0.66, 0.25, 0);
      rod(D, C, 0.101, steel);
      rod(C, [1.196, 1.457, 0], 0.068, steel);
      for (let s of [-1, 1])
        rod([D[0], D[1], s * 0.081], [F[0], F[1], s * 0.094], 0.067, steel);
      part(2, 0, -0.55, 0, true);
      for (let x of [-2.05, 2.056]) ring(x, -0.5, 0, 1.13, 0.086, black);
      part(3, 0, 0, -1.57);
      for (let x of [-2.05, 2.056]) {
        ring(x, -0.5, 0, 1.034, 0.057, carbon);
        disk(x, -0.5, 0, 0.132, 0.32, steel);
        repeat(22, (i, t) =>
          rod(
            [x, -0.5, i % 2 ? 0.12 : -0.12],
            [x + 1.02 * sin(t), -0.5 + 1.02 * cos(t), 0],
            0.009,
            steel,
            0.009,
            6,
          ),
        );
      }
      part(4, 0, 0, 1.23);
      disk(...A, 0.396, 0.073, dark);
      ring(-0.62, -0.36, 0.08, 0.373, 0.037, steel);
      disk(-2.05, -0.5, 0.15, 0.213, 0.074, steel);
      for (let s of [-1, 1]) {
        rod(
          [-0.62, -0.36 + 0.386 * s, 0.14],
          [-2.05, -0.5 + 0.219 * s, 0.14],
          0.024,
          brass,
        );
        rod(
          [-0.62, -0.36, s * 0.14],
          [-0.62 + 0.45 * s, -0.36 + 0.215 * s, 0.16 * s],
          0.058,
          dark,
        );
        box(
          -0.62 + 0.45 * s,
          -0.36 + 0.215 * s,
          0.25 * s,
          0.22,
          0.089,
          0.265,
          steel,
          0.029,
        );
      }
      part(5, 0, 0.78, 0, true);
      rod(B, [-1.29, 1.68, 0], 0.079, steel);
      ball(-1.33, 1.719, 0, 0.46, 0.085, 0.195, black);
      rod([1.2, 1.383, 0], [1.59, 1.434, 0], 0.062, steel);
      rod([1.59, 1.434, -0.54], [1.59, 1.434, 0.54], 0.059, black);
      for (let s of [-1, 1])
        pipe(
          [
            [1.59, 1.43, s * 0.54],
            [1.84, 1.39, s * 0.56],
            [1.924, 1.114, s * 0.55],
            [1.531, 1.002, s * 0.56],
          ],
          0.069,
          black,
        );
    }
if(k>=10&&k<=15){
const gray=paint(0x333a44,.76,.31),green=paint(0x13645e,.64),chrome=paint(0xdadbe2,.97,.16),wood=paint(0x99411b,.1,.39,texture(256,256,c=>{for(let i=0;i<256;i++){c.fillStyle='hsl(32,68%,'+(58+15*sin(.55*i)+9*sin(i*3.3))+'%)';c.fillRect(0,i,256,1)}}))
let axial=[pi/2,0,0]
function bolts(r,z,count=8){repeat(count,(_,t)=>{disk(r*cos(t),r*sin(t),z,.045,.045,chrome);box(r*cos(t),r*sin(t),z+.024,.051,.008,.005,black,0,[0,0,t])})}
if(k===10){
angle=[.59,.21]
part(0,0,1.6,0,true)
lathe(0,0,0,[[0,4.45],[.12,4.36],[.46,3.94],[.68,3.44],[.69,2.5],[.56,2.34],[.55,2.25],[0,2.25]],white)
rod([0,2.25,0],[0,2.37,0],.57,gray)
part(1,1.54,1.12,0)
box(0,2.96,0,.62,.76,.66,brass,.07)
for(let s of [-1,1]){box(.39*s,3,0,.1,.86,.58,blue,.02);repeat(6,i=>box(.444*s,2.68+.13*i,0,.01,.009,.58,steel))}
part(2,-1.55,0,.5,true)
lathe(0,0,0,[[.52,-2.66],[.56,-2.66],[.56,2.25],[.52,2.25]],white)
for(let y of [-2.6,-2.42,.42,1.92])rod([0,y,0],[0,y+.12,0],.567,gray)
repeat(6,(_,t)=>rod([.56*cos(t),-2.4,.56*sin(t)],[.56*cos(t),1.91,.56*sin(t)],.016,steel))
part(3,1.21,0,0)
for(let [y,l,mat] of [[1.14,1.78,aqua],[-1.21,2.34,copper]]){
rod([0,y-l*.39,0],[0,y+l*.39,0],.478,mat)
for(let s of [-1,1])ball(0,y+l*.39*s,0,.478,.19,.478,mat)}
part(4,0,-1.26,0)
repeat(7,(_,t)=>{let x=.37*cos(t),z=.37*sin(t);lathe(x,0,z,[[.144,-3.12],[.16,-3.12],[.133,-2.97],[.07,-2.84],[.105,-2.74],[.1,-2.59]],gray);rod([x,-2.71,z],[x,-2.65,z],.113,copper)})
part(5,0,0,-1.53,true)
for(let s of [-1,1]){let x=s*.91;rod([x,-2.7,0],[x,.74,0],.313,white);rod([x,.74,0],[x,1.49,0],.314,white,.024);rod([x,-2.96,0],[x,-2.69,0],.235,dark,.135);for(let y of [-2.64,-2.42,.58])rod([x,y,0],[x,y+.11,0],.32,ruby);box(s*.59,-1.67,0,.19,1.67,.12,steel)}
}
if(k===11){
angle=[.42,.42]
part(0,0,1,-1.6,true)
box(0,1.52,-1.63,5.2,3.05,.16,steel,.078,[-.15,0,0])
part(1,0,1,1,true)
let screen=texture(768,432,(c,w,h)=>{c.fillStyle='#142037';c.fillRect(0,0,w,h);repeat(95,i=>{c.strokeStyle='hsla('+(167+i*.38)+',80%,67%,.56)';c.beginPath();c.moveTo(0,260+i*2);c.bezierCurveTo(300,10+i*2,350,620-i*4,780,45+i);c.stroke()})})
box(0,1.54,-1.515,5.09,2.93,.07,black,.03,[-.15,0,0]);mesh(new T.PlaneGeometry(4.87,2.69),paint(0xffffff,.05,.32,screen),0,1.53,-1.46,[-.15,0,0]);disk(0,2.926,-1.67,.043,.025,blue)
part(2,0,0,-.22,true)
box(0,-.15,.17,5.21,.21,3.19,steel,.1);for(let s of [-1,1]){rod([s*1.43,0,-1.33],[s*2.23,0,-1.33],.11,dark);repeat(3,i=>box(s*2.604,-.145,-1+i*.36,.018,.083,.25,black,.009))}
part(3,0,1.26,1.16,true)
box(0,0,.17,5.19,.073,3.16,steel,.036);box(0,.044,-.38,4.6,.026,1.66,black)
repeat(70,i=>{let x=i%14*.324-2.106,z=Math.floor(i/14)*.314-1;box(x,.081,z,.295,.065,.28,gray,.028);box(x,.116,z,.071,.004,.014,white)})
box(0,.087,.51,1.95,.065,.19,black,.03);box(0,.048,1.14,1.94,.02,.91,gray,.01);box(0,.061,1.14,1.91,.019,.88,steel,.009)
part(4,-2.26,-1.61,.82)
box(0,-.059,-.69,4.78,.058,1.18,green)
repeat(12,i=>{let x=(i%6)*.32-.8,z=-.93+.35*Math.floor(i/6);box(x,-.012,z,.26,.049,.29,gray);box(x,.015,z,.164,.013,.2,brass)})
for(let x of [-1.84,1.84]){rod([x,-.09,-.71],[x,.01,-.71],.46,black);repeat(23,(_,t)=>box(x+.26*cos(t),.022,-.71+.26*sin(t),.32,.018,.051,steel,0,[0,.32-t,0]));pipe([[0,.02,-.73],[x*.43,.022,-.32],[x*.75,.022,-.33]],.054,copper)}
part(5,2.01,-1.22,1.81)
repeat(4,i=>{box(i*1.17-1.76,-.04,.81,1.13,.11,1.42,gray,.05);box(i*1.17-1.76,.021,.81,.97,.009,1.28,black);box(i*1.17-1.76,.032,.22,.29,.009,.18,copper)})
}
if(k===12){
angle=[-.67,.28]
part(0,0,0,-1.98,true)
for(let s of [-1,1]){box(1.83*s,0,0,.19,4.54,2.62,gray,.065);box(0,2.18*s,0,3.58,.19,2.62,gray,.05)}
box(0,0,-1.25,3.62,4.35,.14,dark,.05);for(let x of [-.35,.35])disk(x,-1,-1.39,.127,.16,brass)
part(1,0,0,-.89)
disk(0,0,-.37,1.09,.53,black);for(let z of [-.69,-.09])disk(0,0,z,1.14,.12,steel)
part(2,0,0,.19)
disk(0,0,.21,.54,.68,gray);repeat(29,i=>ring(0,0,-.07+.02*i,.55,.014,copper))
part(3,0,0,1.1)
repeat(8,(_,t)=>rod([.89*cos(t),.89*sin(t),0],[1.61*cos(t),1.61*sin(t),1.26],.099,dark))
ring(0,0,1.29,1.72,.122,steel);bolts(1.74,1.396)
part(4,0,0,2.33,true)
lathe(0,0,0,[[.43,.45],[.56,.48],[1.13,.99],[1.54,1.32]],carbon,axial);ball(0,0,.59,.56,.56,.39,brass)
part(5,0,0,3.08,true)
ring(0,0,1.32,1.53,.138,black);ring(0,0,1.32,1.32,.026,brass)
}
if(k===13){
angle=[.89,.32]
part(0,0,0,-2.55,true)
lathe(0,0,0,[[1.27,-1.65],[1.42,-1.65],[1.42,1.3],[1.27,1.3]],green,axial)
repeat(32,(_,t)=>box(1.5*cos(t),1.5*sin(t),-.13,.24,.056,2.66,green,.024,[0,0,t]))
for(let s of [-1,1]){box(s*.96,-1.42,0,.33,.72,2.63,green,.06);box(s*1.1,-1.76,0,.81,.15,3.1,green,.04)}
box(0,1.58,-.23,1.25,.71,1.22,green,.09);box(0,1.99,-.23,1.34,.11,1.28,steel,.04)
part(1,0,0,-.87)
repeat(21,i=>lathe(0,0,0,[[.87,-1.31+.119*i],[1.25,-1.31+.119*i],[1.25,-1.207+.119*i],[.87,-1.207+.119*i]],steel,axial))
part(2,0,0,.63)
repeat(16,(_,t)=>{let x=cos(t),y=sin(t);repeat(3,i=>{let r=.91+i*.097;pipe([[x*r,y*r,-1.25],[x*r-y*.135,y*r+x*.135,-1.47],[x*r-y*.25,y*r+x*.25,-1.25],[x*r-y*.25,y*r+x*.25,1.12],[x*r-y*.135,y*r+x*.135,1.39],[x*r,y*r,1.12],[x*r,y*r,-1.25]],.035,copper)})})
part(3,0,0,2.62)
disk(0,0,0,.794,2.41,gray);repeat(26,(_,t)=>rod([.79*cos(t),.79*sin(t),-1.17],[.79*cos(t+.19),.79*sin(t+.19),1.17],.044,steel))
for(let z of [-1.22,1.22])disk(0,0,z,.815,.11,steel)
part(4,0,0,4.4)
disk(0,0,.38,.23,5.4,chrome);box(0,.22,2.57,.1,.1,.91,dark,.024)
part(5,0,0,5.73,true)
disk(0,0,1.49,1.48,.27,green);disk(0,0,1.68,1.14,.15,steel);disk(0,0,1.8,.57,.25,gray);ring(0,0,1.93,.39,.09,chrome);bolts(1.31,1.63,10)
}
if(k===14){
angle=[.32,.16]
function profile(pts,d,m){let sh=new T.Shape();pts.forEach(([x,y],i)=>i?sh.lineTo(x,y):sh.moveTo(x,y));sh.closePath();mesh(new T.ExtrudeGeometry(sh,{depth:d,bevelSize:.029,bevelThickness:.032,bevelSegments:5}),m,0,0,-d/2)}
part(0,-1.39,-.17,0,true)
profile([[-4,.11],[-2.66,.21],[-2.28,.12],[-1.58,.18],[-1.58,-.24],[-2.29,-.39],[-3.97,-.86]],.36,wood)
box(-4.04,-.36,0,.09,1.04,.44,dark,.035)
part(1,0,.54,0)
// Illustrative section through a steel shell. Slide the front skin away.
box(-.48,.03,-.194,2.35,.58,.062,gray,.015)
for(let y of [-.23,.29])box(-.48,y,0,2.35,.06,.4,steel,.012)
for(let x of [-1.62,.66])box(x,.03,0,.07,.49,.4,steel,.01)
box(-.48,.03,-.13,2.15,.35,.055,black,.018)
for(let i=0;i<9;i++)box(-1.43+.237*i,.03,-.086,.011,.31,.01,gray,0,[0,0,-.42])
const face=box(-.48,.03,.209,2.35,.55,.042,gray,.014)
face.userData.skin122=true
repeat(5,i=>{disk(-1.43+i*.43,.04,.24,.048,.016,dark);g.children.at(-1).userData.skin122=true})
pipe([[-1,-.25,0],[-.87,-.58,0],[-.33,-.57,0],[-.22,-.24,0]],.035,gray)
part(2,0,1.08,0,true)
rod([-1.62,.32,0],[.58,.32,0],.21,dark)
for(let x of [-1.34,-1.21,-1.08])ring(x,.32,0,.205,.018,gray,[0,pi/2,0])
part(3,1.73,.54,0)
rod([.54,.13,0],[4,.13,0],.105,gray,.084)
rod([1.41,.35,0],[2.3,.35,0],.117,dark)
rod([2.3,.35,0],[2.59,.14,0],.111,dark)
for(let x of [2.15,3.52,3.81])rod([x,.13,0],[x+.22,.13,0],.133,dark)
box(3.6,.38,0,.126,.49,.12,dark,.019);ring(3.6,.63,0,.116,.029,dark,[0,pi/2,0])
part(4,.34,-.53,.77,true)
box(1.34,.016,0,1.39,.39,.46,wood,.115);box(1.36,.37,0,1.13,.26,.41,wood,.096)
box(-1.35,-.79,0,.39,1.14,.32,wood,.087,[0,0,-.28])
part(5,.16,-.93,0,true)
profile([[-.23,-.21],[.5,-.21],[.67,-.85],[.93,-1.28],[1.34,-1.65],[.79,-2.14],[.24,-1.58],[-.06,-1.01]],.32,dark)
repeat(4,i=>pipe([[-.11+.143*i,-.4,.19],[.15+.14*i,-1.15,.19],[.85+.109*i,-1.98+.1*i,.19]],.026,gray))
if(n>6){
 part(6,1.51,1.28,.54)
 lathe(.26,-.61,0,[[0,-.26],[.091,-.26],[.092,.015],[.078,.1],[.048,.18],[.009,.254],[0,.26]],copper,[0,0,-Math.PI/2])
}
}
if(k===15){
angle=[.55,.19]
part(0,-1.94,0,-.77,true)
for(let s of [-1,1]){box(s*1.23,0,0,.15,5,2.15,steel,.065);box(0,s*2.45,0,2.44,.14,2.13,steel,.05)}
box(0,0,-1.01,2.49,5,.16,gray,.07)
part(1,-.91,0,0,true)
box(0,0,-.79,2.32,4.8,.25,white,.04)
for(let x of [-1.1,1.1])box(x,0,.12,.12,4.82,1.84,white,.05)
box(0,.82,0,2.21,.14,2,white,.03)
part(2,.56,.53,.63)
for(let y of [-1.63,-.79,0,1.6]){box(0,y,.1,2.14,.052,1.72,glass);box(0,y,.97,2.11,.08,.052,chrome,.02)}
box(0,-1.97,.21,2.07,.57,1.57,glass,.07)
part(3,-.98,0,3.63,true)
for(let [y,h] of [[1.66,1.65],[-.85,3.28]]){box(0,y,1.17,2.59,h,.25,steel,.102);box(-.99,y,1.39,.119,h*.72,.18,gray,.053);for(let j=0;j<2;j++)box(0,y-.42+j*.69,.96,1.88,.2,.22,white,.045)}
box(.41,.03,1.303,.63,.78,.047,black,.022);badge('04°',.41,.05,1.334,.45,.173)
part(4,2.71,.86,-2)
let pts=[];repeat(11,i=>{pts.push([i%2?.93:-.93,2.18-i*.35,-1.17],[i%2?-.93:.93,2.18-i*.35,-1.17])});pipe(pts,.048,copper)
repeat(17,i=>box(-.88+i*.11,.46,-1.22,.018,3.6,.033,gray))
part(5,2.67,-1.09,-1.5)
ball(0,-1.97,-.64,.58,.42,.47,dark);rod([0,-2.16,-.64],[0,-1.82,-.64],.53,black);pipe([[.48,-1.99,-.6],[.83,-2,-.6],[.96,-1.69,-1.12],[.93,-1.32,-1.17]],.045,copper)
}
}

    if (k >= 100) {
      const tones = [
        steel,
        paint(0x8e8483),
        chromeLike(),
        carbon,
        paint(0xb8a68f),
        paint(0xb7bdc1),
        white,
        dark,
        blue,
        paint(0x684956),
        paint(0x696e76),
        copper,
        steel,
      ];
      function chromeLike() {
        return paint(0xadaeb0, 0.91, 0.17);
      }
      if (k >= 1000) {
        const ids = [Math.floor((k - 1000) / 13), (k - 1000) % 13];
        ids.forEach((id, i) => {
          const x = i ? 1.15 : -1.15;
          part(i, 0, i ? 0.37 : -0.37, 0);
          let shape = new T.Shape();
          shape.moveTo(-0.67, -1.55);
          shape.lineTo(0.67, -1.55);
          shape.lineTo(0.67, -0.95);
          shape.bezierCurveTo(0.67, -0.67, 0.32, -0.77, 0.32, -0.41);
          shape.lineTo(0.32, 0.41);
          shape.bezierCurveTo(0.32, 0.77, 0.67, 0.67, 0.67, 0.95);
          shape.lineTo(0.67, 1.55);
          shape.lineTo(-0.67, 1.55);
          shape.lineTo(-0.67, 0.95);
          shape.bezierCurveTo(-0.67, 0.67, -0.32, 0.77, -0.32, 0.41);
          shape.lineTo(-0.32, -0.41);
          shape.bezierCurveTo(-0.32, -0.77, -0.67, -0.67, -0.67, -0.95);
          shape.closePath();
          for (let y of [-1.19, 1.19]) {
            let h = new T.Path();
            h.absarc(0, y, 0.16, 0, TAU, true);
            shape.holes.push(h);
          }
          mesh(
            new T.ExtrudeGeometry(shape, {
              depth: 0.21,
              bevelThickness: 0.035,
              bevelSize: 0.035,
              bevelSegments: 3,
            }),
            tones[id],
            x,
            0,
            0,
          );
          repeat(4, (j) =>
            box(x, -0.32 + 0.21 * j, 0.25, 0.13, 0.014, 0.012, brass),
          );
        });
      } else if (k >= 200) {
        const id = k - 200;
        angle = [0.83, 0.32];
        part(0, -0.29, 0, 0);
        if ([0, 4, 6].includes(id)) {
          for (let s of [-1, 1]) {
            part(s < 0 ? 0 : 1, s * 0.56, s * 0.09, 0);
            const near = s * 0.07,
              far = s * 1.83;
            rod([far, 0, 0], [s * 0.64, 0, 0], 0.62, steel, 0.62);
            rod(
              [s * 0.64, 0, 0],
              [near, 0, 0],
              0.62,
              steel,
              id === 4 ? 0.35 : 0.62,
            );
            if (id === 6 && s < 0)
              rod([far, 0, 0], [far + 0.29, 0, 0], 0.92, steel, 0.92, 6);
            repeat(id === 6 ? 15 : 4, (j) =>
              ring(
                s * (0.7 + j * (id === 6 ? 0.071 : 0.24)),
                0,
                0,
                0.62,
                0.026,
                id === 6 ? steel : dark,
                [0, pi / 2, 0],
              ),
            );
            if (id === 0) {
              const front = s * 0.052;
              for (let j = 1; j <= 9; j++) {
                const radius = 0.085 + j * 0.067,
                  points = [];
                for (let a = -1.65; a <= 1.65; a += 0.08) {
                  const y = -0.49 + radius * Math.cos(a),
                    z = radius * Math.sin(a);
                  if (y * y + z * z < 0.37) points.push([front, y, z]);
                }
                if (points.length > 2)
                  pipe(points, 0.006, j % 2 ? dark : steel);
              }
            } else
              repeat(20, (j) => {
                let a = j * 2.4,
                  r = Math.sqrt(j / 20) * (id === 4 ? 0.29 : 0.5);
                ball(
                  near,
                  r * cos(a),
                  r * sin(a),
                  0.043,
                  0.05,
                  0.06,
                  id === 4 ? dark : steel,
                );
              });
          }
        } else if (id === 1 || id === 3) {
          lathe(
            0,
            0,
            0,
            [
              [0.72, -1.8],
              [0.77, -1.73],
              [id === 3 ? 0.98 : 0.77, 0],
              [0.77, 1.72],
              [0.72, 1.8],
              [0.59, 1.8],
              [0.59, -1.8],
              [0.72, -1.8],
            ],
            steel,
            [0, 0, pi / 2],
          );
          part(1, 0, 0.23, 0.38);
          repeat(21, (j) => {
            let x = 0.44 * sin(4 * j),
              a = 0.52 * cos(7 * j),
              r = id === 3 ? 0.95 : 0.767;
            ball(
              x,
              r * sin(a),
              r * cos(a),
              0.05 + (j % 4) * 0.018,
              0.08,
              0.028,
              id === 1 ? copper : black,
            );
          });
        } else {
          box(-0.87, 0, 0, 1.7, 0.54, 1.45, steel, 0.045);
          if (id === 2) box(-1.54, 0.55, 0, 0.34, 1.57, 1.45, steel, 0.046);
          part(1, 0.59, 0.14, 0.13);
          box(0.87, 0, 0, 1.7, 0.54, 1.45, steel, 0.045);
          if (id === 5)
            repeat(21, (j) =>
              box(
                0.76,
                0.274,
                -0.63 + j * 0.062,
                1.15 + 0.27 * sin(j),
                0.012,
                0.016,
                dark,
              ),
            );
          if (id === 2)
            repeat(24, (j) =>
              mesh(
                new T.IcosahedronGeometry(0.12, 0),
                steel,
                0.032,
                0.21 * sin(j * 2.7),
                0.6 * cos(j * 3.4),
              ),
            );
          if (id === 7)
            repeat(18, (j) =>
              ball(0.042, 0.27, -0.69 + j * 0.08, 0.115, 0.052, 0.077, copper),
            );
        }
      } else {
        const id = k - 100;
        angle = [0.33, 0.36];
        const shell = (i) => part(i, 0, (i - 1) * 0.67, 0);
        for (let layer = 0; layer < 3; layer++) {
          shell(layer);
          let y = (layer - 1) * 0.39;
          if ([0, 1, 2, 14].includes(id)) {
            const nodes = new Map(),
              edges = new Set();
            function point(x, z) {
              return id === 1
                ? [0.93 * cos(x * 0.99), z * 0.79, 0.93 * sin(x * 0.99)]
                : [x * 0.58, y, z * 0.58];
            }
            for (let a = 0; a < 4; a++)
              for (let b = 0; b < 3; b++)
                for (let j = 0; j < 6; j++) {
                  let x = 1.5 * a - 2.25 + cos((j * pi) / 3),
                    z = 1.732 * (b + 0.5 * (a % 2)) - 2.1 + sin((j * pi) / 3);
                  let nx = x - cos((j * pi) / 3) + cos(((j + 1) * pi) / 3),
                    nz = z - sin((j * pi) / 3) + sin(((j + 1) * pi) / 3);
                  let key = Math.round(x * 100) + "," + Math.round(z * 100),
                    next = Math.round(nx * 100) + "," + Math.round(nz * 100);
                  let pos = point(x, z),
                    end = point(nx, nz);
                  if (id === 1) {
                    pos[1] += layer * 2.96;
                    end[1] += layer * 2.96;
                  }
                  if (id === 0 && layer !== 1) {
                    if (j === 0 && a === 0 && b === 0)
                      ball(...pos, 0.001, 0.001, 0.001, aqua);
                    continue;
                  }
                  if (!nodes.has(key)) {
                    nodes.set(key, pos);
                    ball(
                      ...pos,
                      0.1,
                      0.1,
                      0.1,
                      id === 14 && layer === 1
                        ? brass
                        : id === 2 && layer !== 1
                          ? copper
                          : aqua,
                    );
                  }
                  let e = [key, next].sort().join("/");
                  if (!edges.has(e)) {
                    edges.add(e);
                    rod(pos, end, 0.027, steel, 0.027, 8);
                  }
                }
          } else if (id === 5) {
            const side = layer === 0 ? -1 : 1;
            if (layer === 1) {
              repeat(14, (j) =>
                ball(
                  0.12 * sin(j),
                  -0.4 + j * 0.065,
                  0.59,
                  0.12,
                  0.15,
                  0.13,
                  copper,
                ),
              );
            } else {
              box(side * 0.95, 0, 0, 1.8, 1.5, 1.2, aqua, 0.053);
              repeat(7, (j) =>
                ball(
                  side * (0.19 + 0.23 * j),
                  0.75,
                  0.25 * cos(j),
                  0.12,
                  0.085,
                  0.12,
                  brass,
                ),
              );
            }
          } else if (id === 6) {
            if (layer === 1)
              repeat(18, (j) =>
                ball(
                  -1.56 + (j % 6) * 0.6,
                  y,
                  0.62 * (Math.floor(j / 6) - 1),
                  0.115,
                  0.115,
                  0.115,
                  brass,
                ),
              );
            else
              box(
                0,
                y * 2,
                0,
                3.6,
                0.39,
                2.28,
                layer === 0 ? carbon : blue,
                0.06,
              );
          } else if (id === 15) {
            box(
              0,
              y,
              0,
              3.4,
              0.33,
              2.03,
              layer === 2 ? black : layer === 1 ? copper : white,
              0.085,
            );
            if (layer === 2)
              repeat(48, (j) =>
                ball(
                  1.48 * sin(j * 73),
                  y + 0.16,
                  0.85 * cos(j * 53),
                  0.101,
                  0.061,
                  0.12,
                  carbon,
                ),
              );
          } else if (id === 12) {
            repeat(21, (j) =>
              mesh(
                new T.IcosahedronGeometry(0.32 + (j % 3) * 0.035, 0),
                j % 4 ? white : brass,
                ((j % 7) - 3) * 0.47,
                y * 1.27,
                (Math.floor(j / 7) - 1) * 0.48,
                [j * 0.12, j * 0.28, 0],
              ),
            );
          } else if (id === 13) {
            for (let a = -2; a <= 2; a++)
              for (let b = -1; b <= 1; b++) {
                ball(a * 0.66, y * 1.35, b * 0.87, 0.23, 0.23, 0.23, steel);
                for (let t of [-1, 1])
                  ball(
                    a * 0.66 + t * 0.19,
                    y * 1.35 + 0.23,
                    b * 0.87 + 0.17,
                    0.115,
                    0.115,
                    0.115,
                    brass,
                  );
              }
          } else if (id === 10) {
            for (let x = 0; x < 5; x++)
              for (let z = 0; z < 3; z++)
                box(
                  (x - 2) * 0.68 + (layer % 2) * 0.18,
                  y,
                  (z - 1) * 0.78,
                  0.65,
                  0.25,
                  0.74,
                  id === 6
                    ? [copper, white, blue][layer]
                    : id === 15
                      ? carbon
                      : [white, aqua, brass][layer],
                  0.04,
                );
          } else if (id === 7) {
            for (let x = -1; x <= 1; x++)
              for (let z = -1; z <= 1; z++)
                mesh(
                  new T.TorusGeometry(0.34, 0.072, 12, 40, 5.37),
                  brass,
                  x * 0.85,
                  y,
                  z * 0.85,
                  [pi / 2, 0, layer * 0.45],
                );
          } else {
            for (let x = -2; x <= 2; x++)
              for (let z = -1; z <= 1; z++) {
                let material =
                  id === 3
                    ? [copper, aqua, steel, brass, blue][
                        Math.abs(3 * x + z + layer) % 5
                      ]
                    : [steel, aqua, brass][layer];
                ball(x * 0.65, y * 1.8, z * 0.65, 0.16, 0.16, 0.16, material);
                if (id === 4 && x < 2 && z < 1 && layer < 2)
                  ball(
                    x * 0.65 + 0.325,
                    y * 1.8 + 0.35,
                    z * 0.65 + 0.325,
                    0.115,
                    0.115,
                    0.115,
                    blue,
                  ).userData.guest = true;
                if (id === 4 || id === 9) {
                  if (x < 2)
                    rod(
                      [x * 0.65, y * 1.8, z * 0.65],
                      [(x + 1) * 0.65, y * 1.8, z * 0.65],
                      0.034,
                      copper,
                    );
                  if (layer < 2)
                    rod(
                      [x * 0.65, y * 1.8, z * 0.65],
                      [x * 0.65, y * 1.8 + 0.702, z * 0.65],
                      0.034,
                      steel,
                    );
                  if (z < 1)
                    rod(
                      [x * 0.65, y * 1.8, z * 0.65],
                      [x * 0.65, y * 1.8, (z + 1) * 0.65],
                      0.034,
                      steel,
                    );
                }
                if (id === 8)
                  rod(
                    [x * 0.65, y * 1.8, z * 0.65],
                    [x * 0.65 + 0.15, y * 1.8 + 0.32, z * 0.65],
                    0.036,
                    ruby,
                    0.005,
                  );
              }
          }
        }
      }
    }
    return { groups, angle, maps };
  }
  if(document.getElementById("deck110"))window.deckModels={studio,phone:()=>build(0,12).groups};
  window.MIViewer = (host, tip, select) => {
    const renderer = new T.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      }),
      canvas = renderer.domElement;
    host.prepend(canvas);
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
    renderer.toneMapping = T.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.82;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = T.PCFSoftShadowMap;
    let scene = new T.Scene(),
      camera = new T.OrthographicCamera(-5, 5, 5, -5, 0.05, 160),
      root = new T.Group(),
      light = new T.DirectionalLight(0xffefd9, 1.85),
      rim = new T.DirectionalLight(0xa4deff, 1.67);
    let env = studio();
    scene.environment = env;
    scene.environmentIntensity = 0.57;
    scene.add(
      root,
      light,
      rim,
      new T.HemisphereLight(0xffefff, 0x5e6c94, 0.91),
    );
    light.position.set(4, 9, 5);
    rim.position.set(-4, 4, -5);
    light.castShadow = true;
    renderer.shadowMap.autoUpdate = false;
    light.shadow.mapSize.set(768, 768);
    light.shadow.normalBias = 0.009;
    light.shadow.bias = -0.00015;
    Object.assign(light.shadow.camera, {
      left: -7,
      right: 7,
      top: 7,
      bottom: -7,
      near: 0.1,
      far: 33,
    });
    light.shadow.camera.updateProjectionMatrix();
    const ray = new T.Raycaster(),
      reduce = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
    let model,
      tech = -1,
      mode = 0,
      index = 0,
      labels = [],
      yaw = 0,
      pitch = 0,
      zoom = 1,
      ratio = 1,
      frame = 0,
      animation,
      hover = -1,
      viewState = null,
      blend = 1,
      marked = false;
    function dispose() {
      if (!model) return;
      root.traverse((o) => {
        if (o.isMesh) {
          o.geometry.dispose();
          o.material.dispose();
        }
      });
      model.maps.forEach((m) => m.dispose());
      root.clear();
    }
    function resize() {
      if (!host.clientWidth || !host.clientHeight) return;
      const w=host.id==="mvStudio"?canvas.clientWidth:host.clientWidth
      ratio = w / host.clientHeight;
      renderer.setSize(w, host.clientHeight, false);
      queue();
    }
    function draw() {
      if (!model) return;
      let co = cos(pitch);
      camera.position.set(
        40 * sin(yaw) * co,
        40 * sin(pitch),
        40 * cos(yaw) * co,
      );
      camera.lookAt(0, 0, 0);
      camera.updateMatrixWorld();
      let bounds = new T.Box3(),
        tmp = new T.Box3(),
        matrix = new T.Matrix4();
      root.updateMatrixWorld();
      model.groups.forEach((g, i) => {
        if (!g.visible) return;
        g.children.forEach((o) => {
          if (!o.geometry.boundingBox) o.geometry.computeBoundingBox();
          matrix.multiplyMatrices(camera.matrixWorldInverse, o.matrixWorld);
          tmp.copy(o.geometry.boundingBox).applyMatrix4(matrix);
          bounds.union(tmp);
        });
      });
      let center = bounds.getCenter(V()),
        size = bounds.getSize(V()),
        h = (Math.max(size.x / ratio, size.y, 0.15) * 0.576) / zoom;
      if (animation && animation.camera && mode === 3) {
        const prior = animation.camera;
        const selected = new T.Box3();
        model.groups[index].children.forEach((o) => {
          matrix.multiplyMatrices(camera.matrixWorldInverse, o.matrixWorld);
          selected.union(tmp.copy(o.geometry.boundingBox).applyMatrix4(matrix));
        });
        const dim = selected.getSize(V());
        center.copy(prior.center).lerp(selected.getCenter(V()), blend);
        h = T.MathUtils.lerp(
          prior.h,
          (Math.max(dim.x / ratio, dim.y, 0.15) * 0.576) / zoom,
          blend,
        );
      } else if (animation && animation.camera && animation.layer) {
        center.lerp(animation.camera.center, 1 - blend);
        h = T.MathUtils.lerp(animation.camera.h, h, blend);
      }
      viewState = { center, h };
      Object.assign(camera, {
        left: center.x - h * ratio,
        right: center.x + h * ratio,
        bottom: center.y - h,
        top: center.y + h,
      });
      camera.updateProjectionMatrix();
      renderer.render(scene, camera);
      if(host.parentElement?.parentElement?.classList.contains('welcome-chip125'))host.parentElement.parentElement.classList.add('live');
    }
    let spin = false,
      previous = 0;
    function tick(time) {
      if (!model) {
        frame = 0;
        return;
      }
      if (spin && !reduce()) yaw += Math.min(50, time - previous) * 0.00027;
      previous = time;
      frame = 0;
      let t = animation
          ? Math.min(
              1,
              Math.max(0, (time - animation.start) / animation.duration),
            )
          : 1,
        p = t * t * (3 - 2 * t);
      blend = p;
      if (animation) {
        renderer.shadowMap.needsUpdate = true;
        model.groups.forEach((g, i) => {
          const d = g.userData,
            a = animation.src[i],
            end =
              mode === 1
                ? d.out
                : mode === 3 && i !== index
                  ? d.out.clone().multiplyScalar(0.62)
                  : V();
          g.position.lerpVectors(a.position, end, p);
          let alpha =
            mode === 2 && d.outer ? (tech===14&&i===5?.065:.13) : mode === 3 && i !== index ? 0 : 1;
          d.opacity = a.opacity + (alpha - a.opacity) * p;
          g.visible = d.opacity > 0.002;
          g.children.forEach((o) => {
            if(o.userData.skin122){
              const pull=animation.pull+(Number(mode===1)-animation.pull)*p;
              o.position.y=(o.geometry.type==="CylinderGeometry"?.04:.03)-pull*.86;
              o.position.z=(o.geometry.type==="CylinderGeometry"?.24:.209)+pull*.93;
              o.userData.pull=pull;
            }
            let m = o.material;
            m.opacity = m.userData.alpha * d.opacity;
            if (mode === 3 && i === index)
              m.opacity += Math.max(0, 0.76 - m.opacity) * p;
            const transparent = m.opacity < 0.998;
            if (m.transparent !== transparent) {
              m.transparent = transparent;
              m.needsUpdate = true;
            }
            m.depthWrite = !m.transparent;
            o.castShadow = !m.transparent;
          });
        });
        if (t >= 1) animation = null;
      }
      let still = false;
      model.groups.forEach((g, i) => {
        const d = g.userData,
          target = i === hover ? 1 : marked && i === index ? 0.51 : 0;
        d.glow += (target - d.glow) * (reduce() ? 1 : 0.32);
        if (Math.abs(d.glow - target) > 0.018) still = true;
        else d.glow = target;
        g.children.forEach((o) => {
          if (!o.material.emissiveMap)
            o.material.emissive.setRGB(
              0.039 * d.glow,
              0.26 * d.glow,
              0.23 * d.glow,
            );
        });
      });
      draw();
      if (still || animation || (spin && !reduce())) queue();
    }
    function queue() {
      if (!frame) frame = requestAnimationFrame(tick);
    }
    function close() {
      tip.hidden = true;
      if (hover !== -1) {
        hover = -1;
        queue();
      }
    }
    function show(i, x, y) {
      if (i < 0) {
        close();
        return;
      }
      hover = i;
      tip.textContent = labels[i];
      tip.hidden = false;
      tip.style.left =
        Math.min(Math.max(x + 14, 8), host.clientWidth - tip.offsetWidth - 8) +
        "px";
      tip.style.top =
        Math.max(
          6,
          Math.min(y - 55, host.clientHeight - tip.offsetHeight - 6),
        ) + "px";
      queue();
    }
    function change(k, v, i, names, mark = false) {
      labels = names;
      const diff = k !== tech;
      if (diff) {
        dispose();
        model = build(k, names.length);
        tech = k;
        model.groups.forEach((g, j) => {
          if (!g.children.length || !g.userData.out)
            throw Error("Missing geometry " + k + "/" + j);
          root.add(g);
          Object.assign(g.userData, { opacity: 1, glow: 0 });
        });
        [yaw, pitch] = model.angle;
        zoom = 1;
      }
      if (v !== mode || (i !== index && v === 3)) zoom = 1;
      const layer = mode === 3;
      mode = v;
      index = i;
      marked = mark;
      hover = -1;
      tip.hidden = true;
      animation = {
        layer,
        pull: tech===14 ? (model.groups[1].children.find(o=>o.userData.skin122)?.userData.pull||0) : 0,
        camera: diff ? null : viewState,
        start: performance.now(),
        duration: diff || reduce() ? 1 : mode === 3 ? 480 : 730,
        src: model.groups.map((g) => ({
          position: g.position.clone(),
          opacity: g.userData.opacity,
        })),
      };
      if (diff || reduce()) animation.start -= 5;
      cancelAnimationFrame(frame);
      frame = 0;
      queue();
    }
    function pick(e, commit = false) {
      let b = canvas.getBoundingClientRect(),
        x = e.clientX - b.left,
        y = e.clientY - b.top;
      ray.setFromCamera(
        { x: (x / b.width) * 2 - 1, y: 1 - (y / b.height) * 2 },
        camera,
      );
      let hits = ray.intersectObjects(
        model.groups.filter((g) => g.visible),
        true,
      );
      let h =
        (mode === 2
          ? hits.find((t) => !t.object.parent.userData.outer)
          : null) || hits[0];
      if (!h) return close();
      let id = h.object.parent.userData.id;
      if (commit) select(id);
      if (commit || hover !== id) show(id, x, y);
      else {
        tip.style.left =
          Math.min(
            Math.max(x + 14, 8),
            host.clientWidth - tip.offsetWidth - 8,
          ) + "px";
        tip.style.top = Math.max(6, y - 55) + "px";
      }
    }
    let down = new Map(),
      moved = false,
      span = 0;
    const dist = () => {
      let [a, b] = [...down.values()];
      return Math.hypot(a.x - b.x, a.y - b.y);
    };
    const scale = (f) => {
      zoom = T.MathUtils.clamp(zoom * f, 0.56, 4);
      queue();
    };
    canvas.onpointerdown = (e) => {
      canvas.setPointerCapture(e.pointerId);
      down.set(e.pointerId, { x: e.clientX, y: e.clientY });
      moved = down.size > 1;
      if (moved) span = dist();
      close();
    };
    canvas.onpointermove = (e) => {
      let prev = down.get(e.pointerId);
      if (!prev) {
        if (e.pointerType === "mouse") pick(e);
        return;
      }
      let dx = e.clientX - prev.x,
        dy = e.clientY - prev.y;
      if (!moved && Math.hypot(dx, dy) < 3) return;
      moved = true;
      down.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (down.size > 1) {
        let s = dist();
        scale(s / (span || s || 1));
        span = s;
        return;
      }
      yaw -= dx * 0.009;
      pitch = T.MathUtils.clamp(pitch + dy * 0.009, -1.55, 1.55);
      queue();
    };
    canvas.onpointerup = (e) => {
      down.delete(e.pointerId);
      if (!moved) pick(e, true);
    };
    canvas.onpointercancel = (e) => down.delete(e.pointerId);
    canvas.onpointerleave = (e) => {
      if (e.pointerType === "mouse") close();
    };
    canvas.addEventListener(
      "wheel",
      (e) => {
        e.preventDefault();
        scale(Math.exp(-e.deltaY * 0.0012));
      },
      { passive: false },
    );
    let ob = new ResizeObserver(resize);
    ob.observe(host);
    resize();
    return {
      structure(k, q) {
        animation = null;
        model.groups.forEach((g, i) => {
          const d = i - 1;
          g.position.set(0, 0, 0);
          g.rotation.set(0, 0, 0);
          g.scale.setScalar(1);
          if (k === 0) zoom = 0.75 + q * 0.7;
          else if (k === 1) g.rotation.y = q * 2.4;
          else if ([2, 10, 14, 15].includes(k)) g.position.y = d * q * 1.6;
          else if (k === 11) g.position.x = d * q * 0.86;
          else if (k === 5) {
            g.position.x = d * (1 - q) * 0.88;
            if (i === 1) g.scale.setScalar(0.1 + 0.9 * q);
          } else if (k === 6 && i === 1) g.position.y = (q - 0.5) * 0.66;
          else if (k === 4) {
            g.children.forEach((o, j) => {
              if (o.userData.guest) o.visible = (j % 13) / 13 < q;
            });
          } else if (k === 8)
            g.children.forEach((o, j) => {
              if (o.geometry.type === "CylinderGeometry") {
                o.userData.tilt ??= o.rotation.z;
                o.rotation.z =
                  o.userData.tilt + (1 - q) * Math.sin(j * 19) * 1.7;
              }
            });
          else
            g.children.forEach((o) => {
              o.userData.initialScale ??= o.scale.clone();
              o.scale
                .copy(o.userData.initialScale)
                .multiplyScalar(0.67 + 0.62 * q);
            });
        });
        renderer.shadowMap.needsUpdate = true;
        queue();
      },
      hoverSpin(active) {
        spin = active;
        queue();
      },
      spread(value) {
        animation = null;
        model.groups.forEach((g) =>
          g.position.copy(g.userData.out).multiplyScalar(value),
        );
        renderer.shadowMap.needsUpdate = true;
        queue();
      },
      change,
      show,
      close,
      zoom: scale,
      reset() {
        [yaw, pitch] = model.angle;
        zoom = 1;
        close();
        queue();
      },
      rotate(s) {
        yaw += s * 0.31;
        queue();
      },
      destroy() {
        ob.disconnect();
        cancelAnimationFrame(frame);
        dispose();
        env.dispose();
        renderer.dispose();
      },
    };
  };
})();
