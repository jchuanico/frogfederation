/* Hop Ontario: constants, seeded randomness, hashing and settings.
 * The rules (stages.js, game.js, bot.js) never touch the page, never use Math.random and only use
 * + - * / and floor/abs/min/max/round, so the same buttons always give the same run. */
'use strict';
(function (root) {
  const HO = (root.HO = root.HO || {});
  HO.VERSION = '2.0.0';
  HO.W = 15;            // columns the frog can use, 0..14
  HO.MID = 7;           // middle column
  HO.DT = 1 / 60;       // the rules run at a fixed 60 steps a second
  HO.HOP = 9;           // frames in one hop
  HO.LIFT = 5;          // how high the Lift Lock raises the map (cells)
  HO.LIVES = 5;
  HO.UP = 1; HO.DOWN = 2; HO.LEFT = 4; HO.RIGHT = 8;
  HO.clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
  HO.lerp = (a, b, t) => a + (b - a) * t;
  HO.rng = function (seed) { // mulberry32
    let s = seed >>> 0;
    const next = () => {
      s = (s + 0x6d2b79f5) >>> 0;
      let t = s;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    return { next, range: (a, b) => a + (b - a) * next(), pick: (a) => a[Math.floor(next() * a.length)] };
  };
  const buf = new DataView(new ArrayBuffer(8));
  HO.hash = function (nums) { // FNV-1a over numbers
    let h = 0x811c9dc5;
    for (const v of nums) { buf.setFloat64(0, v); for (let i = 0; i < 8; i++) { h ^= buf.getUint8(i); h = Math.imul(h, 16777619) >>> 0; } }
    return h >>> 0;
  };
  /** Watches how long frames take and says when to draw with less detail (fx 2, 1, 0, fewer dots, no shadows).
   *  One long frame is only a stage loading or a tab waking up, so it takes several in a row to count. */
  HO.Detail = class {
    constructor(fx, shadows) { this.fx = fx; this.shadows = shadows; this.quality = 1; this.tries = 0; this.first = null; this.capped = false; this.fresh(); }
    fresh() { this.mean = 16; this.seen = 0; this.drag = 0; }
    change(o) { Object.assign(this, o); this.quality = Math.max(0.45, this.quality); this.fresh(); return true; }
    /** Give it every frame's time in milliseconds. True means the settings changed. */
    frame(ms) {
      const { fx, quality: q, shadows } = this; this.drag = ms > 90 ? this.drag + 1 : 0;
      if (ms > 90) { // very slow: big steps at once
        if (this.drag < (ms > 400 ? 3 : 8)) return false;
        if (fx > 0) return this.change({ fx: 0, quality: q * 0.75 });
        return (q > 0.45 || shadows) && this.change({ quality: q * 0.5, shadows: shadows && q > 0.9 && ms < 200 });
      }
      this.mean += (ms - this.mean) * 0.05; this.seen++; const even30 = this.mean > 31 && this.mean < 36;
      if (this.seen < 60 || this.mean < 26 || (this.capped && this.mean < 36)) return false;
      const next = fx > 1 ? { fx: 1 } : q > 0.75 ? { quality: q * 0.8 } : fx > 0 ? { fx: 0 } : q > 0.45 ? { quality: q * 0.8 } : this.mean > 30 && shadows ? { shadows: false } : null;
      if (!even30) this.tries = 0;
      else if (this.tries && (this.tries > 2 || !next)) { this.tries = 0; return this.change({ ...this.first, capped: true }); } // less detail did not help: a battery saver holds it at 30, so give the picture back
      else if (!this.tries++) this.first = { fx, quality: q, shadows };
      return !!next && this.change(next);
    }
  };
  /** Game speeds. Only traffic, water and boats change, never the frog. */
  HO.SPEEDS = { easy: 0.75, normal: 1, fast: 1.25 };

  const KEY = 'ho.settings.v1';
  let saved = {};
  try { saved = JSON.parse(root.localStorage && root.localStorage.getItem(KEY)) || {}; } catch (e) { saved = {}; }
  HO.settings = Object.assign({ music: 0.7, sfx: 0.9, shake: true, pad: false, speed: 'normal', frog: 'green' }, saved);
  HO.saveSettings = function () { try { root.localStorage.setItem(KEY, JSON.stringify(HO.settings)); } catch (e) { /* memory only */ } };
})(typeof window !== 'undefined' ? window : globalThis);
