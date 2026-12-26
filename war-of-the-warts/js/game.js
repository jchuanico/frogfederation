/* War of the Warts: the rules. One step is 1/60 second. No drawing, no sound, no page: the same buttons always give the same game.
 *   const g = new WW.Game('first-night', { level: 'normal', seed: 1, players: 1 });
 *   g.step([{ x, y, fire, guard, reload, bomb, fury }])    x and y: aim, from -1 to 1 across a 16 by 9 picture
 * What happened comes out in g.events, for main.js to turn into light and sound.
 * The ride follows a path. Monsters live in a frame: a fixed spot in the world, or 'ride', which travels with you. */
'use strict';
(function (WW) {
  const { V, M, clamp, lerp, ease, bump, rng, sin, atan2, turn, KINDS, GUNS } = WW, { min, max, floor, sqrt, abs } = Math, DT = 1 / 60;
  const TIMES = { weak: 2.5, head: 1.5, body: 1, shell: 0.12 };

  class Game {
    constructor(id, o = {}) {
      this.def = WW.MISSIONS.find((m) => m.id === id); this.level = WW.LEVELS[o.level || 'normal']; this.rnd = rng((o.seed || 1) * 7919); this.tick = 0; this.time = 0; this.events = []; this.ids = 1; this.done = null; this.assist = (o.assist === false ? 0 : 1) * this.level.assist * (o.touch ? 1.7 : 1);
      this.players = Array.from({ length: o.players || 1 }, (_, i) => ({ i, x: i ? 0.3 : 0, y: 0, gun: 'rifle', ammo: GUNS.rifle.mag, left: 0, wait: 0, reload: 0, hot: false, tried: false, heat: 0, energy: 100, up: 0, down: 99, bombs: 3, fury: 0, rage: 0, combo: 0, comboT: 0, best: 0, score: 0, shots: 0, hits: 0, pops: 0, weak: 0, parry: 0, last: -99, streak: 0, was: {} }));
      this.hp = this.hpMax = 100; this.calm = 0; this.continues = 0; this.mercy = 1; this.out = false; this.monsters = []; this.shots = []; this.crates = []; this.bombs = []; this.boss = null; this.slow = 1; this.kills = 0; this.hurts = 0;
      this.paths = {}; for (const k in this.def.paths) this.paths[k] = this.def.paths[k].at ? this.def.paths[k] : new WW.Path(this.def.paths[k].p, this.def.paths[k].loop);
      this.path = Object.keys(this.paths)[0]; this.s = 0; this.v = 0; this.yaw = 0; this.pitch = 0; this.eye = this.def.eye || 2.1; this.fov = this.def.fov || 0.44; this.shake = 0; this.beat = -1; this.queue = []; this.place(); this.next();
    }
    say(type, o) { this.events.push(Object.assign({ type }, o)); }

    /* ---------------- the ride ---------------- */
    get B() { return this.def.beats[this.beat]; }
    frameAt(s, look = 0, name = this.path) { const p = this.paths[name], a = p.at(s); return M.make(a[0], a[1], a[2], p.yaw(s) + look); }
    place() { this.ride = this.frameAt(this.s, this.yaw); const f = this.ride; this.pos = [f[3], f[7] + this.eye, f[11]]; this.cam = M.mul(f, M.make(0, this.eye, 0, 0, this.pitch)); }
    next() {
      this.beat++; const b = this.B; if (!b) { if (!this.done) { this.done = 'win'; this.say('win'); } return; } this.beatT = 0; this.stillT = 0;
      if (b.path && b.path !== this.path) { this.path = b.path; this.s = b.s || 0; if (b.jump) { this.yaw = (b.look ? b.look[0] : 0) * WW.TAU / 360; } } this.goal = b.go ? this.s + b.go : b.to ?? this.s; const P = this.paths[this.path]; if (!P.loop) this.goal = min(this.goal, P.length);
      this.lookYaw = (b.look ? b.look[0] : this.def.look ? this.def.look[0] : 0) * WW.TAU / 360; this.lookPitch = (b.look ? b.look[1] : this.def.look ? this.def.look[1] : 0) * WW.TAU / 360;
      const f = b.ride || this.def.cruise ? 'ride' : this.frameAt(this.goal, this.lookYaw); this.queue = this.waves(b).map((w) => ({ ...w, f: w.ride ? 'ride' : f })).sort((a, c) => a.at - c.at); this.lines = (b.say || []).map((l) => l.slice());
      if (b.music) this.say('music', { song: b.music }); if (b.cue) this.say('cue', { cue: b.cue }); if (b.tip) this.say('tip', { tip: b.tip });
    }
    /** Every fight comes back once from the other side, a little further away, unless the beat says otherwise. */
    waves(b) { const w = b.wave || [], foes = w.filter((q) => !q.crate && !KINDS[q.kind].mini); if (foes.length < 3 || b.once) return w; const last = max(...foes.map((q) => q.at)), first = min(...foes.map((q) => q.at)); return [...w, ...foes.map((q) => ({ ...q, x: -q.x, z: q.z + 1, at: last + 2.6 + (q.at - first) * 0.75 }))]; }
    travel() {
      const b = this.B, cruise = b && b.v !== undefined && this.def.cruise ? b.v : this.def.cruise; let want;
      if (cruise) want = cruise; else { const left = this.goal - this.s; want = left > 0.02 ? min(b && b.v || 7, sqrt(2 * 5 * left) + 0.25) : 0; if (left <= 0.02 && this.v < 0.5) this.v = 0; }
      this.v += clamp(want - this.v, -9 * DT, 6 * DT) + (cruise ? 0 : (want < this.v ? (want - this.v) * 0.2 : 0)); this.s += this.v * DT; if (!cruise && this.s > this.goal) this.s = this.goal;
      this.yaw += turn(this.lookYaw - this.yaw) * 0.028; this.pitch += (this.lookPitch - this.pitch) * 0.03; this.place();
    }
    direct() {
      const b = this.B; if (!b) return; this.beatT += DT; const t = this.beatT; while (this.lines.length && this.lines[0][0] <= t) { const l = this.lines.shift(); this.say('line', { who: l[1], text: l[2] }); }
      while (this.queue.length && this.queue[0].at <= t && this.monsters.length < 16) this.enter(this.queue.shift());
      const there = this.def.cruise || (b.boss && b.ride) || this.s >= this.goal - 0.05, alive = this.monsters.some((m) => !m.dead && !m.K.boss && m.must !== false);
      if (b.boss) { if (!this.boss && there && t > (b.wait || 0)) this.summon(b); if (this.boss && this.boss.dead && this.boss.k > 4.5) { this.boss = null; this.next(); } return; }
      if (there && !this.queue.length && !this.lines.length && t >= (b.time || 0) && (b.pass || !alive)) { this.stillT += DT; if (this.stillT > (b.rest ?? 0.6)) this.next(); }
    }

    /* ---------------- monsters ---------------- */
    enter(w) {
      if (w.crate) { this.crates.push({ id: this.ids++, gives: w.crate, f: w.f, x: w.x, y: w.y ?? 2.4, z: w.z, t: 0, r: 0.75, life: w.life || 12 }); this.say('crate', {}); return null; }
      const K = KINDS[w.kind]; if (!w.from) w = { ...w, z: w.z * 0.84 }; const m = { id: this.ids++, kind: w.kind, K, f: w.f, home: [w.x, w.y || 0, w.z], x: w.x, y: w.y || 0, z: w.z, yaw: Math.PI, st: 'enter', k: 0, t: this.rnd() * 5, a: { t: this.rnd() * 9 }, hp: K.hp * this.level.hp * (this.players.length > 1 ? 1.45 : 1), guard: (K.guard || 0) * this.level.hp, flash: 0, stun: 0, pose: K.rig.pose(), posed: -1, seed: this.rnd(), seat: w.seat, wait: w.wait ?? this.rnd.range(0.1, 0.9), must: w.must, scale: (w.scale || 1) * K.scale, n: 0 };
      m.hpMax = m.hp; m.guardMax = m.guard; const h = m.home, how = w.how || (K.fly ? 'fly' : 'leap'), side = h[0] < 0 ? -1 : 1; m.how = how;
      m.from = w.from || { drop: [h[0] + side * 6, h[1] + 48, h[2] + 16], leap: [h[0] + side * 11, h[1] + 7, h[2] + 7], rise: [h[0], h[1] - 3.4 * m.scale * (K.big || 1), h[2]], fly: [h[0] + side * 26, h[1] + 14, h[2] + 34], run: [h[0] * 1.5, h[1], h[2] + 24], drive: [h[0] * 1.6, h[1], h[2] + 60], cling: [h[0], h[1] + 6, h[2] + 0.4] }[how]; m.enterT = { drop: 0.95, leap: 0.95, rise: 0.8, fly: 1.7, run: 1.5, drive: 2.4, cling: 0.7 }[how]; m.arc = { leap: 3.5, run: 0 }[how] || 0; [m.x, m.y, m.z] = m.from;
      this.monsters.push(m); this.say('enter', { m, how }); return m;
    }
    frame(m) { return m.f === 'ride' ? this.ride : m.f; }
    /** Where a monster is in the world, as 12 numbers. */
    at(m) { return M.mul(this.frame(m), M.make(m.x, m.y, m.z, m.yaw, m.tip || 0, m.roll || 0, m.scale)); }
    /** The monster's joints now. Worked out at most once a step. */
    joints(m) { if (m.posed !== this.tick) { m.posed = this.tick; m.world = this.at(m); m.pose.clear(); m.K.pose(m.pose, m.a); m.pose.solve(); } return m.pose; }
    spot(m, name) { const h = m.K.hits.find((q) => q[4] === name) || m.K.hits[0]; this.joints(m); return M.at(m.world, m.pose.at(h[0], h[1])); }
    me(m) { return M.into(this.frame(m), this.pos); } // where you are, seen from the monster's frame
    face(m, k = 0.12) { const p = this.me(m); m.yaw += turn(atan2(p[0] - m.x, p[2] - m.z) - m.yaw) * k; }
    /** Not everybody attacks at once. */
    turnFor(m) { const busy = this.monsters.filter((q) => q !== m && !q.dead && q.busy).length; return busy < (this.boss ? 1 : this.level.crowd); }
    set(m, st) { m.st = st; m.k = 0; m.n++; }

    think(m, dt) {
      const K = m.K, a = m.a; m.t += dt; m.k += dt; a.t += dt; m.flash = max(0, m.flash - dt * 7); a.flinch = max(0, (a.flinch || 0) - dt * 3.5);
      if (m.dead) return; if (m.stun > 0) { m.stun -= dt; m.busy = false; return; }
      if (m.st === 'enter') {
        const u = clamp(m.k / m.enterT), e = m.how === 'drop' ? u * u : ease(u); m.x = lerp(m.from[0], m.home[0], e); m.y = lerp(m.from[1], m.home[1], e) + m.arc * bump(u); m.z = lerp(m.from[2], m.home[2], e); a.air = m.how === 'leap' ? bump(u) : m.how === 'drop' ? 0.6 * (1 - u) : 0; a.crouch = 1 - u; if (m.how === 'run') { m.y += abs(sin(u * 9.42)) * 1.1; a.air = abs(sin(u * 9.42)); } if (K.fly) a.wing = (a.wing || 0) + dt * 38; this.face(m, 0.3);
        if (u >= 1) { a.air = 0; a.crouch = 0; this.say('land', { m, hard: m.how === 'drop', p: this.at(m) }); this.set(m, 'idle'); } return;
      }
      if (m.k < 0.35 && !K.fly) a.crouch = bump(m.k / 0.35) * 0.8; WW.Minds[m.kind](this, m, a, dt);
    }

    /** Something flies at you. from: a place in the world; o.t seconds until it arrives. It can be shot when it has health. */
    fling(m, kind, from, o) { const f = m && m.f === 'ride' ? 'ride' : null, d = { id: this.ids++, kind, own: m, f, p0: f ? M.into(this.ride, from) : from, k: 0, T: (o.t || 1.6) / (0.7 + 0.3 * this.level.pace), side: o.side || 0, high: o.high || 0, r: o.r || 0.32, hp: o.hp ?? 10, dmg: o.dmg || 10, pos: from, big: o.big || 0, hue: m ? m.K.glow : [1, 0.6, 0.2], off: [o.dx || 0, (o.dy || 0) - 0.3, 0] }; this.shots.push(d); this.say('fling', { d }); return d; }
    flyShots(dt) {
      for (const d of this.shots) {
        const from = d.f ? M.at(this.ride, d.p0) : d.p0, to = V.add(this.pos, M.dir(this.ride, d.off)); d.k += dt / d.T; const u = d.k, r = M.dir(this.ride, [1, 0, 0]);
        if (d.back) { const q = d.back, tgt = q.dead ? V.add(from, [0, 1, 0]) : this.spot(q, 'sac'), p = V.lerp(d.p1, tgt, clamp(u)); d.pos = p; if (u >= 1) { d.gone = true; if (!q.dead) this.harm(q, q.K.boss ? 260 : 150, 'weak', this.players[d.by], p, 'parry'); this.say('burst', { p, hue: d.hue, r: 1.4 }); } continue; }
        const b = bump(clamp(u)); d.pos = V.mad(V.mad(V.lerp(from, to, u), r, d.side * b), [0, 1, 0], d.high * b);
        if (u >= 1) { d.gone = true; this.impact(d.dmg, { d, p: d.pos }); }
      }
      this.shots = this.shots.filter((d) => !d.gone);
    }
    /** A blow reaches you. The bubble stops it; raised at the last moment, it sends shots back. */
    impact(dmg, o = {}) {
      const g = this.players.find((p) => p.up > 0 && p.energy > 0);
      if (g) { this.by = g.i; const fresh = g.up <= 15; if (!fresh) g.energy = max(0, g.energy - dmg * 0.7); if (fresh) { g.parry++; g.energy = min(100, g.energy + 12); this.addFury(g, 12); this.points(g, 60); } this.say('block', { fresh, p: o.p || this.pos, player: g.i }); if (g.energy <= 0) { g.locked = true; this.say('drained', { player: g.i }); }
        if (fresh && o.d && o.d.own && !o.d.own.dead) { const d = o.d; d.gone = false; d.back = d.own; d.p1 = d.pos; d.k = 0; d.T = 0.45; d.by = g.i; } return fresh ? 'parry' : 'block'; }
      if (this.done || this.out) return 'none'; const h = dmg * this.level.h * this.mercy * (this.players.length > 1 ? 0.8 : 1); this.hp -= h; this.calm = 0; this.hurts++; for (const p of this.players) if (p.combo && h > 6) { p.combo = floor(p.combo / 2); } this.shake = min(1, this.shake + h / 40); this.say('hurt', { dmg: h, p: o.p, kind: o.d ? o.d.kind : o.kind });
      if (this.hp <= 0) { this.hp = 0; this.out = true; this.say('out'); } return 'hurt';
    }
    /** An arcade continue: everything near you is thrown back. */
    carryOn() { if (!this.out) return; this.out = false; this.hp = this.hpMax; this.continues++; this.mercy = max(0.5, this.mercy * 0.87); this.shots = []; for (const m of this.monsters) if (!m.dead) { m.stun = 1.2; if (!m.K.boss) this.harm(m, 60, 'body', null, null, 'blast'); } for (const p of this.players) { p.bombs = max(p.bombs, 3); p.energy = 100; p.score = floor(p.score * 0.8); } this.say('back'); }

    /* ---------------- hurting monsters ---------------- */
    points(p, n) { p.score += Math.round(n * this.multi(p)); }
    multi(p) { return min(8, 1 + floor(p.combo / 4)); }
    addFury(p, n) { if (p.rage > 0) return; const was = p.fury; p.fury = min(100, p.fury + n); if (was < 100 && p.fury >= 100) this.say('furyready', { player: p.i }); }
    harm(m, dmg, sort, p, at, how = 'shot', name = null) {
      if (m.dead || (m.st === 'enter' && m.K.boss) || m.safe) return false;
      if (m.guard > 0 && how !== 'parry') { const was = m.guard; m.guard -= dmg * (how === 'blast' ? 2 : 1); this.say('ping', { m, p: at }); if (m.guard <= 0) { m.guard = 0; m.stun = 0.9; m.a.flinch = 1; this.say('guardbreak', { m, p: at }); if (p) this.points(p, 60); } else if (was > 0) return true; return true; }
      let k = TIMES[sort]; if (m.K.boss) { const open = name && m.open && m.open.has(name); k = sort === 'weak' ? (open ? (m.st === 'stagger' ? 3 : 2.3) : 0.35) : sort === 'shell' ? 0.06 : 0.4; if (how === 'blast' && sort !== 'weak') k = 0.5; if (how === 'parry') k = 1; }
      const d = dmg * k; m.flash = min(1, m.flash + (k >= 1 ? 0.75 : 0.25)); if (p && how === 'shot') { p.hits++; if (sort === 'weak' && k > 1) p.weak++; } this.say('hit', { m, p: at, d, sort: k < 0.3 ? 'shell' : k > 1.4 ? 'weak' : 'body', how, player: p ? p.i : -1 }); if (p) this.points(p, d * 0.1);
      if (m.K.boss) return WW.bossHurt(this, m, d, name, k, p);
      m.hp -= d; m.a.flinch = min(1, (m.a.flinch || 0) + d / m.hpMax * 1.6); if (m.busy && !m.K.mini && d > m.hpMax * 0.3 && how !== 'zap') { m.stun = 0.35; m.a.charge = 0; m.a.open = 0; this.set(m, 'idle'); m.busy = false; }
      if (m.hp <= 0) this.pop(m, p, sort, at, how); return true;
    }
    pop(m, p, sort, at, how) {
      m.dead = true; m.busy = false; m.k = 0; this.kills++; const K = m.K, c = at || V.add([m.x, m.y + 1, m.z], [0, 0, 0]); this.joints(m); const mid = M.at(m.world, [0, K.big ? 2.2 : 0.9, 0]); this.say('pop', { m, p: mid, how, sort, player: p ? p.i : -1, at: c });
      if (p) { p.pops++; p.combo++; p.comboT = 3.6; p.best = max(p.best, p.combo); this.points(p, K.score * (sort === 'weak' ? 1.5 : 1)); this.addFury(p, K.fury); if (this.tick - p.last < 24) p.streak++; else p.streak = 1; p.last = this.tick;
        const medal = m.biting ? 'Snack denied' : how === 'parry' ? 'Return to sender' : p.streak === 2 ? 'Double pop' : p.streak === 3 ? 'Triple pop' : p.streak === 5 ? 'Pop-a-palooza' : sort === 'weak' && how === 'shot' && !K.boom ? 'Bullseye' : null; if (medal) { p.medals = p.medals || {}; p.medals[medal] = (p.medals[medal] || 0) + 1; this.points(p, 40); this.say('medal', { text: medal, player: p.i }); } if (p.combo % 4 === 0 && p.combo <= 28) this.say('multi', { n: this.multi(p), player: p.i }); }
      if (K.boom) this.blast(mid, K.boom.r, K.boom.d, p, m);
    }
    blast(c, r, dmg, p, from) { this.say('blast', { p: c, r, own: !from }); for (const m of this.monsters) { if (m === from || m.dead) continue; let best = null, near = 1e9; this.joints(m); for (const h of m.K.hits) { const q = M.at(m.world, m.pose.at(h[0], h[1])), d = V.dist(q, c) - h[2] * m.scale; if (d < near) { near = d; best = h; } } if (near < r) this.harm(m, dmg * (1 - 0.6 * max(0, near) / r), best[3] === 'weak' && !m.K.boss ? 'body' : best[3], p, c, 'blast', best[4]); } for (const d of this.shots) if (d.hp > 0 && !d.back && V.dist(d.pos, c) < r) this.breakShot(d, p); }
    breakShot(d, p) { d.gone = true; this.say('break', { p: d.pos, hue: d.hue, kind: d.kind, big: d.big }); if (p) { this.points(p, 25 + d.big * 40); this.addFury(p, 1.5); } }

    /* ---------------- you ---------------- */
    ray(p, dx = 0, dy = 0) { const c = this.cam, x = (p.x * 16 / 9 + dx) * this.fov, y = (p.y + dy) * this.fov; return V.norm(M.dir(c, [x, y, 1])); }
    /** What is under the sights? Straight hits first; then, with help, the nearest thing beside the line. */
    find(dir, help = 0, skip = null) {
      const o = this.pos; let hit = null, near = 1e9, close = null, best = 1; const test = (c, r, res) => { const q = V.sub(c, o), t = V.dot(q, dir); if (t < 0.2) return; const d2 = V.dot(q, q) - t * t, z = t - sqrt(max(0, r * r - d2)); if (d2 < r * r) { if (z < near) { near = z; hit = { ...res(), t: z }; } } else if (help) { const k = (sqrt(d2) - r) / (help * t + 0.05); if (k < best) { best = k; close = { ...res(), t, c }; } } };
      for (const d of this.shots) if (d.hp > 0 && !d.back) test(d.pos, d.r + 0.14 + 0.012 * V.dist(d.pos, o), () => ({ shot: d })); for (const c of this.crates) test(M.at(c.f === 'ride' ? this.ride : c.f, [c.x, c.y, c.z]), c.r, () => ({ crate: c }));
      for (const m of this.monsters) { if (m.dead || m === skip || m.gone) continue; if (m.tongue) test(m.tongue, 0.45, () => ({ m, tongue: true })); const q = m.K.big || 1; const w = this.at(m), far = V.dist([w[3], w[7], w[11]], o); if (V.dot(V.sub([w[3], w[7], w[11]], o), dir) < -20) continue; if (m.guard > 0) { test(M.at(w, [0, 1.35, 0.6]), 1.35 * m.scale, () => ({ m, h: ['chest', 0, 0, 'body'] })); continue; } this.joints(m); for (const h of m.K.hits) { if (m.a['off_' + h[4]]) continue; const weak = h[3] === 'weak' && (!m.K.boss || (m.open && m.open.has(h[4]))); test(M.at(m.world, m.pose.at(h[0], h[1])), h[2] * m.scale * (weak ? 1.12 : 1) - (weak ? 0 : 0.02), () => ({ m, h })); } }
      return hit || close;
    }
    shoot(p) {
      const G = GUNS[p.gun], rage = p.rage > 0, hot = p.hot ? 1.4 : 1, power = (rage ? 1.6 : 1) * hot; p.wait = G.every * (rage ? 0.7 : 1); if (!rage) p.ammo--; if (G.all && !rage) p.left--; p.shots++; p.heat = min(1, p.heat + 0.12); const ends = [], n = G.pellets || 1; let any = false;
      for (let i = 0; i < n; i++) {
        const w = G.spread + (G.bloom || 0) * p.heat, a = this.rnd() * 6.283, r = sqrt(this.rnd()) * w, dir = this.ray(p, r * WW.cos(a), r * sin(a)), hit = this.find(dir, 0.016 * this.assist * (G.assist || 1) * (n > 1 ? 0.3 : 1)); let end = V.mad(this.pos, dir, hit ? min(hit.t, 200) : 160); if (!hit && dir[1] < -0.01 && !this.def.sky) { const t = (this.pos[1] - this.ride[7]) / -dir[1]; if (t < 160) { end = V.mad(this.pos, dir, t); if (i < 4) this.say('dust', { p: end }); } }
        ends.push(end); if (!hit) continue; any = true;
        if (G.splash) { this.blast(end, G.splash.r, G.splash.d * power, p, null); if (hit.m && hit.h) this.harm(hit.m, G.dmg * power, hit.h[3], p, end, 'shot', hit.h[4]); if (hit.crate) this.open(hit.crate, p); continue; }
        if (hit.shot) { hit.shot.hp -= G.dmg * power; if (hit.shot.hp <= 0 && !hit.shot.gone) this.breakShot(hit.shot, p); else this.say('ping', { p: end }); } else if (hit.crate) this.open(hit.crate, p); else if (hit.tongue) { hit.m.tongueHp -= G.dmg * power; this.say('hit', { m: hit.m, p: end, d: G.dmg, sort: 'weak', player: p.i }); if (hit.m.tongueHp <= 0) WW.tongueOff(this, hit.m, p); }
        else { this.harm(hit.m, G.dmg * power, hit.h[3], p, end, G.jump ? 'zap' : 'shot', hit.h[4]); if (G.jump) { let from = hit.m, c = end; const did = new Set([from]); for (let j = 0; j < 3; j++) { let q = null, bd = 9; for (const m of this.monsters) if (!m.dead && !did.has(m) && m.st !== 'enter') { const s = this.spot(m, 'sac'), d = V.dist(s, c); if (d < bd) { bd = d; q = m; } } if (!q) break; const s = this.spot(q, 'sac'); this.say('arc', { a: c, b: s }); this.harm(q, G.dmg * 0.7 * power, 'body', p, s, 'zap'); did.add(q); c = s; } } }
      }
      if (G.splash && !any) this.blast(ends[0], G.splash.r, G.splash.d * power, p, null);
      this.say('fire', { gun: p.gun, player: p.i, ends, hit: any, hot: p.hot }); if (G.all && p.left <= 0) { p.gun = 'rifle'; p.ammo = GUNS.rifle.mag; p.hot = false; p.reload = 0; p.wait = 14; this.say('gun', { gun: 'rifle', player: p.i, empty: true }); }
    }
    open(c, p) { if (c.gone) return; c.gone = true; const g = c.gives, at = M.at(c.f === 'ride' ? this.ride : c.f, [c.x, c.y, c.z]); if (GUNS[g]) { p.gun = g; p.ammo = GUNS[g].mag; p.left = GUNS[g].all; p.reload = 0; p.hot = false; this.say('gun', { gun: g, player: p.i }); } else if (g === 'heal') { this.hp = min(this.hpMax, this.hp + 50); } else if (g === 'bomb') p.bombs = min(5, p.bombs + 2); this.points(p, 50); this.say('take', { gives: g, p: at, player: p.i }); }
    act(p, b) {
      p.x = clamp(b.x ?? p.x, -1.6, 1.6); p.y = clamp(b.y ?? p.y, -1, 1); const hit = (k) => b[k] && !p.was[k], G = GUNS[p.gun]; p.heat = max(0, p.heat - DT * 1.6); if (p.wait > 0) p.wait--; if (p.comboT > 0) { p.comboT -= DT * this.slow; if (p.comboT <= 0) p.combo = 0; }
      if (p.rage > 0) { p.rage -= DT; if (p.rage <= 0) { p.rage = 0; this.say('furyend', { player: p.i }); } } else if (hit('fury') && p.fury >= 100) { p.fury = 0; p.rage = 6.5; p.ammo = G.mag; p.reload = 0; this.say('fury', { player: p.i }); }
      if (b.guard && p.energy > 0 && !p.locked) { if (!p.up) this.say('guard', { player: p.i }); p.up++; p.energy = max(0, p.energy - 17 * DT); if (p.energy <= 0) { p.locked = true; this.say('drained', { player: p.i }); } p.down = 0; } else { if (p.up) this.say('unguard', { player: p.i }); p.up = 0; p.down += DT; if (p.down > 0.7) p.energy = min(100, p.energy + 26 * DT); if (!b.guard) p.locked = p.energy < 12; }
      if (p.reload > 0) { p.reload--; const u = 1 - p.reload / G.reload; if (hit('reload') && !p.tried && u > 0.08) { p.tried = true; if (u >= 0.42 && u <= 0.62) { p.reload = 0; p.ammo = G.all ? min(G.mag, p.left) : G.mag; p.hot = true; this.points(p, 30); this.say('hotload', { player: p.i }); } else this.say('fumble', { player: p.i }); } else if (!p.reload) { p.ammo = G.all ? min(G.mag, p.left) : G.mag; p.hot = false; this.say('loaded', { player: p.i }); } }
      else if ((hit('reload') && p.ammo < G.mag && !G.all) || (p.ammo <= 0 && !p.up)) { p.reload = G.reload; p.tried = false; p.hot = false; this.say('reload', { player: p.i }); }
      if (hit('bomb') && p.bombs > 0 && !p.up) { p.bombs--; const dir = this.ray(p), h = this.find(dir, 0.05); let t = h ? h.t : 45; if (!h && dir[1] < -0.02) t = min(t, (this.pos[1] - this.ride[7]) / -dir[1]); this.bombs.push({ a: V.add(this.pos, M.dir(this.cam, [p.i ? 0.4 : -0.4, -0.5, 0.6])), m: h && h.m, b: V.mad(this.pos, dir, min(t, 60)), k: 0, T: 0.35 + min(t, 60) / 70, p: p.i, pos: this.pos }); this.say('throw', { player: p.i }); }
      if (b.fire && !p.up && p.reload <= 0 && p.wait <= 0 && p.ammo > 0) this.shoot(p); p.was = { reload: b.reload, bomb: b.bomb, fury: b.fury };
    }

    step(inputs) {
      this.tick++; this.time += DT; if (this.done) { this.travel(); return; } if (this.out) return;
      const rage = this.players.some((p) => p.rage > 0); this.slow += ((rage ? 0.45 : this.boss && this.boss.dead ? 0.35 : 1) - this.slow) * 0.12; const dt = DT * this.slow; this.shake = max(0, this.shake - DT * 1.8); this.calm += DT; if (this.calm > 4 && this.hp < this.hpMax) { const top = Math.ceil(this.hp / 25 - 1e-6) * 25; this.hp = min(top, this.hp + 9 * DT); }
      this.direct(); if (this.done) return; this.travel(); for (const m of this.monsters) this.think(m, dt); if (this.boss) WW.bossThink(this, this.boss, dt); this.flyShots(dt); this.players.forEach((p, i) => this.act(p, inputs[i] || {}));
      for (const c of this.crates) { c.t += dt; if (c.t > c.life) c.gone = true; }
      for (const b of this.bombs) { b.k += DT / b.T; const to = b.m && !b.m.dead ? this.spot(b.m, 'sac') : b.b; b.pos = V.mad(V.lerp(b.a, to, clamp(b.k)), [0, 1, 0], 3 * bump(b.k)); if (b.k >= 1) { b.gone = true; this.blast(b.pos, 7, 190, this.players[b.p], null); } }
      this.bombs = this.bombs.filter((b) => !b.gone); this.crates = this.crates.filter((c) => !c.gone); this.monsters = this.monsters.filter((m) => !(m.gone || (m.dead && m.k > (m.K.boss ? 9 : 0.9))));
    }
    /** Everything that matters as one number, to check that the same buttons give the same game. */
    hash() { let h = 2166136261; const add = (v) => { h = Math.imul(h ^ (Math.round(v * 1000) | 0), 16777619) >>> 0; }; [this.tick, this.s, this.hp, this.beat, this.monsters.length, this.shots.length].forEach(add); for (const m of this.monsters) [m.x, m.y, m.z, m.hp, m.yaw].forEach(add); for (const p of this.players) [p.x, p.y, p.ammo, p.score, p.energy, p.fury].forEach(add); return h; }
    /** Stars: finish, finish without a continue, and a score to beat. */
    stars() { const score = this.players.reduce((n, p) => n + p.score, 0); return [this.done === 'win', this.done === 'win' && !this.continues, this.done === 'win' && score >= this.def.par * (this.players.length > 1 ? 1.4 : 1)]; }
  }
  WW.Game = Game;
})(globalThis.WW);
