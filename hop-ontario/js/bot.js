/* Hop Ontario: two computer players. Both press the same buttons a person does.
 *  - solve(): looks ahead with copies of the real game and finds a perfect run (all flies, no
 *    frogs lost). The tests use it to prove every stage can be beaten, and the title screen plays it.
 *  - Casual: a so-so player with slow reactions who sometimes misjudges a gap. The play-test uses it
 *    to check that stages get harder at a sensible rate. */
'use strict';
(function (HO) {
  const { UP, DOWN, LEFT, RIGHT } = HO;
  const WAIT = 8;

  /** Play one action on a copy. Returns the frames it took, or 0 if the frog was lost or bumped. */
  function act(g, a) {
    if (!a) { for (let i = 0; i < WAIT; i++) { g.step(0); if (g.phase === 'dead' || g.frog.hop) return g.phase === 'dead' ? 0 : settle(g, i + 1); } return WAIT; }
    g.step(a);
    if (g.phase === 'dead' || (!g.frog.hop && g.phase !== 'won')) return 0;
    return settle(g, 1);
  }
  function settle(g, n) {
    while (g.frog.hop && g.phase !== 'dead') { g.step(0); n++; }
    if (g.phase === 'dead') return 0;
    if (g.phase !== 'won') { g.step(0); n++; if (g.phase === 'dead') return 0; }
    return n;
  }
  /** Best-first search to `done(g)`. `half(g)` says if the first half (the fly) is done; until then it
   *  heads for `row`. Returns {actions, game, frames} or null. */
  function search(start, done, row, limit, half = () => false) {
    const heap = [], seen = new Set();
    const push = (n) => { let i = heap.push(n) - 1; while (i) { const p = (i - 1) >> 1; if (heap[p].p <= heap[i].p) break; [heap[p], heap[i]] = [heap[i], heap[p]]; i = p; } };
    const pop = () => { const top = heap[0], last = heap.pop(); if (heap.length) { heap[0] = last; let i = 0; for (;;) { let c = 2 * i + 1; if (c >= heap.length) break; if (c + 1 < heap.length && heap[c + 1].p < heap[c].p) c++; if (heap[i].p <= heap[c].p) break; [heap[i], heap[c]] = [heap[c], heap[i]]; i = c; } } return top; };
    const h = (g) => (half(g) ? 0 : 60 + Math.abs(row - g.frog.row) * 16);
    push({ g: start.clone(), t: 0, p: 0, from: null, a: 0 });
    for (let n = 0; heap.length && n < limit; n++) {
      const cur = pop();
      if (done(cur.g)) { const actions = []; for (let q = cur; q.from; q = q.from) actions.push(q.a); return { actions: actions.reverse(), game: cur.g, frames: cur.t, nodes: n }; }
      for (const a of [UP, LEFT, RIGHT, 0, DOWN]) {
        const g = cur.g.clone(), used = act(g, a);
        if (!used) continue;
        const key = g.frog.row + ',' + Math.round(g.frog.x * 2) + ',' + Math.floor((cur.t + used) / 9) + (half(g) ? 'y' : '');
        if (seen.has(key)) continue;
        seen.add(key);
        push({ g, t: cur.t + used, p: cur.t + used + h(g), from: cur, a });
      }
    }
    return null;
  }
  /** Standing where nothing can hurt the frog, so the next part can start from here. */
  const calm = (g) => { const d = g.defs[g.frog.row]; return !!d.cells && !d.feet && !d.heron && !g.frog.hop; };
  /** Full plan for a stage: every fly in order (when `flies`), then home. */
  function solve(game, flies = true, limit = 60000) {
    let g = game.clone(), actions = [], nodes = 0;
    const list = flies ? g.flies.map((y, i) => ({ i, row: y.row, got: y.got })).filter((y) => !y.got).sort((a, b) => a.row - b.row) : [];
    for (const y of list) {
      if (g.flies[y.i].got) continue;
      const got = (q) => q.flies[y.i].got, r = search(g, (q) => got(q) && (q.phase === 'won' || calm(q)), y.row, limit, got); // take the fly, then get back to solid ground
      if (!r) return { ok: false, stuck: 'fly in row ' + y.row };
      g = r.game; nodes += r.nodes; actions = actions.concat(r.actions);
    }
    const r = search(g, (q) => q.phase === 'won', g.top, limit);
    if (!r) return { ok: false, stuck: 'home' };
    return { ok: true, actions: actions.concat(r.actions), game: r.game, seconds: r.game.time / 60, nodes: nodes + r.nodes };
  }
  /** Presses the buttons for a plan from solve(). Call bits(game) before every step. */
  class Player {
    constructor(actions) { this.a = actions; this.i = 0; this.wait = 0; this.busy = false; }
    bits(g) {
      if (this.wait > 0) { this.wait--; return 0; }
      if (this.busy) { if (g.frog.hop) return 0; this.busy = false; return 0; } // the one still frame after a hop
      if (this.i >= this.a.length) return 0;
      const a = this.a[this.i++];
      if (a) { this.busy = true; return a; }
      this.wait = WAIT - 1; return 0;
    }
  }
  const walled = (g, a, b) => { if (!g.defs[g.frog.row].cells) return false; for (let c = Math.min(a, b); c <= Math.max(a, b); c++) if (c !== a && g.solid(g.frog.row, c)) return true; return false; };
  class Casual {
    constructor(seed, skill = 0.9) { this.r = HO.rng(seed); this.skill = skill; this.think = 20; }
    bits(g) {
      if (g.frog.hop || (g.phase !== 'play' && g.phase !== 'ready')) return 0;
      if (--this.think > 0) return 0;
      this.think = 7 + Math.floor(this.r.next() * 9);
      const good = (a, after) => { const q = g.clone(); if (!act(q, a)) return false; if (this.r.next() > this.skill) return true; for (let i = 0; i < after; i++) { q.step(0); if (q.phase === 'dead') return false; } return true; };
      if (good(UP, 16)) return UP;
      const L = this.r.next() < 0.5 ? [LEFT, RIGHT] : [RIGHT, LEFT];
      const danger = !good(0, 14), up = g.defs[g.frog.row + 1], x = Math.round(g.frog.x);
      const wall = up && up.cells && !up.cells.split('').some((c, i) => !g.solid(g.frog.row + 1, i) && !walled(g, x, i)); // no way on: look for a secret door
      if (up && up.cells && g.solid(g.frog.row + 1, HO.clamp(x, 0, HO.W - 1))) { // head for the nearest opening
        let best = 0, bd = 99; for (let c = 0; c < HO.W; c++) if ((wall ? g.defs[g.frog.row].cells && g.defs[g.frog.row].cells[c] === 'Q' && c !== x : !g.solid(g.frog.row + 1, c)) && Math.abs(c - x) < bd && !walled(g, x, c)) { bd = Math.abs(c - x); best = c; }
        const a = best > x ? RIGHT : LEFT; if (good(a, 10)) return a;
        if (!danger && g.defs[g.frog.row].cells && this.r.next() < 0.5) return this.r.next() < 0.6 ? 0 : good(DOWN, 10) ? DOWN : 0;
      } else if (!danger && up && up.gate && g.defs[g.frog.row].cells) { // stand in front of the nearest lock gate
        let to = x, bd = 99; for (let i = 0; i < up.items.length; i++) { const c = g.itemX(g.frog.row + 1, i); if (Math.abs(c - x) < bd && !walled(g, x, Math.round(c + (c < x ? 1 : -1)))) { bd = Math.abs(c - x); to = c; } }
        return bd > 1 && good(to > x ? RIGHT : LEFT, 10) ? (to > x ? RIGHT : LEFT) : 0;
      } else if (!danger && g.defs[g.frog.row].cells) {
        if (g.stage.lock && x === HO.MID && g.frog.row === g.stage.lock.row - 1) return L[0];
        return this.r.next() < 0.12 && good(L[0], 16) ? L[0] : 0;
      }
      if (danger) for (const a of [L[0], L[1], DOWN]) if (good(a, 14)) return a;
      if (g.defs[g.frog.row].t === 'water') { const a = g.defs[g.frog.row].dir > 0 ? LEFT : RIGHT; if (Math.abs(g.frog.x - HO.MID) > 3 && good(a, 10)) return a; }
      return 0;
    }
  }
  HO.Bot = { act, search, solve, Player, Casual, WAIT };
})(typeof window !== 'undefined' ? window.HO : globalThis.HO);
