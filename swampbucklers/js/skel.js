/* Swampbucklers — the skeleton. A pose is a handful of angles; from it come the places of every joint.
 * The rules use these joints to know where a kick lands, and the 3D models hang on the same joints: what you see is what hits. */
'use strict';
(function (SB) {
  const { limbDir, upDir, limbAngle, clamp } = SB, THIGH = 0.235, SHIN = 0.225;
  /** How long the parts of a body are, in metres. Legs are the same share of the height for everyone. */
  function dims(def) { const H = def.height, p = def.props || {}; return { H, thigh: THIGH * H, shin: SHIN * H, torso: (p.torso ?? 0.25) * H, neck: 0.02 * H, headR: (p.head ?? 0.135) * H, ua: (p.ua ?? 0.155) * H, fa: (p.fa ?? 0.15) * H, foot: 0.1 * H }; }

  const STANCE = { lean: 8, head: -4, aF1: 30, aF2: 125, aB1: 10, aB2: 110, fF: [0.15, 0], fB: [-0.13, 0], hipH: 0.4, hx: 0 };
  /** A leg that reaches for a place: the angles of thigh and shin, knee forward. */
  function reach(hx, hy, tx, ty, l1, l2) {
    let dx = tx - hx, dy = ty - hy, d = Math.hypot(dx, dy); const far = l1 + l2 - 1e-4, near = Math.abs(l1 - l2) + 1e-4; if (d > far) { dx *= far / d; dy *= far / d; d = far; } if (d < near) d = near;
    const t = limbAngle(dx, dy) + Math.acos(clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1)) * 180 / Math.PI, k = limbDir(t); return [t, limbAngle(dx - k[0] * l1, dy - k[1] * l1)];
  }
  /** A pose may leave things out: they come from the fighter's stance. Feet given as places become leg angles. */
  const kept = new WeakMap();
  function solve(p, base = STANCE) {
    let c = kept.get(base); if (!c) kept.set(base, c = new WeakMap()); let o = c.get(p); if (o) return o; const q = { ...base, ...p }; o = { ...q };
    for (const s of ['F', 'B']) { const a = 'l' + s + '1', b = 'l' + s + '2'; if (p[a] != null) { o[a] = p[a]; o[b] = p[b]; } else if (q['f' + s]) [o[a], o[b]] = reach(q.hx, q.hipH, q['f' + s][0], q['f' + s][1], THIGH, SHIN); }
    delete o.fF; delete o.fB; c.set(p, o); return o;
  }
  const ANG = ['lean', 'head', 'aF1', 'aF2', 'aB1', 'aB2', 'lF1', 'lF2', 'lB1', 'lB2', 'hipH', 'hx', 'wF', 'wB', 'tw'];
  function mix(a, b, t) { const o = { ...(t < 0.5 ? a : b) }; for (const k of ANG) if (a[k] != null && b[k] != null) o[k] = a[k] + (b[k] - a[k]) * t; return o; }
  /** Where a move is at frame t: keys are [{ f: frame, p: pose, e: how it speeds up }]. */
  function sample(keys, t, base) {
    if (t <= keys[0].f) return solve(keys[0].p, base);
    for (let i = 1; i < keys.length; i++) if (t <= keys[i].f) { const a = keys[i - 1], b = keys[i], k = (t - a.f) / Math.max(1, b.f - a.f); return mix(solve(a.p, base), solve(b.p, base), b.e ? SB.ease[b.e](k) : k); }
    return solve(keys[keys.length - 1].p, base);
  }
  /** From angles to places: [forward, up] from the spot on the floor under the hip. */
  function joints(def, P) {
    const D = dims(def), H = D.H, hip = [P.hx * H, P.hipH * H], u = upDir(P.lean), up = (k) => [hip[0] + u[0] * D.torso * k, hip[1] + u[1] * D.torso * k], neck = up(1), sh = up(0.86), hd = P.lean + P.head, hu = upDir(hd), n = D.neck + D.headR * 0.86, head = [neck[0] + hu[0] * n, neck[1] + hu[1] * n];
    const two = (o, a, b, l1, l2) => { const p = limbDir(a), q = limbDir(b), m = [o[0] + p[0] * l1, o[1] + p[1] * l1]; return [m, [m[0] + q[0] * l2, m[1] + q[1] * l2]]; };
    const [elF, haF] = two(sh, P.aF1, P.aF2, D.ua, D.fa), [elB, haB] = two(sh, P.aB1, P.aB2, D.ua, D.fa), [knF, ftF] = two(hip, P.lF1, P.lF2, D.thigh, D.shin), [knB, ftB] = two(hip, P.lB1, P.lB2, D.thigh, D.shin);
    const mouth = [head[0] + hu[1] * D.headR * 0.9 - hu[0] * D.headR * 0.22, head[1] - hu[0] * D.headR * 0.9 - hu[1] * D.headR * 0.22];
    return { D, hip, neck, sh, head, hd, u, elF, haF, elB, haB, knF, ftF, knB, ftB, mouth, P };
  }
  /** Bends a joint so that the end of the limb is at the place given (as near as it gets). */
  function bend(o, end, l1, l2, back) { let dx = end[0] - o[0], dy = end[1] - o[1], d = Math.hypot(dx, dy) || 1e-6; const e = clamp(d, Math.abs(l1 - l2) + 1e-3, l1 + l2 - 1e-3); dx *= e / d; dy *= e / d; d = e; const a = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - a * a)) * (back ? -1 : 1); return [[o[0] + dx * a / d + dy * h / d, o[1] + dy * a / d - dx * h / d], [o[0] + dx, o[1] + dy]]; }
  SB.Skel = { dims, solve, mix, sample, joints, bend, STANCE };
})(globalThis.SB);
