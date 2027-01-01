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
  for (const k in START) if (typeof set[k] !== typeof START[k] || Number.isNaN(set[k])) set[k] = START[k];
  FK.settings = set; FK.saveSettings = () => store.set('ff.frogknight.settings', JSON.stringify(set));
  FK.SLOTS = 3; const key = (i) => 'ff.frogknight.save' + i;
  FK.Save = {
    read(i) { try { return FK.checkSave(JSON.parse(store.get(key(i)))); } catch { return null; } },
    /** A story that cannot be read is put aside before a new one is written over it. */
    write(i, s) { const was = store.get(key(i)); if (was && !this.read(i)) store.set(key(i) + '.damaged', was); store.set(key(i), JSON.stringify({ ...s, v: 1 })); }, remove(i) { store.del(key(i)); },
    list() { return Array.from({ length: FK.SLOTS }, (_, i) => this.read(i)); },
  };
  /* A saved game is only text in the browser, so anything could have been written there, and parts of it are shown on the page.
     Only what a real one can hold comes through: words without HTML, numbers that are numbers, and people, places and things the
     game knows. Small damage is mended; a story without its knight is refused (null). */
  const HTML = /[<>&"`]/g, has = (o, k) => typeof k === 'string' && Object.hasOwn(o, k), num = (v, d = 0) => (typeof v === 'number' && Number.isFinite(v) ? v : d), list = (v) => (Array.isArray(v) ? v : []);
  const plain = (v) => (typeof v === 'string' ? v.replace(HTML, '') : Array.isArray(v) ? v.map(plain) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).filter(([k]) => k !== '__proto__' && k.search(HTML) < 0).map(([k, x]) => [k, plain(x)])) : v);
  const keep = (o, ok, f = (v) => v) => Object.fromEntries(Object.entries(o && typeof o === 'object' ? o : {}).filter(([k, v]) => ok(k, v)).map(([k, v]) => [k, f(v, k)]));
  const thing = (g) => !!g && has(FK.ITEMS, g.b), counted = (g) => ({ ...g, q: Math.min(FK.QUALITY.length - 1, Math.max(0, Math.floor(num(g.q)))), t: num(g.t), s: num(g.s) });
  FK.checkSave = (raw) => {
    if (!raw || raw.v !== 1) return null; const s = plain(raw), any = () => true, number = (v) => num(v);
    s.name = String(raw.name || 'Fenn').slice(0, 24); for (const k of ['x', 'y', 'buttons', 'time', 'uid', 'chapter', 'fights', 'falls']) s[k] = num(s[k]); if (s.courage !== undefined) s.courage = num(s.courage);
    for (const k of ['flags', 'counts', 'gone', 'seen']) s[k] = keep(s[k], any, number); s.bag = keep(s.bag, (k) => has(FK.ITEMS, k), number); s.gear = list(s.gear).filter(thing).map(counted); s.recipes = list(s.recipes).filter((r) => has(FK.RECIPES, r));
    s.quests = keep(s.quests, (k, v) => has(FK.QUESTS, k) && (v === 'done' || !!FK.QUESTS[k].steps[v])); if (!has(s.quests, s.track)) s.track = null;
    s.heroes = keep(s.heroes, (k, h) => has(FK.HEROES, k) && h && h.gear && thing(h.gear.weapon) && thing(h.gear.armour), (h, k) => ({ ...h, id: k, lv: Math.min(FK.MAX, Math.max(1, Math.floor(num(h.lv, 1)))), xp: num(h.xp), hp: num(h.hp, 1), ink: num(h.ink), gear: keep(h.gear, (_, g) => thing(g), counted), talents: list(h.talents).map((t, i) => ((FK.HEROES[k].talents[i] || [])[t] ? t : null)) }));
    if (!s.heroes.fenn) return null; if (s.heroes.fenn.name !== undefined) s.heroes.fenn.name = s.name; s.party = [...new Set(['fenn', ...list(s.party).filter((k) => has(s.heroes, k))])].slice(0, 3);
    s.ponds = list(s.ponds).filter((p) => p && has(FK.MAPS, p.map)).map((p) => ({ ...p, x: num(p.x), y: num(p.y) })); if (!s.ponds.some((p) => p.id === s.home)) s.home = null;
    if (!has(FK.MAPS, s.map) || !(s.x > 0 && s.y > 0 && s.x < 400 && s.y < 400)) { const at = s.ponds.find((p) => p.id === s.home) || s.ponds[0] || FK.START; s.map = at.map; s.x = at.x; s.y = at.y; }
    return s;
  };
  if (typeof module !== 'undefined') module.exports = FK;
})(typeof globalThis !== 'undefined' ? globalThis : this);
