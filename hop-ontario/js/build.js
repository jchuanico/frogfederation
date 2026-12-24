/* Hop Ontario: the mesh builder. It makes toy-model meshes out of boxes, cylinders, blobs and folds.
 *  - Boxes and cylinders get small rounded edges, so they catch the light like painted wood.
 *  - Every surface has a material (brick, asphalt, grass, glass...). It is picked from the colour,
 *    or set with `skin`. gl.js draws the pattern and the shine of each one.
 *  - hull() keeps sharp folds: that is how the origami frogs are made.
 * World units are cells. x is east, y is up, and rows go north along -z. */
'use strict';
(function (HO) {
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const norm = (a) => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
  const rgb = (h) => (Array.isArray(h) ? h : [(h >> 16) & 255, (h >> 8) & 255, h & 255]);

  // what a surface does (high bits) and what it is made of (low 5 bits), kept together in the colour's alpha
  const KIND = { flat: 0, sway: 32, glow: 64, neon: 96, paint: 128 };
  const MAT = { plain: 0, asphalt: 1, grass: 2, brick: 3, wood: 4, metal: 5, glass: 6, stone: 7, snow: 8, ice: 9, leaf: 10, roof: 11, tile: 12, gloss: 13, sheet: 14, marble: 15, plank: 16, cloth: 17, sand: 18, copper: 19 };
  const BY_COLOUR = new Map();
  const made = (mat, ...cols) => { for (const c of cols) BY_COLOUR.set(c, mat); };
  made(MAT.brick, 0xb5523b, 0x9c4632, 0xc97b4a, 0x8a5a4a, 0xa8674a, 0xb56a4a);
  made(MAT.wood, 0xb57a45, 0x8c5a30, 0xc99a62, 0xa06a3c, 0xe0b880, 0xa8713f, 0x7d4e29, 0x8a5a30, 0x5a3420, 0x6b3f22);
  made(MAT.metal, 0xc9d1d8, 0x8f9aa5);
  made(MAT.glass, 0xaee3f5, 0xffe0a0, 0xbfe6f2, 0x9cc4d6);
  made(MAT.stone, 0xd9d3c4, 0xcfcabd, 0xb9b4a6, 0xa7a59c, 0x8f8d86, 0x7d8494, 0xe6d2a4, 0xd4bd8b, 0xe9dfc6, 0xd8cbaa, 0xe3dccb, 0xcfc7b2, 0xe0d6bf, 0xcdc2a8);
  made(MAT.leaf, 0x5cb85a, 0x48a352, 0x74c463, 0xe8622c, 0xf2a02e, 0xd9402f, 0xf0c23a, 0xffb3d1, 0xffc9de, 0x8fd06a, 0x3f9058, 0x377f55, 0x6fb06a, 0x8abf72, 0x7cb84f, 0xc9a83a, 0x5fa64e, 0x2f7a52, 0x37895c, 0x3f9147, 0x58ad55, 0x4a9a4c, 0x5f9a4a, 0x6fae4a);
  made(MAT.snow, 0xf7fbff, 0xeef5fb, 0xe9f2f7, 0xdbe8f0);
  made(MAT.roof, 0x4a4f5c, 0x3f5f4a, 0x4a6f58, 0x4f6f8f);
  made(MAT.copper, 0x5fb79a);

  const ICO = (() => {
    const t = 1.618, v = [[-1, t, 0], [1, t, 0], [-1, -t, 0], [1, -t, 0], [0, -1, t], [0, 1, t], [0, -1, -t], [0, 1, -t], [t, 0, -1], [t, 0, 1], [-t, 0, -1], [-t, 0, 1]].map(norm);
    const f = [[0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11], [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8], [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9], [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1]];
    const finer = (s) => { const w = s.v.slice(), g = [], mid = {}; const m = (a, b) => { const k = a < b ? a + '_' + b : b + '_' + a; if (mid[k] === undefined) { mid[k] = w.length; w.push(norm([0, 1, 2].map((i) => s.v[a][i] + s.v[b][i]))); } return mid[k]; }; for (const [a, b, c] of s.f) { const p = m(a, b), q = m(b, c), r = m(c, a); g.push([a, p, r], [p, b, q], [r, q, c], [p, q, r]); } return { v: w, f: g }; };
    const one = finer({ v, f }); return [{ v, f }, one, finer(one)];
  })();

  /** A list of numbers that grows without making garbage: big stages have a million of them. */
  class Pool { constructor(T, n = 4096) { this.a = new T(n); this.n = 0; } room(k) { if (this.n + k > this.a.length) { const b = new this.a.constructor(Math.max(this.a.length * 2, this.n + k)); b.set(this.a); this.a = b; } } get length() { return this.n; } done() { return this.a.subarray(0, this.n); } }

  class Build {
    constructor(seed = 1) {
      this.p = new Pool(Float32Array); this.n = new Pool(Int8Array); this.c = new Pool(Uint8Array); this.m = [[1, 0, 0, 0, 0, 1]]; this.r = HO.rng(seed);
      this.jit = 0.04;     // how much the colour changes from piece to piece
      this.skin = null;    // material for everything whose colour does not say
      this.fine = !HO.plainModels;    // false: no rounded edges, for things far away and for weak computers
    }
    /** Everything built inside fn is moved, turned (yaw) and scaled. */
    at(x, y, z, yaw, s, fn) {
      if (typeof yaw === 'function') { fn = yaw; yaw = 0; s = 1; } else if (typeof s === 'function') { fn = s; s = 1; }
      const [c0, s0, x0, y0, z0, k0] = this.m[this.m.length - 1], c = Math.cos(yaw), sn = Math.sin(yaw);
      this.m.push([c0 * c - s0 * sn, s0 * c + c0 * sn, x0 + k0 * (c0 * x + s0 * z), y0 + k0 * y, z0 + k0 * (-s0 * x + c0 * z), k0 * s]);
      fn(this); this.m.pop(); return this;
    }
    /** Build with another material. */
    of(mat, fn) { const o = this.skin; this.skin = mat; fn(this); this.skin = o; return this; }
    pt(a) { const [c, s, x, y, z, k] = this.m[this.m.length - 1]; return [x + k * (c * a[0] + s * a[2]), y + k * a[1], z + k * (-s * a[0] + c * a[2])]; }
    vec(a) { const [c, s] = this.m[this.m.length - 1]; return [c * a[0] + s * a[2], a[1], -s * a[0] + c * a[2]]; }
    /** The colour of one piece, with its material and a little variation. */
    ink(col, kind = 0) {
      const q = rgb(col), j = 1 + (this.r.next() - 0.5) * 2 * this.jit; let m = Array.isArray(col) ? undefined : BY_COLOUR.get(col);
      if (m === undefined) m = this.skin === null ? 0 : this.skin;
      return [Math.min(255, q[0] * j), Math.min(255, q[1] * j), Math.min(255, q[2] * j), kind | m];
    }
    /** One triangle with a normal at each corner. */
    raw(a, b, c, na, nb, nc, ink) {
      let A = this.pt(a), B = this.pt(b), C = this.pt(c), NA = this.vec(na), NB = this.vec(nb), NC = this.vec(nc);
      const g = cross(sub(B, A), sub(C, A)); if (g[0] * (NA[0] + NB[0] + NC[0]) + g[1] * (NA[1] + NB[1] + NC[1]) + g[2] * (NA[2] + NB[2] + NC[2]) < 0) { let t = B; B = C; C = t; t = NB; NB = NC; NC = t; }
      const P = this.p, N = this.n, K = this.c; P.room(9); N.room(12); K.room(12);
      for (const v of [A, B, C]) { P.a[P.n++] = v[0]; P.a[P.n++] = v[1]; P.a[P.n++] = v[2]; K.a[K.n++] = ink[0]; K.a[K.n++] = ink[1]; K.a[K.n++] = ink[2]; K.a[K.n++] = ink[3]; }
      for (const v of [NA, NB, NC]) { N.a[N.n++] = v[0] * 127; N.a[N.n++] = v[1] * 127; N.a[N.n++] = v[2] * 127; N.a[N.n++] = 0; }
    }
    flat(a, b, c, ink, inside) { let n = norm(cross(sub(b, a), sub(c, a))); if (inside && dot(n, sub(a, inside)) < 0) n = [-n[0], -n[1], -n[2]]; this.raw(a, b, c, n, n, n, ink); }
    /** One flat facet. It is turned to face away from `inside` when given. */
    tri(a, b, c, col, kind = 0, inside) { this.flat(a, b, c, this.ink(col, kind), inside); return this; }
    quad(a, b, c, d, col, kind, inside) { const k = this.ink(col, kind); this.flat(a, b, c, k, inside); this.flat(a, c, d, k, inside); return this; }
    smooth(a, b, c, d, na, nb, nc, nd, ink) { this.raw(a, b, c, na, nb, nc, ink); this.raw(a, c, d, na, nc, nd, ink); }
    /** Box standing on y. o: {top:[sx,sz] taper, kind, topCol, dx (lean of the top), under, edge: size of the rounding} */
    box(x, y, z, w, h, d, col, o = {}) {
      const a = w / 2, b = d / 2, [tx, tz] = o.top || [1, 1], X = o.dx || 0, Y = y + h, i = [x + X / 2, y + h / 2, z], ink = this.ink(col, o.kind || 0), cap = o.topCol ? this.ink(o.topCol, o.kind || 0) : ink;
      const v = [[x - a, y, z - b], [x + a, y, z - b], [x + a, y, z + b], [x - a, y, z + b], [x + X - a * tx, Y, z - b * tz], [x + X + a * tx, Y, z - b * tz], [x + X + a * tx, Y, z + b * tz], [x + X - a * tx, Y, z + b * tz]];
      const small = Math.min(w, h, d), k = this.m[this.m.length - 1][5];
      if (o.under) { this.flat(v[0], v[1], v[2], ink, i); this.flat(v[0], v[2], v[3], ink, i); }
      const e = o.edge === undefined ? Math.min(0.05 / Math.max(1, k * 0.7), small * 0.24) : o.edge;
      if (!this.fine || small * k < 0.045 || w > 30 || e <= 0) {
        for (const [p, q, r, s, c] of [[4, 5, 6, 7, cap], [3, 2, 6, 7, ink], [0, 1, 5, 4, ink], [0, 3, 7, 4, ink], [1, 2, 6, 5, ink]]) { this.flat(v[p], v[q], v[r], c, i); this.flat(v[p], v[r], v[s], c, i); }
        return this;
      }
      // rounded: each face is pulled in a little, and the gaps are closed with strips whose normals bend
      const toward = (p, q, m) => { const s = sub(v[q], v[p]), l = Math.hypot(...s) || 1, t = Math.min(e, l * 0.32) / l; return [m[0] + s[0] * t, m[1] + s[1] * t, m[2] + s[2] * t]; };
      const nf = (p, q, r) => { let n = norm(cross(sub(v[q], v[p]), sub(v[r], v[p]))); if (dot(n, sub(v[p], i)) < 0) n = n.map((t) => -t); return n; };
      // sides in order around the box: front (3,2), right (2,1), back (1,0), left (0,3)
      const ring = [3, 2, 1, 0], side = ring.map((p, s) => { const q = ring[(s + 1) % 4], n = nf(p, q, Math.hypot(...sub(v[p + 4], v[p])) > 1e-4 ? p + 4 : q + 4); const lo0 = toward(p, q, v[p]), lo1 = toward(q, p, v[q]), hi0 = toward(p + 4, q + 4, toward(p + 4, p, v[p + 4])), hi1 = toward(q + 4, p + 4, toward(q + 4, q, v[q + 4])); return { n, lo0, lo1, hi0, hi1 }; });
      const T = [0, 1, 0], tp = ring.map((p, s) => { const q = ring[(s + 1) % 4], r = ring[(s + 3) % 4]; return toward(p + 4, r + 4, toward(p + 4, q + 4, v[p + 4])); });
      this.smooth(tp[0], tp[1], tp[2], tp[3], T, T, T, T, cap);
      side.forEach((f, s) => {
        const g = side[(s + 1) % 4], t1 = tp[(s + 1) % 4];
        this.smooth(f.lo0, f.lo1, f.hi1, f.hi0, f.n, f.n, f.n, f.n, ink);
        this.smooth(f.hi0, f.hi1, t1, tp[s], f.n, f.n, T, T, cap);
        this.smooth(f.lo1, g.lo0, g.hi0, f.hi1, f.n, g.n, g.n, f.n, ink);
        this.raw(f.hi1, g.hi0, t1, f.n, g.n, T, cap);
      });
      return this;
    }
    /** Round post, cone or plate standing on y. Few sides (3 to 6) or `rot` keep it a prism with flat sides. */
    cyl(x, y, z, r0, r1, h, n, col, o = {}) {
      const ink = this.ink(col, o.kind || 0), cap = o.topCol ? this.ink(o.topCol, o.kind || 0) : ink, off = o.rot || 0, i = [x, y + h / 2, z], R = Math.max(r0, r1) * this.m[this.m.length - 1][5];
      const round = o.rot === undefined && (n >= 7 || R < 0.12), P = (a, r, Y) => [x + Math.cos(a) * r, Y, z + Math.sin(a) * r];
      if (!round) {
        for (let s = 0; s < n; s++) { const a = off + s / n * Math.PI * 2, b = off + (s + 1) / n * Math.PI * 2, p = P(a, r0, y), q = P(b, r0, y), u = P(a, r1, y + h), v = P(b, r1, y + h); if (r1 > 0.001) { this.flat(p, q, v, ink, i); this.flat(p, v, u, ink, i); this.flat([x, y + h, z], u, v, cap, i); } else this.flat(p, q, u, ink, i); }
        return this;
      }
      const N = this.fine ? (R > 0.6 ? 24 : R > 0.2 ? 16 : R > 0.06 ? 10 : 6) : Math.max(6, Math.min(n, 10)), e = r1 > 0.02 && this.fine && R > 0.06 ? Math.min(0.045, r1 * 0.25, h * 0.3) : 0, sl = (r0 - r1) / Math.max(h, 1e-4), l = Math.hypot(1, sl), T = [0, 1, 0];
      const at = (a) => [Math.cos(a) / l, sl / l, Math.sin(a) / l];
      for (let s = 0; s < N; s++) {
        const a = s / N * Math.PI * 2, b = (s + 1) / N * Math.PI * 2, na = at(a), nb = at(b), top = y + h - e, rt = r1;
        if (r1 > 0.001) { this.smooth(P(a, r0, y), P(b, r0, y), P(b, rt, top), P(a, rt, top), na, nb, nb, na, ink); if (e) this.smooth(P(a, rt, top), P(b, rt, top), P(b, r1 - e, y + h), P(a, r1 - e, y + h), na, nb, T, T, cap); this.raw([x, y + h, z], P(a, r1 - e, y + h), P(b, r1 - e, y + h), T, T, T, cap); } else this.raw(P(a, r0, y), P(b, r0, y), [x, y + h, z], na, nb, norm([na[0] + nb[0], na[1] + nb[1], na[2] + nb[2]]), ink);
      }
      return this;
    }
    /** Cylinder lying along x (axis 'x') or z. */
    log(x, y, z, r, len, n, col, end, axis = 'x', kind = 0) {
      const ink = this.ink(col, kind), cap = end === undefined ? ink : this.ink(end, kind), h = len / 2, R = r * this.m[this.m.length - 1][5], N = this.fine ? (R > 0.2 ? 18 : R > 0.08 ? 14 : 8) : Math.min(n, 8), e = this.fine ? Math.min(0.035, r * 0.22, len * 0.2) : 0;
      const V = (a, q, l) => (axis === 'x' ? [x + l, y + Math.sin(a) * q, z + Math.cos(a) * q] : [x + Math.cos(a) * q, y + Math.sin(a) * q, z + l]), D = (a) => (axis === 'x' ? [0, Math.sin(a), Math.cos(a)] : [Math.cos(a), Math.sin(a), 0]);
      for (let s = 0; s < N; s++) {
        const a = s / N * Math.PI * 2, b = (s + 1) / N * Math.PI * 2, na = D(a), nb = D(b);
        this.smooth(V(a, r, -h + e), V(b, r, -h + e), V(b, r, h - e), V(a, r, h - e), na, nb, nb, na, ink);
        for (const q of [-1, 1]) { const E = axis === 'x' ? [q, 0, 0] : [0, 0, q]; if (e) this.smooth(V(a, r, q * (h - e)), V(b, r, q * (h - e)), V(b, r - e, q * h), V(a, r - e, q * h), na, nb, E, E, ink); this.raw(axis === 'x' ? [x + q * h, y, z] : [x, y, z + q * h], V(a, r - e, q * h), V(b, r - e, q * h), E, E, E, cap); }
      }
      return this;
    }
    /** Gable roof. The ridge runs along x, or along z with axis 'z'. */
    gable(x, y, z, w, h, d, col, axis = 'x', end) {
      const a = w / 2, b = d / 2, i = [x, y + h * 0.3, z], e = end || col;
      if (axis === 'x') { const l = [x - a, y + h, z], r = [x + a, y + h, z]; this.quad([x - a, y, z + b], [x + a, y, z + b], r, l, col, 0, i); this.quad([x - a, y, z - b], [x + a, y, z - b], r, l, col, 0, i); this.tri([x - a, y, z - b], [x - a, y, z + b], l, e, 0, i); this.tri([x + a, y, z - b], [x + a, y, z + b], r, e, 0, i); }
      else { const l = [x, y + h, z - b], r = [x, y + h, z + b]; this.quad([x - a, y, z - b], [x - a, y, z + b], r, l, col, 0, i); this.quad([x + a, y, z - b], [x + a, y, z + b], r, l, col, 0, i); this.tri([x - a, y, z + b], [x + a, y, z + b], r, e, 0, i); this.tri([x - a, y, z - b], [x + a, y, z - b], l, e, 0, i); }
      return this;
    }
    /** Lump: trees, bushes, clouds, heads. Rocks (stone) keep their facets. */
    blob(x, y, z, rx, ry, rz, col, o = {}) {
      const w = o.rough === undefined ? 0.18 : o.rough, ink = this.ink(col, o.kind || 0), R = Math.max(rx, ry, rz) * this.m[this.m.length - 1][5], rock = (ink[3] & 31) === MAT.stone;
      const S = ICO[!this.fine || rock ? (R > 1.4 && !rock ? 1 : 0) : R > 0.24 ? 2 : R > 0.055 ? 1 : 0], n0 = 12, bump = [], base = ICO[0].v;
      for (let i = 0; i < n0; i++) bump.push(1 + (this.r.next() - 0.5) * 2 * w); // lumps are placed on 12 points and spread smoothly between them
      const v = S.v.map((p, i) => { let k = 1; if (w > 0) { if (i < n0) k = bump[i]; else { let a = 0, b = 0; for (let j = 0; j < n0; j++) { const q = Math.max(0, dot(p, base[j]) - 0.35), u = q * q * q; a += u * bump[j]; b += u; } k = b ? a / b : 1; } } return [x + p[0] * rx * k, y + p[1] * ry * k, z + p[2] * rz * k]; });
      if (rock) { for (const f of S.f) this.flat(v[f[0]], v[f[1]], v[f[2]], ink, [x, y, z]); return this; }
      let N; if (w > 0.03) { N = S.v.map(() => [0, 0, 0]); for (const f of S.f) { let g = cross(sub(v[f[1]], v[f[0]]), sub(v[f[2]], v[f[0]])); if (dot(g, sub(v[f[0]], [x, y, z])) < 0) g = g.map((t) => -t); for (const k of f) for (let q = 0; q < 3; q++) N[k][q] += g[q]; } N = N.map(norm); } else N = S.v.map((p) => norm([p[0] / rx, p[1] / ry, p[2] / rz]));
      for (const f of S.f) this.raw(v[f[0]], v[f[1]], v[f[2]], N[f[0]], N[f[1]], N[f[2]], ink);
      return this;
    }
    /** Convex shell around some points: how the frogs are folded. */
    hull(pts, col, kind = 0, shade) {
      const n = pts.length, mid = [0, 1, 2].map((k) => pts.reduce((s, p) => s + p[k], 0) / n);
      const q = pts.map((p, i) => [p[0] + ((i * 37) % 11) * 1e-4, p[1] + ((i * 53) % 13) * 1e-4, p[2] + ((i * 71) % 7) * 1e-4]);
      for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) for (let c = b + 1; c < n; c++) {
        const m = cross(sub(q[b], q[a]), sub(q[c], q[a])); let s = 0, ok = true;
        for (let d = 0; d < n && ok; d++) if (d !== a && d !== b && d !== c) { const t = dot(m, sub(q[d], q[a])); if (s === 0) s = Math.sign(t); else if (t * s < 0) ok = false; }
        if (ok) { let cc = col; if (shade) { const nn = norm(m), y = Math.abs(nn[1]) * (dot(nn, sub(q[a], mid)) * nn[1] > 0 ? 1 : -1); cc = shade(y, [(q[a][0] + q[b][0] + q[c][0]) / 3, (q[a][1] + q[b][1] + q[c][1]) / 3, (q[a][2] + q[b][2] + q[c][2]) / 3]); } this.tri(q[a], q[b], q[c], cc, kind, mid); }
      }
      return this;
    }
  }
  HO.Mesh = { Build, KIND, MAT, BY_COLOUR, made, sub, dot, cross, norm, rgb };
})(typeof window !== 'undefined' ? window.HO : globalThis.HO);
