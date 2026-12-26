/* War of the Warts: sparks, slime, fire, smoke, and lights that fade. Only for the eye: the rules never look in here. */
'use strict';
(function (WW) {
  const { V, clamp, lerp } = WW, { random, sin, cos, min, max, PI, sqrt } = Math, R = (a, b) => a + (b - a) * random();
  const GLOW = 0, STREAK = 1, SMOKE = 2, DROP = 3, RING = 4, FLASH = 5, RAIN = 6, FIRE = 7, MIST = 8;
  class Fx {
    constructor() { this.list = []; this.flashes = []; this.lines = []; this.max = 1500; this.drift = [0, 0, 0]; this.ground = 0; this.wet = false; }
    clear() { this.list.length = 0; this.flashes.length = 0; this.lines.length = 0; }
    add(kind, p, v, o) { if (this.list.length >= this.max) this.list.splice(0, 60); this.list.push({ kind, x: p[0], y: p[1], z: p[2], vx: v[0], vy: v[1], vz: v[2], t: 0, life: 1, s0: 0.1, s1: 0.1, c: [1, 1, 1], a: 1, rot: random() * 6, spin: 0, seed: random(), g: 0, drag: 0, soft: 0.5, ...o }); }
    light(p, r, c, life = 0.2) { if (this.flashes.length < 24) this.flashes.push({ p, r, c, t: 0, life }); }
    /** A line of light from a to b. */
    line(a, b, c, w = 0.03, life = 0.07, kind = 'shot') { if (this.lines.length < 90) this.lines.push({ a, b, c, w, life, t: 0, kind, seed: random() }); }
    ball() { const u = R(-1, 1), a = R(0, 2 * PI), s = sqrt(1 - u * u); return [s * cos(a), u, s * sin(a)]; }
    burst(n, p, speed, o, up = 0) { for (let i = 0; i < n; i++) { const d = this.ball(), s = speed * R(0.3, 1); this.add(o.kind, p, [d[0] * s + this.drift[0], d[1] * s + up + this.drift[1], d[2] * s + this.drift[2]], { ...o, life: o.life * R(0.6, 1.2), s0: o.s0 * R(0.6, 1.4), s1: (o.s1 ?? o.s0) * R(0.7, 1.3) }); } }
    sparks(p, n, c, speed = 9, life = 0.45) { this.burst(n, p, speed, { kind: STREAK, c, s0: 0.022, s1: 0.004, life, g: 14, drag: 1.2, long: 0.035 }, 2); }
    slime(p, n, c, speed = 6, size = 0.09, life = 0.9) { this.burst(n, p, speed, { kind: DROP, c: [c[0] * 0.5 + 0.03, c[1] * 0.5 + 0.03, c[2] * 0.5 + 0.03], s0: size, s1: size * 0.5, life, g: 15, drag: 0.4, soft: 0.05 }, 3.4); }
    ring(p, r, c, life = 0.35, flat = false, r0 = 0.1) { this.add(RING, p, this.drift, { s0: r * r0, s1: r, c, life, flat: flat ? 1 : 0, soft: 0.6 }); }
    puff(p, n, size, c = [0.5, 0.5, 0.5], a = 0.5, life = 1.6, speed = 1.6) { this.burst(n, p, speed, { kind: SMOKE, c, s0: size * 0.5, s1: size * 1.7, a, life, drag: 1.4, g: -0.9, spin: R(-0.5, 0.5), soft: 0.8 }, 0.5); }
    glow(p, s, c, life = 0.2) { this.add(GLOW, p, this.drift, { s0: s, s1: s * 1.35, c, life }); }
    splash(p, k = 1) { for (let i = 0; i < 16 * k; i++) { const a = R(0, 6.28), s = R(0.6, 2.6) * k; this.add(DROP, p, [cos(a) * s, R(3, 8) * sqrt(k), sin(a) * s], { c: [0.55, 0.72, 0.75], s0: R(0.03, 0.09) * sqrt(k), s1: 0.02, life: R(0.5, 1.1), g: 13, soft: 0.05 }); } this.burst(5 * k, p, 2.4 * k, { kind: MIST, c: [0.8, 0.9, 0.95], s0: 0.7 * k, s1: 1.9 * k, a: 0.4, life: 1.1, drag: 1.5, soft: 0.8 }, 2.4); this.ring([p[0], p[1] + 0.05, p[2]], 2.4 * k, [0.5, 0.7, 0.8], 0.7, true); }
    blast(p, r = 5, c = [1, 0.55, 0.18], own = false) {
      const k = r / 6, far = this.eye ? V.dist(p, this.eye) : 20, near = clamp(far / 11, 0.12, 1); this.light(p, r * 5, V.mul(c, 95 * near * near), 0.5); this.glow(p, r * 1.1 * near, V.mul(c, 5 * near), 0.16); this.burst(near < 0.5 ? 5 : 13, p, 5.5 * k, { kind: FIRE, c: V.mul([c[0] * 1.1, c[1] * 1.25, c[2] * 1.5], 3.4), s0: 1.5 * k, s1: 2.7 * k, life: 0.62, drag: 2.6, soft: 0.9, spin: R(-1, 1) }, 1.6);
      this.burst(near < 0.5 ? 3 : 9, p, 4 * k, { kind: SMOKE, c: [0.2, 0.19, 0.19], s0: 1.4 * k, s1: 4 * k, a: 0.62 * near, life: 2.1, drag: 1.7, g: -1.2, soft: 1.2, late: 0.12 }, 1.8); this.sparks(p, 26, V.mul(c, 9), 17 * sqrt(k), 0.7); this.ring(p, r * 1.05, V.mul(c, 2.6), 0.32); if (p[1] - this.ground < 4) this.ring([p[0], this.ground + 0.1, p[2]], r * 1.4, V.mul(c, 1.2), 0.45, true);
    }
    step(dt) {
      let n = 0; const L = this.list; for (const p of L) { p.t += dt; if (p.t >= p.life) continue; const d = max(0, 1 - p.drag * dt); p.vx = this.drift[0] + (p.vx - this.drift[0]) * d; p.vz = this.drift[2] + (p.vz - this.drift[2]) * d; p.vy = p.vy * d - p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; p.rot += p.spin * dt; if (p.kind === DROP && p.y < this.ground + 0.03 && p.vy < 0) { p.vx = p.vz = p.vy = 0; p.g = 0; p.y = this.ground + 0.03; p.rot = 0; p.flat = 1; p.s0 = p.s1 = max(p.s0, p.s1) * 1.6; } L[n++] = p; } L.length = n;
      n = 0; for (const f of this.flashes) { f.t += dt; if (f.t < f.life) this.flashes[n++] = f; } this.flashes.length = n; n = 0; for (const f of this.lines) { f.t += dt; if (f.t < f.life) this.lines[n++] = f; } this.lines.length = n;
    }
    draw(G) {
      for (const f of this.flashes) { const k = (1 - f.t / f.life) ** 2; G.light(f.p[0], f.p[1], f.p[2], f.r, f.c, k); }
      for (const f of this.lines) { const k = 1 - f.t / f.life, c = f.c; if (f.kind === 'zap') { let p = f.a; for (let i = 1; i <= 9; i++) { const u = i / 9, w = i < 9 ? 0.06 + 0.02 * V.dist(f.a, f.b) : 0, q = V.add(V.lerp(f.a, f.b, u), [R(-w, w), R(-w, w), R(-w, w)]); this.bar(G, p, q, f.w * R(0.6, 1.4), c, k); p = q; } } else { const len = V.dist(f.a, f.b), run = min(1, f.t / f.life * 1.4 + 0.25), tail = max(0, run - max(0.3, 9 / (len + 1))); this.bar(G, V.lerp(f.a, f.b, tail), V.lerp(f.a, f.b, run), f.w, c, 0.4 + 0.6 * k); } }
      for (const p of this.list) { const u = p.t / p.life; if (p.late && u < p.late) continue; const s = lerp(p.s0, p.s1, p.kind === RING || p.kind === SMOKE || p.kind === FIRE ? 1 - (1 - u) ** 2.2 : u), a = p.a * (p.kind === SMOKE || p.kind === MIST ? min(1, u * 8) * (1 - u) : p.kind === DROP ? min(1, (1 - u) * 4) : p.kind === FIRE ? (1 - u) ** 0.8 : 1 - u); const l = p.long || 0; G.spark(p.x, p.y, p.z, s, p.c[0], p.c[1], p.c[2], a, p.kind, p.rot, p.seed, p.soft, p.vx * l, p.vy * l, p.vz * l, p.flat || 0); }
    }
    bar(G, a, b, w, c, k) { const h = V.mul(V.sub(b, a), 0.5), m = V.add(a, h); G.spark(m[0], m[1], m[2], w, c[0], c[1], c[2], k, STREAK, 0, 0, 0.1, h[0], h[1], h[2]); }
  }
  Object.assign(Fx, { GLOW, STREAK, SMOKE, DROP, RING, FLASH, RAIN, FIRE, MIST }); WW.Fx = Fx;
})(globalThis.WW);
