/* War of the Warts: names, settings and maths shared by every file. No page, no drawing, no sound.
 * World: metres, x right, y up, z forward. Turning: yaw to the right, pitch up, roll to the left.
 * A place ("M") is 12 numbers: three rows of [x-axis y-axis z-axis position]. */
'use strict';
globalThis.WW = globalThis.WW || {};
(function (WW) {
  const { floor, abs, sqrt, min, max, PI } = Math, TAU = PI * 2;

  /* The rules never use Math.sin and friends: their last digit differs between browsers. */
  const sin = (x) => { x -= floor(x / TAU + 0.5) * TAU; if (x > PI / 2) x = PI - x; else if (x < -PI / 2) x = -PI - x; const q = x * x; return x * (1 + q * (-1 / 6 + q * (1 / 120 + q * (-1 / 5040 + q * (1 / 362880 - q / 39916800))))); };
  const cos = (x) => sin(x + PI / 2);
  const atan = (x) => { const a = abs(x), big = a > 1, v = big ? 1 / a : a, half = v > 0.4142135624, w = half ? (v - 1) / (v + 1) : v, q = w * w; let r = w * (1 + q * (-1 / 3 + q * (1 / 5 + q * (-1 / 7 + q * (1 / 9 + q * (-1 / 11 + q / 13)))))); if (half) r += PI / 4; if (big) r = PI / 2 - r; return x < 0 ? -r : r; };
  const atan2 = (y, x) => (x > 0 ? atan(y / x) : x < 0 ? atan(y / x) + (y < 0 ? -PI : PI) : y > 0 ? PI / 2 : y < 0 ? -PI / 2 : 0);

  const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x), lerp = (a, b, t) => a + (b - a) * t;
  const ease = (t) => { t = clamp(t); return t * t * (3 - 2 * t); }, step = (a, b, x) => ease((x - a) / (b - a));
  const bump = (t) => (t <= 0 || t >= 1 ? 0 : 4 * t * (1 - t)); // 0, up to 1 halfway, back to 0
  const turn = (a) => a - floor(a / TAU + 0.5) * TAU; // the same direction, between minus and plus half a turn

  const V = {
    add: (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], sub: (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], mul: (a, s) => [a[0] * s, a[1] * s, a[2] * s],
    mad: (a, b, s) => [a[0] + b[0] * s, a[1] + b[1] * s, a[2] + b[2] * s], dot: (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], len: (a) => sqrt(a[0] * a[0] + a[1] * a[1] + a[2] * a[2]),
    cross: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], norm: (a) => { const l = V.len(a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; },
    lerp: (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t], dist: (a, b) => V.len(V.sub(a, b)),
  };
  const M = {
    /** Yaw, then pitch, then roll, at a position, with one or three sizes. */
    make(x, y, z, yaw = 0, pitch = 0, roll = 0, sx = 1, sy = sx, sz = sx) {
      const cy = cos(yaw), s = sin(yaw), cp = cos(pitch), sp = sin(pitch), cr = cos(roll), sr = sin(roll);
      return [(cy * cr - s * sp * sr) * sx, (-cy * sr - s * sp * cr) * sy, s * cp * sz, x, cp * sr * sx, cp * cr * sy, sp * sz, y, (-s * cr - cy * sp * sr) * sx, (s * sr - cy * sp * cr) * sy, cy * cp * sz, z];
    },
    mul(a, b) {
      const o = new Array(12);
      for (let r = 0; r < 12; r += 4) { const p = a[r], q = a[r + 1], s = a[r + 2]; o[r] = p * b[0] + q * b[4] + s * b[8]; o[r + 1] = p * b[1] + q * b[5] + s * b[9]; o[r + 2] = p * b[2] + q * b[6] + s * b[10]; o[r + 3] = p * b[3] + q * b[7] + s * b[11] + a[r + 3]; }
      return o;
    },
    at: (m, p) => [m[0] * p[0] + m[1] * p[1] + m[2] * p[2] + m[3], m[4] * p[0] + m[5] * p[1] + m[6] * p[2] + m[7], m[8] * p[0] + m[9] * p[1] + m[10] * p[2] + m[11]],
    dir: (m, p) => [m[0] * p[0] + m[1] * p[1] + m[2] * p[2], m[4] * p[0] + m[5] * p[1] + m[6] * p[2], m[8] * p[0] + m[9] * p[1] + m[10] * p[2]],
    /** The other way round, for places without a size: from the world into the place. */
    into: (m, p) => { const x = p[0] - m[3], y = p[1] - m[7], z = p[2] - m[11]; return [m[0] * x + m[4] * y + m[8] * z, m[1] * x + m[5] * y + m[9] * z, m[2] * x + m[6] * y + m[10] * z]; },
    /** Something long (a beam, a tongue): its z runs from a to b. */
    along(a, b, wide = 1) { const d = V.sub(b, a), l = V.len(d) || 1e-6, z = V.mul(d, 1 / l), x = V.norm(V.cross(abs(z[1]) > 0.99 ? [1, 0, 0] : [0, 1, 0], z)), y = V.cross(z, x); return [x[0] * wide, y[0] * wide, d[0], a[0], x[1] * wide, y[1] * wide, d[1], a[1], x[2] * wide, y[2] * wide, d[2], a[2]]; },
  };

  /** Repeatable chance (mulberry32). */
  const rng = (seed) => { let s = seed >>> 0; const f = () => { s = (s + 0x6d2b79f5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; f.range = (a, b) => a + (b - a) * f(); f.pick = (l) => l[floor(f() * l.length)]; return f; };

  /** A smooth road through points, measured in metres. */
  class Path {
    constructor(points, loop = false) {
      this.p = points; this.loop = loop; const n = loop ? points.length : points.length - 1; this.lut = [[0, 0]]; let d = 0, last = this.raw(0);
      for (let i = 1; i <= n * 24; i++) { const u = i / 24, q = this.raw(u); d += V.dist(q, last); last = q; this.lut.push([d, u]); }
      this.length = d;
    }
    raw(u) { const p = this.p, n = p.length, i = floor(u), t = u - i, g = (k) => (this.loop ? p[((k % n) + n) % n] : k < 0 ? V.sub(V.mul(p[0], 2), p[1]) : k >= n ? V.sub(V.mul(p[n - 1], 2), p[n - 2]) : p[k]), a = g(i - 1), b = g(i), c = g(i + 1), d = g(i + 2), o = []; for (let k = 0; k < 3; k++) o.push(0.5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t * t * t)); return o; }
    at(s) { if (this.loop) s -= floor(s / this.length) * this.length; else s = clamp(s, 0, this.length); const l = this.lut; let a = 0, b = l.length - 1; while (b - a > 1) { const m = (a + b) >> 1; if (l[m][0] <= s) a = m; else b = m; } const k = (s - l[a][0]) / ((l[b][0] - l[a][0]) || 1); return this.raw(lerp(l[a][1], l[b][1], k)); }
    yaw(s) { const a = this.at(this.loop ? s - 1.5 : max(0, s - 1.5)), b = this.at(this.loop ? s + 1.5 : min(this.length, s + 1.5)); return atan2(b[0] - a[0], b[2] - a[2]); }
  }

  const KEY = 'ww.settings.v1', DEFAULTS = { music: 0.7, sfx: 1, shake: true, level: 'normal', assist: true, aim: 1 };
  let kept = {}; try { kept = JSON.parse(globalThis.localStorage.getItem(KEY)) || {}; } catch (e) { /* none, or storage is off */ }
  const settings = Object.assign({}, DEFAULTS, kept);
  const saveSettings = () => { try { globalThis.localStorage.setItem(KEY, JSON.stringify(settings)); } catch (e) { /* only for this visit */ } };

  /** How hard it is: h = harm to you, hp = their health, pace = how often they attack, crowd = how many at once, assist = how much the aim helps. */
  const LEVELS = { easy: { name: 'Tadpole', h: 0.55, hp: 0.75, pace: 0.75, crowd: 2, assist: 1.6 }, normal: { name: 'Frog', h: 1, hp: 1, pace: 1, crowd: 3, assist: 1 }, hard: { name: 'Bullfrog', h: 1.45, hp: 1.25, pace: 1.3, crowd: 5, assist: 0.5 } };

  /** Steps the picture down when frames are slow. Give it every frame's time in milliseconds; true means something changed.
   *  fx 3 is everything, 0 is the plain picture for computers without a graphics chip. */
  class Detail {
    constructor(fx) { this.fx = fx; this.quality = 1; this.tries = 0; this.first = null; this.capped = false; this.fresh(); }
    fresh() { this.mean = 16; this.seen = 0; this.drag = 0; }
    change(o) { Object.assign(this, o); this.quality = max(0.4, this.quality); this.fresh(); return true; }
    frame(ms) {
      const { fx, quality: q } = this; this.drag = ms > 90 ? this.drag + 1 : 0;
      if (ms > 90) { if (this.drag < (ms > 400 ? 3 : 8)) return false; return fx > 0 ? this.change({ fx: ms > 250 ? 0 : fx - 1, quality: q * 0.8 }) : q > 0.4 && this.change({ quality: q * 0.6 }); }
      this.mean += (ms - this.mean) * 0.05; this.seen++;
      if (this.seen < 70 || this.mean < 24 || (this.capped && this.mean < 36)) return false;
      const next = fx > 2 ? { fx: 2 } : q > 0.8 ? { quality: q * 0.8 } : fx > 1 ? { fx: 1 } : q > 0.6 ? { quality: q * 0.8 } : fx > 0 ? { fx: 0 } : q > 0.4 ? { quality: q * 0.8 } : null, even30 = this.mean > 31 && this.mean < 36;
      if (!even30) this.tries = 0;
      else if (this.tries && (this.tries > 2 || !next)) { this.tries = 0; return this.change({ ...this.first, capped: true }); } // a battery saver holds it at 30: less detail does not help, so give it back
      else if (!this.tries++) this.first = { fx, quality: q };
      return !!next && this.change(next);
    }
  }

  Object.assign(WW, { TAU, sin, cos, atan2, clamp, lerp, ease, step, bump, turn, V, M, rng, Path, settings, saveSettings, LEVELS, Detail });
})(globalThis.WW);
