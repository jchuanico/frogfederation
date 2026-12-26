/* War of the Warts: who is who. Numbers, skeletons and the places where a shot counts.
 * hits: [joint, place in the resting pose, radius, sort, name]. Sorts: body, head, weak (glows, hurts most), shell (hardly hurts).
 * A weak place of a boss only counts while it is open (see bosses.js). */
'use strict';
(function (WW) {
  const { sin, cos, clamp } = WW, { frogBones, frogPose, Rig, flip } = WW.Rigs;
  const FROG = { hips: [0, 0.95, -0.25], chest: [0, 1.4, 0], neck: [0, 1.72, 0.22], jaw: [0, 1.66, 0.3], sac: [0, 1.24, 0.52], sacSize: 0.27, headSize: 0.62, hip: [0.36, 0.95, -0.28], knee: [0.86, 0.86, 0.3], ankle: [0.76, 0.24, -0.22], toe: 0.62, shoulder: [0.56, 1.52, 0.05], elbow: [0.98, 1.06, 0.02], wrist: [0.94, 0.62, 0.42] };
  const size = (k, o = {}, A = FROG) => { const r = {}; for (const q in A) r[q] = Array.isArray(A[q]) ? A[q].map((v) => v * k) : A[q] * k; return Object.assign(r, o); };
  const both = (joint, p, ...r) => [[joint + 'L', p, ...r], [joint + 'R', flip(p), ...r]];
  /** The usual places on a frog's body. */
  const frogHits = (A, k, sac = 'weak') => [['chest', [0, A.chest[1] - 0.15 * k, A.chest[2]], 0.62 * k, 'body'], ['hips', A.hips, 0.52 * k, 'body'], ['head', [0, A.neck[1] + 0.12 * k, A.neck[2] + 0.3 * k], A.headSize * 0.95, 'head'], ['sac', A.sac, A.sacSize * 1.15, sac, 'sac'], ...both('fore', A.elbow, 0.24 * k, 'body'), ...both('shin', A.knee, 0.3 * k, 'body')];
  const kind = (name, o) => ({ name, scale: o.boss ? 1 : o.mini ? 1.15 : 1.42, detail: 1, speed: 1, score: 100, pose: (p, a) => frogPose(p, a, o.big || 1), extra: [], ...o, rig: new Rig([...(o.A ? frogBones(o.A) : []), ...(o.bones || [])]) });
  const wingBones = (k, y, z) => ['L', 'R'].flatMap((s) => { const f = s === 'L' ? 1 : -1; return [['wing' + s, 'chest', [0.3 * k * f, y, z]], ['tip' + s, 'wing' + s, [1.5 * k * f, y + 0.25 * k, z - 0.1 * k]]]; });
  const flap = (p, a, w = 1) => { const t = a.wing || 0, up = sin(t), g = 1 - (a.fold || 0); p.rr('wing', 0.1 * g, 0.75 * (a.fold || 0) * w, (0.75 * up + 0.15) * g * w); p.rr('tip', 0, 0.3 * (a.fold || 0) * w, 0.55 * sin(t - 1.1) * g * w); };

  const small = size(0.55, { headSize: 0.46, sacSize: 0.1 }), spit = size(1, { sacSize: 0.32 }), wide = size(1.18, { headSize: 0.6, sacSize: 0.26 }), air = size(0.62, { headSize: 0.46, sacSize: 0.15 }), lick = size(0.95, { headSize: 0.66, sacSize: 0.2 }), fat = size(0.9, { headSize: 0.5, sacSize: 0.34 }), brute = size(2.3, { headSize: 1.0, sacSize: 0.42, shoulder: [1.75, 3.7, 0.1], elbow: [2.75, 2.3, 0.3], wrist: [2.6, 0.9, 1.4], neck: [0, 3.75, 0.9], jaw: [0, 3.6, 1.1], sac: [0, 2.75, 1.45] });
  const KINDS = {
    nibbler: kind('Nibbler', { A: small, hp: 26, score: 50, hits: [['head', [0, 1.0, 0.25], 0.55, 'head'], ['chest', [0, 0.62, 0], 0.48, 'body']], detail: 1.8, glow: [0.8, 1, 0.2], fury: 3 }),
    spitter: kind('Spitter', { A: spit, hp: 88, score: 120, hits: frogHits(spit, 1), glow: [1, 0.25, 0.65], fury: 6 }),
    shellback: kind('Shellback', { A: wide, hp: 150, guard: 160, score: 220, hits: frogHits(wide, 1.18), glow: [0.25, 0.6, 1], fury: 9 }),
    skeeter: kind('Skeeter', { A: air, bones: wingBones(0.8, 0.95, -0.15), hp: 46, score: 130, fly: true, detail: 1.5, hits: [['chest', [0, 0.85, 0], 0.5, 'body'], ['head', [0, 1.12, 0.3], 0.5, 'head'], ['sac', air.sac, 0.26, 'weak', 'sac']], pose(p, a) { frogPose(p, { ...a, crouch: 0.5 }); p.rr('thigh', -0.7); p.rr('shin', 0.9); p.rr('arm', 0.3); flap(p, a); p.r('root', a.lean || 0, 0, a.bank || 0); }, glow: [0.3, 1, 0.95], fury: 6 }),
    licker: kind('Licker', { A: lick, hp: 105, score: 200, hits: frogHits(lick, 0.95), hide: true, glow: [0.7, 0.35, 1], fury: 8 }),
    bloater: kind('Bloater', { A: fat, hp: 34, score: 90, hits: [['chest', [0, 1.05, 0.05], 0.95, 'weak'], ['head', [0, 1.6, 0.3], 0.5, 'head']], pose(p, a) { const s = 1 + 0.06 * sin((a.t || 0) * 5) + 0.5 * (a.charge || 0); frogPose(p, { ...a, charge: 0 }); p.s('chest', s); p.s('hips', s ** 0.5); p.s('head', 1 / s); }, boom: { r: 7, d: 170 }, glow: [1, 0.55, 0.1], fury: 4 }),
    brute: kind('Bogbrute', { A: brute, hp: 1500, score: 900, big: 1.8, detail: 0.6, hits: [...frogHits(brute, 2.3), ...both('arm', brute.shoulder, 0.8, 'body')], glow: [1, 0.25, 0.1], fury: 22, mini: true }),
    podship: kind('Podfly', { bones: [['root', null, [0, 0, 0]], ['petalL', 'root', [1.6, 0, 0]], ['petalR', 'root', [-1.6, 0, 0]], ['sac', 'root', [0, -1, 0.4]]], hp: 850, score: 600, fly: true, big: 2, detail: 0.6, hits: [['root', [0, 0.4, 0], 2.3, 'shell'], ['petalL', [3, 0.1, 0], 1.2, 'body'], ['petalR', [-3, 0.1, 0], 1.2, 'body'], ['sac', [0, -1.1, 0.4], 1.15, 'weak', 'sac']], pose(p, a) { const w = sin((a.t || 0) * 3); p.rr('petal', 0, 0, -0.18 - 0.1 * w); p.s('sac', 1 + 0.12 * w + 0.4 * (a.charge || 0)); p.r('root', a.lean || 0, 0, a.bank || 0); }, glow: [0.5, 1, 0.3], fury: 16, mini: true }),
  };

  /* ---------------- the giants ---------------- */
  const g1 = size(9, { headSize: 6.2, sacSize: 3.0, sac: [0, 11.2, 6.2] }), g2 = size(6.2, { headSize: 4.1, sacSize: 1.6, sac: [0, 7.4, 4.6], shoulder: [3.6, 9, 1.4], elbow: [5, 5.6, 2.6], wrist: [4.4, 2.2, 5] }), g3 = size(4.6, { headSize: 2.7, sacSize: 1.45, sac: [0, 6, 1.75] }), g5 = size(13, { headSize: 8.4, sacSize: 3.6, sac: [0, 15.4, 5.4], shoulder: [8.4, 19.6, 0.6], elbow: [13.5, 13, 5], wrist: [11, 7, 13] });
  const heads = ['A', 'B', 'C'], hx = { A: -8, B: 0, C: 8 };
  Object.assign(KINDS, {
    gulper: kind('Old Gulper', { boss: true, A: g1, hp: 10500, score: 8000, big: 5, detail: 0.16, title: 'The thing in Little Lake', hits: [['chest', [0, 12, 0], 5.8, 'body'], ['head', [0, 16.8, 4.6], 5.4, 'body'], ['sac', g1.sac, 3.3, 'weak', 'sac'], ['jaw', [0, 14.4, 7.4], 2.6, 'weak', 'mouth'], ...both('fore', g1.elbow, 2.3, 'body')], glow: [1, 0.5, 0.15] }),
    rumblehop: kind('Rumblehop', { boss: true, A: g2, hp: 11000, score: 10000, big: 3.4, detail: 0.24, title: 'Faster than the speed limit', hits: [['chest', [0, 8.4, 0.4], 4, 'body'], ['head', [0, 11.4, 3.2], 3.6, 'body'], ['sac', g2.sac, 1.95, 'weak', 'sac'], ...both('fore', g2.elbow, 1.5, 'weak', 'knees'), ...both('shin', g2.knee, 1.8, 'body')], glow: [1, 0.2, 0.1] }),
    skytongue: kind('Skytongue', { boss: true, A: g3, bones: [...wingBones(6.4, 7.6, -1.2), ['tail1', 'hips', [0, 4, -2]], ['tail2', 'tail1', [0, 3.6, -6]], ['tail3', 'tail2', [0, 3.4, -10]]], hp: 11500, score: 12000, big: 2.6, detail: 0.3, title: 'It wants the tower', fly: true,
      parts: { wingL: 1400, wingR: 1400 }, hits: [['chest', [0, 6.2, 0], 2.9, 'body'], ['head', [0, 8.5, 2.4], 2.4, 'body'], ['sac', g3.sac, 1.75, 'weak', 'sac'], ['wingL', [6, 8.1, -1.5], 2.5, 'weak', 'wingL'], ['wingR', [-6, 8.1, -1.5], 2.5, 'weak', 'wingR']],
      pose(p, a) { frogPose(p, a, 2.6); const f = { ...a }; flap(p, f); if (a.brokeL) p.r('wingL', 0, 0.9, -0.9); if (a.brokeR) p.r('wingR', 0, -0.9, 0.9); p.r('root', a.pitch || 0, 0, a.bank || 0); const t = a.t || 0; p.r('tail1', 0.15 * sin(t * 1.4), 0.3 * sin(t * 1.1)); p.r('tail2', 0.2 * sin(t * 1.4 - 1), 0.4 * sin(t * 1.1 - 1)); p.r('tail3', 0.2 * sin(t * 1.4 - 2), 0.5 * sin(t * 1.1 - 2)); if (a.hang) { p.rr('thigh', -0.9 * a.hang); p.rr('shin', 1.1 * a.hang); } }, glow: [0.35, 0.8, 1] }),
    triple: kind('Triple Croak', { boss: true, bones: [['root', null, [0, 0, 0]], ['chest', 'root', [0, 7, 0]], ['sac', 'chest', [0, 8.4, 6.4]], ...heads.flatMap((h) => [['n1' + h, 'chest', [hx[h] * 0.45, 12, 1]], ['n2' + h, 'n1' + h, [hx[h] * 0.8, 17.5, 2.4]], ['h' + h, 'n2' + h, [hx[h], 22, 4.4]], ['j' + h, 'h' + h, [hx[h], 21.6, 5]]])], hp: 10500, score: 15000, big: 5, detail: 0.17, title: 'Three heads, no manners',
      parts: { A: 1750, B: 1750, C: 1750 }, hits: [['chest', [0, 8, 1], 6.6, 'shell'], ['sac', [0, 8.4, 6.4], 3.1, 'weak', 'heart'], ...heads.flatMap((h) => [['h' + h, [hx[h], 22.6, 6.4], 3.1, 'weak', h], ['n2' + h, [hx[h] * 0.9, 19.4, 3.2], 1.9, 'body', h]])],
      pose(p, a) { const t = a.t || 0; p.t('chest', 0, 0.25 * sin(t * 1.2), 0); p.s('sac', 1 + 0.06 * sin(t * 4) + 0.35 * (a.heart || 0)); heads.forEach((h, i) => { const q = a['h' + h] || {}, w = sin(t * 0.9 + i * 2.1), v = sin(t * 1.3 + i * 1.3), d = q.down || 0, o = q.open || 0, l = q.lunge || 0; p.r('n1' + h, 0.12 * v - 0.75 * d - 0.45 * l + 0.25 * (q.back || 0), 0.12 * w, -0.14 * w); p.r('n2' + h, 0.1 * v - 0.7 * d - 0.35 * l + 0.4 * (q.back || 0), 0.15 * w, -0.1 * w); p.r('h' + h, -0.1 * v + 0.5 * l - 0.3 * (q.back || 0) + 0.3 * d + (q.nod || 0), (q.look || 0) - 0.2 * w, 0.5 * d); p.r('j' + h, 0.2 - 0.6 * o, 0, 0); }); }, glow: [0.6, 1, 0.8] }),
    emperor: kind('Emperor Wart', { boss: true, A: g5, bones: [['crown', 'head', [0, 27.5, 4]]], hp: 12500, score: 25000, big: 7, detail: 0.12, title: 'King of the Murk',
      parts: { handL: 1000, handR: 1000, gemL: 850, gemM: 850, gemR: 850 }, hits: [['chest', [0, 17, 0], 8.4, 'shell'], ['head', [0, 24.4, 6], 7.4, 'shell'], ['handL', [11, 6, 14.5], 2.9, 'weak', 'handL'], ['handR', [-11, 6, 14.5], 2.9, 'weak', 'handR'], ['crown', [5, 30.6, 6.4], 1.9, 'weak', 'gemL'], ['crown', [0, 32, 7.4], 1.9, 'weak', 'gemM'], ['crown', [-5, 30.6, 6.4], 1.9, 'weak', 'gemR'], ['sac', g5.sac, 3.9, 'weak', 'heart'], ['jaw', [0, 21.4, 11], 3, 'weak', 'mouth']],
      pose(p, a) { frogPose(p, { ...a, swing: 0 }, 6); const l = a.slamL || 0, r = a.slamR || 0; p.r('armL', 1.5 * (a.upL || 0) - 0.5 * l, -0.2 * (a.upL || 0), 0.2 * (a.upL || 0)); p.r('armR', 1.5 * (a.upR || 0) - 0.5 * r, 0.2 * (a.upR || 0), -0.2 * (a.upR || 0)); p.r('foreL', 0.4 * (a.upL || 0) + 0.35 * l); p.r('foreR', 0.4 * (a.upR || 0) + 0.35 * r); }, glow: [1, 0.75, 0.2] }),
  });
  WW.KINDS = KINDS;
  WW.HEADS = heads;

  /** What the frogs of the Federation shoot with. every: ticks between shots, mag: shots before a reload, all: shots you get. */
  WW.GUNS = {
    rifle: { name: 'Ribbit rifle', every: 6, dmg: 13, mag: 40, reload: 80, spread: 0.0035, bloom: 0.011, kick: 1 },
    scatter: { name: 'Fly swatter', every: 32, dmg: 17, pellets: 11, mag: 8, reload: 60, all: 24, spread: 0.055, kick: 4 },
    zapper: { name: 'Zap tongue', every: 5, dmg: 11, jump: 4, mag: 120, reload: 60, all: 120, spread: 0, kick: 0.4, assist: 2.4 },
    launcher: { name: 'Lily launcher', every: 40, dmg: 60, splash: { r: 6, d: 210 }, mag: 8, reload: 60, all: 8, spread: 0, kick: 6 },
  };
})(globalThis.WW);
