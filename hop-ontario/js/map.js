/* Hop Ontario: plans the frog's trips on the travel map. It works anywhere on Earth: it needs nothing but
 * [latitude, longitude] of two places. No page and no drawing here, so tests can run it in Node.
 *   Map.plan(from, to)    how to get from one stage to another: vehicle, route, timing
 *   Map.pose(trip, t)     where the frog is, t seconds into the trip
 *   Map.terrain(trip)     the land, water, borders and names around the route, ready to be built
 * One trip has its own scale: the route is always 11 to 26 units long, for 300 metres or for 10,000 km. */
'use strict';
(function (HO) {
  const RAD = Math.PI / 180, EARTH = 6371, { clamp, lerp } = HO, ease = (t) => t * t * (3 - 2 * t);
  const hyp = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);

  /** How the frog can travel. s: size, seat: where it sits [forward, up], wet: needs water, cars: what it pulls. */
  const RIDES = {
    hop: { say: 'On foot' },
    skate: { say: 'On skates', wet: true },
    bus: { say: 'By bus', set: 'things', k: 'bus', s: 0.62, seat: [0.1, 0.65] },
    car: { say: 'By car', set: 'things', k: 'car', s: 0.95, seat: [-0.08, 0.62], tint: [0.95, 0.28, 0.2] },
    bike: { say: 'By bike', set: 'things', k: 'bike', s: 1.25, seat: [-0.05, 0.42], bare: true, tint: [0.2, 0.55, 0.95] },
    horse: { say: 'On horseback', set: 'things', k: 'horse', s: 0.9, seat: [0, 0.8] },
    streetcar: { say: 'By streetcar', set: 'things', k: 'streetcar', s: 0.42, seat: [0.6, 0.6] },
    go: { say: 'By GO train', set: 'rolling', k: 'loco', s: 0.36, seat: [-0.2, 0.63], cars: ['coach', 'coach'], gap: 2.45, smoke: true },
    train: { say: 'By train', set: 'rolling', k: 'exloco', s: 0.36, seat: [-0.3, 0.62], cars: ['excoach', 'excoach', 'excoach'], gap: 2.45, smoke: true },
    canoe: { say: 'By canoe', set: 'things', k: 'canoe', s: 0.95, seat: [-0.1, 0.06], wet: true, tint: [0.95, 0.32, 0.2] },
    sail: { say: 'By sailboat', set: 'things', k: 'sail', s: 0.72, seat: [-0.62, 0.12], wet: true, tint: [0.98, 0.98, 0.95] },
    tour: { say: 'By tour boat', set: 'things', k: 'tour', s: 0.46, seat: [1.0, 0.04], wet: true },
    ferry: { say: 'By ferry', set: 'things', k: 'ferry', s: 0.4, seat: [1.0, 0.06], wet: true },
    plane: { say: 'By paper plane', set: 'travel', k: 'plane', s: 1, seat: [-0.1, 0.12], air: true },
  };

  /** Water and streets inside our cities, drawn by hand and only roughly right. A new city works without any.
   *  line: a river `w` metres wide, ring: a lake or harbour, isle: land in the water, roads: main streets. */
  const TOWN = {
    peterborough: {
      names: [['Little Lake', 44.2966, -78.3068]],
      water: [
        { w: 95, line: [[44.3700, -78.2880], [44.3575, -78.2890], [44.3500, -78.2945], [44.3430, -78.3000], [44.3370, -78.3055], [44.3300, -78.3090], [44.3200, -78.3122], [44.3130, -78.3130], [44.3066, -78.3127], [44.3015, -78.3125], [44.2985, -78.3110], [44.2965, -78.3100], [44.2945, -78.3125], [44.2890, -78.3165], [44.2800, -78.3170], [44.2700, -78.3260]] },
        { w: 40, line: [[44.2968, -78.3085], [44.2975, -78.3020], [44.3020, -78.3000], [44.3079, -78.3003], [44.3160, -78.2985], [44.3280, -78.2925], [44.3420, -78.2875], [44.3540, -78.2860]] },
        { ring: [[44.2992, -78.3125], [44.2997, -78.3065], [44.2980, -78.3005], [44.2945, -78.3015], [44.2932, -78.3080], [44.2943, -78.3140]] }],
      roads: [[[44.2850, -78.3240], [44.3066, -78.3200], [44.3300, -78.3170], [44.3600, -78.3050]], [[44.3040, -78.3400], [44.3066, -78.3200], [44.3072, -78.2850]], [[44.3040, -78.3400], [44.3040, -78.3170]], [[44.3200, -78.3500], [44.3200, -78.2850]], [[44.2880, -78.3400], [44.2905, -78.2850]]],
    },
    whitby: {
      names: [['Lake Ontario', 43.8400, -78.9280], ['Lake Ontario', 43.8385, -78.9570]],
      water: [
        { ring: [[43.8180, -79.0400], [43.8290, -78.9950], [43.8405, -78.9750], [43.8455, -78.9600], [43.8480, -78.9400], [43.8482, -78.9320], [43.8480, -78.9250], [43.8530, -78.9050], [43.8580, -78.8800], [43.8640, -78.8200], [43.7000, -78.8200], [43.7000, -79.0400]] },
        { ring: [[43.8460, -78.9335], [43.8530, -78.9345], [43.8575, -78.9345], [43.8580, -78.9300], [43.8530, -78.9310], [43.8460, -78.9308]] },
        { ring: [[43.8440, -78.9590], [43.8540, -78.9630], [43.8560, -78.9580], [43.8500, -78.9540], [43.8440, -78.9560]] }],
      roads: [[[43.9100, -78.9520], [43.8790, -78.9420], [43.8580, -78.9360]], [[43.8640, -78.9950], [43.8790, -78.9420], [43.8900, -78.8900]], [[43.8560, -78.9950], [43.8655, -78.9400], [43.8730, -78.8900]], [[43.8480, -78.9950], [43.8560, -78.9600], [43.8590, -78.9360], [43.8640, -78.8900]]],
    },
    toronto: {
      names: [['Lake Ontario', 43.6060, -79.3600], ['Lake Ontario', 43.6240, -79.4250], ['Toronto Harbour', 43.6355, -79.3720]],
      water: [
        { ring: [[43.6200, -79.4800], [43.6310, -79.4600], [43.6300, -79.4200], [43.6345, -79.3990], [43.6385, -79.3885], [43.6405, -79.3760], [43.6430, -79.3660], [43.6455, -79.3580], [43.6400, -79.3490], [43.6370, -79.3400], [43.6480, -79.3230], [43.6600, -79.3100], [43.6680, -79.2800], [43.5000, -79.2800], [43.5000, -79.4800]] },
        { w: 60, line: [[43.6440, -79.3520], [43.6550, -79.3540], [43.6680, -79.3600], [43.6850, -79.3620], [43.7050, -79.3480]] }],
      isle: [[[43.6330, -79.3990], [43.6290, -79.3880], [43.6240, -79.3820], [43.6265, -79.3700], [43.6320, -79.3560], [43.6270, -79.3550], [43.6180, -79.3680], [43.6125, -79.3830], [43.6170, -79.3930], [43.6250, -79.4000]]],
      roads: [[[43.6420, -79.3755], [43.6700, -79.3870], [43.7050, -79.3985]], [[43.6540, -79.4500], [43.6700, -79.3870], [43.6770, -79.3500]], [[43.6390, -79.3935], [43.6660, -79.4040], [43.6850, -79.4120]], [[43.6420, -79.4400], [43.6530, -79.3790], [43.6600, -79.3400]], [[43.6370, -79.4300], [43.6385, -79.3950], [43.6440, -79.3700]], [[43.6760, -79.4500], [43.6880, -79.3940]]],
    },
    ottawa: {
      names: [['Ottawa River', 45.4385, -75.7015], ['Ottawa River', 45.4180, -75.7300], ['Dows Lake', 45.3962, -75.7005]],
      water: [
        { w: 480, line: [[45.4030, -75.7700], [45.4150, -75.7380], [45.4215, -75.7180], [45.4275, -75.7085], [45.4325, -75.7050], [45.4390, -75.7010], [45.4470, -75.6930], [45.4540, -75.6780], [45.4600, -75.6500]] },
        { w: 45, line: [[45.4285, -75.7015], [45.4262, -75.6972], [45.4235, -75.6930], [45.4180, -75.6870], [45.4120, -75.6835], [45.4060, -75.6845], [45.3990, -75.6805], [45.3935, -75.6900], [45.3955, -75.6985], [45.3880, -75.7005], [45.3700, -75.6980]] },
        { w: 90, line: [[45.4420, -75.6965], [45.4350, -75.6830], [45.4250, -75.6700], [45.4100, -75.6660], [45.3930, -75.6680], [45.3840, -75.6900], [45.3700, -75.6930]] },
        { ring: [[45.3985, -75.7035], [45.3980, -75.6975], [45.3948, -75.6960], [45.3930, -75.7025], [45.3950, -75.7050]] }],
      roads: [[[45.4240, -75.7100], [45.4250, -75.6940], [45.4310, -75.6790]], [[45.4225, -75.6990], [45.4030, -75.6880], [45.3900, -75.6790]], [[45.4170, -75.7250], [45.4130, -75.7060], [45.3980, -75.7120], [45.3800, -75.7050]], [[45.4260, -75.6960], [45.4400, -75.6860]]],
    },
  };

  /** Other places printed on the map, so you can see where you are. */
  const PLACES = 'Kingston 44.23 -76.48|Belleville 44.16 -77.38|Oshawa 43.9 -78.86|Barrie 44.39 -79.69|Hamilton 43.26 -79.87|London 42.98 -81.25|Niagara Falls 43.09 -79.08|Montréal 45.5 -73.57|Sudbury 46.49 -81|North Bay 46.31 -79.46|Huntsville 45.33 -79.22|Rochester 43.16 -77.61|Syracuse 43.05 -76.15|Cobourg 43.96 -78.17|Lindsay 44.35 -78.74|Québec City 46.81 -71.21|Detroit 42.33 -83.05|Thunder Bay 48.38 -89.25|Winnipeg 49.9 -97.14|Regina 50.45 -104.61|Calgary 51.05 -114.07|Edmonton 53.55 -113.49|Vancouver 49.28 -123.12|Halifax 44.65 -63.57|St. John’s 47.56 -52.71|Whitehorse 60.72 -135.06|Yellowknife 62.45 -114.37|Iqaluit 63.75 -68.52|New York 40.71 -74.01|Boston 42.36 -71.06|Chicago 41.88 -87.63|Washington 38.91 -77.04|Miami 25.76 -80.19|Los Angeles 34.05 -118.24|San Francisco 37.77 -122.42|Seattle 47.61 -122.33|Denver 39.74 -104.99|Dallas 32.78 -96.8|Mexico City 19.43 -99.13|Havana 23.11 -82.37|Bogotá 4.71 -74.07|Lima -12.05 -77.04|Rio de Janeiro -22.91 -43.17|Buenos Aires -34.6 -58.38|Santiago -33.45 -70.67|Reykjavík 64.15 -21.94|Dublin 53.35 -6.26|London 51.51 -0.13|Paris 48.86 2.35|Madrid 40.42 -3.7|Lisbon 38.72 -9.14|Rome 41.9 12.5|Berlin 52.52 13.4|Amsterdam 52.37 4.9|Stockholm 59.33 18.07|Athens 37.98 23.73|Istanbul 41.01 28.98|Cairo 30.04 31.24|Marrakesh 31.63 -7.99|Lagos 6.52 3.38|Nairobi -1.29 36.82|Cape Town -33.92 18.42|Dubai 25.2 55.27|Delhi 28.61 77.21|Mumbai 19.08 72.88|Bangkok 13.76 100.5|Singapore 1.35 103.82|Beijing 39.9 116.41|Shanghai 31.23 121.47|Hong Kong 22.32 114.17|Seoul 37.57 126.98|Tokyo 35.68 139.69|Osaka 34.69 135.5|Manila 14.6 120.98|Jakarta -6.21 106.85|Sydney -33.87 151.21|Melbourne -37.81 144.96|Perth -31.95 115.86|Auckland -36.85 174.76|Honolulu 21.31 -157.86'.split('|').map((s) => { const m = /^(.*) (-?[\d.]+) (-?[\d.]+)$/.exec(s); return { name: m[1], at: [+m[2], +m[3]] }; });

  /* ---------------- the round Earth on a flat table ---------------- */
  const vec = (p) => { const a = p[0] * RAD, b = p[1] * RAD; return [Math.cos(a) * Math.cos(b), Math.cos(a) * Math.sin(b), Math.sin(a)]; };
  const back = (v) => { const l = Math.hypot(...v); return [Math.asin(v[2] / l) / RAD, Math.atan2(v[1], v[0]) / RAD]; };
  /** Kilometres between two places, over the ground. */
  const km = (a, b) => { const p = vec(a), q = vec(b); return 2 * EARTH * Math.asin(Math.min(1, Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]) / 2)); };
  const between = (a, b, t) => { const p = vec(a), q = vec(b), w = km(a, b) / EARTH || 1e-9, s = Math.sin(w), i = Math.sin((1 - t) * w) / s, j = Math.sin(t * w) / s; return back(p.map((v, k) => v * i + q[k] * j)); };
  /** Places to map units: x east, z south, with `mid` in the middle. Sizes stay true, so nothing looks huge near the poles. */
  function flatten(mid, k) {
    const s0 = Math.sin(mid[0] * RAD), c0 = Math.cos(mid[0] * RAD), R = EARTH * k;
    return (p) => { const a = p[0] * RAD, d = (p[1] - mid[1]) * RAD, s = Math.sin(a), c = Math.cos(a), cd = Math.cos(d), q = R * Math.sqrt(2 / Math.max(1e-4, 1 + s0 * s + c0 * c * cd)); return [q * c * Math.sin(d), -q * (c0 * s - s0 * c * cd)]; };
  }

  /* ---------------- lines ---------------- */
  /** A smooth line through the points, cut in small steps, with the distance so far in [2]. */
  function smooth(pts, step = 0.18) {
    const o = [], P = (i) => pts[clamp(i, 0, pts.length - 1)];
    for (let i = 0; i < pts.length - 1; i++) { const [a, b, c, d] = [P(i - 1), P(i), P(i + 1), P(i + 2)], n = Math.max(1, Math.ceil(hyp(b, c) / step)); for (let j = 0; j < n; j++) { const t = j / n, q = (k) => 0.5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t * t * t); o.push([q(0), q(1)]); } }
    o.push(pts[pts.length - 1].slice(0, 2)); return measure(o);
  }
  function measure(l) { let s = 0; l.forEach((p, i) => { if (i) s += hyp(p, l[i - 1]); p[2] = s; }); l.len = s; return l; }
  /** Point and direction, s units along a measured line. */
  function along(l, s) {
    s = clamp(s, 0, l.len); let a = 0, b = l.length - 1; while (b - a > 1) { const m = (a + b) >> 1; if (l[m][2] <= s) a = m; else b = m; }
    const p = l[a], q = l[b], t = q[2] > p[2] ? (s - p[2]) / (q[2] - p[2]) : 0; return { x: lerp(p[0], q[0], t), z: lerp(p[1], q[1], t), dx: q[0] - p[0], dz: q[1] - p[1] };
  }
  const nearest = (l, p) => { let best = 0; l.forEach((q, i) => { if (hyp(q, p) < hyp(l[best], p)) best = i; }); return best; };
  /** The outline of a river: its line, w wide. */
  function ribbon(l, w) { const a = [], b = []; l.forEach((p, i) => { const q = l[Math.max(0, i - 1)], r = l[Math.min(l.length - 1, i + 1)], d = hyp(q, r) || 1, nx = (r[1] - q[1]) / d * w / 2, nz = -(r[0] - q[0]) / d * w / 2; a.push([p[0] + nx, p[1] + nz]); b.push([p[0] - nx, p[1] - nz]); }); return a.concat(b.reverse()); }

  /* ---------------- planning ---------------- */
  const PLATE = 2.55, FRONT = 0.9, HOP = 0.24, STEP = 0.95; // size of the round plate under a landmark; the route passes this far in front of it; seconds and length of one hop
  /** from, to: stages (or anything with `at`, `city` and maybe `by` and `via`). */
  function plan(from, to) {
    const cityOf = (s) => HO.CITIES.find((c) => c.id === s.city) || {}, A = cityOf(from), B = cityOf(to), far = km(from.at, to.at), local = !!from.city && from.city === to.city, list = HO.CITIES.indexOf(B), next = local ? HO.STAGES.indexOf(to) === HO.STAGES.indexOf(from) + 1 : list > 0 && HO.CITIES[list - 1] === A;
    const hint = next ? (local ? to : B) : {}, town = local && TOWN[to.city], L = local ? 11 : clamp(13.5 + 5 * Math.log10(far / 60), 11, 26), k = L / Math.max(far, 0.05);
    const mid = between(from.at, to.at, 0.5), put = flatten(mid, k), a = put(from.at), b = put(to.at); a[1] += FRONT; b[1] += FRONT;
    let by = hint.by || (far < 3 ? 'hop' : far < 90 ? 'bus' : far < 700 ? 'train' : 'plane'), legs = null; const trip = { from, to, A, B, local, km: far, k, mid, put, a, b, L };
    if (!RIDES[by].air && !hint.by && !local && trip.k && wetPart(trip, a, b) > 0.12) by = 'plane'; // no road across a lake or an ocean
    const via = (hint.via || []).map(put), ride = RIDES[by];
    if (ride.wet) { // walk to the shore, ride, walk to the landmark
      let line = via;
      if (!line.length && town) { let best = Infinity; for (const w of town.water) { if (!w.line) continue; const l = smooth(w.line.map(put)), i = nearest(l, a), j = nearest(l, b), d = hyp(l[i], a) + hyp(l[j], b); if (d < best && Math.abs(i - j) > 3) { best = d; line = i < j ? l.slice(i, j + 1) : l.slice(j, i + 1).reverse(); trip.river = w; } } }
      if (line.length > 1) { let l = via.length ? smooth(line) : line.slice(), i = 0, j = l.length - 1; const on = (p, s) => Math.hypot(p[0] - s[0], p[1] - s[1] + 0.7) < PLATE + 0.75; while (i < j && on(l[i], a)) i++; while (j > i && on(l[j], b)) j--; if (j - i > 8) l = l.slice(i, j + 1); l = measure(l.map((p) => p.slice(0, 2))); // boats stay clear of the plates
        legs = [walk(a, l[0]), { by, line: l }, walk(l[l.length - 1], b)]; } else by = 'hop';
    }
    if (!legs && RIDES[by].air) { const n = 40, g = []; for (let i = 0; i <= n; i++) { const p = put(between(from.at, to.at, i / n)); p[1] += FRONT; g.push(p); } const bend = Math.sign(b[0] - a[0] || 1) * -L * 0.1; g.forEach((p, i) => { const s = Math.sin(i / n * Math.PI) * bend, d = hyp(a, b); p[0] += -(b[1] - a[1]) / d * s; p[1] += (b[0] - a[0]) / d * s; }); legs = [{ by, line: measure(g) }]; }
    if (!legs) { const pts = [a, ...via, b]; if (!via.length) { const d = hyp(a, b), s = d * 0.09; pts.splice(1, 0, [lerp(a[0], b[0], 0.33) - (b[1] - a[1]) / d * s, lerp(a[1], b[1], 0.33) + (b[0] - a[0]) / d * s], [lerp(a[0], b[0], 0.67) + (b[1] - a[1]) / d * s, lerp(a[1], b[1], 0.67) - (b[0] - a[0]) / d * s]); } legs = [by === 'hop' ? { by, line: smooth(pts), hops: Math.round(L / 1.5) } : { by, line: smooth(pts) }]; }
    // the clock: look around, travel, arrive
    let t = local ? 0.7 : 1.3; trip.start = t; const main = legs.find((l) => l.by === by) || legs[0];
    for (const l of legs) { l.t0 = t; l.T = l.hops ? l.hops * HOP * (l === main ? 1.35 : 1) : local ? clamp(1.5 + l.line.len * 0.11, 2, 3.4) : clamp(3 + l.line.len * 0.1, 4.2, 6); t += l.T; }
    trip.legs = legs; trip.main = main; trip.by = by; trip.arrive = t; trip.time = t + (local ? 1.5 : 2.6); trip.pop = main.t0 + main.T * (local ? 0.72 : 0.8); // when the next landmark folds up
    trip.how = `${RIDES[by].say}. ${far < 1 ? Math.max(100, Math.round(far * 10) * 100) + '\u00a0metres' : (far < 10 ? far.toFixed(1) : Math.round(far).toLocaleString('en-CA')) + '\u00a0km'} as the frog hops.`;
    return trip;
  }
  const walk = (p, q) => { const line = measure([p.slice(0, 2), q.slice(0, 2)]); return { by: 'hop', line, hops: Math.max(1, Math.round(line.len / STEP)) }; };
  /** Where everything is at t seconds. u: 0 to 1 along the whole route; ride: the vehicle, waiting or moving. */
  function pose(trip, t) {
    const { legs, main } = trip; let l = legs[0]; for (const q of legs) if (t >= q.t0) l = q; const k = clamp((t - l.t0) / l.T, 0, 1), air = RIDES[l.by].air; let s, y = 0, hop = 0;
    if (l.hops) { const n = k * l.hops, i = Math.min(l.hops - 1, Math.floor(n)), f = n - i; s = (i + ease(clamp(f * 1.25, 0, 1))) / l.hops; hop = k > 0 && k < 1 && f < 0.8 ? f / 0.8 : 0; y = Math.sin(hop * Math.PI) * Math.min(1.1, l.line.len / l.hops * 0.42); } else s = lerp(k, ease(k), 0.86);
    const p = along(l.line, s * l.line.len), o = { x: p.x, y, z: p.z, dir: Math.atan2(p.dx, p.dz), hop, by: l.by, leg: legs.indexOf(l), k, moving: k > 0 && k < 1, s: s * l.line.len, u: 0 };
    const total = legs.reduce((n, q) => n + q.line.len, 0); o.u = (legs.slice(0, o.leg).reduce((n, q) => n + q.line.len, 0) + o.s) / total;
    const alt = (v) => Math.sin(Math.PI * clamp(v, 0, 1)) ** 0.7 * (2 + trip.L * 0.12); if (air) { o.y = alt(s); o.pitch = clamp((alt(s + 0.02) - alt(s - 0.02)) / (0.04 * l.line.len), -0.7, 0.7) * (s > 0.02 && s < 0.98 ? 1 : 0); }
    if (!main.hops) { const q = t < main.t0 ? 0 : t > main.t0 + main.T ? 1 : null; o.ride = q === null ? { x: o.x, y: o.y, z: o.z, dir: o.dir, s: o.s } : (() => { const e = along(main.line, q * main.line.len); return { x: e.x, y: 0, z: e.z, dir: Math.atan2(e.dx, e.dz), s: q * main.line.len }; })(); }
    return o;
  }

  /* ---------------- land and water ---------------- */
  let world = null;
  function open() { // unpack the map data once
    if (world) return world; const M = HO.MAP, read = (s) => { const v = s.match(/-?\d+/g), o = []; let x = 0, y = 0; for (let i = 0; i < v.length; i += 2) { x += +v[i]; y += +v[i + 1]; o.push([y / M.q, x / M.q]); } return o; };
    const arcs = M.arcs.map(read), uses = arcs.map(() => 0); for (const [, rings] of M.lands) for (const r of rings) for (const i of r) uses[i < 0 ? ~i : i]++;
    return (world = { arcs, uses, lands: M.lands, lakes: M.lakes.map((s) => (s[0] === '!' ? { isle: 1, pts: read(s.slice(1)) } : { pts: read(s) })), rivers: M.rivers.map((s) => ({ rank: parseInt(s, 10), pts: read(s.slice(s.indexOf(':') + 1)) })), states: M.states.map(read) });
  }
  const box = (l) => { let a = Infinity, b = -Infinity, c = Infinity, d = -Infinity; for (const p of l) { if (p[0] < a) a = p[0]; if (p[0] > b) b = p[0]; if (p[1] < c) c = p[1]; if (p[1] > d) d = p[1]; } return [a, b, c, d]; };
  /** Everything in [x0, x1, z0, z1], in map units: rings of land, water and islands, and lines. */
  /** Rounds off the corners of a hand-drawn shape. */
  function soft(ring) { let p = ring; for (let n = 0; n < 3; n++) p = p.flatMap((a, i) => { const b = p[(i + 1) % p.length]; return [[lerp(a[0], b[0], 0.25), lerp(a[1], b[1], 0.25)], [lerp(a[0], b[0], 0.75), lerp(a[1], b[1], 0.75)]]; }); return p; }
  function gather(trip, B) {
    const { put } = trip, near = (l) => { const q = box(l); return q[0] < B[1] && q[1] > B[0] && q[2] < B[3] && q[3] > B[2]; }, rings = [], coast = [], borders = [], states = [], rivers = [], roads = [];
    if (trip.local) {
      const T = TOWN[trip.to.city] || { water: [], roads: [] };
      for (const w of T.water) { const pts = w.ring ? soft(w.ring.map(put)) : ribbon(smooth(w.line.map(put), 0.35), Math.max(w.w / 1000 * trip.k, w === trip.river ? 1.25 : 0.4)); if (near(pts)) rings.push({ kind: 'water', pts }); }
      for (const i of T.isle || []) { const pts = soft(i.map(put)); if (near(pts)) rings.push({ kind: 'isle', pts }); }
      for (const r of T.roads) roads.push(smooth(r.map(put), 0.4)); for (const r of rings) coast.push(r.pts.concat([r.pts[0]]));
      return { base: true, rings, coast, borders, states, rivers, roads };
    }
    // points are moved to a fine grid and those too close to see are dropped, so a flight over the ocean is as quick to build as a bus ride
    const snap = (l) => { const o = []; let q = null; l.forEach((v, i) => { const p = put(v); p[1] = Math.round(p[1] * 25) / 25; if (i && i < l.length - 1 && hyp(p, q) < 0.07) return; o.push(p); q = p; }); return o; };
    const w = open(), arcs = w.arcs.map(snap), seen = arcs.map(near), seeable = (l) => { const q = box(l); return Math.max(q[1] - q[0], q[3] - q[2]) > 0.14 && near(l); };
    // a country on the far side of the world is torn open by the projection and would cover the whole map: leave it out
    const torn = (l) => { const edge = 2 * EARTH * trip.k * 0.9; if (!l.some((p) => Math.hypot(p[0], p[1]) > edge)) return false; let n = 0; for (let i = 0, j = l.length - 1; i < l.length; j = i++) { const d = Math.atan2(l[i][1], l[i][0]) - Math.atan2(l[j][1], l[j][0]); n += Math.atan2(Math.sin(d), Math.cos(d)); } return Math.abs(n) > 3; };
    w.lands.forEach(([name, list], id) => { for (const r of list) { const pts = r.flatMap((i) => (i < 0 ? arcs[~i].slice().reverse() : arcs[i]).slice(1)); if (seeable(pts) && !torn(pts)) rings.push({ kind: 'land', id, name, pts }); } });
    arcs.forEach((a, i) => { if (seen[i] && seeable(a)) (w.uses[i] > 1 ? borders : coast).push(a); });
    const pond = trip.km > 900 ? 0.9 : 0.5; // smaller lakes would only be specks
    for (const l of w.lakes) { const pts = snap(l.pts), q = box(pts); if (seeable(pts) && Math.min(q[1] - q[0], q[3] - q[2]) > pond * 0.4 && Math.max(q[1] - q[0], q[3] - q[2]) > pond) { rings.push({ kind: l.isle ? 'isle' : 'water', pts }); coast.push(pts.concat([pts[0]])); } }
    for (const r of w.rivers) { const pts = snap(r.pts); if (r.rank <= (trip.km > 2500 ? 2 : trip.km > 900 ? 5 : 9) && near(pts)) rivers.push({ rank: r.rank, pts }); }
    if (trip.km < 5000) for (const s of w.states) { const pts = snap(s); if (near(pts)) states.push(pts); }
    return { base: false, rings, coast, borders, states, rivers, roads };
  }
  /** Is this point land, and whose? Returns the country's number (0 in a city), or -1 for water. */
  function ground(G) {
    const rs = G.rings.map((r) => ({ r, b: box(r.pts) }));
    return (x, z, skip) => {
      let land = G.base ? 0 : -1, wet = false, isle = false;
      for (const { r, b } of rs) { if (r === skip || x < b[0] || x > b[1] || z < b[2] || z > b[3]) continue; let c = false; const p = r.pts; for (let i = 0, j = p.length - 1; i < p.length; j = i++) { const u = p[i], v = p[j]; if (u[1] > z !== v[1] > z && x < (v[0] - u[0]) * (z - u[1]) / (v[1] - u[1]) + u[0]) c = !c; } if (c) { if (r.kind === 'land') land = r.id; else if (r.kind === 'water') wet = true; else isle = true; } }
      return wet && !isle ? -1 : land;
    };
  }
  /** Cuts the land into flat strips, one row at a time. It cannot be confused by lakes, islands or lines that touch.
   *  Each strip is [id, z0, z1, left at z0, right at z0, left at z1, right at z1]. */
  function strips(G, B) {
    const E = [], zs = new Set([B[2], B[3]]), out = [];
    G.rings.forEach((r, n) => { const p = r.pts; for (let i = 0; i < p.length; i++) { let a = p[i], b = p[(i + 1) % p.length]; if (a[1] === b[1]) continue; if (a[1] > b[1]) [a, b] = [b, a]; if (b[1] <= B[2] || a[1] >= B[3]) continue; E.push([a[1], b[1], a[0], (b[0] - a[0]) / (b[1] - a[1]), r, n]); for (const z of [a[1], b[1]]) if (z > B[2] && z < B[3]) zs.add(z); } });
    E.sort((a, b) => a[0] - b[0]); const Z = [...zs].sort((a, b) => a - b); let live = [], e = 0;
    for (let i = 0; i + 1 < Z.length; i++) {
      const z0 = Z[i], z1 = Z[i + 1]; if (z1 - z0 < 1e-5) continue; const m = (z0 + z1) / 2; while (e < E.length && E[e][0] < m) live.push(E[e++]); live = live.filter((q) => q[1] > m);
      const X = (q, z) => clamp(q[2] + (z - q[0]) * q[3], B[0], B[1]), cut = live.map((q) => [q[2] + (m - q[0]) * q[3], q]).sort((a, b) => a[0] - b[0]);
      const on = new Set(), wet = new Set(), isle = new Set(); let from = null, id = G.base ? 0 : -1; const now = () => (wet.size && !isle.size ? -1 : on.size ? [...on][on.size - 1] : G.base ? 0 : -1), flip = (s, v) => (s.has(v) ? s.delete(v) : s.add(v));
      const end = (q) => { const l0 = from ? X(from, z0) : B[0], l1 = from ? X(from, z1) : B[0], r0 = q ? X(q, z0) : B[1], r1 = q ? X(q, z1) : B[1]; if (id >= 0 && (r0 - l0 > 1e-4 || r1 - l1 > 1e-4)) out.push([id, z0, z1, l0, r0, l1, r1]); };
      for (const [, q] of cut) { const r = q[4]; const was = id; if (r.kind === 'land') flip(on, r.id); else flip(r.kind === 'water' ? wet : isle, q[5]); const n = now(); if (n !== was) { end(q); from = q; id = n; } } end(null);
    }
    return out;
  }
  /** How much of the straight way is over water, 0 to 1. */
  function wetPart(trip, a, b) { const G = gather(trip, [Math.min(a[0], b[0]) - 1, Math.max(a[0], b[0]) + 1, Math.min(a[1], b[1]) - 1, Math.max(a[1], b[1]) + 1]), at = ground(G); let n = 0; for (let i = 1; i < 40; i++) if (at(lerp(a[0], b[0], i / 40), lerp(a[1], b[1], i / 40)) < 0) n++; return n / 39; }
  /** Names that fit: water and towns that are in view and not in the way. */
  function names(trip, B, at) {
    const wet = (x, z, w, h) => [-0.5, -0.25, 0, 0.25, 0.5].every((u) => [-0.35, 0.35].every((v) => at(x + u * w, z + v * h) < 0)), o = [], { put, k } = trip, free = (x, z, w, h) => !o.some((q) => Math.abs(q.x - x) < (q.w + w) / 2 + 0.2 && Math.abs(q.z - z) < (q.h + h) / 2 + 0.12), inB = (p, m) => p[0] > B[0] + m && p[0] < B[1] - m && p[1] > B[2] + m && p[1] < B[3] - m;
    for (const s of [trip.a, trip.b]) o.push({ x: s[0], z: s[1] - 0.7, w: 5.2, h: 5.2, hide: true });
    for (const [name, C] of [[(trip.local ? trip.from : trip.A).name, trip.a], [(trip.local ? trip.to : trip.B).name, trip.b]]) if (name) { const w = 0.5 + name.length * (trip.local ? 0.25 : 0.33); o.push({ text: name, kind: 'stop', x: C[0], z: C[1] + 2.35, w, h: trip.local ? 0.5 : 0.62 }); }
    if (trip.local) { for (const [name, ...p] of (TOWN[trip.to.city] || {}).names || []) { const q = put(p), w = name.length * 0.27; if (inB(q, 1) && free(q[0], q[1], w, 0.6) && nearLine(trip, q[0], q[1]) > 0.6) o.push({ text: name, kind: 'water', x: q[0], z: q[1], w, h: 0.6 }); } return o; }
    for (const [, name, lat, lon, wide] of HO.MAP.labels) { const p = put([lat, lon]); if (!inB(p, 1)) continue; let w = Math.min(name.length * 0.62, wide * k * 2); while (w / name.length > 0.17 && !wet(p[0], p[1], w, w / name.length * 2)) w *= 0.85; if (w / name.length > 0.17 && free(p[0], p[1], w, w / name.length * 2)) o.push({ text: name, kind: 'water', x: p[0], z: p[1], w, h: w / name.length * 2.1 }); }
    const also = HO.CITIES.filter((c) => c !== trip.A && c !== trip.B), towns = also.concat(PLACES.filter((t) => !HO.CITIES.some((c) => c.name === t.name))).map((t) => ({ t, p: put(t.at) })).filter((q) => inB(q.p, 1.5)); towns.forEach((q) => { q.d = nearLine(trip, q.p[0], q.p[1]) - (also.includes(q.t) ? 3 : 0); }); towns.sort((q, r) => q.d - r.d);
    for (const { t, p } of towns) { if (o.length > 27) break; if (nearLine(trip, p[0], p[1]) < 0.7) continue; const w = 0.3 + t.name.length * 0.23, h = 0.42; if (free(p[0], p[1] + 0.35, w, h + 0.7)) o.push({ text: t.name, kind: 'town', x: p[0], z: p[1] + 0.5, w, h, dot: p }); }
    return o;
  }
  function nearLine(trip, x, z) { let d = Infinity; for (const l of trip.legs) for (let i = 0; i < l.line.length; i += 2) { const p = l.line[i], q = Math.hypot(p[0] - x, p[1] - z); if (q < d) d = q; } return d; }
  function terrain(trip) {
    const all = trip.legs.flatMap((l) => l.line), q = box(all), m = trip.local ? 15 : 19 + trip.L * 0.35, B = [q[0] - m, q[1] + m, q[2] - 32, q[3] + m * 0.7], G = gather(trip, B), at = ground(G);
    return Object.assign(G, { box: B, at, strips: strips(G, B), names: names(trip, B, at) });
  }
  HO.Map = { PLATE, plan, pose, terrain, km, flatten, between, along, nearLine, RIDES, TOWN, PLACES };
})(typeof window !== 'undefined' ? window.HO : globalThis.HO);
