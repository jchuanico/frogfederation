/* Frog Knight: paints pixel sprites. A figure is a handful of soft shapes (balls, limbs, boxes, cones) in a small 3D space;
 * this turns them into dots with a colour, a direction (so real light can fall on them) and a dark outline.
 * Space: x to the right, y towards you, z up. One unit is one dot. Figures look towards y (south). */
'use strict';
(function (FK) {
  /* ---------------- colours ---------------- */
  const hex = (c) => (typeof c === 'string' ? [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)) : c), mix = (a, b, t) => a.map((x, i) => x + (b[i] - x) * t), ramps = new Map();
  /** Five shades: shadows lean to violet, lights to warm yellow. */
  const ramp = (c) => { const k = String(c); if (!ramps.has(k)) { const b = hex(c); ramps.set(k, [mix(mix(b, [0, 0, 0], 0.55), [38, 18, 74], 0.35), mix(mix(b, [0, 0, 0], 0.26), [52, 32, 104], 0.2), b, mix(b, [255, 246, 205], 0.24), mix(b, [255, 252, 228], 0.5)]); } return ramps.get(k); };
  const norm = (v) => { const l = Math.hypot(...v) || 1; return v.map((x) => x / l); };
  const rotM = ([x = 0, y = 0, z = 0]) => { const [a, b, c] = [x, y, z].map(Math.cos), [d, e, f] = [x, y, z].map(Math.sin); return [[b * c, d * e * c - a * f, a * e * c + d * f], [b * f, d * e * f + a * c, a * e * f - d * c], [-e, d * b, a * b]]; };
  const ap = (m, v) => [m[0][0] * v[0] + m[0][1] * v[1] + m[0][2] * v[2], m[1][0] * v[0] + m[1][1] * v[1] + m[1][2] * v[2], m[2][0] * v[0] + m[2][1] * v[1] + m[2][2] * v[2]], mul = (a, b) => a.map((r) => [0, 1, 2].map((j) => r[0] * b[0][j] + r[1] * b[1][j] + r[2] * b[2][j]));

  /** Collects shapes. push/pop move and turn everything that follows, like joints of a puppet. floor: nothing below this height is painted (the sea). */
  class Model {
    constructor() { this.p = []; this.m = [[1, 0, 0], [0, 1, 0], [0, 0, 1]]; this.o = [0, 0, 0]; this.st = []; this.g = 0; }
    push(o = [0, 0, 0], r, s) { this.st.push([this.m, this.o]); this.o = this.at(o); if (r) this.m = mul(this.m, rotM(r)); if (s) this.m = this.m.map((q) => q.map((x) => x * s)); return this; }
    pop() { [this.m, this.o] = this.st.pop(); return this; }
    at(v) { const q = ap(this.m, v); return [q[0] + this.o[0], q[1] + this.o[1], q[2] + this.o[2]]; }
    group() { this.g++; return this; }
    add(k, c, r, col, o = {}) { const R = typeof r === 'number' ? [r, r, r] : r; this.p.push({ k, c: this.at(c), m: o.rot ? mul(this.m, rotM(o.rot)) : this.m, r: R, col, g: o.g ?? this.g, ...o }); return this; }
    ball(c, r, col, o) { return this.add(0, c, r, col, o); } box(c, r, col, o) { return this.add(1, c, r, col, o); }
    /** A drum or cone: r [x, y, half height]; top: how wide the top is compared with the bottom. */
    drum(c, r, col, o) { return this.add(2, c, r, col, { top: 1, ...o }); }
    /** A tapering limb from a to b. */
    limb(a, b, ra, rb, col, o) { const l = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]), n = Math.max(1, Math.ceil(l / Math.max(0.7, Math.min(ra, rb) * 0.6))); for (let i = 0; i <= n; i++) { const t = i / n; this.ball(a.map((x, j) => x + (b[j] - x) * t), ra + (rb - ra) * t, col, o); } return this; }
    /** A curved line through points. */
    rope(pts, ra, rb, col, o) { const n = 16, P = (t) => { const s = t * (pts.length - 1), i = Math.min(pts.length - 2, Math.floor(s)), f = s - i, a = pts[Math.max(0, i - 1)], b = pts[i], c = pts[i + 1], d = pts[Math.min(pts.length - 1, i + 2)]; return [0, 1, 2].map((j) => 0.5 * (2 * b[j] + (c[j] - a[j]) * f + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * f * f + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * f * f * f)); }; let l = P(0); for (let i = 1; i <= n; i++) { const q = P(i / n); this.limb(l, q, ra + (rb - ra) * (i - 1) / n, ra + (rb - ra) * i / n, col, o); l = q; } return this; }
    /** A flat sheet with three corners and sharp edges: paper. tex gets how near each corner a dot is. */
    tri(a, b, c, col, o) { const v = [a, b, c].map((q) => this.at(q)); this.p.push({ k: 3, v, c: [0, 1, 2].map((j) => (v[0][j] + v[1][j] + v[2][j]) / 3), col, g: this.g, ...o }); return this; }
    /** Dots painted straight onto the picture at a place in space: rows of letters, each a colour. */
    stamp(c, rows, cols, o = {}) { this.p.push({ k: 9, c: this.at(c), rows, cols, face: o.face ? ap(this.m, o.face) : null, ...o }); return this; }
  }

  /**
   * Turns shapes into a picture. o: { w, h, foot: dots from the bottom to the ground line, yaw, pitch, scale, outline }
   * Gives { w, h, foot, col: RGBA (alpha: 0 nothing, 255 solid; glow is in nor's alpha), nor: direction + glow }.
   */
  function render(model, o) {
    const w = o.w, h = o.h, n = w * h, foot = o.foot ?? 3, S = o.scale || 1, P = o.pitch ?? 0.36, cp = Math.cos(P), sp = Math.sin(P), yw = o.yaw || 0, cy = Math.cos(yw), sy = Math.sin(yw), cx = (o.cx ?? w / 2), Z = new Float32Array(n).fill(-1e9), G = new Int16Array(n).fill(-1), C = new Float32Array(n * 3), N = new Float32Array(n * 3), L = new Float32Array(n), E = new Float32Array(n), RA = new Array(n), turn = (v) => [v[0] * cy + v[1] * sy, -v[0] * sy + v[1] * cy, v[2]];
    const R = [1, 0, 0], U = [0, -sp, cp], T = [0, cp, sp], stamps = []; const jit = (x, y) => { let q = Math.imul(x + 311, 374761393) ^ Math.imul(y + 97, 668265263); q = Math.imul(q ^ (q >>> 13), 1274126177); return ((q ^ (q >>> 16)) >>> 0) / 4294967296; };
    model.p.forEach((p, id) => {
      if (p.k === 3) {
        const [a, b, c] = p.v.map((q) => { const k = turn(q).map((x) => x * S); return [k[0] + cx, h - foot - (k[1] * U[1] + k[2] * U[2]), k[1] * T[1] + k[2] * T[2]]; }), A = turn(p.v[0]), B = turn(p.v[1]), D = turn(p.v[2]), e = B.map((x, j) => x - A[j]), f = D.map((x, j) => x - A[j]), ar = (b[0] - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (b[1] - a[1]); if (Math.abs(ar) < 0.4) return;
        let nw = norm([e[1] * f[2] - e[2] * f[1], e[2] * f[0] - e[0] * f[2], e[0] * f[1] - e[1] * f[0]]); if (nw[1] * T[1] + nw[2] * T[2] < 0) nw = nw.map((x) => -x); const rp = ramp(p.col), pad = 0.35 / Math.sqrt(Math.abs(ar));
        for (let y = Math.max(0, Math.floor(Math.min(a[1], b[1], c[1]))); y <= Math.min(h - 1, Math.ceil(Math.max(a[1], b[1], c[1]))); y++) for (let x = Math.max(0, Math.floor(Math.min(a[0], b[0], c[0]))); x <= Math.min(w - 1, Math.ceil(Math.max(a[0], b[0], c[0]))); x++) {
          const X = x + 0.5, Y = y + 0.5, k1 = ((X - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (Y - a[1])) / ar, k2 = ((b[0] - a[0]) * (Y - a[1]) - (X - a[0]) * (b[1] - a[1])) / ar, k0 = 1 - k1 - k2; if (k0 < -pad || k1 < -pad || k2 < -pad) continue; const z = a[2] * k0 + b[2] * k1 + c[2] * k2, i = y * w + x; if (z <= Z[i]) continue;
          let col = rp, em = p.glow || 0, sh = 0; if (p.tex) { const m = p.tex([k0, k1, k2], nw, x, y); if (m !== undefined && m !== null) { if (typeof m === 'number') sh = m; else if (m.skip) continue; else { col = ramp(m.col || m); if (m.glow !== undefined) em = m.glow; } } }
          Z[i] = z; G[i] = p.g; N[i * 3] = nw[0]; N[i * 3 + 1] = nw[1]; N[i * 3 + 2] = nw[2]; E[i] = em; L[i] = sh + (p.lift || 0); RA[i] = col;
        }
        return;
      }
      const c = turn(p.c).map((x) => x * S), u0 = c[0], v0 = c[1] * U[1] + c[2] * U[2], t0 = c[1] * T[1] + c[2] * T[2]; if (p.k === 9) { stamps.push([p, u0, v0, t0]); return; }
      const ax = [0, 1, 2].map((j) => turn([p.m[0][j], p.m[1][j], p.m[2][j]])), sc = ax.map((a) => Math.hypot(...a) || 1), A = ax.map((a, j) => a.map((x) => x / sc[j])), r = p.r.map((x, j) => Math.max(0.35, x * sc[j] * S)); // local axes and sizes in turned space
      const qu = A.map((a, j) => a[0] / r[j]), qv = A.map((a, j) => (a[1] * U[1] + a[2] * U[2]) / r[j]), qt = A.map((a, j) => (a[1] * T[1] + a[2] * T[2]) / r[j]); const ext = p.k === 0 ? 1 : 1.0; const eu = p.k === 0 ? Math.hypot(...A.map((a, j) => a[0] * r[j])) : A.reduce((s, a, j) => s + Math.abs(a[0] * r[j]), 0) * ext, ev = p.k === 0 ? Math.hypot(...A.map((a, j) => (a[1] * U[1] + a[2] * U[2]) * r[j])) : A.reduce((s, a, j) => s + Math.abs((a[1] * U[1] + a[2] * U[2]) * r[j]), 0), fz = (p.fuzz || 0) * S;
      const x0 = Math.max(0, Math.floor(cx + u0 - eu - fz)), x1 = Math.min(w - 1, Math.ceil(cx + u0 + eu + fz)), y0 = Math.max(0, Math.floor(h - foot - v0 - ev - fz)), y1 = Math.min(h - 1, Math.ceil(h - foot - v0 + ev + fz)), rp = ramp(p.col), top = p.top ?? 1;
      for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
        let u = x + 0.5 - cx - u0, v = h - foot - y - 0.5 - v0; if (fz) { u += (jit(x, y + id * 7) - 0.5) * 2 * fz; v += (jit(x + 57, y + id * 3) - 0.5) * 2 * fz; } const a = [qu[0] * u + qv[0] * v, qu[1] * u + qv[1] * v, qu[2] * u + qv[2] * v]; let t = -1e9, ln = null, q = null;
        if (p.k === 0) { const aa = qt[0] ** 2 + qt[1] ** 2 + qt[2] ** 2, b = a[0] * qt[0] + a[1] * qt[1] + a[2] * qt[2], cc = a[0] ** 2 + a[1] ** 2 + a[2] ** 2 - 1, d = b * b - aa * cc; if (d < 0) continue; const s = Math.sqrt(d); for (const tt of [(-b + s) / aa, (-b - s) / aa]) { const k = [a[0] + qt[0] * tt, a[1] + qt[1] * tt, a[2] + qt[2] * tt]; if (p.clip && k[0] * p.clip[0] + k[1] * p.clip[1] + k[2] * p.clip[2] > p.clip[3]) continue; t = tt; q = k; const f = tt < -b / aa ? -1 : 1; ln = [k[0] / r[0] * f, k[1] / r[1] * f, k[2] / r[2] * f]; break; } if (!q) continue; }
        else if (p.k === 1) { let lo = -1e9, hi = 1e9, ax2 = 0, sg = 1, miss = false; for (let j = 0; j < 3; j++) { if (Math.abs(qt[j]) < 1e-6) { if (Math.abs(a[j]) > 1) miss = true; continue; } const m1 = (-1 - a[j]) / qt[j], m2 = (1 - a[j]) / qt[j], far = Math.max(m1, m2), nr = Math.min(m1, m2); if (far < hi) { hi = far; ax2 = j; sg = m2 > m1 ? 1 : -1; } if (nr > lo) lo = nr; } if (miss || lo > hi) continue; t = hi; q = a.map((k, j) => k + qt[j] * t); ln = [0, 0, 0]; ln[ax2] = sg; if (p.soft) { ln = q.map((k, j) => ln[j] + k * Math.abs(k) ** 3 * p.soft); } }
        else { const kk = (top - 1) / 2, m0 = (top + 1) / 2; const w0 = m0 + kk * a[2], w1 = kk * qt[2], aa = qt[0] ** 2 + qt[1] ** 2 - w1 * w1, b = a[0] * qt[0] + a[1] * qt[1] - w0 * w1, cc = a[0] ** 2 + a[1] ** 2 - w0 * w0; const hit = []; if (Math.abs(aa) > 1e-9) { const d = b * b - aa * cc; if (d >= 0) { const s = Math.sqrt(d); for (const tt of [(-b + s) / aa, (-b - s) / aa]) { const z = a[2] + qt[2] * tt; if (Math.abs(z) <= 1 && m0 + kk * z >= 0) { const k = [a[0] + qt[0] * tt, a[1] + qt[1] * tt, z]; hit.push([tt, k, [k[0] / r[0], k[1] / r[1], -kk * Math.hypot(k[0], k[1]) / r[2]]]); } } } } if (Math.abs(qt[2]) > 1e-6) for (const e of [1, -1]) { const tt = (e - a[2]) / qt[2], k = [a[0] + qt[0] * tt, a[1] + qt[1] * tt, e], rad = m0 + kk * e; if (k[0] ** 2 + k[1] ** 2 <= rad * rad) hit.push([tt, k, [0, 0, e]]); } if (!hit.length) continue; const b2 = hit.reduce((m, k) => (k[0] > m[0] ? k : m)); [t, q, ln] = b2; }
        const z = t + t0, i = y * w + x; if (z <= Z[i] || (model.floor !== undefined && (v + v0) * U[2] + z * T[2] < model.floor * S)) continue; let nw = norm([0, 1, 2].map((j) => A[0][j] * ln[0] + A[1][j] * ln[1] + A[2][j] * ln[2])); if (nw[1] * T[1] + nw[2] * T[2] < 0) nw = nw.map((k) => -k); if (fz) nw = norm(nw.map((k, j) => k + (jit(x * 3 + j, y * 5 + id) - 0.5) * 0.9));
        let col = rp, em = p.glow || 0, sh = 0; if (p.tex) { const m = p.tex(q, nw, x, y); if (m !== undefined && m !== null) { if (typeof m === 'number') sh = m; else if (m.skip) continue; else { col = ramp(m.col || m); if (m.glow !== undefined) em = m.glow; } } }
        Z[i] = z; G[i] = p.g; N[i * 3] = nw[0]; N[i * 3 + 1] = nw[1]; N[i * 3 + 2] = nw[2]; E[i] = em; L[i] = sh + (p.lift || 0); RA[i] = col;
      }
    });
    const out = { w, h, foot, col: new Uint8Array(n * 4), nor: new Uint8Array(n * 4) }, K = norm([-0.5, 0.42, 0.76]);
    for (let i = 0; i < n; i++) if (Z[i] > -1e8) { const l = N[i * 3] * K[0] + N[i * 3 + 1] * K[1] + N[i * 3 + 2] * K[2] + L[i], x = i % w, y = (i / w) | 0, d = ((x + y) & 1) * 0.07; const s = l + d < -0.18 ? 0 : l + d < 0.26 ? 1 : l + d < 0.76 ? 2 : l + d < 0.965 ? 3 : 4; let c = RA[i][E[i] > 0.5 ? Math.max(2, s) : s]; /* a line where one part passes in front of another */ if (E[i] < 0.5) for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const u = x + dx, v = y + dy; if (u < 0 || v < 0 || u >= w || v >= h) continue; const j = v * w + u; if (Z[j] > -1e8 && G[j] !== G[i] && Z[j] - Z[i] > 1.6 * S) { c = mix(RA[i][0], [20, 12, 40], 0.25); break; } } out.col.set([c[0], c[1], c[2], 255], i * 4); }
    for (const [p, u0, v0, t0] of stamps) { const X = Math.round(cx + u0), Y = Math.round(h - foot - v0); if (p.face) { const f = turn(p.face); if (f[1] * T[1] + f[2] * T[2] < (p.min ?? 0.25)) continue; } const zz = X >= 0 && Y >= 0 && X < w && Y < h ? Z[Y * w + X] : 1e9; if (!p.over && zz > t0 + (p.deep ?? 2.5) * S) continue; const W = p.rows[0].length, H = p.rows.length, k = p.big ? S : 1; for (let y = 0; y < H * k; y++) for (let x = 0; x < W * k; x++) { const c = p.cols[p.rows[(y / k) | 0][(x / k) | 0]]; if (!c) continue; const a = X - Math.floor(W * k / 2) + x, b = Y - Math.floor(H * k / 2) + y; if (a < 0 || b < 0 || a >= w || b >= h) continue; const i = b * w + a; if (Z[i] < -1e8 && !p.free) continue; const cc = hex(c); out.col.set([cc[0], cc[1], cc[2], 255], i * 4); if (Z[i] < -1e8) { Z[i] = t0; N[i * 3 + 1] = 0.7; N[i * 3 + 2] = 0.7; RA[i] = ramp(c); } if (p.glow !== undefined) E[i] = p.glow; } }
    for (let i = 0; i < n; i++) if (out.col[i * 4 + 3]) out.nor.set([N[i * 3] * 127 + 128, N[i * 3 + 1] * 127 + 128, N[i * 3 + 2] * 127 + 128, FK.clamp(E[i], 0, 1) * 255], i * 4);
    if (o.outline !== false) { const add = []; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = y * w + x; if (out.col[i * 4 + 3]) continue; let b = -1, bz = -1e9; for (const [dx, dy] of [[0, 1], [1, 0], [-1, 0], [0, -1]]) { const u = x + dx, v = y + dy; if (u < 0 || v < 0 || u >= w || v >= h) continue; const j = v * w + u; if (out.col[j * 4 + 3] && Z[j] > bz && E[j] < 0.8) { bz = Z[j]; b = j; } } if (b >= 0) add.push([i, mix(RA[b][0], [16, 9, 32], 0.55), b]); } for (const [i, c, b] of add) { out.col.set([c[0], c[1], c[2], 255], i * 4); out.nor.set(out.nor.subarray(b * 4, b * 4 + 3), i * 4); out.nor[i * 4 + 3] = 0; } }
    return out;
  }
  FK.Pix = { Model, render, ramp, hex, mix, norm };
})(globalThis.FK);
