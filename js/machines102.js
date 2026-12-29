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
  const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const P = pi / 2,
    axis = [P, 0, 0],
    across = [0, 0, P];
  function build(id, sub, mat) {
    let root = new T.Group(),
      group = root,
      update = () => {},
      focus = [0, 0, 0],
      span = 7.9,
      pose = [0.46, 0.26],
      target = [0, 0, 0];
    let steel = 0xb3beca,
      chrome = 0xe1e7f1,
      base = 0x253448,
      black = 0x101724,
      blue = 0x137590,
      amber = 0xef9b37,
      brass = 0xf9be63,
      ivory = 0xdce6ed,
      red = 0xe04c32,
      copper = 0xcf7749,
      cyan = 0x6ae4d7,
      metal =
        [0x9ba8b7, 0xd9dee5, copper, 0x868698, 0xe4e2c8, 0x327176][mat] ||
        steel;
    const materials = new Map();
    function M(c) {
      if (c.isMaterial) return c;
      if (!materials.has(c)) {
        let polished = [chrome, steel, brass, copper].includes(c);
        materials.set(
          c,
          new T.MeshStandardMaterial({
            color: c,
            metalness: polished ? 0.88 : c === black ? 0.19 : 0.42,
            roughness: polished ? 0.23 : 0.35,
            side: T.DoubleSide,
          }),
        );
      }
      return materials.get(c);
    }
    function add(o, x, y, z, r) {
      group.add(o);
      o.position.set(x, y, z);
      if (r) o.rotation.set(...r);
      return o;
    }
    function part(x = 0, y = 0, z = 0) {
      return add(new T.Group(), x, y, z);
    }
    function inside(g, fn) {
      const old = group;
      group = g;
      fn();
      group = old;
    }
    function obj(geo, c, x = 0, y = 0, z = 0, r) {
      let o = new T.Mesh(geo, M(c));
      o.receiveShadow = o.castShadow = true;
      return add(o, x, y, z, r);
    }
    const box = (x, y, z, w, h, d, c, b = 0, r) =>
      obj(
        b
          ? new T.RoundedBoxGeometry(w, h, d, 2, b)
          : new T.BoxGeometry(w, h, d),
        c,
        x,
        y,
        z,
        r,
      );
    const cyl = (x, y, z, r, h, c, rot, top = r, s = 40) =>
      obj(new T.CylinderGeometry(top, r, h, s), c, x, y, z, rot);
    const ring = (x, y, z, r, t, c, rot = axis) =>
      obj(new T.TorusGeometry(r, t, 8, 54), c, x, y, z, rot);
    function pipe(pts, r, c) {
      return obj(
        new T.TubeGeometry(
          new T.CatmullRomCurve3(pts.map((a) => V(...a))),
          32,
          r,
          9,
        ),
        c,
      );
    }
    function pin(x, y, z, r = 0.055) {
      cyl(x, y, z, r, 0.049, chrome, axis, r, 6);
      cyl(x, y, z + 0.026, r * 0.51, 0.007, black, axis, r * 0.51, 6);
    }
    function label(x, y, z, w, text, glow = false) {
      let map = texture(512, 92, (c, w, h) => {
        c.fillStyle = glow ? "#061f27" : "#132132";
        c.fillRect(0, 0, w, h);
        c.font = "bold 53px monospace";
        c.textAlign = "center";
        c.fillStyle = glow ? "#70ffe3" : "#fff3dc";
        c.fillText(text, 256, 64, 469);
      });
      obj(
        new T.PlaneGeometry(w, w * 0.18),
        new T.MeshBasicMaterial({ map }),
        x,
        y,
        z,
      );
    }
    function consoleBox(x, y, z, text) {
      let b = part(x, y, z);
      inside(b, () => {
        box(0, 0, 0, 1.13, 1.04, 0.37, ivory, 0.08);
        box(0, 0.08, 0.195, 0.99, 0.724, 0.043, black, 0.032);
        label(0, 0.27, 0.221, 0.892, text, true);
        repeat(9, (i) =>
          box(
            -0.367 + i * 0.09,
            -0.181 + 0.017 * i,
            0.224,
            0.057,
            0.04 + 0.033 * i,
            0.012,
            i < 6 ? cyan : amber,
          ),
        );
        for (let i of [-1, 0, 1])
          cyl(
            i * 0.296,
            -0.366,
            0.212,
            0.066,
            0.057,
            i === 1 ? red : i === 0 ? cyan : blue,
            axis,
          );
      });
      return b;
    }
    function foot(y, w, d = 2.34) {
      box(0, y, 0, w, 0.48, d, base, 0.094);
      box(0, y + 0.277, 0, w - 0.09, 0.122, d - 0.06, steel, 0.041);
      box(0, y - 0.176, d / 2, 0.91 * w, 0.035, 0.01, blue);
      label(0, y + 0.046, d / 2 + 0.01, 1.21, "MI / 360");
      for (let s of [-1, 1])
        for (let t of [-1, 1]) {
          cyl(
            s * (w / 2 - 0.3),
            y - 0.316,
            t * (d / 2 - 0.236),
            0.163,
            0.175,
            black,
          );
          pin(s * (w / 2 - 0.23), y + 0.047, d / 2);
        }
    }
    function frame() {
      foot(-3, 5.56);
      for (let s of [-1, 1]) {
        box(s * 2.09, 0.097, -0.35, 0.48, 5.61, 0.97, ivory, 0.075);
        box(s * 2.09, 0.09, 0.157, 0.36, 5.61, 0.073, blue, 0.036);
        cyl(s * 1.742, 0.13, 0.384, 0.099, 5.64, chrome);
        cyl(s * 2.09, -2.533, -0.211, 0.401, 0.19, steel);
        box(s * 2.09, -0.14, 0.203, 0.077, 4.84, 0.02, black);
        repeat(17, (i) =>
          box(
            s * 2.09,
            -2.38 + 0.277 * i,
            0.225,
            i % 4 ? 0.069 : 0.146,
            0.012,
            0.014,
            chrome,
          ),
        );
      }
      box(0, 2.965, -0.064, 4.98, 0.494, 1.38, base, 0.09);
      label(
        0,
        2.981,
        0.635,
        1.94,
        [
          "AXIAL / UTM",
          "",
          "",
          "",
          "",
          "SERVO / HCF",
          "CREEP",
          "",
          "",
          "MODE I",
        ][id],
      );
      for (let s of [-1, 1]) {
        pin(2.24 * s, 2.985, 0.632, 0.085);
        cyl(s * 2.09, 3.23, 0, 0.247, 0.072, chrome);
      }
      box(2.562, -1.122, -0.147, 1.17, 0.116, 0.175, steel);
      consoleBox(2.695, -1.104, 0.28, "LOAD • kN");
      pipe(
        [
          [2.65, -1.52, 0.18],
          [2.689, -2.19, 0.19],
          [2.34, -2.53, -0.09],
        ],
        0.043,
        black,
      );
      let cross = part();
      inside(cross, () => {
        box(0, 0, 0, 4, 0.421, 1.056, steel, 0.059);
        box(0, 0, 0.51, 3.874, 0.233, 0.073, base, 0.023);
        for (let s of [-1, 1]) {
          cyl(1.742 * s, 0, 0.384, 0.182, 0.601, steel);
          pin(1.432 * s, 0, 0.558);
        }
        cyl(0, -0.296, 0, 0.369, 0.193, blue);
        ring(0, -0.33, 0, 0.37, 0.02, chrome);
      });
      return cross;
    }
    function grip(x, y, s = 1) {
      const p = part(x, y, 0);
      inside(p, () => {
        cyl(0, s * 0.474, 0, 0.32, 0.28, steel);
        box(0, s * 0.237, 0, 0.872, 0.419, 0.772, base, 0.052);
        for (let a of [-1, 1]) {
          box(a * 0.256, s * 0.17, 0.318, 0.282, 0.349, 0.279, chrome, 0.025);
          pin(a * 0.272, s * 0.205, 0.47, 0.048);
        }
        box(0, s * 0.21, 0.46, 0.083, 0.373, 0.03, black);
      });
      return p;
    }
    function ram(y0, y1) {
      let o = cyl(0, 0, 0, 0.211, 1, chrome);
      let fn = (a, b) => {
        o.scale.y = Math.max(0.001, b - a);
        o.position.y = (a + b) / 2;
      };
      fn(y0, y1);
      return fn;
    }
    function gauge(c) {
      let halves = [-1, 1].map((sign) => {
        let o = cyl(0, 0, 0, 0.209, 1, c, null, 0.209, 36);
        o.geometry.dispose();
        o.geometry = new T.CylinderGeometry(1, 1, 1, 36, 28);
        const attr = o.geometry.attributes.position,
          src = attr.array.slice();
        return (len, w, neck, gap, barrel) => {
          for (let i = 0; i < attr.count; i++) {
            let j = i * 3,
              u = src[j + 1] + 0.5,
              a =
                w *
                (1 -
                  0.73 * neck * Math.exp(-u * u * 18) +
                  0.41 * Math.max(0, (u - 0.75) * 4) +
                  barrel * (1 - u * u));
            attr.setXYZ(
              i,
              a * src[j],
              (u * (len - gap) + gap) * sign,
              a * src[j + 2],
            );
          }
          attr.needsUpdate = true;
          o.geometry.computeVertexNormals();
          o.geometry.computeBoundingSphere();
        };
      });
      return (...args) => halves.forEach((fn) => fn(...args));
    }
    if ([0, 5, 6, 9].includes(id)) {
      const cross = frame(),
        lower = ram(-2.68, -1),
        upper = ram(1, 1.92);
      if (id === 0 && sub === 1) {
        let top = cyl(0, 0, 0, 0.93, 0.207, steel),
          bot = cyl(0, -0.84, 0, 0.93, 0.207, steel),
          sample = cyl(0, 0, 0, 1, 1, metal, null, 1, 48);
        let pos = sample.geometry.attributes.position,
          src = pos.array.slice();
        lower(-2.68, -0.928);
        update = (d) => {
          let h = 1.47 * (1 - 0.42 * d.q);
          let y = h - 0.74;
          sample.scale.y = h;
          sample.position.y = y - h / 2;
          for (let i = 0; i < pos.count; i++) {
            let r =
              0.392 * (1 + d.q * (0.13 + 0.27 * (1 - 4 * src[i * 3 + 1] ** 2)));
            pos.setX(i, src[i * 3] * r);
            pos.setZ(i, src[i * 3 + 2] * r);
          }
          pos.needsUpdate = true;
          sample.geometry.computeVertexNormals();
          top.position.y = y + 0.104;
          cross.position.y = y + 1.2;
          upper(y + 0.204, y + 0.85);
        };
      } else if (id === 0 && [2, 3].includes(sub)) {
        let b = box(0, -0.34, 0, 3.24, 0.153, 0.57, metal);
        b.geometry.dispose();
        b.geometry = new T.BoxGeometry(3.24, 0.153, 0.57, 86, 1, 1);
        let attr = b.geometry.attributes.position,
          src = attr.array.slice();
        box(0, -1.025, 0, 3.1, 0.207, 0.835, base, 0.048);
        lower(-2.68, -1.119);
        for (let s of [-1, 1]) {
          cyl(s * 1.35, -0.588, 0, 0.17, 0.9, steel, axis);
          box(s * 1.35, -0.806, 0, 0.23, 0.295, 0.54, steel);
        }
        let nose = part();
        inside(nose, () => {
          box(0, 0.58, 0, sub === 2 ? 0.58 : 1.63, 0.23, 0.755, blue, 0.036);
          for (let x of sub === 2 ? [0] : [-0.45, 0.45]) {
            box(x, 0.302, 0, 0.21, 0.405, 0.55, steel);
            cyl(x, 0.167, 0, 0.167, 0.89, chrome, axis);
          }
        });
        update = (d) => {
          const a = sub === 2 ? 1.35 : 0.9,
            L = 2.7;
          function shape(x) {
            let u = 1.35 - Math.abs(x);
            return (
              (u <= a
                ? u * (3 * L * L - 4 * a * a - 4 * u * u)
                : (L - u) * (3 * L * L - 4 * a * a - 4 * (L - u) ** 2) +
                  4 * (L - u - a) ** 3) /
              (3 * L * L * 1.35 -
                4 * a * a * 1.35 -
                4 * 1.35 ** 3 +
                4 * (1.35 - a) ** 3)
            );
          }
          for (let i = 0; i < attr.count; i++)
            attr.setY(i, src[i * 3 + 1] - 0.68 * d.q * shape(src[i * 3]));
          attr.needsUpdate = true;
          b.geometry.computeVertexNormals();
          b.geometry.computeBoundingSphere();
          nose.position.y = -0.263 - 0.68 * d.q * shape(1.35 - a);
          cross.position.y = nose.position.y + 1.57;
          upper(nose.position.y + 0.68, cross.position.y - 0.34);
        };
      } else if (id === 0 && sub === 4) {
        lower(-2.68, -1.166);
        box(0, -1, 0, 2.6, 0.332, 0.947, base, 0.031);
        for (let s of [-1, 1]) {
          box(s * 0.79, -0.57, 0, 0.774, 0.567, 0.843, steel, 0.035);
          cyl(s * 0.85, -0.064, 0, 0.222, 0.971, metal, across);
        }
        let punch = box(0, 0, 0, 0.72, 0.68, 0.817, steel, 0.047),
          pin = cyl(0, 0, 0, 0.222, 0.73, metal, across);
        update = (d) => {
          let dy = d.fracture ? 0.447 : 0.05 * d.q;
          pin.position.y = -0.063 - dy;
          punch.position.y = 0.499 - dy;
          upper(0.826 - dy, 1.53 - dy);
          cross.position.y = 1.9 - dy;
        };
      } else if (id === 0 && sub === 5) {
        lower(-2.68, -1);
        box(0, -0.94, 0, 3.19, 0.249, 0.877, steel, 0.041);
        let adhered = box(0, -0.783, 0, 1, 0.075, 0.575, amber),
          strip = box(0, 0, 0, 0.075, 1, 0.575, amber),
          jaw = grip(0, 0);
        let support = box(0, 0, 0, 0.22, 0.73, 0.22, steel);
        upper(1.31, 1.551);
        cross.position.y = 1.93;
        update = (d) => {
          let x = -1.26 + 2.52 * d.q;
          adhered.scale.x = 1.51 - x;
          adhered.position.x = (1.51 + x) / 2;
          strip.position.x = jaw.position.x = support.position.x = x;
          strip.scale.y = 1.56;
          strip.position.y = 0.004;
          jaw.position.y = 0.722;
          support.position.y = 1.44;
        };
      } else if (id === 9) {
        focus = [0, 0, 0];
        let halves = [-1, 1].map((s) => {
          let p = part();
          inside(p, () => {
            const shape = new T.Shape();
            shape.moveTo(-1.32, 0.049);
            shape.lineTo(-0.963, 0.049);
            shape.lineTo(-0.838, 0);
            shape.lineTo(1.32, 0);
            shape.lineTo(1.32, 1.08);
            shape.lineTo(-1.32, 1.08);
            shape.closePath();
            let hole = new T.Path();
            hole.absarc(-0.78, 0.649, 0.223, 0, TAU, true);
            shape.holes.push(hole);
            obj(
              new T.ExtrudeGeometry(shape, {
                depth: 0.51,
                bevelSize: 0.012,
                bevelThickness: 0.012,
                bevelSegments: 2,
              }),
              steel,
              0,
              0,
              -0.255,
            );
            cyl(-0.78, 0.649, 0, 0.211, 0.938, brass, axis);
            for (let t of [-1, 1]) {
              box(-0.78, 1.02, t * 0.367, 0.493, 1.12, 0.146, base, 0.065);
              cyl(-0.78, 0.649, t * 0.486, 0.14, 0.049, chrome, axis);
            }
            box(-0.78, 1.574, 0, 0.616, 0.203, 0.908, blue, 0.047);
          });
          p.scale.y = s;
          return p;
        });
        let crack = box(0, 0, 0, 1, 0.045, 0.57, black),
          tip = box(0, 0, 0.291, 0.06, 0.065, 0.02, red);
        cross.position.y = 2.21;
        lower(-2.68, -1.67);
        upper(1.67, 1.86);
        lowerObj();
        function lowerObj() {
          for (let s of [-1, 1])
            box(-0.396, 1.688 * s, 0, 1.172, 0.187, 0.655, steel, 0.038);
        }
        update = (d) => {
          let a = -0.78 + d.ratio * 2.1;
          crack.scale.x = a + 0.844;
          crack.position.x = (a - 0.844) / 2;
          tip.position.x = a;
          halves.forEach((p, i) => {
            let sign = i ? 1 : -1,
              ang = d.fracture ? 0.115 : 0.018 * d.q;
            p.rotation.z = -sign * ang;
            p.position.y = sign * (ang * a + (d.fracture ? 0.103 : 0));
          });
          crack.visible = tip.visible = !d.fracture;
        };
      } else {
        const top = grip(0, 1),
          bot = grip(0, -1, -1),
          spec = gauge(id === 6 ? copper : metal);
        let crack = box(0.172, 0, 0.154, 0.23, 0.034, 0.097, black);
        if (id === 5) {
          cyl(0, 2.596, 0, 0.476, 0.391, blue);
          repeat(4, (i) => ring(0, 2.445 + i * 0.094, 0, 0.474, 0.019, chrome));
          pipe(
            [
              [0.248, 2.5, 0.2],
              [0.817, 2.514, 0.57],
              [1.37, 2.766, 0.237],
            ],
            0.049,
            black,
          );
        }
        let furnace;
        if (id === 6) {
          furnace = new T.MeshStandardMaterial({
            color: 0x56200f,
            emissive: 0xed5116,
          });
          for (let s of [-1, 1]) {
            box(0.811 * s, 0, 0, 0.495, 2.21, 1.42, ivory, 0.114);
            box(s * 0.544, 0, 0, 0.083, 2.026, 1.25, furnace);
            repeat(12, (i) =>
              box(
                s * 0.795,
                -0.854 + i * 0.151,
                0.728,
                0.303,
                0.034,
                0.058,
                base,
              ),
            );
          }
          box(0, 0, -0.638, 1.38, 2.04, 0.121, furnace);
          label(0.782, 0.07, 0.779, 0.458, "°C", true);
        }
        update = (d) => {
          let length =
            id === 6
              ? 1.19 + 0.312 * d.q
              : id === 5
                ? 0.994 + 0.077 * d.wave
                : 0.79 + 0.12 * (d.L / 50) + 0.553 * d.q;
          let gap = d.fracture ? 0.125 : 0;
          top.position.y = length;
          bot.position.y = -length;
          cross.position.y = length + 0.883;
          upper(length + 0.49, length + 0.57);
          lower(-2.67, -length - 0.5);
          spec(
            length + 0.02,
            (d.width || 0.194) / (1 + 0.16 * d.q),
            d.neck || 0,
            gap,
            0,
          );
          crack.visible = id === 5 && d.damage > 0.32 && !gap;
          if (crack.visible) {
            crack.scale.x = d.damage * 1.43;
            crack.position.x = 0.186 - 0.126 * d.damage;
          }
          if (furnace) furnace.emissiveIntensity = 0.24 + d.heat * 0.976;
        };
      }
    }
    if (id === 1) {
      pose = [0.62, 0.39];
      focus = [0, -0.29, 0.51];
      span = 7.35;
      foot(-2.81, 3.94, 3.41);
      box(0, 0.067, -1.083, 2.46, 5.21, 1.24, blue, 0.22);
      box(0, 2.03, -0.15, 2.557, 1.438, 3.246, ivory, 0.211);
      box(0, 2.099, 1.48, 2.162, 0.958, 0.165, base, 0.05);
      label(
        0,
        2.29,
        1.57,
        1.688,
        ["HBW 10", "HV • 136°", "HRB • 1/16", "HK • MICRO"][sub],
        true,
      );
      for (let i = -2; i < 3; i++)
        cyl(i * 0.324, 1.911, 1.571, 0.073, 0.083, i === 2 ? red : cyan, axis);
      cyl(0, -1.96, 0.457, 0.327, 1.076, steel);
      repeat(11, (i) =>
        ring(0, -2.326 + i * 0.081, 0.457, 0.321, 0.026, black),
      );
      cyl(0, -1.47, 0.457, 0.756, 0.229, base);
      ring(0, -1.493, 0.457, 0.769, 0.078, chrome);
      cyl(0, -1.049, 0.457, 0.565, 0.716, chrome);
      cyl(0, -0.756, 0.457, 0.981, 0.16, base);
      cyl(0, -0.643, 0.457, 0.93, 0.098, chrome);
      box(0, -0.568, 0.457, 1.436, 0.052, 1.247, metal, 0.012);
      for (let side of [-1, 1]) {
        box(0.703 * side, -0.451, 0.457, 0.031, 0.219, 1.246, metal);
        box(0, -0.451, 0.457 + 0.607 * side, 1.385, 0.219, 0.031, metal);
      }
      let face = obj(
        new T.PlaneGeometry(1.43, 1.243, 96, 92),
        metal,
        0,
        -0.341,
        0.457,
        [-P, 0, 0],
      );
      let punch = part(0, 0.2, 0.457);
      inside(punch, () => {
        cyl(0, 1.125, 0, 0.247, 1.21, chrome);
        cyl(0, 0.512, 0, 0.365, 0.236, base);
        cyl(0, 0.354, 0, 0.156, 0.218, steel, null, 0.304);
        if (sub === 0 || sub === 2) {
          let r = sub === 0 ? 0.193 : 0.124;
          obj(new T.SphereGeometry(r, 32, 24), chrome, 0, r, 0);
          cyl(0, 0.234, 0, 0.119, 0.194, steel);
        } else {
          let o = cyl(0, 0.133, 0, 0, 0.266, cyan, null, 0.213, 4);
          if (sub === 3) o.scale.set(1.45, 1, 0.206);
        }
      });
      update = (d) => {
        let radius = d.imprint,
          depth = radius * (sub === 3 ? 0.179 : 0.354),
          pos = face.geometry.attributes.position;
        punch.position.y =
          -0.341 + Math.max(0, 1 - d.press) * 0.91 - depth * d.press;
        for (let i = 0; i < pos.count; i++) {
          let x = Math.abs(pos.getX(i)) / radius,
            y = Math.abs(pos.getY(i)) / radius;
          let q = sub === 3 ? x + 7.114 * y : sub === 1 ? x + y : x * x + y * y;
          pos.setZ(i, -depth * d.mark * Math.max(0, 1 - q));
        }
        pos.needsUpdate = true;
        face.geometry.computeVertexNormals();
        face.geometry.computeBoundingSphere();
      };
    }
    if (id === 2) {
      span = 8.14;
      target = [0, 0.43, 0];
      focus = [0, -1.28, 0.28];
      pose = [0.41, 0.18];
      foot(-2.43, 5, 2.75);
      for (let s of [-1, 1])
        box(0.82 * s, -0.243, -0.68, 0.278, 4.47, 0.508, steel, 0.053, [
          0,
          0,
          s * 0.291,
        ]);
      box(0, 1.706, -0.626, 1.36, 0.686, 0.831, base, 0.12);
      cyl(0, 1.654, -0.074, 0.392, 1.66, chrome, axis);
      let dial = part(0, 1.654, -0.24);
      inside(dial, () => {
        cyl(0, 0, 0, 1.023, 0.141, ivory, axis);
        ring(0, 0, 0.08, 1.021, 0.057, blue, [0, 0, 0]);
        repeat(48, (i, t) =>
          box(
            0.851 * sin(t),
            0.851 * cos(t),
            0.076,
            0.017,
            i % 4 ? 0.089 : 0.197,
            0.024,
            base,
            0,
            [0, 0, -t],
          ),
        );
      });
      let swing = part(0, 1.654, 0.39);
      inside(swing, () => {
        box(0, -1.297, 0, 0.164, 2.815, 0.186, steel, 0.043);
        cyl(0, 0, 0, 0.292, 0.456, blue, axis);
        box(0, -2.816, 0, 0.67, 0.58, 0.512, amber, 0.065);
        box(0.341, -2.88, 0, 0.132, 0.226, 0.268, steel, 0.026);
        box(0, 0.382, 0, 0.04, 0.761, 0.067, red);
      });
      let halves = [];
      if (!sub) {
        for (let s of [-1, 1]) {
          box(0.188, -1.81, 0.391 + s * 0.568, 0.442, 0.579, 0.269, base, 0.03);
          halves.push(
            box(
              0.164,
              -1.38,
              0.391 + 0.389 * s,
              0.209,
              0.232,
              0.751,
              steel,
              0.01,
            ),
          );
        }
      } else {
        box(0.238, -1.996, 0.39, 0.707, 0.293, 0.782, base, 0.05);
        for (let s of [-1, 1])
          box(
            0.228 + 0.218 * s,
            -1.735,
            0.39,
            0.205,
            0.399,
            0.543,
            steel,
            0.026,
          );
        box(0.228, -1.725, 0.39, 0.201, 0.457, 0.262, brass);
        halves.push(box(0.228, -1.166, 0.39, 0.201, 0.66, 0.262, brass));
      }
      let notch = box(
        0.228 + (sub ? -0.09 : 0.103),
        sub ? -1.493 : -1.375,
        0.39,
        0.052,
        sub ? 0.035 : 0.23,
        sub ? 0.268 : 0.052,
        black,
      );
      update = (d) => {
        swing.rotation.z = d.theta;
        let q = d.flight;
        notch.visible = q === 0;
        halves.forEach((h, i) => {
          let s = i ? 1 : -1;
          h.position.x = (sub ? 0.228 : 0.164) + q * 1.79;
          h.position.y = (sub ? -1.166 : -1.38) + q * 0.612 - q * q * 1.02;
          h.rotation.y = s * q * (2.35 - d.ductile);
          h.rotation.z = q * (sub ? -1.83 : 0.73);
          h.position.z = 0.39 + (sub ? 0 : s * (0.389 + 0.477 * q));
        });
      };
    }
    if (id === 7) {
      span = 8.26;
      pose = [0.43, 0.256];
      foot(-1.285, 6.79, 2.26);
      for (let s of [-1, 1]) {
        box(
          s * 2.578,
          -0.212,
          0,
          1.298,
          1.469,
          1.531,
          s < 0 ? blue : base,
          0.124,
        );
        for (let i = 0; i < 3; i++)
          cyl(
            s * (2.015 - 0.209 * i),
            0,
            0,
            0.675 - i * 0.097,
            0.271,
            i === 1 ? black : steel,
            across,
          );
        repeat(6, (i, a) =>
          box(
            1.428 * s,
            0.324 * sin(a),
            0.324 * cos(a),
            0.305,
            0.158,
            0.235,
            chrome,
            0.023,
            [-a, 0, 0],
          ),
        );
      }
      label(-2.57, 0.182, 0.771, 1.084, "TORQUE", true);
      repeat(6, (i) =>
        box(2.167 + i * 0.159, -0.229, 0.774, 0.064, 0.548, 0.03, black),
      );
      let chuck = part(1.632, 0, 0);
      inside(chuck, () => box(0, 0, 0.509, 0.246, 0.106, 0.074, red));
      let shafts = [-1, 1].map((s) =>
        cyl(s * 0.75, 0, 0, 0.208, 1.5, metal, across),
      );
      let tags = Array.from({ length: 48 }, (_, i) =>
        box(-1.35 + i * 0.057, 0, 0, 0.06, 0.028, 0.046, amber),
      );
      update = (d) => {
        chuck.rotation.x = d.twist;
        let radius = d.dia / 12;
        shafts.forEach((tube, i) => {
          tube.scale.x = tube.scale.z = radius;
          tube.scale.y = d.fracture ? 0.91 : 1;
          tube.position.x = (i ? 1 : -1) * (d.fracture ? 0.817 : 0.75);
        });
        tags.forEach((b, i) => {
          b.visible = !d.fracture || Math.abs(b.position.x) > 0.15;
          let a = (d.twist * i) / 47;
          b.position.y = -0.208 * radius * sin(a);
          b.position.z = 0.208 * radius * cos(a);
          b.rotation.x = a;
        });
      };
    }
    if (id === 8) {
      span = 6.51;
      pose = [0.69, 0.559];
      focus = [0.874, -0.019, 0.76];
      foot(-1.875, 5.03, 4.203);
      cyl(0, -1.111, 0, 0.965, 0.941, blue);
      repeat(4, (i) => ring(0, -1.36 + i * 0.13, 0, 0.974, 0.029, steel));
      let rotor = part(0, -0.56, 0);
      inside(rotor, () => {
        cyl(0, 0, 0, 1.875, 0.306, base);
        cyl(0, 0.21, 0, 1.778, 0.159, metal);
        repeat(8, (i, t) =>
          cyl(0.579 * sin(t), 0.301, 0.579 * cos(t), 0.062, 0.036, black),
        );
        box(0, 0.294, -1.527, 0.056, 0.024, 0.244, amber);
        cyl(0, 0.32, 0, 0.183, 0.131, steel);
      });
      let wear = ring(0, -0.258, 0, 1.26, 0.026, copper);
      for (let x of [-1.97, 1.97]) cyl(x, 0.28, -0.958, 0.126, 3.552, chrome);
      box(0, 1.87, -0.964, 4.461, 0.394, 0.684, base, 0.062);
      box(0.891, 1.545, -0.964, 0.293, 0.43, 0.315, steel, 0.035);
      let arm = part(0.891, 0, 0.891);
      inside(arm, () => {
        box(0, 1.283, -0.786, 0.584, 0.277, 2.106, steel, 0.058);
        cyl(0, 0.72, 0, 0.197, 1.204, steel);
        cyl(0, -0.021, 0, 0.092, 0.474, brass);
        cyl(0, 0.56, 0, 0.294, 0.24, blue);
        for (let i = 0; i < 5; i++)
          ring(0, 0.74 + i * 0.065, 0, 0.215, 0.023, black);
      });
      let weight = cyl(0.891, 1.575, 0.891, 0.386, 0.411, base);
      label(0, 1.88, -0.61, 1.696, "PIN / DISC");
      update = (d) => {
        rotor.rotation.y = d.rotation;
        wear.visible = d.wear > 0;
        wear.scale.z = wear.scale.y = wear.scale.x = 1;
        wear.material.color.set(0xc07032).lerp(new T.Color(0x1a1110), d.wear);
        weight.scale.y = 0.25 + d.load;
        weight.position.y = 1.415 + 0.205 * weight.scale.y;
        wear.scale.y = 0.25 + d.wear * 1.7;
      };
    }
    return { root, update, pose, span, focus, target };
  }
  window.MILabScene = (host) => {
    let renderer = new T.WebGLRenderer({ alpha: true, antialias: true }),
      canvas = renderer.domElement;
    host.prepend(canvas);
    canvas.tabIndex = 0;
    canvas.setAttribute("aria-label", "3D · ↔ ↕ + −");
    const scene = new T.Scene(),
      camera = new T.OrthographicCamera(-5, 5, 5, -5, 0.1, 100),
      light = new T.DirectionalLight(0xffe8ce, 2.38),
      rim = new T.DirectionalLight(0x95d7ff, 2.42),
      env = studio();
    scene.environment = env;
    scene.environmentIntensity = 0.61;
    light.position.set(-3, 7, 4);
    rim.position.set(3, 2, -4);
    light.castShadow = true;
    light.shadow.mapSize.set(768, 768);
    Object.assign(light.shadow.camera, {
      left: -6,
      right: 6,
      bottom: -6,
      top: 6,
      near: 0.2,
      far: 22,
    });
    light.shadow.camera.updateProjectionMatrix();
    light.shadow.bias = -0.00024;
    light.shadow.normalBias = 0.008;
    scene.add(light, rim, new T.HemisphereLight(0xffffff, 0x46465f, 0.883));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = T.PCFSoftShadowMap;
    renderer.toneMapping = T.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.91;
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
    let model,
      old,
      rig,
      yaw = 0.43,
      pitch = 0.28,
      zoom = 1,
      pan = V(),
      start = 0,
      raf = 0,
      data,
      tween,
      last,
      focusMode = false;
    function dispose(m) {
      if (!m) return;
      scene.remove(m.root);
      m.root.traverse((o) => {
        if (o.isMesh) {
          o.geometry.dispose();
          o.material.map?.dispose();
          o.material.dispose();
        }
      });
    }
    function queue() {
      if (!raf) raf = requestAnimationFrame(draw);
    }
    function draw(now) {
      raf = 0;
      if (!model || !host.clientWidth || !host.clientHeight) return;
      if (tween) {
        let p = clamp((now - tween.time) / tween.length, 0, 1);
        let t = p * p * (3 - 2 * p);
        zoom = tween.from + (tween.to - tween.from) * t;
        pan.lerpVectors(tween.origin, tween.dest, t);
        yaw = tween.a + (tween.b - tween.a) * t;
        pitch = tween.c + (tween.d - tween.c) * t;
        if (p >= 1) tween = null;
        else queue();
      }
      if (old) {
        let t = clamp((now - start) / 590, 0, 1);
        let p = t * t * (3 - 2 * t);
        old.root.scale.setScalar(1 - 0.999 * p);
        old.root.rotation.y = -p * P;
        model.root.rotation.y = (1 - p) * P;
        model.root.scale.setScalar(0.001 + 0.999 * p);
        if (t >= 1) {
          dispose(old);
          old = null;
        } else queue();
      }
      if (data) {
        model.update(data);
        data = null;
      }
      let ratio = host.clientWidth / host.clientHeight,
        h = ((model.span / 2) * Math.max(1, 1 / ratio)) / zoom;
      camera.position
        .set(
          26 * sin(yaw) * cos(pitch),
          26 * sin(pitch),
          26 * cos(yaw) * cos(pitch),
        )
        .add(pan);
      camera.lookAt(pan);
      Object.assign(camera, {
        left: -h * ratio,
        right: h * ratio,
        top: h,
        bottom: -h,
      });
      camera.updateProjectionMatrix();
      renderer.render(scene, camera);
    }
    function resize() {
      if (!host.clientWidth) return;
      renderer.setSize(host.clientWidth, host.clientHeight, false);
      queue();
    }
    let ro = new ResizeObserver(resize);
    ro.observe(host);
    resize();
    function go(x, y, z, dest) {
      tween = {
        a: yaw,
        b: x,
        c: pitch,
        d: y,
        from: zoom,
        to: z,
        origin: pan.clone(),
        dest: V(...dest),
        time: performance.now() - (reduced() ? 600 : 0),
        length: 465,
      };
      queue();
    }
    function action(k) {
      if (!model) return;
      if (k === 0 || k === 2) {
        focusMode = k === 2 && !focusMode;
        go(
          model.pose[0],
          focusMode && rig.startsWith("1/") ? 0.91 : model.pose[1],
          focusMode ? 2.17 : 1,
          focusMode ? model.focus : model.target,
        );
      } else if (Math.abs(k) === 1) {
        tween = null;
        zoom = clamp(zoom * (k > 0 ? 1.22 : 1 / 1.22), 0.58, 4.75);
        queue();
      } else go(yaw + (k > 0 ? 0.53 : -0.53), pitch, zoom, pan.toArray());
    }
    const pointers = new Map();
    function distance() {
      let [a, b] = [...pointers.values()];
      return Math.hypot(a.x - b.x, a.y - b.y);
    }
    canvas.onpointerdown = (e) => {
      canvas.setPointerCapture(e.pointerId);
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    };
    canvas.onpointerup =
      canvas.onpointercancel =
      canvas.onlostpointercapture =
        (e) => pointers.delete(e.pointerId);
    canvas.onpointermove = (e) => {
      let a = pointers.get(e.pointerId);
      if (!a) return;
      tween = null;
      let dist = pointers.size === 2 ? distance() : 0;
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (dist) zoom = clamp((zoom * distance()) / dist, 0.58, 4.75);
      else {
        yaw -= (e.clientX - a.x) * 0.009;
        pitch = clamp(pitch + (e.clientY - a.y) * 0.009, -1.5, 1.5);
      }
      queue();
    };
    canvas.addEventListener(
      "wheel",
      (e) => {
        e.preventDefault();
        tween = null;
        zoom = clamp(zoom * Math.exp(-e.deltaY * 0.0014), 0.58, 4.75);
        queue();
      },
      { passive: false },
    );
    canvas.onkeydown = (e) => {
      let k = { ArrowRight: 3, ArrowLeft: -3, "+": 1, "-": -1, Home: 0 }[e.key];
      if (k != null) {
        e.preventDefault();
        action(k);
      }
    };
    return {
      action,
      resize,
      show(id, sub, mat, d) {
        let key = [id, sub, mat].join("/");
        if (key !== rig) {
          dispose(old);
          old = model;
          if (old && reduced()) {
            dispose(old);
            old = null;
          }
          if (old) {
            old.root.rotation.y = 0;
            old.root.scale.setScalar(1);
          }
          let keep = rig?.split("/")[0] === String(id);
          rig = key;
          model = build(id, sub, mat);
          scene.add(model.root);
          start = performance.now();
          if (!keep) {
            [yaw, pitch] = model.pose;
            zoom = 1;
            pan = V(...model.target);
            tween = null;
            focusMode = false;
          }
        }
        data = d;
        queue();
      },
    };
  };
})();
