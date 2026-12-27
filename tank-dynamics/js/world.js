/* Tank Dynamics — the battlefield in 3D: land that can be dug, tanks with faces, machines, shells, explosions, weather, and
 * the camera. It only looks at the match (game.js) and never changes it.
 * Drawing is done by the War of the Warts engine (../war-of-the-warts/js/gl.js, fx.js).
 *
 *   store = new TD.Store(gfx)                 models, made once and shared by every battle
 *   R = new TD.WorldRenderer(match, store)    one battle
 *   await R.load(progress)                    R.before() before every step of the rules, R.update(dt, opts), R.draw(alpha)
 *   R.explosion(e), R.muzzle(...), ...        called by main.js for the match's events
 *   R.slow                                    how fast time should run: below 1 for the big moments
 *   R.X(x, y)                                 where a place on the battlefield is on the HUD (720 high)
 */
'use strict';
(function (TD) {
  const WW = globalThis.WW; if (!WW || !WW.V) return;
  const { V, M, clamp, lerp } = WW, { sin, cos, min, max, abs, PI, hypot, sqrt, exp, atan2, floor, random, sign } = Math, TAU = PI * 2, Mo = TD.Models, R01 = (a, b) => a + (b - a) * random();
  const GLOW = 0, STREAK = 1, SMOKE = 2, DROP = 3, RING = 4, FLASH = 5, RAIN = 6, FIRE = 7, MIST = 8;
  const rgb = (h) => { const n = parseInt(h.slice(1), 16); return [(n >> 16) / 255, (n >> 8 & 255) / 255, (n & 255) / 255]; }, hot = (h, k) => { const c = rgb(h); return [c[0] ** 2 * k, c[1] ** 2 * k, c[2] ** 2 * k]; };
  const BIG = 1.2, SLOPE = 0.34, TINT1 = [1, 1, 1, 1], ease = (k) => k * k * (3 - 2 * k);
  const SHELL = { leaf: 'lily', ring: 'lily', fire: 'ball', snow: 'snow', ice: 'ice', spark: 'bolt', laser: 'bolt', star: 'star', void: 'hole', bubble: 'bubble', goo: 'goo', rock: 'meteor', neon: 'ball', candy: 'ball' };
  const shellOf = (w) => (w.kind === 'drill' ? 'drill' : w.kind === 'egg' ? 'ball' : /canon|bouncer|last/.test(w.id) ? 'canon' : SHELL[w.fx] || 'ball');

  /* ---------------- models, made once ---------------- */
  class Store {
    constructor(gfx) { this.gfx = gfx; this.mesh = new Map(); this.wait = new Map(); this.fine = gfx.fx > 1 ? 1 : 0.72; }
    need(names) { return Promise.all([...new Set(names)].map((n) => { if (this.mesh.has(n)) return null; let p = this.wait.get(n); if (!p) this.wait.set(n, p = TD.work({ model: n, fine: /^boss/.test(n) ? this.fine * 0.8 : this.fine }).then((d) => { this.mesh.set(n, this.gfx.mesh(d)); this.wait.delete(n); })); return p; })); }
    get(n) { return this.mesh.get(n); }
    static tank(id) { return ['skin', 'eyes', 'hull', 'gun'].map((k) => id + '.' + k); }
    static boss(id) { return [...TD.Bosses3D.pieces(id).map((k) => 'boss.' + k), 'prof.skin', 'prof.eyes']; }
    static get basics() { return [...Object.keys(Mo.SHELL).map((k) => 'shell.' + k), ...Object.keys(Mo.THING).map((k) => 'thing.' + k)]; }
  }
  TD.Store = Store;

  /* ---------------- the camera ---------------- */
  class Camera {
    constructor() { this.x = 80; this.y = 24; this.h = 80; this.yaw = 0; this.pitch = 0.1; this.g = { x: 80, y: 24, h: 80, yaw: 0, pitch: 0.1 }; this.rate = 3; this.shake = 0; this.t = 0; this.aspect = 16 / 9; }
    /** h: how many metres of the world fit from top to bottom at the tanks. */
    aim(x, y, h, yaw = 0, pitch = 0.1, rate = 3) { Object.assign(this.g, { x, y, h, yaw, pitch }); this.rate = rate; }
    wide() { return clamp(168 / this.aspect, 62, 130); }
    overview() { const h = this.wide(); this.aim(80, h * 0.3 + 2, h, 0, 0.09, 3); }
    kick(a) { this.shake = max(this.shake, a); }
    snap() { Object.assign(this, this.g); }
    update(dt) { this.t += dt; const k = 1 - exp(-this.rate * dt), g = this.g; for (const n of ['x', 'y', 'yaw', 'pitch']) this[n] += (g[n] - this[n]) * k; this.h *= (g.h / this.h) ** k; this.shake *= exp(-6 * dt); }
    matrix() {
      const s = TD.settings.shake ? this.shake * 0.022 : 0, t = this.t * 38, yaw = this.yaw + s * 0.05 * sin(t * 1.3), pitch = this.pitch + s * 0.05 * sin(t * 1.7 + 1), d = this.h / (2 * SLOPE), f = [sin(yaw) * cos(pitch), -sin(pitch), cos(yaw) * cos(pitch)];
      this.d = d; const e = [this.x - f[0] * d + s * sin(t), this.y - f[1] * d + s * cos(t * 1.1), -f[2] * d]; return M.make(e[0], e[1], e[2], yaw, -pitch, s * 0.03 * sin(t * 0.9));
    }
  }

  /* ---------------- one battle ---------------- */
  class WorldRenderer {
    constructor(match, store) {
      this.m = match; this.store = store; this.gfx = store.gfx; this.place = TD.PLACES[match.terrain.map.theme]; this.time = 0; this.slow = 1; this.ready = false;
      this.ground = new TD.Ground(match.terrain, this.place.paint, this.place.tufts); this.pieces = []; this.far = []; this.props = []; this.mine = []; this.fx = new WW.Fx(); this.fx.max = this.gfx.fx > 1 ? 1500 : 650; this.few = this.gfx.fx > 1 ? 1 : 0.5;
      this.cam = new Camera(); this.tankFx = []; this.machines = new Map(); this.floaters = []; this.was = new Map(); this.trail = new Map(); this.debris = []; this.crates = new Map(); this.wet = 0; this.gale = 0; this.flash = 0; this.view = { drag: 0, x: 0, zoom: 1 }; this.hold = null; this.ko = null; this.final = null; this.introT = 0; this.queue = [];
      for (const t of match.tanks) this.fxOf(t.i);
    }
    fxOf(i) { return this.tankFx[i] || (this.tankFx[i] = { hurt: 0, happy: 0, scared: 0, dmgShake: 0, recoil: 0, wheel: 0, blink: 0, nextBlink: R01(1, 4), sunk: false, turn: null, drop: 0, flash: 0, look: [0, 0], parts: {}, lx: null, boom: 0, bob: 0 }); }

    /* ---------------- getting ready ---------------- */
    names() { const n = [...Store.basics]; for (const t of this.m.tanks) n.push(...(t.parts ? Store.boss(t.id) : Store.tank(t.id))); if (this.m.tanks.some((t) => t.parts)) n.push(...Store.tank('snapbot')); return n; }
    async load(progress = () => {}, alive = () => true) {
      const { gfx, ground, place } = this, rest = () => new Promise((r) => setTimeout(r)), keep = (d) => { const m = gfx.mesh(d); this.mine.push(m); return m; }; let n = 0; const all = TD.Ground.PIECES + 4, tick = async () => { progress(++n / all); await rest(); return alive(); };
      const models = this.store.need(this.names()); TD.lowGround = gfx.fx < 2;
      for (let k = 0; k < TD.Ground.PIECES; k++) { this.pieces[k] = gfx.mesh(ground.piece(k)); ground.stale.delete(k); if (k % 3 === 0 && !(await tick())) return false; else n += k % 3 ? 1 : 0; }
      const kinds = {}, make = (k, fine) => { const key = k + fine; if (!kinds[key]) { TD.clay.fine = fine; kinds[key] = keep(place.models[k]()); TD.clay.fine = 1; } return kinds[key]; }, near = gfx.fx > 1 ? 0.62 : 0.45, ends = {};
      const r = WW.rng((this.m.seed ^ 0x51f3) >>> 0);
      place.far((name, d, at, tint) => { if (!ends[name]) ends[name] = d ? keep(d) : name.endsWith(':far') ? make(name.slice(0, -4), 0.34) : make(name, near); this.far.push({ mesh: ends[name], at: at || M.make(0, 0, 0), tint: tint || TINT1, sea: name === 'sea' }); }, null, WW.rng(5)); if (!(await tick())) return false;
      const spots = this.m.tanks.map((t) => t.x);
      for (const p of place.props) {
        const mesh = make(p.k, near); let made = 0;
        for (let tries = 0; made < p.n * (this.few < 1 && p.n > 30 ? 0.5 : 1) && tries < p.n * 14; tries++) {
          const x = p.float ? -20 + r() * 200 : 3 + r() * 154, z = p.z[0] + r() * (p.z[1] - p.z[0]), s = p.s[0] + r() * (p.s[1] - p.s[0]), rot = p.k === 'sign' ? 0 : r() * TAU, tint = p.tints ? p.tints[floor(r() * p.tints.length)] : TINT1; let y = TD.WATER;
          if (p.float) { if (z > -11 && ground.first(x, -5) > TD.WATER + 1.2 && z > -6.4) continue; } else { y = ground.first(x, z); if (y < TD.WATER + 1 || abs(ground.first(x + 1, z) - ground.first(x - 1, z)) > 2.4 * (p.flat || 1)) continue; if (z < 2.4 && z > -2.6) continue; if (this.m.terrain.top(x) < TD.WATER + 0.5) continue; if (z < 0 && spots.some((q) => abs(q - x) < 2) && s > 0.9) continue; }
          this.props.push({ k: p.k, mesh, x, y, z, s, rot, tint, float: !!p.float, wob: r() * 6, sway: /tree|flower|reed|palm|pine|bush|lolly/.test(p.k) ? 1 : 0, glow: place.glowProps && place.glowProps[p.k], shake: 0 }); made++;
        }
      }
      const kindsB = { lagoon: ['stone', 'fossil', 'chest'], canyon: ['stone', 'fossil', 'skull'], frost: ['ice', 'stone', 'fossil'], neon: ['cable'], candy: ['gum', 'gum', 'choc'] }[this.m.terrain.map.theme]; for (let i = 0; i < 74; i++) { const x = -14 + r() * 188, top = ground.first(x, -5), y = TD.WATER + 0.6 + r() * max(0.1, top - TD.WATER - 2.6), k = i % 7 && i > 4 ? kindsB[0] : kindsB[floor(r() * kindsB.length)]; if (top - y < 1.6 || top < TD.WATER + 2.4) continue; this.props.push({ k: 'dug', mesh: null, name: 'thing.dug_' + k, x, y, z: TD.Ground.NEAR - 0.02, s: k === 'chest' || k === 'skull' || k === 'fossil' ? 0.8 + r() * 0.4 : 0.35 + r() * 0.7, rot: 0, roll: r() * TAU, tint: k === 'gum' ? [[1, 0.35, 0.45, 1], [1, 0.85, 0.3, 1], [0.45, 0.85, 1, 1], [0.7, 1, 0.55, 1]][i % 4] : TINT1, buried: true, wob: 0, sway: 0, shake: 0 }); }
      if (!(await tick())) return false; await models; if (!alive()) return false; progress(1); this.ready = true; return true;
    }
    free() { for (const m of [...this.pieces, ...this.mine]) this.gfx.free(m); this.pieces = []; this.mine = []; this.ready = false; }

    /* ---------------- where things are between two steps of the rules ---------------- */
    before() { for (const o of [...this.m.tanks, ...this.m.projectiles, ...this.m.crates]) { let w = this.was.get(o); if (!w) this.was.set(o, w = [o.x, o.y]); w[0] = o.x; w[1] = o.y; } if (this.was.size > 60) for (const o of this.was.keys()) if (!this.m.tanks.includes(o) && !this.m.projectiles.includes(o) && !this.m.crates.includes(o)) this.was.delete(o); }
    pos(o) { const w = this.was.get(o), a = this.alpha; if (!w || hypot(o.x - w[0], o.y - w[1]) > 6) return [o.x, o.y]; return [w[0] + (o.x - w[0]) * a, w[1] + (o.y - w[1]) * a]; }

    /* ---------------- effects main.js asks for ---------------- */
    number(amount, x, y, direct) { this.floaters.push({ text: '' + amount, x: x + R01(-0.8, 0.8), y, color: direct ? '#ffe35a' : '#ffffff', t: 0, life: 1.4, scale: clamp(0.75 + amount / 420, 0.75, 1.5) }); if (this.floaters.length > 40) this.floaters.shift(); }
    callout(text, x, y, color, scale = 1) { this.floaters.push({ text, x, y, color, t: 0, life: 1.4, scale: scale * 1.15, word: true }); }
    splash(x, y) { const c = this.place.water.splash; this.fx.splash([x, y, 0], 2.6); for (let i = 0; i < 24; i++) { const a = R01(-0.6, 0.6); this.fx.add(DROP, [x + R01(-1, 1), y, R01(-1, 1)], [a * 8, R01(8, 17), R01(-3, 3)], { c, s0: R01(0.1, 0.26), s1: 0.05, life: R01(0.8, 1.5), g: 16, soft: 0.05 }); } this.fx.ring([x, y + 0.08, 0], 7, V.mul(c, 0.7), 1.1, true); this.cam.kick(5); }
    muzzle(t, fx, color, wi) {
      const f = this.fxOf(t.i), g = this.gunTip(t), c = hot(color, 7); f.recoil = 1; f.boom = 0; if (t.parts) { const id = t.def.weapons[wi ?? t.usedWeapon ?? t.weapon].part; f.fire = { part: id, k: 1, ang: TD.launchAngle(t.facing, t.aim, 0) }; }
      const p = g.p, d = g.d, X = this.fx, k = t.parts ? 2 : 1; X.light(p, 16 * k, V.mul(c, 7), 0.16); X.add(FLASH, V.mad(p, d, 0.4), [0, 0, 0], { s0: 1.7 * k, s1: 2.4 * k, c: V.mul(c, 0.9), life: 0.1 }); X.add(GLOW, p, [0, 0, 0], { s0: 2.4 * k, s1: 3 * k, c: V.mul(c, 0.35), life: 0.16 });
      for (let i = 0; i < 14 * this.few * k; i++) { const s = R01(3, 15), q = [d[0] + R01(-0.25, 0.25), d[1] + R01(-0.25, 0.25), R01(-0.25, 0.25)]; X.add(SMOKE, p, V.mul(q, s), { c: [0.75, 0.74, 0.72], s0: 0.35 * k, s1: 1.5 * k, a: 0.5, life: R01(0.5, 1.1), drag: 4, g: -0.8, soft: 0.6, spin: R01(-1, 1) }); } X.sparks(p, 8 * k, V.mul(c, 0.7), 13, 0.35);
      if (fx === 'leaf') this.bits(p, 9, [0.35, 0.75, 0.2], 7); if (fx === 'snow' || fx === 'ice') this.bits(p, 10, [0.9, 0.97, 1], 6); this.cam.kick(t.parts ? 9 : 4);
      const w = t.def.weapons[wi ?? t.usedWeapon ?? t.weapon] || t.def.weapons[0], a = TD.mount(t, wi ?? t.usedWeapon ?? t.weapon), L = TD.launchAngle(t.facing, t.aim, t.tilt); this.tip = { from: V.sub(p, [a.x + cos(L) * a.len, a.y + sin(L) * a.len, 0]), i: t.i }; this.plan(t, w);
    }
    /** Little flat bits that flutter: leaves, snow, sprinkles. */
    bits(p, n, c, speed, life = 1.3) { for (let i = 0; i < n * this.few; i++) { const d = this.fx.ball(); this.fx.add(DROP, p, [d[0] * speed, d[1] * speed + 3, d[2] * speed * 0.5], { c: V.mul(c, R01(2.4, 4)), s0: R01(0.1, 0.24), s1: 0.06, life: life * R01(0.6, 1.3), g: 7, drag: 1.4, soft: 0.05 }); } }
    chunks(p, r, c, n, up = 1) { for (let i = 0; i < n * this.few; i++) { const a = R01(0, TAU), s = R01(3, 11) * sqrt(r); this.debris.push({ p: [p[0] + cos(a) * r * 0.4, p[1] + R01(0, r * 0.4), p[2] + R01(-1, 1)], v: [cos(a) * s * 0.6, R01(6, 15) * up * sqrt(r / 3), sin(a) * s * 0.4 - 1.5], r: [R01(0, 6), R01(0, 6), R01(0, 6)], w: [R01(-9, 9), R01(-9, 9), R01(-9, 9)], s: R01(0.1, 0.34) * sqrt(r / 3), c: [c[0] * R01(0.7, 1.3), c[1] * R01(0.7, 1.3), c[2] * R01(0.7, 1.3), 1], t: 0, life: R01(1.2, 2.4) }); } if (this.debris.length > 90) this.debris.splice(0, this.debris.length - 90); }
    explosion(e) {
      const X = this.fx, p = [e.x, e.y, -0.4], r = e.r, c = hot(e.color, 1), big = e.big ? 1.35 : 1, top = this.m.terrain.top(e.x), earth = this.place.dust, own = e.fx; X.ground = max(TD.WATER, top - 0.5); X.eye = null;
      const T = { fire: [1, 0.5, 0.12], leaf: [0.9, 0.85, 0.2], ring: [0.7, 1, 0.3], snow: [0.7, 0.9, 1], ice: [0.4, 0.85, 1], star: [1, 0.8, 0.35], void: [0.7, 0.3, 1], bubble: [0.4, 0.85, 1], goo: [1, 0.4, 0.75], laser: [0.3, 1, 0.9], spark: [1, 0.65, 0.2], rock: [1, 0.6, 0.25], neon: [0.8, 0.3, 1], candy: [1, 0.45, 0.8] }[own] || [1, 0.6, 0.2];
      const soft = own === 'bubble' || own === 'goo' || own === 'snow' || own === 'ice'; X.light([p[0], p[1] + 1, -3], r * 7, V.mul(T, 95 * big), 0.42); X.glow(p, r * 1.3 * big, V.mul(T, 1.5), 0.12); X.add(FLASH, p, [0, 0, 0], { s0: r * 1.2, s1: r * 1.7, c: V.mul(T, 3), life: 0.1 });
      X.burst(floor((soft ? 7 : 15) * this.few), p, 7 * big, { kind: FIRE, c: V.mul([T[0] * 1.1, T[1] * 1.0, T[2] * 0.9], 1.7), s0: r * 0.42, s1: r * 0.85, life: 0.6, drag: 2.4, soft: 0.9, spin: R01(-1, 1) }, 3);
      X.burst(floor((soft ? 5 : 11) * this.few), p, 5, { kind: SMOKE, c: soft ? [0.7, 0.72, 0.75] : V.lerp([0.16, 0.15, 0.15], earth, 0.55), s0: r * 0.45, s1: r * 1.25, a: soft ? 0.34 : 0.6, life: soft ? 1.4 : 2.2, drag: 1.6, g: -1.6, soft: 1.2, late: 0.1, spin: R01(-0.4, 0.4) }, 3); X.sparks(p, floor(26 * this.few), V.mul(T, 9), 24, 0.75); X.ring(p, r * 1.5, V.mul(T, 2.6), 0.34); X.ring([p[0], X.ground + 0.6, 0], r * 2.2, V.mul(T, 1.1), 0.5, true);
      if (e.y < top + r) { X.puff([p[0], top + 0.3, -1], floor(10 * this.few), r * 0.6, V.mul(earth, 1.6), 0.5, 1.7, 7); this.chunks([p[0], max(e.y, top - 0.6), -1], r, earth, 14 * big); for (let i = 0; i < 18 * this.few; i++) X.add(DROP, p, [R01(-9, 9), R01(6, 17), R01(-5, 2)], { c: V.mul(earth, 2), s0: R01(0.08, 0.22), s1: 0.06, life: R01(0.7, 1.5), g: 17, soft: 0.05 }); }
      if (own === 'leaf' || own === 'ring') this.bits(p, 22, [0.35, 0.8, 0.2], 11); if (own === 'snow' || own === 'ice') { this.bits(p, 34, [0.92, 0.97, 1], 12); X.puff(p, 7, r * 0.7, [0.9, 0.95, 1], 0.55, 1.8, 5); } if (own === 'bubble') for (let i = 0; i < 22 * this.few; i++) X.add(RING, [p[0] + R01(-r, r) * 0.6, p[1] + R01(-r, r) * 0.6, R01(-2, 1)], [R01(-3, 3), R01(2, 6), 0], { s0: R01(0.15, 0.5), s1: R01(0.2, 0.6), c: [0.3, 0.8, 1], life: R01(0.6, 1.6), g: -1, drag: 1 });
      if (own === 'star') for (let i = 0; i < 16 * this.few; i++) { const d = X.ball(); X.add(FLASH, V.mad(p, d, r * 0.4), V.mul(d, 9), { s0: R01(0.4, 0.9), s1: 0.1, c: [5, 3.6, 1.4], life: R01(0.5, 1), drag: 2 }); } if (own === 'goo') X.slime(p, 34, [1, 0.45, 0.78], 11, 0.3, 1.3); if (own === 'candy') for (const q of [[1, 0.3, 0.6], [1, 0.85, 0.3], [0.4, 0.85, 1], [0.6, 1, 0.5]]) this.bits(p, 8, q, 13); if (own === 'neon') for (const q of [[5, 0.6, 3.6], [0.4, 5, 4.4]]) X.sparks(p, 14, q, 20, 0.9);
      if (own === 'void') { X.add(GLOW, p, [0, 0, 0], { s0: r * 2, s1: 0.2, c: [2, 0.6, 4], life: 0.7 }); X.ring(p, r * 0.3, [3, 1, 5], 0.6, false, 8); }
      this.cam.kick(clamp(r * 3.4 * big, 5, 26)); for (const q of this.props) { const d = hypot(q.x - e.x, (q.y - e.y) * 0.7); if (d < r + 9) q.shake = max(q.shake, 1.6 * (1 - d / (r + 9))); }
      this.last = { x: e.x, y: e.y, r }; this.hold = { x: e.x, y: e.y, t: 0, r }; if (this.final) { this.final.done = 0.0001; }
      for (const t of this.m.tanks) if (t.alive && !t.parts && abs(t.x - e.x) < r + 10) this.fxOf(t.i).scared = max(this.fxOf(t.i).scared, 0.5);
    }
    /** Fire, smoke and sparks, for things that blow up. */
    boom(p, r) { const X = this.fx, n = this.few, T = [1, 0.5, 0.14]; X.add(FLASH, p, [0, 0, 0], { s0: r * 1.1, s1: r * 1.6, c: [3, 1.7, 0.6], life: 0.1 }); X.burst(floor(16 * n), p, r * 1.7, { kind: FIRE, c: [1.9, 0.85, 0.24], s0: r * 0.4, s1: r * 0.8, life: 0.75, drag: 2.4, soft: 0.9, spin: R01(-1, 1) }, 3); X.burst(floor(12 * n), p, r * 1.2, { kind: SMOKE, c: [0.14, 0.13, 0.13], s0: r * 0.45, s1: r * 1.2, a: 0.62, life: 2.4, drag: 1.6, g: -1.8, soft: 1.2, late: 0.12, spin: R01(-0.4, 0.4) }, 3); X.sparks(p, floor(28 * n), V.mul(T, 9), 24, 0.9); X.ring(p, r * 1.5, [2.4, 1.3, 0.5], 0.4); }
    /** Something the size of a house breaks: more of everything. */
    partBreak(t, id) {
      const p = t.parts.find((q) => q.id === id), at = [t.x + p.x, t.y + p.y, -0.5], X = this.fx, c = rgb(t.def.colors.body); X.ground = this.m.terrain.top(at[0]); this.boom(at, p.r * 2.4); X.light([at[0], at[1], -5], 26, [260, 130, 40], 0.6); X.sparks(at, 40, [9, 6, 2], 26, 1.1); X.ring(at, p.r * 4, [3, 2, 0.8], 0.5);
      this.chunks(at, p.r * 2.6, [c[0] ** 1.0, c[1], c[2]], 26, 1.2); this.chunks(at, p.r * 2, [0.4, 0.42, 0.48], 12, 1.4); this.cam.kick(24); this.hold = { x: at[0], y: at[1], t: 0, r: 5 };
    }
    beam(e) { this.fx.line([e.x, TD.WORLD_H + 40, -0.3], [e.x, e.y, -0.3], [2, 9, 8], e.w * 0.5, 0.7); this.beams = { x: e.x, y: e.y, w: e.w, t: 0 }; this.fx.light([e.x, e.y + 2, -2], 30, [120, 900, 800], 0.8); this.fx.sparks([e.x, e.y, 0], 40, [2, 9, 8], 22, 1); this.cam.kick(18); }
    vortex(e) { this.hole = { x: e.x, y: e.y, r: e.r, t: 0 }; for (let i = 0; i < 60 * this.few; i++) { const a = R01(0, TAU), q = R01(4, e.r * 0.9), p = [e.x + cos(a) * q, e.y + sin(a) * q * 0.7, R01(-2, 2)]; this.fx.add(STREAK, p, [(e.x - p[0]) * 2.2 - sin(a) * 6, (e.y - p[1]) * 2.2 + cos(a) * 6, 0], { c: [3, 1, 5], s0: 0.09, s1: 0.03, life: 0.5, long: 0.09 }); } }
    strike(e) { const X = this.fx, a = [e.x + R01(-9, 9), 95, 6], b = [e.x, e.y, 0]; for (let i = 0; i < 4; i++) X.line(a, b, [5, 7, 14], 0.5 - i * 0.1, 0.42 + i * 0.05, 'zap'); X.light([e.x, e.y + 5, -3], 60, [700, 900, 1600], 0.6); X.sparks(b, 40, [6, 8, 14], 24, 0.9); X.ring(b, e.r * 1.5, [2, 3, 6], 0.4); X.puff(b, 8, 1.6, [0.3, 0.3, 0.33], 0.5, 1.6, 6); this.chunks(b, 2.6, this.place.dust, 10); this.flash = 1; this.cam.kick(16); this.hold = { x: e.x, y: e.y, t: 0, r: 3 }; }
    gift(e) { const X = this.fx, c = { heal: [5, 0.8, 1.2], super: [5, 4, 0.9], shield: [0.8, 3, 6], power: [6, 2.4, 0.4] }[e.kind], p = [e.x, e.y + 0.8, -0.3]; X.ring(p, 4, c, 0.5); X.sparks(p, 30, c, 12, 0.9); X.light(p, 14, V.mul(c, 30), 0.5); this.chunks(p, 2, [0.72, 0.5, 0.28], 10); const t = this.m.tanks[e.i]; for (let i = 0; i < 18; i++) { const a = i / 18 * TAU; X.add(GLOW, [t.x + cos(a) * 2, t.y + R01(0, 1), sin(a) * 2], [0, R01(2, 5), 0], { c: V.mul(c, 0.5), s0: 0.35, s1: 0.1, life: 1 }); } }
    knockout(t) { const f = this.fxOf(t.i); this.ko = { t: 0, x: t.x, y: t.y, big: !!t.parts, i: t.i }; f.dead = 0.0001; const X = this.fx, p = [t.x, t.y + (t.parts ? 5 : 1.4), -0.4]; X.ground = t.y; this.boom(p, t.parts ? 9 : 4.6); X.light([p[0], p[1], -5], 26, [240, 130, 45], 0.55); this.chunks(p, t.parts ? 7 : 4, rgb(t.def.colors.body), t.parts ? 40 : 16, 1.2); this.cam.kick(24); if (t.parts) this.queue = Array.from({ length: 9 }, (_, i) => ({ t: 0.35 + i * 0.28, x: t.x + R01(-6, 6), y: t.y + R01(1, 10), r: R01(5, 9) })); }

    /* ---------------- what a shot will do ---------------- */
    plan(t, w) { // is this the last shot of the battle? Then the camera makes more of it
      this.final = null; if (this.plain) return; const m = this.m, pr = TD.predict(m, t.i, t.aim, t.power || t.lastPower, m.tanks[t.i].usedWeapon ?? t.weapon, t.facing); this.land = pr; if (pr.hit < 0 || pr.hit == null) return; const o = m.tanks[pr.hit]; if (o.team === t.team || o.parts && pr.part !== 'core') return;
      const alone = !m.tanks.some((q) => q.alive && q.team === o.team && q.i !== o.i && !q.parts), left = o.hp + o.shield, hurt = w.dmg * TD.DMG_SCALE * 1.25 * (1 - o.def.armor) * (t.dmgMul || 1) * (o.parts && m.covered(o) ? 0.25 : 1); if (alone && hurt >= left && w.kind !== 'goo') this.final = { frame: m.frame + pr.t - 34, x: pr.x, y: pr.y, done: 0, t: 0 };
    }

    /* ---------------- every frame ---------------- */
    update(dt, o = {}) {
      const { m, cam, fx } = this; this.time += dt; const time = this.time; this.opts = o; this.alpha = o.alpha ?? 1; cam.aspect = this.gfx.gl.canvas.width / max(1, this.gfx.gl.canvas.height);
      if (this.ground.refresh()) this.uproot(); if (this.ground.stale.size) { const L = [...this.ground.stale].sort((a, b) => abs(a * 16 - 16 - cam.x) - abs(b * 16 - 16 - cam.x)); for (const k of L.slice(0, this.gfx.fx > 1 ? 3 : 2)) { if (this.pieces[k]) this.gfx.free(this.pieces[k]); this.pieces[k] = this.gfx.mesh(this.ground.piece(k)); this.ground.stale.delete(k); } }
      const kind = m.weather.kind; this.wet += ((kind === 'storm' ? 1 : 0) - this.wet) * min(1, dt * 0.9); this.gale += ((kind === 'gale' ? 1 : 0) - this.gale) * min(1, dt * 0.9); this.flash = max(0, this.flash - dt * 2.4); if (this.wet > 0.6 && random() < dt * 0.09) { this.flash = 0.6; if (this.onThunder) this.onThunder(); }
      fx.drift = [m.wind.x * 0.16, 0, 0]; fx.step(dt); this.faces(dt); this.trails(dt); this.air(dt); this.fly(dt);
      for (let i = this.queue.length - 1; i >= 0; i--) { const q = this.queue[i]; q.t -= dt; if (q.t <= 0) { fx.ground = m.terrain.top(q.x); this.boom([q.x, q.y, -1], q.r * 0.7); this.chunks([q.x, q.y, -1], q.r * 0.6, [0.4, 0.4, 0.45], 8, 1.1); cam.kick(14); if (this.onBoom) this.onBoom(); this.queue.splice(i, 1); } }
      for (const f of this.floaters) f.t += dt; this.floaters = this.floaters.filter((f) => f.t < f.life); if (this.beams && (this.beams.t += dt) > 0.75) this.beams = null; if (this.hole && (this.hole.t += dt) > 1.1) this.hole = null;
      this.direct(dt, o); cam.update(dt); for (const q of this.props) q.shake *= exp(-2.4 * dt);
      for (const t of m.tanks) if (t.parts) this.machine(t, dt);
    }
    uproot() { const e = this.last || { x: 0, y: 0, r: 3 }; for (const q of this.props) if (!q.float && !q.v && (q.buried ? this.ground.at(this.ground.f, q.x, q.y) < 0.1 : !this.ground.whole(q.x, q.z))) { const d = [q.x - e.x, q.y - e.y + 2, q.z]; const n = V.norm(d); q.v = [n[0] * R01(4, 9), R01(8, 15), n[2] * 3 - 2]; q.w = [R01(-5, 5), R01(-5, 5)]; q.t = 0; q.tilt = [0, 0]; } }
    fly(dt) {
      this.props = this.props.filter((q) => { if (!q.v) return true; q.t += dt; q.v[1] -= 18 * dt; q.x += q.v[0] * dt; q.y += q.v[1] * dt; q.z += q.v[2] * dt; q.tilt[0] += q.w[0] * dt; q.tilt[1] += q.w[1] * dt; if (q.y < TD.WATER - 0.4 && q.t > 0.2 && !q.wet) { q.wet = 1; if (q.s > 0.8) this.fx.splash([q.x, TD.WATER, q.z], 1.1); } return q.t < 2.6 && q.y > -3; });
      this.debris = this.debris.filter((q) => { q.t += dt; q.v[1] -= 20 * dt; for (let i = 0; i < 3; i++) { q.p[i] += q.v[i] * dt; q.r[i] += q.w[i] * dt; } const g = q.p[2] > -5 ? this.m.terrain.top(clamp(q.p[0], 1, 159)) : 0; if (q.p[1] < g + 0.1 && q.v[1] < 0) { if (g < TD.WATER) return false; q.p[1] = g + 0.1; q.v = [q.v[0] * 0.5, abs(q.v[1]) * 0.3, q.v[2] * 0.4]; q.w = V.mul(q.w, 0.5); } return q.t < q.life; });
    }
    /** Feelings: who looks where, who is afraid, who blinks. */
    faces(dt) {
      const { m, time } = this, p = m.projectiles.find((q) => q.main) || m.projectiles[0], act = m.activeTank;
      for (const t of m.tanks) {
        const f = this.fxOf(t.i); for (const k of ['hurt', 'happy', 'dmgShake', 'scared']) f[k] = max(0, f[k] - dt); f.recoil = max(0, f.recoil - dt * 2.6); f.flash = max(0, f.flash - dt * 4); if (f.dead) f.dead = min(1, f.dead + dt * 0.45); if (f.fire) { f.fire.k = max(0, f.fire.k - dt * 1.4); if (!f.fire.k) f.fire = null; }
        const s = t.facing > 0 ? 1 : -1; f.turn = f.turn === null ? s : f.turn + (s - f.turn) * min(1, dt * 7); f.nextBlink -= dt; if (f.nextBlink < 0) { f.nextBlink = R01(1.6, 5); f.blink = 1; } f.blink = max(0, f.blink - dt * 6); if (f.lx !== null) f.wheel += (t.x - f.lx) * (f.turn > 0 ? 1 : -1); f.lx = t.x;
        if (p && t.alive && p.owner !== t.i && p.vy < 4 && hypot(p.x - t.x, p.y - t.y) < 17) f.scared = max(f.scared, 0.3); if (t.moving && t.alive && random() < dt * 14 * this.few && !t.parts) this.fx.puff([t.x - t.facing * 1.4, t.y + 0.15, -0.8], 1, 0.35, V.mul(this.place.dust, 1.7), 0.35, 0.8, 1);
        const see = p ? [p.x, p.y, -3] : act && act.i !== t.i ? [act.x, act.y + 2, -5] : act && m.land !== undefined ? [t.x + t.facing * 20, t.y + 2 + t.aim * 0.2, -4] : [t.x + t.facing * 14, t.y + 2 + sin(time * 0.5 + t.i) * 3, -6]; f.see = f.see ? V.lerp(f.see, see, min(1, dt * 7)) : see;
        if (!t.alive && !f.sunk && !t.parts && random() < dt * 9 * this.few) this.fx.add(SMOKE, [t.x + R01(-0.5, 0.5), t.y + 1.7, -0.4], [0, 1.6, 0], { c: [0.1, 0.1, 0.1], s0: 0.4, s1: 1.7, a: 0.5, life: 2, drag: 0.4, g: -0.8 });
        if (t.alive && t.hp < t.maxHp * 0.3 && !t.parts && random() < dt * 5 * this.few) this.fx.add(SMOKE, [t.x - t.facing * 1.1, t.y + 1.5, 0.3], [0, 1.2, 0], { c: [0.35, 0.34, 0.34], s0: 0.2, s1: 0.9, a: 0.35, life: 1.4, g: -0.7 }); if (t.boost && t.alive && random() < dt * 26) this.fx.add(GLOW, [t.x + R01(-1.4, 1.4), t.y + R01(0.2, 2), R01(-1, 1)], [0, 3, 0], { c: [5, 1.8, 0.3], s0: 0.2, s1: 0.05, life: 0.6 });
      }
    }
    trails(dt) {
      const X = this.fx, n = this.few; for (const p of this.m.projectiles) {
        let q = this.trail.get(p); if (!q) { const tip = this.tip && p.owner === this.tip.i && !p.child ? this.tip.from : [0, 0, 0]; this.trail.set(p, q = { t: 0, tip, acc: 0, roll: R01(0, 6), last: null }); } q.t += dt; const at = this.shot(p, q), k = p.w.size > 0.55 || p.meteor ? 1.6 : 1, fx = p.w.fx, prev = q.last || at; q.last = at; (q.line = q.line || []).push([...at, q.t]); while (q.line.length && q.t - q.line[0][3] > 0.75) q.line.shift(); q.acc += dt * 60 * n; const v = [p.vx * 0.1, p.vy * 0.1, 0];
        while (q.acc > 1) { q.acc -= 1; const a = V.lerp(prev, at, random()), j = [a[0] + R01(-0.15, 0.15) * k, a[1] + R01(-0.15, 0.15) * k, a[2] + R01(-0.15, 0.15) * k];
          if (fx === 'fire' || p.meteor || fx === 'rock') { X.add(FIRE, j, v, { c: fx === 'rock' ? [1.4, 0.8, 0.4] : [3.6, 1.5, 0.4], s0: 0.42 * k, s1: 0.12, life: 0.4, drag: 1 }); if (random() < 0.5) X.add(SMOKE, j, v, { c: [0.16, 0.14, 0.13], s0: 0.3 * k, s1: 1.0 * k, a: 0.4, life: 1.1, late: 0.15, g: -0.6 }); }
          else if (fx === 'snow' || fx === 'ice') { X.add(MIST, j, v, { c: [0.75, 0.9, 1], s0: 0.35 * k, s1: 0.9 * k, a: 0.35, life: 0.8 }); if (random() < 0.4) X.add(GLOW, j, [R01(-1, 1), R01(-1, 1), 0], { c: [0.7, 1.6, 2.4], s0: 0.13, s1: 0.03, life: 0.7, g: 1 }); }
          else if (fx === 'star' || fx === 'candy' || fx === 'neon') { const c = hot(p.w.color, 4); X.add(GLOW, j, v, { c, s0: 0.36 * k, s1: 0.05, life: 0.7 }); if (random() < 0.35) X.add(FLASH, j, [R01(-2, 2), R01(-2, 2), 0], { c, s0: 0.5, s1: 0.1, life: 0.5 }); }
          else if (fx === 'bubble') { if (random() < 0.5) X.add(RING, j, [R01(-1, 1), R01(-0.5, 1.5), 0], { c: [0.35, 0.8, 1], s0: R01(0.08, 0.25), s1: R01(0.12, 0.3), life: 0.9, g: -0.8 }); }
          else if (fx === 'goo') { if (random() < 0.5) X.add(DROP, j, v, { c: [0.55, 0.22, 0.4], s0: 0.16, s1: 0.06, life: 0.7, g: 9, soft: 0.05 }); } else if (fx === 'void') X.add(GLOW, [j[0] + R01(-0.5, 0.5), j[1] + R01(-0.5, 0.5), j[2]], v, { c: [1.6, 0.5, 3.4], s0: 0.5, s1: 0.05, life: 0.6 });
          else if (fx === 'laser') X.add(GLOW, j, v, { c: [0.4, 3, 2.7], s0: 0.35, s1: 0.05, life: 0.5 }); else { if (random() < 0.8) X.add(SMOKE, j, v, { c: [0.82, 0.82, 0.82], s0: 0.2 * k, s1: 0.75 * k, a: 0.42, life: 0.9, g: -0.2 }); if (fx === 'leaf' && random() < 0.35) X.add(DROP, j, [R01(-1, 1), R01(-1, 1), 0], { c: [1.4, 3.4, 0.8], s0: 0.15, s1: 0.08, life: 1.1, g: 4, drag: 1, soft: 0.05 }); if (fx === 'spark') X.add(GLOW, j, v, { c: [4, 1.8, 0.4], s0: 0.24 * k, s1: 0.04, life: 0.3 }); }
        }
      }
      for (const [p, q] of this.trail) if (!this.m.projectiles.includes(p)) { q.t += dt; while (q.line && q.line.length && q.t - q.line[0][3] > 0.75) q.line.shift(); if (!q.line || !q.line.length) this.trail.delete(p); }
    }
    shot(p, q) { const a = this.pos(p), k = q ? (1 - clamp(q.t / 0.4, 0, 1)) ** 2 : 0, o = q ? q.tip : [0, 0, 0]; return [a[0] + o[0] * k, a[1] + o[1] * k, o[2] * k]; }
    /** What floats in the air, and the weather. */
    air(dt) {
      const { cam, fx, m } = this, th = m.terrain.map.theme, w = cam.h * cam.aspect, n = this.few, wx = m.wind.x, spot = (hi = 0.7) => [cam.x + R01(-0.6, 0.6) * w, cam.y + cam.h * R01(-0.4, hi), R01(-9, 12)], S = this.wet, some = (k) => { let c = k * dt * n; return floor(c) + (random() < c % 1 ? 1 : 0); };
      if (th === 'lagoon') for (let i = some(5 * (1 - S)); i--;) fx.add(GLOW, spot(0.3), [R01(-0.5, 0.5) + wx * 0.2, R01(-0.2, 0.4), 0], { c: [0.9, 0.8, 0.35], s0: 0.09, s1: 0.05, life: 3 });
      if (th === 'canyon') for (let i = some(3 + 16 * this.gale); i--;) fx.add(SMOKE, [cam.x + R01(-0.6, 0.6) * w, m.terrain.top(clamp(cam.x + R01(-0.5, 0.5) * w, 1, 159)) + R01(0, 6), R01(-4, 9)], [wx * 1.4, 0.4, 0], { c: [0.75, 0.4, 0.22], s0: 1.5, s1: 4.5, a: 0.13, life: 2.4 });
      if (th === 'frost') for (let i = some(60 + 160 * S); i--;) fx.add(DROP, [cam.x + R01(-0.7, 0.7) * w - wx, cam.y + cam.h * 0.62, R01(-12, 12)], [wx * 0.8 + R01(-1, 1), R01(-5, -3) - S * 6, 0], { c: [0.8, 0.88, 1], s0: R01(0.05, 0.13), s1: 0.08, life: 7, soft: 0.05 });
      if (th === 'candy') for (let i = some(9 + 70 * S); i--;) fx.add(DROP, [cam.x + R01(-0.7, 0.7) * w, cam.y + cam.h * 0.62, R01(-10, 12)], [wx * 0.6, R01(-6, -3) - S * 5, 0], { c: [[1, 0.3, 0.55], [1, 0.8, 0.25], [0.35, 0.8, 1], [0.6, 1, 0.5]][floor(random() * 4)], s0: 0.09, s1: 0.09, life: 7, soft: 0.05, spin: 4 });
      if (th === 'neon') for (let i = some(5); i--;) fx.add(GLOW, spot(0.6), [R01(-0.4, 0.4), 0.5, 0], { c: random() < 0.5 ? [1.6, 0.2, 1.1] : [0.2, 1.4, 1.5], s0: 0.12, s1: 0.04, life: 3 });
      if (S > 0.05 && th !== 'frost' && th !== 'candy') for (let i = some(330 * S); i--;) { const z = R01(-14, 14), c = th === 'neon' ? [0.8, 0.55, 1.1] : [0.6, 0.7, 0.8]; fx.add(RAIN, [cam.x + R01(-0.75, 0.75) * w, cam.y + cam.h * R01(0.3, 0.75), z], [wx * 2.2, -46, 0], { c, s0: 0.05, s1: 0.05, life: cam.h / 40, long: 0.034 }); }
      if (this.gale > 0.05) for (let i = some(40 * this.gale); i--;) fx.add(STREAK, spot(0.6), [wx * 3.4, R01(-1, 1), 0], { c: [0.35, 0.36, 0.38], s0: 0.05, s1: 0.03, life: 0.7, long: 0.1 });
      if (m.bolt) { const y = max(m.terrain.top(m.bolt.x), TD.WATER); if (random() < dt * 40) fx.add(GLOW, [m.bolt.x + R01(-2.6, 2.6), y + R01(0, 1), R01(-2.6, 2.6)], [0, R01(4, 9), 0], { c: [1.2, 1.8, 4.4], s0: 0.22, s1: 0.04, life: 0.7 }); }
    }

    /* ---------------- the director ---------------- */
    direct(dt, o) {
      const { cam, m } = this, t = m.activeTank, wide = cam.wide(), low = (x, w) => { let y = 0; for (let i = -1; i <= 1; i++) y = max(y, m.terrain.top(clamp(x + i * w, 1, 159))); return y; }; let slow = 1;
      if (this.hold) this.hold.t += dt; if (this.ko) { this.ko.t += dt; if (this.ko.t > (this.ko.big ? 3.4 : 1.7)) this.ko = null; } const F = this.final; if (F && F.done) { F.done += dt; if (F.done > 0.7) this.final = null; }
      if (o.show) { const s = o.show; cam.aim(s.x, s.y, s.h, s.yaw || 0, s.pitch || 0.12, s.rate || 4); this.slow = 1; return; }
      if (o.calm) { const a = this.time * 0.13; cam.aim(80 + 34 * sin(a), 24 + 3 * sin(a * 1.7), 46 + 9 * sin(a * 0.7), 0.16 * cos(a), 0.09, 1.2); this.slow = 1; return; }
      const v = this.view; if (o.overview) cam.overview();
      else if (o.intro && this.introT < o.intro) { const k = this.introT / o.intro, b = o.boss ? m.tanks.find((q) => q.parts) : null, e = ease(clamp(k * 1.2 - 0.1, 0, 1)); if (b) { const near = k < 0.62; cam.aim(near ? b.x - 1 : 80, near ? b.y + 7 : wide * 0.3, near ? 21 - k * 5 : wide, near ? -0.42 + 0.7 * k : 0, near ? 0.02 : 0.09, near ? 3 : 3.5); if (!this.met) { this.met = 1; cam.snap(); cam.x += 12; } } else { cam.aim(lerp(150, t ? t.x : 40, e), lerp(26, 20, e), lerp(38, 48, e), lerp(-0.34, 0, e), 0.1, 6); if (!this.met) { this.met = 1; cam.snap(); } } }
      else if (this.ko && !this.plain) { const k = this.ko; cam.aim(k.x, k.y + (k.big ? 6 : 2), k.big ? 25 : 15, sin(k.t * 0.7) * 0.3 - 0.15, 0.07, 5); if (k.t < (k.big ? 1.3 : 0.75)) slow = 0.35; }
      else if (m.projectiles.length) {
        let x = 0, y = 0, n = 0, far = 0; for (const p of m.projectiles) { const a = this.pos(p); x += a[0]; y += a[1]; n++; } x /= n; y /= n; for (const p of m.projectiles) far = max(far, abs(p.x - x)); const p = m.projectiles[0], dir = sign(p.vx) || 1, up = clamp((y - m.terrain.top(clamp(x, 1, 159))) / 30, 0, 1), falling = p.vy < -2 ? clamp(-p.vy / 20, 0, 1) : 0, top = m.terrain.top(clamp(x + dir * 8, 1, 159));
        if (F && m.frame >= F.frame && !F.done) { slow = 0.22; cam.aim(lerp(x, F.x, 0.55), lerp(y, F.y, 0.6) + 1, 17, dir * 0.42, 0.05, 7); } else cam.aim(clamp(x + dir * (6 + 5 * falling), 0, 160), clamp(lerp(y, top, 0.32 + 0.12 * falling) + 1, 9, 74), clamp(27 + up * 24 - falling * 3 + far * 1.4, 26, 74), dir * (0.2 + 0.12 * falling), 0.06 + 0.05 * falling, 5);
      } else if (m.phase === 'settle' || (this.hold && this.hold.t < 0.5 && m.phase !== 'aim')) { const h = this.hold; if (h && h.t < 2.6) cam.aim(h.x, max(8, h.y + 2), 25, cam.g.yaw * 0.9, 0.1, 3); if (F && F.done && F.done < 0.35) slow = 0.3; }
      else if (t) {
        const boss = m.tanks.find((q) => q.alive && q.parts), h = t.parts ? 30 : t.charging ? 23 : 25, near = boss && !t.parts && abs(boss.x - t.x) < 44; cam.aim(near ? (t.x + boss.x) / 2 : t.x + t.facing * h * cam.aspect * 0.23, near ? max(t.y, boss.y) + 8 : t.y + (t.parts ? 7 : 5) - (TD.touch ? h * 0.05 : 0), near ? max(26, (abs(boss.x - t.x) + 20) / cam.aspect) : h, t.facing * 0.05, 0.1, t.charging ? 5 : 3);
        if (v.on) cam.aim(v.x, clamp(v.y, 6, 60), v.h, 0, 0.09, 12);
      }
      if (!o.overview && !this.ko) { const g = cam.g, half = g.h * cam.aspect / 2; g.x = half > 84 ? 80 : clamp(g.x, half - 16, 176 - half); } this.slow = o.online ? 1 : slow;
    }
    /** The player pushes the picture around, or pinches it. */
    look(dx, dy, zoom = 1) { const v = this.view, c = this.cam; if (!v.on) { v.on = true; v.x = c.x; v.y = c.y; v.h = c.h; } v.x = clamp(v.x - dx * c.h, 0, 160); v.y = clamp(v.y + dy * c.h, 6, 62); v.h = clamp(v.h / zoom, 14, c.wide()); }
    lookBack() { this.view.on = false; }

    /* ---------------- drawing ---------------- */
    /** The tank's own space, and its gun. */
    tankAt(t) { const f = this.fxOf(t.i), a = this.pos(t), s = f.turn ?? t.facing, yaw = PI - s * (PI / 2 - 0.27), kick = f.recoil * f.recoil, shake = f.dmgShake > 0 ? sin(this.time * 70) * 0.09 : 0, idle = t.alive ? 0.012 * sin(this.time * 31 + t.i) : 0; return M.mul(M.make(a[0] + shake - t.facing * kick * 0.28, a[1] + idle - 0.06, 0, 0, 0, t.tilt + t.facing * kick * 0.07), M.make(0, 0, 0, yaw, 0, 0, BIG)); }
    gunAt(t, at = this.tankAt(t)) { const s = this.fxOf(t.i).turn ?? t.facing, L = TD.launchAngle(t.facing, t.aim, t.tilt), p = M.at(at, [0.99 * s, 1.18, 0.32]), d = [cos(L), sin(L), -0.05]; return { p, d }; }
    gunTip(t) { if (t.parts) { const o = TD.mount(t, t.usedWeapon ?? t.weapon), L = TD.launchAngle(t.facing, t.aim, 0), d = [cos(L), sin(L), 0]; return { p: [o.x + d[0] * o.len, o.y + d[1] * o.len, -0.6], d }; } const g = this.gunAt(t); return { p: V.mad(g.p, g.d, 2.05 * BIG), d: g.d }; }
    drawTank(t, id = t.id, flash = 0) {
      const { gfx: G, store: S } = this, f = this.fxOf(t.i), at = this.tankAt(t), time = this.time + t.i * 1.7, rig = Mo.rig(id), P = f.pose && f.pose.rig === rig ? f.pose : (f.pose = rig.pose()), skin = S.get(id + '.skin'); if (!skin) return; const s = f.turn, frozen = t.frozen && t.alive, ko = !t.alive;
      let mood = ko ? 'ko' : f.hurt > 0 ? 'hurt' : f.scared > 0 ? 'scared' : t.charging ? 'charge' : f.happy > 0 || (this.m.phase === 'over' && t.team === this.m.winner) ? 'happy' : 'idle';
      const see = V.sub(M.into(at, f.see || [t.x, t.y, -10]), [0, 2.6, 0]), turn = 0.62 * s, gx = clamp(atan2(see[0], max(0.5, see[2] + 2)) - turn, -1, 1), gy = clamp(atan2(see[1], hypot(see[0], see[2])), -0.9, 0.9); P.clear(); Mo.face(P, { id, t: frozen ? 0.4 : time, mood, power: t.power / 100, kick: f.recoil, look: [gx, gy], side: s, turn: 0.62, blink: f.blink > 0 ? sin(min(1, f.blink) * PI) : 0, croak: id === 'froggo' ? 0.5 * max(0, sin(time * 0.9) - 0.75) * 4 * max(0, sin(time * 13)) : 0 }); P.solve(); f.joints = P.skin(f.joints);
      const tint = ko ? [0.2, 0.19, 0.19, 0.2] : frozen ? [0.62, 0.86, 1.12, 1] : TINT1, fl = max(flash, f.flash), PF = [0, fl, 0, 1.6]; G.draw(S.get(id + '.hull'), at, tint, PF); G.drawBent(skin, at, f.joints, tint, fl, 0, 1.7); G.drawBent(S.get(id + '.eyes'), at, f.joints, ko ? [0.45, 0.45, 0.45, 0.2] : TINT1, fl, 0, 1);
      const g = this.gunAt(t, at), k = f.recoil ** 2 * 0.55, swell = t.charging ? 1 + 0.12 * t.power / 100 * (0.7 + 0.3 * sin(time * 50)) : 1; G.draw(S.get(id + '.gun'), M.along(V.mad(g.p, g.d, -k), V.mad(g.p, g.d, BIG - k), swell * BIG), tint, PF);
      if (t.charging) { const p = V.mad(g.p, g.d, 2.1 * BIG), q = t.power / 100, c = hot(t.def.weapons[t.weapon].color, 2 + 5 * q); G.spark(p[0], p[1], p[2], 0.3 + 0.8 * q + 0.1 * sin(time * 40), c[0], c[1], c[2], 0.8, GLOW); G.light(p[0], p[1], p[2] - 0.5, 6, V.mul(c, 4 * q)); }
      this.tracks(at, 1, Mo.T[id].wheel, f.wheel, ko, s); if (frozen) G.draw(S.get('thing.icicle'), at, TINT1, [0, 0, 0, 1]); if (t.shield > 0) G.draw(S.get('thing.shield'), M.make(at[3], at[7] + 1.4, 0, time * 0.4), [0.5, 1.4, 2.6, 0.9], [0, 0, 0, 0], true);
      if (this.flags && !ko) { const c = rgb(TD.TEAM_COLORS[t.team % 4]); G.draw(S.get('thing.flag'), M.mul(at, M.make(-0.9 * s, 1.0, -1.15, 0.2 * sin(time * 3), 0.1 * sin(time * 2.1))), [c[0], c[1], c[2], 1]); }
    }
    tracks(at, k, wheel, roll, ko, s = 1) { const { gfx: G, store: S } = this, link = S.get('thing.link'), wh = S.get('thing.wheel'), n = 30, tint = ko ? [0.3, 0.3, 0.3, 1] : TINT1, wt = ko ? [0.2, 0.2, 0.2, 1] : [...wheel, 1], step = Mo.PER / n, off = ((-roll / k) % step + step) % step, tiny = this.cam.h > 62 && k < 2; for (const x of [-0.92, 0.92]) { if (tiny && x * s < 0) continue; for (let i = 0; i < n; i++) { const [z, y, a] = Mo.belt(i * step + off); G.draw(link, M.mul(at, M.make(x * k, y * k, z * k, 0, -a, 0, k)), tint); } for (const z of [-1.05, -0.36, 0.36, 1.05]) G.draw(wh, M.mul(at, M.make(x * k, 0.48 * k, z * k, 0, roll / k / 0.4, 0, k)), wt); } }
    machine(t, dt) {
      const f = this.fxOf(t.i); let B = this.machines.get(t.i); if (!B) this.machines.set(t.i, B = new TD.Bosses3D.Machine(t.id)); const a = this.pos(t), alive = {}; for (const p of t.parts) alive[p.id] = p.alive; if (f.fire && t.charging) f.fire = null;
      const aim = !f.fire && t.charging ? { part: t.def.weapons[t.weapon].part, k: 0.12 + 0.3 * t.power / 100, ang: TD.launchAngle(t.facing, t.aim, 0) } : f.fire; B.step(dt, { x: a[0], y: a[1], t: this.time, alive, open: !this.m.covered(t), fire: aim, hurt: f.dmgShake > 0 ? f.dmgShake * 2 : 0, rage: t.raging, dead: f.dead || 0, ground: (x, z) => max(TD.WATER - 0.6, this.m.terrain.top(clamp(x, 1, 159)) + TD.Ground.rise(x, z)) });
      for (const [x, z] of B.steps.splice(0)) { this.fx.puff([x, this.m.terrain.top(clamp(x, 1, 159)) + 0.2, z], 4, 0.8, V.mul(this.place.dust, 1.6), 0.4, 1, 2.4); this.cam.kick(4); if (this.onStep) this.onStep(); }
      for (const p of t.parts) if (!p.alive && random() < dt * 8 * this.few) { const at = [a[0] + p.x * 0.72, a[1] + p.y * 0.9, -0.5]; this.fx.add(SMOKE, at, [R01(-0.5, 0.5), 2, 0], { c: [0.13, 0.12, 0.12], s0: 0.7, s1: 2.6, a: 0.5, life: 2, g: -0.7 }); if (random() < 0.3) this.fx.sparks(at, 5, [7, 4, 1.4], 8, 0.5); }
      if (t.alive && !this.m.covered(t) && B.coreAt) this.coreLight = B.coreAt; if (!t.alive && random() < dt * 14 * this.few) this.fx.add(SMOKE, [a[0] + R01(-4, 4), a[1] + R01(2, 7), -1], [0, 2.4, 0], { c: [0.08, 0.08, 0.08], s0: 1, s1: 3.4, a: 0.55, life: 2.4, g: -0.8 });
    }
    drawMachine(t) {
      const { gfx: G, store: S } = this, f = this.fxOf(t.i), B = this.machines.get(t.i); if (!B || !B.s || !S.get('boss.' + t.id + '_body')) return; const ko = !t.alive, dim = ko ? max(0.25, 1 - (f.dead || 0) * 1.4) : 1, tint = [dim, dim, dim, ko ? 0.1 : 1], whole = f.flash;
      B.draw((n, m, part) => { const fl = max(part ? (f.parts[part] || 0) : 0, whole); G.draw(S.get('boss.' + n), m, tint, [0, fl, 0, 2.2]); }); if (B.tracks) this.tracks(B.tracks.m, B.tracks.k, [0.86, 0.56, 0.16], -B.tracks.roll, ko); for (const k in f.parts) f.parts[k] = max(0, f.parts[k] - 0.05);
      if (t.alive && !this.m.covered(t)) G.light(B.coreAt[0], B.coreAt[1], B.coreAt[2] - 1.5, 13, [70, 30, 8], 1 + 0.4 * sin(this.time * 12)); let seat = B.seat; if (f.dead) { const k = f.dead / 0.45, u = min(k, 6); seat = M.make(seat[3] + u * 5, seat[7] + 15 * u - 3.2 * u * u, -2 - u, u * 7, u * 5, 0, 0.8); if (seat[7] < -4) return; }
      const rig = Mo.rig('prof'), P = f.pose || (f.pose = rig.pose()); P.clear(); Mo.face(P, { t: this.time, mood: f.dead ? 'scared' : f.dmgShake > 0 ? 'hurt' : this.m.activeTank === t && t.charging ? 'happy' : 'cross', side: -1, turn: 0, look: [0.2 * sin(this.time), 0], blink: f.blink }); P.solve(); f.joints = P.skin(f.joints); G.drawBent(S.get('prof.skin'), seat, f.joints, TINT1, 0, 0, 1.7); G.drawBent(S.get('prof.eyes'), seat, f.joints, TINT1);
    }
    draw() {
      const { gfx: G, store: S, m, time, place } = this; if (!this.ready) return false; const L = place.look, wet = this.wet, dark = (1 - 0.45 * wet) , fl = this.flash, look = (this.lookNow = { ...L }), cm = this.cam.matrix(), d = this.cam.d, phone = G.fx < 2;
      const mulc = (c, k, g = 0) => [lerp(c[0], (c[0] + c[1] + c[2]) / 3, g) * k, lerp(c[1], (c[0] + c[1] + c[2]) / 3, g) * k, lerp(c[2], (c[0] + c[1] + c[2]) / 3, g) * k]; if (wet > 0.01 || fl > 0) { look.sun = mulc(L.sun, (1 - 0.55 * wet) , 0.4 * wet); look.zenith = V.add(mulc(L.zenith, dark, 0.6 * wet), [fl * 0.5, fl * 0.6, fl]); look.horizon = V.add(mulc(L.horizon, dark, 0.5 * wet), [fl * 0.5, fl * 0.6, fl]); look.fog = mulc(L.fog, dark, 0.5 * wet); look.fill = V.add(mulc(L.fill, 1, 0.2 * wet), [fl * 5, fl * 6, fl * 9]); look.air = [L.air[0] * (1 + 1.2 * wet), L.air[1], L.air[2], L.air[3]]; look.cloud = [L.cloud[0] * dark, L.cloud[1] * dark, L.cloud[2] * dark, lerp(L.cloud[3], 0.36, wet)]; }
      const q = (x) => 2 ** (Math.round(Math.log2(x) * 3) / 3); look.shadow = phone ? [q(d * 0.6), q(d * 2.6)] : [q(d * 1.15), q(d * 2.7)]; G.begin({ cam: cm, fov: SLOPE, look, time, far: 900, exposure: 1 }); this.aspect = this.cam.aspect;
      const I = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0]; for (const p of this.pieces) G.draw(p, I); const rise = (m.water - TD.WATER); for (const o of this.far) { if (o.sea) G.draw(o.mesh, M.make(0, m.water - 0.12, 0), o.tint); else G.draw(o.mesh, o.at, o.tint); }
      const wind = m.wind.x * 0.012 * (1 + this.gale), tiny = this.cam.h > 55; for (const p of this.props) { if (p.buried) { const g = S.get(p.name); if (g) G.draw(g, p.v ? M.make(p.x, p.y, p.z, p.tilt[0], p.tilt[1], p.roll, p.s * clamp((2.6 - p.t) * 2, 0, 1)) : M.make(p.x, p.y, p.z, 0, 0, p.name === 'thing.dug_chest' ? 0.3 : p.roll, p.s), p.tint, [0, 0, 0, 2]); continue; } if (tiny && (p.k === 'flower' || p.k === 'shroom') && phone) continue; if (p.float) { G.draw(p.mesh, M.make(p.x, m.water - 0.08 + 0.05 * sin(time * 1.1 + p.wob), p.z, p.rot, 0.02 * sin(time + p.wob), 0.02 * cos(time * 0.8 + p.wob), p.s), p.tint); continue; } const sw = p.sway * (0.03 * sin(time * 1.7 + p.wob) - wind) + p.shake * 0.24 * sin(time * 21 + p.wob); G.draw(p.mesh, p.v ? M.make(p.x, p.y, p.z, p.rot, p.tilt[0], p.tilt[1], p.s * clamp((2.6 - p.t) * 2, 0, 1)) : M.mul(M.make(p.x, p.y - 0.06, p.z, 0, 0, sw), M.make(0, 0, 0, p.rot, 0, 0, p.s)), p.tint); if (p.glow && !p.v) { const g = p.glow, c = cos(p.rot), s = sin(p.rot), pos = [p.x + (g[0] * c + g[2] * s) * p.s, p.y + g[1] * p.s, p.z + (g[2] * c - g[0] * s) * p.s]; G.light(pos[0], pos[1], pos[2], g[3], g[4], g[5] * 3); } }
      if (place.lights) for (const l of place.lights) G.light(...l); for (const t of m.tanks) { if (!t.alive && t.y < m.water) this.fxOf(t.i).sunk = true; if (t.parts) this.drawMachine(t); else if (!this.fxOf(t.i).sunk) this.drawTank(t); }
      const hero = m.phase === 'aim' && m.activeTank; if (hero && !hero.parts) { const a = this.pos(hero); G.light(a[0] + hero.facing * 2.5, a[1] + 5, -6, 15, [26, 24, 21], 1); } // whose turn it is, is never in the dark
      for (const c of m.crates) this.drawCrate(c); if (m.bolt) { const y = max(m.terrain.top(m.bolt.x), m.water) + 0.15, k = 1 + 0.12 * sin(time * 9); G.draw(S.get('thing.marker'), M.make(m.bolt.x, y, 0, time, 0, 0, 3.2 * k), [0.45, 0.65, 1.6, 1]); G.draw(S.get('thing.marker'), M.make(m.bolt.x, y + 0.05, 0, -time, 0, 0, 1.7 * k), [0.45, 0.65, 1.6, 1]); G.light(m.bolt.x, y + 1.5, -1, 9, [14, 20, 48], k); }
      for (const p of m.projectiles) this.drawShell(p); const chunk = S.get('thing.chunk') || S.get('shell.ball'); for (const b of this.debris) G.draw(chunk, M.make(b.p[0], b.p[1], b.p[2], b.r[0], b.r[1], b.r[2], b.s * 2 * clamp((b.life - b.t) * 3, 0, 1)), b.c, [0, 0, 0, 2.4]);
      if (this.hole) { const h = this.hole, k = sin(min(1, h.t) * PI) ** 0.6; G.draw(S.get('shell.hole'), M.make(h.x, h.y, -0.5, 0, 0, 0, max(0.01, h.r * 0.5 * k)), TINT1); G.draw(S.get('thing.shield'), M.make(h.x, h.y, -0.5, time * 4, time * 3, 0, max(0.01, h.r * 0.2 * k)), [1.6, 0.4, 3, 1], [2, 0, 0, 0], true); G.light(h.x, h.y, -3, 18, [60, 14, 110], k); } if (this.beams) { const b = this.beams, k = sin(min(1, b.t / 0.7) * PI) ** 0.5; G.draw(S.get('thing.beam'), M.make(b.x, b.y - 2, -0.3, time * 5, 0, 0, b.w * 0.55 * k, 90, b.w * 0.55 * k), [0.7, 4, 3.6, 1], [1, 0, 0, 0], true); }
      for (const [p, q] of this.trail) { const L = q.line; if (!L || L.length < 2) continue; const c = hot(p.w.fx === 'void' ? '#a060ff' : p.w.color, 1.5), wd = clamp(p.w.size, 0.4, 1) * (p.child ? 0.3 : 0.42), step = max(1, floor(L.length / 22)); for (let i = 0; i + step < L.length; i += step) { const a = L[i], b = L[i + step], u = 1 - (q.t - b[3]) / 0.75, h = V.mul(V.sub(b, a), 0.5); if (u > 0) G.spark(a[0] + h[0], a[1] + h[1], a[2] + h[2], wd * (0.3 + 0.7 * u), c[0], c[1], c[2], u * u, STREAK, 0, 0, 0.2, h[0] * 1.25, h[1] * 1.25, h[2] * 1.25); } }
      this.fx.draw(G); G.end(); return true;
    }
    drawCrate(c) { const { gfx: G, store: S, time } = this, a = this.pos(c), sw = c.chute ? 0.12 * sin(time * 1.9 + c.id) : 0, at = M.make(a[0], a[1], 0, 0.5 + (c.chute ? 0.2 * sin(time) : 0), 0, sw), g = { heal: [30, 5, 7], super: [30, 24, 5], shield: [6, 18, 34], power: [34, 14, 3] }[c.kind]; G.draw(S.get('thing.crate'), at); G.draw(S.get('thing.sign_' + c.kind), at, TINT1, [0, 0.15 + 0.15 * sin(time * 5), 0, 1]); if (c.chute) G.draw(S.get('thing.chute'), at); G.light(a[0], a[1] + 1, -2.4, 7, g, 0.7 + 0.3 * sin(time * 5)); }
    drawShell(p) {
      const { gfx: G, store: S, time } = this, q = this.trail.get(p), a = this.shot(p, q), w = p.w, k = 1.35 * clamp(w.size / 0.42, 0.7, 2.2) * (p.child && !p.meteor ? 0.8 : 1), name = p.meteor ? 'meteor' : shellOf(w), n = 'shell.' + name, v = V.norm([p.vx, p.vy, 0]), c = rgb(w.color), spin = time * 9 + (q ? q.roll : 0); let at, tint = TINT1; if (name === 'bolt' || name === 'drill') { at = M.mul(M.along(a, V.add(a, v), 1), M.make(0, 0, 0, 0, 0, name === 'drill' ? time * 20 : time * 5)); at = M.mul(at, M.make(0, 0, 0, 0, 0, 0, k)); } else at = M.make(a[0], a[1], a[2], name === 'star' ? 0.3 * sin(spin * 0.4) : spin * 0.4, name === 'star' ? 0 : -v[0] * spin * 0.5, name === 'star' ? spin * 0.5 : 0, k);
      if (name === 'ball') tint = [c[0], c[1], c[2], 1]; if (name === 'hole') { G.draw(S.get('thing.shield'), M.make(a[0], a[1], a[2], spin, spin, 0, 0.42 * k), [1.4, 0.3, 2.8, 1], [2, 0, 0, 0], true); } else if (name === 'bubble') { G.draw(S.get('thing.shield'), M.make(a[0], a[1], a[2], spin * 0.2, 0, 0, 0.3 * k * (1 + 0.06 * sin(time * 20))), [0.5, 1.6, 2.4, 1], [2, 0, 0, 0], true); } G.draw(S.get(n), at, tint, [0, 0, 0, 2]);
      const h = hot(w.color, 1); G.light(a[0], a[1], a[2] - 0.8, 9 * k, h, 26); G.spark(a[0], a[1], a[2], 1.1 * k, h[0] * 0.9, h[1] * 0.9, h[2] * 0.9, 0.55, GLOW); const y = this.m.terrain.top(clamp(a[0], 1, 159)); if (a[1] - y < 26 && y > this.m.water) G.spark(a[0], y + 0.12, 0, 1.4 * k, h[0] * 0.3, h[1] * 0.3, h[2] * 0.3, 0.5 * (1 - (a[1] - y) / 26), RING, 0, 0, 0.3, 0, 0, 0, 1);
    }
    /** Where a place is on the HUD: x, y in HUD units (720 high), and how big a metre is there. */
    X(x, y, z = 0) { const p = this.gfx.place([x, y, z]), H = this.hudH || 720; return [p[0] * H * this.cam.aspect, p[1] * H, H / (2 * SLOPE * max(1, p[2]))]; }
  }
  TD.WorldRenderer = WorldRenderer; TD.WorldCamera = Camera;
})(globalThis.TD);
