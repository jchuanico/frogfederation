/* One Piece Frog Style — how a body moves.
 *
 * The characters' drawings and key poses live elsewhere (draw.js, characters.js). This file gives
 * them weight in between:
 *   - blending   every change of pose carries the old movement over and lets it die away, so a
 *                fighter flows from one move into the next instead of jumping
 *   - springs    head, back and arms hang on springs: they lag when he runs off, whip when he is
 *                hit, and give when he lands
 *   - tumbling   a launched body turns about its middle, driven by where it was hit
 *   - squash     a touch of squash and stretch on landings, jumps and blows
 *   - aiming     blows reach down for small or crouching opponents
 */
'use strict';
(function (OP) {
  const { DT, clamp, wrapDeg } = OP;
  const Dr = OP.Draw;

  // How fast heavy and light bodies are moved by the same blow. Real life says 1/mass, which would
  // send little Chopper off the ship at every tap; the 0.6 keeps "heavier flies less" but playable.
  const massK = (def) => Math.pow(OP.REF_MASS / def.mass, 0.6);

  const LIMBS = ['aF1', 'aF2', 'aB1', 'aB2', 'lF1', 'lF2', 'lB1', 'lB2', 'swF', 'swB', 'staff'];
  const ANGLES = ['lean', 'head'].concat(LIMBS);
  const LENGTHS = ['hipH', 'hx'];

  function spring(k, zeta) { return { x: 0, v: 0, k, c: 2 * zeta * Math.sqrt(k) }; }
  function tick(s, force) { s.v += (-s.k * s.x - s.c * s.v + (force || 0)) * DT; s.x += s.v * DT; }

  function make() {
    return {
      off: null, decay: 0.7, key: '', shown: null,
      lean: spring(260, 0.42), head: spring(330, 0.32), arm: spring(210, 0.3), hip: spring(420, 0.5), sq: spring(620, 0.34),
      pvx: 0,
    };
  }

  // Turn the whole figure by `deg` about its hips (positive = forward).
  function rotate(P, deg) {
    if (!deg) return P;
    const o = Object.assign({}, P);
    o.lean += deg;
    for (const k of LIMBS) if (o[k] != null) o[k] -= deg;
    return o;
  }

  // A change of pose: remember the difference between what was on screen and the new pose, and let
  // that difference shrink. `decay` is what is left of it after each frame.
  function blend(B, P, key, decay) {
    if (B.shown && key !== B.key) {
      const off = {};
      for (const k of ANGLES) if (P[k] != null && B.shown[k] != null) off[k] = wrapDeg(B.shown[k] - P[k]);
      for (const k of LENGTHS) off[k] = B.shown[k] - P[k];
      B.off = off; B.decay = decay;
    }
    B.key = key;
    if (B.off) {
      const o = Object.assign({}, P); let big = 0;
      for (const k in B.off) {
        B.off[k] *= B.decay;
        if (o[k] != null) o[k] += B.off[k];
        big = Math.max(big, Math.abs(B.off[k]) * (k === 'hipH' || k === 'hx' ? 200 : 1));
      }
      if (big < 0.4) B.off = null;
      P = o;
    }
    B.shown = P;
    return P;
  }

  // Springs: driven by the change of speed, plus the kicks other code gives them.
  function sway(f, B, P, amount) {
    const acc = clamp((f.vx - B.pvx) / DT * f.facing, -160, 160); B.pvx = f.vx;
    tick(B.lean, -acc * 7); tick(B.head, -acc * 5 - B.lean.v * 2.2); tick(B.arm, -acc * 12 - B.lean.v * 3 - (f.air ? f.vy * 26 : 0));
    tick(B.hip, 0); tick(B.sq, 0);
    if (!amount) return P;
    const o = Object.assign({}, P), a = amount;
    o.lean += clamp(B.lean.x, -30, 20) * a;
    o.head += clamp(B.head.x, -42, 26) * a;
    const arm = clamp(B.arm.x, -55, 55) * a;
    o.aF1 += arm * 0.6; o.aF2 += arm; o.aB1 += arm * 0.5; o.aB2 += arm * 0.9;
    o.hipH += clamp(B.hip.x, -0.14, 0.05) * a;
    return o;
  }

  // Which limb delivers a blow, and where it starts from.
  function striker(f, mv) {
    const b = mv.box; if (!b) return null;
    if (b.custom === 'gatling') return ['aF1', 'aF2', 'sh', ['aB1', 'aB2']];
    if (b.sword) return b.sword === 'both' ? ['aF1', 'aF2', 'sh', ['aB1', 'aB2', 'swF', 'swB']] : ['a' + b.sword + '1', 'a' + b.sword + '2', 'sh', ['sw' + b.sword]];
    if (b.staff) { const h = f.def.staffHand || 'F'; return ['a' + h + '1', 'a' + h + '2', 'sh', ['staff']]; }
    const seg = b.seg || (b.segs && b.segs[0]); if (!seg) return null;
    const t = seg[1];
    if (t[0] === 'h' && t[1] === 'a') return ['a' + t[2] + '1', 'a' + t[2] + '2', 'sh', b.segs && b.segs[1] && b.segs[1][1] === 'haB' ? ['aB1', 'aB2'] : []];
    if (t[0] === 'f') return ['l' + t[2] + '1', 'l' + t[2] + '2', 'hip', []];
    return null;
  }

  // How far (degrees) a blow has to dip to land on the chest of someone small or crouching.
  function aimDrop(f, mv, opp) {
    if (!opp || !opp.J || f.air || mv.air || mv.launch || mv.guard === 'low' || mv.passThrough || opp.air) return 0;
    if (mv.proj && !mv.box) return 0;
    const st = striker(f, mv); if (!st || !f.J) return 0;
    const top = opp.y + opp.J.head[1] + opp.J.D.headR, from = f.y + f.J[st[2]][1];
    const strike = mv.keys.find((k) => k.f >= mv.startup) || mv.keys[mv.keys.length - 1];
    const a0 = Dr.solve(strike.p, f.def.stance)[st[1]]; if (a0 == null) return 0;
    const dx = Math.max(0.35, Math.abs(opp.x - f.x) - 0.1);
    const H = f.def.height, len = Math.min(dx, 0.34 * H + (mv.stretch ? mv.stretch.len : 0));
    const at = from + Math.sin((a0 - 90) * Math.PI / 180) * len; // height the blow passes at
    if (at < top - 0.16) return 0;
    const want = Math.atan2(top - Math.min(0.32, opp.def.height * 0.3) - from, dx) * 180 / Math.PI + 90;
    return clamp(a0 - want, 0, 62);
  }
  function aim(f, P, mv, t) {
    const d = f.aimDeg; if (!d) return P;
    const a = mv.startup - 4, b = mv.startup, c = mv.startup + mv.active, e = c + 10;
    const w = t < a ? 0 : t < b ? (t - a) / (b - a) : t < c ? 1 : t < e ? 1 - (t - c) / (e - c) : 0;
    if (!w) return P;
    const st = striker(f, mv), o = Object.assign({}, P);
    o[st[0]] -= d * w * 0.8; o[st[1]] -= d * w; for (const k of st[3]) if (o[k] != null) o[k] -= d * w;
    if (st[2] === 'sh') { o.lean += Math.min(14, d * 0.3) * w; o.hipH -= Math.min(0.05, d * 0.001) * w; }
    return o;
  }

  // Nothing sinks into the planks: lift the hips by whatever is missing. y: height of the feet line.
  // Arms lie down on the deck instead of going through it.
  function layArms(def, P, J, st, y) {
    let Q = null; const flat = (a, drop, len) => { // the angle nearest to a at which this bone stays above the deck
      const most = Math.max(0, drop) / len, w = ((a % 360) + 540) % 360 - 180; if (Math.cos(w * Math.PI / 180) <= most) return a;
      return a + (Math.acos(most) * 180 / Math.PI) * (w < 0 ? -1 : 1) - w;
    };
    for (const s of ['F', 'B']) {
      const r = 0.025 * J.D.H; if (Math.min(J['el' + s][1], J['ha' + s][1]) + y >= -0.01) continue;
      const a1 = flat(P['a' + s + '1'], J.sh[1] + y - r, J.D.ua), el = J.sh[1] + OP.limbDir(a1)[1] * J.D.ua, a2 = flat(P['a' + s + '2'], el + y - r, J.D.fa);
      Q = Q || Object.assign({}, P); Q['a' + s + '1'] = a1; Q['a' + s + '2'] = a2;
    }
    return Q ? Dr.joints(def, Q, st) : null;
  }
  function grounded(def, P, J, st, y) {
    let low = Math.min(J.ftF[1], J.ftB[1], J.knF[1], J.knB[1]) - 0.012;
    if (Math.abs(P.lean) > 45) low = Math.min(low, J.neck[1] - 0.05 * J.D.H, J.head[1] - J.D.headR * 0.8);
    low += y || 0;
    if (low >= 0) return null;
    return Dr.joints(def, Object.assign({}, P, { hipH: P.hipH - low / def.height }), st);
  }

  // Kicks to the springs.
  // kind: where the blow landed ('high' snaps the head back, 'body' folds him up, 'low' takes the legs away);
  // back: +1 when it came from the front, -1 from behind; s: strength 0.5 (tap) .. 3 (hyper)
  function jolt(f, kind, back, s) {
    const B = f.body;
    if (kind === 'high') { B.head.v -= 620 * s * back; B.lean.v -= 230 * s * back; B.arm.v += 420 * s; }
    else if (kind === 'low') { B.lean.v += 260 * s; B.head.v += 260 * s; B.hip.v -= 0.7 * s; B.arm.v -= 300 * s; }
    else { B.lean.v += 190 * s * back; B.head.v += 330 * s * back; B.hip.v -= 0.4 * s; B.arm.v += 520 * s * back; }
    B.sq.v -= 1.1 * s;
  }

  OP.Body = { massK, make, rotate, blend, sway, aim, aimDrop, grounded, layArms, jolt, striker };
})(window.OP);
