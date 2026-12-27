/* Tank Dynamics — the five places: light, colours of the ground, plants and buildings, what stands far behind.
 * Uses the workbench (WW.Build) and the clay (WW.Sculpt) from War of the Warts. Colours are [red, green, blue, glow].
 *
 *   TD.PLACES.lagoon = { look, water, paint, tufts, props, far, music, air }
 *   paint  what the ground looks like at a point (see ground.js)         tufts  grass blades and the like, part of the ground mesh
 *   props  things standing on the land that a shell can knock over       far    everything behind and around the battlefield
 */
'use strict';
(function (TD) {
  const WW = globalThis.WW; if (!WW || !WW.V) { TD.PLACES = {}; return; }
  const { V, M } = WW, { sin, cos, min, max, abs, PI, hypot } = Math, TAU = PI * 2;
  const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t, (a[3] || 0) + ((b[3] || 0) - (a[3] || 0)) * t];
  const cl = (x) => (x < 0 ? 0 : x > 1 ? 1 : x);
  const n1 = (x) => 0.5 + 0.28 * sin(x) + 0.22 * sin(x * 2.7 + 1.3);

  /** Clay without joints: something stiff. */
  const clay = (fn, size) => { const s = new WW.Sculpt(['root']); s.bone = () => 0; s.side = () => 0; fn(s); const d = s.mesh(Math.max(10, Math.round(size * clay.fine))); delete d.bone; delete d.wei; return d; };
  clay.fine = 1; // smaller numbers make coarser, lighter models
  const build = (fn) => { const b = new WW.Build(); fn(b); return b.done(); };
  TD.clay = clay; TD.build = build;

  /** Layers in the cut ground. list: [[depth, colour], ...] from the top down, with wavy borders. */
  const layers = (list, soft = 0.35) => (x, y, z, depth) => {
    const d = depth + 0.35 * sin(x * 0.42 + z) + 0.22 * sin(x * 1.13 + 2) + 0.12 * sin(x * 3.1); let c = list[0][1];
    for (let i = 1; i < list.length; i++) { const t = cl((d - list[i][0]) / soft + 0.5); if (t <= 0) break; c = mix(c, list[i][1], t); }
    return c;
  };
  /** The usual ground: a top skin, layers where it is cut, scorched and bare where it was dug, goo where Bubbles made some. */
  function ground(o) {
    const cut = layers(o.layers), top = { c: null, m: o.topM ?? 13, rough: o.topRough ?? 0.85, metal: 0, ao: 1 }, face = { c: null, m: o.cutM ?? 6, rough: o.cutRough ?? 0.88, metal: o.cutMetal || 0, ao: 1 }, goo = { c: null, m: 0, rough: 0.16, metal: 0, ao: 1 };
    return (x, y, z, i) => {
      if (i.cls === 1) { top.c = mix(o.top[0], o.top[1], n1(x * 0.7 + z * 0.9)); if (o.topGlow) o.topGlow(top, x, y, z, i); return top; }
      if (i.cls === 2) { const k = 0.5 + 0.5 * sin(x * 2 + y * 3); goo.c = mix(o.goo[0], o.goo[1], k); goo.ao = 1; return goo; }
      let c = cut(x, y, z, i.deep); if (i.kind === 2) c = mix(c, mix(o.rock[0], o.rock[1], n1(x * 1.3 + y * 2.1)), 0.85);
      if (i.kind === 3) c = mix(o.goo[0], o.goo[1], 0.5);
      if (i.front && i.fresh < 0.5 && i.up > 0.2) c = mix(c, o.top[0], 0.6);
      const bare = !i.front && i.fresh > 0.3 ? 1 : 0; if (bare) c = mix(c, o.burnt, 0.35 * cl(1.4 - z * 0.12));
      face.ao = i.front ? cl(0.74 + i.deep * 0.09) : bare ? cl(0.95 - 0.05 * max(0, z)) : 0.9; if (o.cutGlow) o.cutGlow(c, x, y, z, i); face.c = c; return face;
    };
  }
  /** Blades of grass (or icing drops, or spikes of snow) along the top, written into the ground's own lists. */
  function blades(o) {
    return (g, d, x0, x1, p) => {
      const r = WW.rng(77 + p * 13), n = (TD.lowGround ? 0.4 : 1) * o.n;
      const v = (P, N, c, ao) => { d.pos.push(P[0], P[1], P[2]); d.nor.push(N[0], N[1], N[2]); d.col.push(c[0], c[1], c[2], c[3] || 0); d.mat.push(o.m ?? 0, o.rough ?? 0.6, 0, ao); return d.pos.length / 3 - 1; };
      for (let i = 0; i < n; i++) {
        const x = x0 + r() * (x1 - x0), z = r() < 0.45 ? TD.Ground.NEAR + 0.12 + r() * 0.5 : TD.Ground.NEAR + 0.3 + r() * r() * 13, h = o.h[0] + r() * (o.h[1] - o.h[0]), w = o.w[0] + r() * (o.w[1] - o.w[0]), l = (r() - 0.5) * h * 0.7, q = r(), e = r();
        const y0 = g.first(x, 0); if (y0 < TD.WATER + 0.8 || !g.whole(x, z)) continue; const sl = g.first(x + 0.6, 0) - g.first(x - 0.6, 0); if (abs(sl) > 2) continue;
        const y = y0 + TD.Ground.rise(x, z) - (z < TD.Ground.NEAR + 0.4 ? 0.2 : 0.08), c = mix(o.c[0], o.c[1], q), N = V.norm([l * 0.6, 0.85, -0.5]);
        const a = v([x - w, y, z], N, c, 0.4), b = v([x + l - w * 0.2, y + h, z + 0.08 * e], N, c, 1), k = v([x + l + w * 0.2, y + h, z + 0.08 * e], N, c, 1), f = v([x + w, y, z], N, c, 0.4); d.idx.push(a, b, k, a, k, f);
      }
      if (o.more) o.more(g, d, x0, x1, r, v);
    };
  }
  /** Rows of soft hills far behind. */
  const hills = (o) => { const w = (x, z) => o.base + o.amp * (0.5 * sin(x * o.f + o.seed) + 0.3 * sin(x * o.f * 2.3 + z * 0.03 + o.seed * 2) + 0.2 * sin(x * o.f * 0.55 - z * 0.05 + o.seed)) + (o.sharp ? o.sharp * abs(sin(x * o.f * 1.7 + o.seed + 0.4 * sin(z * 0.06))) : 0); const top = (x, z) => -4 + (w(x, z) + 4) * sin(cl((z - o.z[0]) / (o.z[1] - o.z[0])) * PI) ** 0.6; return { top, mesh: build((b) => b.sheet(o.n || 120, o.rows || 20, (u, v) => { const x = -230 + u * 640, z = o.z[0] + (o.z[1] - o.z[0]) * v; return [x, top(x, z), z]; }, { m: o.m ?? 13, rough: 0.95 }, false, (u, v, p) => (o.col ? o.col(p) : mix(o.c[0], o.c[1], n1(p[0] * 0.05 + p[2] * 0.08))))) }; };
  const sea = (c, rough = 0.05, m = 8) => build((b) => b.quad([-420, 0, -160], [-420, 0, 900], [580, 0, 900], [580, 0, -160], { c, m, rough }, [1, 1, 1, 1], [0, 1, 0]));

  const P = (TD.PLACES = {});

  /* ================= Lily Pad Lagoon: a bright morning ================= */
  const GR = [[0.28, 0.6, 0.15, 0], [0.5, 0.75, 0.2, 0]];
  P.lagoon = {
    music: 'battle', air: 'birds', dust: [0.2, 0.13, 0.07], ink: '#0e2a18',
    look: { sunDir: V.norm([-0.62, 0.52, -0.5]), sun: [7.6, 5.7, 3.9], zenith: [0.07, 0.24, 0.72], horizon: [0.42, 0.62, 0.78], ground: [0.13, 0.13, 0.07], fog: [0.46, 0.6, 0.74], air: [0.0016, 6, 0.02, 0], sky: [0, 0, 0.35], cloud: [0.75, 0.76, 0.8, 0.56], orb: [7, 0.9988], rim: [0.9, 0.75, 0.5], fill: [1.25, 1.25, 1.3], shaft: 0.0012, glow: 0.13, exposure: 0.92, grade: [1.03, 1, 0.95, 0.35] },
    water: { c: [0.05, 0.24, 0.26, 0], splash: [0.55, 0.72, 0.75] },
    paint: ground({ top: GR, layers: [[0, [0.22, 0.44, 0.12, 0]], [0.55, [0.34, 0.21, 0.12, 0]], [1.3, [0.5, 0.33, 0.2, 0]], [3.4, [0.4, 0.25, 0.16, 0]], [5.6, [0.58, 0.41, 0.27, 0]], [6.6, [0.36, 0.23, 0.16, 0]], [10, [0.44, 0.31, 0.24, 0]], [14, [0.27, 0.19, 0.16, 0]]], rock: [[0.5, 0.5, 0.52, 0], [0.4, 0.4, 0.43, 0]], goo: [[1, 0.5, 0.8, 0.04], [0.95, 0.36, 0.7, 0.04]], burnt: [0.2, 0.13, 0.09, 0] }),
    tufts: blades({ n: 620, h: [0.2, 0.62], w: [0.035, 0.07], c: [[0.25, 0.54, 0.12, 0], [0.62, 0.83, 0.26, 0]] }),
    models: {
      tree: () => clay((s) => { const W = { c: [0.36, 0.23, 0.14, 0], m: 6 }; s.limb(0, [0, -0.8, 0], [0.1, 2.6, 0], 0.36, 0.2, W); s.limb(0, [0.1, 1.8, 0], [1, 3, 0.1], 0.14, 0.09, W); s.limb(0, [0, 1.6, 0], [-0.9, 2.8, 0], 0.13, 0.08, W); for (const [x, y, z, q] of [[0, 3.9, 0, 1.5], [1.1, 3.4, 0.2, 1.05], [-1.05, 3.3, 0, 1.1], [0.3, 4.9, 0.1, 1.05], [0.2, 3.4, -0.9, 1], [-0.2, 3.6, 0.9, 1]]) s.blob(0, x, y, z, q, q * 0.86, q, { c: [0.33, 0.6, 0.17, 0], m: 7, k: 0.35 }); }, 46),
      bush: () => clay((s) => { for (const [x, y, z, q] of [[0, 0.4, 0, 0.7], [0.6, 0.3, 0.1, 0.5], [-0.6, 0.3, 0, 0.55], [0.1, 0.35, -0.5, 0.5]]) s.blob(0, x, y, z, q, q * 0.85, q, { c: [0.36, 0.64, 0.18, 0], m: 7, k: 0.25 }); }, 26),
      shroom: () => clay((s) => { s.limb(0, [0, -0.2, 0], [0.04, 0.7, 0], 0.16, 0.12, { c: [0.95, 0.9, 0.78, 0], m: 0 }); s.blob(0, 0.04, 0.78, 0, 0.5, 0.34, 0.5, { c: [0.95, 0.24, 0.18, 0], m: 0, rough: 0.3, k: 0.04 }); for (let i = 0; i < 7; i++) { const a = i * 2.4, q = 0.12 + 0.3 * (i / 7); s.blob(0, 0.04 + cos(a) * q, 0.84 + 0.26 * (1 - q * 2), sin(a) * q, 0.08, 0.05, 0.08, { c: [1, 0.96, 0.9, 0], m: 0, k: 0.01 }); } }, 34),
      flower: () => build((b) => { b.tube([0, -0.1, 0], [0.02, 0.6, 0], 0.025, { c: [0.25, 0.5, 0.15, 0] }, 5); for (let k = 0; k < 5; k++) { const a = k / 5 * TAU; b.ball(cos(a) * 0.12, 0.6 + sin(a) * 0.12, -0.02, 0.095, { c: [1, 1, 1, 0], rough: 0.5 }, 6); } b.ball(0, 0.6, -0.08, 0.065, { c: [1, 0.75, 0.15, 0] }, 6); }),
      reed: () => build((b) => { for (let i = 0; i < 5; i++) { const x = sin(i * 2.1) * 0.35, z = cos(i * 3.3) * 0.3, h = 1.5 + 0.5 * sin(i * 5); b.tube([x, -0.6, z], [x * 1.4, h, z], 0.03, { c: [0.35, 0.55, 0.2, 0] }, 5); if (i % 2 === 0) b.tube([x * 1.4, h - 0.1, z], [x * 1.45, h + 0.45, z], 0.085, { c: [0.35, 0.2, 0.1, 0], rough: 0.9 }, 7); } }),
      pad: () => clay((s) => { s.blob(0, 0, 0, 0, 1, 0.07, 1, { c: [0.24, 0.55, 0.2, 0], m: 0, rough: 0.35 }); s.cut(0, 0.75, 0, 0.1, 0.6, 0.3, 0.13, { c: [0.24, 0.5, 0.2, 0], m: 0 }); for (let i = 0; i < 7; i++) { const a = i / 7 * TAU; s.blob(0, -0.2 + cos(a) * 0.2, 0.16, 0.1 + sin(a) * 0.2, 0.17, 0.13, 0.1, { c: [1, 0.72, 0.86, 0], m: 0, k: 0.02, rot: [0.4, -a + PI / 2, 0] }); } s.blob(0, -0.2, 0.2, 0.1, 0.1, 0.1, 0.1, { c: [1, 0.85, 0.3, 0], m: 0, k: 0.01 }); }, 44),
    },
    props: [{ k: 'tree', n: 17, z: [4.6, 9], s: [0.75, 1.35], flat: 0.8 }, { k: 'bush', n: 16, z: [2.6, 8], s: [0.7, 1.3], flat: 0.6 }, { k: 'shroom', n: 12, z: [-4.2, 4], s: [0.6, 1.1], flat: 0.7 }, { k: 'flower', n: 70, z: [-4.7, 4], s: [0.7, 1.15], tints: [[1, 0.35, 0.4, 1], [1, 0.82, 0.2, 1], [1, 1, 1, 1], [0.72, 0.45, 1, 1]] }, { k: 'pad', n: 26, float: true, z: [-28, -7], s: [0.8, 1.9] }, { k: 'reed', n: 14, float: true, z: [-9, -5.6], s: [0.9, 1.3] }],
    far(add, mesh, r) {
      add('sea', sea(this.water.c)); const a = hills({ z: [26, 85], base: 15, amp: 10, f: 0.031, seed: 1.3, c: [[0.27, 0.52, 0.17, 0], [0.42, 0.64, 0.22, 0]] }); add('h1', a.mesh);
      for (let i = 0; i < 150; i++) { const x = -110 + r() * 380, z = 34 + r() * 36; add('tree:far', null, M.make(x, a.top(x, z) - 0.3, z, r() * 6, 0, 0, 0.9 + r() * 0.9), [0.75 + r() * 0.4, 0.8 + r() * 0.25, 0.8, 1]); }
      add('h2', hills({ z: [120, 230], base: 36, amp: 20, f: 0.02, seed: 4.2, c: [[0.25, 0.45, 0.24, 0], [0.32, 0.5, 0.25, 0]] }).mesh); add('h3', hills({ m: 0, z: [300, 520], base: 88, amp: 60, f: 0.012, seed: 2.2, c: [[0.35, 0.42, 0.42, 0], [0.45, 0.48, 0.5, 0]] }).mesh);
    },
  };

  /* ================= Sunset Canyon ================= */
  const mesa = (r0, h, seed, squash = 1) => build((b) => { const rnd = WW.rng(seed), R = [], cols = []; let y = -6, r = r0 * 1.35; const C = [[0.62, 0.27, 0.16, 0], [0.78, 0.4, 0.22, 0], [0.55, 0.22, 0.15, 0], [0.86, 0.52, 0.3, 0], [0.7, 0.33, 0.2, 0]]; let i = 0; while (y < h) { R.push([y, r]); cols.push({ c: C[i++ % 5] }); y += (h + 6) * (0.05 + 0.1 * rnd()); r *= i % 3 ? 0.985 : 0.9; } R.push([h, r]); cols.push({ c: [0.85, 0.5, 0.28, 0] }); R.push([h + 0.4, r * 0.6]); cols.push({ c: [0.85, 0.5, 0.28, 0] }); R.push([h + 0.5, 0.01]); b.lathe(0, 0, 0, R, 18, { m: 6, rough: 0.9, cols, squash }); });
  P.canyon = {
    music: 'battle2', air: 'wind', dust: [0.42, 0.22, 0.12], ink: '#3a1408',
    look: { sunDir: V.norm([-0.72, 0.27, 0.5]), sun: [11, 5, 1.9], zenith: [0.13, 0.12, 0.42], horizon: [1.05, 0.42, 0.2], ground: [0.26, 0.12, 0.08], fog: [0.95, 0.42, 0.24], air: [0.0024, 4, 0.02, 0], sky: [0.25, 0, 0.5], cloud: [0.9, 0.42, 0.4, 0.53], orb: [14, 0.9972], rim: [1.4, 0.8, 0.4], fill: [3.0, 2.0, 1.7], shaft: 0.002, glow: 0.18, exposure: 1.02, grade: [1.05, 0.99, 0.96, 0.32] },
    water: { c: [0.3, 0.17, 0.12, 0], splash: [0.75, 0.45, 0.3] },
    paint: ground({ top: [[0.86, 0.52, 0.28, 0], [0.96, 0.68, 0.4, 0]], topM: 6, topRough: 0.95, layers: [[0, [0.78, 0.45, 0.25, 0]], [0.8, [0.86, 0.5, 0.28, 0]], [2, [0.68, 0.29, 0.17, 0]], [3.6, [0.92, 0.62, 0.38, 0]], [4.3, [0.74, 0.34, 0.19, 0]], [7, [0.56, 0.22, 0.15, 0]], [8.4, [0.8, 0.44, 0.26, 0]], [11.5, [0.6, 0.26, 0.18, 0]], [16, [0.7, 0.36, 0.22, 0]], [19, [0.42, 0.17, 0.14, 0]]], rock: [[0.4, 0.24, 0.22, 0], [0.3, 0.17, 0.17, 0]], goo: [[1, 0.5, 0.8, 0.04], [0.95, 0.36, 0.7, 0.04]], burnt: [0.32, 0.14, 0.1, 0] }),
    tufts: blades({ n: 90, h: [0.2, 0.6], w: [0.02, 0.04], c: [[0.75, 0.6, 0.28, 0], [0.92, 0.78, 0.42, 0]] }),
    models: {
      cactus: () => clay((s) => { const G = { c: [0.28, 0.5, 0.24, 0], m: 0, rough: 0.6, k: 0.12 }; s.limb(0, [0, -0.5, 0], [0, 3.2, 0], 0.36, 0.3, G); s.limb(0, [0, 1.3, 0], [0.95, 1.4, 0], 0.22, 0.24, G); s.limb(0, [0.95, 1.4, 0], [0.98, 2.4, 0], 0.24, 0.2, G); s.limb(0, [0, 1.8, 0], [-0.85, 1.9, 0.1], 0.2, 0.2, G); s.limb(0, [-0.85, 1.9, 0.1], [-0.88, 2.7, 0.1], 0.2, 0.17, G); s.blob(0, 0, 3.55, 0, 0.16, 0.13, 0.16, { c: [1, 0.45, 0.6, 0], m: 0 }); for (let i = 0; i < 10; i++) { const a = i / 10 * TAU; s.limb(0, [cos(a) * 0.35, -0.3, sin(a) * 0.35], [cos(a) * 0.29, 3.2, sin(a) * 0.29], 0.03, 0.03, { c: [0.42, 0.66, 0.32, 0], m: 0, k: 0.05 }); } }, 60),
      boulder: () => clay((s) => { for (const [x, y, z, q] of [[0, 0.5, 0, 0.9], [0.8, 0.3, 0.2, 0.55], [-0.7, 0.25, -0.1, 0.5]]) s.blob(0, x, y, z, q, q * 0.75, q * 0.9, { c: [0.66, 0.34, 0.22, 0], m: 6, k: 0.1, rot: [q, q * 3, q * 2] }); }, 28),
      bones: () => clay((s) => { const B = { c: [0.93, 0.87, 0.74, 0], m: 0, rough: 0.6, k: 0.05 }; s.limb(0, [-1.6, 0.35, 0], [1.4, 0.7, 0], 0.12, 0.1, B); for (let i = 0; i < 6; i++) { const x = -1.2 + i * 0.45; for (const z of [-1, 1]) { s.limb(0, [x, 0.45 + i * 0.05, 0], [x + 0.08, 0.95, z * 0.5], 0.07, 0.06, B); s.limb(0, [x + 0.08, 0.95, z * 0.5], [x + 0.2, 0.1, z * 0.75], 0.06, 0.03, B); } } s.blob(0, 1.75, 0.75, 0, 0.45, 0.33, 0.34, B); s.cut(0, 1.95, 0.85, -0.25, 0.13, 0.13, 0.16, { c: [0.2, 0.12, 0.1, 0], m: 0 }); }, 60),
      bush: () => build((b) => { const r = WW.rng(5); for (let i = 0; i < 26; i++) { const a = r() * TAU, h = 0.5 + r() * 0.5, q = 0.3 + r() * 0.6; b.tube([0, 0, 0], [cos(a) * q, h, sin(a) * q], 0.02, { c: [0.62, 0.45, 0.24, 0], end: 0.4 }, 4); } }),
    },
    props: [{ k: 'cactus', n: 13, z: [3.2, 8.5], s: [0.8, 1.5], flat: 0.8 }, { k: 'boulder', n: 14, z: [-4, 8], s: [0.4, 1.1], flat: 0.6 }, { k: 'bones', n: 2, z: [2.8, 4], s: [0.9, 1.2], flat: 0.9 }, { k: 'bush', n: 22, z: [-4.4, 7], s: [0.7, 1.3], flat: 0.6 }],
    far(add, mesh, r) {
      add('sea', sea(this.water.c)); add('d1', hills({ z: [24, 260], base: 3, amp: 3, f: 0.04, seed: 2, m: 6, n: 90, c: [[0.75, 0.4, 0.22, 0], [0.9, 0.56, 0.32, 0]] }).mesh);
      const A = mesa(20, 46, 3), B = mesa(11, 34, 8, 1.5), C = mesa(5, 40, 5); add('ma', A); add('mb', B); add('mc', C);
      for (const [x, z, s, k] of [[-60, 110, 1.5, 'ma'], [20, 190, 1.9, 'ma'], [96, 140, 1.1, 'mb'], [150, 210, 2.1, 'ma'], [225, 130, 1.5, 'mb'], [-120, 200, 2, 'mb'], [60, 100, 0.9, 'mc'], [185, 95, 0.95, 'mc'], [275, 230, 2.4, 'ma'], [-20, 70, 0.6, 'mc'], [120, 260, 1.8, 'mb'], [-190, 280, 2.6, 'ma']]) add(k, null, M.make(x, 0, z, r() * 6, 0, 0, s), [0.9 + r() * 0.2, 0.9, 0.9, 1]);
      add('arch', clay((s) => { const o = { c: [0.75, 0.38, 0.22, 0], m: 6, k: 4 }; s.limb(0, [-22, -4, 0], [-15, 22, 0], 7, 5, o); s.limb(0, [-15, 22, 0], [12, 25, 0], 5, 4.4, o); s.limb(0, [12, 25, 0], [20, -4, 0], 4.6, 7.5, o); s.blob(0, -14, 27, 0, 8, 4, 6, o); }, 44), M.make(-8, 0, 88, 0.2));
    },
  };

  /* ================= Frost Peaks: night, moon and northern lights ================= */
  P.frost = {
    music: 'battle', air: 'wind', dust: [0.75, 0.82, 0.95], ink: '#0b1c40',
    look: { sunDir: V.norm([0.5, 0.62, -0.62]), sun: [3.6, 4.3, 6], zenith: [0.012, 0.03, 0.12], horizon: [0.1, 0.2, 0.42], ground: [0.12, 0.17, 0.3], fog: [0.1, 0.2, 0.4], air: [0.0022, 5, 0.03, 0], sky: [1.5, 2.4, 0.4], cloud: [0.1, 0.16, 0.3, 0.6], orb: [9, 0.9993], rim: [0.7, 1, 1.5], fill: [1.5, 1.8, 2.4], shaft: 0.0009, glow: 0.2, exposure: 1.12, grade: [0.97, 1, 1.06, 0.3] },
    water: { c: [0.03, 0.12, 0.22, 0], splash: [0.6, 0.78, 0.95] },
    paint: ground({ top: [[0.86, 0.92, 1, 0], [0.97, 0.98, 1, 0]], topM: 0, topRough: 0.7, cutRough: 0.4, layers: [[0, [0.88, 0.94, 1, 0]], [1, [0.72, 0.85, 0.98, 0]], [2.6, [0.5, 0.7, 0.92, 0]], [4.8, [0.62, 0.8, 0.96, 0]], [5.6, [0.36, 0.56, 0.84, 0.01]], [9, [0.27, 0.44, 0.72, 0.01]], [12, [0.4, 0.6, 0.86, 0.02]], [13, [0.22, 0.35, 0.6, 0]], [18, [0.2, 0.26, 0.42, 0]]], rock: [[0.36, 0.4, 0.5, 0], [0.27, 0.3, 0.4, 0]], goo: [[1, 0.6, 0.85, 0.04], [0.95, 0.45, 0.75, 0.04]], burnt: [0.45, 0.55, 0.72, 0] }),
    tufts: blades({ n: 60, h: [0.1, 0.24], w: [0.12, 0.26], c: [[0.9, 0.95, 1, 0], [1, 1, 1, 0]] }),
    models: {
      pine: () => clay((s) => { s.limb(0, [0, -0.6, 0], [0, 1.2, 0], 0.24, 0.2, { c: [0.3, 0.2, 0.15, 0], m: 6 }); for (let i = 0; i < 4; i++) { const y = 1 + i * 0.95, q = 1.35 - i * 0.28; s.blob(0, 0, y, 0, q, 0.62, q, { c: [0.16, 0.36, 0.3, 0], m: 7, k: 0.12 }); s.blob(0, 0, y + 0.32, 0, q * 0.86, 0.42, q * 0.86, { c: [0.94, 0.97, 1, 0], m: 0, k: 0.08, rough: 0.7 }); } s.blob(0, 0, 4.65, 0, 0.24, 0.55, 0.24, { c: [0.94, 0.97, 1, 0], m: 0, k: 0.15 }); }, 50),
      ice: () => clay((s) => { for (const [x, z, h, q, l] of [[0, 0, 1.9, 0.34, 0.15], [0.42, 0.1, 1.2, 0.25, 0.5], [-0.4, -0.05, 1.35, 0.27, -0.45], [0.1, -0.4, 0.8, 0.2, 0.1], [-0.2, 0.4, 0.95, 0.2, -0.2]]) s.horn(0, [[x, -0.2, z], [x + l * 0.6, h * 0.65, z], [x + l, h, z]], q, { c: [0.45, 0.8, 1, 0.12], tip: [0.85, 1, 1, 0.3], rough: 0.06, n: 6 }); s.blob(0, 0, -0.1, 0, 0.7, 0.22, 0.6, { c: [0.92, 0.96, 1, 0], m: 0, rough: 0.7 }); }, 20),
      snowman: () => clay((s) => { const W = { c: [0.95, 0.97, 1, 0], m: 0, rough: 0.7, k: 0.06 }, D = { c: [0.1, 0.1, 0.12, 0], m: 0, k: 0.01 }; s.blob(0, 0, 0.5, 0, 0.7, 0.62, 0.7, W); s.blob(0, 0, 1.4, 0, 0.5, 0.48, 0.5, W); s.blob(0, 0, 2.1, 0, 0.36, 0.35, 0.36, W); for (const x of [-0.13, 0.13]) s.blob(0, x, 2.2, -0.32, 0.05, 0.06, 0.04, D); for (const y of [1.25, 1.5]) s.blob(0, 0, y, -0.48, 0.05, 0.05, 0.04, D); s.limb(0, [0, 2.08, -0.34], [0.05, 2.05, -0.75], 0.07, 0.02, { c: [1, 0.5, 0.12, 0], m: 0, k: 0.01 }); s.blob(0, 0, 2.38, 0, 0.42, 0.05, 0.42, { c: [0.5, 0.12, 0.16, 0], m: 0, k: 0.01 }); s.blob(0, 0, 2.6, 0, 0.27, 0.25, 0.27, { c: [0.6, 0.15, 0.2, 0], m: 0, k: 0.02 }); s.blob(0, 0, 1.8, 0, 0.4, 0.1, 0.4, { c: [0.2, 0.75, 0.45, 0], m: 0, k: 0.02 }); }, 56),
      floe: () => build((b) => b.lathe(0, 0, 0, [[-0.5, 1], [0.12, 1.06], [0.2, 0.98], [0.2, 0.01]], 7, { c: [0.85, 0.93, 1, 0], rough: 0.5 })),
    },
    props: [{ k: 'pine', n: 20, z: [4.2, 9], s: [0.7, 1.35], flat: 1 }, { k: 'ice', n: 13, z: [-4.2, 7], s: [0.5, 1.2], flat: 0.8 }, { k: 'snowman', n: 3, z: [2.6, 4], s: [0.8, 1], flat: 0.6 }, { k: 'floe', n: 26, float: true, z: [-34, -7], s: [0.9, 3.2] }],
    far(add, mesh, r) {
      add('sea', sea(this.water.c)); const peak = (z, base, amp, sharp, seed, f) => hills({ z, base, amp, f, seed, sharp, m: 0, n: 150, rows: 26, col: (p) => { const s = n1(p[0] * 0.21 + p[2] * 0.17); return p[1] > base * 0.8 + s * 8 ? [0.9, 0.95, 1, 0] : mix([0.35, 0.45, 0.62, 0], [0.7, 0.8, 0.95, 0], s); } }); const a = peak([30, 100], 13, 6, 14, 1, 0.045); add('h1', a.mesh); add('h2', peak([130, 280], 34, 12, 52, 3, 0.022).mesh); add('h3', peak([320, 560], 70, 30, 120, 5, 0.012).mesh);
      for (let i = 0; i < 110; i++) { const x = -110 + r() * 380, z = 38 + r() * 40; add('pine:far', null, M.make(x, a.top(x, z) - 0.4, z, r() * 6, 0, 0, 1 + r()), [0.9, 0.95, 1, 1]); }
      add('igloo', clay((s) => { s.blob(0, 0, 0, 0, 3, 2.6, 3, { c: [0.9, 0.95, 1, 0], m: 0, rough: 0.6 }); s.blob(0, 0, 0.2, -2.6, 1.2, 1.5, 1.4, { c: [0.9, 0.95, 1, 0], m: 0, k: 0.2 }); s.cut(0, 0, 0.2, -3.6, 0.75, 1.1, 1.6, { c: [1, 0.75, 0.35, 0.5], m: 0 }); }, 40), M.make(52, a.top(52, 40) - 0.2, 40, 0.2));
    },
    lights: [[52, 12, 34, 16, [1, 0.6, 0.25], 40]],
  };

  /* ================= Neon Nights ================= */
  P.neon = {
    music: 'battle2', air: 'city', dust: [0.12, 0.1, 0.18], ink: '#12062e',
    look: { sunDir: V.norm([0.45, 0.42, -0.6]), sun: [2.6, 2.2, 4.4], zenith: [0.015, 0.006, 0.06], horizon: [0.5, 0.08, 0.42], ground: [0.07, 0.05, 0.13], fog: [0.3, 0.07, 0.34], air: [0.0022, 3, 0.02, 1], sky: [1.2, 0, 0.55], cloud: [0.3, 0.08, 0.32, 0.55], orb: [0, 0.999], rim: [1, 0.5, 1.4], fill: [1.4, 1.2, 1.9], shaft: 0.0006, glow: 0.3, exposure: 1.15, grade: [1.02, 0.98, 1.06, 0.36] },
    water: { c: [0.02, 0.02, 0.06, 0], splash: [0.8, 0.4, 0.95] },
    paint: ground({
      top: [[0.2, 0.18, 0.32, 0], [0.27, 0.22, 0.4, 0]], topM: 2, topRough: 0.35, cutM: 2, cutRough: 0.45, cutMetal: 0.35, layers: [[0, [0.24, 0.2, 0.38, 0]], [1.6, [0.17, 0.14, 0.28, 0]], [5, [0.22, 0.17, 0.35, 0]], [9, [0.13, 0.1, 0.23, 0]]], rock: [[0.12, 0.1, 0.2, 0], [0.09, 0.08, 0.16, 0]], goo: [[1, 0.35, 0.85, 0.12], [1, 0.2, 0.75, 0.12]], burnt: [0.1, 0.08, 0.14, 0],
      topGlow(o, x, y, z) { const e = Math.max(0, 1 - Math.abs(z - TD.Ground.NEAR - 0.35) * 2.4); if (e > 0) o.c = mix(o.c, [0.1, 1, 0.95, 0.35], e); },
      cutGlow(c, x, y, z, i) { if (!i.front) return; if (i.deep < 0.5) { c[0] = 0.12; c[1] = 0.95; c[2] = 0.92; c[3] = 0.3; return; } const u = i.deep % 4.4; if (u > 2.6 && u < 3.05) { const q = 0.5 + 0.5 * sin(x * 0.2 + Math.floor(i.deep / 4.4) * 2); c[0] = 0.95; c[1] = 0.2 + 0.25 * q; c[2] = 0.75; c[3] = 0.16; } },
    }),
    tufts: null,
    models: {
      lamp: () => build((b) => { b.tube([0, -0.4, 0], [0, 3.4, 0], 0.07, { c: [0.16, 0.14, 0.24, 0], metal: 0.6, rough: 0.35 }, 8); b.tube([0, 3.4, 0], [0.7, 3.7, 0], 0.05, { c: [0.16, 0.14, 0.24, 0], metal: 0.6 }, 6); b.ball(0.8, 3.6, 0, 0.2, { c: [0.3, 1, 0.95, 0.8] }, 10); b.box(0, -0.3, 0, 0.4, 0.4, 0.4, { c: [0.16, 0.14, 0.24, 0] }); }),
      palm: () => build((b) => { let p = [0, -0.4, 0]; for (let i = 1; i <= 7; i++) { const q = [sin(i * 0.22) * 0.5, -0.4 + i * 0.58, 0]; b.tube(p, q, 0.12 - i * 0.008, { c: i % 2 ? [0.9, 0.2, 0.75, 0.35] : [0.3, 0.12, 0.42, 0] }, 7); p = q; } for (let k = 0; k < 7; k++) { const a = k / 7 * TAU; let q = p; for (let i = 1; i < 6; i++) { const u = i / 5, w = [p[0] + cos(a) * 1.5 * u, p[1] + 0.55 * sin(u * 2.4) - 0.7 * u * u, p[2] + sin(a) * 1.2 * u]; b.tube(q, w, 0.05 * (1.3 - u), { c: [0.2, 1, 0.8, 0.45] }, 5); q = w; } } }),
      sign: () => build((b) => { b.tube([-1.6, -0.4, 0], [-1.6, 2.2, 0], 0.07, { c: [0.2, 0.18, 0.3, 0], metal: 0.5 }, 6); b.tube([1.6, -0.4, 0], [1.6, 2.2, 0], 0.07, { c: [0.2, 0.18, 0.3, 0], metal: 0.5 }, 6); b.box(0, 2, 0, 4.2, 1.5, 0.2, { c: [0.1, 0.08, 0.18, 0], under: true }); b.box(0, 1.9, -0.02, 4.4, 0.08, 0.3, { c: [1, 0.3, 0.8, 0.7] }); b.box(0, 3.5, -0.02, 4.4, 0.08, 0.3, { c: [1, 0.3, 0.8, 0.7] }); b.words('RIBBIT', 0, 2.35, -0.13, 0.8, { c: [0.2, 1, 0.9, 0.8] }); }),
      crate: () => build((b) => { b.box(0, 0, 0, 0.9, 0.9, 0.9, { c: [0.2, 0.16, 0.34, 0], m: 0, metal: 0.4, rough: 0.4 }); b.box(0, 0.42, 0, 0.94, 0.08, 0.94, { c: [1, 0.75, 0.2, 0.35] }); }),
    },
    props: [{ k: 'lamp', n: 13, z: [2.7, 4.4], s: [0.9, 1.15], flat: 1 }, { k: 'palm', n: 12, z: [4.4, 8.5], s: [0.8, 1.25], flat: 0.8 }, { k: 'sign', n: 3, z: [4.6, 6.5], s: [0.9, 1.2], flat: 0.5 }, { k: 'crate', n: 14, z: [-4, 6], s: [0.6, 1.1], flat: 0.5 }],
    far(add, mesh, r) {
      add('sea', sea(this.water.c, 0.04)); const B = [0, 1, 2, 3].map((q) => build((b) => { const w = [16, 11, 20, 9][q], h = [70, 96, 46, 120][q], g = q % 2 ? 0.6 : 0; b.box(0, -4, 0, w, h, w, { c: [[0.3, 0.2, 0.5, g], [0.18, 0.2, 0.4, g], [0.4, 0.2, 0.42, g], [0.2, 0.16, 0.42, g]][q], m: 4, top: { m: 0, c: [0.1, 0.08, 0.2, 0] } }); const N = [[1, 0.25, 0.8, 0.5], [0.2, 1, 0.95, 0.5], [1, 0.75, 0.2, 0.5], [0.55, 0.35, 1, 0.6]][q]; for (const s of [-1, 1]) b.box(s * w / 2, -4, -w / 2, 0.5, h, 0.5, { c: N }); b.box(0, h - 4, 0, w + 0.6, 0.6, w + 0.6, { c: N }); b.box(0, h - 3.4, 0, w * 0.5, 7, w * 0.5, { c: [0.15, 0.12, 0.28, 0] }); b.tube([0, h + 3, 0], [0, h + 16, 0], 0.22, { c: [1, 0.2, 0.3, 0.5] }, 5); }));
      B.forEach((d, i) => add('b' + i, d)); for (let i = 0; i < 74; i++) { const row = i % 3, z = [58, 100, 160][row] + r() * 24, x = -160 + r() * 480, s = [0.5, 0.8, 1.2][row] * (0.7 + r() * 0.6); add('b' + ((r() * 4) | 0), null, M.make(x, 0, z, (r() - 0.5) * 0.4, 0, 0, s * 0.9, s * (0.7 + r() * 0.6), s * 0.9), [0.8 + r() * 0.4, 0.8 + r() * 0.4, 1, 0.9]); }
      add('sun', build((b) => { for (let i = 0; i < 13; i++) { const y0 = -70 + i * 11.2, y1 = y0 + 11.2 * (0.45 + i * 0.05), w = (y) => Math.sqrt(max(0, 74 * 74 - y * y)), k = i / 12, c = mix([1, 0.15, 0.55, 0.2], [1, 0.85, 0.25, 0.24], k); const n = 6; for (let s = 0; s < n; s++) { const a = y0 + (y1 - y0) * s / n, e = y0 + (y1 - y0) * (s + 1) / n; b.quad([-w(a), a, 0], [-w(e), e, 0], [w(e), e, 0], [w(a), a, 0], { c }, [1, 1, 1, 1], [0, 0, -1]); } } }), M.make(80, 84, 420));
      add('board', build((b) => { b.box(0, 0, 0, 46, 16, 1, { c: [0.08, 0.06, 0.16, 0] }); b.words('FROG CITY', 0, 4.5, -0.7, 7, { c: [1, 0.35, 0.85, 0.5] }); b.box(0, -0.6, -0.1, 48, 0.7, 1.4, { c: [0.2, 1, 0.95, 0.6] }); b.box(0, 16, -0.1, 48, 0.7, 1.4, { c: [0.2, 1, 0.95, 0.6] }); }), M.make(84, 34, 52));
    },
    glowProps: { lamp: [0.8, 3.6, 0, 7, [0.3, 1, 0.95], 5], palm: [0, 3.8, 0, 6, [0.4, 1, 0.8], 2] },
  };

  /* ================= Candy Clouds ================= */
  P.candy = {
    music: 'battle', air: 'birds', dust: [0.95, 0.85, 0.7], ink: '#5a1f4a',
    look: { sunDir: V.norm([-0.5, 0.6, -0.55]), sun: [6.6, 5.2, 4.6], zenith: [0.3, 0.42, 1.0], horizon: [1.1, 0.78, 0.98], ground: [0.32, 0.2, 0.22], fog: [1.05, 0.78, 0.96], air: [0.002, 5, 0.02, 0], sky: [0, 0, 0.45], cloud: [1.5, 1.3, 1.45, 0.5], orb: [6, 0.9988], rim: [1.2, 0.8, 1.0], fill: [1.4, 1.2, 1.35], shaft: 0.001, glow: 0.15, exposure: 0.88, grade: [1.03, 0.99, 1.02, 0.28] },
    water: { c: [0.24, 0.12, 0.07, 0], splash: [0.5, 0.3, 0.18] },
    paint: ground({ top: [[1, 0.46, 0.7, 0], [1, 0.58, 0.78, 0]], topM: 0, topRough: 0.22, cutRough: 0.9, layers: [[0, [1, 0.5, 0.73, 0]], [0.62, [1, 0.95, 0.88, 0]], [1.25, [0.95, 0.76, 0.45, 0]], [3.9, [1, 0.95, 0.88, 0]], [4.5, [0.95, 0.76, 0.45, 0]], [7.4, [0.93, 0.25, 0.4, 0]], [8.1, [0.95, 0.78, 0.48, 0]], [11, [0.42, 0.23, 0.13, 0]], [15, [0.34, 0.18, 0.1, 0]]], rock: [[0.42, 0.22, 0.12, 0], [0.32, 0.16, 0.09, 0]], goo: [[0.45, 0.9, 1, 0.04], [0.3, 0.75, 1, 0.04]], burnt: [0.55, 0.33, 0.18, 0] }),
    tufts: blades({ n: 230, m: 0, rough: 0.3, h: [0.16, 0.3], w: [0.035, 0.06], c: [[1, 1, 1, 0], [1, 1, 1, 0]], more(g, d, x0, x1, r, v) { /* hundreds and thousands */ const C = [[1, 0.85, 0.2, 0], [0.3, 0.85, 1, 0], [0.45, 1, 0.5, 0], [1, 1, 1, 0], [0.75, 0.4, 1, 0]]; for (let i = 0; i < 210; i++) { const x = x0 + r() * (x1 - x0), z = TD.Ground.NEAR + 0.25 + r() * r() * 12, c = C[(r() * 5) | 0], a = r() * 3.14, y0 = g.first(x, 0); if (y0 < TD.WATER + 0.8 || !g.whole(x, z) || abs(g.first(x + 0.6) - g.first(x - 0.6)) > 2) continue; const y = y0 + TD.Ground.rise(x, z) + 0.03, l = 0.17, w = 0.05, u = [cos(a), sin(a)], P1 = [x - u[0] * l, y, z - u[1] * l], P2 = [x + u[0] * l, y, z + u[1] * l], n = [-u[1] * w, u[0] * w], N = [0, 1, 0]; const q = [v([P1[0] - n[0], y, P1[2] - n[1]], N, c, 1), v([P1[0] + n[0], y + 0.06, P1[2] + n[1]], N, c, 1), v([P2[0] + n[0], y + 0.06, P2[2] + n[1]], N, c, 1), v([P2[0] - n[0], y, P2[2] - n[1]], N, c, 1)]; d.idx.push(q[0], q[1], q[2], q[0], q[2], q[3], q[0], q[2], q[1], q[0], q[3], q[2]); } } }),
    models: {
      lolly: () => build((b) => { b.tube([0, -0.5, 0], [0, 2.6, 0], 0.075, { c: [1, 0.98, 0.94, 0], rough: 0.4 }, 8); b.tube([0, 3.4, -0.16], [0, 3.4, 0.16], 1, { c: [1, 1, 1, 0], rough: 0.12 }, 26); for (let k = 0; k < 40; k++) { const u = k / 40, a = u * TAU * 2.4, q = 0.08 + u * 0.86; b.ball(cos(a) * q, 3.4 + sin(a) * q, -0.16, 0.085, { c: [1, 1, 1, 0].map((e, i) => (i === 3 ? 0 : [1, 0.22, 0.42][i])), rough: 0.12 }, 6); } }),
      cane: () => build((b) => { const pts = []; for (let i = 0; i < 12; i++) pts.push([0, -0.5 + i * 0.28, 0]); for (let i = 1; i < 11; i++) { const a = i / 10 * PI; pts.push([0.6 - cos(a) * 0.6, 2.58 + sin(a) * 0.6, 0]); } pts.push([1.2, 2.2, 0]); for (let i = 0; i < pts.length - 1; i++) b.tube(pts[i], pts[i + 1], 0.16, { c: i % 2 ? [1, 0.2, 0.28, 0] : [1, 0.98, 0.96, 0], rough: 0.15 }, 12); }),
      gum: () => clay((s) => { s.blob(0, 0, 0.35, 0, 0.62, 0.66, 0.62, { c: [1, 1, 1, 0], m: 0, rough: 0.35 }); }, 20),
      cake: () => clay((s) => { s.limb(0, [0, 0, 0], [0, 0.55, 0], 0.55, 0.72, { c: [0.45, 0.75, 1, 0], m: 0, k: 0.02 }); for (let i = 0; i < 3; i++) s.blob(0, 0, 0.95 + i * 0.32, 0, 0.8 - i * 0.22, 0.28, 0.8 - i * 0.22, { c: [1, 0.96, 0.98, 0], m: 0, rough: 0.3, k: 0.05 }); s.blob(0, 0, 1.95, 0, 0.2, 0.2, 0.2, { c: [0.95, 0.1, 0.2, 0], m: 0, rough: 0.08, k: 0.02 }); }, 36),
    },
    props: [{ k: 'lolly', n: 13, z: [3.4, 8.6], s: [0.7, 1.25], flat: 0.9, tints: [[1, 1, 1, 1], [0.6, 1, 1, 1], [1, 1, 0.55, 1], [0.85, 0.7, 1, 1]] }, { k: 'cane', n: 11, z: [2.8, 7], s: [0.7, 1.15], flat: 0.8 }, { k: 'gum', n: 26, z: [-4.3, 7], s: [0.4, 0.9], flat: 0.7, tints: [[1, 0.35, 0.45, 1], [0.4, 0.9, 0.5, 1], [1, 0.8, 0.25, 1], [0.5, 0.6, 1, 1], [0.9, 0.5, 1, 1]] }, { k: 'cake', n: 6, z: [3, 7], s: [0.8, 1.2], flat: 0.6 }],
    far(add, mesh, r) {
      add('sea', sea(this.water.c, 0.12)); const a = hills({ z: [28, 90], base: 13, amp: 9, f: 0.035, seed: 0.6, m: 0, c: [[1, 0.72, 0.86, 0], [0.96, 0.62, 0.8, 0]] }); add('h1', a.mesh); add('h2', hills({ z: [120, 240], base: 34, amp: 18, f: 0.022, seed: 3.2, m: 0, c: [[0.78, 0.7, 1, 0], [0.7, 0.62, 0.95, 0]] }).mesh);
      for (let i = 0; i < 46; i++) { const x = -110 + r() * 380, z = 36 + r() * 34, k = r() < 0.6 ? 'lolly:far' : 'cane:far'; add(k, null, M.make(x, a.top(x, z) - 0.3, z, r() - 0.5, 0, 0, 1.7 + r() * 2), r.pick([[1, 1, 1, 1], [0.6, 1, 1, 1], [1, 1, 0.55, 1]])); }
      const cone = clay((s) => { s.limb(0, [0, -10, 0], [0, 22, 0], 5, 15, { c: [0.88, 0.62, 0.32, 0], m: 6, k: 0.4 }); s.blob(0, 0, 32, 0, 18, 15, 18, { c: [1, 0.72, 0.84, 0], m: 0, rough: 0.35, k: 2 }); s.blob(0, 2, 48, 0, 14, 12, 14, { c: [0.98, 0.95, 0.85, 0], m: 0, rough: 0.35, k: 2 }); s.blob(0, 0, 61, 0, 5, 5, 5, { c: [0.95, 0.12, 0.2, 0], m: 0, rough: 0.08, k: 0.4 }); for (let i = 0; i < 12; i++) { const q = i / 12 * TAU; s.blob(0, cos(q) * 16, 21, sin(q) * 16, 4, 5, 4, { c: [1, 0.72, 0.84, 0], m: 0, k: 1.6 }); } }, 60);
      add('cone', cone, M.make(-30, 0, 190, 0, 0, 0, 1.2)); add('cone', null, M.make(196, -4, 170, 1, 0, -0.08, 1), [0.85, 1, 0.95, 1]); add('cone', null, M.make(96, 4, 300, 2, 0, 0.05, 1.7), [1, 0.9, 0.7, 1]);
    },
  };
  /* the old names, still used by the music tests */
  TD.THEMES = Object.fromEntries(Object.entries(P).map(([k, p]) => [k, { music: p.music }]));
})(globalThis.TD);
