/* Tank Dynamics — the tanks and everything they fire, as clay (WW.Sculpt) and hard parts (WW.Build).
 *
 * Every driver has a small skeleton, so faces can move: eyes that follow the shell, lids that blink, brows, a jaw, cheeks
 * that puff up, arms and a tail. In their own space they stand on y = 0 and look along +z; L is at +x.
 *   TD.Models.make('froggo.skin')  lists of numbers for gfx.mesh(). The slow ones are made by helpers (work.js).
 *   TD.Models.rig(id)              the joints            TD.Models.face(pose, state)   an expression
 * No page and no drawing here: the helpers load this file too.
 */
'use strict';
(function (TD) {
  const WW = globalThis.WW; if (!WW || !WW.Sculpt) return;
  const { V, M } = WW, { sin, cos, min, max, PI, abs, sqrt } = Math, TAU = PI * 2;
  const P0 = (c, o) => ({ c, m: 0, rough: 0.42, k: 0.14, ...o });
  const WHITE = [1, 1, 0.97, 0], BLACK = [0.07, 0.06, 0.07, 0], RED = [0.42, 0.06, 0.1, 0.02], TONGUE = [0.95, 0.42, 0.45, 0], BRASS = { c: [1, 0.78, 0.25, 0], rough: 0.25, metal: 0.7 }, STEEL = { c: [0.44, 0.47, 0.52, 0], rough: 0.25, metal: 0.85 }, DARK = { c: [0.03, 0.03, 0.035, 0], rough: 0.8 };

  /** Shiny round parts that move with a joint: eyes, pupils, lids. */
  class Bits {
    constructor(rig) { this.rig = rig; this.d = { pos: [], nor: [], col: [], mat: [], bone: [], wei: [], idx: [] }; }
    /** Part of a ball around p: everything less than cover (0 to PI) away from the direction axis. */
    dome(bone, p, r, axis, cover, c, o = {}) {
      const d = this.d, b = typeof bone === 'number' ? bone : this.rig.id[bone], z = V.norm(axis), x = V.norm(V.cross(abs(z[1]) > 0.95 ? [1, 0, 0] : [0, 1, 0], z)), y = V.cross(z, x), R = o.n || 9, S = R * 2, f = d.pos.length / 3, q = o.size || [1, 1, 1];
      for (let i = 0; i <= R; i++) { const a = cover * i / R; for (let j = 0; j <= S; j++) { const e = TAU * j / S, N = V.add(V.add(V.mul(x, sin(a) * cos(e)), V.mul(y, sin(a) * sin(e))), V.mul(z, cos(a))); d.pos.push(p[0] + N[0] * r * q[0], p[1] + N[1] * r * q[1], p[2] + N[2] * r * q[2]); const n = V.norm([N[0] / q[0], N[1] / q[1], N[2] / q[2]]); d.nor.push(...n); d.col.push(c[0], c[1], c[2], c[3] || 0); d.mat.push(o.m ?? 0, o.rough ?? 0.1, o.metal || 0, 1); d.bone.push(b, 0, 0, 0); d.wei.push(255, 0, 0, 0); } }
      for (let i = 0; i < R; i++) for (let j = 0; j < S; j++) { const a = f + i * (S + 1) + j, e = a + S + 1; d.idx.push(a, e, a + 1, a + 1, e, e + 1); } return this;
    }
    /** A soft bar along points, thin at the ends. */
    bar(bone, P, r, c) { const d = this.d, b = this.rig.id[bone], K = 8, f = d.pos.length / 3, n = P.length; for (let i = 0; i < n; i++) { const z = V.norm(V.sub(P[min(n - 1, i + 1)], P[max(0, i - 1)])), x = V.norm(V.cross([0, 1, 0.1], z)), y = V.cross(z, x), q = r * Math.sqrt(max(0.002, sin(PI * (i + 0.12) / (n - 0.76)))); for (let j = 0; j <= K; j++) { const a = TAU * j / K, N = V.add(V.mul(x, cos(a)), V.mul(y, sin(a))); d.pos.push(...V.mad(P[i], N, q)); d.nor.push(...N); d.col.push(c[0], c[1], c[2], 0); d.mat.push(0, 0.5, 0, 1); d.bone.push(b, 0, 0, 0); d.wei.push(255, 0, 0, 0); } } for (let i = 0; i < n - 1; i++) for (let j = 0; j < K; j++) { const a = f + i * (K + 1) + j, e = a + K + 1; d.idx.push(a, a + 1, e, a + 1, e + 1, e); } return this; }
    ball(bone, p, r, c, o) { return this.dome(bone, p, r, [0, 0, 1], PI, c, o); }
  }

  /* ---------------- skeletons ---------------- */
  const both = (n, up, p) => [[n + 'L', up, p], [n + 'R', up, [-p[0], p[1], p[2]]]];
  const bones = (o) => [['root', null, [0, 0, 0]], ['body', 'root', [0, 1.3, 0]], ['head', 'body', o.neck], ['jaw', 'head', o.jaw], ...['mline', 'msmall', 'mbig'].map((n) => [n, 'head', [0, o.neck[1] + 0.2, 0]]), ['puff', 'body', o.puff || [0, 1.9, 0.5]], ['tail', 'body', o.tail || [0, 1.3, -0.9]], ['tip', 'tail', o.tip || [0, 1.9, -1.8]], ...both('eye', 'head', o.eye), ...both('lid', 'head', o.eye), ...both('brow', 'head', o.brow || V.add(o.eye, [0, o.r * 1.1, 0])), ...both('arm', 'body', o.arm || [0.55, 1.95, 0.1])];

  /** Two eyes with moving pupils, lids and brows. */
  function eyes(rig, o, b = new Bits(rig)) {
    const r = o.r;
    for (const [S, s] of [['L', 1], ['R', -1]]) {
      const p = [o.eye[0] * s, o.eye[1], o.eye[2]], out = V.norm([s * (o.out ?? 0.3), o.lift ?? 0.02, 1]); b.ball('head', p, r, o.white || WHITE, { n: 13, rough: 0.12, size: o.size });
      b.dome('eye' + S, p, r * 1.03, out, 0.72, o.iris || [0.1, 0.07, 0.05, 0], { n: 14, rough: 0.05, size: o.size }); if (o.ring) b.dome('eye' + S, p, r * 1.015, out, 0.9, o.ring, { n: 14, rough: 0.08, size: o.size });
      b.dome('eye' + S, V.add(p, [-0.1 * r, 0.16 * r, 0.06 * r]), r * 1.0, V.norm([out[0] - 0.2, out[1] + 0.42, 1]), 0.24, [1, 1, 1, 0.4], { n: 8, size: o.size });
      b.dome('lid' + S, p, r * 1.1, [0, 0.82, -0.57], 1.5, o.lid, { n: 12, rough: 0.36, size: o.size });
      if (o.browC) b.bar('brow' + S, Array.from({ length: 9 }, (_, i) => { const u = i / 8 - 0.5; return [p[0] + u * r * 1.75, p[1] + r * (1.14 + 0.2 * (1 - 4 * u * u)), p[2] + r * (0.72 - 0.5 * u * u)]; }), r * 0.17, o.browC);
    }
    return b.d;
  }

  const join = (...L) => { const o = { pos: [], nor: [], col: [], mat: [], idx: [] }; for (const d of L) { const n = o.pos.length / 3; for (const k of ['pos', 'nor', 'col', 'mat']) for (const v of d[k]) o[k].push(v); for (const i of d.idx) o.idx.push(i + n); } return o; };
  const build = (fn) => { const b = new WW.Build(); fn(b); return b.done(); };
  const stiff = (fn, size) => { const s = new WW.Sculpt(['root']); s.bone = () => 0; s.side = () => 0; fn(s); const d = s.mesh(max(14, Math.round(size * TD.Models.fine))); delete d.bone; delete d.wei; return d; };

  /** The usual way to draw a body over two tracks. c: main, d: dark, a: accent. */
  const fender = (b, c, d) => { for (const x of [-1, 1]) { b.box(x * 0.92, 1.0, 0, 0.62, 0.09, 2.75, { c, rough: 0.34, under: true }); b.box(x * 0.92, 0.86, 1.36, 0.62, 0.2, 0.09, { c: d, rough: 0.4, under: true }); b.box(x * 0.92, 0.86, -1.36, 0.62, 0.2, 0.09, { c: d, rough: 0.4, under: true }); } };
  const lamp = (b, x, y, z, c = [1, 0.95, 0.7, 0.3]) => { b.tube([x, y, z - 0.12], [x, y, z + 0.06], 0.17, STEEL, 12); b.ball(x, y, z + 0.05, 0.13, { c }, 10); };
  /** A cannon from the hinge at 0 along +z. parts: [from, to, thickness, look] */
  const cannon = (b, parts, bore = 0.13) => { for (const [a, e, r, o] of parts) b.tube([0, 0, a], [0, 0, e], r, o, 24); const end = parts[parts.length - 1][1]; b.tube([0, 0, end - 0.02], [0, 0, end + 0.012], bore, DARK, 20); };

  /** The mouth lies on the clay like a sticker: a smiling line, a small open mouth and a big laughing one, each on its own joint.
   *  o: y height, w half the width, h how far it opens, up how much it smiles, teeth. skin: the clay it lies on. */
  function mouth(b, skin, o) {
    const surf = (x, y) => { let z = 2.4; for (let i = 0; i < 60 && z > 0; i++) { const d = skin.dist(x, y, z); if (d < 0.002) break; z -= max(d * 0.6, 0.003); } return z; }, top = (u, k) => o.y + o.up * u * u * k, low = (u, k) => top(u, k) - o.h * k * (1 - abs(u) ** 2.6) ** 0.6, d = b.d;
    /** A patch between two curves; f(u) gives [y1, y2] and lift is how far it stands off. */
    const patch = (bone, w, nu, nv, f, lift, col, rough, puff = 0) => { const q = b.rig.id[bone], first = d.pos.length / 3; for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) { const u = (i / nu * 2 - 1) * 0.999, [y1, y2] = f(u), v = j / nv, x = u * w, y = y1 + (y2 - y1) * v, z = surf(x, y), e = 0.03, N = V.norm([surf(x - e, y) - surf(x + e, y), surf(x, y - e) - surf(x, y + e), 2 * e]), c = col(u, v), g = lift + puff * sin(v * PI) * (1 - u * u); d.pos.push(x + N[0] * g, y + N[1] * g, z + N[2] * g); d.nor.push(...N); d.col.push(c[0], c[1], c[2], c[3] || 0); d.mat.push(0, rough, 0, 1); d.bone.push(q, 0, 0, 0); d.wei.push(255, 0, 0, 0); }
      for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const a = first + i * (nv + 1) + j, e = a + nv + 1; d.idx.push(a, e, a + 1, a + 1, e, e + 1); d.idx.push(a, a + 1, e, a + 1, e + 1, e); } };
    const line = (bone, w, f, r, n = 18) => b.bar(bone, Array.from({ length: n + 1 }, (_, i) => { const u = i / n * 2 - 1, y = f(u); return [u * w, y, surf(u * w, y) + r * 0.2]; }), r, o.line, 0.5), dark = o.dark || [0.3, 0.03, 0.06, 0];
    line('mline', o.w, (u) => top(u, 1), 0.026);
    for (const [bone, k, wk] of [['mbig', 1, 1], ['msmall', 0.5, 0.52]]) {
      const w = o.w * wk, t = 0.66; patch(bone, w, 26, 7, (u) => [top(u, k), low(u, k)], 0.008, (u, v) => V.mul(dark, 0.55 + 0.7 * v), 0.6);
      patch(bone, w * t, 14, 5, (u) => { const y = low(u * t, k) + 0.012; return [min(top(u * t, k) - 0.02, y + o.h * k * 0.52 * sqrt(max(0, 1 - u * u))), y]; }, 0.014, () => TONGUE, 0.25, 0.03 * k);
      if (o.teeth) patch(bone, w * 0.7, 12, 2, (u) => { const y = top(u * 0.7, k); return [y, y - o.h * k * 0.2 * sqrt(max(0, 1 - u ** 4))]; }, 0.018, () => WHITE, 0.15);
      line(bone, w, (u) => top(u, k), 0.028); line(bone, w, (u) => low(u, k), 0.024, 26);
    }
  }

  const T = {}; // the tanks

  /* ================= Froggo ================= */
  T.froggo = {
    at: { neck: [0, 1.95, -0.05], jaw: [0, 2.08, 0.1], puff: [0, 1.86, 0.55], eye: [0.47, 2.88, 0.3], r: 0.33, arm: [0.55, 1.95, 0.05] },
    face: { out: 0.2, lid: [0.3, 0.64, 0.2, 0], browC: [0.14, 0.38, 0.14, 0] }, mouth: { y: 2.1, w: 0.52, h: 0.31, up: 0.13, line: [0.1, 0.26, 0.1, 0] }, wheel: [0.42, 0.72, 0.3], spark: [0.6, 1, 0.4],
    skin(s) {
      const G = P0([0.35, 0.71, 0.23, 0]), dk = [0.15, 0.41, 0.15, 0], belly = P0([0.88, 0.94, 0.6, 0], { k: 0.08, rough: 0.4 }), h = 2.36;
      s.blob('body', 0, 1.72, -0.05, 0.58, 0.5, 0.52, G); s.blob('body', 0, 1.7, 0.28, 0.42, 0.42, 0.3, belly); s.blob('puff', 0, 1.88, 0.42, 0.42, 0.24, 0.34, belly);
      s.blob('head', 0, h, 0.05, 0.86, 0.54, 0.8, G); s.blob('head', 0, h - 0.06, 0.46, 0.74, 0.36, 0.6, G); s.blob('jaw', 0, h - 0.4, 0.4, 0.68, 0.2, 0.62, belly);
     
      s.both(function () { s.blob('head', 0.46, h + 0.46, 0.16, 0.35, 0.36, 0.34, G); s.blob('head', 0.16, h + 0.12, 1.0, 0.035, 0.028, 0.04, { c: dk, k: 0.03, m: 0 }); s.blob('head', 0.66, h - 0.16, 0.6, 0.13, 0.09, 0.08, P0([0.95, 0.55, 0.42, 0], { k: 0.12 })); s.limb('armL', [0.52, 1.95, 0.05], [0.72, 1.66, 0.66], 0.16, 0.12, G); for (const q of [-0.13, 0, 0.13]) s.limb('armL', [0.72, 1.66, 0.66], [0.72 + q, 1.62, 0.93], 0.075, 0.08, { ...G, k: 0.05 }); });
      const O = P0([0.32, 0.37, 0.2, 0], { k: 0.04, rough: 0.45 }); s.blob('head', 0, h + 0.4, -0.16, 0.62, 0.42, 0.7, O); s.blob('head', 0, h + 0.26, -0.18, 0.7, 0.1, 0.8, { ...O, c: [0.24, 0.29, 0.15, 0], k: 0.03 }); s.blob('head', 0, h + 0.62, 0.42, 0.13, 0.13, 0.08, { c: BRASS.c, m: 0, k: 0.02, metal: 0.6 }); s.limb('head', [0.66, h + 0.2, -0.2], [0.5, h - 0.34, 0.1], 0.04, 0.04, { c: [0.3, 0.2, 0.1, 0], m: 0, k: 0.02 }); s.limb('head', [-0.66, h + 0.2, -0.2], [-0.5, h - 0.34, 0.1], 0.04, 0.04, { c: [0.3, 0.2, 0.1, 0], m: 0, k: 0.02 });
      s.warts('head', 0, h, -0.1, 0.9, 7, 0.04, 0.08, { c: dk, m: 0 }, [0, -0.1, -0.9]);
    },
    hull: () => join(stiff((s) => { const G = P0([0.3, 0.6, 0.24, 0], { rough: 0.32 }), dk = [0.15, 0.4, 0.15, 0]; s.blob(0, 0, 1.1, 0, 0.74, 0.5, 1.48, G); s.blob(0, 0, 1.06, 0.8, 0.7, 0.42, 0.8, G); s.blob(0, 0, 0.94, 1.4, 0.66, 0.28, 0.4, { ...G, c: [0.88, 0.94, 0.6, 0] }); s.blob(0, 0, 1.34, -1.12, 0.6, 0.36, 0.42, { ...G, c: dk }); s.blob(0, 0, 1.5, 0, 0.76, 0.15, 0.9, { ...G, c: dk, k: 0.05 }); }, 50), build((b) => { fender(b, [0.36, 0.68, 0.27, 0], [0.16, 0.42, 0.16, 0]); lamp(b, 0.42, 1.24, 1.42); lamp(b, -0.42, 1.24, 1.42); for (const x of [-0.24, 0.24]) b.tube([x, 1.5, -1.3], [x * 1.2, 2.0, -1.62], 0.1, STEEL, 10); for (const x of [-1, 1]) { b.ball(x * 1.26, 1.2, -0.55, 0.12, BRASS, 8); b.tube([x * 1.24, 1.06, 0.4], [x * 1.27, 1.06, 0.4], 0.24, { c: [0.95, 0.95, 0.85, 0] }, 14); b.tube([x * 1.26, 1.06, 0.4], [x * 1.285, 1.06, 0.4], 0.16, { c: [0.3, 0.6, 0.24, 0] }, 14); } })),
    gun: () => build((b) => { b.ball(0, 0, 0, 0.36, { c: [0.16, 0.4, 0.15, 0], rough: 0.3 }, 16); cannon(b, [[0.1, 1.05, 0.21, { c: [0.36, 0.67, 0.26, 0], rough: 0.3 }], [0.95, 1.8, 0.155, STEEL], [1.06, 1.2, 0.22, BRASS], [1.7, 2.05, 0.225, { c: [0.16, 0.4, 0.15, 0], rough: 0.3 }]], 0.15); }),
  };

  /* ================= Blaze ================= */
  T.blaze = {
    at: { neck: [0, 2.0, -0.05], jaw: [0, 2.12, 0.15], eye: [0.42, 2.72, 0.5], r: 0.29, tail: [0, 1.4, -1.1], tip: [0, 2.1, -2.0], arm: [0.55, 1.95, 0.1] },
    face: { out: 0.34, lid: [0.86, 0.28, 0.1, 0], iris: [0.3, 0.04, 0.02, 0], ring: [1, 0.72, 0.1, 0.1], browC: [0.5, 0.08, 0.06, 0] }, mouth: { y: 2.12, w: 0.38, h: 0.24, up: 0.08, line: [0.45, 0.07, 0.05, 0], teeth: true }, wheel: [0.85, 0.3, 0.12], spark: [1, 0.6, 0.2],
    skin(s) {
      const R = P0([0.93, 0.35, 0.12, 0]), dk = [0.55, 0.09, 0.08, 0], B = P0([1, 0.82, 0.42, 0], { k: 0.07, rough: 0.4 }), h = 2.42, H = { c: [0.97, 0.86, 0.6, 0], tip: [0.62, 0.3, 0.1, 0], n: 9 };
      s.blob('body', 0, 1.8, -0.05, 0.56, 0.52, 0.52, R); s.blob('body', 0, 1.74, 0.26, 0.4, 0.42, 0.32, B); s.blob('puff', 0, 1.95, 0.36, 0.34, 0.2, 0.26, B);
      s.blob('head', 0, h, 0.0, 0.72, 0.6, 0.7, R); s.blob('head', 0, h - 0.12, 0.62, 0.5, 0.33, 0.52, R); s.blob('jaw', 0, h - 0.44, 0.52, 0.46, 0.16, 0.54, B);
      s.both(function () { s.horn('head', [[0.4, h + 0.42, -0.14], [0.6, h + 0.86, -0.5], [0.62, h + 1.34, -0.52]], 0.16, H); s.blob('head', 0.19, h + 0.06, 1.08, 0.08, 0.07, 0.09, { c: dk, m: 0, k: 0.04 }); s.blob('head', 0.56, h - 0.12, 0.42, 0.12, 0.09, 0.08, P0([1, 0.62, 0.25, 0], { k: 0.12 })); s.horn('head', [[0.36, h - 0.26, 0.98], [0.36, h - 0.44, 1.0]], 0.06, { c: WHITE, n: 7 }); s.horn('head', [[0.6, h + 0.12, -0.2], [0.98, h + 0.2, -0.5], [1.1, h + 0.42, -0.62]], 0.14, { c: [0.93, 0.35, 0.12, 0], tip: [1, 0.72, 0.2, 0.1], n: 8 }); s.limb('armL', [0.5, 1.95, 0.1], [0.7, 1.68, 0.62], 0.15, 0.12, R); for (const q of [-0.12, 0, 0.12]) s.horn('armL', [[0.7 + q * 0.7, 1.68, 0.66], [0.7 + q, 1.6, 0.94]], 0.06, { c: [0.97, 0.88, 0.66, 0], n: 7 });
        s.sheet([{ bone: 'armL', pts: [[0.4, 2.1, -0.3], [0.42, 1.95, -0.32], [0.44, 1.75, -0.34]] }, { bone: 'armL', pts: [[0.95, 2.95, -0.85], [0.95, 2.35, -0.82], [0.9, 1.85, -0.8]] }, { bone: 'armL', pts: [[1.25, 3.05, -1.45], [1.3, 2.5, -1.4], [1.2, 1.95, -1.3]] }, { bone: 'armL', pts: [[1.2, 2.75, -1.95], [1.25, 2.4, -1.85], [1.1, 2.1, -1.7]] }], { c: [0.9, 0.24, 0.1, 0.04], edge: [1, 0.72, 0.2, 0.18], m: 0 }); });
      for (let i = 0; i < 5; i++) s.horn(i < 3 ? 'head' : 'body', [[0, h + 0.56 - i * 0.24, -0.1 - i * 0.16], [0, h + 0.86 - i * 0.28, -0.42 - i * 0.16]], 0.13, { c: dk, tip: [1, 0.7, 0.2, 0.1], n: 7 });
      s.limb('tail', [0, 1.5, -0.8], [0, 1.6, -1.6], 0.3, 0.2, R); s.limb('tip', [0, 1.6, -1.6], [0, 2.3, -2.1], 0.2, 0.09, R); s.horn('tip', [[0, 2.25, -2.08], [0, 2.7, -2.3], [0, 3.15, -2.1]], 0.24, { c: [1, 0.6, 0.1, 0.5], tip: [1, 0.25, 0.05, 1], n: 9 });
    },
    hull: () => join(stiff((s) => { const R = P0([0.82, 0.22, 0.1, 0], { rough: 0.3 }), dk = [0.45, 0.08, 0.07, 0]; s.blob(0, 0, 1.1, 0, 0.74, 0.52, 1.46, R); s.blob(0, 0, 1.0, 1.12, 0.66, 0.38, 0.62, { ...R, c: [1, 0.8, 0.4, 0] }); s.blob(0, 0, 1.5, 0, 0.76, 0.15, 0.9, { ...R, c: dk, k: 0.05 }); }, 46), build((b) => { fender(b, [0.86, 0.28, 0.12, 0], [0.45, 0.08, 0.07, 0]); lamp(b, 0.42, 1.24, 1.44, [1, 0.6, 0.2, 0.4]); lamp(b, -0.42, 1.24, 1.44, [1, 0.6, 0.2, 0.4]); for (const x of [-1, 1]) { for (let i = 0; i < 3; i++) { b.tube([x * 0.62, 1.3, -0.9 - i * 0.24], [x * 1.05, 1.62, -1.1 - i * 0.24], 0.09, BRASS, 10); b.ball(x * 1.05, 1.62, -1.1 - i * 0.24, 0.07, { c: [1, 0.4, 0.1, 0.7] }, 6); } for (let i = 0; i < 4; i++) { const z = 0.95 - i * 0.36, h = 0.2 + 0.14 * (i % 2); b.quad([x * 1.245, 1.0, z + 0.16], [x * 1.245, 1.0 + h + 0.1, z - 0.1], [x * 1.245, 1.0, z - 0.2], [x * 1.245, 0.96, z], { c: [1, 0.72, 0.2, 0.05] }, [1, 1, 1, 1], [x, 0, 0]); b.quad([x * 1.245, 0.96, z], [x * 1.245, 1.0, z - 0.2], [x * 1.245, 1.0 + h + 0.1, z - 0.1], [x * 1.245, 1.0, z + 0.16], { c: [1, 0.72, 0.2, 0.05] }, [1, 1, 1, 1], [x, 0, 0]); } } })),
    gun: () => build((b) => { b.ball(0, 0, 0, 0.36, { c: [0.45, 0.08, 0.07, 0], rough: 0.3 }, 16); cannon(b, [[0.1, 1.5, 0.22, { c: [0.5, 0.1, 0.08, 0], rough: 0.3, metal: 0.2 }], [0.5, 0.62, 0.27, BRASS], [0.9, 1.02, 0.27, BRASS], [1.4, 1.75, 0.27, BRASS], [1.7, 2.05, 0.31, { ...BRASS, end: 1.12 }]], 0.2); }),
  };

  /* ================= Frostbite ================= */
  T.frostbite = {
    at: { neck: [0, 2.2, 0], jaw: [0, 2.42, 0.45], eye: [0.3, 2.78, 0.5], r: 0.25, arm: [0.66, 2.2, 0], tail: [0.35, 2.05, 0.5], tip: [0.45, 1.7, 0.75] },
    face: { out: 0.16, lid: [0.13, 0.33, 0.6, 0], browC: [0.05, 0.14, 0.32, 0] }, wheel: [0.28, 0.62, 0.95], spark: [0.6, 0.9, 1],
    skin(s) {
      const B = P0([0.14, 0.36, 0.64, 0]), W = P0([0.95, 0.97, 1, 0], { k: 0.05 }), O = { c: [1, 0.62, 0.1, 0], m: 0, rough: 0.25, k: 0.03 }, S = P0([0.98, 0.22, 0.38, 0], { k: 0.06, rough: 0.75 }), h = 2.7;
      s.blob('body', 0, 1.75, 0, 0.72, 0.72, 0.62, B); s.blob('body', 0, 1.68, 0.24, 0.55, 0.62, 0.46, W); s.blob('head', 0, h, 0, 0.64, 0.6, 0.6, B); s.both(function () { s.blob('head', 0.24, h + 0.0, 0.26, 0.33, 0.4, 0.38, W); }); s.blob('head', 0, h - 0.18, 0.32, 0.42, 0.26, 0.34, W);
      s.blob('head', 0, h - 0.1, 0.66, 0.25, 0.1, 0.32, O); s.blob('jaw', 0, h - 0.23, 0.6, 0.2, 0.07, 0.24, { ...O, c: [0.9, 0.45, 0.05, 0] }); s.cut('jaw', 0, h - 0.17, 0.74, 0.19, 0.035, 0.24, { c: RED, k: 0.02 });
      s.both(function () { s.blob('head', 0.46, h - 0.16, 0.42, 0.1, 0.07, 0.06, P0([1, 0.6, 0.6, 0], { k: 0.08 })); s.limb('armL', [0.64, 2.2, 0], [1.02, 1.62, 0.16], 0.18, 0.1, B); s.blob('armL', 1.02, 1.58, 0.18, 0.1, 0.22, 0.18, B); });
      for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; s.limb('body', [cos(a) * 0.56, 2.22 + 0.03 * sin(a * 3), sin(a) * 0.52], [cos(a + 0.53) * 0.56, 2.22 + 0.03 * sin(a * 3 + 1.6), sin(a + 0.53) * 0.52], 0.15, 0.15, S); } s.limb('tail', [0.3, 2.15, 0.52], [0.4, 1.75, 0.72], 0.15, 0.15, S); s.limb('tip', [0.4, 1.75, 0.72], [0.5, 1.32, 0.74], 0.15, 0.19, S); s.blob('tip', 0.45, 1.5, 0.75, 0.2, 0.06, 0.12, { ...S, c: WHITE, k: 0.02 });
      const Y = P0([0.85, 0.2, 0.3, 0], { k: 0.04, rough: 0.8 }); s.blob('head', 0, h + 0.4, -0.06, 0.58, 0.4, 0.56, Y); s.blob('head', 0, h + 0.32, -0.04, 0.63, 0.12, 0.62, { ...Y, c: WHITE }); s.blob('head', 0, h + 0.86, -0.1, 0.19, 0.19, 0.19, { ...Y, c: WHITE });
    },
    hull: () => join(stiff((s) => { const B = P0([0.24, 0.58, 0.92, 0], { rough: 0.25 }), W = P0([0.94, 0.97, 1, 0], { k: 0.06, rough: 0.6 }); s.blob(0, 0, 1.08, 0, 0.74, 0.5, 1.46, B); s.blob(0, 0, 1.42, -0.1, 0.78, 0.2, 1.1, W); s.blob(0, 0, 1.24, -1.2, 0.6, 0.34, 0.4, { ...B, c: [0.12, 0.35, 0.62, 0] }); for (const [x, z] of [[0.6, 0.7], [-0.6, 0.5], [0.5, -0.6], [-0.5, -0.8]]) s.blob(0, x, 1.36, z, 0.24, 0.13, 0.26, W); }, 46), build((b) => { fender(b, [0.3, 0.64, 0.95, 0], [0.12, 0.35, 0.62, 0]); lamp(b, 0.42, 1.2, 1.4); lamp(b, -0.42, 1.2, 1.4); b.sheet(10, 6, (u, v) => [(u - 0.5) * 2.7, 0.18 + v * 0.95, 1.72 - 0.34 * sin(v * 2.4) + 0.3 * abs(u - 0.5) * -1.2], { c: [0.96, 0.75, 0.2, 0], rough: 0.3, metal: 0.4 }); b.sheet(10, 6, (u, v) => [(u - 0.5) * 2.7, 0.18 + v * 0.95, 1.67 - 0.34 * sin(v * 2.4) + 0.3 * abs(u - 0.5) * -1.2], { c: [0.7, 0.5, 0.12, 0], rough: 0.4, metal: 0.4 }, true); for (const x of [-0.5, 0.5]) b.tube([x, 0.75, 0.9], [x, 0.6, 1.5], 0.08, STEEL, 8); })),
    gun: () => build((b) => { b.ball(0, 0, 0, 0.36, { c: [0.12, 0.35, 0.62, 0], rough: 0.3 }, 16); cannon(b, [[0.1, 1.9, 0.2, { c: [0.93, 0.97, 1, 0], rough: 0.3 }], [0.5, 0.75, 0.215, { c: [0.98, 0.22, 0.38, 0], rough: 0.3 }], [1.0, 1.25, 0.215, { c: [0.98, 0.22, 0.38, 0], rough: 0.3 }], [1.6, 2.05, 0.28, { c: [0.24, 0.58, 0.92, 0], rough: 0.25 }]], 0.19); }),
  };

  /* ================= Robo Rex ================= */
  T.roborex = {
    at: { neck: [0, 2.0, -0.1], jaw: [0, 2.2, 0.1], eye: [0.36, 2.74, 0.42], r: 0.24, arm: [0.5, 1.95, 0.4], tail: [0, 1.4, -1.0], tip: [0, 1.7, -1.9] },
    face: { out: 0.4, white: [0.05, 0.08, 0.1, 0], iris: [0.2, 1, 0.92, 0.75], lid: [0.5, 0.54, 0.66, 0], browC: [0.42, 0.24, 0.85, 0] }, wheel: [0.45, 0.3, 0.9], spark: [0.4, 1, 0.95],
    skin(s) {
      const G = P0([0.62, 0.66, 0.77, 0], { rough: 0.28, metal: 0.55, k: 0.05 }), dk = { ...G, c: [0.27, 0.3, 0.4, 0] }, U = { ...G, c: [0.46, 0.27, 0.92, 0], metal: 0.3 }, h = 2.42;
      s.limb('body', [0, 1.5, -0.15], [0, 2.05, -0.1], 0.46, 0.36, dk); s.blob('body', 0, 1.72, 0.06, 0.55, 0.42, 0.46, G); s.blob('body', 0, 1.76, 0.44, 0.22, 0.22, 0.1, { c: [0.2, 1, 0.9, 0.45], m: 0, k: 0.02 });
      s.blob('head', 0, h + 0.08, -0.06, 0.6, 0.5, 0.6, G); s.blob('head', 0, h + 0.02, 0.6, 0.48, 0.3, 0.68, G); s.blob('jaw', 0, h - 0.36, 0.5, 0.42, 0.14, 0.66, dk); s.cut('jaw', 0, h - 0.24, 0.8, 0.42, 0.09, 0.62, { c: [0.08, 0.08, 0.1, 0], m: 0, k: 0.02 }); s.blob('head', 0, h + 0.36, -0.1, 0.3, 0.3, 0.62, { ...U, k: 0.03 });
      s.both(function () { for (let i = 0; i < 5; i++) { s.horn('head', [[0.38 - i * 0.02, h - 0.14, 0.5 + i * 0.16], [0.38 - i * 0.02, h - 0.3, 0.51 + i * 0.16]], 0.065, { c: [0.95, 0.96, 1, 0], metal: 0.6, n: 6 }); s.horn('jaw', [[0.34 - i * 0.02, h - 0.28, 0.44 + i * 0.16], [0.34 - i * 0.02, h - 0.15, 0.45 + i * 0.16]], 0.055, { c: [0.95, 0.96, 1, 0], metal: 0.6, n: 6 }); } s.blob('head', 0.56, h + 0.12, -0.02, 0.1, 0.22, 0.22, dk); s.blob('head', 0.63, h + 0.12, -0.02, 0.07, 0.1, 0.1, { c: BRASS.c, m: 0, k: 0.02, metal: 0.7 }); s.limb('armL', [0.46, 1.95, 0.36], [0.56, 1.72, 0.66], 0.11, 0.09, dk); s.blob('armL', 0.57, 1.7, 0.7, 0.12, 0.12, 0.12, G); for (const q of [-0.07, 0.07]) s.horn('armL', [[0.57 + q, 1.7, 0.76], [0.57 + q * 1.6, 1.62, 0.98]], 0.05, { c: [0.95, 0.96, 1, 0], metal: 0.6, n: 6 }); });
      s.limb('tail', [0, 1.55, -0.7], [0, 1.45, -1.35], 0.32, 0.24, G); s.limb('tip', [0, 1.45, -1.35], [0, 1.62, -1.85], 0.23, 0.16, dk); s.limb('tip', [0, 1.62, -1.85], [0, 1.95, -2.2], 0.15, 0.08, G); for (let i = 0; i < 4; i++) s.horn(i > 1 ? 'tip' : 'tail', [[0, 1.76 - (i < 2 ? i * 0.1 : 0.12 - i * 0.05), -0.75 - i * 0.36], [0, 2.1 - i * 0.04, -0.95 - i * 0.36]], 0.12, { c: [0.46, 0.27, 0.92, 0], tip: [0.8, 0.6, 1, 0.2], n: 6 });
      s.limb('head', [0.2, h + 0.5, -0.3], [0.28, h + 1.0, -0.45], 0.025, 0.02, dk); s.blob('head', 0.28, h + 1.04, -0.46, 0.08, 0.08, 0.08, { c: [1, 0.25, 0.3, 0.7], m: 0, k: 0.01 });
    },
    hull: () => build((b) => { const G = { c: [0.58, 0.62, 0.74, 0], rough: 0.3, metal: 0.5 }, D = { c: [0.25, 0.27, 0.37, 0], rough: 0.35, metal: 0.5 }, U = { c: [0.46, 0.27, 0.92, 0], rough: 0.25 }; b.slab(0, 1.26, [[-1.5, 0.8], [-1.35, 1.42], [-0.4, 1.56], [0.7, 1.5], [1.62, 1.02], [1.5, 0.62], [-1.2, 0.56]], G); b.box(0, 1.5, -0.15, 1.1, 0.16, 1.1, { ...D, under: true }); b.box(0, 1.2, 1.26, 0.7, 0.16, 0.5, U); for (const x of [-1, 1]) { b.box(x * 0.92, 0.98, 0, 0.64, 0.14, 2.8, { ...G, under: true }); b.box(x * 0.92, 1.12, 0.9, 0.5, 0.05, 0.7, U); b.box(x * 0.92, 1.12, -0.8, 0.5, 0.05, 0.9, U); for (const z of [-1.2, -0.3, 0.35, 1.25]) b.ball(x * 1.25, 1.05, z, 0.055, BRASS, 6); b.box(x * 1.24, 0.7, 0, 0.05, 0.3, 1.9, { ...D, under: true }); b.box(x * 1.27, 0.8, 0, 0.03, 0.06, 1.7, { c: [0.2, 1, 0.92, 0.6], under: true }); b.tube([x * 0.35, 1.4, -1.35], [x * 0.42, 1.95, -1.6], 0.11, D, 10); lamp(b, x * 0.42, 1.0, 1.62, [0.4, 1, 0.95, 0.4]); } }),
    gun: () => build((b) => { const G = { c: [0.6, 0.64, 0.76, 0], rough: 0.28, metal: 0.6 }, U = { c: [0.46, 0.27, 0.92, 0], rough: 0.25 }; b.ball(0, 0, 0, 0.36, { c: [0.25, 0.27, 0.37, 0], rough: 0.3, metal: 0.5 }, 16); b.box(0, -0.2, 0.75, 0.42, 0.4, 1.2, { ...G, under: true }); b.box(0, 0.12, 1.4, 0.34, 0.12, 1.3, { ...G, under: true }); b.box(0, -0.24, 1.4, 0.34, 0.12, 1.3, { ...G, under: true }); b.box(0, -0.08, 1.4, 0.1, 0.16, 1.2, { c: [0.2, 1, 0.92, 0.7], under: true }); for (const z of [0.5, 0.8, 1.1]) b.box(0, -0.23, z, 0.47, 0.46, 0.1, { ...U, under: true }); }),
  };

  /* ================= Nova ================= */
  T.nova = {
    at: { neck: [0, 2.0, -0.1], jaw: [0, 2.16, 0.32], eye: [0.38, 2.66, 0.42], r: 0.27, arm: [0.48, 1.9, 0.25], tail: [0, 1.5, -0.95], tip: [0, 1.7, -1.7] },
    face: { out: 0.45, iris: [0.22, 0.05, 0.35, 0], ring: [0.8, 0.35, 1, 0.12], lid: [0.72, 0.5, 0.98, 0], browC: [0.42, 0.2, 0.7, 0] }, mouth: { y: 2.12, w: 0.25, h: 0.19, up: 0.07, line: [0.42, 0.2, 0.55, 0], teeth: true }, wheel: [0.95, 0.45, 0.8], spark: [1, 0.8, 1],
    skin(s) {
      const U = P0([0.76, 0.56, 1, 0]), W = P0([0.98, 0.9, 1, 0], { k: 0.1 }), h = 2.42, C = [[1, 0.42, 0.82, 0.03], [1, 0.8, 0.25, 0.03], [0.35, 0.9, 1, 0.03], [0.55, 1, 0.6, 0.03]];
      s.blob('body', 0, 1.75, -0.08, 0.5, 0.5, 0.5, U); s.limb('body', [0, 1.8, 0], [0, 2.3, 0], 0.38, 0.36, U); s.blob('head', 0, h, 0.02, 0.6, 0.56, 0.58, U); s.blob('head', 0, h - 0.18, 0.52, 0.42, 0.32, 0.42, W); s.blob('jaw', 0, h - 0.4, 0.46, 0.34, 0.12, 0.34, W);
      s.both(function () { s.blob('head', 0.13, h - 0.06, 0.92, 0.045, 0.035, 0.04, { c: [0.55, 0.3, 0.7, 0], m: 0, k: 0.03 }); s.blob('head', 0.42, h - 0.16, 0.52, 0.12, 0.08, 0.08, P0([1, 0.55, 0.75, 0], { k: 0.1 })); s.horn('head', [[0.32, h + 0.42, -0.1], [0.46, h + 0.72, -0.12], [0.5, h + 0.92, -0.08]], 0.15, { c: [0.76, 0.56, 1, 0], tip: [1, 0.7, 0.9, 0], n: 8 }); s.limb('armL', [0.42, 1.85, 0.2], [0.55, 1.62, 0.66], 0.15, 0.12, U); s.blob('armL', 0.56, 1.6, 0.74, 0.15, 0.12, 0.14, { c: [0.45, 0.2, 0.75, 0], m: 0, k: 0.03, rough: 0.2 }); });
      s.horn('head', [[0, h + 0.44, 0.24], [0, h + 0.95, 0.44], [0, h + 1.45, 0.62]], 0.14, { c: [1, 0.85, 0.4, 0.1], tip: [1, 1, 0.9, 0.7], rough: 0.12, n: 12 });
      for (let i = 0; i < 9; i++) { const a = -0.5 + i * 0.32, y = h + 0.56 - Math.max(0, i - 2) * 0.17, z = 0.3 - i * 0.12, x = 0.14 * sin(i * 2.3); s.blob(i < 6 ? 'head' : 'body', x, y, z, 0.2, 0.22, 0.24, { c: C[i % 4], m: 0, k: 0.06, rough: 0.3, rot: [a, 0, 0] }); s.blob(i < 6 ? 'head' : 'body', x + 0.2 * sin(i), y - 0.08, z - 0.05, 0.16, 0.2, 0.2, { c: C[(i + 1) % 4], m: 0, k: 0.06, rough: 0.3 }); }
      for (let i = 0; i < 6; i++) { const u = i / 5; s.blob(i < 3 ? 'tail' : 'tip', 0.1 * sin(i * 2), 1.55 + 0.5 * sin(u * 2.6), -0.85 - u * 1.15, 0.24 - 0.02 * i, 0.22, 0.3, { c: C[i % 4], m: 0, k: 0.1, rough: 0.3 }); }
    },
    hull: () => join(stiff((s) => { const U = P0([0.46, 0.22, 0.8, 0], { rough: 0.2 }); s.blob(0, 0, 1.08, 0, 0.74, 0.5, 1.46, U); s.blob(0, 0, 1.0, 1.16, 0.62, 0.36, 0.55, { ...U, c: [1, 0.5, 0.85, 0] }); s.blob(0, 0, 1.48, -0.05, 0.76, 0.15, 0.95, { ...U, c: [0.98, 0.9, 1, 0], k: 0.05 }); }, 46), build((b) => { fender(b, [0.62, 0.34, 0.95, 0], [1, 0.5, 0.85, 0]); lamp(b, 0.42, 1.22, 1.44, [1, 0.8, 1, 0.35]); lamp(b, -0.42, 1.22, 1.44, [1, 0.8, 1, 0.35]); const star = (x, y, z, r, c) => { for (let i = 0; i < 5; i++) { const a = i / 5 * TAU + PI / 2, e = PI / 5, q = (t, k) => [x, y + sin(t) * r * k, z + cos(t) * r * k], N = [x > 0 ? 1 : -1, 0, 0], A = q(a, 1), B = q(a + e, 0.45), D = q(a - e, 0.45), O = q(a, 0); b.quad(O, B, A, D, { c }, [1, 1, 1, 1], N); b.quad(O, D, A, B, { c }, [1, 1, 1, 1], N); } }; for (const x of [-1, 1]) { star(x * 1.25, 0.98, 0.75, 0.24, [1, 0.88, 0.35, 0.18]); star(x * 1.25, 0.98, 0.1, 0.16, [1, 1, 1, 0.12]); star(x * 1.25, 0.98, -0.45, 0.2, [1, 0.88, 0.35, 0.18]); b.tube([x * 0.4, 1.25, -1.2], [x * 0.46, 1.28, -1.78], 0.2, { c: [0.98, 0.9, 1, 0], rough: 0.2, end: 1.25 }, 14); b.ball(x * 0.46, 1.28, -1.72, 0.19, { c: [0.5, 0.9, 1, 0.6] }, 10); } })),
    gun: () => build((b) => { b.ball(0, 0, 0, 0.36, { c: [0.98, 0.9, 1, 0], rough: 0.2 }, 16); cannon(b, [[0.1, 1.8, 0.19, { c: [0.62, 0.34, 0.95, 0], rough: 0.2 }], [0.45, 0.58, 0.235, { c: [1, 0.42, 0.82, 0.05], rough: 0.2 }], [0.8, 0.93, 0.235, { c: [1, 0.8, 0.25, 0.05], rough: 0.2 }], [1.15, 1.28, 0.235, { c: [0.35, 0.9, 1, 0.05], rough: 0.2 }], [1.55, 2.05, 0.2, { c: [0.98, 0.9, 1, 0], rough: 0.2, end: 1.5 }]], 0.2); }),
  };

  /* ================= Bubbles ================= */
  T.bubbles = {
    at: { neck: [0, 1.95, 0], jaw: [0, 2.1, 0.45], eye: [0.36, 2.46, 0.62], r: 0.29, arm: [0.38, 1.7, 0.34], tail: [0, 1.6, -0.7], tip: [0, 1.3, -1.3] },
    face: { out: 0.2, lid: [0.98, 0.44, 0.68, 0], browC: [0.7, 0.16, 0.42, 0] }, mouth: { y: 2.1, w: 0.3, h: 0.22, up: 0.09, line: [0.55, 0.12, 0.3, 0] }, wheel: [1, 0.75, 0.2], spark: [0.6, 0.95, 1],
    skin(s) {
      const K = P0([1, 0.5, 0.72, 0], { rough: 0.24 }), B = P0([1, 0.86, 0.92, 0], { rough: 0.3, k: 0.07 }), dk = [0.78, 0.2, 0.46, 0];
      s.blob('head', 0, 2.72, -0.1, 0.82, 0.84, 0.78, K); s.blob('head', 0, 2.2, 0.2, 0.7, 0.42, 0.58, K); s.blob('jaw', 0, 1.98, 0.42, 0.34, 0.14, 0.34, B); s.blob('body', 0, 1.7, 0, 0.66, 0.36, 0.6, K);
      s.both(function () { s.blob('head', 0.56, 2.16, 0.6, 0.13, 0.09, 0.08, P0([1, 0.36, 0.5, 0], { k: 0.1 })); for (const [i, a] of [[0, 0.72], [1, 1.45], [2, 2.3]]) { const n = i === 0 ? 'armL' : 'body', x = sin(a), z = cos(a), p0 = [x * 0.5, 1.7, z * 0.46], p1 = [x * 0.98, 1.62, z * 0.86], p2 = [x * 1.28, 1.2, z * 1.1], p3 = [x * 1.5, 1.24 + 0.1 * i, z * 1.34]; s.limb(n, p0, p1, 0.21, 0.17, K); s.limb(n, p1, p2, 0.17, 0.12, K); s.limb(n, p2, p3, 0.12, 0.07, K); for (let k = 0; k < 3; k++) { const q = V.lerp(p1, p2, 0.15 + k * 0.4); s.blob(n, q[0] + x * 0.1, q[1] + 0.02, q[2] + z * 0.1, 0.06, 0.06, 0.06, { c: B.c, m: 0, k: 0.02 }); } } s.blob('head', 0.4, 3.2, -0.2, 0.12, 0.1, 0.12, { c: dk, m: 0, k: 0.05 }); });
      s.blob('head', -0.25, 3.36, 0.12, 0.13, 0.08, 0.12, { c: dk, m: 0, k: 0.05 }); s.blob('head', 0.1, 3.44, -0.35, 0.1, 0.07, 0.1, { c: dk, m: 0, k: 0.05 });
      const Y = P0([1, 0.98, 0.95, 0], { k: 0.03, rough: 0.5 }); s.blob('head', 0.22, 3.5, 0.02, 0.44, 0.14, 0.44, { ...Y, rot: [0, 0, -0.25] }); s.blob('head', 0.25, 3.62, 0.02, 0.36, 0.16, 0.36, { ...Y, rot: [0, 0, -0.25] }); s.blob('head', 0.19, 3.42, 0.04, 0.47, 0.06, 0.47, { ...Y, c: [0.15, 0.3, 0.62, 0], rot: [0, 0, -0.25] });
    },
    hull: () => join(stiff((s) => { const Y = P0([1, 0.76, 0.18, 0], { rough: 0.22 }); s.blob(0, 0, 1.08, 0, 0.76, 0.52, 1.5, Y); s.blob(0, 0, 1.05, 1.1, 0.6, 0.42, 0.6, { ...Y, c: [0.3, 0.85, 0.95, 0] }); s.limb(0, [0, 1.35, 0], [0, 1.62, 0], 0.74, 0.7, { ...Y, k: 0.1 }); s.limb(0, [0, 1.6, 0], [0, 1.62, 0], 0.76, 0.76, { ...Y, c: [0.2, 0.62, 0.75, 0], k: 0.02 }); }, 48), build((b) => { fender(b, [1, 0.8, 0.25, 0], [0.2, 0.62, 0.75, 0]); lamp(b, 0.4, 1.3, 1.3, [1, 1, 0.8, 0.35]); lamp(b, -0.4, 1.3, 1.3, [1, 1, 0.8, 0.35]); for (const x of [-1, 1]) for (const z of [-0.5, 0.35]) { b.tube([x * 1.2, 1.04, z], [x * 1.27, 1.04, z], 0.22, BRASS, 14); b.tube([x * 1.26, 1.04, z], [x * 1.3, 1.04, z], 0.15, { c: [0.45, 0.9, 1, 0.12], rough: 0.05 }, 12); } b.tube([-0.5, 1.4, -0.7], [-0.5, 2.9, -0.85], 0.07, STEEL, 8); b.tube([-0.5, 2.9, -0.88], [-0.5, 2.9, -0.55], 0.1, STEEL, 10); b.ball(-0.5, 2.9, -0.54, 0.08, { c: [0.45, 0.9, 1, 0.4] }, 8); })),
    gun: () => build((b) => { b.ball(0, 0, 0, 0.36, { c: [0.2, 0.62, 0.75, 0], rough: 0.25 }, 16); cannon(b, [[0.1, 1.55, 0.21, { c: [1, 0.76, 0.18, 0], rough: 0.22 }], [0.6, 0.72, 0.26, { c: [0.2, 0.62, 0.75, 0], rough: 0.25 }], [1.05, 1.17, 0.26, { c: [0.2, 0.62, 0.75, 0], rough: 0.25 }], [1.5, 2.05, 0.2, { ...BRASS, end: 1.75 }]], 0.27); }),
  };

  /* ================= Snapbots: Professor Snapjaw's little wind-up turtles ================= */
  T.snapbot = {
    at: { neck: [0, 1.5, 0.75], jaw: [0, 1.52, 1.0], eye: [0.24, 1.98, 1.22], r: 0.2, arm: [0.7, 1.2, 0.8], tail: [0, 1.6, -0.5], tip: [0, 2.3, -0.9] },
    face: { out: 0.25, white: [0.12, 0.05, 0.05, 0], iris: [1, 0.25, 0.12, 0.9], lid: [0.4, 0.5, 0.36, 0], browC: [0.16, 0.2, 0.16, 0] }, wheel: [0.5, 0.56, 0.5], spark: [1, 0.5, 0.2],
    skin(s) {
      const G = P0([0.46, 0.58, 0.42, 0], { rough: 0.35, metal: 0.35, k: 0.06 }), dk = { ...G, c: [0.2, 0.26, 0.22, 0] };
      s.limb('head', [0, 1.45, 0.6], [0, 1.68, 1.0], 0.24, 0.26, dk); s.blob('head', 0, 1.86, 1.12, 0.46, 0.4, 0.46, G); s.blob('head', 0, 1.72, 1.5, 0.32, 0.17, 0.24, { ...G, c: [0.85, 0.7, 0.35, 0] }); s.blob('jaw', 0, 1.54, 1.32, 0.34, 0.1, 0.34, dk); s.cut('jaw', 0, 1.63, 1.5, 0.3, 0.05, 0.28, { c: [0.05, 0.05, 0.05, 0], m: 0, k: 0.02 });
      s.blob('body', 0, 1.5, -0.15, 0.98, 0.72, 1.08, { ...G, c: [0.72, 0.3, 0.2, 0], k: 0.04 }); s.blob('body', 0, 1.26, -0.12, 1.08, 0.16, 1.2, { ...G, c: [0.92, 0.72, 0.3, 0], k: 0.03 }); for (const [x, z] of [[0, 0], [0, 0.62], [0, -0.68], [0.55, 0.32], [-0.55, 0.32], [0.55, -0.42], [-0.55, -0.42]]) s.blob('body', x, 1.5 + 0.7 * Math.sqrt(max(0, 1 - (x / 0.98) ** 2 - (z / 1.08) ** 2)), -0.15 + z, 0.24, 0.09, 0.26, { ...G, c: [0.92, 0.72, 0.3, 0], k: 0.03 });
      s.limb('tail', [0, 1.95, -0.6], [0, 2.5, -0.85], 0.06, 0.06, { ...G, c: BRASS.c, metal: 0.8, k: 0.02 }); s.both(function () { s.limb('tail', [0.02, 2.5, -0.85], [0.34, 2.66, -0.92], 0.07, 0.15, { ...G, c: BRASS.c, metal: 0.8, k: 0.05 }); });
    },
    hull: () => build((b) => { const D = { c: [0.24, 0.3, 0.26, 0], rough: 0.4, metal: 0.4 }; b.slab(0, 1.3, [[-1.4, 0.7], [-1.3, 1.2], [1.2, 1.2], [1.5, 0.9], [1.35, 0.6], [-1.2, 0.56]], D); fender(b, [0.46, 0.54, 0.44, 0], [0.24, 0.3, 0.26, 0]); }),
    gun: () => build((b) => { b.ball(0, 0, 0, 0.33, { c: [0.24, 0.3, 0.26, 0], rough: 0.35, metal: 0.4 }, 14); cannon(b, [[0.1, 1.7, 0.18, { c: [0.35, 0.4, 0.36, 0], rough: 0.3, metal: 0.6 }], [0.6, 0.75, 0.24, BRASS], [1.6, 2.05, 0.25, { c: [0.72, 0.3, 0.2, 0], rough: 0.35 }]], 0.16); }),
  };

  /* ================= Professor Snapjaw: a grumpy old snapping turtle with a catalogue ================= */
  T.prof = {
    at: { neck: [0, 2.0, 0.1], jaw: [0, 2.2, 0.3], eye: [0.31, 2.72, 0.62], r: 0.23, arm: [0.62, 1.8, 0.15] },
    face: { out: 0.12, white: [1, 0.97, 0.82, 0], lid: [0.4, 0.5, 0.26, 0], browC: [0.86, 0.86, 0.9, 0] }, wheel: [0.5, 0.5, 0.5], spark: [1, 0.5, 0.2],
    skin(s) {
      const G = P0([0.52, 0.62, 0.32, 0], { rough: 0.5 }), W = P0([0.95, 0.95, 0.97, 0], { k: 0.05, rough: 0.7 }), U = P0([0.42, 0.2, 0.55, 0], { k: 0.04, rough: 0.55 }), h = 2.6, dk = [0.32, 0.4, 0.2, 0];
      s.blob('body', 0, 1.45, 0, 0.72, 0.72, 0.58, W); s.blob('body', 0, 1.5, -0.42, 0.95, 0.98, 0.5, P0([0.46, 0.3, 0.18, 0], { k: 0.05 })); s.limb('body', [0, 1.9, 0], [0, 2.3, 0.18], 0.3, 0.28, G); s.blob('body', 0, 1.55, 0.44, 0.2, 0.5, 0.16, P0([0.3, 0.55, 0.62, 0], { k: 0.04 }));
      s.blob('head', 0, h, 0.12, 0.6, 0.54, 0.62, G); s.blob('head', 0, h - 0.14, 0.62, 0.42, 0.3, 0.42, G); s.horn('head', [[0, h - 0.02, 0.88], [0, h - 0.1, 1.08], [0, h - 0.3, 1.1]], 0.18, { c: [0.85, 0.72, 0.4, 0], n: 8 }); s.blob('jaw', 0, h - 0.42, 0.5, 0.36, 0.12, 0.42, G); s.cut('jaw', 0, h - 0.33, 0.78, 0.34, 0.05, 0.34, { c: RED, k: 0.03 });
      s.both(function () { s.limb('head', [0.04, h - 0.26, 1.0], [0.42, h - 0.24, 0.92], 0.09, 0.08, W); s.horn('head', [[0.4, h - 0.24, 0.92], [0.66, h - 0.1, 0.8], [0.72, h + 0.1, 0.74]], 0.08, { c: [0.95, 0.95, 0.97, 0], n: 8 }); s.limb('armL', [0.62, 1.8, 0.1], [0.86, 1.4, 0.4], 0.18, 0.15, W); s.blob('armL', 0.88, 1.36, 0.5, 0.17, 0.15, 0.17, G); s.blob('body', 0.16, 2.0, 0.5, 0.15, 0.1, 0.08, { c: [0.9, 0.2, 0.25, 0], m: 0, k: 0.02 }); s.limb('head', [0.62, h + 0.28, 0.1], [0.58, h - 0.2, 0.14], 0.09, 0.07, U); });
      s.blob('head', 0, h + 0.3, -0.02, 0.63, 0.4, 0.6, U); s.blob('head', 0, h + 0.24, 0.02, 0.67, 0.08, 0.64, { ...U, c: [0.28, 0.12, 0.4, 0], k: 0.02 });
      for (let i = 0; i < 12; i++) { const a = i / 12 * TAU, e = a + TAU / 12, q = (t) => [-0.31 + cos(t) * 0.27, h + 0.12 + sin(t) * 0.27, 0.84]; s.limb('head', q(a), q(e), 0.03, 0.03, { c: BRASS.c, m: 0, k: 0.01, metal: 0.7 }); }
    },
  };

  /* ---------------- tracks ---------------- */
  const TL = 1.05, TR = 0.44, TY = 0.48, PER = 4 * TL + TAU * TR;
  /** A place on the belt: s metres along it. Gives [z, y, turn]. */
  const belt = (s) => { s -= Math.floor(s / PER) * PER; const a = 2 * TL; if (s < a) return [TL - s, TY - TR, PI]; s -= a; if (s < PI * TR) { const t = s / TR; return [-TL - sin(t) * TR, TY - cos(t) * TR, PI - t]; } s -= PI * TR; if (s < a) return [-TL + s, TY + TR, 0]; const t = (s - a) / TR; return [TL + sin(t) * TR, TY + cos(t) * TR, -t]; };

  /* ---------------- shells ---------------- */
  const leaf = [0.3, 0.68, 0.2, 0];
  const SHELL = {
    lily: () => stiff((s) => { s.blob(0, 0, 0, 0, 0.42, 0.42, 0.42, { c: leaf, m: 0, rough: 0.3 }); s.blob(0, 0, 0.3, 0, 0.5, 0.07, 0.5, { c: [0.22, 0.52, 0.16, 0], m: 0, k: 0.03 }); for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; s.blob(0, cos(a) * 0.17, 0.42, sin(a) * 0.17, 0.13, 0.13, 0.08, { c: [1, 0.72, 0.86, 0], m: 0, k: 0.02, rot: [0.4, -a + PI / 2, 0] }); } s.blob(0, 0, 0.44, 0, 0.09, 0.09, 0.09, { c: [1, 0.85, 0.3, 0.1], m: 0, k: 0.01 }); for (const x of [-0.14, 0.14]) s.blob(0, x, 0.04, 0.38, 0.06, 0.09, 0.06, { c: BLACK, m: 0, k: 0.01 }); }, 30),
    ball: () => build((b) => b.ball(0, 0, 0, 0.42, { c: [1, 1, 1, 0], rough: 0.35 }, 18)),
    snow: () => stiff((s) => { s.blob(0, 0, 0, 0, 0.42, 0.42, 0.42, { c: [0.95, 0.98, 1, 0], m: 0, rough: 0.8 }); const r = WW.rng(3); for (let i = 0; i < 14; i++) { const d = V.norm([r() - 0.5, r() - 0.5, r() - 0.5]); s.blob(0, d[0] * 0.36, d[1] * 0.36, d[2] * 0.36, 0.13, 0.13, 0.13, { c: [0.95, 0.98, 1, 0], m: 0, rough: 0.8, k: 0.08 }); } }, 24),
    ice: () => build((b) => { for (const d of [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1], [0.7, 0.7, 0], [-0.7, 0.7, 0], [0.7, -0.7, 0], [-0.7, -0.7, 0]]) b.tube([0, 0, 0], V.mul(d, 0.55), 0.13, { c: [0.6, 0.92, 1, 0.3], rough: 0.05, end: 0.05 }, 6); }),
    bolt: () => build((b) => { const S = { c: [0.72, 0.76, 0.86, 0], rough: 0.2, metal: 0.8 }; b.tube([0, 0, -0.5], [0, 0, 0.35], 0.2, S, 14); b.tube([0, 0, 0.35], [0, 0, 0.75], 0.2, { ...S, c: [0.95, 0.6, 0.15, 0], end: 0.05 }, 14); b.tube([0, 0, -0.62], [0, 0, -0.42], 0.33, { ...S, c: [0.46, 0.27, 0.92, 0] }, 6); for (let i = 0; i < 4; i++) b.tube([0, 0, -0.35 + i * 0.16], [0, 0, -0.29 + i * 0.16], 0.23, { ...S, c: [0.35, 0.38, 0.48, 0] }, 14); }),
    drill: () => build((b) => { b.tube([0, 0, -0.55], [0, 0, 0.1], 0.26, { c: [0.6, 0.64, 0.76, 0], rough: 0.25, metal: 0.6 }, 14); for (let i = 0; i < 6; i++) b.tube([0, 0, 0.08 + i * 0.12], [0, 0, 0.22 + i * 0.12], 0.32 - i * 0.05, { c: i % 2 ? [1, 0.78, 0.25, 0] : [0.85, 0.88, 0.95, 0], rough: 0.2, metal: 0.8, end: 0.7 }, 12); for (const [x, y] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) b.box(x * 0.3, y * 0.3 - 0.12, -0.42, 0.24, 0.24, 0.28, { c: [0.46, 0.27, 0.92, 0], under: true, taper: 0.6 }); }),
    star: () => build((b) => { const A = [], n = 10; for (let i = 0; i < n; i++) { const a = i / n * TAU + PI / 2, r = i % 2 ? 0.24 : 0.58; A.push([cos(a) * r, sin(a) * r, 0]); } for (const z of [-1, 1]) for (let i = 0; i < n; i++) { const p = A[i], q = A[(i + 1) % n], o = [0, 0, 0.2 * z]; if (z < 0) b.quad(o, p, q, o, { c: [1, 0.88, 0.35, 0.3], rough: 0.15 }); else b.quad(o, q, p, o, { c: [1, 0.88, 0.35, 0.3], rough: 0.15 }); } }),
    hole: () => build((b) => b.ball(0, 0, 0, 0.5, { c: [0.01, 0, 0.02, 0], rough: 1 }, 20)),
    bubble: () => build((b) => b.ball(0, 0, 0, 0.46, { c: [0.5, 0.9, 1, 0.12], rough: 0.02 }, 20)),
    goo: () => stiff((s) => { s.blob(0, 0, 0, 0, 0.42, 0.42, 0.42, { c: [1, 0.5, 0.8, 0.04], m: 0, rough: 0.12 }); for (const [x, y, z, r] of [[0.3, 0.1, 0, 0.2], [-0.2, 0.3, 0.1, 0.18], [0, -0.32, 0.1, 0.2], [-0.25, -0.1, -0.25, 0.17]]) s.blob(0, x, y, z, r, r, r, { c: [1, 0.42, 0.75, 0.04], m: 0, rough: 0.12, k: 0.15 }); }, 22),
    meteor: () => stiff((s) => { const r = WW.rng(8); s.blob(0, 0, 0, 0, 0.55, 0.5, 0.52, { c: [0.3, 0.13, 0.08, 0.05], m: 6 }); for (let i = 0; i < 12; i++) { const d = V.norm([r() - 0.5, r() - 0.5, r() - 0.5]); s.blob(0, d[0] * 0.42, d[1] * 0.42, d[2] * 0.42, 0.2, 0.2, 0.2, { c: i % 3 ? [0.35, 0.15, 0.1, 0] : [1, 0.45, 0.1, 0.8], m: 6, k: 0.06 }); } }, 28),
    canon: () => build((b) => { b.ball(0, 0, 0, 0.42, { c: [0.12, 0.12, 0.14, 0], rough: 0.25, metal: 0.7 }, 18); b.tube([0, 0.38, 0], [0, 0.5, 0], 0.1, BRASS, 8); }),
  };

  /* ---------------- things on the battlefield ---------------- */
  const THING = {
    link: () => build((b) => { b.box(0, -0.05, 0, 0.54, 0.1, 0.17, { c: [0.1, 0.1, 0.12, 0], rough: 0.8, under: true, ao: 1 }); b.box(0, 0.05, 0, 0.54, 0.05, 0.06, { c: [0.2, 0.2, 0.22, 0], rough: 0.7, ao: 1 }); }),
    wheel: () => build((b) => { b.tube([-0.23, 0, 0], [0.23, 0, 0], 0.35, { c: [0.95, 0.95, 0.95, 0], rough: 0.35, metal: 0.1 }, 18); for (const x of [-1, 1]) { b.tube([x * 0.23, 0, 0], [x * 0.27, 0, 0], 0.2, { c: [0.4, 0.4, 0.44, 0], rough: 0.3, metal: 0.5 }, 14); b.tube([x * 0.27, 0, 0], [x * 0.31, 0, 0], 0.08, BRASS, 8); for (let i = 0; i < 5; i++) { const a = i / 5 * TAU; b.ball(x * 0.235, sin(a) * 0.27, cos(a) * 0.27, 0.035, { c: [0.3, 0.3, 0.33, 0], metal: 0.6 }, 5); } } }),
    flag: () => build((b) => { b.tube([0, 0, 0], [0, 1.5, 0], 0.035, { c: [0.55, 0.38, 0.22, 0] }, 6); b.sheet(8, 5, (u, v) => [0, 0.95 + v * 0.52, -u * 0.8 + 0.0], { c: [1, 1, 1, 0], rough: 0.8 }); b.sheet(8, 5, (u, v) => [0.01, 0.95 + v * 0.52, -u * 0.8], { c: [1, 1, 1, 0], rough: 0.8 }, true); }),
    /** Supply crate: box, straps and a sign; the sign says what is inside. */
    crate: () => build((b) => { const W = { c: [0.72, 0.5, 0.28, 0], rough: 0.8 }, D = { c: [0.5, 0.33, 0.18, 0], rough: 0.8 }; b.box(0, 0, 0, 1.3, 1.2, 1.3, { ...W, under: true }); for (const x of [-1, 1]) for (const z of [-1, 1]) b.box(x * 0.6, -0.03, z * 0.6, 0.2, 1.26, 0.2, { ...D, under: true }); for (const y of [0, 1.08]) for (const s of [-1, 1]) { b.box(0, y - 0.02, s * 0.63, 1.2, 0.16, 0.1, { ...D, under: true }); b.box(s * 0.63, y - 0.02, 0, 0.1, 0.16, 1.2, { ...D, under: true }); } }),
    sign_heal: () => build((b) => { for (const z of [-1, 1]) { b.box(0, 0.46, z * 0.68, 0.62, 0.2, 0.06, { c: [1, 0.2, 0.28, 0.25], under: true }); b.box(0, 0.25, z * 0.68, 0.2, 0.62, 0.06, { c: [1, 0.2, 0.28, 0.25], under: true }); } }),
    sign_super: () => build((b) => { for (const z of [-1, 1]) { b.place(M.make(0, 0.56, z * 0.7, z > 0 ? 0 : PI)); b.d.idx.length; for (let i = 0; i < 5; i++) { const a = i / 5 * TAU + PI / 2, e = PI / 5, q = (t, k) => [cos(t) * 0.42 * k, sin(t) * 0.42 * k, 0.02]; b.quad(q(a, 0), q(a - e, 0.45), q(a, 1), q(a + e, 0.45), { c: [1, 0.85, 0.25, 0.4] }, [1, 1, 1, 1], [0, 0, 1]); b.quad(q(a, 0), q(a + e, 0.45), q(a, 1), q(a - e, 0.45), { c: [1, 0.85, 0.25, 0.4] }, [1, 1, 1, 1], [0, 0, 1]); } b.place(); } }),
    sign_shield: () => build((b) => { for (const z of [-1, 1]) b.sheet(8, 8, (u, v) => { const y = v, w = 0.36 * (y < 0.5 ? Math.sqrt(y * 2) : 1); return [(u - 0.5) * 2 * w * -z, 0.2 + y * 0.76, z * (0.7 + 0.08 * sin(u * PI))]; }, { c: [0.3, 0.75, 1, 0.3], rough: 0.2 }); }),
    sign_power: () => build((b) => { for (const z of [-1, 1]) { const q = [[-0.05, 0.98], [0.26, 0.98], [0.08, 0.66], [0.28, 0.66], [-0.16, 0.14], [-0.02, 0.52], [-0.24, 0.52]].map(([x, y]) => [x, y, z * 0.7]); for (const [a, e, c] of [[0, 1, 2], [0, 2, 6], [2, 5, 6], [2, 3, 5], [3, 4, 5]]) { b.quad(q[a], q[e], q[c], q[a], { c: [1, 0.55, 0.12, 0.5] }, [1, 1, 1, 1], [0, 0, z]); b.quad(q[a], q[c], q[e], q[a], { c: [1, 0.55, 0.12, 0.5] }, [1, 1, 1, 1], [0, 0, z]); } } }),
    chute: () => build((b) => { const n = 16, H = (u, v) => { const a = u * TAU, r = 2.1 * sin(v * 1.5), y = 3.2 + 1.5 * cos(v * 1.5); return [sin(a) * r * (1 + 0.05 * cos(a * 8)), y, cos(a) * r * (1 + 0.05 * cos(a * 8))]; }; const col = (u) => (Math.floor(u * 8 + 0.001) % 2 ? [1, 0.98, 0.94, 0] : [0.95, 0.3, 0.25, 0]); b.sheet(n * 2, 7, (u, v) => H(u, max(0.001, v)), { rough: 0.7 }, true, (u) => col(u)); b.sheet(n * 2, 7, (u, v) => H(u, max(0.001, v)), { rough: 0.7 }, false, (u) => col(u)); for (let i = 0; i < 8; i++) { const p = H(i / 8, 1); b.tube([0, 1.2, 0], p, 0.015, { c: [0.9, 0.85, 0.75, 0] }, 3); } }),
    shield: () => build((b) => b.ball(0, 0, 0, 2.15, { c: [0.3, 0.7, 1, 0.1], rough: 0.05 }, 22)),
    icicle: () => build((b) => { const r = WW.rng(5); for (let i = 0; i < 16; i++) { const a = i / 16 * TAU, q = 1.35 + 0.3 * r(), h = 0.6 + r() * 1.1; b.tube([cos(a) * q, -0.2, sin(a) * q * 0.95], [cos(a) * q * 0.86, h, sin(a) * q * 0.82], 0.26, { c: [0.6, 0.88, 1, 0.08], rough: 0.05, end: 0.06 }, 6); } }),
    beam: () => build((b) => { b.lathe(0, 0, 0, [[0, 1], [1, 1]], 20, { c: [1, 1, 1, 0] }); }),
    chunk: () => stiff((s) => { s.blob(0, 0, 0, 0, 0.5, 0.42, 0.46, { c: [1, 1, 1, 0], m: 0, rough: 0.9 }); s.blob(0, 0.25, 0.1, 0.1, 0.3, 0.3, 0.3, { c: [1, 1, 1, 0], m: 0, rough: 0.9, k: 0.04 }); s.blob(0, -0.2, -0.15, 0.15, 0.3, 0.22, 0.3, { c: [1, 1, 1, 0], m: 0, rough: 0.9, k: 0.04 }); }, 14),
    /* what sticks out of the ground where it is cut, looking at the camera (-z) */
    dug_stone: () => stiff((s) => { const o = { c: [0.6, 0.58, 0.56, 0], m: 6, rough: 0.9, k: 0.2 }; s.blob(0, 0, 0, 0, 0.8, 0.55, 0.3, o); s.blob(0, 0.35, 0.15, 0, 0.5, 0.45, 0.28, o); }, 18),
    dug_fossil: () => build((b) => { const B = { c: [0.95, 0.88, 0.72, 0], rough: 0.7 }; let p = [0, 0, -0.05]; for (let i = 1; i <= 26; i++) { const a = i * 0.46, r = 0.05 + i * 0.032, q = [cos(a) * r, sin(a) * r, -0.05]; b.tube(p, q, 0.05 + i * 0.0045, B, 7); b.ball(...q, 0.05 + i * 0.0045, B, 7); p = q; } }),
    dug_skull: () => stiff((s) => { const B = { c: [0.95, 0.88, 0.74, 0], m: 0, rough: 0.7, k: 0.1 }; s.blob(0, 0, 0.2, 0, 0.6, 0.52, 0.32, B); s.blob(0, 0.5, -0.1, 0, 0.55, 0.28, 0.26, B); s.cut(0, 0.05, 0.25, -0.3, 0.16, 0.18, 0.2, { c: [0.15, 0.08, 0.06, 0], m: 0 }); s.cut(0, 0.85, 0, -0.25, 0.07, 0.06, 0.12, { c: [0.15, 0.08, 0.06, 0], m: 0 }); for (let i = 0; i < 5; i++) s.blob(0, 0.35 + i * 0.14, -0.36, -0.08, 0.05, 0.1, 0.06, { ...B, k: 0.02 }); }, 34),
    dug_chest: () => build((b) => { const W = { c: [0.5, 0.3, 0.15, 0], rough: 0.7, under: true }; b.box(0, -0.4, 0, 1.3, 0.55, 0.6, W); b.sheet(10, 8, (u, v) => [(u - 0.5) * 1.3, 0.15 + 0.3 * sin(v * PI), -0.3 + 0.6 * v], W); b.sheet(10, 8, (u, v) => [(u - 0.5) * 1.3, 0.15 + 0.3 * sin(v * PI), -0.3 + 0.6 * v], W, true); for (const x of [-0.5, 0, 0.5]) b.box(x, -0.42, -0.02, 0.12, 0.6, 0.62, { ...BRASS, under: true }); b.box(0, 0.02, -0.34, 0.22, 0.24, 0.08, { ...BRASS, under: true }); }),
    dug_ice: () => build((b) => { for (let i = 0; i < 5; i++) { const a = i * 1.3; b.tube([0, 0, 0.1], [cos(a) * 0.7, sin(a) * 0.6, -0.12], 0.26, { c: [0.6, 0.9, 1, 0.12], rough: 0.05, end: 0.1 }, 6); } }),
    dug_cable: () => build((b) => { const c = [[1, 0.25, 0.75, 0.8], [0.2, 1, 0.92, 0.8]]; for (let k = 0; k < 2; k++) { let p = null; for (let i = 0; i <= 12; i++) { const u = i / 12, q = [(u - 0.5) * 3.4, k * 0.35 + 0.22 * sin(u * 6 + k), -0.05]; if (p) b.tube(p, q, 0.05, { c: c[k] }, 6); p = q; } } }),
    dug_gum: () => build((b) => b.ball(0, 0, 0, 0.62, { c: [1, 1, 1, 0], rough: 0.15 }, 16)),
    dug_choc: () => build((b) => { const C = { c: [0.32, 0.17, 0.1, 0], rough: 0.25, under: true }; b.box(0, -0.5, 0, 1.4, 1, 0.3, C); for (const x of [-0.46, 0, 0.46]) for (const y of [-0.42, 0.06]) b.box(x, y, -0.16, 0.38, 0.38, 0.1, { ...C, taper: 0.8 }); }),
    marker: () => build((b) => { b.lathe(0, 0, 0, [[0, 0.01], [0, 1], [0.02, 1], [0.02, 0.86], [0, 0.86]], 40, { c: [1, 0.85, 0.2, 0.9] }); }),
  };

  const cache = new Map();
  TD.Models = {
    fine: 1, T, SHELL, THING, Bits, stiff, build, join, belt, PER, P0, BRASS, STEEL, DARK,
    ids: Object.keys(T).filter((k) => k !== 'prof'),
    rig(id) { let r = cache.get(id); if (!r) cache.set(id, r = new WW.Rigs.Rig(bones(T[id].at))); return r; },
    /** name: 'froggo.skin', 'froggo.eyes', 'froggo.hull', 'froggo.gun', 'shell.lily', 'thing.crate', or a boss part (bosses.js). */
    make(name) {
      const [a, b] = name.split('.');
      if (a === 'shell') return SHELL[b](); if (a === 'thing') return THING[b](); if (a === 'boss') return TD.Bosses3D.make(b);
      const t = T[a], rig = this.rig(a);
      if (b === 'skin') { const s = new WW.Sculpt(rig.names); t.skin(s); return s.mesh(Math.round((t.size || 60) * this.fine)); }
      if (b === 'eyes') { const q = new Bits(rig); if (t.mouth) { const s = new WW.Sculpt(rig.names); t.skin(s); mouth(q, s, t.mouth); } return eyes(rig, { ...t.at, ...t.face }, q); }
      return t[b]();
    },
    /** Sets the joints. s: t (seconds), mood, look [yaw, pitch], power 0..1, kick (just fired) 0..1, side (which way the camera is, 1 or -1), blink 0..1 */
    face(p, s) {
      const t = s.t, m = s.mood, br = sin(t * 2.3), k = s.kick || 0, pw = m === 'charge' ? s.power || 0 : 0, happy = m === 'happy', hurt = m === 'hurt', scared = m === 'scared', ko = m === 'ko', hop = happy ? abs(sin(t * 9)) : 0;
      let open = 0.12 + 0.05 * br, lid = 0.0, brow = 0, browUp = 0, gx = s.look ? s.look[0] : 0, gy = s.look ? s.look[1] : 0;
      if (happy) { open = 0.95; brow = -0.25; browUp = 0.05; lid = 0.12; } else if (hurt) { open = 0.7 + 0.2 * sin(t * 40); lid = 1; brow = 0.5; } else if (scared) { open = 0.45 + 0.1 * sin(t * 30); brow = -0.45; browUp = 0.08; } else if (m === 'charge') { open = -0.12; lid = 0.28 + 0.2 * pw; brow = 0.42; } else if (ko) { open = 0.55; lid = 0.4 + 0.35 * (sin(t * 1.7) > 0.86 ? 1 : 0); brow = -0.3; } else if (m === 'cross') { open = 0.05; lid = 0.2; brow = 0.4; }
      lid = max(lid, s.blink || 0); const side = s.side || 1, shake = hurt ? sin(t * 46) * 0.14 : pw * 0.05 * sin(t * 60);
      p.t('body', shake * 0.35, 0.02 * br + hop * 0.16 - k * 0.05 - (ko ? 0.12 : 0), -k * 0.22); p.r('body', k * 0.18 + pw * 0.12 + (hurt ? 0.12 : 0) - (ko ? 0.16 : 0), 0, happy ? 0.1 * sin(t * 9) : 0); p.s('body', 1 + 0.012 * br + 0.05 * pw);
      p.r('head', (hurt ? 0.12 : 0) + (scared ? 0.16 : 0) + pw * 0.1 - (ko ? 0.2 : 0) + gy * 0.35 + 0.02 * br, side * (s.turn ?? 0.62) + gx * 0.3 + shake, (happy ? 0.1 * sin(t * 9 + 1) : 0.03 * sin(t * 1.1)) + (ko ? 0.22 * side : 0));
      p.r('jaw', (0.2 - 0.62 * max(-0.2, open)) * (T[s.id] && T[s.id].mouth ? 0.12 : 1)); const mo = open > 0.6 ? 'mbig' : open > 0.3 ? 'msmall' : 'mline'; for (const n of ['mline', 'msmall', 'mbig']) if (n !== mo) p.s(n, 0.001); p.s('puff', 1 + 0.05 * br + 0.75 * pw + (s.croak || 0)); p.t('puff', 0, 0, 0.12 * pw);
      const e = [max(-0.75, min(0.75, gx * 0.8)), max(-0.5, min(0.5, gy * 0.8))]; for (const S of ['L', 'R']) { p.r('eye' + S, e[1], e[0]); if (scared) p.s('eye' + S, 1); p.r('lid' + S, 0.12 - 1.8 * lid); const q = S === 'L' ? 1 : -1; p.r('brow' + S, 0, 0, q * brow * 0.7); p.t('brow' + S, 0, browUp - max(0, brow) * 0.09, 0); }
      const wave = happy ? 1 : 0; p.rr('arm', 0.08 * br + 1.25 * wave + 0.35 * wave * sin(t * 14) + (scared ? 1.0 : 0) - pw * 0.3 + k * 0.5, 1.15 * wave + (scared ? 0.9 : 0), 0);
      p.r('tail', 0.08 * sin(t * 2.7), 0.25 * sin(t * (happy ? 9 : 2)), 0); p.r('tip', 0.1 * sin(t * 2.7 - 1), 0.3 * sin(t * (happy ? 9 : 2) - 0.8), 0); return p;
    },
  };
})(globalThis.TD);
