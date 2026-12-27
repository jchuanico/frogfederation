/* One Piece Frog Style — CPU opponent. It presses the same virtual buttons a player
 * would, so it obeys every rule (buffers, cancels, meter, cooldowns). */
'use strict';
(function (OP) {
  // react: frames before it answers; block/anti/tech/...: chance of doing the right thing;
  // confirm: how well it carries a combo on; rest: how long it waits between ideas
  const LEVELS = [
    { react: 26, block: 0.2, aggro: 0.42, anti: 0.12, confirm: 0.42, hyper: 0.35, think: 28, tech: 0.12, breaker: 0, perfect: 0, launch: 0.1, delay: 6 },
    { react: 15, block: 0.5, aggro: 0.6, anti: 0.4, confirm: 0.78, hyper: 0.65, think: 18, tech: 0.4, breaker: 0.25, perfect: 0.06, launch: 0.4, delay: 2 },
    { react: 9, block: 0.72, aggro: 0.8, anti: 0.7, confirm: 0.95, hyper: 0.95, think: 10, tech: 0.75, breaker: 0.6, perfect: 0.22, launch: 0.6, delay: 0 },
  ];
  // Which special each character likes at each range.
  const PLAN = {
    luffy: { far: ['sN', 'approach'], mid: ['sN', 'H', 'sD', 'jumpin'], close: ['comboA', 'comboB', 'comboC', 'throw'], anti: 'sU' },
    zoro: { far: ['sN', 'sN', 'approach'], mid: ['sF', 'H', 'jumpin'], close: ['comboA', 'comboB', 'counter', 'throw'], anti: 'sU' },
    sanji: { far: ['approach', 'dash'], mid: ['sF', 'H', 'jumpin', 'sN'], close: ['comboA', 'comboB', 'comboC', 'throw'], anti: 'sD' },
    nami: { far: ['sN', 'sF', 'sN'], mid: ['sF', 'H', 'sN'], close: ['comboA', 'teleport', 'comboB', 'throw'], anti: 'sU' },
    usopp: { far: ['sN', 'sF', 'sN', 'sD'], mid: ['sN', 'H', 'sD', 'jumpin'], close: ['comboA', 'comboB', 'comboC', 'throw'], anti: 'sU' },
    chopper: { far: ['sN', 'approach', 'dash'], mid: ['sF', 'H', 'jumpin', 'sN'], close: ['comboA', 'comboB', 'comboC', 'throw'], anti: 'sU' },
  };

  // Levels in between (the voyage climbs in small steps) mix their neighbours.
  function levelAt(v) {
    v = OP.clamp(v, 0, LEVELS.length - 1); const a = LEVELS[Math.floor(v)], b = LEVELS[Math.ceil(v)], k = v - Math.floor(v), o = {};
    for (const n in a) o[n] = a[n] + (b[n] - a[n]) * k;
    for (const n of ['react', 'think', 'delay']) o[n] = Math.round(o[n]);
    return o;
  }

  class AI {
    constructor(team, level, dummy) {
      this.team = team; this.L = levelAt(level ?? 1); this.dummy = dummy;
      this.seq = []; this.wait = 20; this.guard = null; this.guardT = 0; this.held = {};
      this.level = level ?? 1; this.lastSpecial = -999;
    }

    think(m) {
      const out = OP.Input.blank();
      const me = this.team.point, opp = m.opponentOf(me);
      if (!me || !opp || !me.alive || me.state === 'tagin') return out;
      const face = me.facing, dx = opp.x - me.x, dist = Math.abs(dx);
      const fwdKey = dx >= 0 ? 'right' : 'left', backKey = dx >= 0 ? 'left' : 'right';

      if (this.dummy) return this.dummyThink(m, me, opp, out, fwdKey, backKey);

      // being thrown: maybe break it with H inside the tech window
      if (me.state === 'thrown') {
        if (me.throwT === 1) this.techAt = OP.rnd() < this.L.tech ? 2 + ((OP.rnd() * this.L.react * 0.45) | 0) : -1;
        if (me.throwT === this.techAt) out.H = true;
        this.seq = [];
        return out;
      }

      // caught in a long combo: break free if there is a bar to spend
      if (me.state === 'hitstun' && me.comboTaken >= 4 && this.team.meter >= 1000 && me.breaker === 0) {
        if (this.breakFor !== me.comboTaken) { this.breakFor = me.comboTaken; if (OP.rnd() < this.L.breaker * 0.35) out.X = true; }
      }
      if (me.helpless || me.state === 'knockdown') { this.seq = []; this.plan = null; return out; }

      // 1) carry a combo on: the next button goes in when the last blow has landed
      if (this.plan) { if (this.followUp(m, me, opp, dx, out)) return out; this.plan = null; }
      if (this.seq.length) {
        const s = this.seq[0];
        if (s.first !== false) { s.first = false; if (s.b) out[s.b] = true; if (s.b2) out[s.b2] = true; }
        this.applyDir(out, s.d, me, dx);
        if (--s.w <= 0) this.seq.shift();
        return out;
      }

      // 2) defence: read incoming attacks after a human-like reaction delay
      const threat = this.threat(m, me, opp, dist);
      if (threat) {
        this.guardT++;
        if (this.guardT === this.L.react) {
          const r = OP.rnd();
          this.guard = r < this.L.block ? threat : null;
          this.exact = this.guard && OP.rnd() < this.L.perfect; // some guards are saved for the last moment
          if (this.guard && me.def.id === 'zoro' && OP.rnd() < 0.15 * this.L.block && threat !== 'proj') { this.push([{ b: 'S', d: 'down', w: 20 }]); }
        }
        if (this.guard) {
          if (this.exact && this.guard !== 'proj' && opp.move && opp.mt < opp.move.startup - 3) return out;
          out[backKey] = true; if (this.guard === 'low') out.down = true; return out;
        }
      } else { this.guardT = 0; this.guard = null; }
      if (me.state === 'blockstun') { out[backKey] = true; out.down = me.crouchBlock; return out; }

      // 3) opportunistic team moves
      const t = this.team, q = t.partner;
      if (t.assistCD === 0 && q.alive && q.role === 'bench' && dist > 1.4 && dist < 4.5 && OP.rnd() < 0.004 * (1 + this.L.aggro * 3)) out.A = true;
      if (me.hp < me.maxHp * 0.3 && q.alive && q.role === 'bench' && q.hp > me.hp * 1.5 && t.tagCD === 0 && dist > 2.2 && me.actionable() && OP.rnd() < 0.02) { out.T = true; return out; }

      // 4) anti-air
      if (opp.air && opp.y > 0.5 && dist < 1.9 && opp.vy < 3 && me.actionable() && !me.air && OP.rnd() < this.L.anti * 0.2) {
        const k = PLAN[me.def.id].anti;
        this.push([{ b: 'S', d: k === 'sU' ? 'up' : 'down', w: 30 }]);
        return out;
      }

      // 5) punish a whiffed move in recovery
      if ((opp.react === 'dizzy' || opp.react === 'crumple') && opp.state === 'hitstun' && dist < 1.5 && me.actionable()) { this.combo(me, opp, dist); return out; }
      if (opp.state === 'hitstun' && opp.react === 'dizzy' && me.actionable()) { out[fwdKey] = true; return out; }
      if (opp.state === 'attack' && opp.mt > opp.move.startup + opp.move.active && !opp.stop && dist < 1.7 && me.actionable() && OP.rnd() < this.L.aggro * 0.3) { this.combo(me, opp, dist); return out; }

      // 6) neutral game
      if (--this.wait > 0 || !me.actionable()) {
        if (this.walking) out[this.walking > 0 ? fwdKey : backKey] = true;
        return out;
      }
      this.walking = 0;
      this.wait = this.L.think + ((OP.rnd() * this.L.think) | 0);
      const plan = PLAN[me.def.id];
      let choice = dist > 3.3 ? OP.pick(plan.far) : dist > 1.35 ? OP.pick(plan.mid) : OP.pick(plan.close);
      // specials in neutral are spaced out; the CPU walks, jumps and pokes in between
      if (/^s[NFUD]$/.test(choice) || choice === 'counter' || choice === 'teleport') {
        if (m.frame - this.lastSpecial < 150 + (2 - OP.clamp(this.level, 0, 2)) * 60) choice = dist > 3.3 ? 'approach' : OP.pick(['H', 'jumpin', 'approach']);
        else this.lastSpecial = m.frame;
      }
      if (OP.rnd() > this.L.aggro && dist < 3) { this.walking = OP.rnd() < 0.5 ? -1 : 0; return out; }
      this.act(choice, me, opp, dist);
      return out;
    }

    applyDir(out, d, me, dx) {
      if (!d) return;
      const fwd = dx >= 0 ? 'right' : 'left', back = dx >= 0 ? 'left' : 'right';
      if (d.includes('down')) out.down = true;
      if (d.includes('up')) out.up = true;
      if (d.includes('fwd')) out[fwd] = true;
      if (d.includes('back')) out[back] = true;
    }
    push(steps) { this.seq = steps.map((s) => Object.assign({}, s)); }

    threat(m, me, opp, dist) {
      for (const e of m.enemyTeam(me).members) {
        if (!e.onScreen || e.state !== 'attack' || !e.move) continue;
        const mv = e.move;
        const reach = mv.stretch ? mv.stretch.len + 0.9 : mv.vel ? 3.2 : 1.7;
        if (Math.abs(e.x - me.x) < reach && e.mt < mv.startup + mv.active && mv.dmg > 0) return mv.guard === 'low' ? 'low' : 'high';
      }
      for (const p of m.proj) {
        if (p.team === this.team) continue;
        if (p.kind === 'cloud' ? Math.abs(p.x - me.x) < 0.8 && p.t > p.delay - 22 : Math.abs(p.x - me.x) < 2.2 && Math.sign(p.vx) === Math.sign(me.x - p.x)) return 'proj';
      }
      void dist; void opp;
      return null;
    }

    act(choice, me, opp, dist) {
      switch (choice) {
        case 'approach': this.walking = 1; this.wait = 25 + OP.rnd() * 25; break;
        case 'dash': this.push([{ d: 'fwd', w: 2 }, { w: 2 }, { d: 'fwd', w: 12 + ((OP.rnd() * 14) | 0) }, { b: OP.pick(['L', 'H', 'H']), w: 2 }]); break; // runs in and swings
        case 'jumpin': this.push([{ d: 'up fwd', w: 5 }, { d: 'fwd', w: 18 }, { b: 'H', w: 18 }, { b: 'L', w: 4 }]); break;
        case 'sN': this.push([{ b: 'S', w: 30 }]); break;
        case 'sF': this.push([{ b: 'S', d: 'fwd', w: 34 }]); break;
        case 'sD': this.push([{ b: 'S', d: 'down', w: 34 }]); break;
        case 'H': this.push([{ b: 'H', w: 26 }]); break;
        case 'throw': this.push([{ b: 'H', d: 'fwd', w: 30 }]); break;
        case 'counter': this.push([{ b: 'S', d: 'down', w: 36 }]); break;
        case 'teleport': this.push([{ b: 'S', d: 'down', w: 36 }]); break;
        default: this.combo(me, opp, dist);
      }
    }

    // A combo is a list of buttons; each goes in once the blow before it has landed. How far it gets
    // depends on the level, and it stops as soon as something misses.
    combo(me, opp, dist) {
      const L = this.L, id = me.def.id, sp = ['S', 'fwd'];
      const routes = [[['L'], ['L'], ['H'], sp], [['H'], sp], [['L', 'down'], ['L'], ['H'], sp]];
      const air = [['L'], ['H', 'down'], ['jump'], ['L'], ['L'], ['H']];
      let r = OP.rnd() < L.launch ? (OP.rnd() < 0.5 ? air : [['H'], ['H', 'down'], ['jump'], ['L'], ['H']]) : OP.pick(routes);
      if (dist < 1.25 && opp.crouching && OP.rnd() < 0.5) r = [['H'], sp];
      r = r.slice();
      if (this.team.meter >= 1000 && OP.rnd() < L.hyper && r !== air && id !== 'chopper') r.push(['X']);
      const steps = r.map((s) => ({ b: s[0], d: s[1] }));
      for (let i = 1; i < steps.length; i++) if (OP.rnd() > L.confirm + (i === 1 ? 0.15 : 0)) { steps.length = i; break; }
      this.plan = { steps, i: 0, wait: 0, hold: 0 };
    }
    followUp(m, me, opp, dx, out) {
      const p = this.plan, s = p.steps[p.i];
      if (!s) return me.state === 'attack' && ++p.hold < 60;
      if (++p.hold > 50) return false;
      const press = () => {
        if (s.b === 'jump') out.up = true; else out[s.b] = true;
        this.applyDir(out, s.d, me, dx);
        p.i++; p.hold = 0; p.wait = this.L.delay ? (OP.rnd() * this.L.delay) | 0 : 0;
      };
      if (p.i === 0) { if (me.actionable()) press(); return true; }
      if (s.b === 'jump') { if (me.state === 'attack' && me.move.key === 'cH' && me.connected) { if (opp.helpless) press(); else return false; } else if (me.state !== 'attack') return false; return true; }
      if (me.air && me.actionable()) { // up in the air after the chase: strike once he is within reach
        if (!opp.helpless) return false;
        if (Math.abs(dx) < 1.1 && Math.abs(opp.y - me.y) < 0.8) press();
        return true;
      }
      if (me.state === 'jumpsquat') return true;
      if (me.state === 'attack') {
        if (!me.connected) return me.mt < me.move.startup + me.move.active + 2; // missed: let it go
        if (opp.state === 'blockstun' && p.i > 2 && OP.rnd() < 0.05) return false;
        if (me.stop > 0) return true;
        if (p.wait-- > 0) return true;
        const mv = me.move; if (mv.hits > 1 && me.hitCount < mv.hits && s.b === 'X') return true;
        press(); return true;
      }
      return false;
    }

    // Training dummy behaviours.
    dummyThink(m, me, opp, out, fwdKey, backKey) {
      const d = this.dummy.guard;
      if (d === 'crouch') out.down = true;
      if (d === 'jump') out.up = true;
      if (d === 'block') {
        const th = this.threat(m, me, opp, 0);
        if (th || me.state === 'blockstun') { out[backKey] = true; if (th === 'low' || (me.state === 'blockstun' && me.crouchBlock)) out.down = true; }
      }
      // what the lessons ask of him: walk up and throw a blow now and then, or a whole string of them
      const act = this.dummy.act, gap = Math.abs(opp.x - me.x);
      if (act && m.phase === 'fight') {
        if (me.actionable && me.actionable() && !opp.helpless && opp.state !== 'knockdown' && gap > (act === 'combo' ? 0.95 : 1.05)) { out[fwdKey] = true; this.wait = Math.max(this.wait, 12); return out; }
        if (--this.wait <= 0) { out.L = true; this.jabs = (this.jabs || 0) + 1; const n = act === 'combo' ? 8 : 1; this.wait = this.jabs % n ? 9 : act === 'combo' ? 90 : 80; }
      }
      return out;
    }
  }

  OP.AI = AI;
})(window.OP);
