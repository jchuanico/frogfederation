/* Frog Knight: maps. Each one is built from short instructions, so a whole valley is a page of text and always comes out
 * the same. x goes right, y goes down the map (towards you), z is height in tiles. No drawing here. */
'use strict';
(function (FK) {
  /* what the ground can be: walk: can you stand on it; step: the sound of a foot */
  const GROUND = (FK.GROUND = [
    ['white', 1, 'none'], ['grass', 1, 'grass'], ['moss', 1, 'grass'], ['mud', 1, 'mud'], ['dirt', 1, 'dirt'], ['sand', 1, 'dirt'], ['cobble', 1, 'stone'], ['plank', 1, 'wood'], ['water', 0, 'water'], ['pads', 1, 'pad'],
    ['slab', 1, 'stone'], ['wheat', 1, 'grass'], ['carpet', 1, 'dirt'], ['dark', 0, 'none'], ['ash', 1, 'dirt'], ['steel', 1, 'metal'], ['leaves', 1, 'grass'], ['shallow', 1, 'water'], ['snow', 1, 'grass'], ['moor', 1, 'grass'], ['stubble', 1, 'grass'], ['marble', 1, 'stone'], ['clay', 1, 'dirt'], ['bloom', 1, 'grass'], ['letters', 1, 'grass'], ['embers', 0, 'none'], ['paving', 1, 'stone'], ['folds', 1, 'grass'], ['gravel', 1, 'stone'], ['heath', 1, 'grass'], ['chasm', 0, 'none'], ['brass', 1, 'metal'], ['rooftile', 1, 'stone'], ['tissue', 1, 'grass'], ['nothing', 1, 'none'], ['tin', 1, 'metal'], ['deepstreet', 0, 'none'], ['ruled', 1, 'grass'], ['skyblue', 0, 'none'], ['felt', 1, 'grass'], ['blush', 1, 'grass']].map(([name, walk, step], i) => ({ i, name, walk, step })));
  const ID = Object.fromEntries(GROUND.map((g) => [g.name, g.i])); FK.G = ID;
  /* things that stand on the ground. s: how many tiles they block [w, d], 0 none. */
  const PROPS = (FK.PROPS = { tree: { s: [1, 1] }, willow: { s: [1, 1] }, pine: { s: [1, 1] }, bush: { s: [1, 1] }, rock: { s: [1, 1] }, bigrock: { s: [2, 1] }, stump: { s: [1, 1] }, log: { s: [2, 1] }, fence: { s: [1, 1] }, post: { s: [1, 1] }, lamp: { s: [1, 1] }, barrel: { s: [1, 1] }, crate: { s: [1, 1] }, cart: { s: [2, 1] }, well: { s: [2, 1] }, table: { s: [2, 1] }, bed: { s: [1, 2] }, shelf: { s: [2, 1] }, hearth: { s: [2, 1] }, anvil: { s: [1, 1] }, statue: { s: [1, 1] }, grave: { s: [1, 1] }, pillar: { s: [1, 1] }, tent: { s: [3, 2] }, banner: { s: [1, 1] }, boat: { s: [2, 1] }, toadstool: { s: [1, 1] }, cattail: { s: 0 }, reeds: { s: 0 }, flower: { s: 0 }, tuft: { s: 0 }, pad: { s: 0 }, lily: { s: 0 }, shroom: { s: 0 }, pebble: { s: 0 }, bones: { s: 0 }, scraps: { s: 0 }, rug: { s: 0 }, candle: { s: 0 }, flat: { s: 0 }, crystal: { s: [1, 1] }, gear: { s: [2, 1] }, bell: { s: [2, 1] }, stall: { s: [3, 1] }, hay: { s: [1, 1] }, pot: { s: [1, 1] }, glow: { s: 0 } });

  /** Soft bumps: the same place always gives the same number, 0 to 1. */
  FK.noise = (seed) => { const h = (x, y) => { let n = Math.imul(x | 0, 374761393) ^ Math.imul(y | 0, 668265263) ^ Math.imul(seed | 0, 1274126177); n = Math.imul(n ^ (n >>> 13), 1274126177); return ((n ^ (n >>> 16)) >>> 0) / 4294967296; }; const s = (t) => t * t * (3 - 2 * t); const at = (x, y) => { const X = Math.floor(x), Y = Math.floor(y), u = s(x - X), v = s(y - Y); return FK.lerp(FK.lerp(h(X, Y), h(X + 1, Y), u), FK.lerp(h(X, Y + 1), h(X + 1, Y + 1), u), v); }; at.dot = h; return at; };

  /** Is this way open? A gate waits for a flag; a page that lies open (flag '!x') is shut by it. FK.ALL stands for: everything is open. */
  FK.ALL = { all: 1 }; FK.gateOpen = (g, f) => f === FK.ALL || (g.not ? !f[g.flag] : !!f[g.flag]);
  const MORE = {};
  class Map {
    constructor(id, def) {
      this.id = id; this.def = def; this.w = def.w; this.h = def.h; const n = this.w * this.h; this.g = new Uint8Array(n).fill(ID[def.ground || 'grass']); this.z = new Int8Array(n); this.solid = new Uint8Array(n); this.ramp = new Uint8Array(n); this.keep = new Uint8Array(n); // keep: nothing grows here
      this.props = []; this.houses = []; this.lights = []; this.actors = []; this.exits = []; this.links = []; this.zones = []; this.gates = []; this.rails = []; this.rnd = FK.dice(FK.hash(id)); this.noise = FK.noise(FK.hash(id)); def.build(this); for (const f of MORE[id] || []) f(this); this.edge(); this.settle();
    }
    i(x, y) { return (y | 0) * this.w + (x | 0); } in(x, y) { return x >= 0 && y >= 0 && x < this.w && y < this.h; }
    each(x, y, w, h, f) { for (let j = Math.max(0, y); j < Math.min(this.h, y + h); j++) for (let i = Math.max(0, x); i < Math.min(this.w, x + w); i++) f(this.i(i, j), i, j); }
    /* ---------------- ground ---------------- */
    fill(g, x = 0, y = 0, w = this.w, h = this.h) { const k = ID[g]; this.each(x, y, w, h, (i) => { this.g[i] = k; }); return this; }
    /** A round patch with a wobbly edge. only: change just this ground. */
    blob(g, cx, cy, rx, ry = rx, only) { const k = ID[g], o = only ? ID[only] : -1; this.each(Math.floor(cx - rx * 1.3), Math.floor(cy - ry * 1.3), Math.ceil(rx * 2.6) + 1, Math.ceil(ry * 2.6) + 1, (i, x, y) => { const d = Math.hypot((x + 0.5 - cx) / rx, (y + 0.5 - cy) / ry); if (d < 0.78 + this.noise(x * 0.33 + 7, y * 0.33) * 0.44 && (o < 0 || this.g[i] === o)) this.g[i] = k; }); return this; }
    /** Patches here and there. */
    speckle(g, only, amount = 0.3, size = 0.12) { const k = ID[g], o = ID[only]; this.each(0, 0, this.w, this.h, (i, x, y) => { if (this.g[i] === o && this.noise(x * size + 50, y * size + 9) < amount) this.g[i] = k; }); return this; }
    /** A path through points, width w, that keeps plants off. */
    path(g, pts, w = 2, wobble = 0.6) { const k = ID[g]; for (let p = 0; p + 1 < pts.length; p++) { const [ax, ay] = pts[p], [bx, by] = pts[p + 1], n = Math.ceil(Math.hypot(bx - ax, by - ay) * 2); for (let s = 0; s <= n; s++) { const t = s / n, x = FK.lerp(ax, bx, t) + (this.noise(ax + s * 0.13, by * 3.1) - 0.5) * 2 * wobble * Math.sin(Math.PI * t), y = FK.lerp(ay, by, t) + (this.noise(s * 0.13 + 40, ax * 2.7) - 0.5) * 2 * wobble * Math.sin(Math.PI * t); this.each(Math.floor(x - w / 2 + 0.5), Math.floor(y - w / 2 + 0.5), w, w, (i) => { this.g[i] = k; this.keep[i] = 1; this.solid[i] = 0; }); } } return this; }
    /** Raises a wobbly hill to height z. */
    hill(cx, cy, rx, ry, z = 1, square = false) { this.each(Math.floor(cx - rx * 1.3), Math.floor(cy - ry * 1.3), Math.ceil(rx * 2.6) + 1, Math.ceil(ry * 2.6) + 1, (i, x, y) => { const u = Math.abs(x + 0.5 - cx) / rx, v = Math.abs(y + 0.5 - cy) / ry, d = square ? Math.max(u, v) : Math.hypot(u, v); if (d < (square ? 1 : 0.82 + this.noise(x * 0.24 + 3, y * 0.24 + 80) * 0.3)) this.z[i] = z; }); return this; }
    /** Stairs or a slope, w wide: the way up is n, s, e or w. The cells themselves are the lower ones. */
    stairs(x, y, up = 'n', w = 2, g) { const d = 'nesw'.indexOf(up) + 1, sx = up === 'n' || up === 's' ? w : 1, sy = sx === 1 && w > 1 ? w : 1; this.each(x, y, sx, sy, (i) => { this.ramp[i] = d; this.solid[i] = 0; this.keep[i] = 1; if (g) this.g[i] = ID[g]; }); return this; }
    /* ---------------- rooms: carve floors out of dark rock ---------------- */
    rock() { this.walled = true; this.g.fill(ID.dark); this.solid.fill(1); return this; }
    room(x, y, w, h, g = 'slab') { this.each(x, y, w, h, (i) => { this.g[i] = ID[g]; this.solid[i] = 0; }); return this; }
    hall(pts, g = 'slab', w = 2) { for (let p = 0; p + 1 < pts.length; p++) { const [ax, ay] = pts[p], [bx, by] = pts[p + 1]; this.room(Math.min(ax, bx), Math.min(ay, by), Math.abs(bx - ax) + w, Math.abs(by - ay) + w, g); } return this; }
    /* ---------------- things ---------------- */
    put(k, x, y, o = {}) { const p = PROPS[k]; if (!p) throw new Error('no prop ' + k); const e = { k, x, y, ...o }; this.props.push(e); if (p.s && !o.soft) this.each(x, y, p.s[0], p.s[1], (i) => { this.solid[i] = 1; this.keep[i] = 1; }); return e; }
    puts(k, list, o) { for (const [x, y] of list) this.put(k, x, y, o); return this; }
    /** Scatters things where there is room. */
    sow(k, n, x = 0, y = 0, w = this.w, h = this.h, on = ['grass', 'moss'], o = {}) { const ok = on.map((g) => ID[g]), s = PROPS[k].s || [1, 1]; for (let t = 0, d = 0; t < n * 12 && d < n; t++) { const X = x + this.rnd.int(w - s[0] + 1), Y = y + this.rnd.int(h - s[1] + 1); let fine = true; this.each(X, Y, s[0], s[1], (i) => { if (this.solid[i] || this.keep[i] || this.ramp[i] || !ok.includes(this.g[i]) || this.z[i] !== this.z[this.i(X, Y)]) fine = false; }); if (!fine || !this.in(X + s[0] - 1, Y + s[1] - 1)) continue; if (PROPS[k].s) { let near = 0; this.each(X - 1, Y - 1, s[0] + 2, s[1] + 2, (i) => { near += this.solid[i]; }); if (near > (o.thick ?? 1)) continue; } this.put(k, X, Y, { ...o, r: this.rnd() }); d++; } return this; }
    /** A forest edge: trees along the outside, thicker towards the border, open where paths leave. */
    border(kinds, depth = 3) { this.each(0, 0, this.w, this.h, (i, x, y) => { const d = Math.min(x, y, this.w - 1 - x, this.h - 1 - y); if (d < depth && !this.keep[i] && !this.solid[i] && !this.ramp[i] && GROUND[this.g[i]].walk && this.rnd() < 0.95 - d * 0.16) { const k = this.rnd.pick(kinds), r = this.rnd(), s = PROPS[k].s || [1, 1]; let ok = this.in(x + s[0] - 1, y + s[1] - 1); if (ok && s[0] * s[1] > 1) this.each(x, y, s[0], s[1], (j) => { if (this.keep[j] || this.solid[j] || this.ramp[j] || !GROUND[this.g[j]].walk) ok = false; }); if (ok) this.put(k, x, y, { r }); } }); return this; }
    /** The Empire cut this page, and now it has been sewn on again: the white is land, with a gold seam along the cut. def.twin: the map that still shows how it was; def.mend(m): what else is there now. */
    mend() {
      const W = ID.white, c = this.def.cut, old = this.g.slice(), w = this.w, back = []; this.mended = true; this.cut = c ? [c[0], c[1], c[2], 2] : null;
      this.each(0, 0, w, this.h, (i, x, y) => { if (old[i] !== W) return; let g = W; for (let r = 1; r < 60 && g === W; r++) for (const [dx, dy] of [[-r, 0], [r, 0], [0, r], [0, -r]]) { const u = x + dx, v = y + dy; if (this.in(u, v) && ![W, ID.water, ID.dark].includes(old[v * w + u])) { g = old[v * w + u]; break; } } this.g[i] = g === W ? ID.grass : g; this.solid[i] = 0; this.keep[i] = 0; back.push(i); });
      this.fresh = new Set(back); const t = this.def.twin && FK.mapOf(this.def.twin); if (t) { const at = (o, d = 0) => this.fresh.has(Math.floor(o.y + d) * w + Math.floor(o.x)); for (const i of back) for (const k of ['g', 'z', 'solid', 'keep', 'ramp']) this[k][i] = t[k][i]; this.props = this.props.filter((p) => !at(p)).concat(t.props.filter((p) => at(p))); this.lights.push(...t.lights.filter((l) => at(l))); this.houses.push(...t.houses.filter((h) => at(h) || at({ x: h.x + h.w - 1, y: h.y }))); for (const h of t.houses) if (this.houses.includes(h)) this.each(h.x, h.y, h.w, h.d, (i) => { this.solid[i] = 1; }); }
      if (this.def.mend) this.def.mend(this); this.edge(); return this;
    }
    /** Nobody walks off the map. */
    edge() { const out = (x, y) => this.exits.some((e) => x >= e.x && y >= e.y && x < e.x + e.w && y < e.y + e.h) ? 0 : 1; for (let x = 0; x < this.w; x++) { this.solid[this.i(x, 0)] |= out(x, 0); this.solid[this.i(x, this.h - 1)] |= out(x, this.h - 1); } for (let y = 0; y < this.h; y++) { this.solid[this.i(0, y)] |= out(0, y); this.solid[this.i(this.w - 1, y)] |= out(this.w - 1, y); } }
    /** Plants, foes and lost things that ended up in the water or behind trees move to the nearest place you can walk to. */
    settle() {
      const flags = FK.ALL, seen = new Uint8Array(this.w * this.h), q = []; const e = this.exits.find((o) => !o.door) || this.exits[0]; if (!e) return; const W = this.w; for (let r = 0; r < 4 && !q.length; r++) for (let y = e.y - r; y <= e.y + r; y++) for (let x = e.x - r; x <= e.x + r; x++) if (!q.length && this.in(x, y) && this.free(x + 0.5, y + 0.5, this.height(x + 0.5, y + 0.5), flags)) { q.push([x, y]); seen[this.i(x, y)] = 1; }
      const carts = this.actors.filter((a) => a.type === 'cart'), rode = new Set(); while (q.length) { const [x, y] = q.pop(); for (const c of carts) if (!rode.has(c) && Math.hypot(c.off[0] - x, c.off[1] - y) < 1.5) { rode.add(c); for (const d of this.rides(c)) if (!seen[this.i(...d.off)]) { seen[this.i(...d.off)] = 1; q.push(d.off); } } for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const u = x + dx, v = y + dy; if (!this.in(u, v) || seen[v * W + u] || Math.abs(this.edgeZ(x, y, dx, dy) - this.edgeZ(u, v, -dx, -dy)) > 0.3 || !this.free(u + 0.5, v + 0.5, this.height(u + 0.5, v + 0.5), flags)) continue; seen[v * W + u] = 1; q.push([u, v]); } } this.reach = seen;
      for (const a of this.actors) { if (!(a.type === 'node' || a.type === 'foes' || (a.type === 'look' && a.art && !a.solid))) continue; const X = Math.floor(a.x), Y = Math.floor(a.y); if (seen[Y * W + X]) continue; let b = null, bd = 99; for (let y = Y - 7; y <= Y + 7; y++) for (let x = X - 7; x <= X + 7; x++) if (this.in(x, y) && seen[y * W + x] && !this.ramp[y * W + x] && Math.hypot(x - X, y - Y) < bd) { bd = Math.hypot(x - X, y - Y); b = [x, y]; } if (b) { a.x = b[0] + 0.5; a.y = b[1] + 0.5; } }
    }
    /** A house: walls w by d tiles, a door in the front wall at door (counted from the left). to: where the door goes. */
    house(id, x, y, w, d, o = {}) { const h = { id, x, y, w, d, h: o.h || 2, wall: o.wall || 'plaster', roof: o.roof || 'thatch', door: o.door ?? (w >> 1), sign: o.sign, big: o.big, lit: o.lit !== false, colour: o.colour }; this.houses.push(h); this.each(x, y, w, d, (i) => { this.solid[i] = 1; this.keep[i] = 1; }); this.each(x - 1, y + d, w + 2, 1, (i) => { this.keep[i] = 1; }); if (o.to) this.exit(x + h.door, y + d, 1, 1, o.to, { door: true, name: o.name, need: o.need, locked: o.locked, up: true }); return h; }
    lamp(x, y, o = {}) { this.put(o.k || 'lamp', x, y); return this.light(x + 0.5, y + 0.6, o); }
    light(x, y, o = {}) { this.lights.push({ x, y, z: o.z ?? 1.6, r: o.r || 5.5, c: o.c || [1, 0.72, 0.36], i: o.i || 1.5, flick: o.flick ?? 0.12, when: o.when }); return this; }
    /* ---------------- who and what can be met ---------------- */
    actor(id, x, y, o = {}) { const a = { id, x: x + 0.5, y: y + 0.5, dir: 's', ...o }; this.actors.push(a); this.each(x, y, 1, 1, (i) => { this.keep[i] = 1; }); return a; }
    npc(id, x, y, o) { return this.actor(id, x, y, { type: 'npc', art: id, ...o }); }
    foes(id, x, y, list, o = {}) { return this.actor(id, x, y, { type: 'foes', list, roam: 3, ...o }); }
    chest(id, x, y, loot, o = {}) { return this.actor(id, x, y, { type: 'chest', loot, solid: true, ...o }); }
    node(item, x, y, n = 2) { return this.actor(`${item}@${x},${y}`, x, y, { type: 'node', item, n }); }
    nodes(item, list, n) { for (const [x, y] of list) this.node(item, x, y, n); return this; }
    pond(id, x, y, name) { this.actor(id, x, y, { type: 'pond', name, solid: true }); return this.light(x + 0.5, y + 0.5, { c: [0.45, 0.9, 1], z: 0.6, r: 4, i: 1.1 }); }
    bench(kind, x, y) { return this.actor(kind + x, x, y, { type: 'bench', kind, solid: true }); }
    sign(x, y, text) { return this.actor(`sign${x},${y}`, x, y, { type: 'sign', text, solid: true }); }
    look(id, x, y, scene, o) { return this.actor(id, x, y, { type: 'look', scene, ...o }); }
    lever(id, x, y, flag, o) { return this.actor(id, x, y, { type: 'lever', flag, solid: true, ...o }); }
    block(id, x, y, o) { return this.actor(id, x, y, { type: 'block', solid: true, ...o }); }
    plate(id, x, y, group) { return this.actor(id, x, y, { type: 'plate', group }); }
    /** Sunlight that comes in at x, y and goes n, s, e or w; mirrors that turn it (turn 0 is /, 1 is \\); and glass eyes that set a flag when it falls on them. */
    sun(x, y, dir, when) { (this.suns = this.suns || []).push({ x: x + 0.5, y: y + 0.5, dir, when }); return this; }
    mirror(id, x, y, turn = 0, o = {}) { return this.actor(id, x, y, { type: 'mirror', turn, solid: true, ...o }); }
    eye(id, x, y, flag, o = {}) { return this.actor(id, x, y, { type: 'eye', flag, solid: true, ...o }); }
    /** A wall that opens (or a bridge that appears: bridge: true) when a flag is set. */
    gate(f, x, y, w, h, o = {}) { const not = f[0] === '!', flag = not ? f.slice(1) : f; this.gates.push({ flag, not, x, y, w, h, k: o.k || 'bars', bridge: !!o.bridge, g: ID[o.g || 'plank'] }); this.each(x, y, w, h, (i) => { this.keep[i] = 1; }); return this; }
    /** A page: a wall that lies at a (x, y, w, h) until its corner is pulled, and then at b. One way opens, the other shuts. */
    page(flag, a, b, k = 'page') { if (a) this.gate(flag, ...a, { k }); if (b) this.gate('!' + flag, ...b, { k }); return this; }
    /** The corner of a page, to be pulled as often as you like. */
    corner(id, x, y, flag, o) { return this.lever(id, x, y, flag, { back: true, word: 'Turn', art: 'corner', ...o }); }
    /** Somebody with a lamp who walks a beat: pts are its corners. He stops at each of them and looks. In his light, whoever moves is noticed; whoever stands still is only waiting for a cab. */
    guard(id, pts, o) { return this.actor(id, pts[0][0], pts[0][1], { type: 'guard', art: 'watchman', beat: pts, ...o }); }
    /** A floor with a wheel in it: the wheel turns the bridge, so that it lies at a or at b (x, y, w, h), and never at both. */
    wheel(id, x, y, flag, a, b, o = {}) { for (const [f, r] of [['!' + flag, a], [flag, b]]) for (const q of Array.isArray(r[0]) ? r : [r]) this.gate(f, ...q, { bridge: true, g: o.g || 'brass' }); return this.lever(id, x, y, flag, { back: true, word: 'Turn', art: 'handwheel', ...o }); }
    /* ---------------- mine carts ---------------- */
    /** Rails from one end to the other. when: only while this is true (that is what points are for). */
    rail(pts, when) { this.rails.push({ pts, when }); for (let p = 0; p + 1 < pts.length; p++) { const [ax, ay] = pts[p], [bx, by] = pts[p + 1], dx = Math.sign(bx - ax), dy = Math.sign(by - ay); for (let x = ax, y = ay, n = Math.max(Math.abs(bx - ax), Math.abs(by - ay)); n >= 0; n--, x += dx, y += dy) { const i = this.i(x, y); this.keep[i] = 1; const t = (this.track = this.track || {}), s = (t[i] = t[i] || new Set()); if (x !== ax || y !== ay) s.add(-dx + ',' + -dy); if (x !== bx || y !== by) s.add(dx + ',' + dy); } } return this; }
    /** Where a cart waits, on the end of a rail. off: where you stand when you get out. */
    cart(id, x, y, off, o) { return this.actor(id, x, y, { type: 'cart', solid: true, off, ...o }); }
    /** A beam across the rails, just at the height of a head. */
    beam(x, y) { (this.beams = this.beams || []).push([x, y]); return this.put(this.def.line ? 'wetsheet' : 'lowbeam', x, y, { soft: true }); }
    /** Points: a lever for the rails. It shows which way they lie. */
    points(id, x, y, flag, o) { return this.lever(id, x, y, flag, { back: true, word: 'Set', art: 'points', ...o }); }
    /** The ride from a cart: { pts, to }, or null where the rails just stop. ok: which conditions are true now. */
    ride(c, ok) { let x = Math.floor(c.x), y = Math.floor(c.y), last = null; const pts = [[x, y]], end = (r, q) => (r.pts[0][0] === x && r.pts[0][1] === y ? r.pts : r.pts[r.pts.length - 1][0] === x && r.pts[r.pts.length - 1][1] === y ? r.pts.slice().reverse() : q); for (let n = 0; n < 40; n++) { const L = this.rails.filter((r) => r !== last && end(r, null) && (!r.when || ok(r.when))).sort((a, b) => (last && last.when ? (a.when ? 1 : 0) - (b.when ? 1 : 0) : (b.when ? 1 : 0) - (a.when ? 1 : 0))); if (!L.length) return null; const p = end(L[0], null); last = L[0]; for (const q of p.slice(1)) pts.push(q); [x, y] = p[p.length - 1]; const to = this.actors.find((a) => a.type === 'cart' && a !== c && Math.floor(a.x) === x && Math.floor(a.y) === y); if (to) return { pts, to }; } return null; }
    /** Everywhere a cart can go, however the points lie. */
    rides(c) { const F = [...new Set(this.rails.filter((r) => r.when).map((r) => r.when.replace('!', '')))], out = new Set(); for (let b = 0; b < 1 << F.length; b++) { const r = this.ride(c, (w) => (w[0] === '!' ? !((b >> F.indexOf(w.slice(1))) & 1) : !!((b >> F.indexOf(w)) & 1))); if (r) out.add(r.to); } return [...out]; }
    /** A way to another map that goes through a scene: somebody or something here takes you there. The arrow points at it. */
    link(id, to, need) { this.links.push({ link: id, to: [to], need }); return this; }
    exit(x, y, w, h, to, o = {}) { this.exits.push({ x, y, w, h, to, ...o }); this.each(x, y, w, h, (i) => { this.keep[i] = 1; if (!o.door) this.solid[i] = 0; }); return this; }
    zone(id, x, y, w, h, scene, when) { this.zones.push({ id, x, y, w, h, scene, when }); return this; }
    /** Names a part of the map, shown when you walk in. */
    place(name, x, y, w, h) { (this.places = this.places || []).push({ name, x, y, w, h }); return this; }

    /* ---------------- standing and walking ---------------- */
    /** The height of the ground at a point, slopes included. */
    /** How high something hangs or lies here: a washing line goes straight over from roof to roof. */
    lift(i) { return this.def.line && this.track && this.track[i] ? Math.max(this.z[i], this.def.line) : this.z[i]; }
    height(x, y) { if (this.def.fly) return this.def.fly; const X = FK.clamp(Math.floor(x), 0, this.w - 1), Y = FK.clamp(Math.floor(y), 0, this.h - 1), i = Y * this.w + X, r = this.ramp[i]; if (!r) return this.lift(i); const u = x - X, v = y - Y; return this.z[i] + FK.clamp(r === 1 ? 1 - v : r === 2 ? u : r === 3 ? v : 1 - u, 0, 1); }
    /** Can someone who stands at height z be at this point? flags: which gates are open. */
    free(x, y, z, flags = {}) { if (x < 0 || y < 0 || x >= this.w || y >= this.h) return false; const X = Math.floor(x), Y = Math.floor(y), i = Y * this.w + X; let walk = this.def.fly ? 1 : this.def.sail ? (this.g[i] === ID.water ? 1 : 0) : GROUND[this.g[i]].walk; for (const g of this.gates) if (X >= g.x && Y >= g.y && X < g.x + g.w && Y < g.y + g.h) { if (g.bridge) { if (FK.gateOpen(g, flags)) walk = 1; } else if (!FK.gateOpen(g, flags)) return false; } return !this.solid[i] && !!walk && Math.abs(this.height(x, y) - z) < 0.55; }
    /** Moves a round body of radius r, sliding along whatever is in the way. */
    move(o, dx, dy, flags, r = 0.27, blocked) { const n = Math.max(1, Math.ceil(Math.hypot(dx, dy) / 0.2)); let gone = 0; for (let s = 0; s < n; s++) for (const [ax, ay] of [[dx / n, 0], [0, dy / n]]) { if (!ax && !ay) continue; const x = o.x + ax, y = o.y + ay, z = this.height(o.x, o.y); let ok = !(blocked && blocked(x, y)); for (let k = 0; ok && k < 8; k++) { const a = k * Math.PI / 4; if (!this.free(x + Math.cos(a) * r, y + Math.sin(a) * r, z, flags)) ok = false; } if (ok) { o.x = x; o.y = y; gone += Math.abs(ax) + Math.abs(ay); } } return gone; }
    /** The shortest way from cell to cell: a list of [x, y] cell middles, or null. stop: come this close. */
    way(ax, ay, bx, by, flags = {}, blocked = null, stop = 0) {
      const W = this.w, H = this.h, A = this.i(ax, ay), X = bx | 0, Y = by | 0, n = W * H, g = new Float64Array(n).fill(1e9), from = new Int32Array(n).fill(-1), shut = new Uint8Array(n), heap = [], put = (f, i) => { let k = heap.length; heap.push([f, i]); while (k) { const p = (k - 1) >> 1; if (heap[p][0] <= heap[k][0]) break; [heap[p], heap[k]] = [heap[k], heap[p]]; k = p; } }, get = () => { const t = heap[0], l = heap.pop(); if (heap.length) { heap[0] = l; let k = 0; for (;;) { let c = 2 * k + 1; if (c >= heap.length) break; if (c + 1 < heap.length && heap[c + 1][0] < heap[c][0]) c++; if (heap[k][0] <= heap[c][0]) break; [heap[c], heap[k]] = [heap[k], heap[c]]; k = c; } } return t; };
      const est = (i) => { const dx = Math.abs(i % W - X), dy = Math.abs((i / W | 0) - Y); return Math.max(dx, dy) + 0.41 * Math.min(dx, dy); }, seen = new Uint8Array(n), clear = (x, y) => { if (!blocked) return true; const k = y * W + x; return (seen[k] = seen[k] || (blocked(x + 0.5, y + 0.5) ? 1 : 2)) === 2; }, open = (x, y, z) => this.free(x + 0.5, y + 0.5, z, flags) && clear(x, y); g[A] = 0; put(est(A), A);
      const rampOk = (x, y, dx, dy) => { const r = this.ramp[y * W + x]; return !r || ((r === 1 || r === 3) ? !dx || !dy : !dx || !dy); };
      while (heap.length) { const [, i] = get(), x = i % W, y = (i / W) | 0; if ((stop > 1 ? Math.hypot(x - X, y - Y) : Math.max(Math.abs(x - X), Math.abs(y - Y))) <= stop) { const out = []; for (let k = i; k >= 0; k = from[k]) out.push([k % W + 0.5, ((k / W) | 0) + 0.5]); return out.reverse(); } if (shut[i]) continue; shut[i] = 1;
        for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { if (!dx && !dy) continue; const u = x + dx, v = y + dy; if (!this.in(u, v)) continue; const j = v * W + u; if (shut[j]) continue; const zi = this.edgeZ(x, y, dx, dy), zj = this.edgeZ(u, v, -dx, -dy); if (Math.abs(zi - zj) > 0.3 || !open(u, v, this.height(u + 0.5, v + 0.5))) continue; if (dx && dy && (!open(x + dx, y, this.height(x + 0.5, y + 0.5)) || !open(x, y + dy, this.height(x + 0.5, y + 0.5)) || !rampOk(x, y, dx, dy) || !rampOk(u, v, dx, dy))) continue; const c = g[i] + (dx && dy ? 1.414 : 1); if (c < g[j] - 1e-6) { g[j] = c; from[j] = i; put(c + est(j), j); } } }
      return null;
    }
    /** The height at the edge of a cell on the way to a neighbour. */
    edgeZ(x, y, dx, dy) { return this.height(FK.clamp(x + 0.5 + dx * 0.5, x + 0.001, x + 0.999), FK.clamp(y + 0.5 + dy * 0.5, y + 0.001, y + 0.999)); }
  }
  FK.Map = Map; const DEFS = (FK.MAPS = {}), built = {}; /** Later chapters may bring people and things to an earlier map. */ FK.addTo = (id, f) => { (MORE[id] = MORE[id] || []).push(f); delete built[id]; delete built[id + '~']; }; FK.addMap = (id, def) => { FK.fresh(DEFS, { [id]: 1 }); DEFS[id] = def; delete built[id]; }; /** f: the flags of a game. A map whose seam has been sewn (def.sewn: the flag) is whole again. */ FK.mapOf = (id, f) => { if (!DEFS[id]) throw new Error('no map ' + id); if (f && DEFS[id].sewn && f[DEFS[id].sewn]) return built[id + '~'] || (built[id + '~'] = new Map(id, DEFS[id]).mend()); return built[id] || (built[id] = new Map(id, DEFS[id])); };
})(globalThis.FK);
