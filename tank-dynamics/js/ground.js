/* Tank Dynamics — the ground in 3D.
 *
 * The battle rules keep the ground as a flat mask of cells (terrain.js). This file turns that mask into solid land you
 * can look into: the cells are smoothed into a field, the field is given depth (from z = -5 at the front to z = 10 at
 * the back), and a mesh is pulled over it. The land is cut open at the front, like a slice of cake, so the
 * layers show. What the shells dig away is gone at the front and in the middle; the back wall of the crater stays, bare
 * and brown, so a hole looks like a hole.
 *
 * The mesh comes in 16 m wide pieces. After an explosion only the pieces it touched are made again.
 * No drawing here: `new TD.Ground(terrain, paint)` and then `ground.piece(k)` gives plain lists of numbers.
 */
'use strict';
(function (TD) {
  const { COLS, ROWS, CELL } = TD;
  const S = 0.5;                                   // size of one step of the field, metres
  const X0 = -24, X1 = 184;                        // the land goes on past the edges of the battlefield and slides into the water
  const NX = (X1 - X0) / S + 1, NY = TD.WORLD_H / S + 1;
  const PIECE = 32, PIECES = (NX - 1) / PIECE;
  const NEAR = -5, BACK = 10;
  const ZS = [NEAR - 0.02, NEAR, NEAR + 0.14, NEAR + 0.45, NEAR + 1.1, -2.6, -1.2, 0.4, 1.7, 2.8, 3.9, 5.1, 6.5, 8.2, BACK];
  const INSET = [0, 0.4, 0.2, 0.06];               // the front edge is rounded off
  const NZ = ZS.length, R = 6;                     // how many cells the smoothing reaches
  const KERN = Array.from({ length: R * 2 }, (_, i) => Math.exp(-((i - R + 0.5) ** 2) / 9)), KSUM = KERN.reduce((a, b) => a + b, 0);
  for (let i = 0; i < R * 2; i++) KERN[i] /= KSUM;
  const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x), smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
  const wob = (x, z) => Math.sin(x * 0.37 + z * 0.61) * 0.5 + Math.sin(x * 0.83 - z * 0.97 + 2) * 0.3 + Math.sin(x * 1.9 + z * 1.7) * 0.2;

  /** How much higher or lower the land is at depth z than where the tanks drive. Flat around the tanks, lower in front, rolling behind. */
  function rise(x, z) {
    const f = smooth(-1.6, NEAR, z), b = smooth(1.6, BACK, z);
    return f * (-0.55 + 0.22 * wob(x, z)) + b * (0.9 + 1.5 * wob(x * 0.55, z));
  }

  class Ground {
    /** paint(x, y, z, info) gives {c: [r, g, b, glow], m: material, rough, metal}; see places.js. */
    constructor(terrain, paint, tufts) {
      this.t = terrain; this.paint = paint; this.tufts = tufts || null;
      this.f = new Float32Array(NX * NY); this.f0 = null; this.side = new Float32Array(NX);
      for (let i = 0; i < NX; i++) { const x = X0 + i * S, d = x < 0 ? -x : x > TD.WORLD_W ? x - TD.WORLD_W : 0; this.side[i] = d ? d * d * 0.05 + d * 0.25 + Math.sin(d * 0.9) * 0.5 * Math.min(1, d) : 0; }
      this.blur(0, NX - 1, 0, NY - 1);
      this.f0 = this.f.slice();
      this.h0 = new Float32Array(NX); // where the top was before anyone dug
      for (let i = 0; i < NX; i++) this.h0[i] = this.topOf(this.f0, i);
      this.stale = new Set(); for (let k = 0; k < PIECES; k++) this.stale.add(k);
      this.rows = new Float32Array(0);
    }
    /** Smooths the cells into the field, for the steps i0..i1 across and j0..j1 up. */
    blur(i0, i1, j0, j1) {
      const { cells } = this.t, k = Math.round(S / CELL), c0 = Math.max(0, j0 * k - R), c1 = Math.min(ROWS - 1, j1 * k + R), row = new Float32Array(ROWS + 2 * R);
      for (let i = i0; i <= i1; i++) {
        const x = X0 + i * S, c = Math.round(x / CELL), drop = Math.round(this.side[i] / CELL);
        for (let r = c0; r <= c1; r++) {
          let s = 0; const rr = r + drop; if (rr < ROWS) for (let a = 0; a < 2 * R; a++) { let cx = c + a - R; cx = cx < 0 ? 0 : cx >= COLS ? COLS - 1 : cx; if (cells[rr * COLS + cx]) s += KERN[a]; }
          row[r] = s;
        }
        for (let j = j0; j <= j1; j++) { let s = 0; const cj = j * k; for (let b = 0; b < 2 * R; b++) { let r = cj + b - R; if (r < 0) r = 0; if (r < ROWS) s += row[r] * KERN[b]; } this.f[j * NX + i] = s - 0.5; }
      }
    }
    topOf(f, i) { for (let j = NY - 1; j > 0; j--) { const a = f[(j - 1) * NX + i], b = f[j * NX + i]; if (a > 0 && b <= 0) return (j - 1 + a / (a - b)) * S; } return f[(NY - 1) * NX + i] > 0 ? TD.WORLD_H : 0; }
    at(f, x, y) { const u = clamp((x - X0) / S, 0, NX - 1.001), v = clamp(y / S, 0, NY - 1.001), i = u | 0, j = v | 0, a = u - i, b = v - j, o = j * NX + i; return (f[o] * (1 - a) + f[o + 1] * a) * (1 - b) + (f[o + NX] * (1 - a) + f[o + NX + 1] * a) * b; }
    /** The top of the land before the battle, at depth z. */
    first(x, z = 0) { const u = clamp((x - X0) / S, 0, NX - 1.001), i = u | 0; return this.h0[i] + (this.h0[i + 1] - this.h0[i]) * (u - i) + rise(x, z); }
    /** Is the first surface still there at x? 1 yes, 0 dug away. */
    whole(x, z = 0) { const y = this.first(x, 0) - 0.3; return z > 3.4 ? 1 : this.at(this.f, x, y) > -0.05 ? 1 : 0; }

    /** Looks at what changed in the mask since last time. */
    refresh() {
      const d = this.t.dirty; if (!d) return false; this.t.dirty = null;
      const k = Math.round(S / CELL), o = -X0 / S; let i0 = Math.floor((d.x0 - R) / k) + o, i1 = Math.ceil((d.x1 + R) / k) + o; const j0 = Math.max(0, Math.floor((d.y0 - R) / k)), j1 = Math.min(NY - 1, Math.ceil((d.y1 + R) / k));
      if (d.x0 <= R) i0 = 0; if (d.x1 >= COLS - 1 - R) i1 = NX - 1; i0 = Math.max(0, i0); i1 = Math.min(NX - 1, i1);
      const edge = i0 === 0 || i1 === NX - 1; this.blur(i0, i1, edge ? 0 : j0, j1);
      for (let p = Math.max(0, Math.floor((i0 - 2) / PIECE)); p <= Math.min(PIECES - 1, Math.floor((i1 + 2) / PIECE)); p++) this.stale.add(p);
      return true;
    }

    /** One piece of land, 16 m wide, as lists for gfx.mesh(). */
    piece(p) {
      const i0 = p * PIECE, A = i0 - 2, W = PIECE + 5, G = new Float32Array(W * NY * NZ), f = this.f, f0 = this.f0, xs = new Float32Array(W);
      let jTop = 0;
      for (let a = 0; a < W; a++) xs[a] = X0 + (A + a) * S;
      for (let k = 1; k < NZ; k++) {
        const z = ZS[k], inset = INSET[k] || 0, deep = z > 1.6;
        for (let a = 0; a < W; a++) {
          const gi = clamp(A + a, 0, NX - 1), x = xs[a], up = rise(x, z) / S, w = deep ? wob(x * 1.3 + 5, z * 0.4) : 0, h = this.h0[gi];
          for (let j = 0; j < NY; j++) {
            const v = clamp(j - up, 0, NY - 1.001), q = v | 0, b = v - q, o = q * NX + gi; let g = f[o] * (1 - b) + f[o + NX] * b;
            if (deep) { const y = j * S, wall = clamp(5 + 0.75 * w + 0.45 * Math.sin(y * 1.1 + x * 0.5) - 0.34 * Math.max(0, h - y), 2.4, 6.4), t = smooth(wall - 1.3, wall + 1.1, z); if (t > 0) { const g0 = f0[o] * (1 - b) + f0[o + NX] * b; g += (Math.max(g, g0) - g) * t; } }
            g -= inset; if (g > 0 && j > jTop) jTop = j; G[(k * NY + j) * W + a] = g;
          }
        }
      }
      for (let i = 0; i < W * NY; i++) G[i] = -0.5; // in front of the cut there is only air
      jTop = Math.min(NY - 2, jTop + 1);
      const pos = [], nor = [], col = [], mat = [], idx = [], id = (a, j, k) => (k * NY + j) * W + a, cell = new Int32Array(W * NY * NZ).fill(-1), P = [], N = [];
      const point = (a, j, k) => { // one point in every cell the surface goes through
        const o = id(a, j, k); if (cell[o] >= 0) return cell[o]; let x = 0, y = 0, z = 0, n = 0; const dz = ZS[k + 1] - ZS[k];
        for (let e = 0; e < 4; e++) {
          const u = e & 1, v = e >> 1; let g = G[id(a, j + u, k + v)], h = G[id(a + 1, j + u, k + v)]; if (g > 0 !== h > 0) { x += g / (g - h); y += u; z += v; n++; }
          g = G[id(a + u, j, k + v)]; h = G[id(a + u, j + 1, k + v)]; if (g > 0 !== h > 0) { y += g / (g - h); x += u; z += v; n++; }
          g = G[id(a + u, j + v, k)]; h = G[id(a + u, j + v, k + 1)]; if (g > 0 !== h > 0) { z += g / (g - h); x += u; y += v; n++; }
        }
        n = n || 1; const c = P.length / 3; P.push(xs[a] + x / n * S, (j + y / n) * S, ZS[k] + z / n * dz); N.push(0, 0, 0); return (cell[o] = c);
      };
      const quads = [], quad = (a, b, c, d, flip, own) => {
        if (flip) { const t = b; b = d; d = t; } const ax = P[c * 3] - P[a * 3], ay = P[c * 3 + 1] - P[a * 3 + 1], az = P[c * 3 + 2] - P[a * 3 + 2], bx = P[d * 3] - P[b * 3], by = P[d * 3 + 1] - P[b * 3 + 1], bz = P[d * 3 + 2] - P[b * 3 + 2];
        const nx = ay * bz - az * by, ny = az * bx - ax * bz, nz = ax * by - ay * bx; for (const q of [a, b, c, d]) { N[q * 3] += nx; N[q * 3 + 1] += ny; N[q * 3 + 2] += nz; } if (own) quads.push(a, b, c, d, nx, ny, nz);
      };
      for (let k = 0; k < NZ - 1; k++) for (let j = 1; j <= jTop; j++) for (let a = 1; a < W - 1; a++) {
        const s = G[id(a, j, k)] > 0, own = a >= 2 && a < 2 + PIECE;
        if (k > 0) {
          if (a < W - 2 && s !== G[id(a + 1, j, k)] > 0) quad(point(a, j - 1, k - 1), point(a, j, k - 1), point(a, j, k), point(a, j - 1, k), !s, own);
          if (s !== G[id(a, j + 1, k)] > 0) quad(point(a - 1, j, k - 1), point(a - 1, j, k), point(a, j, k), point(a, j, k - 1), !s, own);
        }
        if (s !== G[id(a, j, k + 1)] > 0) quad(point(a - 1, j - 1, k), point(a, j - 1, k), point(a, j, k), point(a - 1, j, k), !s, own);
      }
      const seen = new Map(), info = { up: 0, fresh: 0, deep: 0, front: false, kind: 1, nx: 0, ny: 0, nz: 0, cls: 0 }, { cells } = this.t;
      for (let i = 0; i < N.length; i += 3) { const l = Math.hypot(N[i], N[i + 1], N[i + 2]) || 1; N[i] /= l; N[i + 1] /= l; N[i + 2] /= l; }
      const vert = (q, cls) => {
        const key = q * 4 + cls, had = seen.get(key); if (had !== undefined) return had; const x = P[q * 3], y = P[q * 3 + 1], z = P[q * 3 + 2], y1 = y - rise(x, z);
        info.nx = N[q * 3]; info.ny = N[q * 3 + 1]; info.nz = N[q * 3 + 2]; info.up = info.ny; info.fresh = clamp(this.at(f0, x, y1) * 2.4); info.deep = this.first(x, z) - y; info.front = z < NEAR + 0.3; info.cls = cls;
        const cx = clamp(Math.floor((x - info.nx * 0.4) / CELL), 0, COLS - 1), cy = clamp(Math.floor((y1 - info.ny * 0.4) / CELL), 0, ROWS - 1); info.kind = cells[cy * COLS + cx] || 1;
        const o = this.paint(x, y, z, info), i = pos.length / 3; pos.push(x, y, z); nor.push(info.nx, info.ny, info.nz); col.push(o.c[0], o.c[1], o.c[2], o.c[3] || 0); mat.push(o.m, o.rough, o.metal || 0, o.ao ?? 1); seen.set(key, i); return i;
      };
      for (let q = 0; q < quads.length; q += 7) {
        const [a, b, c, d, nx, ny, nz] = quads.slice(q, q + 7), l = Math.hypot(nx, ny, nz) || 1, mx = (P[a * 3] + P[c * 3]) / 2, my = (P[a * 3 + 1] + P[c * 3 + 1]) / 2, mz = (P[a * 3 + 2] + P[c * 3 + 2]) / 2, y1 = my - rise(mx, mz);
        const cx = clamp(Math.floor((mx - nx / l * 0.4) / CELL), 0, COLS - 1), cy = clamp(Math.floor((y1 - ny / l * 0.4) / CELL), 0, ROWS - 1), goo = cells[cy * COLS + cx] === 3 && mz < 3.5;
        const cls = goo ? 2 : ny / l > (mz > 3.4 ? 0.08 : 0.42) && mz > NEAR + 0.05 && this.at(f0, mx, y1) < (mz > 1.6 ? 0.44 : 0.2) ? 1 : 0; // 1 the first surface (grass, snow, frosting), 0 cut or dug ground, 2 goo
        const A1 = vert(a, cls), B1 = vert(b, cls), C1 = vert(c, cls), D1 = vert(d, cls); idx.push(A1, B1, C1, A1, C1, D1);
      }
      const d = { pos, nor, col, mat, idx };
      if (this.tufts) this.tufts(this, d, X0 + i0 * S, X0 + (i0 + PIECE) * S, p);
      return d;
    }
  }
  Object.assign(Ground, { S, X0, X1, NEAR, BACK, PIECES, WIDE: PIECE * S, rise });
  TD.Ground = Ground;
})(globalThis.TD);
