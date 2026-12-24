/* Hop Ontario: puts a stage on screen. build() folds the ground, props, scenery and landmark into a
 * few big meshes; frame() draws everything that moves, the weather and the camera. It only reads the
 * game, never changes it. World x = column - 7, z = -row. */
'use strict';
(function (HO) {
  const { Build, KIND, norm } = HO.GL, Mo = HO.Models, C = Mo.C, { GLOW = KIND.glow, NEON = KIND.neon } = {};
  const PI = Math.PI, clamp = HO.clamp, lerp = HO.lerp, ease = (t) => t * t * (3 - 2 * t);
  const h1 = (n) => { const x = Math.sin(n * 127.1) * 43758.5453; return x - Math.floor(x); };

  /* ---------------- light and weather ---------------- */
  const sky = (o) => Object.assign({ sun: norm([-0.55, 0.85, 0.5]), sunCol: [2.3, 2.05, 1.7], amb: [0.62, 0.78, 1.0], gnd: [0.42, 0.4, 0.34], top: [0.06, 0.34, 0.86], hor: [0.46, 0.75, 0.95], fog: [34, 95, 0.85], glow: 0, deep: [0.03, 0.27, 0.42], shallow: [0.12, 0.55, 0.62], leaf: 'summer', weather: '' }, o);
  const SKY = {
    morning: sky({ sun: norm([-0.7, 0.75, 0.55]), sunCol: [2.5, 2.05, 1.55], top: [0.08, 0.36, 0.86], hor: [0.56, 0.76, 0.92], amb: [0.62, 0.74, 0.95] }),
    noon: sky({ weather: 'pollen' }),
    autumn: sky({ sun: norm([0.7, 0.62, 0.5]), sunCol: [2.7, 1.9, 1.15], amb: [0.6, 0.66, 0.82], top: [0.1, 0.36, 0.8], hor: [0.66, 0.76, 0.82], leaf: 'autumn', weather: 'leaves', deep: [0.03, 0.2, 0.3], shallow: [0.13, 0.42, 0.46] }),
    sunset: sky({ sun: norm([-0.85, 0.42, 0.1]), sunCol: [2.9, 1.45, 0.7], amb: [0.62, 0.5, 0.72], gnd: [0.4, 0.3, 0.32], top: [0.24, 0.2, 0.52], hor: [1.0, 0.52, 0.3], glow: 0.7, leaf: 'sunset', deep: [0.1, 0.16, 0.36], shallow: [0.4, 0.36, 0.5], weather: 'fireflies' }),
    clear: sky({ sun: norm([0.5, 0.9, 0.6]), top: [0.05, 0.32, 0.88], hor: [0.42, 0.74, 0.98], weather: 'pollen' }),
    snow: sky({ sun: norm([-0.7, 0.45, 0.5]), sunCol: [1.25, 0.85, 0.72], amb: [0.52, 0.6, 0.92], gnd: [0.36, 0.38, 0.52], top: [0.16, 0.2, 0.46], hor: [0.72, 0.6, 0.76], glow: 1.2, leaf: 'snow', snow: true, dark: 0.5, weather: 'snow', fog: [28, 80, 0.9] }),
    spring: sky({ sun: norm([0.55, 0.85, 0.55]), sunCol: [2.3, 2.0, 1.75], top: [0.12, 0.42, 0.9], hor: [0.62, 0.78, 0.96], leaf: 'spring', weather: 'petals' }),
    dawn: sky({ sun: norm([0.8, 0.45, 0.4]), sunCol: [2.6, 1.55, 1.05], amb: [0.55, 0.6, 0.88], top: [0.16, 0.26, 0.68], hor: [0.98, 0.56, 0.42], glow: 0.5 }),
    mist: sky({ sun: norm([-0.5, 0.7, 0.6]), sunCol: [1.7, 1.6, 1.25], amb: [0.72, 0.86, 0.82], gnd: [0.42, 0.46, 0.36], top: [0.5, 0.72, 0.78], hor: [0.86, 0.93, 0.86], fog: [14, 52, 0.92], leaf: 'mist', weather: 'mist', deep: [0.06, 0.24, 0.24], shallow: [0.2, 0.46, 0.38] }),
    night: sky({ sun: norm([0.55, 0.8, 0.35]), sunCol: [0.42, 0.55, 0.95], amb: [0.13, 0.18, 0.4], gnd: [0.09, 0.1, 0.2], top: [0.015, 0.03, 0.12], hor: [0.07, 0.12, 0.3], stars: 1.4, glow: 1.6, leaf: 'night', night: true, dark: 1, deep: [0.01, 0.06, 0.18], shallow: [0.05, 0.2, 0.36], weather: 'fireflies', fog: [40, 110, 0.8], lampCol: [1.0, 0.78, 0.42] }),
  };
  const LOOK = { grass: [0x86c65a, 0x7bbb50], sidewalk: [0xe2ddd0, 0xd6d0c1], plaza: [0xeed3a4, 0xe3c591], path: [0xe9d3a0, 0xe0c891], sand: [0xf1dca2, 0xe9d194], dock: [0xc49660, 0xb78852], boardwalk: [0xcaa06c, 0xbc9059], snow: [0xf6fbff, 0xe9f2fb], gravel: [0xc3bba6, 0xb8af98], platform: [0xd3d3d0, 0xc7c7c3], lockstone: [0xdcd7c9, 0xcfc9b8], breakwater: [0xa9aeb8, 0x9ca2ae], median: [0xb9c27e, 0xafb874], asphalt: [0x4d525d, 0x4d525d], bikelane: [0x3f8f72, 0x3f8f72], snowroad: [0xbfcbd8, 0xb7c4d2], pitch: [0x6cc052, 0x60b348], rail: [0x9b8f80, 0x93877a] };
  const CARS = [[0.95, 0.28, 0.2], [0.2, 0.55, 0.95], [1, 0.78, 0.2], [0.98, 0.98, 0.95], [0.25, 0.75, 0.5], [0.95, 0.5, 0.15], [0.62, 0.42, 0.88], [0.35, 0.4, 0.48], [1, 0.55, 0.7]];
  const STAND = { log2: 0.2, log3: 0.2, log4: 0.2, canoe: 0.1, kayak: 0.15, turtle2: 0.22, turtle3: 0.22, lily: 0.06, pad: 0.06, raft: 0.17, sail: 0.14, tour: 0.1, tug: 0.14, fountain: 0.12 };

  function World(gfx) {
    const M = {}, get = (set, k, seed = 5) => (M[k] = M[k] || (() => { const b = new Build(seed); Mo[set][k](b); return gfx.mesh(b); })());
    const T = (k) => get('things', k), R = (k) => get('rolling', k);
    { const b = new Build(3); Mo.frogBody(b, false); M.frogSit = gfx.mesh(b); const c = new Build(3); Mo.frogBody(c, true); M.frogLeap = gfx.mesh(c); }
    let st = null, env = SKY.morning, scene = {}, land = null, info = {}, P = [], lamps = [], time = 0;
    const cam = { eye: [0, 12, 10], at: [0, 0, 0], fovy: 0.55, x: 0, z: 0, y: 0, shake: 0, ready: false };
    const w = { SKY, cam, gfx, particles: P };

    const rowY = (r) => (st.lock && r > st.lock.row + 2 ? HO.LIFT : 0);
    w.rowY = rowY;

    /* ---------------- building a stage ---------------- */
    w.build = function (stage) {
      if (st === stage) return;
      st = stage; env = SKY[stage.sky]; P.length = 0; lamps = []; cam.ready = false;
      gfx.free(land); gfx.free(scene.water); gfx.free(scene.signs); gfx.free(M.back);
      const b = new Build(11), rows = stage.rows, top = rows.length - 1, r = HO.rng(stage.id.length * 977 + stage.name.charCodeAt(0)), signs = [], strips = [], L = stage.lock;
      const town = stage.id === 'market-hall' || stage.id === 'four-corners', base = env.snow ? 'snow' : 'grass', e = env, dark = !!env.dark;
      const flat = (x0, x1, z0, z1, y, col) => b.quad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], col, 0, [0, y - 5, (z0 + z1) / 2]);
      const lampAt = (x, y, z) => lamps.push([x, y, z]);
      const put = (ch, x, y, z) => { b.at(x, y, z, 0, (q) => Mo.props[ch](q, e, r)); if (ch === 'L') lampAt(x, y + 1.22, z); };

      rows.forEach((d, i) => {
        const y = rowY(i), z = -i, zs = z + 0.5, zn = z - 0.5;
        if (d.t === 'lock') return;
        if (d.t === 'water') { const s0 = rows[i - 1] && rows[i - 1].t === 'water', s1 = rows[i + 1] && rows[i + 1].t === 'water'; strips.push({ z0: zs, z1: zn, y: y - 0.16, flow: d.dir * d.v, open0: s0, open1: s1 }); return; }
        const [c0, c1] = LOOK[d.look], plank = d.look === 'dock' || d.look === 'boardwalk', road = d.t === 'road';
        b.jit = 0.025;
        b.box(0, y - 0.7, z, 90, 0.69, 1, plank ? 0x7a5632 : road ? 0x3a3f49 : c1);
        if (plank) for (let k = 0; k < 60; k++) flat(-15 + k * 0.5 + 0.02, -15 + k * 0.5 + 0.48, zs, zn, y, k % 2 ? c0 : c1);
        else if (road || d.t === 'rail') { for (let k = -4; k < 4; k++) flat(k * 11, k * 11 + 11, zs, zn, y, d.look === 'pitch' && i % 2 ? c1 : c0); }
        else { for (let c = 0; c < HO.W; c++) flat(c - 7.5, c - 6.5, zs, zn, y, (c + i) % 2 ? c0 : c1); for (const s of [-1, 1]) for (let k = 0; k < 6; k++) flat(s > 0 ? 7.5 + k * 6 : -13.5 - k * 6, s > 0 ? 13.5 + k * 6 : -7.5 - k * 6, zs, zn, y, base === 'snow' ? 0xe4eef8 : ['sidewalk', 'plaza', 'platform', 'lockstone', 'breakwater', 'sand'].includes(d.look) ? c1 : 0x7dbd50); }
        b.jit = 0.05;
        const nx = rows[i + 1], pv = rows[i - 1], hard = (q) => q && q.t === 'road' && ['asphalt', 'bikelane'].includes(q.look);
        if (hard(d)) { // lane paint and curbs
          if (hard(nx)) { const same = nx.dir === d.dir; for (let k = -13; k < 14; k++) flat(k * 2 - 0.45, k * 2 + (same ? 0.45 : 1.55), zn + 0.03, zn - 0.03, y + 0.012, same ? 0xf5f2e8 : 0xffc72e); }
          else flat(-44, 44, zn + 0.1, zn + 0.05, y + 0.012, 0xf5f2e8);
          if (!hard(pv)) flat(-44, 44, zs - 0.05, zs - 0.1, y + 0.012, 0xf5f2e8);
          if (d.look === 'bikelane') for (const x of [-6, 0, 6]) flat(x - 0.3, x + 0.3, z + 0.04, z - 0.04, y + 0.014, 0xf5f2e8);
        }
        if (!road && d.t !== 'rail' && ['sidewalk', 'plaza', 'snow', 'platform', 'gravel', 'median', 'grass'].includes(d.look)) for (const [q, k] of [[pv, zs - 0.05], [nx, zn + 0.05]]) if (hard(q) || (q && q.look === 'snowroad')) b.box(0, y, k, 90, 0.06, 0.1, env.snow ? 0xf0f5fa : 0xc4beb0);
        if (d.t === 'rail' && d.kind !== 'wave') { for (let k = -30; k < 31; k++) b.box(k * 0.72, y, z, 0.26, 0.05, d.kind === 'mini' ? 0.66 : 0.9, 0x6f5238); for (const s of [-1, 1]) b.box(0, y + 0.05, z + s * (d.kind === 'mini' ? 0.22 : 0.33), 88, 0.07, 0.06, 0xaeb6bf);
          for (const s of [-1, 1]) { b.cyl(s * 7.95, y, z + 0.42, 0.06, 0.05, 1.5, 6, C.dark); b.box(s * 7.95, y + 1.12, z + 0.42, 0.62, 0.1, 0.06, C.dark); b.at(s * 7.95, y + 1.55, z + 0.46, 0, 1, (q) => { for (const a of [0.7, -0.7]) q.hull([[-0.36, -0.36 * a, 0], [0.36, 0.36 * a, 0], [-0.36, -0.36 * a + 0.1, 0], [0.36, 0.36 * a + 0.1, 0], [-0.36, -0.36 * a, 0.03], [0.36, 0.36 * a, 0.03], [-0.36, -0.36 * a + 0.1, 0.03], [0.36, 0.36 * a + 0.1, 0.03]], C.white); }); } }
        if (d.kind === 'wave') for (let k = 0; k < 16; k++) b.blob(r.range(-9, 9), y - 0.02, z + r.range(-0.4, 0.4), 0.14, 0.06, 0.12, 0x8b92a0, { rough: 0.2 });
        if (d.light !== undefined) for (const s of [-1, 1]) { b.cyl(s * 7.85, y, zs + 0.02, 0.06, 0.05, 1.1, 6, C.dark); b.box(s * 7.85, y + 1.0, zs - 0.02, 0.3, 0.92, 0.2, 0x1f2a24); }
        if (d.look === 'pitch') for (const s of [-1, 1]) { b.box(s * 8.1, y, zs, 0.06, 1, 0.06, C.white); b.box(s * 8.1, y + 1, z, 0.06, 0.06, 1, C.white); if (i % 2) flat(-44, 44, zs - 0.02, zs - 0.07, y + 0.012, 0xf5f2e8); }
        if (d.cells) {
          for (let c = 0; c < HO.W; c++) { const ch = d.cells[c]; if (Mo.props[ch]) put(ch, c - 7, y, z); }
          if (['grass'].includes(d.look)) for (let k = 0; k < 10; k++) { const x = r.range(-7.4, 7.4), q = z + r.range(-0.4, 0.4); b.box(x, y, q, 0.04, r.range(0.08, 0.16), 0.03, 0x6fb846, { kind: KIND.sway, top: [0.3, 0.3] }); if (k % 3 === 0) b.blob(x + 0.1, y + 0.1, q, 0.04, 0.04, 0.04, r.pick([0xffffff, 0xffd84d, 0xff9ac1]), { rough: 0.1 }); }
          sides(b, stage, d, i, y, z, r, e, put, signs, town);
        }
      });

      if (L) liftLock(b, L, rows, r, e, put, signs, lampAt);
      if (stage.id === 'hunter-bridge') bridge(b, rows, r, e, lampAt);

      // past the last row: the landmark, then the horizon
      const Y = rowY(top), zb = -top - 0.5, lakeEnd = stage.id === 'harbour-light', gc = env.snow ? 0xeef5fb : lakeEnd ? 0x8b92a0 : 0x86c457;
      if (lakeEnd) { strips.push({ z0: zb - 5.6, z1: zb - 90, y: -0.16, flow: 0.4, open0: false, open1: true, x: 120 }); b.box(0, -0.7, zb - 2.8, 34, 0.7, 5.6, gc); for (const s of [-1, 1]) strips.push({ z0: zb, z1: zb - 5.6, y: -0.17, flow: 0.4, open0: true, open1: true, x: 120 }); }
      else { b.box(0, Y - 0.7, zb - 30, 170, 0.7, 60, gc); b.box(0, Y - 0.02, zb - 1.6, 26, 0.03, 3.2, town ? 0xd9cfb8 : 0xe6d6ab); }
      let lm; const lb = new Build(23); lb.at(0, Y, zb - 0.6, 0, (q) => { lm = Mo.landmarks[stage.id](q, e, r); });
      for (const s of lm.signs || []) if (s.h > 0.001) signs.push(Object.assign({}, s, { y: s.y + Y, z: s.z + zb - 0.6 }));
      info = { top, Y, zb, lm, ox: 0, oz: zb - 0.6 };
      if (!lakeEnd) for (let k = 0; k < 34; k++) { const x = r.range(-46, 46), z = zb - r.range(11, 34); if (town && k % 2) Mo.shop(lb, x, z, r.range(2, 4), r.range(2, 5.5), 3, r.pick([C.brick, 0xc97b4a, 0x8a5a4a, 0xd9b382, 0x9aa7b0]), r, e); else lb.at(x, Y, z, 0, r.range(1.8, 3), (q) => Mo.props[env.snow || k % 4 === 0 ? 'P' : 'T'](q, e, r)); }
      const hill = env.night ? 0x1c2f4a : env.snow ? 0xc9d6ea : env.leaf === 'autumn' ? 0xd08a4a : 0x6fae62;
      if (!lakeEnd) for (let k = 0; k < 14; k++) lb.blob(-78 + k * 12, Y - 2, zb - r.range(44, 60), r.range(10, 17), r.range(6, 13), 9, hill, { rough: 0.16 });
      for (let k = 0; k < 7; k++) { const x = r.range(-60, 60), y = r.range(17, 27), z = zb - r.range(30, 64); for (let j = 0; j < 4; j++) lb.blob(x + j * 2.6 - 4, y + (j % 2), z, r.range(2, 3.4), r.range(1, 1.8), 1.8, env.night ? 0x2a3a5e : 0xffffff, { rough: 0.14 }); }
      // in front of the first row
      const g0 = LOOK[rows[0].look]; for (let k = 1; k < 14; k++) flat(-60, 60, k + 0.5, k - 0.5, -0.01, k % 2 ? g0[1] : g0[0]);
      for (let k = 1; k < 9; k++) for (const s of [-1, 1]) for (let j = 0; j < 4; j++) if (r.next() < 0.5) put(env.snow ? 'P' : r.next() < 0.7 ? 'T' : 'R', s * (5 + j * 2.4 + r.next() * 1.6), 0, k + 0.2);
      for (let c = 0; c < HO.W; c++) if (rows[top].cells[c] === 'h') lb.at(c - 7, Y, -top, 0, Mo.rolling.home);

      land = gfx.mesh(b); M.back = gfx.mesh(lb); scene = { water: strips.length ? gfx.waterMesh(strips) : null, signs: gfx.signMesh(signs) };
    };

    /** Scenery beside the solid rows, outside the 15 columns. */
    function sides(b, stage, d, i, y, z, r, e, put, signs, town) {
      const id = stage.id, bridgeSide = id === 'hunter-bridge' && i >= 4 && i <= 14;
      if (d.look === 'dock' || d.look === 'boardwalk' || d.look === 'breakwater') { for (const s of [-1, 1]) for (let k = 0; k < 3; k++) if (r.next() < 0.7) put(d.look === 'boardwalk' ? 'c' : d.look === 'dock' ? r.pick(['W', 'L']) : 'R', s * (8.6 + k * 1.9 + r.next()), y, z); return; }
      for (const s of [-1, 1]) {
        if (bridgeSide && s > 0) continue;
        let x = 8.9;
        while (x < 23) {
          const shops = town || (id === 'hunter-bridge' && i > 14) || (id === 'four-corners');
          if (shops && i > 0) { const W = r.range(1.7, 2.8); Mo.shop(b, s * (x + W / 2), z, W - 0.08, r.range(1.7, 2.9), 0.86, r.pick([C.brick, 0xc97b4a, 0x8a5a4a, 0xd9b382, 0x7f9aa6, 0xb9a0c4]), r, e); x += W; }
          else { if (r.next() < 0.75) put(e.snow || (d.look !== 'grass' && r.next() < 0.5) || r.next() < 0.2 ? 'P' : 'T', s * x, y, z); x += r.range(1.1, 2.1); }
        }
      }
      if (id === 'the-401') {
        const post = (x, t, bg, W, H, Yy) => { b.cyl(x - W * 0.3, y, z, 0.07, 0.06, Yy, 6, C.steel); b.cyl(x + W * 0.3, y, z, 0.07, 0.06, Yy, 6, C.steel); b.box(x, y + Yy, z + 0.02, W + 0.06, H + 0.06, 0.06, C.white); signs.push({ text: t, x, y: y + Yy + 0.03, z: z + 0.07, w: W, h: H, bg, fg: '#fff', border: 1, glow: 0.35 }); };
        if (i === 1) { post(9.6, 'Brock St\nExit 410', '#14633a', 2.6, 1.1, 1.0); } if (i === 5) { post(-9.8, '401 EAST\nKingston', '#14633a', 2.8, 1.15, 1.1); post(9.9, '401 WEST\nToronto', '#14633a', 2.8, 1.15, 1.1); }
        if (d.look === 'platform') { for (const s of [-1, 1]) { b.box(s * 12, y + 1.7, z, 6.4, 0.12, 0.9, 0x2f8f4e); for (const q of [-2.4, 0, 2.4]) b.box(s * 12 + q, y, z, 0.12, 1.7, 0.12, C.steel); } signs.push({ text: 'WHITBY', x: 10.6, y: y + 1.22, z: z + 0.46, w: 2, h: 0.42, bg: '#14633a', fg: '#fff', glow: 0.4 }, { text: 'WHITBY', x: -10.6, y: y + 1.22, z: z + 0.46, w: 2, h: 0.42, bg: '#14633a', fg: '#fff', glow: 0.4 }); }
      }
      if (id === 'four-corners' && i === 4) for (const s of [-1, 1]) Mo.flag(b, s * 8.3, y + 1.6, z, 0.5);
    }
    /** The two towers, the middle tower, the walls and the upper canal bank. */
    function liftLock(b, L, rows, r, e, put, signs, lampAt) {
      const z0 = -(L.row - 0.5), z1 = -(L.row + 2.5), H = HO.LIFT, c = C.concrete, c2 = C.concrete2, zm = (z0 + z1) / 2, d = z0 - z1;
      b.box(0, -0.7, zm, 90, 0.05, d, 0x5b564b); b.box(0, -0.6, z1 - 0.3, 90, H + 0.6 - 0.05, 0.6, c); for (let k = 0; k < 5; k++) b.box(0, 0.6 + k * 0.95, z1 + 0.03, 15.4, 0.07, 0.08, c2); // breast wall
      const tower = (x, w, h) => { b.box(x, -0.6, zm, w, h + 0.6, d * 0.94, c, { top: [0.94, 0.97] }); b.box(x, h, zm, w * 1.14, 0.22, d * 1.02, c2); b.box(x, h + 0.22, zm, w * 0.86, 1.15, d * 0.6, c); b.box(x, h + 1.37, zm, w * 1.05, 0.16, d * 0.72, c2); Mo.battlements(b, x, h + 0.22, zm, w * 1.02, d * 0.94, c2, 0.24); for (let k = 0; k < 4; k++) { Mo.arch(b, x, 0.9 + k * 1.5, z0 - d * 0.03 + 0.02 - k * 0.02, w * 0.3, 0.9, 0x4a4a48); } Mo.arch(b, x, h + 0.34, zm + d * 0.3 + 0.02, w * 0.34, 0.8, C.window, KIND.glow); };
      tower(0, 0.98, H + 2.2); tower(-8.55, 1.9, H + 2.2); tower(8.55, 1.9, H + 2.2);
      Mo.pole(b, 0, H + 3.7, zm, 1.8, 0.7); Mo.pole(b, -8.55, H + 3.7, zm, 1.5, 0.6); Mo.pole(b, 8.55, H + 3.7, zm, 1.5, 0.6);
      for (const s of [-1, 1]) { b.hull([[s * 9.4, -0.6, z0 + 0.1], [s * 14, -0.6, z0 + 2.6], [s * 40, -0.6, z0 + 2.6], [s * 9.5, -0.6, z1], [s * 40, -0.6, z1], [s * 9.5, H - 0.02, z1 + 0.4], [s * 40, H - 0.02, z1 + 0.4]], 0x7dbd50); for (let k = 0; k < 7; k++) { const t = r.range(0.45, 0.85); b.at(s * r.range(11, 24), lerp(-0.6, H, t), lerp(z0 + 2.6, z1 + 0.4, t), 0, 1.3, (q) => Mo.props[k % 3 ? 'T' : 'P'](q, e, r)); } }
      signs.push({ text: 'PETERBOROUGH LIFT LOCK', x: -4.1, y: H - 1.5, z: z1 + 0.09, w: 5.6, h: 0.56, fg: '#6a655a' }, { text: '1904', x: 4.1, y: H - 1.5, z: z1 + 0.09, w: 2.4, h: 0.56, fg: '#6a655a' });
    }
    function bridge(b, rows, r, e, lampAt) {
      const z0 = -3.6, z1 = -14.4, x = 9.5, W = 1.7, top = 2.7, c = 0xe3dccb, c2 = 0xcfc7b2; b.box(x, top - 0.3, (z0 + z1) / 2, W, 0.34, z0 - z1 + 7, c2); for (const s of [-1, 1]) { b.box(x + s * W / 2, top + 0.04, (z0 + z1) / 2, 0.12, 0.36, z0 - z1 + 7, c); for (let k = 0; k < 9; k++) { const z = z0 + 1 - k * 1.6; b.cyl(x + s * W / 2, top + 0.3, z, 0.04, 0.03, 0.8, 5, C.dark); b.blob(x + s * W / 2, top + 1.16, z, 0.1, 0.1, 0.1, 0xfff0c0, { kind: KIND.glow, rough: 0 }); } }
      const spans = [[-4.4, -9], [-9, -13.8]]; for (const [a, d] of spans) { const m = (a + d) / 2, R = Math.abs(a - d) / 2 - 0.2, n = 10; for (const s of [-1, 1]) for (let i = 0; i < n; i++) { const p = i / n * PI, q = (i + 1) / n * PI, xx = x + s * (W / 2 - 0.1); const A = [m + Math.cos(p) * R, Math.sin(p) * 2.1 - 0.2], B = [m + Math.cos(q) * R, Math.sin(q) * 2.1 - 0.2], T1 = [m + Math.cos(p) * (R + 0.3), Math.sin(p) * 2.4 - 0.2], T2 = [m + Math.cos(q) * (R + 0.3), Math.sin(q) * 2.4 - 0.2]; b.hull([[xx - 0.14, A[1], A[0]], [xx + 0.14, A[1], A[0]], [xx - 0.14, B[1], B[0]], [xx + 0.14, B[1], B[0]], [xx - 0.14, T1[1], T1[0]], [xx + 0.14, T1[1], T1[0]], [xx - 0.14, T2[1], T2[0]], [xx + 0.14, T2[1], T2[0]]], c); if (i > 0) b.box(xx, T1[1], T1[0], 0.14, Math.max(0.05, top - 0.3 - T1[1]), 0.14, c2); } }
      for (const z of [-4.4, -9, -13.8]) b.box(x, -0.7, z, W + 0.4, top + 0.4, 0.6, c, { top: [0.9, 0.7] });
      w.bridgeCars = { x, y: top + 0.05, z0: z0 + 3, z1: z1 - 3 };
    }

    /* ---------------- particles ---------------- */
    function add(o) { if (P.length < 700) P.push(Object.assign({ vx: 0, vy: 0, vz: 0, g: 6, life: 0.8, t: 0, size: 0.1, col: [1, 1, 1], rot: Math.random() * 6.3, vr: (Math.random() - 0.5) * 12, shape: 0, add: false, drag: 1.2 }, o)); }
    const rnd = (a, b) => a + (b - a) * Math.random();
    w.puff = function (kind, x, y, z, n = 14, col) {
      for (let i = 0; i < n; i++) {
        const a = Math.random() * 6.283, s = Math.random();
        if (kind === 'splash') add({ x: x + Math.cos(a) * 0.25, y: y - 0.1, z: z + Math.sin(a) * 0.25, vx: Math.cos(a) * rnd(0.6, 2.4), vz: Math.sin(a) * rnd(0.6, 2.4), vy: rnd(2.6, 5.4), g: 13, size: rnd(0.05, 0.13), col: s < 0.5 ? [0.75, 0.93, 1] : [1, 1, 1], life: 0.9, shape: i % 2 ? 0 : 2 });
        else if (kind === 'paper') add({ x, y: y + 0.3, z, vx: Math.cos(a) * rnd(1, 4), vz: Math.sin(a) * rnd(1, 4), vy: rnd(2, 6), g: 7, size: rnd(0.07, 0.17), col: col || [0.42, 0.82, 0.36], life: rnd(0.7, 1.3) });
        else if (kind === 'dust') add({ x: x + Math.cos(a) * 0.2, y: y + 0.05, z: z + Math.sin(a) * 0.2, vx: Math.cos(a) * rnd(0.5, 1.3), vz: Math.sin(a) * rnd(0.5, 1.3), vy: rnd(0.3, 0.9), g: 1.2, size: rnd(0.05, 0.1), col: col || [0.95, 0.92, 0.85], life: 0.4, shape: 2 });
        else if (kind === 'spark') add({ x, y: y + 0.3, z, vx: Math.cos(a) * rnd(1, 3), vz: Math.sin(a) * rnd(1, 3), vy: rnd(1.5, 4.5), g: 5, size: rnd(0.1, 0.24), col: col || [1, 0.8, 0.25], life: rnd(0.5, 0.9), shape: i % 3 ? 0 : 1, add: i % 3 === 0 });
        else if (kind === 'confetti') add({ x: x + rnd(-3, 3), y: y + rnd(2.5, 5.5), z: z + rnd(-2, 1.4), vx: rnd(-1.2, 1.2), vz: rnd(-0.6, 0.6), vy: rnd(-0.6, 2), g: 2, drag: 1.6, size: rnd(0.09, 0.18), col: CARS[(Math.random() * CARS.length) | 0], life: rnd(1.6, 3) });
        else if (kind === 'jet') add({ x: x + rnd(-0.4, 0.4), y, z: z + rnd(-0.3, 0.3), vx: rnd(-1.6, 1.6), vz: rnd(-1.6, 1.6), vy: rnd(9, 17), g: 15, drag: 0.3, size: rnd(0.1, 0.26), col: s < 0.5 ? [0.8, 0.95, 1] : [1, 1, 1], life: 2.2, shape: i % 2 ? 0 : 2 });
      }
    };
    function stepParticles(dt) {
      for (let i = P.length - 1; i >= 0; i--) {
        const p = P[i]; p.t += dt; if (p.t >= p.life) { P[i] = P[P.length - 1]; P.pop(); continue; }
        const k = Math.exp(-p.drag * dt); p.vx *= k; p.vz *= k; p.vy = p.vy * k - p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; p.rot += p.vr * dt;
        const f = Math.min(1, (p.life - p.t) / p.life * 2.5), c = p.col; gfx.particle(p.x, p.y, p.z, p.size * (p.shape === 2 ? f : 1), c[0] * f, c[1] * f, c[2] * f, p.add ? 0 : f, p.rot, p.shape, 1);
      }
    }
    const wrap = (v, a, b) => { const L = b - a; return a + ((((v - a) % L) + L) % L); };
    function weather() {
      const [cx, cy, cz] = cam.at, k = env.weather, far = cam.wide || 11, t = time;
      const each = (n, fn) => { for (let i = 0; i < n; i++) fn(i, h1(i + 1), h1(i + 77), h1(i + 191)); };
      if (k === 'snow') each(260, (i, a, b, c) => { const sp = 0.8 + b * 0.9, x = wrap(a * 40 + Math.sin(t * 0.7 + i) * 0.7 + t * 0.35, cx - far - 3, cx + far + 3), y = wrap(b * 12 - t * sp, cy - 0.2, cy + 9), z = wrap(c * 40 + Math.cos(t * 0.5 + i) * 0.5, cz - 11, cz + 9); gfx.particle(x, y, z, 0.035 + c * 0.05, 1, 1, 1, 1, i + t, i % 3 ? 2 : 0); });
      else if (k === 'leaves' || k === 'petals') each(k === 'leaves' ? 70 : 90, (i, a, b, c) => { const x = wrap(a * 40 + t * (0.7 + b * 0.8) + Math.sin(t + i), cx - far - 3, cx + far + 3), y = wrap(b * 9 - t * (0.35 + c * 0.4), cy, cy + 7), z = wrap(c * 40 + Math.sin(t * 0.8 + i) * 0.8, cz - 12, cz + 9), q = k === 'leaves' ? [[0.95, 0.38, 0.14], [1, 0.68, 0.16], [0.82, 0.22, 0.15]][i % 3] : [[1, 0.74, 0.85], [1, 0.88, 0.93]][i % 2]; gfx.particle(x, y, z, k === 'leaves' ? 0.11 : 0.075, q[0], q[1], q[2], 1, t * (1 + a * 2) + i, 0, Math.abs(Math.sin(t * 2 + i)) * 0.8 + 0.2); });
      else if (k === 'pollen') each(36, (i, a, b, c) => { const x = wrap(a * 40 + t * 0.2 + Math.sin(t * 0.6 + i), cx - far, cx + far), y = cy + 0.4 + b * 3 + Math.sin(t * 0.9 + i) * 0.3, z = wrap(c * 40, cz - 12, cz + 9); gfx.particle(x, y, z, 0.05, 0.5, 0.5, 0.35, 0, 0, 1); });
      else if (k === 'fireflies') each(46, (i, a, b, c) => { const x = wrap(a * 40 + Math.sin(t * 0.5 + i) * 1.2, cx - far, cx + far), y = cy + 0.3 + b * 1.8 + Math.sin(t * 0.8 + i * 2) * 0.3, z = wrap(c * 40 + Math.cos(t * 0.4 + i), cz - 12, cz + 9), g = Math.max(0, Math.sin(t * 1.6 + i * 1.7)); gfx.particle(x, y, z, 0.16, 0.9 * g, 0.8 * g, 0.25 * g, 0, 0, 1); });
      else if (k === 'mist') each(34, (i, a, b, c) => { const x = wrap(a * 60 + t * (0.25 + b * 0.3), cx - far - 8, cx + far + 8), z = wrap(c * 60, cz - 20, cz + 8), g = 0.075 + 0.04 * Math.sin(t * 0.4 + i); gfx.particle(x, cy + 0.5 + b * 0.9, z, 3.4 + b * 2.6, 0.92 * g, 0.97 * g, 0.93 * g, g, 0, 1, 0.4); });
    }

    /* ---------------- moving things ---------------- */
    const vehicleTint = (r, i) => CARS[Math.floor(h1(r * 13.7 + i * 3.1) * CARS.length)];
    function drawFloat(g, r, i, d, x, y, z) {
      const k = d.items[i].kind, dir = d.dir < 0 ? PI : 0, bob = Math.sin(time * 1.8 + i * 1.7 + r) * 0.025, s = g.floatState(r, i), yy = y + bob;
      if (k[0] === 't' && k.startsWith('turtle')) { const n = +k[6]; if (s === 2) { if (Math.random() < 0.08) add({ x: x + rnd(-n / 2, n / 2), y: y - 0.12, z: z + rnd(-0.2, 0.2), vy: 0.4, g: 0, size: 0.05, shape: 2, life: 0.5, col: [0.85, 0.97, 1] }); return; } for (let q = 0; q < n; q++) gfx.draw(T('turtle'), x + q - (n - 1) / 2, yy - (s === 1 ? 0.1 + Math.sin(time * 14 + q) * 0.05 : 0), z, { yaw: dir + Math.sin(time * 2 + q) * 0.1 }); return; }
      if (k === 'lily') { const v = g.sink[r][i]; if (v < -14) return; const a = v < 0 ? 1 + v / 14 : 1, p = Math.max(0, v) / HO.Game.SINK.hold; gfx.draw(T('lily'), x, yy - p * 0.1 + (p > 0.45 ? Math.sin(time * 40) * 0.015 : 0), z, { yaw: h1(r + i) * 6, s: a, tint: [1, 1 - p * 0.45, 1 - p * 0.7] }); return; }
      if (k === 'fountain') { gfx.draw(T('fountain'), x, y, z); return; }
      const paint = k === 'canoe' ? [[0.9, 0.25, 0.18], [0.16, 0.5, 0.36], [0.98, 0.7, 0.2]][(r + i) % 3] : k === 'kayak' ? [[1, 0.55, 0.15], [0.3, 0.75, 0.95], [0.95, 0.35, 0.6]][(r + i) % 3] : k === 'sail' ? [[1, 1, 1], [0.35, 0.6, 0.9]][(r + i) % 2] : undefined;
      gfx.draw(T(k), x, yy, z, { yaw: dir + (k === 'pad' ? h1(r + i) * 6 : 0), roll: k.startsWith('log') || k === 'pad' ? 0 : Math.sin(time * 1.4 + i) * 0.02, tint: paint });
      if (env.dark && (k === 'tug' || k === 'sail')) gfx.particle(x + (k === 'tug' ? 0.7 : 0.35) * (d.dir || 1), y + (k === 'tug' ? 1.06 : 2.44), z, 0.7, 0.8, 0.5, 0.25, 0, 0, 1);
      if (d.v > 0 && Math.random() < 0.05 * d.v && Math.abs(x) < 10) add({ x: x - d.dir * d.items[i].len / 2, y: y - 0.13, z: z + rnd(-0.25, 0.25), vx: -d.dir * 0.2, g: 0, size: 0.05, shape: 2, life: 0.6, col: [0.9, 0.98, 1] });
    }
    function drawRows(g, focus) {
      const lo = Math.max(0, focus - 9), hi = Math.min(st.rows.length - 1, focus + 26);
      for (let r = lo; r <= hi; r++) {
        const d = st.rows[r], y = rowY(r), z = -r;
        if (d.items) for (let i = 0; i < d.items.length; i++) {
          const x = g.itemX(r, i) - 7; if (x < -19 || x > 19) continue;
          if (d.t === 'water') { drawFloat(g, r, i, d, x, y, z); continue; }
          const k = d.items[i].kind, yaw = d.dir < 0 ? PI : 0, mv = g.fac[r];
          const o = { yaw, tint: k === 'taxi' ? [1, 0.8, 0.15] : vehicleTint(r, i) };
          let yy = y + Math.abs(Math.sin(time * 16 + i * 2)) * 0.012 * mv;
          if (k === 'ball') { yy = y + 0.44 + Math.abs(Math.sin(time * 5 + i)) * 0.16; o.roll = -time * 5 * d.dir * (d.dir < 0 ? -1 : 1) * d.v / 4 * (d.dir < 0 ? 1 : 1); o.yaw = d.dir < 0 ? PI : 0; }
          else if (k === 'disc') { yy = y + 0.42 + Math.sin(time * 3 + i) * 0.05; o.yaw = time * 9; o.roll = 0; } else if (k === 'geese') { yy = y + Math.abs(Math.sin(time * 9 + i)) * 0.05; o.yaw = yaw + Math.sin(time * 9 + i) * 0.05; }
          if (k === 'cart') o.s = 0.86; gfx.draw(T(k), x, yy, z, o);
          if (env.dark && d.t === 'road' && !['ball', 'disc', 'geese'].includes(k)) { const f = x + d.dir * (d.items[i].len / 2 + 1), q = 0.32 * env.dark; gfx.particle(f, y + 0.03, z, 1.15, q, q * 0.9, q * 0.6, 0, 0, 3, 0.42); gfx.particle(x + d.dir * d.items[i].len / 2, y + 0.28, z, 0.42, q, q * 0.9, q * 0.65, 0, 0, 1); }
          if (k === 'plow' && Math.random() < 0.6 && Math.abs(x) < 11) add({ x: x + d.dir * 1.15, y: y + 0.2, z: z + rnd(-0.4, 0.4), vx: d.dir * rnd(0.5, 1.6), vy: rnd(1, 2.4), vz: rnd(-1, 1), g: 6, size: rnd(0.06, 0.13), life: 0.6, col: [1, 1, 1], shape: 2 });
        }
        if (d.t === 'rail') {
          const t = g.train(r), blink = Math.floor(time * 4) % 2;
          if (d.kind !== 'wave') for (const s of [-1, 1]) for (const q of [0, 1]) gfx.draw(R((t.warn || t.on) && q === blink ? 'lampR' : 'lampOff'), s * 7.95 + (q ? 0.22 : -0.22), y + 1.17, z + 0.5, { shadow: false });
          else if (t.warn) for (let n = 0; n < 2; n++) add({ x: rnd(-9, 9), y: y, z: z + rnd(-0.4, 0.4), vy: rnd(0.4, 1.4), g: 4, size: rnd(0.05, 0.12) * (0.5 + t.t / d.warn), life: 0.45, col: [0.9, 0.97, 1], shape: 2 });
          if (t.on) {
            const f = d.dir, head = (f > 0 ? t.b : t.a) - 7, yaw = f < 0 ? PI : 0;
            if (d.kind === 'wave') { gfx.draw(R('wave'), head - f * 2.5, y, z, { yaw }); for (let n = 0; n < 3; n++) add({ x: head - f * rnd(0, 4), y: y + 0.6, z: z + rnd(-0.5, 0.5), vx: f * rnd(2, 6), vy: rnd(1, 4), g: 9, size: rnd(0.06, 0.16), life: 0.6, col: [0.95, 1, 1], shape: 2 }); }
            else if (d.kind === 'mini') { gfx.draw(R('minilo'), head - f * 1.05, y + 0.08, z, { yaw }); for (let q = 0; q < 3; q++) gfx.draw(R('minicar'), head - f * (2.95 + q * 1.85), y + 0.08, z, { yaw, tint: CARS[q] }); if (Math.random() < 0.5) add({ x: head - f * 0.45, y: y + 1.15, z, vy: 1.2, g: -0.6, size: rnd(0.12, 0.2), life: 0.8, col: [0.95, 0.95, 0.95], shape: 1 }); }
            else { const ex = d.kind === 'express', n = Math.round(d.len / 6.7); for (let q = 0; q < n; q++) { const x = head - f * (3.4 + q * 6.7); if (x > -32 && x < 32) gfx.draw(R(ex ? (q ? 'excoach' : 'exloco') : q ? 'coach' : 'loco'), x, y + 0.1, z, { yaw: ex && q === n - 1 && n > 1 ? yaw : yaw }); } }
          }
        }
        if (d.light !== undefined) { const s = g.light(d.light); for (const q of [-1, 1]) { gfx.draw(R(s === 2 ? 'lampR' : 'lampOff'), q * 7.85, y + 1.74, z + 0.6, { shadow: false }); gfx.draw(R(s === 1 ? 'lampY' : 'lampOff'), q * 7.85, y + 1.45, z + 0.6, { shadow: false }); gfx.draw(R(s === 0 ? 'lampG' : 'lampOff'), q * 7.85, y + 1.16, z + 0.6, { shadow: false }); const c = [[0.1, 0.6, 0.2], [0.6, 0.45, 0.1], [0.7, 0.1, 0.06]][s]; gfx.particle(q * 7.85, y + [1.16, 1.45, 1.74][s], z + 0.75, 0.62, c[0], c[1], c[2], 0, 0, 1); } }
        if (d.heron && g.heron[r] >= 0) {
          const t = (g.f + d.heron.off) % d.heron.period, W = d.heron.warn, x = g.heron[r] - 7, a = clamp(t / (W * 0.45), 0, 1), out = clamp((t - W - 22) / 22, 0, 1), up = (1 - ease(a)) * 6 + out * out * 7, s = clamp(t / W, 0.15, 1);
          gfx.draw(R('shadow'), x, y + 0.012, z, { s: s * 1.15 * (1 - out), shadow: false }); gfx.draw(R('heron'), x, y + up, z - 0.62, { yaw: PI });
          const hit = t < W ? -0.25 * clamp((t - W + 24) / 24, 0, 1) : t < W + 12 ? 1.95 * clamp((t - W) / 4, 0, 1) : 1.95 * (1 - clamp((t - W - 12) / 14, 0, 1)); gfx.draw(R('neck'), x, y + 1.2 + up, z - 0.45, { yaw: PI, pitch: -hit * 0.98 });
        }
      }
    }
    function drawLock(g) {
      const L = st.lock, z = -(L.row + 1); if (!L) return;
      for (const s of [0, 1]) { const h = HO.LIFT * g.chamber(s), x = s ? 4 : -4; gfx.draw(R('chamber'), x, h, z, { base: h }); gfx.draw(R('lockpads'), x, h - 0.06, z, { base: h }); gfx.draw(R('ram'), x, -0.7, z, { sy: h + 0.1 }); if (h > 0.1 && h < HO.LIFT - 0.1 && Math.random() < 0.5) add({ x: x + rnd(-3.4, 3.4), y: h - 0.5, z: z + 1.55, vy: -1, vz: 0.4, g: 9, size: 0.06, life: 0.7, col: [0.8, 0.95, 1], shape: 2 });
        if (g.chamber(s) > 0.02) gfx.draw(R('gate'), x, 0, z + 1.62); if (g.chamber(s) < 0.98) gfx.draw(R('gate'), x, HO.LIFT, z - 1.6); }
    }
    let boom = 0;
    w.burst = (row, col) => { boom = 1; w.puff('jet', col - 7, 0.2, -row, 90); };
    function drawFountain(g, dt) {
      const r = st.rows.findIndex((d) => d.jet), j = st.rows[r].jet, x = j.col - 7, z = -r, t = g.f % j.period, warn = t > j.period - j.warn;
      for (let i = 0; i < 6; i++) { if (Math.random() < 0.6) { const a = i / 6 * 6.283; add({ x: x + Math.cos(a) * 1.15, y: 0.15, z: z + Math.sin(a) * 0.4, vx: -Math.cos(a) * 0.9, vz: -Math.sin(a) * 0.4, vy: warn ? rnd(3, 5) : rnd(1.8, 2.4), g: 6, size: 0.06, life: 0.8, col: [0.9, 0.98, 1], shape: 2 }); } }
      if (boom > 0) { boom = Math.max(0, boom - dt * 0.8); const s = boom > 0.8 ? (1 - boom) * 5 : boom / 0.8; gfx.draw(R('column'), x, 0, z, { sx: 1.2, sz: 1.2, sy: 8 * ease(s), shadow: false }); for (let i = 0; i < 5; i++) w.puff('jet', x, 0.3, z, 1); }
    }

    /* ---------------- the frog ---------------- */
    const F = { dir: 0, land: 0, dead: 0, y: 0 };
    w.frogStyle = 'green';
    w.landed = () => { F.land = 1; };
    w.frogPos = () => [F.x || 0, F.y || 0, F.z || 0];
    function floatH(g, row, x) { const d = st.rows[row]; if (d.t !== 'water') return 0; const i = g.under(row, x, 0.5); if (i < 0) return 0; const k = d.items[i].kind, dx = (x - g.itemX(row, i)) * (d.dir || 1); let h = STAND[k]; if (k === 'tour' && dx < -1.25) h = 0.78; if (k === 'tug' && dx > -0.05 && dx < 0.85) h = 1.03; return h + Math.sin(time * 1.8 + i * 1.7 + row) * 0.025; }
    function drawFrog(g, dt) {
      const fr = g.frog, p = g.pose(), style = Mo.FROGS[w.frogStyle] || Mo.FROGS.green, x = p.x - 7, z = -p.row;
      const want = { 1: 0, 2: PI, 4: PI / 2, 8: -PI / 2 }[fr.dir] || 0; let dd = ((want - F.dir + PI) % (2 * PI) + 2 * PI) % (2 * PI) - PI; F.dir += dd * Math.min(1, dt * 22); F.land = Math.max(0, F.land - dt * 5);
      let y, leap = !!fr.hop, sy = 1, sx = 1, pitch = 0, roll = 0;
      if (fr.hop) { const h = fr.hop, a = g.height(h.r0, h.x0) + floatH(g, h.r0, h.x0), b = g.height(h.r1, h.x1) + floatH(g, h.r1, h.x1), arc = h.launch ? 7.5 : 0.62; y = lerp(a, b, p.k) + 4 * arc * p.k * (1 - p.k); pitch = h.launch ? p.k * PI * 4 : (0.5 - p.k) * 0.7; sy = 1.08; sx = 0.94; if (h.launch) leap = true; }
      else { y = g.height(fr.row, fr.x) + floatH(g, fr.row, fr.x); const q = F.land; sy = 1 - Math.sin(q * PI) * 0.28 + Math.sin(time * 5) * 0.02; sx = 1 + Math.sin(q * PI) * 0.18; }
      const s = 1.26; F.x = x; F.z = z;
      if (g.phase === 'dead' || g.phase === 'over') {
        F.dead += dt; const t = F.dead, how = fr.how;
        if (how === 'squash') { sy = 0.1; sx = 1.45; y += 0.01; leap = false; } else if (how === 'splash' || how === 'swept') { y -= 0.1 + t * 1.6; if (t > 0.5) return; sy = 1; } else { y += t * 9 - t * t * 7; pitch = t * 11; roll = t * 5; F.x = x + (st.rows[fr.row].dir || 0) * t * 6; leap = true; }
      } else F.dead = 0;
      if (g.phase === 'won') { const b = Math.abs(Math.sin(time * 6)); y += b * 0.45; leap = b > 0.5; F.dir = Math.sin(time * 1.2) * 0.5 + PI; }
      F.y = y;
      const o = { yaw: F.dir, pitch, roll, s, sx, sz: sx, sy, tint: style.tint, base: y }; gfx.draw(leap ? M.frogLeap : M.frogSit, F.x, y, z, o);
      const hat = style.hat || (env.snow ? 'toque' : ''); if (hat) gfx.draw(get('hats', hat), F.x, y, z, { yaw: F.dir, pitch, roll, s, sx, sz: sx, sy, base: y });
      if (g.phase === 'play' || g.phase === 'ready') { const a = g.phase === 'ready' ? 0.75 + Math.sin(time * 5) * 0.25 : 0.42; const gy = fr.hop ? (fr.hop.launch ? -9 : lerp(g.height(fr.hop.r0, fr.hop.x0) + floatH(g, fr.hop.r0, fr.hop.x0), g.height(fr.hop.r1, fr.hop.x1) + floatH(g, fr.hop.r1, fr.hop.x1), p.k)) : y; if (gy > -5) gfx.draw(R('halo'), F.x, gy + 0.03, z, { s: 0.9 + a * 0.16, shadow: false }); if (env.dark) gfx.particle(F.x, gy + 0.035, z, 1.3, a * 0.5, a * 0.42, a * 0.22, 0, 0, 3); }
    }

    /* ---------------- camera ---------------- */
    const view = { mode: 'play', t: 0 };
    w.view = (mode) => { view.mode = mode; view.t = 0; if (mode === 'play') cam.ready = false; };
    w.viewMode = () => view.mode;
    function playCam(g, asp) {
      const p = g.pose(), wide = asp > 1, fov = wide ? 0.54 : 0.66, tan = Math.tan(fov / 2), W = wide ? 17.4 : 10.2, D = Math.max(W / (2 * tan * asp), 9.8 / (2 * tan)), half = D * tan * asp, lim = Math.max(0, 8.6 - half);
      const x = clamp(p.x - 7, -lim - (wide ? 0.9 : 0), lim + (wide ? 0.9 : 0)) * (wide && lim === 0 ? 0.5 : 1), y = F.y0 === undefined ? 0 : F.y0, z = -p.row;
      return { x, y, z, D, fov, pitch: wide ? 0.9 : 0.94, yaw: 0.07, ahead: wide ? 2.5 : 3.2, wide: half };
    }
    const fromPlay = (c, x, y, z) => { const at = [x, y + 0.3, z - c.ahead], cp = Math.cos(c.pitch); return { at, eye: [at[0] + Math.sin(c.yaw) * cp * c.D, at[1] + Math.sin(c.pitch) * c.D, at[2] + Math.cos(c.yaw) * cp * c.D] }; };
    function orbit(asp, t) { // around the landmark, leaving room for the menu
      const L = st.lock, B = st.id === 'hunter-bridge', cx = B ? 5.5 : 0, cy = B ? 2.6 : L ? 3.2 : info.Y + Math.min(3.4, info.lm.h * 0.42), cz = B ? -11.5 : L ? -(L.row + 1) : info.oz - 1.6, a = Math.sin(t * 0.22) * (B ? 0.22 : 0.5) + (B ? -0.62 : 0.18), d = (B ? 17 : L ? 19 : 9.5 + info.lm.h * 1.25) * (asp < 1 ? 1.75 : 1), p = L ? 0.34 : 0.27;
      const eye = [cx + Math.sin(a) * Math.cos(p) * d, cy + Math.sin(p) * d, cz + Math.cos(a) * Math.cos(p) * d], at = [cx, cy, cz], sh = asp > 1 && w.panel ? d * 0.2 : 0, up = asp < 1 && w.panel ? d * 0.26 : 0;
      for (const v of [eye, at]) { v[0] -= Math.cos(a) * sh; v[2] += Math.sin(a) * sh; v[1] -= up * (v === at ? 1 : 0.6); } eye[1] = Math.max(eye[1], (L ? 1 : info.Y) + 1.2); return { eye, at };
    }
    function updateCam(g, dt, asp) {
      view.t += dt; const c = playCam(g, asp), hy = g.frog.hop && g.frog.hop.launch ? 0 : g.height(Math.round(g.pose().row), g.pose().x);
      if (!cam.ready) { cam.x = c.x; cam.z = c.z; cam.y = hy; cam.ready = true; }
      const k = 1 - Math.exp(-dt * 6.5); cam.x += (c.x - cam.x) * k; cam.z += (c.z - cam.z) * k; cam.y += (hy - cam.y) * (1 - Math.exp(-dt * 5));
      const pl = fromPlay(c, cam.x, cam.y, cam.z); let eye = pl.eye, at = pl.at, fov = c.fov; cam.far = Math.max(1, c.D / 20); cam.wide = c.wide; cam.shadow = Math.max(17, c.wide + 7);
      if (view.mode === 'orbit') { const o = orbit(asp, view.t); eye = o.eye; at = o.at; fov = asp > 1 ? 0.72 : 0.9; cam.far = 1; cam.wide = 14; cam.shadow = 22; }
      else if (view.mode === 'intro') {
        const o = orbit(asp, 1.2), T = w.introLength, q = clamp((view.t - T * 0.42) / (T * 0.58), 0, 1), e = ease(q); const mix = (a, b) => a.map((v, i) => lerp(v, b[i], e)); const push = 1 - Math.min(1, view.t / (T * 0.42)) * 0.12; const oe = o.eye.map((v, i) => o.at[i] + (v - o.at[i]) * push);
        eye = mix(oe, pl.eye); at = mix(o.at, pl.at); eye[1] += Math.sin(q * PI) * 5; fov = lerp(asp > 1 ? 0.72 : 0.9, c.fov, e); cam.shadow = 24; if (view.t >= T) { view.mode = 'play'; }
      } else if (view.mode === 'win') {
        const q = ease(clamp(view.t / 1.6, 0, 1)), a = Math.sin(view.t * 0.35) * 0.45, d = asp > 1 ? 7.4 : 9, f = [F.x || 0, (info.Y || 0) + 1.5, F.z || 0], sh = asp > 1 ? -2.3 : 0, e2 = [f[0] + Math.sin(a) * d - sh, f[1] + 2.4, f[2] + Math.cos(a) * d], a2 = [f[0] - sh, f[1] + 0.3 - (asp < 1 ? 3.7 : 0), f[2]];
        eye = pl.eye.map((v, i) => lerp(v, e2[i], q)); at = pl.at.map((v, i) => lerp(v, a2[i], q)); fov = lerp(c.fov, 0.74, q); cam.far = 1.3;
      } else if (view.mode === 'frog') { const f = [cam.x0 || 0, 0.5, 0], a = Math.sin(view.t * 0.5) * 0.5 + PI; eye = [f[0] + Math.sin(a) * 4, 1.6, f[2] + Math.cos(a) * 4]; at = f; }
      if (cam.shake > 0) { cam.shake = Math.max(0, cam.shake - dt * 1.8); const s = cam.shake * cam.shake * 0.5; eye = eye.map((v) => v + (Math.random() - 0.5) * s); at = at.map((v) => v + (Math.random() - 0.5) * s); }
      cam.eye = eye; cam.at = at; cam.fovy = fov;
    }
    w.introLength = 4.2;

    /* ---------------- one frame ---------------- */
    w.frame = function (g, dt, asp) {
      const real = dt; dt = Math.min(dt, 0.05); time += dt; // the camera keeps real time, even on a slow computer
      updateCam(g, real, asp);
      gfx.fixed(land); gfx.fixed(M.back, info.Y);
      const orbiting = view.mode === 'orbit' || (view.mode === 'intro' && view.t < w.introLength * 0.75), focus = orbiting ? Math.max(9, st.rows.length - 14) : Math.round(g.pose().row);
      drawRows(g, focus); if (st.lock) drawLock(g); if (st.rows.some((d) => d.jet)) drawFountain(g, dt);
      for (const y of g.flies) if (!y.got) { const x = y.col - 7, Y = rowY(y.row) + 0.55 + Math.sin(time * 3 + y.col) * 0.08, z = -y.row, a = time * 1.4 + y.col; gfx.draw(R('fly'), x, Y, z, { yaw: a }); for (const s of [0, PI]) gfx.draw(R('wing'), x, Y + 0.08, z, { yaw: a + s, roll: Math.sin(time * 40) * 0.6, shadow: false }); gfx.particle(x, Y, z, 0.62, 0.36, 0.26, 0.05, 0, 0, 1); gfx.particle(x, Y - 0.5, z, 0.5, 0.18, 0.13, 0.02, 0, 0, 3); }
      const pulse = 1 + Math.sin(time * 4) * 0.08; if (g.phase !== 'won') st.rows[info.top].cells.split('').forEach((ch, c) => { if (ch === 'h') gfx.draw(R('ring'), c - 7, info.Y + 0.05, -info.top, { s: pulse, shadow: false }); });
      if (w.showFrog !== false) drawFrog(g, dt);
      const ck = info.lm.clock; if (ck) { const a = g.f / 600; for (const [k, s] of [[a, 0.62], [a * 12, 0.9]]) gfx.draw(R('hand'), ck.x, ck.y + info.Y, ck.z + info.oz + s * 0.04, { roll: -k, sy: ck.r * s, shadow: false }); if (g.clockStop()) gfx.particle(ck.x, ck.y + info.Y, ck.z + info.oz + 0.4, 2.2, 0.5, 0.4, 0.15, 0, 0, 1); }
      for (const s of info.lm.steam || []) if (Math.random() < 0.3) add({ x: s[0], y: s[1] + info.Y, z: s[2] + info.oz, vy: 1.3, vx: 0.5, g: -0.3, size: rnd(0.4, 0.8), life: 2.4, col: [1, 1, 1], shape: 1, drag: 0.4 });
      if (w.bridgeCars && st.id === 'hunter-bridge') { const q = w.bridgeCars, L = q.z0 - q.z1; for (let i = 0; i < 4; i++) { const t = ((time * 2.2 + i * L / 4) % L), s = i % 2; gfx.draw(T(i === 2 ? 'bus' : 'car'), q.x + (s ? -0.4 : 0.4), q.y, s ? q.z1 + t : q.z0 - t, { yaw: s ? -PI / 2 : PI / 2, tint: CARS[i * 2 % 9] }); } }
      if (env.dark) { const c = cam.at, gk = 0.34 * env.dark; for (const l of lamps) if (Math.abs(l[2] - c[2]) < 24) { gfx.particle(l[0], l[1], l[2], 0.75, gk * 1.4, gk, gk * 0.45, 0, 0, 1); gfx.particle(l[0], l[1] - 1.18, l[2], 1.6, gk * 0.8, gk * 0.55, gk * 0.22, 0, 0, 3); } }
      scene.lamp = env.night ? [F.x || 0, (F.y || 0) + 1.3, (F.z || 0) + 0.3, 1.1] : [0, 0, 0, 0];
      if (info.lm.lightY) { const a = time * 0.55, lz = info.oz - 3; scene.beam = { x: 0, z: lz, a, s: 2.6 }; for (let i = 0; i < 26; i++) { const q = 1 + i * 1.25, f = 0.11 * (1 - i / 26); gfx.particle(Math.sin(a) * q, info.lm.lightY - i * 0.05, lz + Math.cos(a) * q, 0.55 + i * 0.13, f, f * 0.92, f * 0.65, 0, 0, 1); } gfx.particle(0, info.lm.lightY, lz + 0.3, 2.4, 0.8, 0.65, 0.35, 0, 0, 1); } else scene.beam = null;
      if (st.id === 'four-corners') for (let r = 1; r < st.rows.length; r++) if (st.rows[r].t === 'safe' && Math.abs(r - focus) < 12) for (let i = 0; i < 17; i++) { const c = [[0.9, 0.2, 0.12], [0.16, 0.7, 0.24], [0.95, 0.7, 0.2], [0.2, 0.45, 1]][i % 4], q = (0.5 + 0.2 * Math.sin(time * 3 + i * 1.7)); gfx.particle(i - 8, rowY(r) + 1.5 - 0.35 * Math.sin((i % 8) / 8 * PI), -r - 0.42, 0.34, c[0] * q, c[1] * q, c[2] * q, 0, 0, 1); }
      stepParticles(dt); weather();
      gfx.render(cam, env, scene, time);
    };
    w.env = () => env; w.info = () => info; w.time = () => time;
    return w;
  }
  HO.World = World; HO.SKY = SKY;
})(window.HO);
