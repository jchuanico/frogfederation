/* Frog Knight: the whole game without drawing. The page shows it and passes on keys and taps; the tests and the stand-in
 * player drive exactly the same thing. G.S is the part that is saved. G.ui says what the game is waiting for:
 *   { kind: 'say' | 'tell' | 'choice' | 'title' | 'got' | 'battle' | 'lost' | 'shop' | 'bench' | 'pond' | 'board' | 'end' ... }; G.reply(i) answers it.
 * G.events collects things to show or play and is emptied by whoever shows them. */
'use strict';
(function (FK) {
  const RUN = 4.5, REACH = 1.35, BACK = 600; // tiles a second; how far an arm is; seconds until beaten foes are back
  FK.SHOPS = {}; FK.CHAPTERS = {}; FK.NEXT = []; FK.RUN = RUN;
  const dirOf = (dx, dy, old) => (Math.abs(dx) > Math.abs(dy) * 1.1 ? (dx > 0 ? 'e' : 'w') : Math.abs(dy) > 0.01 ? (dy > 0 ? 's' : 'n') : old);

  class Game {
    constructor() { this.events = []; this.ui = null; this.mode = 'title'; this.actors = []; this.stack = []; this.hold = 0; this.cam = null; this.dice = FK.dice((Math.random() * 1e9) | 0); this.trail = []; this.battle = null; }
    ev(t, o) { this.events.push({ t, ...o }); }

    /* ---------------- starting, saving ---------------- */
    fresh(name = 'Fenn') { this.S = { name, map: FK.START.map, x: FK.START.x, y: FK.START.y, dir: 's', flags: {}, quests: {}, counts: {}, party: ['fenn'], heroes: { fenn: FK.newHero('fenn', 1) }, bag: { lilytea: 2 }, gear: [], buttons: 20, time: 0, recipes: [], ponds: [], home: null, gone: {}, uid: 1, track: null, chapter: 0, seen: {}, fights: 0, falls: 0 }; this.S.heroes.fenn.name = name; const f = this.S.heroes.fenn; f.gear = { weapon: FK.Kit.make('stick'), armour: FK.Kit.make('tunic') }; FK.rest(f); this.mode = 'walk'; this.stack = []; this.ui = null; const T = FK.START; this.stack.push({ list: FK.SCENES[T.scene], i: 0, id: T.scene }); this.enter(T.map, T.x, T.y, 's'); this.run(); return this; }
    save() { const me = this.me; if (me) { this.S.x = me.x; this.S.y = me.y; this.S.dir = me.dir; } return JSON.parse(JSON.stringify(this.S)); }
    load(s) { this.S = JSON.parse(JSON.stringify(s)); this.mode = 'walk'; this.stack = []; this.ui = null; this.battle = null; this.enter(this.S.map, this.S.x, this.S.y, this.S.dir, true); for (const [when, q] of FK.NEXT) if (FK.ok(this.S, when)) this.quest(q); return this; }
    get lv() { const l = this.S.party.map((h) => this.S.heroes[h].lv); return Math.max(...l); }
    get team() { return this.S.party.map((h) => this.S.heroes[h]); }

    /* ---------------- places and who is there ---------------- */
    /** The map that a name means now: some places change for good in the story. turns: [condition, the new map]. */
    real(id) { const t = (FK.MAPS[id] || {}).turns; return t && FK.ok(this.S, t[0]) ? t[1] : id; }
    enter(id, x, y, dir = 's', quiet) {
      id = this.real(id);
      const m = (this.map = FK.mapOf(id)), S = this.S, first = !S.seen[id]; S.map = id; this.stay = {}; this.me = { id: 'me', x, y, dir, going: 0, art: 'fenn' }; this.trail = Array.from({ length: 60 }, () => [x, y, dir]); this.cam = null; this.race = null; this.justIn = true; this.actors = []; this.refresh(); S.seen[id] = 1; this.place = null; this.ev('enter', { map: id, first, quiet }); this.check();
      if (first && m.def.first && !this.stack.length) this.tell(m.def.first);
    }
    /** Brings everyone who should be here, and sends away who should not. */
    refresh() {
      const S = this.S, old = this.actors; this.actors = [];
      for (const d of this.map.actors) { if (d.when && !FK.ok(S, d.when)) continue; const k = this.key(d); if (d.type === 'foes' && this.isGone(d)) continue; let a = old.find((o) => o.def === d); if (!a) { a = { def: d, id: d.id, type: d.type, x: d.x, y: d.y, hx: d.x, hy: d.y, dir: d.dir, art: d.art, solid: d.solid, t: this.dice() * 3, going: 0 }; if (d.type === 'foes') { const f = FK.FOES[d.list[0][0]]; a.art = f.art || d.list[0][0]; a.lv = this.groupLv(d); a.solid = false; } if (d.type === 'block' && this.stay[d.id]) [a.x, a.y] = this.stay[d.id]; } if (d.type === 'chest') a.open = !!S.gone[k]; if (d.type === 'node') a.empty = S.gone[k] !== undefined && S.time - S.gone[k] < BACK; if (d.type === 'lever') a.on = !!S.flags[d.flag]; if (d.type === 'mirror') a.turn = S.flags[`turn.${this.map.id}.${d.id}`] ?? d.turn; this.actors.push(a); }
      for (const o of old) if (o.extra) this.actors.push(o); if (this.map.suns) this.shine();
    }
    key(d) { return (this.map.def.like || this.S.map) + ':' + d.id; } groupLv(d) { if (d.lv > 0) return d.lv; const r = d.lv || this.map.def.lv || [1, 40]; return FK.clamp(this.lv, r[0], r[1]); }
    isGone(d) { const t = this.S.gone[this.key(d)]; return t !== undefined && (d.once || t === -1 || this.S.time - t < (d.rare ? BACK * 3 : BACK)); }
    find(id) { return id === 'me' ? this.me : this.actors.find((a) => a.id === id) || (this.S.heroes[id] ? this.friend(id) : null); }
    /** Friends walk behind you; in a scene they can step out. */
    friend(id) { if (this.sailing) return this.me; let a = this.actors.find((o) => o.id === id && o.extra); if (a) return a; const i = this.S.party.indexOf(id), p = this.trail[Math.min(this.trail.length - 1, Math.max(0, i) * 14)] || [this.me.x, this.me.y, this.me.dir]; a = { id, x: p[0], y: p[1], dir: p[2], art: id, extra: true, going: 0, type: 'friend' }; this.actors.push(a); return a; }
    /** Where the friends behind you are now: [id, x, y, dir]. */
    train() { return this.sailing ? [] : this.S.party.slice(1).filter((id) => !this.actors.some((a) => a.id === id)).map((id, i) => { const p = this.trail[Math.min(this.trail.length - 1, (i + 1) * 14)]; return { id, art: id, x: p[0], y: p[1], dir: p[2] }; }); }

    /* ---------------- walking about ---------------- */
    step(dt, inp = {}) {
      const S = this.S; if (!S || !this.map) return; S.time += dt; this.moveAll(dt); if (this.hold > 0) { this.hold -= dt; if (this.hold <= 0) { this.hold = 0; this.run(); } return; } if (this.wait) { if (this.wait()) { this.wait = null; this.run(); } return; }
      if (this.mode !== 'walk' || this.ui || this.stack.length) { this.me.going = 0; return; }
      const me = this.me; let dx = inp.x || 0, dy = inp.y || 0; const l = Math.hypot(dx, dy); if (l > 1) { dx /= l; dy /= l; } me.going = 0;
      if (l > 0.12) { const bx = me.x, by = me.y, sail = this.sailing, RUN = FK.RUN * (this.riding ? (this.map.def.ride === 'skiff' ? 1.6 : 1.45) : sail ? 0.5 + 1.1 * (this.wind = Math.min(1, (this.wind || 0) + dt * 1.6)) : 1); me.dir = dirOf(dx, dy, me.dir); this.push(dx, dy, dt); this.map.move(me, dx * RUN * dt, dy * RUN * dt, S.flags, sail ? 0.42 : 0.27, (x, y) => this.bump(x, y)); const d = Math.hypot(me.x - bx, me.y - by); me.going = d / dt; this.walked = (this.walked || 0) + d; if (d > 0.001) { this.gap = (this.gap || 0) + d; while (this.gap > 0.08) { this.gap -= 0.08; this.trail.unshift([me.x, me.y, me.dir]); this.trail.length = 60; } } this.touch(); } else this.wind = 0;
      if (this.race) { const r = this.race; r.t -= dt; if (Math.hypot(me.x - r.x, me.y - r.y) < 1.2 || r.t <= 0) { this.race = null; const won = r.t > 0; this.result('race.' + r.id, won ? 'win' : 'lose'); this.ev('raceover', { won }); this.tell(`race.${r.id}`); return; } }
      if (this.mode === 'walk' && !this.ui && !this.stack.length) this.foesMove(dt);
    }
    /** On the pony: out of doors, on open ground, once he has said yes. */
    /** On the sea everybody is on board, and the ship is what moves. */
    get sailing() { return !!(this.map && this.map.def.sail); }
    get riding() { return !!(this.S && this.map && this.map.def.ride && this.S.flags[this.map.def.ride === 'skiff' ? 'skiff' : 'horse'] && (!this.race || this.race.ride) && this.mode === 'walk' && !this.ui && !this.stack.length); }
    bump(x, y) { return this.actors.some((a) => (a.solid || (a.type === 'npc' && !a.def.soft)) && !(a.type === 'plate') && Math.hypot(a.x - x, a.y - y) < (a.type === 'block' ? 0.72 : 0.58) && Math.hypot(a.x - x, a.y - y) < Math.hypot(a.x - this.me.x, a.y - this.me.y)); }
    moveAll(dt) { for (const a of [this.me, ...this.actors]) if (a && a.path && a.path.length) { let left = (a.speed || 3.2) * dt; a.going = a.speed || 3.2; while (left > 0 && a.path.length) { const [x, y] = a.path[0], d = Math.hypot(x - a.x, y - a.y); a.dir = dirOf(x - a.x, y - a.y, a.dir); if (d <= left) { a.x = x; a.y = y; left -= d; a.path.shift(); } else { a.x += (x - a.x) / d * left; a.y += (y - a.y) / d * left; left = 0; } } if (!a.path.length) { a.path = null; a.going = 0; if (a.then) a.dir = a.then; a.then = null; } } }
    /** Pushes a block one tile when you lean on it. */
    push(dx, dy, dt) { const d = Math.abs(dx) > Math.abs(dy) ? [Math.sign(dx), 0] : [0, Math.sign(dy)], b = this.actors.find((a) => a.type === 'block' && !a.path && Math.hypot(a.x - this.me.x - d[0] * 0.8, a.y - this.me.y - d[1] * 0.8) < 0.5); if (!b) { this.lean = 0; return; } this.lean = (this.lean || 0) + dt; if (this.lean < 0.22) return; const x = b.x + d[0], y = b.y + d[1]; if (!this.map.free(x, y, this.map.height(b.x, b.y), this.S.flags) || this.actors.some((a) => a !== b && a.type !== 'plate' && a.type !== 'foes' && Math.hypot(a.x - x, a.y - y) < 0.6)) return; this.lean = 0; b.path = [[x, y]]; b.speed = 4; this.stay[b.id] = [x, y]; this.ev('sound', { id: 'push' }); this.plates([[b, x, y]]); if (this.map.suns) this.shine(); }
    plates(moved = []) { const at = (p) => this.actors.some((a) => { if (a.type !== 'block') return false; const m = moved.find((q) => q[0] === a), x = m ? m[1] : a.x, y = m ? m[2] : a.y; return Math.hypot(x - p.x, y - p.y) < 0.4; }), groups = {}; for (const p of this.actors) if (p.type === 'plate') { p.down = at(p); (groups[p.def.group] = groups[p.def.group] || []).push(p.down); } for (const g in groups) if (groups[g].every(Boolean) && !this.S.flags[g]) { this.S.flags[g] = 1; this.ev('sound', { id: 'open' }); this.ev('gate', { flag: g }); this.changed(); } }
    /** Follows the sunbeams of this room from mirror to mirror. An eye that the light has fallen on once stays awake. rays: what to draw. */
    shine() {
      const S = this.S, M = this.map, seen = new Set(), at = (x, y) => this.actors.find((a) => { if (!(a.solid || a.type === 'npc') || a.type === 'foes') return false; const p = (a.type === 'block' && this.stay[a.def.id]) || [a.x, a.y]; return Math.abs(p[0] - x) < 0.5 && Math.abs(p[1] - y) < 0.5; }), woke = []; this.rays = []; for (const a of this.actors) if (a.type === 'eye') a.lit = false;
      for (const s of M.suns) { if (s.when && !FK.ok(S, s.when)) continue; let [dx, dy] = { n: [0, -1], s: [0, 1], e: [1, 0], w: [-1, 0] }[s.dir], x = s.x, y = s.y, x0 = x, y0 = y; for (let n = 0; n < 200; n++) {
        const u = x + dx, v = y + dy, i = M.i(u, v), stop = !M.in(u, v) || M.gates.some((g) => !g.bridge && !S.flags[g.flag] && u >= g.x && v >= g.y && u < g.x + g.w && v < g.y + g.h), a = stop ? null : at(u, v), mir = a && (a.type === 'mirror' ? a.turn : a.def && a.def.mirror);
        if (a && mir !== undefined && mir !== null) { this.rays.push([x0, y0, u, v]); const k = `${a.id}${dx}${dy}`; if (seen.has(k)) break; seen.add(k); [dx, dy] = mir ? [dy, dx] : [-dy, -dx]; x0 = x = u; y0 = y = v; continue; }
        if (stop || a || M.solid[i]) { if (a && a.type === 'eye') { a.lit = true; if (!S.flags[a.def.flag]) woke.push(a); } this.rays.push([x0, y0, a ? u - dx * 0.2 : x + dx * 0.5, a ? v - dy * 0.2 : y + dy * 0.5]); break; } x = u; y = v; } }
      if (woke.length) { for (const a of woke) { S.flags[a.def.flag] = 1; this.ev('gate', { flag: a.def.flag }); this.ev('woke', { a }); } this.ev('sound', { id: 'open' }); this.changed(); }
    }
    /** Puts the blocks of this room back. */
    unpush() { this.stay = {}; for (const a of this.actors) if (a.type === 'block') { a.x = a.hx; a.y = a.hy; a.path = null; } this.plates(); if (this.map.suns) this.shine(); this.ev('sound', { id: 'back' }); }
    touch() {
      const { me, map, S } = this, X = Math.floor(me.x), Y = Math.floor(me.y), inside = (r) => me.x >= r.x && me.y >= r.y && me.x < r.x + r.w && me.y < r.y + r.h; if (this.justIn && !map.exits.some((e) => !e.door && inside(e))) this.justIn = false;
      if (!this.justIn) for (const e of map.exits) { if (e.door ? !(X >= e.x && X < e.x + e.w && Y === e.y && me.y - e.y < 0.5 && me.dir === 'n') : !inside(e)) continue; if (e.need && !FK.ok(S, e.need)) { if (this.told !== e) { this.told = e; if (e.locked) this.tell(e.locked); else this.ev('toast', { text: 'It is shut.' }); if (!e.door) { const back = this.trail[12]; me.x = back[0]; me.y = back[1]; } } return; } const [to, x, y, d] = e.to; this.ev('sound', { id: e.door ? 'door' : 'walkout' }); this.enter(to, x + 0.5, y + 0.5, d || me.dir); return; } this.told = this.told && inside({ ...this.told, x: this.told.x - 1, y: this.told.y - 1, w: this.told.w + 2, h: this.told.h + 2 }) ? this.told : null;
      const p = (map.places || []).filter(inside).pop(); if (p && p.name !== this.place) { this.place = p.name; this.ev('place', { name: p.name }); }
      for (const z of map.zones) if (inside(z) && !S.flags['z.' + z.id] && FK.ok(S, z.when)) { S.flags['z.' + z.id] = 1; this.tell(z.scene); return; }
    }
    foesMove(dt) {
      const { me, map, S } = this; for (const a of this.actors) { if (a.type !== 'foes' || a.path) continue; const d = a.def, dx = me.x - a.x, dy = me.y - a.y, far = Math.hypot(dx, dy), weak = this.lv - a.lv >= 5 && !d.boss, still = d.still || d.boss; a.t -= dt; a.going = 0;
        if (far < 0.75) { this.meet(a); return; } let vx = 0, vy = 0; const sees = far < (a.mad ? 7.5 : 4.6) && !this.safe && Math.abs(map.height(a.x, a.y) - map.height(me.x, me.y)) < 0.6;
        if (sees && !still) { if (!a.mad) { a.mad = true; this.ev('alert', { a }); } const s = weak ? -3.4 : 3.7; vx = dx / far * s; vy = dy / far * s; } else if (!still) { a.mad = false; if (a.t <= 0) { a.t = 1.2 + this.dice() * 2.4; const an = this.dice() * 6.283, go = this.dice() < 0.65; a.gx = go ? a.hx + Math.cos(an) * d.roam : a.x; a.gy = go ? a.hy + Math.sin(an) * d.roam : a.y; } const gx = (a.gx ?? a.x) - a.x, gy = (a.gy ?? a.y) - a.y, g = Math.hypot(gx, gy); if (g > 0.15) { vx = gx / g * 1.5; vy = gy / g * 1.5; } }
        if (Math.hypot(a.x - a.hx, a.y - a.hy) > (d.leash || 9)) { a.mad = false; vx = (a.hx - a.x) * 0.8; vy = (a.hy - a.y) * 0.8; a.gx = a.hx; a.gy = a.hy; }
        if (vx || vy) { const m = map.move(a, vx * dt, vy * dt, S.flags, 0.3); a.going = m / dt; a.dir = dirOf(vx, vy, a.dir); if (m < 0.01 * dt) a.t = 0; } }
    }
    /** Touching foes: a fight, a head start from behind, or they simply give up. */
    meet(a) { const back = { n: [0, -1], s: [0, 1], e: [1, 0], w: [-1, 0] }, f = back[a.dir], mx = this.me.x - a.x, my = this.me.y - a.y, behind = (f[0] * mx + f[1] * my) < -0.25 && !a.mad, md = back[this.me.dir], caught = a.mad && (md[0] * -mx + md[1] * -my) < -0.3; if (this.lv - a.lv >= 5 && !a.def.boss && !a.def.once) { this.S.gone[this.key(a.def)] = this.S.time; const B = new FK.Battle({ party: this.team, foes: this.listOf(a), seed: this.dice.int(1e9) }), p = B.prize(this.lv); this.win(p, a, true); return; } this.fight(this.listOf(a), { group: a, first: behind ? 'h' : caught ? 'f' : null, boss: a.def.boss, scene: a.def.after, noFlee: a.def.once }); }
    listOf(a) { return a.def.list.map(([id, up = 0]) => [id, Math.max(1, (a.lv || this.groupLv(a.def)) + up)]); }

    /* ---------------- reaching for things ---------------- */
    /** What the use button would do here, or null: { a, word }. Only for something in front of you, or under your feet: players turn round themselves. */
    near() {
      if (this.mode !== 'walk' || this.ui || this.stack.length) return null; const { me } = this, d = { n: [0, -1], s: [0, 1], e: [1, 0], w: [-1, 0] }[me.dir]; let best = null, bs = 9;
      const WORD = { npc: 'Talk', chest: 'Open', node: 'Gather', pond: 'Rest', bench: 'Work', sign: 'Read', look: 'Look', lever: 'Pull', board: 'Read', mirror: 'Turn' };
      for (const a of this.actors) { if (!WORD[a.type] || (a.type === 'chest' && a.open) || (a.type === 'node' && a.empty) || (a.type === 'mirror' && a.def.fixed)) continue; const x = a.x - me.x, y = a.y - me.y, l = Math.hypot(x, y); if (l > (a.def.reach || REACH) || (l > 0.5 && x * d[0] + y * d[1] < l * 0.4)) continue; const s = l - (x * d[0] + y * d[1]) / Math.max(0.3, l) * 0.5; if (s < bs) { bs = s; best = a; } }
      return best && { a: best, word: best.def.word || WORD[best.type] };
    }
    use() {
      const n = this.near(); if (!n) return false; const { a } = n, d = a.def, S = this.S, me = this.me; me.dir = dirOf(a.x - me.x, a.y - me.y, me.dir); if (a.type === 'npc') { if (!d.stiff) a.dir = dirOf(me.x - a.x, me.y - a.y, a.dir); const t = this.sceneFor(d); if (t) this.tell(t); return true; }
      if (a.type === 'chest') { S.gone[this.key(d)] = -1; a.open = true; this.ev('sound', { id: 'chest' }); this.ev('chest', { a }); this.give(d.loot); return true; }
      if (a.type === 'node') { S.gone[this.key(d)] = S.time; a.empty = true; this.ev('sound', { id: 'gather' }); this.ev('gather', { a }); this.give({ [d.item]: d.n }, true); return true; }
      if (a.type === 'pond') { this.rest(d.id, d.name); return true; } if (a.type === 'sign') { this.stack.push({ list: [['tell', d.text]], i: 0 }); this.run(); return true; } if (a.type === 'look') { this.tell(d.scene); return true; }
      if (a.type === 'bench') { this.ui = { kind: 'bench', at: d.kind }; return true; } if (a.type === 'mirror') { a.turn = a.turn ? 0 : 1; S.flags[`turn.${this.map.id}.${d.id}`] = a.turn; this.ev('sound', { id: 'lever' }); this.shine(); return true; } if (a.type === 'lever') { S.flags[d.flag] = S.flags[d.flag] && d.back ? 0 : 1; this.ev('sound', { id: 'lever' }); this.ev('gate', { flag: d.flag }); this.changed(); if (d.scene) this.tell(d.scene); return true; } return false;
    }
    /** The first thing on this person's list that is true now. */
    sceneFor(d) { for (const t of d.talk || []) if (FK.ok(this.S, t[0])) return t[1]; return null; }
    /** The mark over someone's head: ! something new, ? waiting for you. */
    mark(d) { for (const t of d.talk || []) if (FK.ok(this.S, t[0])) return t[2] || null; return null; }
    /** The mark to show over a door: somebody in there has something new, or waits for you. */
    doorMark(e) { const d = FK.MAPS[e.to[0]]; if (!d || !d.indoor || (e.need && !FK.ok(this.S, e.need))) return null; let m = null; for (const a of FK.mapOf(e.to[0]).actors) if (a.type === 'npc' && FK.ok(this.S, a.when)) { const k = this.mark(a); if (k === '?') return k; m = m || k; } return m; }
    rest(id, name) { const S = this.S; for (const h in S.heroes) FK.rest(S.heroes[h]); if (!S.ponds.some((p) => p.id === id)) S.ponds.push({ id, name, map: S.map, x: this.me.x, y: this.me.y }); S.home = id; for (const k in S.gone) if (S.gone[k] !== -1) delete S.gone[k]; const onceBack = this.map.actors; void onceBack; this.refresh(); this.ev('rest', { id }); this.ev('save', {}); this.ui = { kind: 'pond', id, name }; }
    travel(id) { const p = this.S.ponds.find((q) => q.id === id); if (!p) return; this.ui = null; this.ev('fly', {}); this.enter(p.map, p.x, p.y, 's'); }

    /* ---------------- getting and giving ---------------- */
    give(o, small) { const S = this.S, got = []; for (const k in o) { if (k === 'buttons') { S.buttons += o[k]; got.push({ id: 'buttons', n: o[k] }); } else if (k === 'gear') for (const [b, q] of o.gear) { const g = FK.Kit.make(b, q || 0, S.uid++ * 7919 + FK.hash(S.name)); S.gear.push(g); got.push({ gear: g }); } else if (k === 'recipe') for (const r of [].concat(o.recipe)) { if (!S.recipes.includes(r)) { S.recipes.push(r); got.push({ recipe: r }); } } else if (FK.ITEMS[k]) { S.bag[k] = (S.bag[k] || 0) + o[k]; got.push({ id: k, n: o[k] }); } else throw new Error('cannot give ' + k); } if (got.length) this.ev('got', { got, small }); this.check(); return got; }
    take(k, n) { this.S.bag[k] = Math.max(0, (this.S.bag[k] || 0) - n); }
    xp(n, quiet) { const S = this.S, up = []; for (const h in S.heroes) { const l = FK.learn(S.heroes[h], n); if (l.length) up.push({ id: h, l }); } this.ev('xp', { n, up, quiet }); return up; }
    buy(id) { const S = this.S, it = Array.isArray(id) ? null : FK.ITEMS[id], g = it ? null : FK.Kit.make(id[0], id[1] || 0, S.uid * 7919), p = it ? it.price : Math.round(FK.Kit.price(g) * 1.6); if (S.buttons < p) return false; S.buttons -= p; if (it) S.bag[id] = (S.bag[id] || 0) + 1; else { S.uid++; S.gear.push(g); } this.check(); return true; }
    sell(i) { const g = this.S.gear.splice(i, 1)[0]; if (g) this.S.buttons += Math.round(FK.Kit.price(g) * 0.4); } sellItem(id) { if (this.S.bag[id] > 0) { this.S.bag[id]--; this.S.buttons += Math.max(1, Math.floor(FK.ITEMS[id].price * 0.4)); } }
    apart(i) { const g = this.S.gear.splice(i, 1)[0]; if (!g) return null; const o = FK.Kit.apart(g); this.give(o); return o; }
    wear(hero, i) { const h = this.S.heroes[hero], g = this.S.gear[i]; if (!g || !FK.Kit.canWear(h, g)) return false; const s = FK.Kit.slot(g), old = h.gear[s]; this.S.gear.splice(i, 1); if (old) this.S.gear.push(old); h.gear[s] = g; const st = FK.stats(h); h.hp = Math.min(h.hp, st.hp); h.ink = Math.min(h.ink, st.ink); return true; }
    unwear(hero, slot) { const h = this.S.heroes[hero]; if (h.gear[slot] && slot === 'charm') { this.S.gear.push(h.gear[slot]); delete h.gear[slot]; } }
    /** Puts on the best of what is in the bag. */
    best(hero) { let n = 0; for (const s of ['weapon', 'armour', 'charm']) { const h = this.S.heroes[hero]; let b = -1, w = h.gear[s] ? FK.Kit.worth(h.gear[s]) : -1; this.S.gear.forEach((g, i) => { if (FK.Kit.slot(g) === s && FK.Kit.canWear(h, g) && FK.Kit.worth(g) > w) { w = FK.Kit.worth(g); b = i; } }); if (b >= 0) { this.wear(hero, b); n++; } } return n; }
    /** What can be made at this bench: known recipes. */
    recipes(at) { return this.S.recipes.map((r) => FK.RECIPES[r]).filter((r) => r && r.at === at); }
    canMake(r) { return Object.keys(r.need).every((k) => (this.S.bag[k] || 0) >= r.need[k]) && this.S.buttons >= (r.buttons || 0); }
    make(id, taps, bright) { const r = FK.RECIPES[id]; if (!r || !this.canMake(r) || (bright && !(this.S.bag.brightcrease > 0))) return null; for (const k in r.need) this.take(k, r.need[k]); this.S.buttons -= r.buttons || 0; const it = FK.ITEMS[r.make]; let out; if (it.type === 'food' || it.type === 'mat') { const n = (r.n || 1) + (taps.reduce((a, b) => a + b, 0) >= 5 ? 1 : 0); this.S.bag[r.make] = (this.S.bag[r.make] || 0) + n; out = { id: r.make, n }; } else { if (bright) this.take('brightcrease', 1); const g = FK.Kit.make(r.make, FK.Kit.grade(taps, bright), this.S.uid++ * 7919 + FK.hash(this.S.name)); this.S.gear.push(g); out = { gear: g }; } this.S.counts['make.' + r.make] = (this.S.counts['make.' + r.make] || 0) + 1; this.S.counts['make.any'] = (this.S.counts['make.any'] || 0) + 1; this.S.counts['make.' + r.at] = (this.S.counts['make.' + r.at] || 0) + 1; this.check(); return out; }
    canTemper(g) { if (g.t >= 5) return false; const c = FK.Kit.temperCost(g); return this.S.buttons >= c.buttons && Object.keys(c.mats).every((k) => (this.S.bag[k] || 0) >= c.mats[k]); }
    temper(g) { if (!this.canTemper(g)) return false; const c = FK.Kit.temperCost(g); this.S.buttons -= c.buttons; for (const k in c.mats) this.take(k, c.mats[k]); g.t++; this.S.counts.temper = (this.S.counts.temper || 0) + 1; this.check(); return true; }
    /** Food out of battle. */
    eat(id, hero) { const u = FK.ITEMS[id].use, S = this.S; if (!(S.bag[id] > 0) || !u || u.pow || u.st) return false; const T = u.to === 'allies' ? this.team : [S.heroes[hero]]; let did = false; for (const h of T) { const s = FK.stats(h); if (u.wake && h.hp <= 0) { h.hp = Math.round(s.hp * u.wake); did = true; } if (u.heal && h.hp > 0 && h.hp < s.hp) { h.hp = Math.min(s.hp, h.hp + Math.round(s.hp * u.heal)); did = true; } if (u.ink && h.ink < s.ink) { h.ink = Math.min(s.ink, h.ink + u.ink); did = true; } } if (did) S.bag[id]--; return did; }

    /* ---------------- fights ---------------- */
    fight(foes, o = {}) { this.mode = 'battle'; this.last = { foes, o, before: JSON.stringify([this.S.heroes, this.S.bag]), tries: o.tries || 0 }; this.battle = new FK.Battle({ party: this.team, foes, seed: this.dice.int(1e9) + 1, first: o.first, boss: o.boss, noFlee: o.noFlee, bag: this.S.bag, courage: this.S.courage || 0, easy: Math.min(5, o.tries || 0) }); this.battle.lose = !!o.lose; this.S.fights++; this.ui = { kind: 'battle' }; this.ev('battle', { first: o.first, boss: o.boss, song: o.song }); }
    /** After the last blow: prizes, or another try. */
    finish() {
      const B = this.battle, L = this.last, S = this.S; this.battle = null; this.ui = null; this.mode = 'walk'; S.courage = B.over === 'won' ? B.courage : 0; this.turnsAll = (this.turnsAll || 0) + B.turns; const g = L.o.group;
      if (B.over === 'fled') { if (g) { g.mad = false; const t = this.trail[25]; this.me.x = t[0]; this.me.y = t[1]; g.x = g.hx; g.y = g.hy; g.t = 3; } return; }
      if (B.over === 'lost' && !L.o.lose) { S.falls++; this.ui = { kind: 'lost', boss: L.o.boss }; return; }
      S.flags.tapped = B.good > 0 ? 1 : 0; if (L.o.lose) for (const h of this.team) FK.rest(h); else { const p = B.prize(this.lv, this.team.reduce((a, h) => a + (FK.stats(h).mods.loot || 0), 0)); for (const f of B.foes) { S.counts['slay.' + f.id] = (S.counts['slay.' + f.id] || 0) + 1; if (f.def0.tied) S.counts.loose = (S.counts.loose || 0) + 1; } if (g) { S.gone[this.key(g.def)] = g.def.once ? -1 : S.time; S.flags['beat.' + g.id] = 1; } this.win(p, g); }
      const next = L.o.scene || (B.over === 'won' && !S.flags.sawthread && B.foes.some((f) => f.def0.tied) && S.chapter > 0 ? 'thread1' : ''); if (next) this.stack.push({ list: FK.SCENES[next], i: 0, id: next }); if (this.stack.length) this.run();
    }
    win(p, g, easy) { const S = this.S; S.buttons += p.buttons; for (const k in p.loot) S.bag[k] = (S.bag[k] || 0) + p.loot[k]; const gear = p.gear.map((x) => { x.s = S.uid++ * 7919 + FK.hash(S.name); S.gear.push(x); return x; }); if (easy) for (const [id] of g.def.list) { S.counts['slay.' + id] = (S.counts['slay.' + id] || 0) + 1; if (FK.FOES[id].tied) S.counts.loose = (S.counts.loose || 0) + 1; } const up = this.xp(p.xp, true); this.ev('won', { xp: p.xp, buttons: p.buttons, loot: p.loot, gear, up, easy }); this.refresh(); this.changed(); }
    /** After losing: 0 try the same fight again (a little easier), 1 back to the last pond. */
    after(i) { const L = this.last, S = this.S; [S.heroes, S.bag] = JSON.parse(L.before); this.ui = null; if (i === 0) { for (const h of this.team) FK.rest(h); this.fight(L.foes, { ...L.o, tries: L.tries + 1 }); return; } this.stack = []; for (const h in S.heroes) FK.rest(S.heroes[h]); const p = S.ponds.find((q) => q.id === S.home); if (p) this.enter(p.map, p.x, p.y, 's'); else if (L.o.group) { this.me.x = this.trail[40][0]; this.me.y = this.trail[40][1]; } this.mode = 'walk'; }

    /* ---------------- quests ---------------- */
    quest(id, step = 0) { const S = this.S, Q = FK.QUESTS[id]; if (!Q) throw new Error('no quest ' + id); const fresh = S.quests[id] === undefined; if (S.quests[id] === 'done') return; S.quests[id] = step; S.counts['q.' + id] = this.baseFor(Q.steps[step]); if (fresh) { this.ev('quest', { id, how: 'new' }); if (Q.main || !S.track || S.quests[S.track] === 'done') S.track = id; } else this.ev('quest', { id, how: 'step' }); this.changed(); }
    baseFor(st) { const g = st && st.goal; return g && g[0] === 'slay' ? [].concat(g[1]).reduce((a, k) => a + (this.S.counts['slay.' + k] || 0), 0) : g && g[0] === 'make' && g[3] ? this.S.counts['make.' + g[1]] || 0 : 0; }
    /** How far a step is: [have, need]. */
    progress(id, i = this.S.quests[id]) { const S = this.S, st = FK.QUESTS[id].steps[i], g = st && st.goal; if (!g) return [0, 1]; const n = g[2] || 1; if (g[0] === 'slay') return [Math.min(n, [].concat(g[1]).reduce((a, k) => a + (S.counts['slay.' + k] || 0), 0) - (S.counts['q.' + id] || 0)), n]; if (g[0] === 'have') return [Math.min(n, S.bag[g[1]] || 0), n]; if (g[0] === 'flag') return [S.flags[g[1]] ? 1 : 0, 1]; if (g[0] === 'go') return [S.map === this.real(g[1]) ? 1 : 0, 1]; if (g[0] === 'make') return [Math.min(n, (S.counts['make.' + g[1]] || 0) - (g[3] ? S.counts['q.' + id] || 0 : 0)), n]; if (g[0] === 'each') return [g[1].filter((k) => S.counts['slay.' + k]).length, g[1].length]; if (g[0] === 'count') return [Math.min(n, S.counts[g[1]] || 0), n]; return [0, 1]; }
    check() { const S = this.S; for (let again = true; again;) { again = false; for (const id in S.quests) { const i = S.quests[id]; if (i === 'done') continue; const st = FK.QUESTS[id].steps[i]; if (!st || !st.goal || st.goal[0] === 'talk') continue; const [a, b] = this.progress(id); if (a >= b && i + 1 < FK.QUESTS[id].steps.length) { this.quest(id, i + 1); const e = this.events; for (let k = e.length - 2; k >= 0; k--) if (e[k].t === 'quest' && e[k].id === id && e[k].how === 'step') e.splice(k, 1); again = true; } } } }
    done(id) { const S = this.S, Q = FK.QUESTS[id]; if (S.quests[id] === 'done') return; S.quests[id] = 'done'; if (S.track === id) S.track = Object.keys(S.quests).find((q) => S.quests[q] !== 'done' && FK.QUESTS[q].main) || Object.keys(S.quests).find((q) => S.quests[q] !== 'done') || null; const r = Q.reward || {}, { xp, ...rest } = r; if (Object.keys(rest).length) this.give(rest); const n = Math.round(FK.foeXp(Q.lv || 1) * (xp || 0)); const up = n ? this.xp(n) : []; this.ev('quest', { id, how: 'done', reward: r, n, up }); this.changed(); }
    /** Three go, the others rest. Who rests takes the place of who goes. {me} always goes. */
    swap(out, inn) { const S = this.S, i = S.party.indexOf(out); if (!S.heroes[inn] || S.party.includes(inn)) return false; if (S.party.length < 3) S.party.push(inn); else if (i > 0) S.party[i] = inn; else return false; this.refresh(); this.ev('swap', { out, inn }); return true; }
    /** The quest board: what is on it now. */
    board() { const S = this.S; return Object.values(FK.QUESTS).filter((q) => q.board && q.ch <= S.chapter && FK.ok(S, q.when) && S.quests[q.id] !== 'done').map((q) => { const i = S.quests[q.id], on = i !== undefined; return { q, on, ready: on && i === q.steps.length - 1, have: on && i < q.steps.length - 1 ? this.progress(q.id) : null }; }); }
    post(id) { const e = this.board().find((b) => b.q.id === id); if (!e) return; if (!e.on) this.quest(id); else if (e.ready) this.done(id); }
    changed() { this.check(); this.refresh(); }
    /** Where the next step of a quest is: { map, x, y } or null. */
    where(id = this.S.track) { const i = this.S.quests[id]; if (id === null || id === undefined || i === undefined || i === 'done') return null; const st = FK.QUESTS[id].steps[i]; if (!st) return null; const near = (f) => { let b = null, bd = 1e9; for (const a of this.actors) if (f(a)) { const l = Math.hypot(a.x - this.me.x, a.y - this.me.y); if (l < bd) { bd = l; b = a; } } return b && { map: this.S.map, x: b.x, y: b.y, a: b }; }; if (st.goal && (st.goal[0] === 'slay' || st.goal[0] === 'each')) { const L = [].concat(st.goal[1]).filter((k) => st.goal[0] === 'slay' || !this.S.counts['slay.' + k]), n = near((a) => a.type === 'foes' && a.def.list.some(([f]) => L.includes(f))); if (n) return n; /* all beaten? they are back after a rest at a pond */ if (st.at && this.real(st.at[0]) === this.S.map) return near((a) => a.type === 'pond'); } if (st.goal && st.goal[0] === 'have') { const n = near((a) => a.type === 'node' && !a.empty && a.def.item === st.goal[1]); if (n) return n; } if (st.spots) { const L = st.spots.filter((q) => !this.S.flags[q[2]]), here = L.filter((q) => this.real(q[0]) === this.S.map); if (here.length) return this.whereIs(here[0][1], this.S.map) || (here[0][3] && this.whereIs(here[0][3], this.S.map)) || { map: this.S.map }; const far = (q) => { const e = this.wayOut(q[0]); return !e ? 1e9 : this.hops * 1000 + (e.link ? 500 : Math.hypot(e.x - this.me.x, e.y - this.me.y)); }; const q = L.sort((x, y) => far(x) - far(y))[0]; return q ? { map: this.real(q[0]) } : null; } if (st.at) { const [m0, a, b, c] = st.at, m = this.real(m0); if (Array.isArray(a)) { const L = a.filter((k, n) => !(b && this.S.flags[b[n]]) && !(c && c[n] && !FK.ok(this.S, c[n]))).map((k) => this.whereIs(k, m)).filter(Boolean); if (!L.length) return { map: m }; if (m !== this.S.map) return L[0]; const d = (o) => Math.hypot(o.x - this.me.x, o.y - this.me.y); return L.reduce((p, q) => (d(q) < d(p) ? q : p)); } if (typeof a === 'number') return { map: m, x: a + 0.5, y: b + 0.5 }; if (a) { const d = FK.mapOf(m).actors.find((q) => q.id === a); return this.whereIs(a, m) || (d ? { map: m, x: d.x, y: d.y } : { map: m }); } return { map: m }; } if (st.goal && st.goal[0] === 'talk') return this.whereIs(st.goal[1]); if (st.goal && st.goal[0] === 'go') return { map: st.goal[1] }; return null; }
    whereIs(id, map) { if ((!map || map === this.S.map) && this.map) { const a = this.actors.find((q) => q.id === id && !q.extra); if (a) return { map: this.S.map, x: a.x, y: a.y, a }; } for (const m of map ? [map] : Object.keys(FK.MAPS)) { const M = FK.mapOf(m), a = M.actors.find((q) => q.id === id && FK.ok(this.S, q.when)); if (a && (m === this.S.map || this.wayOut(m))) return { map: m, x: a.x, y: a.y, d: a }; } return null; }
    /** From this map towards another: the way out to take first. */
    wayOut(to, from = this.S.map, any) { to = this.real(to); const seen = { [from]: null }, line = [from]; while (line.length) { const m = line.shift(); if (m === to) { let k = m; this.hops = 1; while (seen[k] && seen[k][0] !== from) { k = seen[k][0]; this.hops++; } return seen[k] ? seen[k][1] : null; } const Q = FK.mapOf(m); for (const e of [...Q.exits, ...Q.links]) { const n = this.real(e.to[0]); if (!(n in seen) && (any || !e.need || FK.ok(this.S, e.need))) { seen[n] = [m, e]; line.push(n); } } } return null; }
    /** Where the arrow should point on this map. */
    /** With no quest to follow: whoever has something to say, here or behind a door, or the only way out. */
    lead() { const me = this.me, far = (a) => Math.hypot(a.x - me.x, a.y - me.y), out = (e) => ({ map: this.S.map, x: e.x + e.w / 2, y: e.y + e.h / 2, exit: e }), M = this.actors.filter((a) => a.type === 'npc' && this.mark(a.def)).sort((a, b) => far(a) - far(b))[0]; if (M) return { map: this.S.map, x: M.x, y: M.y, a: M }; const d = this.map.exits.filter((e) => e.door && this.doorMark(e)).sort((a, b) => far(a) - far(b))[0]; if (d) return out(d); return this.map.exits.length === 1 ? out(this.map.exits[0]) : null; }
    arrow(id = this.S.track) { const w = this.where(id); if (!w) return id && this.S.quests[id] !== 'done' ? null : this.lead(); if (w.map === this.S.map) return w.x === undefined ? null : w; const e = this.wayOut(w.map) || this.wayOut(w.map, this.S.map, true); if (!e || (e.need && !FK.ok(this.S, e.need))) return this.lead(); if (e.link) { const a = this.actors.find((q) => q.id === e.link); return a ? { map: this.S.map, x: a.x, y: a.y, a } : this.lead(); } return { map: this.S.map, x: e.x + e.w / 2, y: e.y + e.h / 2, exit: e }; }

    /* ---------------- scenes ---------------- */
    tell(id) { const s = FK.SCENES[id]; if (!s) throw new Error('no scene ' + id); this.stack.push({ list: s, i: 0, id }); this.told2 = (this.told2 || 0) + 1; if (this.stack.length === 1 || !this.running) this.run(); }
    reply(i = 0) { const u = this.ui; this.ui = null; if (u && u.kind === 'choice') { this.stack.push({ list: u.answers[i][1], i: 0 }); this.ev('chose', { i }); } if (u && u.kind === 'lost') { this.after(i); return; }
      if (u && u.kind === 'tune') this.result('tune.' + u.id, i ? 'win' : 'lose'); if (u && u.kind === 'rps') { const mine = 'RPS'[i], his = 'RPS'[this.dice.int(3)], v = FK.versus(mine, his); this.ev('rps', { mine, his, v }); this.result('rps', v > 0 ? 'win' : v < 0 ? 'lose' : 'draw'); this.hold = 1.6; return; } this.run(); }
    /** Remembers how a small game went: flags like rps.win. */
    result(k, how) { for (const h of ['win', 'lose', 'draw']) delete this.S.flags[`${k}.${h}`]; this.S.flags[`${k}.${how}`] = 1; }
    run() {
      if (this.running || this.ui) return; this.running = true; let n = 0;
      while (this.stack.length && !this.ui && !this.hold && !this.wait && this.mode !== 'battle') { if (n++ > 5000) throw new Error('a scene never ends'); const f = this.stack[this.stack.length - 1]; if (f.i >= f.list.length) { this.stack.pop(); if (!this.stack.length) this.sceneOver(); continue; } this.order(f.list[f.i++]); }
      this.running = false;
    }
    sceneOver() { for (const a of this.actors) if (a.extra) a.gone = true; this.actors = this.actors.filter((a) => !a.extra || a.stays); this.cam = null; this.ev('sceneover', {}); this.changed(); const m = this.map; if (m && m.def.first && this.S.seen[m.id] === 1) this.S.seen[m.id] = 2; }
    order(l) {
      const S = this.S, [op, a, b, c, d] = l; switch (op) {
        case 'say': this.ui = { kind: 'say', who: a, text: this.words(b), mood: c }; break; case 'tell': this.ui = { kind: 'tell', text: this.words(a) }; break;
        case 'choice': this.ui = { kind: 'choice', text: this.words(a), answers: b.filter((x) => FK.ok(S, x[2])) }; break; case 'if': this.stack.push({ list: FK.ok(S, a) ? b : c, i: 0 }); break;
        case 'title': this.ui = { kind: 'title', text: a }; break; case 'toast': this.ev('toast', { text: a }); break;
        case 'set': S.flags[a] = 1; this.changed(); break; case 'unset': delete S.flags[a]; this.changed(); break; case 'chapter': S.chapter = +a; this.ev('chapter', { n: +a }); break;
        case 'give': this.give({ [a]: +(b || 1) }); break; case 'take': this.take(a, +(b || 1)); break; case 'gear': this.give({ gear: [[a, +(b || 0)]] }); break; case 'recipe': this.give({ recipe: l.slice(1) }); break;
        case 'xp': this.xp(Math.round(FK.foeXp(this.lv) * +a)); break; case 'heal': for (const h in S.heroes) FK.rest(S.heroes[h]); break;
        case 'quest': this.quest(a, +(b || 0)); break; case 'next': this.quest(a, S.quests[a] + 1); break; case 'done': this.done(a); break;
        case 'join': if (!S.heroes[a]) { S.heroes[a] = FK.newHero(a, Math.max(+(b || 1), this.lv)); const k = FK.HEROES[a].start || {}; for (const s in k) S.heroes[a].gear[s] = FK.Kit.make(k[s], 0, S.uid++); FK.rest(S.heroes[a]); } if (!S.party.includes(a) && S.party.length < 3) S.party.push(a); this.ev('join', { id: a }); this.refresh(); break;
        case 'swap': this.swap(a, b); break; case 'leave': S.party = S.party.filter((h) => h !== a); this.ev('leave', { id: a }); break; case 'equip': S.heroes[a].gear[b] = FK.Kit.make(c, +(d || 0), S.uid++); FK.rest(S.heroes[a]); this.ev('gear', { id: a }); break;
        case 'battle': { const t = this.actors.find((q) => q.id === a && q.type === 'foes'); if (t) this.fight(this.listOf(t), { group: t, boss: t.def.boss, noFlee: true, song: t.def.song, scene: t.def.after }); else throw new Error('no foes ' + a); break; }
        case 'duel': { const f = []; for (let k = 1; k + 1 < l.length; k += 2) f.push([l[k], +l[k + 1]]); this.fight(f, { noFlee: true, lose: l.includes('lose') }); break; } case 'count': S.counts[a] = (S.counts[a] || 0) + 1; this.changed(); break; case 'unpush': this.unpush(); break; case 'equipbest': this.best(a); break;
        case 'warp': this.enter(a, +b + 0.5, +c + 0.5, d || 's'); break; case 'shop': this.ui = { kind: 'shop', id: a }; break; case 'bench': this.ui = { kind: 'bench', at: a }; break; case 'board': this.ui = { kind: 'board', id: a }; break;
        case 'walk': case 'send': { const w = this.need(a), to = [+b + 0.5, +c + 0.5]; w.path = this.pathFor(w, to); w.speed = 3.4; w.then = d || null; w.stays = true; if (op === 'walk') this.wait = () => !w.path; break; }
        case 'place': { const w = this.need(a); w.x = +b + 0.5; w.y = +c + 0.5; w.dir = d || w.dir; w.path = null; break; } case 'face': this.need(a).dir = 'nesw'.includes(b) ? b : dirOf(this.need(b).x - this.need(a).x, this.need(b).y - this.need(a).y, 's'); break;
        case 'bring': { this.actors = this.actors.filter((q) => q.id !== a); this.actors.push({ id: a, type: 'npc', def: { soft: true }, art: l[5] || a, x: +b + 0.5, y: +c + 0.5, dir: d || 's', extra: true, going: 0 }); break; } case 'away': this.actors = this.actors.filter((q) => q.id !== a); break;
        case 'cam': this.cam = a === 'me' || a === undefined ? null : b === undefined ? { a: this.need(a) } : { x: +a + 0.5, y: +b + 0.5, zoom: +(c || 1) }; break; case 'wait': this.hold = +a; break;
        case 'emote': this.ev('emote', { a: this.need(a), k: b }); break; case 'sound': this.ev('sound', { id: a }); break; case 'song': this.ev('song', { id: a }); break; case 'shake': this.ev('shake', { n: +(a || 1) }); break; case 'fx': this.ev('fx', { id: a, x: +b + 0.5, y: +c + 0.5 }); break;
        case 'tune': this.ui = { kind: 'tune', id: a, notes: b.split('').map(Number) }; break; case 'rps': this.ui = { kind: 'rps', who: a }; break;
        case 'race': this.race = { id: a, t: +b, all: +b, x: +c + 0.5, y: +d + 0.5, ride: l.includes('ride') }; this.ev('race', { race: this.race }); break;
        case 'fade': this.ev('fade', { to: a }); this.hold = 0.6; break; case 'pose': this.need(a).pose = b === 'none' ? null : b; break; case 'picture': this.ui = { kind: 'picture', id: a }; break;
        case 'goto': this.stack[this.stack.length - 1].i = 1e9; this.stack.push({ list: FK.SCENES[a] || (() => { throw new Error('no scene ' + a); })(), i: 0, id: a }); break; case 'flee': this.stack = []; break; case 'save': this.ev('save', {}); break; case 'end': this.ui = { kind: 'end', id: a }; break;
        default: throw new Error('unknown order @' + op); }
    }
    need(id) { const a = this.find(id); if (!a) throw new Error(`${id} is not here (${this.S.map})`); return a; }
    pathFor(w, to) { const p = this.map.way(w.x, w.y, to[0], to[1], this.S.flags); return p && p.length > 1 ? p.slice(1) : [to]; }
    words(t) { return t.replace(/\{me\}/g, this.S.name).replace(/\{(\w+)\}/g, (_, k) => (FK.ITEMS[k] ? FK.ITEMS[k].name : k)); }
  }
  FK.Game = Game;
})(globalThis.FK);
