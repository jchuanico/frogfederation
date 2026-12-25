/* Hop Ontario: the cut scene between stages. A paper map folds open, the frog sets off, and the next landmark
 * pops up like a page in a pop-up book. map.js plans the trip; this file only draws it. World units are the map's. */
'use strict';
(function (HO) {
  const { Build, KIND, MAT, norm } = HO.GL, Mo = HO.Models, { C } = Mo, PI = Math.PI, { clamp, lerp } = HO, ease = (t) => t * t * (3 - 2 * t), span = (t, a, b) => clamp((t - a) / (b - a), 0, 1);

  /* ---------------- landmarks, small enough for a map ---------------- */
  /** Which part of the big landmark to keep: half its width, how far back, and how tall it stands on the map. */
  const CUT = {
    'riverview-zoo': { x: 4.4 }, 'little-lake': { x: 5 }, 'four-corners': { x: 5.6 }, maman: { x: 4.6 }, 'dows-lake': { x: 4.4, h: 1.7 }, 'the-401': { h: 1.6 }, 'harbour-light': { x: 3, h: 2.5 }, 'kensington-market': { x: 6.6 },
    'cn-tower': { h: 4.3, draw: (b, e) => Mo.cnTower(b, 0, 0, 20, e) },
    'toronto-islands': { x: 6.2, h: 2.4, extra: (b) => b.at(4, 3.5, -3.4, (q) => { const n = 12; for (let i = 0; i < n; i++) { const a = i / n * 2 * PI, c = (i + 1) / n * 2 * PI, x = Math.cos(a) * 2.7, y = Math.sin(a) * 2.7; q.hull([[0, 0, 0.05], [0, 0, -0.05], [x, y, 0.06], [x, y, -0.06], [x * 0.98 + 0.05, y + 0.05, 0]], 0xf4f0e2); q.hull([[x, y, 0.08], [x, y, -0.08], [Math.cos(c) * 2.7, Math.sin(c) * 2.7, 0.08], [Math.cos(c) * 2.7, Math.sin(c) * 2.7, -0.08], [x * 0.95, y * 0.95, 0]], C.red); q.box(x, y - 0.5, 0, 0.5, 0.45, 0.5, [C.yellow, 0x2b8fc4, C.red][i % 3]); } }) },
    'lift-lock': { h: 2.5, draw: (b) => { // three concrete towers, one tub up and one tub down
      const c = 0xcfcabd, d = 0xb9b4a6; for (const x of [-4.4, 0, 4.4]) { b.box(x, 0, 0, 1.5, 7, 2.6, c, { top: [0.86, 0.9] }); b.box(x, 7, 0, 1.5, 0.35, 2.6, d); b.box(x, 7.35, 0, 0.9, 0.7, 1.4, 0x3f5f4a, { top: [0.5, 0.5] }); for (let i = 0; i < 3; i++) b.box(x, 1.4 + i * 1.8, 1.25, 0.5, 0.9, 0.12, 0x5b6470); }
      b.box(0, 0, -2.2, 10.4, 5, 2, d); [[-2.2, 5], [2.2, 0.4]].forEach(([x, y]) => { b.cyl(x, 0, 0, 0.5, 0.5, y, 12, C.steel); b.box(x, y, 0.3, 2.7, 1.1, 3.4, 0x3d5a73); b.box(x, y + 1.0, 0.3, 2.4, 0.14, 3.1, 0x5fc7e8); b.hull([[x - 0.4, y + 1.1, 1], [x + 0.4, y + 1.1, 1], [x - 0.4, y + 1.1, -0.6], [x + 0.4, y + 1.1, -0.6], [x, y + 1.7, 1.3], [x, y + 1.6, -0.8]], C.white); });
      for (const x of [-4.4, 4.4]) Mo.pole(b, x, 7.9, 0, 2, 0.9); } },
  };
  /** Keep only the triangles for which test(middle) is true. */
  function crop(b, test) {
    const P = b.p.a, N = b.n.a, K = b.c.a, n = b.p.n / 9; let o = 0;
    for (let i = 0; i < n; i++) { const p = i * 9, x = (P[p] + P[p + 3] + P[p + 6]) / 3, y = (P[p + 1] + P[p + 4] + P[p + 7]) / 3, z = (P[p + 2] + P[p + 5] + P[p + 8]) / 3; if (!test(x, y, z)) continue; if (o !== i) { P.copyWithin(o * 9, p, p + 9); N.copyWithin(o * 12, i * 12, i * 12 + 12); K.copyWithin(o * 12, i * 12, i * 12 + 12); } o++; }
    b.p.n = o * 9; b.n.n = b.c.n = o * 12; return b;
  }
  function mini(gfx, stage) {
    const c = CUT[stage.id] || {}, X = c.x || 6.5, b = new Build(23), e = HO.SKY[stage.sky] || HO.SKY.noon, big = Mo.landmarks[stage.id]; b.fine = false;
    if (c.draw) c.draw(b, e); else if (big) { big(b, e, HO.rng(stage.id.length * 977 + stage.name.charCodeAt(0))); crop(b, (x, y, z) => Math.abs(x - (c.cx || 0)) < X && z > -(c.z || 9) && y < (c.y || 99)); } if (c.extra) c.extra(b);
    const P = b.p.a, n = b.p.n; let y1 = 0, x0 = 99, x1 = -99, z0 = 99, z1 = -99; for (let i = 0; i < n; i += 3) { y1 = Math.max(y1, P[i + 1]); x0 = Math.min(x0, P[i]); x1 = Math.max(x1, P[i]); z0 = Math.min(z0, P[i + 2]); z1 = Math.max(z1, P[i + 2]); }
    const k = Math.min(2.9 / (x1 - x0), (c.h || 2.3) / y1), cx = (x0 + x1) / 2; for (let i = 0; i < n; i += 3) { P[i] = (P[i] - cx) * k; P[i + 1] *= k; P[i + 2] = (P[i + 2] - z1) * k; } return gfx.mesh(b);
  }

  /* ---------------- things only the map has ---------------- */
  const PAPER = [255, 250, 236], models = {
    plane(b) { // a folded paper plane, nose toward +x
      const w = [250, 248, 240], w2 = [226, 226, 222], r = [232, 67, 45]; for (const s of [-1, 1]) { b.tri([1.35, 0.16, 0], [-0.95, 0.24, s * 0.98], [-0.95, 0.12, s * 0.1], w, 0, [0, -9, 0]); b.tri([1.35, 0.15, 0], [-0.95, 0.23, s * 0.98], [-0.95, 0.11, s * 0.1], w2, 0, [0, 9, 0]); b.tri([1.35, 0.15, 0], [-0.95, 0.12, s * 0.1], [-0.95, -0.3, 0], w2, 0, [0, 0, -s * 9]); b.tri([-0.95, 0.245, s * 0.98], [-0.95, 0.205, s * 0.7], [-0.2, 0.23, s * 0.66], r, 0, [0, -9, 0]); }
      b.tri([-0.95, 0.12, 0.1], [-0.95, 0.12, -0.1], [-0.95, -0.3, 0], w2, 0, [9, 0, 0]);
    },
    cloud(b) { for (const [x, y, z, r] of [[0, 0, 0, 0.8], [0.8, -0.08, 0.1, 0.58], [-0.8, -0.1, 0, 0.55], [0.3, 0.3, -0.1, 0.55], [-0.3, 0.02, 0.35, 0.5]]) b.blob(x, y, z, r * 1.15, r * 0.62, r * 0.8, [250, 250, 252], { rough: 0.05 }); },
    dash(b) { b.box(0, 0, 0, 0.16, 0.05, 0.34, [255, 255, 255], { kind: KIND.paint, edge: 0.02 }); },
    pin(b) { b.cyl(0, 0, 0, 0.03, 0.03, 0.9, 6, C.white); b.tri([0.02, 0.9, 0], [0.55, 0.72, 0.02], [0.02, 0.54, 0], [255, 255, 255], KIND.paint, [0, 0.7, -9]); b.tri([0.02, 0.9, -0.01], [0.55, 0.72, 0], [0.02, 0.54, -0.01], [255, 255, 255], KIND.paint, [0, 0.7, 9]); b.cyl(0, 0, 0, 0.16, 0.12, 0.05, 10, C.white); },
  };
  const LANDS = [[214, 197, 138], [226, 178, 128], [196, 205, 132], [221, 166, 142], [180, 198, 150], [232, 206, 128]]; // one paper colour for each country
  const hue = (name) => (name === 'Canada' ? [139, 196, 98] : LANDS[[...name].reduce((n, c) => n * 31 + c.charCodeAt(0), 7) % LANDS.length]);
  const SKY = Object.assign({}, HO.SKY.noon, { sun: norm([-0.62, 0.78, 0.42]), sunCol: [2.55, 2.2, 1.72], amb: [0.6, 0.72, 0.92], hor: [0.62, 0.85, 0.96], top: [0.2, 0.55, 0.92], fog: [24, 46, 0.92], weather: '' });

  const BASE = HO.Map.PLATE;

  function Travel(gfx, world) {
    const own = {}, model = (k) => own[k] || (own[k] = (() => { const b = new Build(4); b.skin = MAT.sheet; b.jit = 0.02; models[k](b); return gfx.mesh(b); })()), rnd = (a, b) => a + (b - a) * Math.random();
    const S = { trip: null, t: 0, done: true }, cam = { eye: [0, 9, 9], at: [0, 0, 0], fovy: 0.6, soft: 0.7 }; let land = null, scene = {}, minis = [], T = null, clouds = [], dashes = [], pins = [], H = 0.3, time = 0, popped = false, arrived = false, last = '';
    const free = () => { gfx.free(land); gfx.free(scene.signs); minis.forEach(gfx.free); land = null; scene = {}; minis = []; };

    /* ---------------- cutting the map out of paper ---------------- */
    function build(trip) {
      const { box: B, strips, at, coast, borders, states, rivers, roads, names } = T, b = new Build(8), r = HO.rng(Math.round(trip.km * 10) + trip.to.id.length), local = trip.local, U = [0, 1, 0]; b.skin = MAT.sheet; b.jit = 0; H = local ? 0.24 : 0.32;
      const ink = (c) => b.ink(c), flat = (p, q, y, c, w) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); if (d < 1e-4) return; const nx = (q[1] - p[1]) / d * w / 2, nz = -(q[0] - p[0]) / d * w / 2, a = [p[0] + nx, y, p[1] + nz], e = [q[0] + nx, y, q[1] + nz], f = [q[0] - nx, y, q[1] - nz], g = [p[0] - nx, y, p[1] - nz]; b.raw(a, e, f, U, U, U, c); b.raw(a, f, g, U, U, U, c); };
      // the bend between two bits of line: only the open corner on the outside is filled
      const bend = (o, p, q, y, c, w) => { const u = Math.atan2(p[1] - o[1], p[0] - o[0]), v = Math.atan2(q[1] - p[1], q[0] - p[0]), d = Math.atan2(Math.sin(v - u), Math.cos(v - u)); if (Math.abs(d) < 0.004) return; const n = Math.ceil(Math.abs(d) / 0.7), s = d > 0 ? -PI / 2 : PI / 2, at = (k) => [p[0] + Math.cos(u + s + d * k) * w / 2, y, p[1] + Math.sin(u + s + d * k) * w / 2]; for (let i = 0; i < n; i++) b.raw([p[0], y, p[1]], at(i / n), at((i + 1) / n), U, U, U, c); };
      const north = Math.min(trip.a[1], trip.b[1]) - (HO.plainModels ? 14 : 24), inside = (p, m = 0.6) => p[0] > B[0] - m && p[0] < B[1] + m && p[1] > Math.max(B[2], north) - m && p[1] < B[3] + m; // beyond `north` the haze hides small things
      // the sea, in three sheets of paper that get lighter toward the shore
      const far = 90; b.box(0, -0.2, 0, 2 * far, 0.2, 2 * far, [38, 130, 186], { edge: 0 });
      const shore = [[local ? 1.5 : 1.7, 0.03, ink([58, 156, 205])], [local ? 0.7 : 0.8, 0.06, ink([104, 194, 222])]]; for (const l of coast) for (let i = 0; i + 1 < l.length; i++) if (inside(l[i]) || inside(l[i + 1])) { const o = i ? l[i - 1] : l[0][0] === l[l.length - 1][0] && l[0][1] === l[l.length - 1][1] ? l[l.length - 2] : null; for (const [w, y, c] of shore) { flat(l[i], l[i + 1], y, c, w); if (o) bend(o, l[i], l[i + 1], y, c, w); } }
      // the land: flat tops, and cream edges like cut cardboard
      const tops = new Map(), top = (id) => { if (!tops.has(id)) tops.set(id, ink(T.base ? [158, 204, 118] : hue(HO.MAP.lands[id][0]))); return tops.get(id); };
      for (const [id, z0, z1, l0, r0, l1, r1] of strips) { const c = top(id), e = 0.004; b.raw([l0, H, z0 - e], [r0, H, z0 - e], [r1, H, z1 + e], U, U, U, c); b.raw([l0, H, z0 - e], [r1, H, z1 + e], [l1, H, z1 + e], U, U, U, c); }
      const edge = ink([246, 232, 200]); for (const l of coast) for (let i = 0; i + 1 < l.length; i++) { const p = l[i], q = l[i + 1]; if (!inside(p) && !inside(q)) continue; const d = Math.hypot(q[0] - p[0], q[1] - p[1]); if (d < 1e-4) continue; const n = [(q[1] - p[1]) / d, 0, -(q[0] - p[0]) / d], mx = (p[0] + q[0]) / 2, mz = (p[1] + q[1]) / 2, s = 0.05, one = at(mx + n[0] * s, mz + n[2] * s) >= 0, two = at(mx - n[0] * s, mz - n[2] * s) >= 0; if (one === two) continue; const m = one ? [-n[0], 0, -n[2]] : n; b.raw([p[0], 0, p[1]], [q[0], 0, q[1]], [q[0], H, q[1]], m, m, m, edge); b.raw([p[0], 0, p[1]], [q[0], H, q[1]], [p[0], H, p[1]], m, m, m, edge); const o = ink([252, 243, 219]); flat(p, q, H + 0.004, o, 0.07); }
      const dry = (x, z) => at(x, z) >= 0, line = (l, w, y, c, on, off) => { let s = 0; for (let i = 0; i + 1 < l.length; i++) { const p = l[i], q = l[i + 1], d = Math.hypot(q[0] - p[0], q[1] - p[1]); if (!inside(p) && !inside(q)) { s += d; continue; } const n = Math.max(1, Math.ceil(d / 0.12)); const spot = (k) => [lerp(p[0], q[0], k), lerp(p[1], q[1], k)]; let from = -1; for (let j = 0; j <= n; j++) { if (j < n) s += d / n; const m = spot((j + 0.5) / n), show = j < n && !(off && s % (on + off) > on) && dry(m[0], m[1]); if (show && from < 0) from = j; else if (!show && from >= 0) { flat(spot(from / n), spot(j / n), y, c, w); from = -1; } } if (!off && w > 0.1 && i && dry(p[0], p[1])) bend(l[i - 1], p, q, y, c, w); } };
      for (const v of rivers) line(v.pts, v.rank < 4 ? 0.17 : v.rank < 7 ? 0.12 : 0.07, H + 0.008, ink([84, 176, 214]));
      for (const l of states) line(l, 0.05, H + 0.012, ink([120, 104, 84]), 0.2, 0.16); for (const l of borders) line(l, 0.075, H + 0.014, ink([150, 78, 62]), 0.32, 0.14);
      roads.forEach((l, i) => { line(l, i < 2 ? 0.42 : 0.32, H + 0.008, ink([238, 226, 196])); line(l, i < 2 ? 0.34 : 0.24, H + 0.012, ink([255, 250, 234])); });
      // where a road or railway meets water, the map gets a strip of land to carry it
      const R = HO.Map.RIDES[trip.by], main = trip.main.line, dryRide = !trip.main.hops && !R.wet && !R.air && !R.bare; if (dryRide) for (let q = 0; q < main.len; q += 0.3) { const p = HO.Map.along(main, q); if (![[0, 0], [0.35, 0], [-0.35, 0], [0, 0.35], [0, -0.35]].every((o) => dry(p.x + o[0], p.z + o[1]))) b.at(p.x, 0, p.z, Math.atan2(p.dx, p.dz), (u) => { u.box(0, 0, 0, 0.74, H + 0.004, 0.42, edge, { edge: 0 }); }); }
      // round bases for the landmarks, so they never stand in the water
      const ends = [trip.a, trip.b]; for (const s of ends) { b.cyl(s[0], 0, s[1] - 0.7, BASE, BASE, H + 0.02, 24, [252, 243, 219]); b.cyl(s[0], H + 0.02, s[1] - 0.7, BASE - 0.13, BASE - 0.13, 0.03, 24, local ? [196, 226, 150] : [176, 218, 128]); }
      // the map has been folded: a dark and a light line along every crease
      const cx = (trip.a[0] + trip.b[0]) / 2 + 2.2, cz = (trip.a[1] + trip.b[1]) / 2 + 1.4, fold = 7.4; for (const s of [0, 1]) { const from = B[s ? 2 : 0], to = B[s ? 3 : 1], c0 = s ? cz : cx; for (let v = c0 - Math.floor((c0 - from) / fold) * fold; v < to; v += fold) for (let u = B[s ? 0 : 2]; u < B[s ? 1 : 3]; u += 0.3) { const x = s ? u + 0.15 : v, z = s ? v : u + 0.15, on = at(x, z); const y = on >= 0 ? H + 0.005 : 0.065, k = on >= 0 ? tops.get(on) : null, g = (f) => (k ? [k[0] * f, k[1] * f, k[2] * f, k[3]] : ink([70 * f, 168 * f, 212 * f])); if (!k) continue; for (const [o, f] of [[-0.022, 0.86], [0.022, 1.12]]) { const a = s ? [u, v + o] : [v + o, u], e = s ? [u + 0.3, v + o] : [v + o, u + 0.3]; if (at(a[0], a[1]) === on && at(e[0], e[1]) === on) flat(a, e, y, g(f).map((q) => Math.min(255, q)), 0.044); } } }
      // little houses, trees and hills where nothing else is
      const clear = (x, z, m) => ends.every((s) => Math.hypot(s[0] - x, s[1] - 0.7 - z) > BASE + 0.4 + m && !(Math.abs(s[0] - x) < 2.9 && z > s[1] && z < s[1] + 4.2)) && HO.Map.nearLine(trip, x, z) > 0.75 + m && !names.some((q) => q.text && Math.abs(q.x - x) < q.w / 2 + 0.3 && Math.abs(q.z - z) < q.h / 2 + 0.4) && [[0.3, 0], [-0.3, 0], [0, 0.3], [0, -0.3]].every((o) => dry(x + o[0], z + o[1]));
      const offRoad = (x, z) => roads.every((l) => l.every((p) => Math.abs(p[0] - x) + Math.abs(p[1] - z) > 0.62)); b.fine = false; b.jit = 0.05;
      const tree = (x, z, s) => (r.next() < 0.55 ? b.cyl(x, H, z, 0.2 * s, 0, 0.62 * s, 7, r.pick([[62, 142, 88], [74, 156, 92], [52, 126, 84]])) : (b.box(x, H, z, 0.05, 0.16 * s, 0.05, [122, 84, 52]), b.blob(x, H + 0.32 * s, z, 0.2 * s, 0.22 * s, 0.2 * s, r.pick([[96, 178, 82], [120, 190, 84], [86, 162, 78]]), { rough: 0.1 })));
      const house = (x, z, s) => { const w = r.range(0.3, 0.46) * s, d = r.range(0.28, 0.38) * s, h = r.range(0.2, 0.5) * s, c = r.pick([[250, 240, 214], [236, 204, 160], [205, 120, 92], [226, 232, 236], [242, 214, 130], [170, 200, 214]]); b.box(x, H, z, w, h, d, c); b.gable(x, H + h, z, w * 1.12, 0.16 * s, d * 1.16, r.pick([[196, 78, 58], [96, 104, 122], [146, 92, 66], [82, 134, 122]])); };
      for (const l of roads) for (let q = 0.4; q < l.len; q += 0.52) for (const s of [-1, 1]) { if (r.next() < 0.3) continue; const p = HO.Map.along(l, q), d = Math.hypot(p.dx, p.dz) || 1, o = 0.52 + r.next() * 0.1, x = p.x - p.dz / d * o * s, z = p.z + p.dx / d * o * s; if (!inside([x, z]) || !clear(x, z, -0.1) || roads.some((k) => k !== l && k.some((v) => Math.abs(v[0] - x) + Math.abs(v[1] - z) < 0.55))) continue; if (r.next() < 0.8) b.at(x, 0, z, Math.atan2(p.dx, p.dz) + PI / 2, (u) => house(0, 0, r.range(0.85, 1.2))); else tree(x, z, r.range(0.7, 1)); }
      const X = B[1] - B[0], Z = B[3] - B[2]; for (let i = 0, n = 0; i < 1500 && n < (local ? 230 : 150) * (HO.plainModels ? 0.45 : 1); i++) { const x = B[0] + r.next() * X, z = B[2] + r.next() * Z; if (!inside([x, z]) || !clear(x, z, 0) || !offRoad(x, z)) continue; n++; if (local && r.next() < 0.22) house(x, z, r.range(0.8, 1.1)); else if (local) tree(x, z, r.range(0.7, 1.1)); else for (let j = 0; j < 4; j++) { const u = x + r.range(-0.55, 0.55), v = z + r.range(-0.4, 0.4); if (clear(u, v, -0.1)) tree(u, v, r.range(0.5, 0.85)); } }
      for (const q of names) if (q.dot) { const [x, z] = q.dot; b.cyl(x, H, z, 0.13, 0.13, 0.05, 10, [232, 67, 45]); for (const o of [[-0.34, -0.12], [0.32, -0.2], [0.02, -0.4]]) if (dry(x + o[0], z + o[1])) house(x + o[0], z + o[1], 0.62); }
      land = gfx.mesh(b);
      scene = { signs: gfx.signMesh(names.filter((q) => q.text).map((q) => Object.assign({ text: q.kind === 'water' ? q.text.toUpperCase() : q.text, x: q.x, z: q.z, w: q.w, h: q.h, flat: true, y: H + 0.06 }, q.kind === 'water' ? { fg: '#0f4f78', y: 0.1, font: '400' } : q.kind === 'stop' ? { fg: '#12312b', rim: '#fffdf4' } : { fg: '#3a3126', rim: '#fff8e2' }))) };
      minis = [trip.from, trip.to].map((s) => mini(gfx, s));
      dashes = []; const all = trip.legs.reduce((n, l) => n + l.line.len, 0); let s = 0; for (const l of trip.legs) { for (let q = 0.3; q < l.line.len - 0.2; q += 0.62) { const p = HO.Map.along(l.line, q); dashes.push({ x: p.x, z: p.z, yaw: Math.atan2(p.dx, p.dz), u: (s + q) / all, y: dry(p.x, p.z) || (dryRide && l === trip.main) ? H + 0.01 : 0.09, k: 0 }); } s += l.line.len; }
      pins = local ? HO.STAGES.filter((q) => q.city === trip.to.city && q !== trip.from && q !== trip.to).map((q) => trip.put(q.at)).filter((p) => ends.every((s) => Math.hypot(p[0] - s[0], p[1] - s[1]) > 2.2) && inside(p, -2)) : [];
      clouds = Array.from({ length: local ? 3 : 7 }, (_, i) => ({ x: B[0] + r.next() * X, y: r.range(3.6, 5.4), z: lerp(trip.a[1], trip.b[1], r.next()) + (i % 2 ? r.range(-9, -4.5) : r.range(3, 6)), s: r.range(0.7, 1.3), v: r.range(0.25, 0.6) }));
    }

    /** Get a trip ready. Call frame() until S.done. */
    S.start = (from, to, calm) => { free(); S.trip = HO.Map.plan(from, to); T = HO.Map.terrain(S.trip); S.t = 0; S.done = false; S.calm = !!calm; popped = false; arrived = false; last = ''; world.particles.length = 0; build(S.trip); return S.trip; };
    S.stop = () => { free(); S.trip = null; S.done = true; world.particles.length = 0; };
    S.say = () => {}; // told about: hop, board, go, pop, land, arrive

    /* ---------------- camera ---------------- */
    function look(asp, p) {
      const { trip, t } = S, { a, b, main } = trip, wide = asp > 1, tan = Math.tan(cam.fovy / 2), q = trip.legs.flatMap((l) => l.line), xs = q.map((v) => v[0]), zs = q.map((v) => v[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), z0 = Math.min(...zs), z1 = Math.max(...zs), mid = [(x0 + x1) / 2, 0, (z0 + z1) / 2 - 0.7];
      const all = Math.max((x1 - x0 + 5) / (2 * tan * asp), (z1 - z0 + 5.5) * 0.86 / (2 * tan)), D = Math.min(all, wide ? 30 : 27), hold = clamp(D / all, 0.35, 1) * 0.72; // how much stays on the middle of the route
      const follow = [lerp(p.x, mid[0], hold), 0, lerp(p.z, mid[2], hold)], close = asp > 1.9 ? 11.4 : wide ? 9.8 : 13.5, up = trip.to.id === 'cn-tower' ? 2 : 1;
      const w1 = ease(span(t, trip.start * 0.3, main.t0 + main.T * 0.34)), w2 = ease(span(t, main.t0 + main.T * 0.6, trip.arrive + 0.35)); S.high = S.calm ? 1 : w1 * (1 - w2); const A = [a[0], 0.95, a[1] - 0.5], Z = [b[0], (wide ? 0.72 : 0.5) * up, b[1] - 0.1], v = (i) => lerp(lerp(A[i], follow[i], w1), Z[i], w2);
      let at = [v(0), v(1), v(2)], d = lerp(lerp(close, D * (trip.local ? 0.96 : 0.92), w1), close * (up > 1 ? 1.34 : 0.96), w2), pitch = lerp(lerp(0.52, 0.98, w1), 0.47, w2), yaw = lerp(lerp(0.32, 0, w1), -0.28, w2) + Math.sin(t * 0.5) * 0.03;
      if (S.calm) { at = mid; d = all; pitch = 0.98; yaw = 0; }
      cam.at = at; cam.eye = [at[0] + Math.sin(yaw) * Math.cos(pitch) * d, at[1] + Math.sin(pitch) * d, at[2] + Math.cos(yaw) * Math.cos(pitch) * d]; cam.far = Math.max(1, d / 17); cam.shadow = clamp(d * 0.85, 13, 34);
    }

    /* ---------------- one frame ---------------- */
    const spring = (k) => (k <= 0 ? 0 : k >= 1 ? 1 : 1 - Math.cos(k * PI * 2.6) * Math.exp(-k * 4.6)); // folds up, swings a little past, settles
    function standing(m, p, k) { if (k <= 0.001) return; gfx.draw(m, p[0], H + 0.05, p[1] - 1.25, { pitch: -(1 - k) * PI / 2, sy: Math.max(0.05, Math.min(1, k + 0.2)), base: H }); }
    function frame(dt, asp) {
      const { trip } = S; if (!trip) return; const real = dt; dt = Math.min(dt, 0.05); time += dt; S.t = Math.min(trip.time, S.t + real); const t = S.t, p = HO.Map.pose(trip, t), R = HO.Map.RIDES[trip.by], { main } = trip, end = main.t0 + main.T, ground = (x, z) => (T.at(x, z) >= 0 || [trip.a, trip.b].some((s) => Math.hypot(s[0] - x, s[1] - 0.7 - z) < BASE) ? H + 0.05 : 0.07);
      look(asp, p); gfx.fixed(land); standing(minis[0], trip.a, 1); standing(minis[1], trip.b, spring(span(t, trip.pop, trip.pop + 1.1)));
      if (!popped && t >= trip.pop + 0.16) { popped = true; S.say('pop'); world.puff('confetti', trip.b[0], H, trip.b[1], 46); world.puff('dust', trip.b[0], H, trip.b[1] - 0.6, 16); }
      const cityTint = HO.Mesh.rgb(parseInt((trip.B.colour || '#e8432d').slice(1), 16)).map((v) => v / 255); for (const q of pins) gfx.draw(model('pin'), q[0], ground(q[0], q[1]) - 0.05, q[1], { tint: cityTint, yaw: Math.sin(time * 1.6 + q[0]) * 0.25 });
      for (const d of dashes) { const on = p.u >= d.u; d.k += ((on ? 1 : 0) - d.k) * Math.min(1, dt * 14); const s = 1 + Math.sin(d.k * PI) * 0.7; gfx.draw(model('dash'), d.x, d.y, d.z, { yaw: d.yaw, s, tint: on ? [0.93, 0.3, 0.2] : [1, 1, 0.97], shadow: false }); }
      for (const c of clouds) { c.x += c.v * dt; if (c.x > T.box[1]) c.x = T.box[0]; const gx = c.x, gz = c.z - c.y * 0.67, k = c.s * ease(clamp(S.high * 2.2 - 0.5, 0, 1)) * ease(clamp((Math.min(Math.hypot(gx - p.x, gz - p.z), Math.hypot(gx - trip.b[0], gz - trip.b[1])) - 1.9) / 1.4, 0, 1)); /* clouds make way for the frog */ if (k > 0.02) gfx.draw(model('cloud'), c.x, c.y + Math.sin(time * 0.6 + c.z) * 0.12, c.z, { s: k }); }

      if (t < trip.pop + 0.1) for (const s of [-1, 1]) gfx.draw(model('dash'), trip.b[0], H + 0.055, trip.b[1] - 0.7, { yaw: s * PI / 4, sx: 2.2, sz: 5.4 + Math.sin(time * 5) * 0.4, tint: [0.93, 0.3, 0.2], shadow: false }); // X marks the spot

      // the vehicle
      let fx = p.x, fz = p.z, fy = ground(p.x, p.z) + p.y, dir = p.dir, pitch = 0, roll = 0, leap = p.hop > 0.12 && p.hop < 0.88, sq = 1; const style = Mo.FROGS[world.frogStyle] || Mo.FROGS.green;
      if (p.ride) {
        const q = p.ride, live = p.by === trip.by && p.moving, wet = R.wet, y = wet ? 0.07 : R.air ? H + 0.35 : H + 0.06, bob = wet ? Math.sin(time * 3) * 0.03 : live && !R.air ? Math.abs(Math.sin(time * 16)) * 0.025 : 0, yaw = q.dir - PI / 2, Y = y + q.y + bob; let tilt = wet ? Math.sin(time * 2.2) * 0.05 : 0;
        if (R.air) { const e = HO.Map.along(main.line, q.s + 0.6), g = HO.Map.along(main.line, q.s - 0.6); let turn = Math.atan2(e.dx, e.dz) - Math.atan2(g.dx, g.dz); turn = Math.atan2(Math.sin(turn), Math.cos(turn)); tilt = clamp(-turn * 2.4, -0.6, 0.6) + Math.sin(time * 2.4) * 0.05; }
        const grow = spring(span(t, trip.start * 0.15, trip.start * 0.15 + 0.6)), nose = R.air && live ? HO.Map.pose(trip, t).pitch || 0 : 0;
        const put = (m, x, yy, z, w, o = {}) => gfx.draw(m, x, yy, z, Object.assign({ yaw: w, s: R.s * grow, tint: R.tint, base: y }, o));
        if (R.k) { const m = R.set === 'travel' ? model(R.k) : world.model(R.set, R.k); put(m, q.x, Y, q.z, yaw, { roll: nose, pitch: tilt });
          (R.cars || []).forEach((k, i) => { const s = q.s - (i + 1) * R.gap, big = clamp(1 + s / (R.gap * 0.8), 0, 1), c = HO.Map.along(main.line, Math.max(0, s)), d = Math.atan2(c.dx, c.dz); if (big > 0.05) put(world.model(R.set, k), c.x, y + (live ? Math.abs(Math.sin(time * 16 + i)) * 0.02 : 0), c.z, d - PI / 2, { s: R.s * big }); }); /* the cars come out one by one */ }
        if (live) {
          if (R.smoke && Math.random() < 0.5) world.puff('dust', q.x, y + 0.75, q.z, 2, [1, 1, 1]); if (wet && Math.random() < 0.5) world.puff('dust', q.x - Math.sin(q.dir) * 0.7, 0.08, q.z - Math.cos(q.dir) * 0.7, 2, [0.86, 0.97, 1]); if (!wet && !R.air && !R.smoke && Math.random() < 0.3) world.puff('dust', q.x - Math.sin(q.dir) * 0.9, y, q.z - Math.cos(q.dir) * 0.9, 1);
          if (R.air) for (const s of [-1, 1]) gfx.particle(q.x - Math.sin(q.dir) * 1.1 + Math.cos(q.dir) * s * 0.9, Y + 0.2, q.z - Math.cos(q.dir) * 1.1 - Math.sin(q.dir) * s * 0.9, 0.16, 1, 1, 1, 0.8, 0, 1);
        }
        // the frog: hops on, rides, hops off
        const on = span(t, main.t0 - 0.34, main.t0), off = span(t, end, end + 0.34), k = R.k ? Math.min(on, 1 - off) : 0, seat = R.seat || [0, 0], sx = q.x + Math.sin(q.dir) * seat[0] * R.s, sz = q.z + Math.cos(q.dir) * seat[0] * R.s, sy = Y + seat[1] * (R.set === 'travel' ? 1 : 1) + (R.air ? seat[0] * nose : 0);
        if (R.k) { const nx = Math.cos(q.dir), nz = -Math.sin(q.dir), n = nz > 0.15 || (nz > -0.15 && nx > 0) ? 1.12 : -1.12, side = (main === trip.legs[0] && t < main.t0) || (main === trip.legs[trip.legs.length - 1] && t >= end) ? [q.x + nx * n, q.z + nz * n] : null; /* beside it, on our side */ const gx = side ? side[0] : p.x, gz = side ? side[1] : p.z, gy = side ? H + 0.05 : fy; fx = lerp(gx, sx, k); fz = lerp(gz, sz, k); fy = lerp(gy, sy, k) + Math.sin(k * PI) * 0.7; leap = leap || (k > 0.08 && k < 0.92); if (side && k < 0.5) dir = 0.25; else dir = q.dir; if (k === 1) { pitch = R.air ? -nose : 0; roll = R.air ? -tilt * 0.8 : 0; leap = false; } if (k === 1 && live) sq = 1 + Math.sin(time * 9) * 0.03; }
        else { roll = Math.sin(time * 7) * 0.16; dir += Math.sin(time * 7) * 0.3; if (live && Math.random() < 0.4) world.puff('dust', fx, 0.08, fz, 1, [1, 1, 1]); } // skating
      }
      if (t > trip.arrive + 0.3) { const j = Math.abs(Math.sin((t - trip.arrive) * 6)); fy += j * 0.4; leap = j > 0.5; dir = 0.2 + Math.sin(t * 2) * 0.4; } else if (t < trip.start * 0.7 && !S.calm) dir = 0.3;
      const o = { yaw: dir + PI, pitch, roll, s: 0.92, sy: sq, tint: style.tint, base: H }; gfx.draw(leap ? world.frogs.frogLeap : world.frogs.frogSit, fx, fy, fz, o); if (style.hat) gfx.draw(world.model('hats', style.hat), fx, fy, fz, Object.assign({}, o, { tint: undefined })); S.frog = [fx, fy, fz];

      // tell the page what happens, once each
      const step = STEP(trip, p), beat = p.leg + step; if (beat !== last) { last = beat; if (step !== 'wait') S.say(step === 'end' ? 'land' : step === 'ride' ? 'go' : 'hop'); } if (!arrived && t >= trip.arrive) { arrived = true; S.say('arrive'); }
      world.stepParticles(dt); gfx.render(cam, SKY, scene, time); if (S.t >= trip.time) S.done = true;
    }
    const STEP = (trip, p) => { const l = trip.legs[p.leg]; return p.k >= 1 ? 'end' : p.k <= 0 ? 'wait' : l.hops ? 'h' + Math.floor(p.k * l.hops) : 'ride'; };
    S.frame = frame; S.cam = cam; S.terrain = () => T;
    return S;
  }
  HO.Travel = Travel; Object.assign(Travel, { mini, CUT, crop });
})(window.HO);
