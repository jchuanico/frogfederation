/* Hop Ontario: the rules. One Game is one try at one stage.
 *   const g = new HO.Game({ stage: HO.stage('lift-lock'), speed: 1 });
 *   g.step(HO.UP | ...)   // 60 times a second, with the buttons that are down
 * Things that happen are pushed to g.events as {type: ...}; the page turns them into sound and
 * confetti. The rules never look at them again. */
'use strict';
(function (HO) {
  const { W, DT, HOP, UP, DOWN, LEFT, RIGHT } = HO;
  const FROG = 0.27;                 // half the width of the frog, for bumps
  const DIVE = { up: 200, warn: 50, down: 70 }; // turtles, frames
  const SINK = { hold: 75, down: 110 };         // lily pads that sink under you
  const DEAD = 62;                   // frames before the next frog
  const OPEN = '.Fh';

  class Game {
    constructor(o) {
      const st = this.stage = o.stage;
      this.speed = o.speed || 1;
      this.defs = st.rows;
      this.top = st.rows.length - 1;
      this.f = o.offset || 0;        // world clock, frames
      this.time = 0;                 // stage clock: starts with the first hop
      this.phase = 'ready';          // ready > play > (dead > play) > won | over
      this.lives = HO.LIVES; this.lost = 0; this.score = 0; this.maxRow = 0;
      this.prev = 0; this.deadT = 0;
      this.pos = st.rows.map((r) => (r.jet ? r.L / 2 - r.items.find((q) => q.kind === 'fountain').off : (r.dir || 0) * (r.v || 0) * (o.offset || 0) * DT));
      this.fac = st.rows.map(() => 1);
      this.sink = st.rows.map((r) => (r.items ? r.items.map(() => 0) : null));
      this.heron = st.rows.map(() => -1);
      this.flies = [];
      st.rows.forEach((r, i) => {
        if (r.cells) for (let c = 0; c < W; c++) if (r.cells[c] === 'F') this.flies.push({ row: i, col: c, got: false });
        if (r.fly !== undefined) this.flies.push({ row: i, col: r.fly, got: false });
      });
      this.cp = { row: 0, x: HO.MID };
      this.frog = this.newFrog();
      this.events = [];
      this.quiet = false;            // the solver turns events off
    }
    newFrog() { return { row: this.cp.row, x: this.cp.x, dir: UP, hop: null, queue: 0, idle: 0, how: '' }; }
    emit(type, o) { if (!this.quiet) this.events.push(Object.assign({ type }, o)); }

    /* ---------------- the world ---------------- */
    /** Centre of item i in row r, in columns. */
    itemX(r, i) {
      const d = this.defs[r], m = (d.items[i].off + this.pos[r]) % d.L;
      return (m < 0 ? m + d.L : m) - d.L / 2 + HO.MID;
    }
    /** 0 green, 1 yellow, 2 red, for traffic group 0 or 1. */
    light(group) {
      const P = this.stage.lights.period, t = (this.f + group * P / 2) % P;
      return t < P / 2 - 100 ? 0 : t < P / 2 - 40 ? 1 : 2;
    }
    clockStop() { const c = this.stage.clock; return !!c && this.f % c.period >= c.period - c.hold; }
    /** Height of a Lift Lock chamber, 0 bottom to 1 top. side 0 is left. */
    chamber(side) {
      const { hold, move } = this.stage.lock, c = this.f % (2 * (hold + move));
      const h = c < hold ? 0 : c < hold + move ? (c - hold) / move : c < 2 * hold + move ? 1 : 1 - (c - 2 * hold - move) / move;
      const s = h * h * (3 - 2 * h);
      return side ? 1 - s : s;
    }
    /** Train or wave in row r: {warn, on, a, b} where a..b are the columns it covers. */
    train(r) {
      const d = this.defs[r], t = (this.f + d.off) % d.period;
      if (t < d.warn) return { warn: true, on: false, t };
      const run = d.v * (t - d.warn) * DT, head = d.dir > 0 ? -16 + run : 30 - run;
      const a = d.dir > 0 ? head - d.len : head, b = d.dir > 0 ? head : head + d.len;
      return { warn: false, on: d.dir > 0 ? a < 30 : b > -16, a, b, t: t - d.warn };
    }
    /** 0 up, 1 about to dive, 2 under. */
    floatState(r, i) {
      const d = this.defs[r], k = HO.KINDS[d.items[i].kind];
      if (k.dive) {
        const P = DIVE.up + DIVE.warn + DIVE.down, t = (this.f + i * 97 + r * 41) % P;
        if (i % 2) return 0;         // only every second group dives
        return t < DIVE.up ? 0 : t < DIVE.up + DIVE.warn ? 1 : 2;
      }
      if (k.sink) { const s = this.sink[r][i]; return s < 0 ? 2 : s > SINK.hold * 0.45 ? 1 : 0; }
      return 0;
    }
    /** Ground height under the frog (only the Lift Lock is not flat). */
    height(row, x) {
      const L = this.stage.lock;
      if (!L || row < L.row) return 0;
      if (row > L.row + 2) return HO.LIFT;
      return HO.LIFT * this.chamber(x > HO.MID ? 1 : 0);
    }
    solid(row, col) {
      const d = this.defs[row];
      return !!d.cells && OPEN.indexOf(d.cells[col]) < 0;
    }
    moveWorld() {
      this.f++;
      const stop = this.clockStop(), c = this.stage.clock;
      if (c && this.f % c.period === c.period - c.hold) this.emit('bong');
      if (this.stage.lights) for (let g = 0; g < 2; g++) { const P = this.stage.lights.period; if ((this.f + g * P / 2) % P === P / 2 - 40) this.emit('red', { group: g }); }
      for (let r = 0; r < this.defs.length; r++) {
        const d = this.defs[r];
        if (d.items) {
          if (d.t === 'road') {
            const halt = stop || (d.light !== undefined && this.light(d.light) === 2);
            this.fac[r] = halt ? Math.max(0, this.fac[r] - 0.05) : Math.min(1, this.fac[r] + 0.03);
          }
          this.pos[r] = (this.pos[r] + d.dir * d.v * this.speed * this.fac[r] * DT) % d.L;
          const s = this.sink[r];
          for (let i = 0; i < s.length; i++) if (s[i] < 0) s[i]++; else if (s[i] > 0 && !(this.frog.row === r && this.under(r, this.frog.x) === i)) s[i]--;
          if (d.jet) {
            const t = this.f % d.jet.period;
            if (t === d.jet.period - d.jet.warn) this.emit('rumble', { row: r });
            if (t === 0) this.burst(r, d.jet);
          }
        } else if (d.t === 'rail') {
          const t = (this.f + d.off) % d.period;
          if (t === 0) this.emit('trainwarn', { row: r, kind: d.kind });
          if (t === d.warn) this.emit('train', { row: r, kind: d.kind });
        } else if (d.heron) {
          const h = d.heron, t = (this.f + h.off) % h.period;
          if (t === 0) {
            const fr = this.frog; let col = (Math.floor(this.f / h.period) * 7 + r * 3) % W;
            if (fr.row === r) col = Math.round(fr.x);
            while (this.solid(r, col)) col = (col + 1) % W;
            this.heron[r] = col; this.emit('heronwarn', { row: r, col });
          }
          if (t === h.warn && this.heron[r] >= 0) this.emit('heron', { row: r, col: this.heron[r] });
          if (t === h.warn + 45) this.heron[r] = -1;
        }
      }
    }
    burst(r, j) {
      this.emit('burst', { row: r, col: j.col });
      const fr = this.frog;
      if (this.phase !== 'play' || fr.hop || fr.row !== r || Math.abs(fr.x - j.col) > 1.6) return;
      fr.hop = { r0: r, r1: r + j.up, x0: fr.x, x1: j.col, k: 0, n: 56, launch: true };
      this.emit('launch');
    }

    /* ---------------- the frog ---------------- */
    /** Index of the float under column x in water row r, or -1. */
    under(r, x, slack = 0.12) {
      const it = this.defs[r].items;
      let best = -1, bd = 1e9;
      for (let i = 0; i < it.length; i++) {
        const dx = Math.abs(this.itemX(r, i) - x);
        if (dx < it[i].len / 2 + slack && dx < bd && this.floatState(r, i) < 2) { bd = dx; best = i; }
      }
      return best;
    }
    vehicleAt(r, x) {
      const it = this.defs[r].items;
      for (let i = 0; i < it.length; i++) if (Math.abs(this.itemX(r, i) - x) < it[i].len / 2 - 0.1 + FROG) return i;
      return -1;
    }
    bonk(dir, why) { this.frog.dir = dir; this.frog.idle = 0; this.emit('bonk', { why, dir }); }
    tryHop(dir) {
      const fr = this.frog, r1 = fr.row + (dir === UP ? 1 : dir === DOWN ? -1 : 0), L = this.stage.lock;
      let x1 = fr.x + (dir === RIGHT ? 1 : dir === LEFT ? -1 : 0);
      if (r1 < 0 || r1 > this.top) return this.bonk(dir, 'edge');
      const d = this.defs[r1];
      if (d.t !== 'water') {
        const col = Math.round(x1);
        if (col < 0 || col >= W) { if (dir === LEFT || dir === RIGHT) return this.bonk(dir, 'edge'); }
        let c = HO.clamp(col, 0, W - 1);
        if (this.solid(r1, c)) { // stepping off a boat between two cells: take the free one
          const alt = x1 > c ? c + 1 : c - 1;
          if (alt >= 0 && alt < W && x1 !== c && Math.abs(x1 - alt) < 0.8 && !this.solid(r1, alt)) c = alt; else return this.bonk(dir, 'solid');
        }
        x1 = c;
      }
      if (L) {
        const inL = (r) => r >= L.row && r <= L.row + 2;
        if (inL(r1) || inL(fr.row)) {
          const x = inL(r1) ? x1 : fr.x;
          if (x === HO.MID) return this.bonk(dir, 'solid');
          const h = this.chamber(x > HO.MID ? 1 : 0);
          if ((inL(r1) !== inL(fr.row)) && (Math.max(r1, fr.row) === L.row ? h > 0.02 : h < 0.98)) return this.bonk(dir, 'gate');
        }
      }
      if (d.t === 'road' && this.fac[r1] < 0.1 && this.vehicleAt(r1, x1) >= 0) return this.bonk(dir, 'car');
      const from = this.defs[fr.row];
      if (from.t === 'road' && this.fac[fr.row] >= 0.1) { // got away just in time?
        for (let i = 0; i < from.items.length; i++) {
          const gap = (fr.x - this.itemX(fr.row, i)) * from.dir - from.items[i].len / 2 - FROG;
          if (gap > -0.1 && gap < 0.16 * from.v * this.speed) { this.score += 25; this.emit('close', { row: fr.row, x: fr.x }); break; }
        }
      }
      fr.dir = dir; fr.hop = { r0: fr.row, r1, x0: fr.x, x1, k: 0, n: HOP, launch: false };
      if (this.phase === 'ready') this.phase = 'play';
      this.emit('hop', { row: r1 });
    }
    land() {
      const fr = this.frog, h = fr.hop, d = this.defs[h.r1];
      fr.row = h.r1; fr.x = h.x1; fr.hop = null; fr.idle = 0;
      if (d.t === 'water') {
        let i = this.under(fr.row, fr.x, 0.42);
        if (i < 0) return this.die('splash');
        const half = d.items[i].len / 2 - 0.35, ix = this.itemX(fr.row, i);
        fr.x = HO.clamp(fr.x, ix - Math.max(0, half), ix + Math.max(0, half));
        this.emit('float', { kind: d.items[i].kind });
      } else this.emit('land', { look: d.look, launch: h.launch });
      for (const y of this.flies) if (!y.got && y.row === fr.row && y.col === Math.round(fr.x)) { y.got = true; this.score += 100; this.emit('fly', { row: y.row, col: y.col, n: this.flies.filter((q) => q.got).length }); }
      if (fr.row > this.maxRow) { this.score += 10 * (fr.row - this.maxRow); this.maxRow = fr.row; }
      if (d.cp && fr.row > this.cp.row) { this.cp = { row: fr.row, x: Math.round(fr.x) }; this.emit('checkpoint', { row: fr.row, first: fr.row <= 1 }); }
      if (fr.row === this.top) this.win();
    }
    win() {
      this.phase = 'won';
      const secs = this.time / 60, par = this.stage.par;
      this.timeBonus = Math.max(0, Math.round(par * 1.5 - secs)) * 10;
      this.score += 500 + this.timeBonus + this.lives * 100;
      this.stars = [true, this.flies.every((y) => y.got), secs <= par];
      this.emit('win');
    }
    die(how) {
      this.phase = 'dead'; this.deadT = DEAD; this.frog.how = how; this.lives--; this.lost++;
      this.emit('die', { how, row: this.frog.row, x: this.frog.x, left: this.lives });
    }
    hazards() {
      const fr = this.frog, h = fr.hop;
      if (h && h.launch) return;
      const k = h ? h.k / h.n : 0, row = h ? (k < 0.5 ? h.r0 : h.r1) : fr.row, x = h ? h.x0 + (h.x1 - h.x0) * k : fr.x, d = this.defs[row];
      if (d.t === 'road') {
        if (this.fac[row] >= 0.1 && this.vehicleAt(row, x) >= 0) this.crash(row, x, 'squash');
      } else if (d.t === 'rail') {
        const t = this.train(row);
        if (t.on && x + FROG > t.a && x - FROG < t.b) this.crash(row, x, d.kind === 'wave' ? 'wave' : 'train');
      } else if (d.heron && this.heron[row] >= 0) {
        const t = (this.f + d.heron.off) % d.heron.period;
        if (t >= d.heron.warn && t < d.heron.warn + 10 && Math.abs(x - this.heron[row]) < 0.6) this.crash(row, x, 'heron');
      }
    }
    crash(row, x, how) { const fr = this.frog; fr.row = row; fr.x = x; fr.hop = null; this.die(how); }

    step(bits) {
      const press = bits & ~this.prev; this.prev = bits;
      this.moveWorld();
      if (this.phase === 'dead') {
        if (--this.deadT <= 0) {
          if (this.lives <= 0) { this.phase = 'over'; this.emit('over'); } else { this.frog = this.newFrog(); this.phase = 'play'; this.emit('respawn'); }
        }
        return;
      }
      if (this.phase !== 'play' && this.phase !== 'ready') return;
      if (this.phase === 'play') this.time++;
      const fr = this.frog, pick = (b) => (b & UP ? UP : b & LEFT ? LEFT : b & RIGHT ? RIGHT : b & DOWN ? DOWN : 0);
      if (fr.hop) {
        if (press) fr.queue = pick(press);
        const h = fr.hop, d = this.defs[h.r1];
        if (h.r0 === h.r1 && d.t === 'water') { const v = d.dir * d.v * this.speed * DT; h.x0 += v; h.x1 += v; } // sidestep along a moving log
        h.k++;
        if (h.k >= h.n) this.land();
      } else {
        fr.idle++;
        const d = this.defs[fr.row];
        if (d.t === 'water') {
          fr.x += d.dir * d.v * this.speed * DT;
          const i = this.under(fr.row, fr.x);
          if (i < 0) return this.die('splash');
          if (fr.x < -0.7 || fr.x > W - 0.3) return this.die('swept');
          if (HO.KINDS[d.items[i].kind].sink) { const s = this.sink[fr.row]; if (++s[i] >= SINK.hold) { s[i] = -SINK.down; this.emit('sink'); return this.die('splash'); } }
        }
        const b = pick(press) || fr.queue || (fr.idle >= 8 ? pick(bits) : 0);
        fr.queue = 0;
        if (b) this.tryHop(b);
      }
      if (this.phase === 'play' || this.phase === 'ready') this.hazards();
    }

    /** Where to draw the frog: column, row (fractional) and hop progress. */
    pose() {
      const fr = this.frog, h = fr.hop;
      if (!h) return { x: fr.x, row: fr.row, k: 0, launch: false };
      const k = h.k / h.n;
      return { x: h.x0 + (h.x1 - h.x0) * k, row: h.r0 + (h.r1 - h.r0) * k, k, launch: h.launch };
    }
    clone() {
      const g = Object.create(Game.prototype);
      Object.assign(g, this);
      g.pos = this.pos.slice(); g.fac = this.fac.slice(); g.heron = this.heron.slice();
      g.sink = this.sink.map((s) => s && s.slice());
      g.flies = this.flies.map((y) => ({ row: y.row, col: y.col, got: y.got }));
      g.frog = Object.assign({}, this.frog); if (g.frog.hop) g.frog.hop = Object.assign({}, g.frog.hop);
      g.cp = { row: this.cp.row, x: this.cp.x }; g.events = []; g.quiet = true;
      return g;
    }
    hash() {
      const n = [this.f, this.time, this.lives, this.score, this.maxRow, this.frog.row, this.frog.x, this.frog.dir, this.phase.length];
      return HO.hash(n.concat(this.pos, this.fac, this.heron, ...this.sink.filter(Boolean), this.flies.map((y) => +y.got)));
    }
  }
  Game.SINK = SINK; Game.DIVE = DIVE;
  HO.Game = Game;
})(typeof window !== 'undefined' ? window.HO : globalThis.HO);
