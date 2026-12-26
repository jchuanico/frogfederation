/* War of the Warts: digital clay. A creature is described as soft blobs that melt into each other (a distance field),
 * then turned into a smooth mesh, with colour, soft shade in the folds, and a share of each joint for every point.
 *   const s = new WW.Sculpt(); s.blob('head', x,y,z, rx,ry,rz, {c, k}); s.limb('arm', from, to, r1, r2, {c}); s.cut(...); s.eye(...); s.mesh(80)
 * Colours: [red, green, blue, glow]. m = material number (WW.MAT), k = how softly it melts into its neighbours. */
'use strict';
(function (WW) {
  const { V, clamp, rng } = WW, { sqrt, min, max, abs, floor, ceil, exp, hypot } = Math;
  /** Materials. The numbers are used by the shaders in gl.js. */
  WW.MAT = { paint: 0, skin: 1, metal: 2, road: 3, wall: 4, glass: 5, stone: 6, leaf: 7, water: 8, slime: 9, flesh: 10, eye: 11, chitin: 12, grass: 13, falls: 14, screen: 15 };

  const rot = (r) => { const m = WW.M.make(0, 0, 0, r[1], r[0], r[2]); return [m[0], m[4], m[8], m[1], m[5], m[9], m[2], m[6], m[10]]; }; // turned over: from the world into the blob
  class Sculpt {
    constructor(bones) { this.list = []; this.paints = []; this.hard = []; this.bones = bones || ['root']; this.mirror = false; this.rnd = rng(7); }
    bone(n) { const i = this.bones.indexOf(n); if (i < 0) throw new Error('no joint called ' + n); return i; }
    /** Everything made inside fn is made on both sides. Joints that end in L get their R twin. */
    both(fn) { fn.call(this, 1); this.mirror = true; fn.call(this, -1); this.mirror = false; return this; }
    side(b) { return this.bone(this.mirror ? b.replace(/L$/, 'R') : b); }
    add(p, o, list = this.list) { const f = this.mirror ? -1 : 1; p.bone = typeof p.bone === 'string' ? this.side(p.bone) : p.bone; if (f < 0) { p.x = -p.x; if (p.b) p.b = [-p.b[0], p.b[1], p.b[2]]; } p.c = o.c || [0.3, 0.4, 0.3, 0]; p.m = o.m ?? 1; p.rough = o.rough ?? 0.45; p.metal = o.metal ?? 0; p.k = o.k ?? 0.12; if (o.rot) p.rot = rot(f < 0 ? [o.rot[0], -o.rot[1], -o.rot[2]] : o.rot); list.push(p); return this; }
    blob(bone, x, y, z, rx, ry = rx, rz = rx, o = {}) { if (typeof ry === 'object') { o = ry; ry = rx; rz = rx; } return this.add({ t: 0, bone, x, y, z, rx, ry, rz, R: max(rx, ry, rz) }, o); }
    limb(bone, a, b, r1, r2, o = {}) { return this.add({ t: 1, bone, x: a[0], y: a[1], z: a[2], b: b.slice(), r1, r2, R: hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]) + max(r1, r2) }, o); }
    /** Hollows out what is there so far: a mouth, a nostril. Its colour paints the inside. */
    cut(bone, x, y, z, rx, ry, rz, o = {}) { return this.add({ t: 0, cut: true, bone, x, y, z, rx, ry, rz, R: max(rx, ry, rz) }, { m: 10, k: 0.05, ...o }); }
    /** Only colour: a pale belly, a stripe, a glowing patch. */
    paint(x, y, z, r, c, soft = 0.4) { this.paints.push({ x: this.mirror ? -x : x, y, z, r, c, soft }); return this; }
    /** Bumps on the skin, thrown at random directions from a point onto the surface around it. */
    warts(bone, x, y, z, reach, n, r1, r2, o = {}, face = null) {
            for (let i = 0, made = 0; made < n && i < n * 12; i++) {
        const d = V.norm([this.rnd() * 2 - 1, this.rnd() * 2 - 1, this.rnd() * 2 - 1]); if (face && V.dot(d, face) < (o.spread ?? 0.1)) continue;
        let k = reach; const p = [x, y, z]; for (let s = 0; s < 40 && k > 0; s++) { const q = V.mad(p, d, k), f = this.dist(q[0], q[1], q[2]); if (f < r1 * 0.3) break; k -= max(f * 0.7, r1 * 0.2); }
        if (k <= 0) continue; const q = V.mad(p, d, k), r = r1 + (r2 - r1) * this.rnd() ** 2; made++; this.blob(bone, q[0], q[1], q[2], r, r, r, { k: r * 0.6, ...o });
      }
      return this;
    }
    /* sharp, shiny parts are made exactly instead of from clay */
    eye(bone, x, y, z, r, o = {}) { this.hard.push({ t: 'ball', bone: this.side(bone), p: [this.mirror ? -x : x, y, z], r, look: o.look ? [this.mirror ? -o.look[0] : o.look[0], o.look[1], o.look[2]] : [0, 0, 1], c: o.c || [1, 0.8, 0.1, 0.5], m: o.m ?? 11, rough: o.rough ?? 0.08, n: o.n || 14 }); return this; }
    /** A tooth, claw or horn: a cone along points that ends in a tip. */
    horn(bone, pts, r, o = {}) { const f = this.mirror ? -1 : 1; if (pts.length > 2) { const P = new WW.Path(pts), n = (pts.length - 1) * 3; pts = Array.from({ length: n + 1 }, (_, i) => P.raw(i / 3 > pts.length - 1.001 ? pts.length - 1.001 : i / 3)); } // a smooth bend
      this.hard.push({ t: 'cone', bone: this.side(bone), pts: pts.map((p) => [p[0] * f, p[1], p[2]]), r, c: o.c || [0.85, 0.8, 0.65, 0], tip: o.tip || o.c || [0.85, 0.8, 0.65, 0], m: o.m ?? 0, rough: o.rough ?? 0.3, metal: o.metal ?? 0, n: o.n || 7, end: o.end ?? 0 }); return this; }
    /** Thin skin between fingers, seen from both sides. rows: [{bone, pts}], all with the same number of points. */
    sheet(rows, o = {}) { const f = this.mirror ? -1 : 1; this.hard.push({ t: 'sheet', bone: 0, rows: rows.map((r) => ({ bone: this.side(r.bone), pts: r.pts.map((p) => [p[0] * f, p[1], p[2]]) })), flip: f < 0, c: o.c, edge: o.edge || o.c, m: o.m ?? 1, rough: o.rough ?? 0.3, metal: 0 }); return this; }

    one(p, x, y, z) {
      let a = x - p.x, b = y - p.y, c = z - p.z;
      if (p.t === 0) {
        if (p.rot) { const r = p.rot, u = r[0] * a + r[1] * b + r[2] * c, v = r[3] * a + r[4] * b + r[5] * c; c = r[6] * a + r[7] * b + r[8] * c; a = u; b = v; }
        const u = a / p.rx, v = b / p.ry, w = c / p.rz, k0 = sqrt(u * u + v * v + w * w); if (k0 < 1e-4) return -min(p.rx, p.ry, p.rz);
        const u2 = u / p.rx, v2 = v / p.ry, w2 = w / p.rz; return k0 * (k0 - 1) / sqrt(u2 * u2 + v2 * v2 + w2 * w2);
      }
      const dx = p.b[0] - p.x, dy = p.b[1] - p.y, dz = p.b[2] - p.z, h = clamp((a * dx + b * dy + c * dz) / (dx * dx + dy * dy + dz * dz || 1)); a -= dx * h; b -= dy * h; c -= dz * h; return sqrt(a * a + b * b + c * c) - (p.r1 + (p.r2 - p.r1) * h);
    }
    dist(x, y, z) {
      const L = this.near || this.list; let d = 1e3;
      for (let i = 0; i < L.length; i++) { const p = L[i], k = p.k; let e = this.one(p, x, y, z); if (p.cut) { e = -e; const h = k - abs(d - e); d = max(d, e) + (h > 0 ? h * h * 0.25 / k : 0); } else { const h = k - abs(d - e); d = min(d, e) - (h > 0 ? h * h * 0.25 / k : 0); } }
      return d;
    }
    pick(x, y, z, r) { return this.list.filter((p) => { const cx = p.t ? (p.x + p.b[0]) / 2 : p.x, cy = p.t ? (p.y + p.b[1]) / 2 : p.y, cz = p.t ? (p.z + p.b[2]) / 2 : p.z, R = p.t ? (p.R + max(p.r1, p.r2)) / 2 + 0.01 : p.R; return hypot(cx - x, cy - y, cz - z) - R < r + p.k; }); }

    /** size: cells along the longest side. Gives {pos, nor, col, mat, bone, wei, idx}. */
    mesh(size = 64) {
      const lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9];
      for (const p of this.list) if (!p.cut) { const e = p.t ? [[p.x, p.r1], [p.b[0], p.r2]] : null; for (let a = 0; a < 3; a++) { const c = [p.x, p.y, p.z][a]; if (e) { lo[a] = min(lo[a], c - p.r1, p.b[a] - p.r2); hi[a] = max(hi[a], c + p.r1, p.b[a] + p.r2); } else { const r = p.rot ? p.R : [p.rx, p.ry, p.rz][a]; lo[a] = min(lo[a], c - r); hi[a] = max(hi[a], c + r); } } }
      const h = max(hi[0] - lo[0], hi[1] - lo[1], hi[2] - lo[2]) / size, B = 8, n = [0, 1, 2].map((a) => ceil((ceil((hi[a] - lo[a]) / h) + 5) / B) * B + 1), at = (a, i) => lo[a] + (i - 2) * h;
      const nx = n[0], ny = n[1], nz = n[2], G = new Float32Array(nx * ny * nz).fill(9), id = (i, j, k) => i + nx * (j + ny * k), half = h * B * 0.866, live = [];
      this.near = null;
      for (let bk = 0; bk < nz - 1; bk += B) for (let bj = 0; bj < ny - 1; bj += B) for (let bi = 0; bi < nx - 1; bi += B) {
        const cx = at(0, bi + B / 2), cy = at(1, bj + B / 2), cz = at(2, bk + B / 2), near = this.pick(cx, cy, cz, half * 1.05 + h * 2); if (!near.length) continue;
        this.near = near; live.push([bi, bj, bk, near]);
        for (let k = bk; k <= bk + B; k++) for (let j = bj; j <= bj + B; j++) for (let i = bi; i <= bi + B; i++) { const q = id(i, j, k); if (G[q] === 9) G[q] = this.dist(at(0, i), at(1, j), at(2, k)); }
      }
      const pos = [], nor = [], col = [], mat = [], bone = [], wei = [], idx = [], vid = new Map(), e = h * 0.5;
      const point = (x, y, z) => {
        const d0 = this.dist(x, y, z), N = V.norm([this.dist(x + e, y, z) - this.dist(x - e, y, z), this.dist(x, y + e, z) - this.dist(x, y - e, z), this.dist(x, y, z + e) - this.dist(x, y, z - e)]);
        x -= N[0] * d0 * 0.9; y -= N[1] * d0 * 0.9; z -= N[2] * d0 * 0.9;
        const L = this.near, W = new Map(), c = [0, 0, 0, 0]; let sum = 0, rough = 0, metal = 0, best = 1e9, m = 0, cutD = 1e9, cut = null;
        for (const p of L) { const d = this.one(p, x, y, z); if (p.cut) { if (abs(d) < cutD) { cutD = abs(d); cut = p; } continue; } const s = max(p.k * 0.35, h * 0.5), w = exp(-max(d, -s) / s); if (w < 1e-4) continue; sum += w; for (let i = 0; i < 4; i++) c[i] += p.c[i] * w; rough += p.rough * w; metal += p.metal * w; W.set(p.bone, (W.get(p.bone) || 0) + w); if (d < best) { best = d; m = p.m; } }
        sum = sum || 1; for (let i = 0; i < 4; i++) c[i] /= sum; rough /= sum; metal /= sum;
        if (c[3] < 0.14) for (const p of this.paints) { const d = hypot(x - p.x, y - p.y, z - p.z) / p.r, k = 1 - WW.step(1 - p.soft, 1, d); if (k > 0) for (let i = 0; i < 4; i++) c[i] += ((p.c[i] ?? 0) - c[i]) * k; }
        if (cut && cutD < h * 0.9 && best > -h * 1.5 && best < cutD * 0.6 - h * 0.1 === false) { for (let i = 0; i < 4; i++) c[i] = cut.c[i]; m = cut.m; rough = cut.rough; metal = cut.metal; W.clear(); W.set(cut.bone, 1); }
        let ao = 0; for (let i = 1; i < 5; i++) { const r = h * i * i * 0.8; ao += max(0, r - this.dist(x + N[0] * r, y + N[1] * r, z + N[2] * r)) / r * (0.4 / i); }
        const top = [...W].sort((a, b) => b[1] - a[1]).slice(0, 4), all = top.reduce((s, q) => s + q[1], 0) || 1, bw = top.map((q) => Math.round(q[1] / all * 255)); while (top.length < 4) { top.push([0, 0]); bw.push(0); } bw[0] += 255 - bw[0] - bw[1] - bw[2] - bw[3];
        pos.push(x, y, z); nor.push(N[0], N[1], N[2]); col.push(...c); mat.push(m, rough, metal, clamp(1 - ao, 0.12, 1)); bone.push(...top.map((q) => q[0])); wei.push(...bw); return pos.length / 3 - 1;
      };
      const cellOf = (i, j, k) => { // one point inside every cell that the surface passes through
        const q = id(i, j, k), v = vid.get(q); if (v !== undefined) return v; let x = 0, y = 0, z = 0, cnt = 0; const g = (a, b, c) => G[id(i + a, j + b, k + c)];
        const edge = (a0, b0, c0, a1, b1, c1) => { const u = g(a0, b0, c0), w = g(a1, b1, c1); if ((u < 0) === (w < 0)) return; const t = u / (u - w); x += a0 + (a1 - a0) * t; y += b0 + (b1 - b0) * t; z += c0 + (c1 - c0) * t; cnt++; };
        for (let a = 0; a < 2; a++) for (let b = 0; b < 2; b++) { edge(0, a, b, 1, a, b); edge(a, 0, b, a, 1, b); edge(a, b, 0, a, b, 1); }
        const r = cnt ? point(at(0, i) + x / cnt * h, at(1, j) + y / cnt * h, at(2, k) + z / cnt * h) : -1; vid.set(q, r); return r;
      };
      const quad = (a, b, c, d, flip) => { if (a < 0 || b < 0 || c < 0 || d < 0) return; if (flip) idx.push(a, c, b, a, d, c); else idx.push(a, b, c, a, c, d); };
      for (const [bi, bj, bk, near] of live) {
        this.near = near;
        for (let k = max(1, bk); k < bk + B; k++) for (let j = max(1, bj); j < bj + B; j++) for (let i = max(1, bi); i < bi + B; i++) {
          const s = G[id(i, j, k)] < 0; if (i + 1 >= nx || j + 1 >= ny || k + 1 >= nz) continue;
          if (s !== G[id(i + 1, j, k)] < 0) quad(cellOf(i, j - 1, k - 1), cellOf(i, j, k - 1), cellOf(i, j, k), cellOf(i, j - 1, k), !s);
          if (s !== G[id(i, j + 1, k)] < 0) quad(cellOf(i - 1, j, k - 1), cellOf(i - 1, j, k), cellOf(i, j, k), cellOf(i, j, k - 1), !s);
          if (s !== G[id(i, j, k + 1)] < 0) quad(cellOf(i - 1, j - 1, k), cellOf(i, j - 1, k), cellOf(i, j, k), cellOf(i - 1, j, k), !s);
        }
      }
      this.near = null;
      const put = (p, N, c, o, ao = 1) => { pos.push(...p); nor.push(...N); col.push(c[0], c[1], c[2], c[3] || 0); mat.push(o.m, o.rough, o.metal || 0, ao); bone.push(o.bone, 0, 0, 0); wei.push(255, 0, 0, 0); return pos.length / 3 - 1; };
      for (const o of this.hard) {
        if (o.t === 'ball') { // z of the ball looks along o.look; the shader draws the iris there: roughness, metal and shade hold the direction instead
          const z = V.norm(o.look), x = V.norm(V.cross([0, 1, 0], z)), y = V.cross(z, x), R = o.n, S = o.n * 2, first = pos.length / 3;
          for (let i = 0; i <= R; i++) { const a = Math.PI * i / R; for (let j = 0; j <= S; j++) { const b = Math.PI * 2 * j / S, l = [Math.sin(a) * Math.cos(b), Math.sin(a) * Math.sin(b), Math.cos(a)], N = V.add(V.add(V.mul(x, l[0]), V.mul(y, l[1])), V.mul(z, l[2])); put(V.mad(o.p, N, o.r), N, o.c, o.m === 11 ? { ...o, rough: l[1] * 0.5 + 0.5, metal: l[2] * 0.5 + 0.5 } : o, o.m === 11 ? l[0] * 0.5 + 0.5 : 1); } }
          for (let i = 0; i < R; i++) for (let j = 0; j < S; j++) { const a = first + i * (S + 1) + j, b = a + S + 1; idx.push(a, b, a + 1, a + 1, b, b + 1); }
        } else if (o.t === 'sheet') {
          const R = o.rows, n = R[0].pts.length; for (const sd of [1, -1]) { const first = pos.length / 3; R.forEach((r, i) => r.pts.forEach((p, j) => { const a = R[min(R.length - 1, i + 1)].pts[j], b = R[max(0, i - 1)].pts[j], c = r.pts[min(n - 1, j + 1)], d = r.pts[max(0, j - 1)], N = V.mul(V.norm(V.cross(V.sub(a, b), V.sub(c, d))), sd * (o.flip ? 1 : -1)), k = j / (n - 1); put(V.mad(p, N, 0.004), N, [0, 1, 2, 3].map((q) => (o.c[q] || 0) + ((o.edge[q] || 0) - (o.c[q] || 0)) * k * k), { ...o, bone: r.bone }); }));
            for (let i = 0; i < R.length - 1; i++) for (let j = 0; j < n - 1; j++) { const a = first + i * n + j, b = a + n; if ((sd > 0) === !o.flip) idx.push(a, a + 1, b, a + 1, b + 1, b); else idx.push(a, b, a + 1, a + 1, b, b + 1); } }
        } else {
          const P = o.pts, K = o.n, first = pos.length / 3; let up = [0.3, 0.9, 0.31];
          for (let i = 0; i < P.length; i++) { const t = V.norm(V.sub(P[min(P.length - 1, i + 1)], P[max(0, i - 1)])), x = V.norm(V.cross(up, t)), y = V.cross(t, x), k = i / (P.length - 1), r = o.r * (1 - k * (1 - o.end)) + 1e-4; up = y; for (let j = 0; j <= K; j++) { const a = Math.PI * 2 * j / K, N = V.add(V.mul(x, Math.cos(a)), V.mul(y, Math.sin(a))); put(V.mad(P[i], N, r), V.norm(V.mad(N, t, 0.25)), [0, 1, 2, 3].map((q) => (o.c[q] || 0) + ((o.tip[q] || 0) - (o.c[q] || 0)) * k), o, 0.55 + 0.45 * k); } }
          for (let i = 0; i < P.length - 1; i++) for (let j = 0; j < K; j++) { const a = first + i * (K + 1) + j, b = a + K + 1; idx.push(a, a + 1, b, a + 1, b + 1, b); }
        }
      }
      return { pos, nor, col, mat, bone, wei, idx };
    }
  }
  WW.Sculpt = Sculpt;
})(globalThis.WW);
