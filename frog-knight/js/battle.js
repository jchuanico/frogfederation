/* Frog Knight: the battle rules, without any drawing. The page, the tests and the stand-in player all use this file.
 *   const B = new FK.Battle({ party: [hero...], foes: [[id, lv]...], seed, first })
 *   while (!B.over) { const u = B.next(); if (u.side === 'h') B.act(u, { do: 'attack', to: foe }, taps); else B.act(u, B.plan(u), blocks); }
 * act() returns what happened, in order, for the picture to show. Taps are 0 missed, 1 good, 2 perfect: one for each blow. */
'use strict';
(function (FK) {
  const TAP = [1, 1.25, 1.5], BLOCK = [1, 0.7, 0.4];
  class Battle {
    constructor(o) {
      this.dice = FK.dice(o.seed || 1); this.boss = !!o.boss; this.courage = o.courage || 0; this.bag = o.bag || {}; this.turns = 0; this.taps = 0; this.over = null; this.log = []; this.used = {}; this.noFlee = !!(o.boss || o.noFlee); this.easy = o.easy || 0;
      this.heroes = o.party.map((h, i) => { const s = FK.stats(h), d = FK.HEROES[h.id]; return { side: 'h', i, id: h.id, hero: h, name: h.name || d.name, lv: h.lv, kind: d.kind, max: s.hp, hp: Math.min(h.hp, s.hp), inkMax: s.ink, ink: Math.min(h.ink, s.ink), atk: s.atk, def: s.def, spd: s.spd, mods: s.mods, st: {}, at: 0, flat: h.hp <= 0 }; });
      this.foes = []; for (const [id, lv] of o.foes) this.add(id, lv); this.units().forEach((u) => { u.at = (100 / this.speed(u)) * (0.6 + this.dice() * 0.3); if (o.first === 'h' && u.side === 'f') u.at += 9; if (o.first === 'f' && u.side === 'h') u.at += 5; });
      for (const u of this.heroes) if (u.mods.ward && !u.flat) this.give(u, ['shield', 3, u.mods.ward], u, []);
    }
    add(id, lv) { const s = FK.foeStats(id, lv), d = FK.FOES[id]; if (!d) throw new Error('no foe called ' + id); const n = this.foes.filter((f) => f.id === id).length, u = { side: 'f', i: this.foes.length, id, def0: d, name: d.name + (n ? ' ' + 'ABCDEFG'[n] : ''), lv, kind: d.kind, max: Math.round(s.hp * (1 - 0.07 * this.easy)), hp: Math.round(s.hp * (1 - 0.07 * this.easy)), atk: s.atk * Math.max(0.25, 1 - 0.12 * this.easy), def: s.def, spd: s.spd, folds: d.folds, foldMax: d.folds, st: {}, at: 0, wind: null, crumpled: false, flat: false, phase: 0, done: {}, mods: {}, turn: 0 }; this.foes.push(u); return u; }
    units() { return [...this.heroes, ...this.foes]; } up(side) { return (side === 'h' ? this.heroes : this.foes).filter((u) => !u.flat); }
    speed(u) { return u.spd * (1 + (u.st.quick ? u.st.quick.v : 0) - (u.st.slow ? u.st.slow.v : 0)); }
    /** Who moves now. */
    next() { const l = this.units().filter((u) => !u.flat); let b = l[0]; for (const u of l) if (u.at < b.at - 1e-9) b = u; return b; }
    /** The next n turns, for the line at the top of the screen. */
    order(n) { const l = this.units().filter((u) => !u.flat).map((u) => ({ u, at: u.at, d: 100 / this.speed(u) })), out = []; while (out.length < n && l.length) { let b = l[0]; for (const x of l) if (x.at < b.at - 1e-9) b = x; out.push(b.u); b.at += b.d; } return out; }
    skills(u) { return FK.skillsOf(u.hero); }
    cost(u, s) { const m = u.mods.sk && u.mods.sk[s.id]; return Math.max(0, (s.ink || 0) + ((m && m.ink) || 0)); }
    /** Can this be done now? */
    can(u, a) { if (a.do === 'skill') { const s = FK.SKILLS[a.id]; return u.ink >= this.cost(u, s); } if (a.do === 'grand') return this.courage >= 100; if (a.do === 'item') return (this.bag[a.id] || 0) > 0; if (a.do === 'flee') return !this.noFlee; return true; }
    /** How many taps this asks for. */
    blows(u, a) { const s = a.do === 'attack' ? { pow: 1 } : a.do === 'item' ? FK.ITEMS[a.id].use : a.do === 'grand' ? FK.HEROES[u.id].grand : FK.SKILLS[a.id]; if (!s || !(s.pow || s.mend)) return 0; const m = (u.mods.sk && u.mods.sk[s.id]) || {}; return (s.hits || 1) + (m.hits || 0); }
    targets(to, side, t) { const mine = this.up(side), other = this.up(side === 'h' ? 'f' : 'h'); if (to === 'foe' || to === 'hero') return [t && !t.flat ? t : other[0]].filter(Boolean); if (to === 'foes' && side === 'h') return other; if (to === 'heroes') return other; if (to === 'allies' || to === 'foes') return mine; return [t || mine[0]]; }

    give(v, [name, turns, amount], from, ev) { if (name === 'stony') { if ((v.def0 && v.def0.boss) || v.noStone > this.turns) return; v.noStone = this.turns + 9; v.wind = null; } if (name === 'alight' && (v.st.soggy || (v.def0 && v.def0.hot))) { if (v.st.soggy) { delete v.st.soggy; ev.push({ t: 'clean', to: v, name: 'soggy' }); } return; } if (name === 'soggy' && v.st.alight) this.douse(v, ev); const M = FK.might(from.lv); if (name === 'shield') { const x = Math.round(M * (amount || 1)); v.st.shield = { n: turns, v: Math.max(x, v.st.shield ? v.st.shield.v : 0) }; } else v.st[name] = { n: turns + (v === from ? 1 : 0), v: amount || 0 }; ev.push({ t: 'state', to: v, name, good: FK.STATES[name].good }); }
    /** The fire goes out. */
    douse(v, ev) { if (!v.st.alight) return; delete v.st.alight; ev.push({ t: 'clean', to: v, name: 'alight' }); }
    feel(x) { this.courage = FK.clamp(this.courage + x, 0, 100); }
    /** One blow. */
    hit(u, v, s, tap, ev) {
      if (v.flat) return; const mk = (u.mods.sk && u.mods.sk[s.id]) || {}, any = s.kind === '*', kind = any ? FK.LOSES[v.kind] : s.kind || u.kind, vs = any ? 1 : FK.versus(kind, v.kind), D = v.def * (1 - (v.st.soggy ? v.st.soggy.v : 0)), A = u.atk * (1 + (u.st.brave ? u.st.brave.v : 0) - (u.st.faint ? u.st.faint.v : 0));
      let d = (s.pow || 1) * (1 + (mk.pow || 0)) * (A * A) / (A + D) * (0.95 + this.dice() * 0.1); const out = { t: 'hit', from: u, to: v, kind, vs, tap, id: s.id }, wet = v.def0 && v.def0.hot && s.st && (Array.isArray(s.st[0]) ? s.st : [s.st]).some((x) => x[0] === 'soggy'); if (wet) { d *= 1.5; out.fizz = true; }
      if (u.side === 'h') {
        d *= (vs > 0 ? 1.5 : vs < 0 ? 0.6 : 1) * (TAP[tap] + (tap === 2 ? u.mods.perfP || 0 : 0)) * (1 + (u.mods['k' + kind] || 0)) * (v.crumpled ? 1.6 : 1);
        if (tap) { this.feel(tap === 2 ? 6 + (u.mods.perfC || 0) : 3); this.good = (this.good || 0) + 1; } this.taps++;
        if (!v.crumpled && vs >= 0 && (vs > 0 || s.fold)) { const n = (vs > 0 ? 1 + (tap === 2 ? 1 : 0) : 0) + (s.fold || 0) + (mk.fold || 0); v.folds = Math.max(0, v.folds - n); out.open = n; }
      } else { d *= (vs > 0 ? 1.3 : vs < 0 ? 0.75 : 1) * (tap ? 1 - (1 - BLOCK[tap]) * (1 + (v.mods.blockP || 0)) : 1); if (tap) this.feel(tap === 2 ? 5 : 2); }
      if (v.st.stony) d *= 0.25; const c = u.side === 'f' && this.heroes.find((h) => h !== v && !h.flat && !h.st.stony && h.st.cover); if (c) { d *= 0.5; out.cover = c; }
      d = Math.max(1, Math.round(d)); if (v.st.shield) { const k = Math.min(v.st.shield.v, d); v.st.shield.v -= k; d -= k; out.soak = k; if (v.st.shield.v <= 0) delete v.st.shield; }
      out.dmg = d; v.hp = Math.max(0, v.hp - d); ev.push(out); if (v.hp <= 0) { this.fall(v, ev); return; }
      if (u.side === 'h' && v.folds <= 0 && !v.crumpled) { v.crumpled = true; v.wind = null; v.at += 60 / this.speed(v); this.feel(12); ev.push({ t: 'crumple', to: v }); }
      if (s.st) for (const st of Array.isArray(s.st[0]) ? s.st : [s.st]) this.give(v, st, u, ev);
    }
    fall(v, ev) { v.flat = true; v.hp = 0; v.st = {}; v.wind = null; ev.push({ t: 'flat', to: v }); if (v.side === 'h') this.feel(10); this.settle(); }
    settle() { if (this.over) return; if (!this.up('f').length) this.over = 'won'; else if (!this.up('h').length) this.over = 'lost'; }
    heal(u, v, amount, ev, tap = 0) { if (v.flat) return; const x = Math.round(Math.min(v.max - v.hp, amount * (1 + (u.mods.healP || 0)) * [1, 1.15, 1.3][tap])); v.hp += x; ev.push({ t: 'heal', from: u, to: v, n: x, tap }); }
    wake(v, share, ev) { if (!v.flat) return; v.flat = false; v.hp = Math.max(1, Math.round(v.max * share)); v.st = {}; v.at = this.now + 70 / this.speed(v); ev.push({ t: 'wake', to: v }); }

    /** Does something. a: { do: attack|skill|item|grand|guard|flee|move, id, to, move }. taps: one for each blow (heroes) or for each hero hit (foes). */
    act(u, a, taps = []) {
      const ev = []; if (this.over) return ev; this.turns++; this.now = u.at; const tap = (i) => FK.clamp(taps[i] ?? 0, 0, 2), side = u.side;
      // the start of a turn
      if (u.st.torn) { const d = Math.max(1, Math.round(u.max * 0.05 * (u.def0 && u.def0.boss ? 0.3 : 1))); u.hp = Math.max(0, u.hp - d); ev.push({ t: 'drip', to: u, dmg: d }); if (u.hp <= 0) { this.fall(u, ev); return ev; } }
      if (u.st.alight) { const d = Math.max(1, Math.round(u.max * 0.075 * (u.def0 && u.def0.boss ? 0.25 : 1))); u.hp = Math.max(0, u.hp - d); ev.push({ t: 'drip', to: u, dmg: d, hot: true }); if (u.hp <= 0) { this.fall(u, ev); return ev; } }
      if (u.st.mending) this.heal(u, u, FK.might(u.lv) * u.st.mending.v, ev);
      if (u.st.stony) ev.push({ t: 'still', to: u }); else if (side === 'h') { u.ink = Math.min(u.inkMax, u.ink + 1 + (u.mods.inkTurn || 0)); this.hero(u, a, tap, ev); } else this.foe(u, a, tap, ev);
      // and the end of it
      for (const k in u.st) if (k !== 'shield' || side === 'f') { if (--u.st[k].n <= 0) delete u.st[k]; } else if (--u.st[k].n <= 0) delete u.st[k];
      if (!u.flat) u.at = Math.max(u.at, this.now) + (a.do === 'guard' ? 75 : 100) / this.speed(u); for (const f of this.foes) this.turnBoss(f, ev); this.settle(); if (this.over) this.after(); return ev;
    }
    hero(u, a, tap, ev) {
      if (a.do === 'attack') { ev.push({ t: 'do', from: u, name: 'Attack', do: 'attack', to: [a.to] }); this.hit(u, a.to, { kind: u.kind, pow: 1 }, tap(0), ev); u.ink = Math.min(u.inkMax, u.ink + 3); return; }
      if (a.do === 'guard') { ev.push({ t: 'do', from: u, name: 'Guard', do: 'guard', to: [u] }); this.douse(u, ev); this.give(u, ['shield', 2, 0.9], u, ev); u.ink = Math.min(u.inkMax, u.ink + 5); return; }
      if (a.do === 'flee') { ev.push({ t: 'do', from: u, name: 'Run', do: 'flee', to: [] }); if (!this.noFlee) this.over = 'fled'; return; }
      let s = FK.SKILLS[a.id];
      if (a.do === 'item') { const it = FK.ITEMS[a.id], w = it.use; if (!(this.bag[a.id] > 0)) return; this.bag[a.id]--; this.used[a.id] = (this.used[a.id] || 0) + 1; const T = w.wake ? [a.to] : this.targets(w.to, 'h', a.to); ev.push({ t: 'do', from: u, name: it.name, do: 'item', id: a.id, to: T }); for (const v of T) { if (w.wake) this.wake(v, w.wake, ev); if (w.heal) this.heal({ mods: {} }, v, v.max * w.heal, ev); if (w.ink) { v.ink = Math.min(v.inkMax, v.ink + w.ink); ev.push({ t: 'ink', to: v, n: w.ink }); } if (w.douse) this.douse(v, ev); if (w.clean) for (const k in v.st) if (!FK.STATES[k].good) { delete v.st[k]; ev.push({ t: 'clean', to: v, name: k }); } if (w.st) this.give(v, w.st, u, ev); if (w.pow) this.hit({ ...u, atk: FK.might(u.lv), mods: {} }, v, { kind: w.kind, pow: w.pow }, tap(0), ev); } return; }
      if (a.do === 'grand') { if (this.courage < 100) return; this.courage = 0; s = FK.HEROES[u.id].grand; } else { const c = this.cost(u, s); if (u.ink < c) return; u.ink -= c; }
      const mk = (u.mods.sk && u.mods.sk[s.id]) || {}, T = s.wake && s.to === 'ally' ? [a.to] : s.wake ? this.heroes.slice() : this.targets(s.to, 'h', a.to); ev.push({ t: 'do', from: u, name: s.name, do: a.do, id: s.id, kind: s.kind, to: T.slice() });
      if (s.pow) { const n = (s.hits || 1) + (mk.hits || 0); for (let i = 0; i < n; i++) for (const v of s.spread && i ? [this.dice.pick(this.up('f'))].filter(Boolean) : T) if (v) this.hit(u, v.flat && s.spread ? this.up('f')[0] || v : v, s, tap(i), ev); }
      if (s.mend || mk.mend && !s.mend) for (const v of T) { if (s.wake) this.wake(v, 0.4, ev); this.heal(u, v, FK.might(u.lv) * ((s.mend || 0) + (s.mend ? s.mend * (mk.mend || 0) : mk.mend)), ev, tap(0)); }
      if (s.steal) for (const v of T) if (v && v.side === 'f' && !v.robbed) { const L = Object.keys(v.def0.drops || {}); v.robbed = true; if (!L.length) continue; const k = this.dice.pick(L); (this.stolen = this.stolen || {})[k] = (this.stolen[k] || 0) + 1 + (this.dice() < (mk.steal || 0) ? 1 : 0); ev.push({ t: 'steal', to: v, id: k }); }
      if (s.mendAll) for (const v of this.up('h')) this.heal(u, v, FK.might(u.lv) * s.mendAll, ev, tap(0));
      if (s.clean) for (const v of T) for (const k in v.st) if (!FK.STATES[k].good) { delete v.st[k]; ev.push({ t: 'clean', to: v, name: k }); }
      if (s.st && !s.pow) for (const v of T) for (const st of Array.isArray(s.st[0]) ? s.st : [s.st]) if (!v.flat) this.give(v, st, u, ev);
      if (s.self) this.give(u, s.self, u, ev); if (s.again) for (const v of T) { v.at = Math.min(v.at, this.now - 0.001); ev.push({ t: 'again', to: v }); }
    }
    /** What a foe will do on this turn: { do: 'move', move, to: [heroes] }. */
    plan(u) {
      if (u.crumpled) return { do: 'rise', to: [] }; if (u.wind) return { do: 'move', move: u.wind, to: this.aim(u, u.wind), big: true };
      const L = u.def0.moves.filter((m) => (m.phase === undefined || u.phase >= m.phase) && (m.until === undefined || u.phase < m.until) && !(m.once && u.done[m.name]) && !(m.first && u.turn) && !(m.gap && u.done[m.name] !== undefined && u.turn - u.done[m.name] < m.gap) && !(m.to === 'foes' && m.mend && this.up('f').every((f) => f.hp > f.max * 0.7)) && !(m.call && this.up('f').length >= 4)), now = L.find((m) => m.first) || null; let m = now; if (!m) { let r = this.dice() * L.reduce((a, x) => a + x.w, 0); m = L[L.length - 1]; for (const x of L) if ((r -= x.w) < 0) { m = x; break; } }
      if (m.wind && !u.wind) return { do: 'wind', move: m, to: this.aim(u, m) }; return { do: 'move', move: m, to: this.aim(u, m) };
    }
    aim(u, m) { if (m.to === 'heroes') return this.up('h'); if (m.to === 'self') return [u]; if (m.to === 'foes') return this.up('f'); const H = this.up('h'), brave = H.filter((h) => h.st.dare || h.st.cover); if (brave.length) return [brave[0]]; if (m.weak) return [H.slice().sort((a, b) => a.hp / a.max - b.hp / b.max)[0]]; return [this.dice.pick(H)]; }
    foe(u, a, tap, ev) {
      u.turn++; if (a.do === 'rise') { u.crumpled = false; u.folds = u.foldMax; ev.push({ t: 'rise', to: u }); return; }
      const m = a.move; u.done[m.name] = u.turn; if (a.do === 'wind') { u.wind = m; ev.push({ t: 'wind', from: u, say: m.wind, move: m }); return; } u.wind = null;
      const T = a.to.filter((v) => !v.flat); ev.push({ t: 'do', from: u, name: m.name, do: 'move', kind: m.kind, to: T, move: m });
      if (m.pow) { let k = 0; for (let i = 0; i < (m.hits || 1); i++) for (const v of T) this.hit(u, v, m, tap(k++), ev); } else if (m.st) for (const v of T) this.give(v, m.st, u, ev);
      if (m.mend) for (const v of T) this.heal(u, v, v.max * m.mend, ev); if (m.turn) { u.kind = m.turn; u.folds = u.foldMax; ev.push({ t: 'turn', to: u, kind: m.turn }); }
      if (m.call) for (const id of m.call) if (this.up('f').length < 5) { const f = this.add(id, u.lv - (u.def0.boss ? 1 : 0)); f.at = this.now + 60 / this.speed(f); ev.push({ t: 'call', to: f }); }
    }
    turnBoss(f, ev) { const P = f.def0.phases; if (!P || f.flat) return; while (P[f.phase] && f.hp <= f.max * P[f.phase].below) { const p = P[f.phase++]; if (p.kind) { f.kind = p.kind; f.folds = f.foldMax; f.crumpled = false; } if (p.folds) f.folds = f.foldMax = p.folds; f.wind = null; ev.push({ t: 'phase', to: f, say: p.say, kind: f.kind, art: p.art }); if (p.call) for (const id of p.call) if (this.up('f').length < 5) { const c = this.add(id, f.lv - 1); c.at = this.now + 60 / this.speed(c); ev.push({ t: 'call', to: c }); } if (p.aid) { ev.push({ t: 'aid', to: f, art: p.aidArt, say: p.aidSay }); for (const h of this.heroes) { const down = h.flat; if (down) { h.flat = false; h.hp = 0; } this.heal(f, h, h.max * p.aid, ev); if (down) ev.push({ t: 'wake', to: h }); h.ink = Math.min(h.inkMax, h.ink + h.inkMax * p.aid * 0.5); } } if (p.st) this.give(f, p.st, f, ev); } }
    /** Brings the results back to the heroes. */
    after() { for (const u of this.heroes) { u.hero.hp = this.over === 'won' ? Math.min(u.max, Math.round(Math.max(u.hp + u.max * 0.25, u.max * 0.3))) : u.hp; u.hero.ink = Math.min(u.inkMax, u.ink + (this.over === 'won' ? Math.ceil(u.inkMax * 0.2) : 0)); } }
    /** What the party gets. lv: its level. */
    prize(lv, luck = 0) { const out = { xp: 0, buttons: 0, loot: { ...(this.stolen || {}) }, gear: [] }; for (const f of this.foes) { const d = f.def0; out.xp += FK.xpFor(lv, f.lv, d.worth); out.buttons += Math.round((d.buttons ?? 1) * FK.might(f.lv) * 0.34 * (0.8 + this.dice() * 0.4) * Math.sqrt(d.worth)); for (const k in d.drops || {}) { let c = d.drops[k] * (FK.ITEMS[k].type === 'mat' ? 1 + luck : 1); while (c > 0) { if (c >= 1 || this.dice() < c) out.loot[k] = (out.loot[k] || 0) + 1; c--; } } for (const [b, q, c] of d.gear || []) if (this.dice() < c) out.gear.push(FK.Kit.make(b, q, this.dice.int(1e9))); } return out; }
  }
  FK.Battle = Battle;

  /** A stand-in player. skill 0 beginner, 1 usual, 2 expert. Used by the tests and the play-test. */
  FK.think = (B, u, skill = 1) => {
    const F = B.up('f'), H = B.up('h'), S = B.skills(u).filter((s) => B.can(u, { do: 'skill', id: s.id })), hurt = H.slice().sort((a, b) => a.hp / a.max - b.hp / b.max)[0], flat = B.heroes.find((h) => h.flat), r = B.dice;
    if (B.courage >= 100 && (skill || r() < 0.4)) { const need = B.boss || F.length > 1 || flat; if (need && (u.id !== 'brindle' || flat || H.some((h) => h.hp < h.max * 0.5))) return { do: 'grand', to: F[0] }; }
    if (flat && B.bag.smoothstone > 0) return { do: 'item', id: 'smoothstone', to: flat };
    if (hurt.hp < hurt.max * (skill ? 0.42 : 0.25)) { const m = S.filter((s) => s.mend && !s.wake).sort((a, b) => b.mend - a.mend)[0]; if (m) return { do: 'skill', id: m.id, to: hurt }; if (B.bag.lilytea > 0 && hurt.hp < hurt.max * 0.3) return { do: 'item', id: 'lilytea', to: hurt }; }
    if (u.st.alight && skill && u.st.alight.n > 1 && u.hp < u.max * 0.6) return { do: 'guard', to: u };
    const big = F.find((f) => f.wind); if (big && skill && u.hero.id === 'fenn' && !u.st.dare) { const s = S.find((x) => x.id === 'holdfast'); if (s) return { do: 'skill', id: 'holdfast', to: u }; }
    if ((big || B.boss) && skill && u.hero.id === 'cobble' && !u.st.cover && u.hp > u.max * 0.5) { const s = S.find((x) => x.id === 'behindme'); if (s) return { do: 'skill', id: 'behindme', to: u }; }
    if (!skill && r() < 0.5) return { do: 'attack', to: r.pick(F) };
    const val = (s, v) => { const vs = s.kind === '*' ? 1 : FK.versus(s.kind, v.kind), T = s.to === 'foes' ? F : [v]; let x = 0; for (const t of T) { const q = s.kind === '*' ? 1 : FK.versus(s.kind, t.kind), d = (s.pow || 1) * (s.hits || 1) * (q > 0 ? 1.5 : q < 0 ? 0.6 : 1) * (t.crumpled ? 1.6 : 1); x += Math.min(d, t.hp / u.atk * 1.8) + (q > 0 && !t.crumpled ? 0.35 + (t.folds <= 1 + (s.fold || 0) ? 0.8 : 0) + (t.wind ? 0.6 : 0) : 0); } return x - B.cost(u, s) * (B.boss ? 0.035 : 0.055) + vs * 0.01; };
    let best = null; for (const v of F) { for (const s of [{ kind: u.kind, pow: 1, a: 1 }, ...S.filter((x) => x.pow)]) { const x = (s.a ? val({ ...s, ink: 0, id: '' }, v) + 0.12 : val(s, v)) * (1 + (1 - v.hp / v.max) * 0.25); if (!best || x > best.x) best = { x, a: s.a ? { do: 'attack', to: v } : { do: 'skill', id: s.id, to: v } }; } } return best.a;
  };
  FK.tapLike = (dice, skill) => { const r = dice(); return skill > 1 ? (r < 0.7 ? 2 : r < 0.95 ? 1 : 0) : skill ? (r < 0.3 ? 2 : r < 0.78 ? 1 : 0) : r < 0.08 ? 2 : r < 0.42 ? 1 : 0; };
  /** Plays a whole battle. Returns the battle. */
  FK.autoplay = (B, skill = 1, max = 400) => { while (!B.over && B.turns < max) { const u = B.next(); if (u.side === 'h') { const a = FK.think(B, u, skill); B.act(u, a, Array.from({ length: 6 }, () => FK.tapLike(B.dice, skill))); } else B.act(u, B.plan(u), Array.from({ length: 8 }, () => FK.tapLike(B.dice, skill))); } return B; };
})(globalThis.FK);
