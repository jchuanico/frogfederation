/* War of the Warts: skeletons. Each monster is a list of joints; a pose turns and moves them. The rules use the same
 * joints to know where a shot lands, so what you see is what you can hit. No drawing here.
 * Resting pose: monsters stand on y = 0 and face along +z. L is at +x, R at -x. */
'use strict';
(function (WW) {
  const { M, sin, cos, ease, clamp } = WW;
  const flip = (p) => [-p[0], p[1], p[2]];

  /** A frog's body from a few places. The clay in bodies.js is laid along the same places. */
  function frogBones(A) {
    const b = [['root', null, [0, 0, 0]], ['hips', 'root', A.hips], ['chest', 'hips', A.chest], ['head', 'chest', A.neck], ['jaw', 'head', A.jaw], ['sac', 'chest', A.sac]];
    for (const [s, f] of [['L', (p) => p], ['R', flip]]) b.push(['thigh' + s, 'hips', f(A.hip)], ['shin' + s, 'thigh' + s, f(A.knee)], ['foot' + s, 'shin' + s, f(A.ankle)], ['arm' + s, 'chest', f(A.shoulder)], ['fore' + s, 'arm' + s, f(A.elbow)], ['hand' + s, 'fore' + s, f(A.wrist)]);
    return b;
  }
  class Rig {
    constructor(bones) { this.names = bones.map((b) => b[0]); this.id = Object.fromEntries(this.names.map((n, i) => [n, i])); this.up = bones.map((b) => (b[1] === null ? -1 : this.id[b[1]])); this.at = bones.map((b) => b[2]); this.n = bones.length; }
    pose() { return new Pose(this); }
  }
  class Pose {
    constructor(rig) { this.rig = rig; this.v = new Float64Array(rig.n * 7); this.m = new Array(rig.n); this.clear(); }
    clear() { this.v.fill(0); for (let i = 6; i < this.v.length; i += 7) this.v[i] = 1; return this; }
    /** Turn a joint: x nods up, y turns right, z rolls. Adds to what is there. */
    r(n, x, y = 0, z = 0) { const i = this.rig.id[n] * 7; this.v[i] += x; this.v[i + 1] += y; this.v[i + 2] += z; return this; }
    /** The same on both sides, mirrored. */
    rr(n, x, y = 0, z = 0) { return this.r(n + 'L', x, y, z).r(n + 'R', x, -y, -z); }
    t(n, x, y, z) { const i = this.rig.id[n] * 7; this.v[i + 3] += x; this.v[i + 4] += y; this.v[i + 5] += z; return this; }
    s(n, k) { this.v[this.rig.id[n] * 7 + 6] *= k; return this; }
    solve() { const { rig, v, m } = this; for (let i = 0; i < rig.n; i++) { const o = i * 7, u = rig.up[i], a = rig.at[i], b = u < 0 ? [0, 0, 0] : rig.at[u], l = M.make(a[0] - b[0] + v[o + 3], a[1] - b[1] + v[o + 4], a[2] - b[2] + v[o + 5], v[o + 1], v[o], v[o + 2], v[o + 6]); m[i] = u < 0 ? l : M.mul(m[u], l); } return this; }
    /** A point fixed to a joint, given where it is in the resting pose. */
    at(n, p) { const i = typeof n === 'number' ? n : this.rig.id[n], a = this.rig.at[i]; return M.at(this.m[i], [p[0] - a[0], p[1] - a[1], p[2] - a[2]]); }
    /** For drawing: from the resting pose to now, 12 numbers per joint. */
    skin(out = new Float32Array(this.rig.n * 12)) { for (let i = 0; i < this.rig.n; i++) { const m = this.m[i], a = this.rig.at[i], o = i * 12; for (let r = 0; r < 12; r += 4) { out[o + r] = m[r]; out[o + r + 1] = m[r + 1]; out[o + r + 2] = m[r + 2]; out[o + r + 3] = m[r + 3] - m[r] * a[0] - m[r + 1] * a[1] - m[r + 2] * a[2]; } } return out; }
  }

  /** How a frog-shaped monster moves. a holds what it is doing, each from 0 to 1: crouch, air (stretched out in a jump), charge (throat full),
   *  open (mouth), arms (raised), swing (strike), lean, walk (step count), stride, flinch, t (seconds, for breathing). */
  function frogPose(p, a, big = 1) {
    const t = a.t || 0, br = sin(t * 2.1 / big), c = a.crouch || 0, air = a.air || 0, ch = a.charge || 0, fl = a.flinch || 0, st = a.stride || 0, w = (a.walk || 0), arms = a.arms || 0, sw = a.swing || 0, hy = p.rig.at[1][1];
    p.t('hips', 0, -hy * 0.26 * c + hy * 0.12 * air + hy * 0.012 * br, -fl * 0.18 * big + (a.lunge || 0)); p.r('hips', -0.22 * c + 0.25 * air + (a.lean || 0) + fl * 0.3, 0, st * sin(w * 6.283) * 0.07);
    p.r('chest', 0.02 * br - 0.1 * c + 0.12 * ch + fl * 0.35, st * sin(w * 6.283) * 0.12 + sw * 0.5, 0); p.r('head', 0.16 * c - 0.1 * air - 0.02 * br + 0.22 * ch + fl * 0.35 + (a.nod || 0), (a.look || 0), (a.tilt || 0) + 0.04 * sin(t * 1.3));
    p.r('jaw', 0.2 - 0.55 * (a.open || 0) - 0.03 * br, 0, 0); /* sculpted half open */ p.s('sac', 1 + 0.05 * br + (big > 2 ? 0.34 : 0.85) * ch); p.t('sac', 0, -0.03 * ch * big, 0.05 * ch * big);
    p.rr('thigh', -0.55 * c * 0.5 - 1.15 * air, 0, 0); p.rr('shin', 0.75 * c * 0.4 + 1.7 * air, 0, 0); p.rr('foot', -0.3 * c * 0.4 - 1.2 * air, 0, 0);
    const s1 = sin(w * 6.283), s2 = -s1; p.r('thighL', st * s1 * 0.5); p.r('shinL', st * Math.max(0, -s1) * -0.4); p.r('thighR', st * s2 * 0.5); p.r('shinR', st * Math.max(0, -s2) * -0.4);
    p.rr('arm', 0.05 * br + 1.9 * arms + 0.5 * air - 0.2 * c, 0, 0.28 * arms + 0.35 * air); p.rr('fore', 0.35 * arms + 0.4 * air + 0.2 * c, 0, 0); p.r('armL', st * s2 * 0.4); p.r('armR', st * s1 * 0.4 + sw * 1.9); p.r('foreR', sw * 0.5);
  }
  WW.Rigs = { frogBones, frogPose, Rig, Pose, flip };
})(globalThis.WW);
