#!/usr/bin/env node
/* A stand-in player for the whole story. It walks, talks, fights, crafts and reads like a person would, and adds up how long
 * that takes: real distances, real words, real turns.
 *   node tools/playtest.js                 one careful look at the finished chapters
 *   node tools/playtest.js --check         fails when a chapter is too short, too long, too hard or needs grinding
 *   node tools/playtest.js --log           says what it does   */
'use strict';
const FK = require('../tests/load.js');

/* how a person spends time, in seconds */
const T = { word: 60 / 185, line: 0.7, turn: 5.2, foe: 2.9, fight: 7, craft: 14, menu: 9, wander: 1.6, title: 4 };

class Bot {
  /** skill: 0 beginner, 1 usual, 2 expert taps. side 0..1: how many side stories it does. */
  constructor(o = {}) { this.o = { skill: 1, side: 1, seed: 1, name: 'Bot', ...o }; this.dice = FK.dice(this.o.seed); this.G = new FK.Game(); this.G.dice = FK.dice(this.o.seed + 5); this.t = { walk: 0, read: 0, fight: 0, boss: 0, menu: 0, play: 0 }; this.stats = { fights: 0, lost: 0, words: 0, tries: {}, turns: 0, bosses: {}, lv: {}, repeats: 0 }; this.bad = {}; this.notes = []; this.skip = new Set(Object.values(FK.QUESTS).filter((q) => !q.main && this.dice() > this.o.side).map((q) => q.id)); this.G.fresh(this.o.name); this.seen = new Set(); }
  say(...a) { if (this.o.log) console.log(`${(this.total() / 60).toFixed(1).padStart(6)}m L${this.G.lv}`, ...a); }
  total() { return Object.values(this.t).reduce((a, b) => a + b, 0); }
  read(text) { const n = text.split(/\s+/).length; this.stats.words += n; this.t.read += n * T.word + T.line; }
  events() { for (const e of this.G.events) { if (e.t === 'quest') this.say(`quest ${e.how}: ${FK.QUESTS[e.id].name}`, e.how === 'step' ? '- ' + FK.QUESTS[e.id].steps[this.G.S.quests[e.id]].text : ''); if (e.t === 'join') this.say('joins:', e.id); if (e.t === 'enter') this.say('enters', e.map); } this.G.events.length = 0; }

  /* ---------------- answering ---------------- */
  answer() {
    const G = this.G, u = G.ui; switch (u.kind) {
      case 'say': case 'tell': this.read(u.text); G.reply(); break; case 'title': case 'picture': this.t.read += u.id === 'none' ? 0 : T.title; G.reply(); break;
      case 'choice': { this.read(u.text); u.answers.forEach((a) => this.read(a[0])); let i = this.dice.int(u.answers.length); if (/pull it|ready/i.test(u.text)) i = 0; G.reply(i); break; }
      case 'battle': this.battle(); break; case 'lost': this.stats.lost++; this.t.menu += 4; this.say('LOST', JSON.stringify(G.last.foes)); G.reply(0); break;
      case 'tune': this.t.play += 14; G.reply(this.dice() < 0.45 + this.o.skill * 0.25 ? 1 : 0); break; case 'rps': this.t.play += 4; G.reply(this.dice.int(3)); break;
      case 'shop': this.shop(FK.SHOPS[u.id]); G.reply(); break; case 'bench': this.bench(u.at); G.reply(); break; case 'board': this.board(); G.reply(); break; case 'pond': this.talents(); this.t.menu += 3; G.reply(); break; case 'end': this.ended = u.id; G.reply(); break; default: throw new Error('the bot does not know ' + u.kind); }
  }
  battle() {
    const G = this.G, B = G.battle, boss = B.boss, key = B.foes.map((f) => f.id).join('+'); const k = boss ? 'boss' : 'fight'; this.stats.fights++; const t0 = this.t[k]; this.t[k] += T.fight; let n = 0;
    while (!B.over) { const u = B.next(); if (++n > 400) throw new Error('endless fight ' + key); if (u.side === 'h') { const a = FK.think(B, u, this.o.skill), m = B.blows(u, a); B.act(u, a, Array.from({ length: m }, () => FK.tapLike(this.dice, this.o.skill))); this.t[k] += T.turn; } else { const p = B.plan(u); B.act(u, p, Array.from({ length: 6 }, () => FK.tapLike(this.dice, this.o.skill))); this.t[k] += T.foe; } }
    this.stats.turns += n; if (boss && !B.lose) this.stats.bosses[key] = this.stats.bosses[key] || { tries: 0, turns: 0 }, this.stats.bosses[key].tries++, this.stats.bosses[key].turns = n, this.stats.bosses[key].lv = G.lv, this.stats.bosses[key].hp = Math.round(100 * B.heroes.reduce((a, h) => a + h.hp / h.max, 0) / B.heroes.length); this.say(boss ? 'BOSS' : 'fight', key, B.over, `${n} turns`, `${Math.round(this.t[k] - t0)}s`, 'health ' + B.heroes.map((h) => Math.round(100 * h.hp / h.max)).join('/')); G.finish(); this.events(); this.fit(); this.eat();
  }
  /** Wears the best there is, and mends on the way. */
  fit() { const G = this.G; for (const h in G.S.heroes) this.t.menu += G.best(h) * 4; }
  eat() { const S = this.G.S; for (const h of this.G.team) { const m = FK.stats(h); for (const id of ['smoothstone', 'pondpie', 'lilytea']) while (S.bag[id] > (id === 'lilytea' ? 1 : 0) && (id === 'smoothstone' ? h.hp <= 0 : h.hp > 0 && h.hp < m.hp * 0.45)) { if (!this.G.eat(id, h.id)) break; this.t.menu += 3; } } }
  talents() { const G = this.G; for (const h of Object.values(G.S.heroes)) { const n = FK.openTalents ? FK.openTalents(h) : 0; void n; const d = FK.HEROES[h.id]; FK.TALENT_AT.forEach((lv, i) => { if (h.lv >= lv && d.talents[i] && h.talents[i] === undefined) { h.talents[i] = this.dice.int(2); this.t.menu += 8; } }); } }
  shop(s) { const G = this.G, S = G.S; this.t.menu += T.menu; const want = [['lilytea', 4], ['smoothstone', 1], ['inkberry', 1]]; for (const [id, n] of want) while ((S.bag[id] || 0) < n && s.sells.includes(id) && G.buy(id)); }
  bench(at) {
    const G = this.G, S = G.S; this.t.menu += 4; this.benched = this.benched || {}; this.benched[S.map + at] = this.sum(); const taps = () => [0, 0, 0].map(() => FK.tapLike(this.dice, this.o.skill));
    for (const r of G.recipes(at)) { const it = FK.ITEMS[r.make]; if (!G.canMake(r)) continue; if (it.type === 'food') { for (let k = 0; k < 2 && (S.bag[r.make] || 0) < 4 && G.canMake(r); k++) { G.make(r.id, taps()); this.t.menu += T.craft; } continue; }
      const g = FK.Kit.make(r.make, 1), sl = FK.Kit.slot(g), h = Object.values(S.heroes).find((q) => FK.Kit.canWear(q, g) && (!q.gear[sl] || FK.Kit.worth(q.gear[sl]) < FK.Kit.worth(g) * 0.97)); if (!h) continue; const o = G.make(r.id, taps(), S.bag.brightcrease > 0 && it.lv >= 3); this.t.menu += T.craft; this.say('makes', FK.Kit.name(o.gear)); this.fit(); }
    if (at === 'forge') for (const h of Object.values(S.heroes)) { const g = h.gear.weapon; while (g && g.t < 2 && G.temper(g)) this.t.menu += 5; } this.fit(); this.events();
  }
  board() { const G = this.G; this.t.menu += T.menu; for (const e of G.board()) { if (this.skip.has(e.q.id)) continue; if (!e.on || e.ready) G.post(e.q.id); } this.events(); }
  sum() { const S = this.G.S; return JSON.stringify([S.recipes.length, Math.floor(Object.values(S.bag).reduce((a, b) => a + b, 0) / 8)]); }

  /* ---------------- walking ---------------- */
  cell(a) { return [Math.floor(a.x), Math.floor(a.y)]; }
  stand(x, y) { const G = this.G; return G.actors.some((a) => a !== this.goal && (a.solid || a.type === 'npc') && a.type !== 'plate' && Math.hypot(a.x - x, a.y - y) < (a.type === 'block' ? 0.72 : 0.6)); }
  way(x, y, stop = 0) { const G = this.G; return G.map.way(G.me.x, G.me.y, x, y, G.S.flags, (u, v) => this.stand(u, v) || G.map.exits.some((e) => !(x >= e.x - 0.01 && y >= e.y - 0.01 && x < e.x + e.w && y < e.y + e.h) && u >= e.x && v >= e.y && u < e.x + e.w && v < e.y + e.h && (!e.door || v - e.y < 0.6)), stop); }
  /** Follows a path until it ends or something happens. push: keep leaning at the end for this long. */
  follow(p, near) { const G = this.G, map = G.S.map; let stuck = 0; for (let i = 1; i < p.length;) { const me = G.me, [x, y] = p[i], dx = x - me.x, dy = y - me.y, d = Math.hypot(dx, dy); if (d < 0.14) { i++; continue; } if (near && near()) return 'near'; const k = Math.min(1, d / 0.18), bx = me.x, by = me.y; this.tick({ x: dx / d * k, y: dy / d * k }); if (G.ui || G.mode !== 'walk' || G.S.map !== map || G.stack.length) return 'stop'; if (Math.hypot(G.me.x - bx, G.me.y - by) < 0.01) { if (++stuck > 25) return 'stuck'; } else stuck = 0; } return 'there'; }
  tick(inp) { const G = this.G, t = G.S.time; G.step(1 / 30, inp); this.t.walk += (G.S.time - t) * (inp ? T.wander : 1); }
  /** Goes to someone or something and uses it. */
  reach(a) { const G = this.G; this.goal = a; const solid = a.solid || a.type === 'npc', p = this.way(a.x, a.y, solid ? 1 : 0); if (!p) return 'noway'; const r = this.follow(p, () => { const n = G.near(); return n && n.a === a; }); if (r === 'stop') return r; const n = G.near(); if (!n || n.a !== a) { const dx = a.x - G.me.x, dy = a.y - G.me.y, l = Math.hypot(dx, dy); if (l > 0.05) for (let i = 0; i < 6 && !G.ui && G.mode === 'walk'; i++) this.tick({ x: dx / l * 0.4, y: dy / l * 0.4 }); } const m = G.near(); if (!m || m.a !== a) return r === 'stuck' ? 'stuck' : 'noreach'; G.use(); this.events(); return 'used'; }
  /** Pushes blocks onto their plates: tries out pushes in its head first. */
  solve() {
    const G = this.G, M = G.map, blocks = G.actors.filter((a) => a.type === 'block'), plates = G.actors.filter((a) => a.type === 'plate' && !G.S.flags[a.def.group]); if (!blocks.length || !plates.length) return false; G.unpush(); this.t.play += 25; const W = M.w, key = (b, m) => b.slice().sort((x, y) => x - y).join() + '|' + m, wall = (i) => { const x = i % W, y = (i / W) | 0; return !M.free(x + 0.5, y + 0.5, M.height(x + 0.5, y + 0.5), G.S.flags) || G.actors.some((a) => a.solid && a.type !== 'block' && Math.floor(a.x) === x && Math.floor(a.y) === y) || G.actors.some((a) => (a.type === 'look' || a.type === 'npc') && Math.floor(a.x) === x && Math.floor(a.y) === y); };
    const D = [1, -1, W, -W], goals = plates.map((p) => Math.floor(p.y) * W + Math.floor(p.x)), region = (b, s) => { const seen = new Set([s]), q = [s]; let low = s; while (q.length) { const i = q.pop(); if (i < low) low = i; for (const d of D) { const j = i + d; if (!seen.has(j) && !b.includes(j) && !wall(j)) { seen.add(j); q.push(j); } } } return [seen, low]; };
    const b0 = blocks.map((b) => Math.floor(b.hy) * W + Math.floor(b.hx)), s0 = Math.floor(G.me.y) * W + Math.floor(G.me.x), q = [[b0, s0, []]], done = new Set([key(b0, region(b0, s0)[1])]); let best = null;
    while (q.length && !best) { const [b, s, how] = q.shift(), [seen] = region(b, s); if (goals.every((g) => b.includes(g))) { best = how; break; } b.forEach((c, n) => { for (const d of D) if (seen.has(c - d) && !b.includes(c + d) && !wall(c + d)) { const nb = b.slice(); nb[n] = c + d; const k = key(nb, region(nb, c)[1]); if (!done.has(k)) { done.add(k); q.push([nb, c, [...how, [n, d]]]); } } }); if (done.size > 60000) return false; }
    if (!best) return false; for (const [n, d] of best) { const b = blocks[n], dx = d === 1 ? 1 : d === -1 ? -1 : 0, dy = d === W ? 1 : d === -W ? -1 : 0; for (let tries = 0; tries < 4; tries++) { const p = this.way(b.x - dx, b.y - dy); if (!p) return false; const r = this.follow(p); if (r === 'stop') return true; if (r === 'there') break; } const x = b.x, y = b.y; for (let i = 0; i < 60 && Math.hypot(b.x - x, b.y - y) < 0.99; i++) this.tick({ x: dx * 0.7, y: dy * 0.7 }); for (let i = 0; i < 12; i++) this.tick(); if (Math.hypot(b.x - x, b.y - y) < 0.9) return false; } this.events(); this.say('puzzle solved'); return true;
  }

  /* ---------------- what next? ---------------- */
  /** Everything worth doing, nearest first. */
  next() {
    const G = this.G, S = G.S, me = G.me, L = [], far = (x, y) => Math.hypot(x - me.x, y - me.y), add = (score, f, name) => { if ((this.bad[name] || 0) < 3) L.push({ score, f, name }); };
    const mine = (a) => { const t = (a.def.talk || []).find((q) => FK.ok(S, q[0])); return t && t[2]; };
    for (const a of G.actors) { const d = far(a.x, a.y), n = `${S.map}:${a.id}`; if (a.type === 'npc' && mine(a)) { if (mine(a) === '!' && this.skipScene(a)) continue; add(d - 30, () => this.reach(a), n + ':talk'); } if (a.type === 'chest' && !a.open && d < 60) add(d + (d < 12 ? -10 : 15), () => this.reach(a), n); if (a.type === 'node' && !a.empty && d < 7) add(d, () => this.reach(a), n); if (a.type === 'pond') { const hurt = G.team.reduce((x, h) => x + h.hp / FK.stats(h).hp, 0) / G.team.length, dry = G.team.reduce((x, h) => x + h.ink / FK.stats(h).ink, 0) / G.team.length; if (hurt < 0.45 || dry < 0.15 || (!S.ponds.some((p) => p.id === a.def.id) && d < 14)) add(d - 40, () => this.reach(a), n + ':rest' + S.fights); }
      if (a.type === 'bench' && (!this.benched || this.benched[S.map + a.def.kind] !== this.sum())) add(d - 5, () => this.reach(a), n + S.fights); if (a.type === 'npc' && a.def.art === 'board' && G.board().some((e) => !this.skip.has(e.q.id) && (!e.on ? e.q.lv <= G.lv + 1 : e.ready))) add(d - 20, () => this.reach(a), n + S.fights); if (a.type === 'npc' && !mine(a) && !this.seen.has(n) && d < 20 && a.def.art !== 'board') add(d + 4, () => { this.seen.add(n); return this.reach(a); }, n + ':chat'); }
    for (const id in S.quests) { if (S.quests[id] === 'done' || this.skip.has(id)) continue; const Q = FK.QUESTS[id], st = Q.steps[S.quests[id]], w = G.where(id); if (!Q.main && Q.lv > G.lv + 1) continue;
      if (st.goal && st.goal[0] === 'slay') { for (const a of G.actors) if (a.type === 'foes' && a.def.list.some(([f]) => f === st.goal[1])) add(far(a.x, a.y) + 10, () => this.hunt(a), `${S.map}:${a.id}:hunt${S.fights}`); } if (st.goal && st.goal[0] === 'each') { for (const a of G.actors) if (a.type === 'foes' && a.def.rare && !S.counts['slay.' + a.def.list[0][0]]) add(far(a.x, a.y) + 12, () => this.hunt(a), `${S.map}:${a.id}:rare${S.fights}`); }
      if (st.goal && st.goal[0] === 'have') for (const a of G.actors) if ((a.type === 'node' && !a.empty && a.def.item === st.goal[1])) add(far(a.x, a.y) + 2, () => this.reach(a), `${S.map}:${a.id}:need`); if (st.goal && st.goal[0] === 'have' && st.goal[1] === 'peg') for (const a of G.actors) if (a.def.art === 'peg') add(far(a.x, a.y) + 6, () => this.reach(a), `${S.map}:${a.id}:need${S.fights}`); if (st.goal && ['have', 'count'].includes(st.goal[0])) for (const a of G.actors) if (['letter', 'cage'].includes(a.def.art) || /^(snail|alto|mezzo|bass)/.test(a.id)) add(far(a.x, a.y) + 4, () => this.reach(a), `${S.map}:${a.id}:need${S.fights}`);
      if (!w) continue; if (w.map === S.map) { const t = w.a; if (t && t.type === 'foes') add(far(t.x, t.y) + (Q.main ? 25 : 10), () => this.hunt(t), `${S.map}:${t.id}:q${S.fights}`); else if (t) add(far(t.x, t.y) + (Q.main ? 20 : 5), () => this.reach(t), `${S.map}:${t.id}:q${id}${S.quests[id]}`); else if (w.x !== undefined && (st.goal[0] !== 'have' || !G.actors.some((q) => q.type === 'node' && q.def.item === st.goal[1]))) add(far(w.x, w.y) + 20, () => this.go(w.x, w.y), `${S.map}:go${id}${S.quests[id]}`); } else { const r = G.arrow(id) || {}, e = r.exit; if (r.a) add(150 + far(r.x, r.y) * 0.5, () => this.reach(r.a), `${S.map}:lead${r.a.id}:${id}${S.quests[id]}`); if (e) add(200 + (Q.main ? 60 : 0) + far(e.x, e.y) * 0.5, () => this.leave(e), `${S.map}>${e.to[0]}:${id}${S.quests[id]}:${S.fights}`); } }
    for (const e of G.map.exits) if (e.door && G.doorMark(e)) { const M = FK.mapOf(e.to[0]).actors.filter((a) => a.type === 'npc' && FK.ok(S, a.when) && G.mark(a)); if (M.some((a) => G.mark(a) === '?' || !this.skipScene({ def: a }))) add(far(e.x, e.y), () => this.leave(e), `${S.map}>${e.to[0]}:mark${Object.values(S.quests).join('')}`); }
    for (const e of G.map.exits) if (e.door && FK.MAPS[e.to[0]].indoor && (!e.need || FK.ok(S, e.need))) { const b = FK.mapOf(e.to[0]).actors.find((a) => a.type === 'bench' && this.benched && this.benched[e.to[0] + a.kind] && this.benched[e.to[0] + a.kind] !== this.sum()); if (b) add(far(e.x, e.y) + 15, () => this.leave(e), `${S.map}>${e.to[0]}:bench${this.sum()}`); }
    if (!S.track) for (const e of G.map.exits) if (!e.need || FK.ok(S, e.need)) add(600 + 200 * ((this.gone = this.gone || {})[S.map + e.to[0]] || 0) + far(e.x, e.y), () => { this.gone[S.map + e.to[0]] = (this.gone[S.map + e.to[0]] || 0) + 1; return this.leave(e); }, `${S.map}>${e.to[0]}:look${S.fights}`);
    L.sort((a, b) => a.score - b.score); return L;
  }
  skipScene(a) { const G = this.G, t = (a.def.talk || []).find((q) => FK.ok(G.S, q[0])); if (!t) return false; const m = JSON.stringify(FK.SCENES[t[1]]).match(/"quest","([\w-]+)"/); return m && this.skip.has(m[1]); }
  go(x, y) { const p = this.way(x, y); if (!p) return 'noway'; return this.follow(p); }
  leave(e) { const G = this.G, from = G.S.map; const y = e.door ? e.y + 0.45 : e.y + e.h / 2, p = this.way(e.x + Math.min(0.5, e.w / 2), e.y + 0.5); if (!p) return 'noway'; const r = this.follow(p); if (G.S.map === from && !G.ui) for (let i = 0; i < 14 && G.S.map === from && !G.ui; i++) this.tick({ x: 0, y: e.door || y < 3 ? -1 : e.y > G.map.h - 3 ? 1 : -1 }); void r; return G.S.map !== from ? 'left' : r; }
  hunt(a) { const G = this.G; for (let k = 0; k < 40; k++) { if (!G.actors.includes(a)) return 'gone'; const p = this.way(a.x, a.y, 0) || this.way(a.x, a.y, 1); if (!p) return 'noway'; const r = this.follow(p.slice(0, Math.max(2, Math.min(p.length, 8)))); if (r === 'stop') return r; } return 'stuck'; }
  /** Something is in the way: levers and blocks. */
  open() { const G = this.G; for (const a of G.actors) if (a.type === 'lever' && !G.S.flags[a.def.flag]) { const p = this.way(a.x, a.y, 1); if (p) { this.goal = a; const r = this.reach(a); if (r === 'used' || r === 'stop') return true; } } return this.solve(); }

  /** Plays until the story ends or nothing is left. */
  play(until = () => false, limit = 60000) {
    const G = this.G; let idle = 0; for (let n = 0; n < limit; n++) { this.events(); this.stats.lv[G.S.chapter] = G.lv; if (until(G) || this.ended) return this; if (G.ui) { this.answer(); idle = 0; continue; } if (G.stack.length || G.hold || G.wait) { this.tick(); if (++idle > 3000) throw new Error('a scene waits for ever: ' + (G.stack[0] || {}).id); continue; }
      if (G.race) { const r = G.race; const p = this.way(r.x, r.y); if (p) this.follow(p); if (G.race) this.tick({ x: 0, y: 0 }); continue; }
      const L = this.next(); if (!L.length) { if (!this.open()) return this; continue; } let ok = false; for (const c of L.slice(0, 12)) { const r = c.f(); if (r === 'noway') { if (/:q|:go/.test(c.name) && (this.tried = this.tried || {})[c.name] !== Object.keys(G.S.flags).length) { this.tried[c.name] = Object.keys(G.S.flags).length; if (this.open()) { ok = true; break; } } this.bad[c.name] = (this.bad[c.name] || 0) + 0.34; continue; } if (r === 'stuck' || r === 'noreach') this.bad[c.name] = (this.bad[c.name] || 0) + 1; else if (r === 'there') this.bad[c.name] = (this.bad[c.name] || 0) + 0.34; else if (!/:rest|:hunt/.test(c.name)) this.bad[c.name] = (this.bad[c.name] || 0) + 0.12; ok = true; this.lastDid = c.name + ' ' + r; break; }
      if (ok) idle = 0; else if (!this.open() && ++idle > 4) { this.say('nothing left to do'); return this; } }
    throw new Error('too long: ' + this.lastDid);
  }
  report() { const h = (s) => (s / 60).toFixed(0); return { minutes: +h(this.total()), parts: Object.fromEntries(Object.entries(this.t).map(([k, v]) => [k, +h(v)])), ...this.stats, level: this.G.lv, done: Object.entries(this.G.S.quests).filter(([, v]) => v === 'done').length, open: Object.entries(this.G.S.quests).filter(([, v]) => v !== 'done').map(([k, v]) => k + ':' + v), buttons: this.G.S.buttons, ended: this.ended }; }
}
module.exports = { Bot, FK };

if (require.main === module) {
  const arg = (k, d) => { const i = process.argv.indexOf('--' + k); return i < 0 ? d : process.argv[i + 1]; }, has = (k) => process.argv.includes('--' + k);
  const one = (o) => { const b = new Bot(o); try { b.play(); } catch (e) { b.stopped = e.message; if (o.log) console.log(e.stack); } return { ...b.report(), stopped: b.stopped }; };
  if (has('one')) { console.log(JSON.stringify(one(JSON.parse(arg('one'))))); process.exit(0); }
  if (!has('check')) { const r = one({ skill: +arg('skill', 1), side: +arg('side', 1), seed: +arg('seed', 1), log: has('log') }); console.log(JSON.stringify(r, null, 1)); process.exit(0); }
  /* the check: beginners, usual players and experts, those who do every side story and those who hurry */
  const { spawn } = require('child_process'), JOBS = []; for (const [skill, side] of [[0, 1], [0, 0.3], [1, 1], [1, 0.5], [1, 0], [2, 1], [2, 0]]) for (let seed = 1; seed <= 3; seed++) JOBS.push({ skill, side, seed }); const out = [], NAME = ['beginner', 'usual', 'expert'];
  const next = () => { const o = JOBS.shift(); if (!o) return null; return new Promise((ok) => { const p = spawn(process.execPath, [__filename, '--one', JSON.stringify(o)]); let s = ''; p.stdout.on('data', (d) => { s += d; }); p.on('close', () => { try { out.push({ o, r: JSON.parse(s) }); } catch { out.push({ o, r: { stopped: 'crashed ' + s.slice(0, 200) } }); } ok(next()); }); }); };
  Promise.all([next(), next(), next()]).then(() => {
    const bad = []; out.sort((a, b) => a.o.skill - b.o.skill || b.o.side - a.o.side || a.o.seed - b.o.seed);
    for (const { o, r } of out) { const n = `${NAME[o.skill]}, ${Math.round(o.side * 100)}% of the side stories, #${o.seed}`; if (r.stopped || r.ended !== 'ch1') { bad.push(`${n}: did not finish (${r.stopped || 'open: ' + r.open})`); continue; } const tries = Object.values(r.bosses).map((b) => b.tries), most = Math.max(...tries); console.log(`${n.padEnd(46)} ${String(r.minutes).padStart(4)} min  level ${r.level}  fights ${r.fights}  lost ${r.lost}  bosses ${Object.entries(r.bosses).map(([k, b]) => `${k}:${b.tries}x${b.turns}t${b.hp}%`).join(' ')}  ${JSON.stringify(r.parts)}`);
      if (o.side === 1 && o.skill === 1 && (r.minutes < 150 || r.minutes > 270)) bad.push(`${n}: ${r.minutes} minutes`); if (r.lost > r.fights * 0.2) bad.push(`${n}: lost ${r.lost} of ${r.fights}`); if (most > (o.skill ? 3 : 5)) bad.push(`${n}: a boss took ${most} tries`); if (o.side >= 0.5 && (r.level < 6 || r.level > 9)) bad.push(`${n}: ends at level ${r.level}`); }
    console.log(bad.length ? 'NOT GOOD:\n' + bad.join('\n') : 'All good.'); process.exit(bad.length ? 1 : 0); });
}
