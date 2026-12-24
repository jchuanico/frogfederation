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
  /** Game speeds. Only traffic, water and boats change, never the frog. */
  HO.SPEEDS = { easy: 0.75, normal: 1, fast: 1.25 };

  const KEY = 'ho.settings.v1';
  let saved = {};
  try { saved = JSON.parse(root.localStorage && root.localStorage.getItem(KEY)) || {}; } catch (e) { saved = {}; }
  HO.settings = Object.assign({ music: 0.7, sfx: 0.9, shake: true, pad: false, speed: 'normal', frog: 'green' }, saved);
  HO.saveSettings = function () { try { root.localStorage.setItem(KEY, JSON.stringify(HO.settings)); } catch (e) { /* memory only */ } };
})(typeof window !== 'undefined' ? window : globalThis);
