/* Swampbucklers — names, settings and maths shared by every file. No page, no drawing, no sound.
 * World: metres and seconds. x runs along the deck, y is up, and the fight happens on the line z = 0. */
'use strict';
globalThis.SB = globalThis.SB || {};
(function (SB) {
  Object.assign(SB, { FPS: 60, DT: 1 / 60, G: 15, REF_MASS: 70, W: 1280, H: 720, STAGE_HALF: 8, MAX_SEP: 6.6, MAX_POWER: 3000, POWER: 1000 }); // a little more pull than Earth: hits land harder
  const { sin, cos, PI, min, max, hypot, atan2 } = Math, clamp = SB.clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
  SB.lerp = (a, b, t) => a + (b - a) * t;
  SB.approach = (v, t, d) => (v < t ? min(v + d, t) : max(v - d, t));
  SB.rad = (d) => d * PI / 180;
  SB.ease = { out: (t) => 1 - (1 - t) ** 3, in: (t) => t * t * t, both: (t) => (1 - cos(PI * t)) / 2, back: (t) => { const d = t - 1; return 1 + 2.7 * d * d * d + 1.7 * d * d; } };

  /** Where a limb points, for an angle in degrees: 0 straight down, 90 forward, 180 up. */
  SB.limbDir = (deg) => [sin(deg * PI / 180), -cos(deg * PI / 180)];
  /** The same for the body and the head: 0 straight up, more leans forward. */
  SB.upDir = (deg) => [sin(deg * PI / 180), cos(deg * PI / 180)];
  SB.limbAngle = (dx, dy) => atan2(dx, -dy) * 180 / PI;

  /** The closest places of two lines (a to b and c to d): how far apart, squared, and the point in between. */
  function near(ax, ay, bx, by, cx, cy, dx, dy) {
    const ux = bx - ax, uy = by - ay, vx = dx - cx, vy = dy - cy, rx = ax - cx, ry = ay - cy, a = ux * ux + uy * uy, e = vx * vx + vy * vy, f = vx * rx + vy * ry; let s = 0, t = 0;
    if (a > 1e-9 || e > 1e-9) {
      if (a <= 1e-9) t = clamp(f / e, 0, 1);
      else { const c = ux * rx + uy * ry; if (e <= 1e-9) s = clamp(-c / a, 0, 1); else { const b = ux * vx + uy * vy, n = a * e - b * b; s = n ? clamp((b * f - c * e) / n, 0, 1) : 0; t = (b * s + f) / e; if (t < 0) { t = 0; s = clamp(-c / a, 0, 1); } else if (t > 1) { t = 1; s = clamp((b - c) / a, 0, 1); } } }
    }
    const x1 = ax + ux * s, y1 = ay + uy * s, x2 = cx + vx * t, y2 = cy + vy * t; return { d2: (x1 - x2) ** 2 + (y1 - y2) ** 2, x: (x1 + x2) / 2, y: (y1 + y2) / 2 };
  }
  /** A thick line: everything within r of the line from a to b. Blows and bodies are made of these. */
  SB.cap = (ax, ay, bx, by, r, tag) => ({ ax, ay, bx, by, r, tag });
  SB.touch = (A, B) => { const s = near(A.ax, A.ay, A.bx, A.by, B.ax, B.ay, B.bx, B.by), r = A.r + B.r; return s.d2 <= r * r ? s : null; };
  /** Repeatable chance, so the tests can play the same fight twice. */
  SB.rng = (seed) => { let s = seed >>> 0; return () => { s = (s + 0x6d2b79f5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
  SB.dist = (ax, ay, bx, by) => hypot(ax - bx, ay - by);

  /** What the browser remembers. Storage can be off (private window), then it lasts for this visit only. */
  SB.store = {
    get(k, d) { try { const v = globalThis.localStorage.getItem('sb.' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { globalThis.localStorage.setItem('sb.' + k, JSON.stringify(v)); } catch (e) { /* this visit only */ } },
  };
  SB.LEVELS = [{ id: 'tadpole', name: 'Tadpole' }, { id: 'frog', name: 'Frog' }, { id: 'bullfrog', name: 'Bullfrog' }];
  SB.settings = Object.assign({ music: 0.6, sfx: 0.9, shake: true, level: 1, moments: 'all', vibrate: true, boxes: false }, SB.store.get('settings', {}));
  SB.saveSettings = () => SB.store.set('settings', SB.settings);
})(globalThis.SB);
