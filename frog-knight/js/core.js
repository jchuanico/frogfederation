/* Frog Knight: names shared by every file, dice, settings and saved games. No drawing here. */
'use strict';
(function (root) {
  const FK = (root.FK = root.FK || {});
  FK.clamp = (x, a, b) => (x < a ? a : x > b ? b : x); FK.lerp = (a, b, t) => a + (b - a) * t;
  FK.smooth = (t) => { t = FK.clamp(t, 0, 1); return t * t * (3 - 2 * t); };
  /** Dice that always fall the same way for the same seed (mulberry32). */
  FK.dice = (seed) => { let s = seed >>> 0; const f = () => { s = (s + 0x6d2b79f5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; f.int = (n) => Math.floor(f() * n); f.pick = (a) => a[f.int(a.length)]; f.range = (a, b) => a + f() * (b - a); return f; };
  FK.hash = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return h >>> 0; };

  /* ---------------- rock, paper, scissors ---------------- */
  FK.KINDS = { R: 'Rock', P: 'Paper', S: 'Scissors' }; FK.BEATS = { R: 'S', S: 'P', P: 'R' }; FK.LOSES = { S: 'R', P: 'S', R: 'P' };
  /** 1 when kind a beats kind b, -1 when it loses, 0 otherwise. */
  FK.versus = (a, b) => (FK.BEATS[a] === b ? 1 : FK.BEATS[b] === a ? -1 : 0);

  /* ---------------- settings and saved games ---------------- */
  let mem = {}; const store = { get(k) { try { return root.localStorage.getItem(k) ?? mem[k] ?? null; } catch { return mem[k] ?? null; } }, set(k, v) { mem[k] = v; try { root.localStorage.setItem(k, v); } catch { /* private window: kept until the tab closes */ } }, del(k) { delete mem[k]; try { root.localStorage.removeItem(k); } catch { /* same */ } } };
  FK.store = store;
  const START = { music: 0.7, sfx: 0.9, words: 1, steady: false, shake: true, focus: true, detail: 'auto' };
  let set = { ...START }; try { set = { ...START, ...JSON.parse(store.get('ff.frogknight.settings') || '{}') }; } catch { /* a broken record: start fresh */ }
  FK.settings = set; FK.saveSettings = () => store.set('ff.frogknight.settings', JSON.stringify(set));
  FK.SLOTS = 3; const key = (i) => 'ff.frogknight.save' + i;
  FK.Save = {
    read(i) { try { const s = JSON.parse(store.get(key(i))); return s && s.v === 1 ? s : null; } catch { return null; } },
    write(i, s) { store.set(key(i), JSON.stringify({ ...s, v: 1 })); }, remove(i) { store.del(key(i)); },
    list() { return Array.from({ length: FK.SLOTS }, (_, i) => this.read(i)); },
  };
  if (typeof module !== 'undefined') module.exports = FK;
})(typeof globalThis !== 'undefined' ? globalThis : this);
