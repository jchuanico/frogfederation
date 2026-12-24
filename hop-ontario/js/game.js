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
  const OPEN = '.FhQ';
  const SLIDE = 7;                   // frames to glide one cell on ice
  const PEDAL = 11;                  // frames to pedal a boat one cell
  const TUNNEL = 52;                 // frames in a secret passage
  const GUST = 12;                   // frames for the wind to push the frog one cell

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
      this.dx = st.rows.map(() => 0); // how far each lane moved this frame
      this.steer = st.rows.map((r) => (r.items && r.items.some((q) => HO.KINDS[q.kind].steer) ? r.items.map(() => 0) : null));
      st.rows.forEach((r, i) => { if (r.beat) { const q = this.beat(i); this.pos[i] = r.dir * q.at % r.L; this.fac[i] = q.moving ? 1 : 0; } });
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
      const d = this.defs[r], m = (d.items[i].off + this.pos[r] + (this.steer[r] ? this.steer[r][i] : 0)) % d.L;
      return (m < 0 ? m + d.L : m) - d.L / 2 + HO.MID;
    }
    /** 0 green, 1 yellow, 2 red, for traffic group 0 or 1. */
    light(group) {
      const P = this.stage.lights.period, t = (this.f + group * P / 2) % P;
      return t < P / 2 - 100 ? 0 : t < P / 2 - 40 ? 1 : 2;
    }
    clockStop() { const c = this.stage.clock; return !!c && this.f % c.period >= c.period - c.hold; }
    /** Lanes that stop and go (raccoons, guards, ferries). They wait `rest` frames, then cover `dist`
     *  cells in `go` frames. With `turn` they come back the same way next time. */
    beat(r, f = this.f) {
      const b = this.defs[r].beat, P = b.go + b.rest, c = f * this.speed + (b.off || 0), n = Math.floor(c / P), t = c - n * P;
      let k = t < b.rest ? 0 : (t - b.rest) / b.go; if (b.ease) k = k * k * (3 - 2 * k);
      const back = !!b.turn && n % 2 === 1;
      return { at: b.dist * (b.turn ? (back ? 1 - k : k) : n + k), moving: t >= b.rest, back, t, rest: b.rest };
    }
    /** Which way lane r is facing now: 1 right, -1 left. */
    dirOf(r) { const d = this.defs[r]; return d.beat && d.beat.turn && this.beat(r).back ? -d.dir : d.dir; }
    /** Wind on top of the tower: {warn, on, dir, t}. It blows the other way each time. */
    wind() {
      const w = this.stage.wind; if (!w) return null;
      const n = Math.floor(this.f / w.period), t = this.f - n * w.period;
      return { warn: t >= w.period - w.blow - w.warn && t < w.period - w.blow, on: t >= w.period - w.blow, dir: n % 2 ? -1 : 1, t: t - (w.period - w.blow) };
    }
    /** Something solid beside the frog, on the side the wind comes from. */
    sheltered(row, x, dir) { const c = Math.round(x) - dir; return c >= 0 && c < W && this.solid(row, c); }
    /** Where the giant spider's feet come down in row r: every `gap` columns, moving along each time. */
    feet(r) {
      const d = this.defs[r].feet, c = this.f + d.off, n = Math.floor(c / d.period), cols = [];
      for (let q = (n * d.step + r) % d.gap; q < W; q += d.gap) cols.push(q);
      return { cols, t: c - n * d.period };
    }
    /** Height of a lift chamber, 0 bottom to 1 top. side 0 is left. */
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
      if (d.stop) { // it stops here and opens its doors
        const s = d.stop, q = t - d.warn, D = 44, h = q - s.in, o = h - s.hold;
        const off = h < 0 ? -D * (1 - q / s.in) * (1 - q / s.in) : o < 0 ? 0 : D * (o / s.out) * (o / s.out), mid = HO.MID + d.dir * off;
        return { warn: false, on: o < s.out, a: mid - d.len / 2, b: mid + d.len / 2, t: q, held: h >= 0 && o < 0, open: h >= 14 && o < 0, closing: o >= -50 && o < 0, k: h < 0 || o >= 0 ? 0 : HO.clamp(Math.min(h / 14, -o / 10), 0, 1) };
      }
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
      if (k.gate) { // a lock gate: shut long enough to walk on, then it swings open
        const G = d.gate, t = (this.f + G.off + (i % 2) * G.period / 2) % G.period;
        return t < G.period - G.open - G.warn ? 0 : t < G.period - G.open ? 1 : 2;
      }
      if (k.sink) { const s = this.sink[r][i]; return s < 0 ? 2 : s > SINK.hold * 0.45 ? 1 : 0; }
      return 0;
    }
    /** Ground height under the frog: stairs, lifts, and the ground above them. */
    height(row, x) {
      const L = this.stage.lock, y = this.defs[row].y || 0;
      if (!L || row < L.row) return y;
      if (row > L.row + 2) return y + HO.liftOf(L);
      return HO.liftOf(L) * this.chamber(x > HO.MID ? 1 : 0);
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
      const wd = this.wind(); if (wd && wd.t === 0) this.emit('wind', { dir: wd.dir }); else if (wd && wd.t === -this.stage.wind.warn) this.emit('windwarn', { dir: wd.dir });
      for (let r = 0; r < this.defs.length; r++) {
        const d = this.defs[r];
        if (d.beat) {
          const q = this.beat(r), p = this.beat(r, this.f - 1);
          this.dx[r] = d.dir * (q.at - p.at); this.pos[r] = d.dir * q.at % d.L; this.fac[r] = q.moving ? 1 : 0;
          if (q.moving && !p.moving) this.emit('go', { row: r, kind: d.items[0].kind }); else if (!q.moving && p.moving) this.emit('halt', { row: r, kind: d.items[0].kind });
        } else if (d.items) {
          if (d.t === 'road') {
            const halt = stop || (d.light !== undefined && this.light(d.light) === 2);
            this.fac[r] = halt ? Math.max(0, this.fac[r] - 0.05) : Math.min(1, this.fac[r] + 0.03);
          }
          this.dx[r] = d.dir * d.v * this.speed * this.fac[r] * DT; this.pos[r] = (this.pos[r] + this.dx[r]) % d.L;
          if (this.steer[r]) { // empty pedal boats float back to where they started
            const on = this.frog.row === r ? (this.frog.hop ? this.frog.hop.boat : this.under(r, this.frog.x)) : -1, q = this.steer[r];
            for (let i = 0; i < q.length; i++) if (i !== on && q[i] !== 0) q[i] = q[i] > 0 ? Math.max(0, q[i] - 0.04) : Math.min(0, q[i] + 0.04);
          }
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
          if (d.stop && t === d.warn + d.stop.in) this.emit('doors', { row: r });
          if (d.stop && t === d.warn + d.stop.in + d.stop.hold - 50) this.emit('chime', { row: r });
        } else if (d.feet) {
          const t = (this.f + d.feet.off) % d.feet.period;
          if (t === 0) this.emit('feetwarn', { row: r }); if (t === d.feet.warn) this.emit('stomp', { row: r, cols: this.feet(r).cols });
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
      if (r1 === fr.row && d.t === 'water' && this.steer[r1]) { // left and right steer a pedal boat
        const i = this.under(r1, fr.x), at = this.itemX(r1, i), to = at + (dir === RIGHT ? 1 : -1);
        if (to < 0 || to > W - 1) return this.bonk(dir, 'edge');
        for (let j = 0; j < d.items.length; j++) if (j !== i && Math.abs(this.itemX(r1, j) - to) < (d.items[j].len + d.items[i].len) / 2 && Math.abs(this.itemX(r1, j) - to) < Math.abs(this.itemX(r1, j) - at)) return this.bonk(dir, 'boat');
        fr.dir = dir; fr.hop = { r0: r1, r1, x0: fr.x, x1: fr.x + to - at, k: 0, n: PEDAL, boat: i, s0: this.steer[r1][i], to: to - at };
        if (this.phase === 'ready') this.phase = 'play';
        return this.emit('pedal', { row: r1 });
      }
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
      if (d.stop) { const t = this.train(r1); if (t.held && x1 + FROG > t.a && x1 - FROG < t.b && !(t.open && this.door(r1, x1))) return this.bonk(dir, 'doors'); }
      const from = this.defs[fr.row];
      if (from.t === 'road' && this.fac[fr.row] >= 0.1) { // got away just in time?
        for (let i = 0; i < from.items.length; i++) {
          const gap = (fr.x - this.itemX(fr.row, i)) * this.dirOf(fr.row) - from.items[i].len / 2 - FROG;
          if (gap > -0.1 && gap < 0.16 * from.v * this.speed) { this.score += 25; this.emit('close', { row: fr.row, x: fr.x }); break; }
        }
      }
      fr.dir = dir; fr.hop = { r0: fr.row, r1, x0: fr.x, x1, k: 0, n: HOP, launch: false };
      if (this.phase === 'ready') this.phase = 'play';
      this.emit('hop', { row: r1 });
    }
    /** Is there an open door of a stopped train at column x? */
    door(r, x) { return this.defs[r].stop.doors.some((c) => Math.abs(c - x) < 0.6); }
    /** On ice the frog keeps gliding until something stops it, or until you turn. */
    slide(dir) {
      const fr = this.frog, r1 = fr.row + (dir === UP ? 1 : dir === DOWN ? -1 : 0), x1 = fr.x + (dir === RIGHT ? 1 : dir === LEFT ? -1 : 0);
      if (r1 < 0 || r1 > this.top || x1 < 0 || x1 >= W || this.solid(r1, x1)) return;
      fr.hop = { r0: fr.row, r1, x0: fr.x, x1, k: 0, n: SLIDE, slide: true }; this.emit('slide', { row: r1 });
    }
    land() {
      const fr = this.frog, h = fr.hop, d = this.defs[h.r1];
      fr.row = h.r1; fr.x = h.x1; fr.hop = null; fr.idle = 0;
      if (d.t === 'water') {
        let i = this.under(fr.row, fr.x, 0.42);
        if (i < 0) return this.die(d.look === 'air' ? 'fall' : 'splash');
        const half = d.items[i].len / 2 - 0.35, ix = this.itemX(fr.row, i);
        fr.x = HO.clamp(fr.x, ix - Math.max(0, half), ix + Math.max(0, half));
        if (h.boat !== undefined) fr.idle = 8; else this.emit('float', { kind: d.items[i].kind });
      } else if (!h.slide || !d.ice) this.emit('land', { look: d.look, launch: h.launch, tunnel: h.tunnel });
      for (const y of this.flies) if (!y.got && y.row === fr.row && y.col === Math.round(fr.x)) { y.got = true; this.score += 100; this.emit('fly', { row: y.row, col: y.col, n: this.flies.filter((q) => q.got).length }); }
      if (fr.row > this.maxRow) { this.score += 10 * (fr.row - this.maxRow); this.maxRow = fr.row; }
      if (d.cp && fr.row > this.cp.row) { this.cp = { row: fr.row, x: Math.round(fr.x) }; this.emit('checkpoint', { row: fr.row, first: fr.row <= 1 }); }
      if (fr.row === this.top) return this.win();
      if (d.cells && d.cells[fr.x] === 'Q' && !h.tunnel) { // through a secret door
        for (const [a, b] of this.stage.passages) for (const [p, q] of [[a, b], [b, a]]) if (p[0] === fr.row && p[1] === fr.x) { fr.queue = 0; fr.hop = { r0: fr.row, r1: q[0], x0: fr.x, x1: q[1], k: 0, n: TUNNEL, tunnel: true }; this.emit('tunnel', { row: q[0] }); return; }
      }
      if (d.ice && !fr.queue && !h.gust) this.slide(fr.dir);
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
      if (h && (h.launch || h.tunnel)) return;
      const k = h ? h.k / h.n : 0, row = h ? (k < 0.5 ? h.r0 : h.r1) : fr.row, x = h ? h.x0 + (h.x1 - h.x0) * k : fr.x, d = this.defs[row];
      if (d.t === 'road') {
        if (this.fac[row] >= 0.1 && this.vehicleAt(row, x) >= 0) this.crash(row, x, 'squash');
      } else if (d.t === 'rail') {
        const t = this.train(row);
        if (t.on && x + FROG > t.a && x - FROG < t.b && !(t.open && this.door(row, x))) this.crash(row, x, d.kind === 'wave' ? 'wave' : 'train');
      } else if (d.feet) {
        const t = this.feet(row); if (t.t >= d.feet.warn && t.t < d.feet.warn + 10 && t.cols.some((c) => Math.abs(x - c) < 0.6)) this.crash(row, x, 'stomp');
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
        if (h.r0 === h.r1 && d.t === 'water') { const v = this.dx[h.r1]; h.x0 += v; h.x1 += v; } // sidestep along a moving log
        h.k++;
        if (h.boat !== undefined) this.steer[h.r1][h.boat] = h.s0 + h.to * h.k / h.n;
        if (h.k >= h.n) this.land();
      } else {
        fr.idle++;
        const d = this.defs[fr.row];
        if (d.t === 'water') {
          fr.x += this.dx[fr.row];
          const i = this.under(fr.row, fr.x), air = d.look === 'air';
          if (i < 0) return this.die(air ? 'fall' : 'splash');
          if (fr.x < -0.7 || fr.x > W - 0.3) return this.die(air ? 'fall' : 'swept');
          if (HO.KINDS[d.items[i].kind].sink) { const s = this.sink[fr.row]; if (++s[i] >= SINK.hold) { s[i] = -SINK.down; this.emit('sink'); return this.die('splash'); } }
        }
        const b = pick(press) || fr.queue || (fr.idle >= 8 ? pick(bits) : 0), wd = d.wind ? this.wind() : null;
        fr.queue = 0;
        if (wd && wd.on && wd.t % this.stage.wind.every === 0 && !this.sheltered(fr.row, fr.x, wd.dir)) { // blown one cell along
          const x1 = fr.x + wd.dir;
          if (x1 >= 0 && x1 < W && !this.solid(fr.row, x1)) { fr.hop = { r0: fr.row, r1: fr.row, x0: fr.x, x1, k: 0, n: GUST, gust: true }; fr.queue = b; this.emit('gust', { dir: wd.dir }); } else if (b) this.tryHop(b);
        } else if (b) this.tryHop(b);
      }
      if (this.phase === 'play' || this.phase === 'ready') this.hazards();
    }

    /** Where to draw the frog: column, row (fractional) and hop progress. */
    pose() {
      const fr = this.frog, h = fr.hop;
      if (!h) return { x: fr.x, row: fr.row, k: 0, launch: false };
      if (h.tunnel) { const q = HO.clamp((h.k / h.n - 0.25) * 2, 0, 1), e = q * q * (3 - 2 * q); return { x: h.x0 + (h.x1 - h.x0) * e, row: h.r0 + (h.r1 - h.r0) * e, k: h.k / h.n, launch: false }; }
      const k = h.k / h.n;
      return { x: h.x0 + (h.x1 - h.x0) * k, row: h.r0 + (h.r1 - h.r0) * k, k, launch: h.launch };
    }
    clone() {
      const g = Object.create(Game.prototype);
      Object.assign(g, this);
      g.pos = this.pos.slice(); g.fac = this.fac.slice(); g.heron = this.heron.slice();
      g.sink = this.sink.map((s) => s && s.slice()); g.steer = this.steer.map((s) => s && s.slice()); g.dx = this.dx.slice();
      g.flies = this.flies.map((y) => ({ row: y.row, col: y.col, got: y.got }));
      g.frog = Object.assign({}, this.frog); if (g.frog.hop) g.frog.hop = Object.assign({}, g.frog.hop);
      g.cp = { row: this.cp.row, x: this.cp.x }; g.events = []; g.quiet = true;
      return g;
    }
    hash() {
      const n = [this.f, this.time, this.lives, this.score, this.maxRow, this.frog.row, this.frog.x, this.frog.dir, this.phase.length];
      return HO.hash(n.concat(this.pos, this.fac, this.heron, ...this.sink.filter(Boolean), ...this.steer.filter(Boolean), this.flies.map((y) => +y.got)));
    }
  }
  HO.liftOf = (L) => L.lift || HO.LIFT;
  Game.SINK = SINK; Game.DIVE = DIVE;
  HO.Game = Game;
})(typeof window !== 'undefined' ? window.HO : globalThis.HO);
