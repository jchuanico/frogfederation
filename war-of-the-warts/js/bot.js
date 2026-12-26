/* War of the Warts: a player made of rules, for tests and the play-test. It only uses the buttons a person has.
 *   const bot = new WW.Bot({ skill: 0.7, seed: 3 }); g.step([bot.play(g)]);
 * skill 0.35 is a small child, 0.7 a regular player, 1 is very good. */
'use strict';
(function (WW) {
  const { V, M, clamp, rng } = WW, { abs, min, max, sqrt } = Math;
  WW.Bot = class {
    constructor(o = {}) { this.skill = o.skill ?? 0.7; this.rnd = rng(o.seed || 1); this.i = o.i || 0; this.x = 0; this.y = 0; this.err = [0, 0]; this.t = 0; this.see = null; this.guard = 0; this.slowT = 0; }
    /** From a place in the world to the aim. */
    aim(g, p) { const q = M.into(g.cam, p); return q[2] < 0.3 ? null : [q[0] / q[2] / g.fov * 9 / 16, q[1] / q[2] / g.fov, q[2]]; }
    targets(g) {
      const out = []; for (const d of g.shots) if (d.hp > 0 && !d.back && d.k > 0.12) out.push([d.pos, 40 + d.dmg * 3 + d.k * 60, d]);
      for (const m of g.monsters) { if (m.dead || m.safe) continue; if (m.tongue) out.push([m.tongue, 200, m]); if (m.K.boss) { g.joints(m); for (const h of m.K.hits) { if (m.a['off_' + h[4]]) continue; const open = m.open.has(h[4]); out.push([M.at(m.world, m.pose.at(h[0], h[1])), open ? 90 : h[3] === 'shell' ? 1 : h[3] === 'weak' ? 8 : 20, m]); } continue; } if (m.st === 'enter' && m.k < 0.4) continue; const w = g.at(m), d = V.dist([w[3], w[7], w[11]], g.pos); out.push([g.spot(m, m.guard > 0 || this.skill < 0.5 ? undefined : 'sac'), 60 - d + (m.busy ? 35 : 0) + (m.biting ? 60 : 0) - (m.a.cloak > 0.7 ? 60 * (1 - this.skill) : 0), m]); }
      for (const c of g.crates) if (g.players[this.i].gun === 'rifle' || c.gives === 'heal' || c.gives === 'bomb') out.push([M.at(c.f === 'ride' ? g.ride : c.f, [c.x, c.y, c.z]), 48, c]); return out;
    }
    play(g) {
      const p = g.players[this.i], S = this.skill, b = { x: this.x, y: this.y }; this.t++;
      if (this.t % Math.round(26 - 18 * S) === 1) { let best = null, bs = -1e9; for (const [q, w, o] of this.targets(g)) { const a = this.aim(g, q); if (!a || abs(a[0]) > 1.05 || abs(a[1]) > 1) continue; const s = w - 22 * (abs(a[0] - this.x) + abs(a[1] - this.y)) + (o === this.see ? 12 : 0); if (s > bs) { bs = s; best = [q, o]; } } if (best && best[1] !== this.see) this.stare = Math.round(6 + 22 * (1.1 - S)); this.see = best && best[1]; this.err = [(this.rnd() - 0.5) * 0.16 * (1.15 - S), (this.rnd() - 0.5) * 0.26 * (1.15 - S)]; this.want = best; }
      if (this.want) { let q = null, bd = 1e9; for (const t of this.targets(g)) if (t[2] === this.see) { const d = V.dist(t[0], this.want[0]); const v = d - t[1] * 0.15; if (v < bd) { bd = v; q = t[0]; } } if (q) { this.want[0] = q; const a = this.aim(g, q); if (a) { const k = this.stare > 0 ? 0 : 0.035 + 0.11 * S; if (this.stare > 0) this.stare--; this.x += (a[0] + this.err[0] - this.x) * k; this.y += (a[1] + this.err[1] - this.y) * k; b.fire = abs(a[0] - this.x) < 0.12 && abs(a[1] - this.y) < 0.16; } } else this.want = null; }
      b.x = this.x = clamp(this.x, -1.2, 1.2); b.y = this.y = clamp(this.y, -1, 1);
      /* the bubble: when something that cannot be shot down in time is about to land */
      let soon = 9, late = 1; for (const d of g.shots) if (!d.back) { const t = (1 - d.k) * d.T; if (t < soon) soon = t; } for (const m of g.monsters) { if (m.dead) continue; if (m.st === 'bite') soon = min(soon, 0.62 - m.k); if (m.st === 'dive') soon = min(soon, 0.95 - m.k); if (m.st === 'wind' && m.slam) soon = min(soon, 1.35 - m.k + 0.28); if (m.st === 'swing' && m.slam && !m.did) soon = min(soon, 0.28 - m.k); if (m.st === 'lash') soon = min(soon, 0.75 - m.k); if (m.K.boss && m.st === 'atk' && m.stage === 'act') { if (m.beam) soon = 0.1; const q = m.atk; if (q.roar && !m.cnt && !q.through) soon = min(soon, 0.05 + q.act * 0.5 - m.k); if (q.through && m.lock) soon = min(soon, q.act - m.k); if (m.tongue) soon = min(soon, q.act * 0.8 - m.k); } }
      const react = 0.16 + 0.1 * (1 - S); if (soon < react && p.energy > 12 && !this.guard && soon !== this.missed && this.rnd() > 0.02 + 0.9 * S) this.missed = soon; /* did not see it coming */ if (soon > react) this.missed = 9; if (soon < react && this.missed === 9 && p.energy > 12) this.guard = 14; if (this.guard > 0) { this.guard--; b.guard = true; b.fire = false; }
      if (p.reload > 0 && !p.tried) { const u = 1 - p.reload / WW.GUNS[p.gun].reload; if (u > 0.5 + (this.rnd() - 0.5) * 0.4 * (1.2 - S) && this.rnd() < 0.3 * S) b.reload = true; } else if (p.ammo < 12 && !this.want && p.gun === 'rifle') b.reload = true;
      if (this.t % 50 === 0 && p.bombs > 0 && S > 0.3) { const near = g.monsters.filter((m) => !m.dead && m.st !== 'enter').length; if (near >= 5 || (g.boss && (g.boss.inhale || g.boss.st === 'stagger') && !g.boss.dead) || g.monsters.some((m) => !m.dead && m.K.mini && m.st !== 'enter')) b.bomb = true; }
      if (p.fury >= 100 && (g.boss ? !g.boss.safe : g.monsters.length > 4) && this.t % 30 === 0) b.fury = true; return b;
    }
  };
  /** Plays a whole mission. Gives back what happened. */
  WW.playMission = (id, o = {}) => {
    const g = new WW.Game(id, o), n = o.players || 1, bots = Array.from({ length: n }, (_, i) => new WW.Bot({ skill: o.skill, seed: (o.seed || 1) + i * 77, i })), log = []; let t = 0, beat = -1, wait = 0;
    while (!g.done && t < 60 * 60 * 12) { if (g.out) { wait++; if (wait > 5) { wait = 0; log.push('out in beat ' + g.beat + (g.boss ? ' ' + g.boss.kind + ' ' + Math.round(g.boss.hp / g.boss.hpMax * 100) + '%' : '')); g.carryOn(); } g.step([]); t++; continue; } g.step(bots.map((b) => b.play(g))); if (o.watch) o.watch(g, g.events); if (g.beat !== beat) { beat = g.beat; log.push([beat, Math.round(t / 6) / 10]); } g.events.length = 0; t++; }
    const p = g.players[0]; return { g, done: g.done, time: t / 60, continues: g.continues, score: g.players.reduce((s, q) => s + q.score, 0), acc: p.hits / max(1, p.shots), hurts: g.hurts, kills: g.kills, log, parry: p.parry, hash: g.hash() };
  };
})(globalThis.WW);
