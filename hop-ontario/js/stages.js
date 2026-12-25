/* Hop Ontario: cities and stages. To add a city, add a CITIES entry and its STAGES, then run tools/make-map.js.
 * `at` is where a place really is: [latitude, longitude]. `by` is how the frog gets there from the place before
 * (a vehicle from js/map.js), and `via` are points on the way.
 *
 * A stage is a list of rows from the start (south) to the home pads (north). Rows are made with:
 *   safe(look, cells, {cp})      solid ground. `cells` has 15 letters, one per column:
 *                                . free   F golden fly   h home pad (last row only)   anything else is
 *                                a solid prop: T tree  P pine  H hedge  B bench  L lamp  K planter
 *                                R rock  C cafe table  M market stall  N snowman  c cattails  W crates
 *                                G green bin  X castle wall  u tulips  k lock crank  S sculpture
 *                                Q is a secret door: it leads where the stage's `passages` say.
 *                                cp: true makes it a checkpoint. ice: true makes the frog slide.
 *                                wind: true lets the wind push it. feet: the giant spider steps here.
 *                                up: 0.5 lifts this row, and all rows after it, by half a cell.
 *   road(dir, speed, pattern)    things that squash. dir 1 goes right, -1 left. Speed in cells a second.
 *                                pattern: 'car 3 bus 4' = car, 3 cells of gap, bus, 4 cells of gap, repeat.
 *   water(dir, speed, pattern)   things to ride. Missing them means a splash.
 *   rail(dir, speed, length)     a train (or a wave) that comes every `period` frames after a warning.
 *   metro(dir, doors, {off})     a train that stops and opens its doors at these columns.
 *   beat(dir, pattern, {go, rest, dist, turn})  things that wait, then move `dist` cells, then wait
 *                                again. With turn they go back and forth.
 *   ferry(kind, x0, x1, {go, rest})  a boat that sails between two docks.
 *   gates(cols, {period, open, warn, off})  lock gates to walk on. They take turns to swing open.
 *   air(dir, speed, pattern)     like water, but high above the city.
 *   lock(part)                   three rows of lift: the Lift Lock, or a pair of glass elevators.
 */
'use strict';
(function (HO) {
  /** Length in cells, and what each thing is. */
  HO.KINDS = {
    car: { len: 1.6 }, taxi: { len: 1.6 }, pickup: { len: 1.9 }, van: { len: 1.9 }, bus: { len: 4 }, schoolbus: { len: 3.4 },
    truck: { len: 5 }, plow: { len: 2.4 }, cart: { len: 1.1 }, stroller: { len: 0.9 }, bike: { len: 1.1 }, ball: { len: 0.9 },
    mower: { len: 1.3 }, disc: { len: 0.7 }, geese: { len: 2.2 }, resurfacer: { len: 1.8 },
    log2: { len: 2, float: 1 }, log3: { len: 3, float: 1 }, log4: { len: 4, float: 1 }, canoe: { len: 2.4, float: 1 }, kayak: { len: 1.8, float: 1 },
    turtle2: { len: 2, float: 1, dive: 1 }, turtle3: { len: 3, float: 1, dive: 1 }, lily: { len: 1.2, float: 1, sink: 1 }, pad: { len: 1.2, float: 1 },
    tour: { len: 5, float: 1 }, raft: { len: 3, float: 1 }, sail: { len: 2.6, float: 1 }, tug: { len: 3, float: 1 }, fountain: { len: 3, float: 1 },
    streetcar: { len: 7 }, raccoon: { len: 1 }, commuter: { len: 0.8 }, luggage: { len: 1.7 }, quad: { len: 1.7 }, oldcar: { len: 1.8 }, horse: { len: 1.8 }, knight: { len: 0.9 },
    walkers: { len: 2.4 }, bee: { len: 0.9 }, skater: { len: 0.9 }, sled: { len: 1.9 }, egg: { len: 0.9 }, spiderling: { len: 1 }, guards: { len: 2.6 }, bigbus: { len: 3.6 },
    ferry: { len: 6, float: 1 }, gondola: { len: 3, float: 1 }, pedal: { len: 2, float: 1, steer: 1 }, gate: { len: 3, float: 1, gate: 1 },
  };
  const LOOP = 46; // a lane pattern repeats until it is at least this long, so nothing pops in on screen

  function lane(pattern) {
    const items = []; let at = 0;
    const toks = pattern.trim().split(/\s+/);
    do {
      for (const t of toks) {
        if (HO.KINDS[t]) { const len = HO.KINDS[t].len; items.push({ kind: t, off: at + len / 2, len }); at += len; }
        else if (+t >= 0) at += +t;
        else throw new Error('unknown thing in a lane: ' + t);
      }
    } while (at < LOOP);
    return { items, L: at };
  }
  const safe = (look, cells, o) => Object.assign({ t: 'safe', look, cells }, o);
  const road = (dir, v, pattern, o) => Object.assign({ t: 'road', look: 'asphalt', dir, v }, lane(pattern), o);
  const water = (dir, v, pattern, o) => Object.assign({ t: 'water', look: 'water', dir, v }, lane(pattern), o);
  const rail = (dir, v, len, o) => Object.assign({ t: 'rail', look: 'rail', kind: 'train', dir, v, len, period: 600, warn: 100, off: 0 }, o);
  const metro = (dir, doors, o) => rail(dir, 26, 21, Object.assign({ kind: 'metro', period: 560, warn: 70, stop: { in: 100, hold: 230, out: 100, doors } }, o));
  const beat = (dir, pattern, b, o) => road(dir, b.dist / (b.go / 60), pattern, Object.assign({ beat: b }, o));
  const at = (kind, cols) => ({ items: cols.map((c) => ({ kind, off: c - HO.MID + 30, len: HO.KINDS[kind].len })), L: 60 }); // things at exact columns
  const ferry = (kind, x0, x1, b, o) => Object.assign({ t: 'water', look: 'water', dir: x1 > x0 ? 1 : -1, v: Math.abs(x1 - x0) / (b.go / 60), beat: Object.assign({ dist: Math.abs(x1 - x0), turn: true, ease: true }, b) }, at(kind, [x0]), o);
  const boats = (kind, cols, o) => Object.assign({ t: 'water', look: 'water', dir: 1, v: 0 }, at(kind, cols), o);
  const gates = (cols, g, o) => boats('gate', cols, Object.assign({ gate: Object.assign({ period: 420, open: 130, warn: 50, off: 0 }, g) }, o));
  const air = (dir, v, pattern, o) => water(dir, v, pattern, Object.assign({ look: 'air' }, o));
  const lock = (part) => ({ t: 'lock', look: 'lock', part });

  // at: [latitude, longitude], which is all the map needs to take the frog there (see js/map.js). Cities can be anywhere
  // in the world: `region` is what the passport stamp says, and `by` / `via` choose how it arrives from the city before.
  HO.CITIES = [
    { id: 'peterborough', name: 'Peterborough', region: 'Ontario, Canada', at: [44.304, -78.319], line: 'The Electric City, on the Otonabee River', colour: '#f39a2d' },
    { id: 'whitby', name: 'Whitby', region: 'Ontario, Canada', at: [43.879, -78.942], by: 'bus', via: [[44.14, -78.55], [44.0, -78.68]], line: 'On the north shore of Lake Ontario', colour: '#2b8fc4' },
    { id: 'toronto', name: 'Toronto', region: 'Ontario, Canada', at: [43.65, -79.385], by: 'go', via: [[43.91, -79.05], [43.84, -79.21], [43.745, -79.33]], line: 'The biggest city in Canada', colour: '#d8452f' },
    { id: 'ottawa', name: 'Ottawa', region: 'Ontario, Canada', at: [45.424, -75.695], by: 'train', via: [[43.93, -79.0], [44.06, -78.2], [44.27, -77.4], [44.44, -76.6], [44.9, -76.02]], line: 'The capital of Canada', colour: '#c23a6b' },
  ];

  HO.STAGES = [
    /* ------------------------------ Peterborough ------------------------------ */
    {
      id: 'market-hall', at: [44.304, -78.3205], city: 'peterborough', name: 'Market Hall', where: 'George Street, downtown', sky: 'morning', song: 'reel', par: 32,
      tip: 'When the clock strikes, all the traffic stops.',
      fact: 'Market Hall opened as a farmers’ market around 1890. Now it is a theatre with a clock tower on top.',
      clock: { period: 780, hold: 210 },
      rows: [
        safe('grass', 'TT.T.......T.TT'), safe('sidewalk', 'L...B.....B...L', { cp: true }),
        road(1, 2, 'car 4 car 5 taxi 4'), road(-1, 2.3, 'car 4 van 5 car 4.5'),
        safe('sidewalk', 'K.C..F..L..C..K', { cp: true }),
        road(-1, 2, 'bus 5 car 4.5'), road(1, 3, 'taxi 4 car 5 pickup 4.5'),
        safe('plaza', 'T..L..K.K..L..T', { cp: true }),
        road(1, 2.4, 'bike 4 bike 3 bike 5', { look: 'bikelane', fly: 11 }), road(-1, 2.8, 'car 4 bus 5.5'), road(1, 3.2, 'car 5 van 4 taxi 5'),
        safe('plaza', 'M.M.M.F.M.M.M.M', { cp: true }),
        road(-1, 3, 'pickup 4 car 4 car 5'), road(1, 2.6, 'bus 5 taxi 4'),
        safe('sidewalk', 'L.C...B.B...C.L'),
        safe('plaza', 'KKKhKKKhKKKhKKK'),
      ],
    },
    {
      id: 'riverview-zoo', at: [44.342, -78.3075], by: 'canoe', city: 'peterborough', name: 'Riverview Park & Zoo', where: 'Water Street North', sky: 'noon', song: 'reel', par: 28,
      tip: 'Ding ding! Look out for the little train.',
      fact: 'Riverview is a free zoo with a miniature train and a disc golf course.',
      rows: [
        safe('grass', 'TT..T.....T..TT'), safe('grass', '..K....F....K..', { cp: true }),
        rail(1, 7, 7, { kind: 'mini', period: 420, warn: 90 }),
        safe('path', 'T..B...L...B..T', { cp: true }),
        road(-1, 1.8, 'stroller 3 cart 4 stroller 3.5', { look: 'path' }), road(1, 2.4, 'cart 4 bike 4 stroller 4', { look: 'path' }),
        safe('grass', 'TT.R..T.T..R.TT', { cp: true }),
        road(-1, 5, 'disc 5 disc 6 disc 4.5', { look: 'grass' }), road(1, 5.6, 'disc 6 disc 5', { look: 'grass', fly: 3 }), road(-1, 4.6, 'disc 4 disc 6', { look: 'grass' }),
        safe('grass', 'P..T..L.L..T..P', { cp: true }),
        water(1, 1.1, 'log3 2 log4 2.5'), water(-1, 1, 'turtle3 2 pad 1.5 turtle2 2'), water(1, 1.4, 'log2 2 log3 2.2'),
        safe('grass', 'R..F.K...K..T.R', { cp: true }),
        rail(-1, 8, 7, { kind: 'mini', period: 440, warn: 90, off: 200 }),
        safe('path', 'L...B.K.K.B...L'),
        safe('grass', 'HHhHHHHhHHHHhHH'),
      ],
    },
    {
      id: 'hunter-bridge', at: [44.3066, -78.3135], by: 'canoe', city: 'peterborough', name: 'Hunter Street Bridge', where: 'Crossing the Otonabee River', sky: 'autumn', song: 'reel', par: 32,
      tip: 'The river only flows one way. Hop upstream before it sweeps you off!',
      fact: 'When the bridge was built around 1920, its main concrete arch was the longest in Canada. The big oat mill beside it makes downtown smell like breakfast.',
      rows: [
        safe('grass', 'T.TT.......TT.T'), safe('sidewalk', 'L..B...F...B..L', { cp: true }),
        road(1, 3, 'car 4 pickup 5 car 4'), road(-1, 3.2, 'van 5 car 4 bus 5'),
        safe('grass', 'T..R..K.K..R..T', { cp: true }),
        water(-1, 1.5, 'log4 2 log3 2'), water(-1, 2.2, 'canoe 2.2 log3 2.4'), water(-1, 1.2, 'turtle3 1.8 log2 2'), water(-1, 2.6, 'log4 2.5 canoe 2.5'),
        safe('sand', 'RP.F.......P.RR', { cp: true }),
        water(-1, 2, 'log3 2.2 canoe 2'), water(-1, 1.4, 'turtle2 1.6 turtle3 2'), water(-1, 2.8, 'log4 2.4 log3 3'), water(-1, 1.7, 'log2 1.8 log3 2'),
        safe('grass', 'T..R..T.T..R..T', { cp: true }),
        road(1, 3.4, 'truck 6 car 5'), road(-1, 3.6, 'car 4 taxi 5 van 4.5', { fly: 10 }),
        safe('sidewalk', 'L...B.K.K.B...L'),
        safe('plaza', 'KKhKKKKhKKKKhKK'),
      ],
    },
    {
      id: 'little-lake', at: [44.2965, -78.3095], by: 'canoe', city: 'peterborough', name: 'Little Lake', where: 'Around the Centennial Fountain', sky: 'sunset', song: 'lake', par: 30,
      tip: 'Sit on the fountain and wait for the whoosh. It is a shortcut!',
      fact: 'The Centennial Fountain shoots water about 75 metres up. The Canadian Canoe Museum moved to the shore of Little Lake in 2024.',
      rows: [
        safe('grass', 'TT.T..K.K..T.TT'), safe('sand', '..R...F....R...', { cp: true }),
        water(1, 1, 'canoe 2 pad 1.6 canoe 2.2'), water(-1, 1.3, 'kayak 2 log3 2'), water(1, 0.9, 'turtle3 1.8 pad 1.6'),
        safe('dock', 'L....W....W...L', { cp: true }),
        water(-1, 1.6, 'canoe 2.2 raft 2.4'),
        water(1, 0, 'pad 1 pad 1.2 pad 1.9 fountain 1.9 pad 1.2 pad 1 pad 34.8', { jet: { col: 7, up: 5, period: 420, warn: 90 } }),
        water(-1, 1.8, 'kayak 2 canoe 2 pad 2'), water(1, 2, 'raft 2.4 canoe 2.4'), water(-1, 1.4, 'turtle2 1.6 log3 2'), water(1, 1.7, 'tour 3 pad 2'),
        safe('dock', 'L..F........F.L', { cp: true }),
        water(-1, 2.1, 'canoe 2.2 kayak 2.4'), water(1, 1.6, 'log2 1.8 canoe 2'),
        safe('sand', 'R...c.....c...R', { cp: true }), road(1, 3.4, 'car 5 bike 4 car 5'),
        safe('grass', 'KhKKhKKhKKhKKhK'),
      ],
    },
    {
      id: 'lift-lock', at: [44.3079, -78.3007], by: 'canoe', city: 'peterborough', name: 'The Lift Lock', where: 'Lock 21, Trent–Severn Waterway', sky: 'clear', song: 'finale', par: 46,
      tip: 'Hop in a chamber when it is at the bottom, then ride it to the top.',
      fact: 'Opened in 1904, it lifts boats 65 feet (almost 20 metres). Two chambers balance each other: when one goes up, the other comes down.',
      lock: { row: 10, hold: 200, move: 170 },
      rows: [
        safe('grass', 'T.TT..K.K..TT.T'), safe('sidewalk', 'L...B.....B...L', { cp: true }),
        road(1, 3.4, 'car 4 schoolbus 5 car 5'), road(-1, 3, 'pickup 4 car 5', { fly: 12 }),
        safe('lockstone', 'L.K....B....K.L', { cp: true }),
        water(1, 1.5, 'tour 3 canoe 2.4'), water(-1, 1.9, 'log3 2.4 kayak 2.2'), water(1, 2.2, 'canoe 2.4 raft 2.6'), water(-1, 1.4, 'turtle3 2 pad 1.8'),
        safe('lockstone', 'L..K...L...K..L', { cp: true }),
        lock(0), lock(1), lock(2),
        safe('lockstone', 'L.....FL......L', { cp: true }),
        water(-1, 1.8, 'tour 3 log2 2.2'), water(1, 2.3, 'canoe 2.4 log3 2.6'), water(-1, 2.6, 'raft 2.6 kayak 2.4'),
        safe('lockstone', 'L.K..R.B.R..K.L', { cp: true }),
        road(1, 4, 'car 5 car 4.5 van 5'), road(-1, 4.4, 'truck 6 car 5', { fly: 3 }),
        safe('lockstone', 'KhKKhKKhKKhKKhK'),
      ],
    },
    /* --------------------------------- Whitby --------------------------------- */
    {
      id: 'four-corners', at: [43.879, -78.942], city: 'whitby', name: 'Four Corners', where: 'Brock and Dundas, downtown', sky: 'snow', song: 'surf', par: 34,
      tip: 'Watch the lights. Cars stop on red.',
      fact: 'Downtown Whitby grew up around Brock and Dundas, where Peter Perry opened a general store. Many shops were rebuilt after a great fire in the 1870s.',
      lights: { period: 560 },
      rows: [
        safe('snow', 'PP.P..N....P.PP'), safe('sidewalk', 'L...B..F..B...L', { cp: true }),
        road(1, 3.4, 'car 3 car 2.6 van 3 taxi 3.4', { light: 0 }), road(-1, 3.8, 'car 3 pickup 3 car 3.6', { light: 0 }),
        safe('snow', 'P.K..L...L..K.P', { cp: true }),
        road(1, 4.4, 'bus 4 car 3 car 3.4', { light: 1 }), road(-1, 4, 'taxi 3 car 3 van 3.4', { light: 1, fly: 2 }), road(1, 3.6, 'car 3.4 pickup 3', { light: 1 }),
        safe('snow', 'N..P..K.K..P..N', { cp: true }),
        road(-1, 2, 'plow 6 plow 7', { look: 'snowroad' }),
        safe('sidewalk', 'L.C...F.K...C.L', { cp: true }),
        road(1, 4.6, 'car 3 van 3.4 car 3', { light: 0 }), road(-1, 5, 'bus 4.4 car 3.4', { light: 0 }), road(1, 4.2, 'taxi 3 car 3.4', { light: 1 }), road(-1, 4.6, 'car 3.2 pickup 3.6', { light: 1 }),
        safe('sidewalk', 'L.B..N...N..B.L'),
        safe('snow', 'KKKhKKKhKKKhKKK'),
      ],
    },
    {
      id: 'trafalgar-castle', at: [43.876, -78.9355], by: 'hop', city: 'whitby', name: 'Trafalgar Castle', where: 'Reynolds Street', sky: 'spring', song: 'surf', par: 38,
      tip: 'Find the gaps in the hedges, and mind the giant soccer balls.',
      fact: 'A real castle in Whitby! Sheriff Nelson Reynolds built it from 1859 to 1862. It has been a school since 1874.',
      rows: [
        safe('grass', 'TT..T.....T..TT'), safe('sidewalk', 'L....B...B....L', { cp: true }),
        road(-1, 3, 'schoolbus 5 car 4 schoolbus 6'), road(1, 3.6, 'car 4 car 5 van 5'),
        safe('grass', 'T......K......T', { cp: true }), safe('grass', 'HHHH.HHHHHH.HHH'), safe('grass', '.......F.......'), safe('grass', 'HH.HHHH.HHHHHH.', { cp: true }),
        road(1, 4, 'ball 3.4 ball 4.6 ball 4', { look: 'pitch' }), road(-1, 4.8, 'ball 4 ball 5', { look: 'pitch' }), road(1, 5.4, 'ball 5 ball 4.4 ball 6', { look: 'pitch' }), road(-1, 4.2, 'ball 3.6 ball 4.4', { look: 'pitch' }),
        safe('grass', 'T......K......T', { cp: true }), safe('grass', 'HHH.HHHHH.HHHHH'), safe('grass', '..F.....H......'), safe('grass', 'HHHHHH.HHHHH.HH', { cp: true }),
        road(-1, 1.8, 'mower 3 mower 3.6', { look: 'grass' }), road(1, 2.4, 'mower 3.4 mower 3', { look: 'grass' }), road(-1, 3, 'mower 4 mower 3.4 mower 5', { look: 'grass', fly: 12 }),
        safe('plaza', 'K..L..K.K..L..K', { cp: true }), road(1, 3.6, 'geese 5 geese 6', { look: 'path' }),
        safe('plaza', 'KhKKhKKhKKhKKhK'),
      ],
    },
    {
      id: 'the-401', at: [43.8648, -78.9385], by: 'car', city: 'whitby', name: 'The 401 & GO Station', where: 'Highway 401 to Iroquois Park', sky: 'dawn', song: 'highway', par: 32,
      tip: 'When the bells ring, a train is coming. Stay off the tracks!',
      fact: 'The Station Gallery beside Iroquois Park is Whitby’s old 1903 Grand Trunk train station. It was moved, whole, and turned into an art gallery.',
      rows: [
        safe('grass', 'TT.T.......T.TT'), safe('gravel', '..R....F....R..', { cp: true }),
        road(1, 4.5, 'car 5 truck 7 car 6'), road(1, 5.4, 'car 6 van 6 car 5.6'), road(1, 6.4, 'car 7 pickup 7'),
        safe('median', 'W..W..K.K..W..W', { cp: true }),
        road(-1, 6.6, 'car 7 car 8 van 7'), road(-1, 5.6, 'truck 8 car 6.6'), road(-1, 4.6, 'car 5 truck 7 pickup 6', { fly: 4 }),
        safe('gravel', 'R..P..L.L..P..R', { cp: true }),
        rail(1, 24, 26, { period: 560, warn: 110 }), rail(-1, 24, 26, { period: 640, warn: 110, off: 250 }),
        safe('platform', 'L..B..F..B....L', { cp: true }),
        rail(1, 34, 18, { kind: 'express', period: 480, warn: 100, off: 120 }),
        safe('platform', 'L....B...B....L', { cp: true }),
        road(-1, 4.2, 'car 4.4 bus 6 car 5'), road(1, 4.8, 'taxi 5 car 5 resurfacer 5'),
        safe('grass', 'T..K..L.L..K..T'),
        safe('plaza', 'KKhKKKKhKKKKhKK'),
      ],
    },
    {
      id: 'lynde-shores', at: [43.849, -78.968], by: 'bike', city: 'whitby', name: 'Lynde Shores', where: 'Lynde Creek Marsh', sky: 'mist', song: 'lake', par: 34,
      tip: 'Lily pads sink if you sit on them. If a heron’s shadow finds you, move!',
      fact: 'Lynde Shores has a boardwalk over the marsh. Ducks, herons and other birds rest there on long trips.',
      rows: [
        safe('grass', 'TPT..K...K..TPT'), safe('gravel', 'c...B..F..B...c', { cp: true }),
        road(1, 1.6, 'geese 4 geese 5', { look: 'path' }), road(-1, 2.2, 'bike 4 geese 5 bike 5', { look: 'path' }),
        safe('grass', 'c.cT.......Tc.c', { cp: true }),
        water(1, 0.8, 'lily 1 lily 1.2 log2 1.4'), water(-1, 1, 'lily 1.1 lily 1.3 lily 1'), water(1, 1.3, 'turtle2 1.6 lily 1.4 log2 1.6'),
        safe('boardwalk', 'c..............', { heron: { period: 260, warn: 75, off: 0 }, fly: 13 }),
        water(-1, 1.5, 'lily 1.2 log3 2 lily 1.4'), water(1, 1.8, 'turtle3 2 lily 1.5 lily 1.4'), water(-1, 1.1, 'lily 1.2 lily 1.1'),
        safe('boardwalk', 'cc..L.....L..cc', { cp: true }),
        water(1, 2, 'log2 2 lily 1.6 log3 2.2'), water(-1, 1.7, 'turtle2 1.8 lily 1.5'),
        safe('boardwalk', '..............c', { heron: { period: 230, warn: 70, off: 100 } }),
        water(1, 1.5, 'lily 1.2 lily 1.2 lily 1.6'), water(-1, 2.2, 'log3 2.4 lily 1.6 turtle2 2'),
        safe('grass', 'c.T..F.c.c...Tc', { cp: true }), road(1, 2.6, 'geese 4.6 geese 5.4', { look: 'path' }),
        safe('grass', 'chcchcchcchcchc'),
      ],
    },
    {
      id: 'harbour-light', at: [43.85, -78.9285], by: 'sail', via: [[43.8432, -78.9640], [43.8425, -78.9470], [43.8462, -78.9300]], city: 'whitby', name: 'Harbour Light', where: 'Port Whitby, Lake Ontario', sky: 'night', song: 'night', par: 32,
      tip: 'When foam rises on the stones, a big wave is next.',
      fact: 'A wooden lighthouse stood on Whitby’s west pier for about a century, until 1958.',
      rows: [
        safe('grass', 'TT..K.L.L.K..TT'), safe('sidewalk', 'L..B...F...B..L', { cp: true }),
        road(1, 4, 'car 5 pickup 5'), road(-1, 4.4, 'car 4.6 van 6 car 5'),
        safe('dock', 'L.W...W.W...W.L', { cp: true }),
        water(1, 1.6, 'sail 2.6 kayak 2.4'), water(-1, 2, 'tug 3 log2 2.4'), water(1, 2.4, 'sail 2.8 raft 2.6'),
        safe('dock', 'W..L.F...L...WW', { cp: true }),
        water(-1, 1.8, 'turtle3 2 log2 2.2'), water(1, 2.6, 'tug 3 sail 2.8'), water(-1, 2.3, 'raft 2.6 log3 2.4'),
        safe('breakwater', 'R....R...R....R', { cp: true }),
        rail(1, 15, 5, { kind: 'wave', look: 'breakwater', period: 330, warn: 80 }), rail(-1, 16, 5, { kind: 'wave', look: 'breakwater', period: 360, warn: 80, off: 150, fly: 3 }),
        safe('breakwater', 'RR..L..R..L..RR', { cp: true }),
        water(1, 2.8, 'sail 3 log3 2.8'), water(-1, 2.5, 'tug 3 turtle2 2.4'),
        rail(1, 18, 5, { kind: 'wave', look: 'breakwater', period: 300, warn: 75, off: 60 }),
        safe('breakwater', 'RhRRhRRhRRhRRhR'),
      ],
    },
    /* -------------------------------- Toronto --------------------------------- */
    {
      id: 'kensington-market', at: [43.6547, -79.4005], city: 'toronto', name: 'Kensington Market', where: 'Spadina Avenue and Augusta Avenue', sky: 'noon', song: 'market', par: 30,
      tip: 'Raccoons sit, wiggle, then dash. Hop past while they sit!',
      fact: 'People from all over the world have opened shops here, and it is a National Historic Site. Toronto’s nickname is the raccoon capital of the world.',
      rows: [
        safe('grass', 'TT.B..K.K..B.TT'), safe('sidewalk', 'G..L...F...L..G', { cp: true }),
        road(1, 3.4, 'car 4 van 5 taxi 4.4'), road(1, 4.2, 'streetcar 9', { look: 'tramway' }), road(-1, 4.6, 'streetcar 10', { look: 'tramway' }), road(-1, 3.8, 'taxi 4 car 5 pickup 4.6'),
        safe('sidewalk', 'G.L..M...M..L.G', { cp: true }),
        beat(1, 'raccoon 2 raccoon 3', { go: 30, rest: 80, dist: 3 }, { look: 'plaza' }), beat(-1, 'raccoon 3 raccoon 2 raccoon 3', { go: 34, rest: 76, dist: 4, off: 50 }, { look: 'plaza' }),
        safe('plaza', 'M.G.M..L..M.G.M', { cp: true }),
        road(1, 2.8, 'bike 3.4 bike 4 cart 4', { look: 'bikelane', fly: 3 }), road(-1, 3.6, 'van 5 bike 4 car 5'),
        safe('sidewalk', 'M.M.C.G.G.C.M.M', { cp: true }),
        beat(-1, 'raccoon 2 raccoon 2 raccoon 3', { go: 30, rest: 70, dist: 3, off: 20 }, { look: 'plaza' }), beat(1, 'raccoon 3 raccoon 2', { go: 26, rest: 66, dist: 4, off: 60 }, { look: 'plaza', fly: 12 }), beat(-1, 'raccoon 3 raccoon 3', { go: 40, rest: 60, dist: 6 }, { look: 'plaza' }),
        safe('sidewalk', 'L.C...G.G...C.L'),
        safe('plaza', 'KKKhKKKhKKKhKKK'),
      ],
    },
    {
      id: 'union-station', at: [43.6453, -79.3806], by: 'streetcar', via: [[43.6475, -79.3965], [43.6402, -79.3935], [43.6402, -79.3830]], city: 'toronto', name: 'Union Station', where: 'Front Street, between Bay and York', sky: 'morning', song: 'station', par: 30,
      tip: 'When the train stops, hop straight through its open doors.',
      fact: 'The Prince of Wales opened Union Station in August 1927. The ceiling of its Great Hall is 27 metres up.',
      rows: [
        safe('sidewalk', 'K.L..B...B..L.K'), safe('sidewalk', 'L...C..F..C...L', { cp: true }),
        road(1, 4, 'taxi 3.6 taxi 4.4 car 5'), road(-1, 4.8, 'streetcar 9', { look: 'tramway' }), road(1, 5, 'taxi 5 bus 6'),
        safe('platform', 'L..B..K.K..B..L', { cp: true }), metro(1, [1, 5, 9, 13]),
        safe('platform', 'B.....L.L.....B', { cp: true }), metro(-1, [3, 7, 11], { off: 200 }),
        safe('platform', 'L....B.F.B....L', { cp: true }), metro(1, [2, 12], { off: 390 }),
        safe('marble', 'K..L..K.K..L..K', { cp: true }),
        road(1, 2.4, 'commuter 2 commuter 2.6 luggage 3', { look: 'marble' }), road(-1, 3.2, 'commuter 2.4 commuter 3 commuter 2.2', { look: 'marble' }), road(1, 4, 'commuter 3 luggage 4 commuter 3', { look: 'marble', fly: 10 }),
        safe('marble', 'L.K..B...B..K.L', { cp: true }),
        road(-1, 4.4, 'commuter 3 commuter 3.6 luggage 4', { look: 'marble' }), road(1, 5, 'commuter 3.4 commuter 4', { look: 'marble' }),
        safe('marble', 'L...K.....K...L'),
        safe('plaza', 'KKhKKKKhKKKKhKK'),
      ],
    },
    {
      id: 'toronto-islands', at: [43.6165, -79.379], by: 'ferry', via: [[43.6385, -79.3755], [43.6320, -79.3735], [43.6268, -79.3755]], city: 'toronto', name: 'Toronto Islands', where: 'Across the harbour by ferry', sky: 'clear', song: 'islands', par: 40,
      tip: 'The ferry sails back and forth. Hop on at one dock, off at the other.',
      fact: 'A storm in 1858 cut the islands off from the city. Now you get there by boat, and there are no cars. The stone lighthouse is from 1808.',
      rows: [
        safe('sidewalk', 'L.K..B...B..K.L'), safe('dock', 'L......F......L', { cp: true }),
        water(1, 2, 'sail 2.6 kayak 2.4'), water(-1, 2.6, 'canoe 2.4 sail 3'),
        safe('dock', '...WLWWWWWLWWWW', { cp: true }), ferry('ferry', 2, 12, { go: 210, rest: 130 }), safe('dock', 'WWWWLWWWWWLW...', { cp: true }),
        road(-1, 3, 'quad 4 bike 4 quad 5', { look: 'path' }), road(1, 3.8, 'bike 4 bike 3.4 quad 5', { look: 'path' }),
        safe('grass', 'T..R..T.T..R..T', { cp: true }),
        road(-1, 3.6, 'geese 4.6 geese 5', { look: 'grass' }), road(1, 5.4, 'disc 5 disc 6 disc 5', { look: 'grass', fly: 2 }),
        safe('sand', 'WLWWWWWWWWWW...', { cp: true }), ferry('ferry', 12, 2, { go: 180, rest: 110, off: 60 }), water(1, 1.8, 'log3 2.2 pad 1.6 turtle3 2'), ferry('ferry', 3, 11, { go: 150, rest: 90, off: 100 }, { fly: 7 }),
        safe('sand', 'R..WLWWWWWLW..R', { cp: true }),
        road(1, 4.6, 'quad 5 bike 4.4 bike 5', { look: 'path' }), road(-1, 4.2, 'cart 4 quad 5', { look: 'path' }),
        safe('grass', 'T..K..L.L..K..T'),
        safe('grass', 'HhHHhHHhHHhHHhH'),
      ],
    },
    {
      id: 'casa-loma', at: [43.678, -79.4094], by: 'plane', city: 'toronto', name: 'Casa Loma', where: 'Austin Terrace', sky: 'autumn', song: 'castle', par: 40,
      tip: 'The wall has no gate. Try the secret doors!',
      fact: 'Sir Henry Pellatt built this castle from 1911 to 1914. It has 98 rooms, two secret passages and a 240-metre tunnel to the stables.',
      passages: [[[5, 3], [7, 1]], [[5, 7], [11, 7]], [[5, 11], [7, 11]], [[7, 13], [11, 13]], [[17, 2], [19, 12]], [[17, 12], [19, 2]], [[17, 7], [21, 7]]],
      rows: [
        safe('grass', 'TT.T..K.K..T.TT'), safe('sidewalk', 'L..B...F...B..L', { cp: true }),
        road(1, 4, 'oldcar 4 oldcar 5 car 5'), road(-1, 4.8, 'oldcar 5 van 5 oldcar 4.6'),
        safe('grass', 'T..K..L.L..K..T', { cp: true }), safe('plaza', 'L..Q...Q...Q..L'),
        safe('plaza', 'XXXXXXXXXXXXXXX'),
        safe('grass', '.Q..K....X.QFQX', { cp: true }), safe('grass', '...L.....XXXXXX'),
        road(1, 5.4, 'horse 5 horse 6', { look: 'path' }), road(-1, 6, 'horse 6 horse 5 horse 7', { look: 'path' }),
        safe('grass', 'TK.....Q.....QT', { cp: true }),
        safe('grass', 'HHH.HHHHHHH.HHH'), road(1, 5, 'oldcar 5 oldcar 6', { look: 'path' }), road(-1, 4.4, 'horse 5 oldcar 5', { look: 'path', fly: 4 }),
        safe('plaza', 'K..L..K.K..L..K', { cp: true }), beat(1, 'knight 2 knight 2 knight 3', { go: 60, rest: 60, dist: 4, turn: true }, { look: 'marble' }),
        safe('marble', 'L.Q....Q....Q.L', { cp: true }), safe('plaza', 'XXXXXXXXXXXXXXX'),
        safe('marble', 'K.Q.L.....L.Q.K', { cp: true }), beat(-1, 'knight 2 knight 3 knight 2', { go: 50, rest: 50, dist: 5, turn: true }, { look: 'marble' }),
        safe('marble', 'L.K....Q....K.L'),
        safe('plaza', 'KhKKhKKhKKhKKhK'),
      ],
    },
    {
      id: 'cn-tower', at: [43.6426, -79.3871], by: 'streetcar', via: [[43.6670, -79.4035], [43.6540, -79.3985], [43.6455, -79.3950]], city: 'toronto', name: 'The CN Tower', where: 'Front Street West, and 356 metres up', sky: 'neon', song: 'tower', par: 44,
      tip: 'When the wind blows, hide right behind a planter.',
      fact: 'The CN Tower opened in 1976 and is 553 metres tall. In summer, people in harnesses walk around the outside edge, 356 metres up!',
      lock: { row: 8, hold: 190, move: 210, lift: 7, kind: 'elevator' },
      wind: { period: 520, warn: 80, blow: 110, every: 26 },
      rows: [
        safe('sidewalk', 'K.L..B...B..L.K'), safe('sidewalk', 'L..C...F...C..L', { cp: true }),
        road(1, 4.8, 'car 4 taxi 5 car 5'), road(-1, 5.4, 'streetcar 11', { look: 'tramway' }),
        safe('gravel', 'R..L..K.K..L..R', { cp: true }), rail(1, 24, 26, { period: 520, warn: 105 }), rail(-1, 34, 18, { kind: 'express', period: 460, warn: 100, off: 200 }),
        safe('plaza', 'L..K...B...K..L', { cp: true }), lock(0), lock(1), lock(2),
        safe('steel', 'L..K.F.L.K..K.L', { cp: true, wind: true }), road(1, 2.4, 'walkers 4 walkers 5', { look: 'glass', wind: true }),
        safe('steel', '.K...K..K...K..', { cp: true, wind: true }), air(-1, 1.7, 'gondola 2.4'), air(1, 2.1, 'gondola 2.6 gondola 2.2'),
        safe('steel', '..K...K...K...K', { cp: true, wind: true }), road(-1, 3, 'walkers 4.4 walkers 4', { look: 'glass', wind: true }), road(1, 3.6, 'walkers 5 walkers 6', { look: 'glass', fly: 9, wind: true }),
        safe('steel', 'K..K...K...K..K', { cp: true, wind: true }), air(1, 2.6, 'gondola 2.6 gondola 3'),
        safe('steel', 'K..K..K.K..K..K', { wind: true }),
        safe('steel', 'KhKKhKKhKKhKKhK'),
      ],
    },
    /* --------------------------------- Ottawa --------------------------------- */
    {
      id: 'dows-lake', at: [45.3955, -75.7005], city: 'ottawa', name: 'Dows Lake Tulips', where: 'Commissioners Park', sky: 'spring', song: 'tulips', par: 50,
      tip: 'Pedal boats go where you steer. Press left and right!',
      fact: 'After the war, Princess Juliana of the Netherlands sent 100,000 tulip bulbs to say thank you. Now over 300,000 tulips bloom here in May.',
      rows: [
        safe('grass', 'TT.T.......T.TT'), safe('path', 'L..B...F...B..L', { cp: true }),
        road(1, 3, 'bike 4 stroller 4 bike 5', { look: 'path' }), road(-1, 3.6, 'bike 4 bike 5 cart 5', { look: 'path' }),
        safe('grass', 'u......L......u', { cp: true }), safe('grass', 'uuu.uuuuuuu.uuu'), beat(1, 'bee 3 bee 4 bee 3', { go: 80, rest: 26, dist: 5, turn: true }, { look: 'grass' }), safe('grass', 'uuuuuu.uuu.uuuu'), beat(-1, 'bee 4 bee 3', { go: 70, rest: 26, dist: 6, turn: true, off: 40 }, { look: 'grass' }),
        safe('grass', 'K.............K', { cp: true }), safe('dock', 'L..WWWWWWWWWWWW', { cp: true }),
        boats('pedal', [1.5], { fly: 8 }), safe('dock', 'WWWWWWLWWWWW..L', { cp: true }),
        water(-1, 1.6, 'canoe 2.4 pad 1.8 kayak 2.2'), water(1, 2, 'log3 2.4 pad 2 pad 2.2'), boats('pedal', [4, 12]), safe('dock', 'LWWWWWWWWW.WWWL', { cp: true }),
        safe('grass', 'u......F......u', { cp: true }), safe('grass', 'uu.uuuuuuuuu.uu'), beat(1, 'bee 3 bee 3', { go: 64, rest: 22, dist: 6, turn: true, off: 20 }, { look: 'grass' }), beat(-1, 'bee 3 bee 4 bee 4', { go: 60, rest: 22, dist: 6, turn: true }, { look: 'grass' }),
        safe('path', 'L..K..K.K..K..L', { cp: true }), road(1, 4.4, 'bike 4.4 bike 5', { look: 'path' }),
        safe('grass', 'uhuuhuuhuuhuuhu'),
      ],
    },
    {
      id: 'rideau-locks', at: [45.4258, -75.6965], by: 'tour', city: 'ottawa', name: 'Rideau Canal Locks', where: 'Ottawa Locks, beside the Château Laurier', sky: 'clear', song: 'locks', par: 46,
      tip: 'Cross on the lock gates while they are shut. They shake before they open!',
      fact: 'Eight locks climb 24 metres here, like a staircase for boats. The crew still cranks the gates open by hand.',
      rows: [
        safe('grass', 'TT.T..K.K..T.TT'), safe('path', 'L..B...F...B..L', { cp: true }),
        road(1, 3.4, 'bike 4 bike 5 stroller 5', { look: 'path' }), water(-1, 2.2, 'tour 3 canoe 2.4'),
        safe('lockstone', 'L..k...K...k..L', { cp: true, up: 0.3 }),
        gates([3, 11], { off: 0 }), safe('lockstone', 'k......B......k', { up: 0.55 }),
        gates([7], { period: 380, off: 90 }), safe('lockstone', 'L.K..k...k..K.L', { cp: true, up: 0.55 }),
        water(1, 1.8, 'kayak 2.4 canoe 2.2 log3 2.4'), gates([2, 12], { off: 160 }), safe('lockstone', 'k......F......k', { up: 0.55 }),
        gates([5, 9], { period: 360, open: 120, off: 40 }), safe('lockstone', 'L.K....B....K.L', { cp: true, up: 0.55 }),
        gates([1, 7, 13], { period: 340, open: 130, off: 200 }), water(-1, 2.4, 'tour 3 kayak 2.6'), safe('lockstone', 'k......L......k', { cp: true, up: 0.55 }),
        gates([4, 10], { period: 320, open: 120, off: 100 }), safe('lockstone', 'B......K......B', { up: 0.55 }),
        gates([7], { period: 300, open: 110, off: 10 }, { fly: 7 }), safe('lockstone', 'L.K..B...B..K.L', { cp: true, up: 0.55 }),
        gates([2, 8, 12], { period: 300, open: 120, off: 150 }), safe('lockstone', 'L..K..k.k..K..L', { cp: true, up: 0.55 }),
        road(1, 5, 'bigbus 6 car 5'), road(-1, 5.4, 'taxi 5 car 5 bus 6'),
        safe('sidewalk', 'KhKKhKKhKKhKKhK'),
      ],
    },
    {
      id: 'skateway', at: [45.4075, -75.6865], by: 'skate', city: 'ottawa', name: 'Rideau Canal Skateway', where: 'From Dows Lake to downtown', sky: 'frost', song: 'skate', par: 40,
      tip: 'Ice is slippery! You slide until you reach snow or bump into something.',
      fact: 'The Skateway is 7.8 km long. Guinness World Records calls it the largest naturally frozen ice rink in the world.',
      rows: [
        safe('snow', 'PP.P.......P.PP'), safe('snow', 'L..B...F...B..L', { cp: true }),
        road(1, 3, 'skater 4 skater 5 sled 5', { look: 'ice', ice: true }), road(-1, 3.6, 'skater 4 skater 4.6', { look: 'ice', ice: true }),
        safe('snow', 'N..K.......K..N', { cp: true }),
        road(1, 4, 'skater 4 sled 5 skater 5', { look: 'ice', ice: true }), road(-1, 4.6, 'skater 5 skater 6', { look: 'ice', ice: true }), road(1, 4.2, 'skater 5 skater 4.6 skater 6', { look: 'ice', ice: true }),
        safe('snow', 'L..P.......P..L', { cp: true }),
        safe('ice', '...N.....N.....', { ice: true }), safe('ice', 'N......N....F.N', { ice: true }), safe('ice', '.....N.......N.', { ice: true }), safe('ice', 'N.N.....N..N...', { ice: true }), safe('snow', 'PPPP.PPPPP.PPPP', { cp: true }),
        road(-1, 2.2, 'resurfacer 7 resurfacer 8', { look: 'ice', ice: true }), road(1, 5, 'skater 5 skater 6 sled 6', { look: 'ice', ice: true }),
        safe('snow', 'N..K.......K..N', { cp: true }),
        road(-1, 5.4, 'skater 5 skater 6', { look: 'ice', ice: true }), road(1, 5.8, 'sled 6 skater 6', { look: 'ice', ice: true, fly: 4 }), road(-1, 5, 'skater 6 skater 5.4 sled 7', { look: 'ice', ice: true }),
        safe('snow', 'L..P.......P..L'),
        safe('snow', 'KKhKKKKhKKKKhKK'),
      ],
    },
    {
      id: 'maman', at: [45.4295, -75.6985], by: 'horse', city: 'ottawa', name: 'Maman the Spider', where: 'National Gallery of Canada, Sussex Drive', sky: 'dusk', song: 'spider', par: 38,
      tip: 'A shadow on the ground means a giant foot is coming down.',
      fact: 'Maman is a bronze spider about 9 metres tall, made by Louise Bourgeois. She carries marble eggs. (The real one does not walk!)',
      rows: [
        safe('sidewalk', 'K.L..B...B..L.K'), safe('sidewalk', 'L..K...F...K..L', { cp: true }),
        road(1, 4.8, 'car 4.4 bigbus 6 car 5'), road(-1, 5.2, 'car 5 taxi 5 van 5.6'),
        safe('granite', 'S..L..K.K..L..S', { cp: true }), safe('granite', '...............', { feet: { period: 150, warn: 70, gap: 4, step: 1, off: 0 } }), safe('granite', '...............', { feet: { period: 150, warn: 70, gap: 4, step: 3, off: 75 } }),
        safe('granite', 'L...S.....S...L', { cp: true }), road(1, 4, 'egg 3.6 egg 4.4 egg 4', { look: 'granite' }), road(-1, 4.8, 'egg 4 egg 5', { look: 'granite' }),
        safe('granite', '...............', { cp: true, feet: { period: 130, warn: 60, gap: 3, step: 1, off: 20 }, fly: 12 }),
        beat(1, 'spiderling 2 spiderling 3', { go: 30, rest: 56, dist: 4 }, { look: 'granite' }), beat(-1, 'spiderling 3 spiderling 3 spiderling 2', { go: 30, rest: 50, dist: 5, off: 40 }, { look: 'granite' }),
        safe('granite', 'S..K..L.L..K..S', { cp: true }), road(-1, 5.6, 'egg 5 egg 4.6', { look: 'granite' }), safe('granite', '...............', { feet: { period: 120, warn: 56, gap: 3, step: 2, off: 0 } }), beat(1, 'spiderling 3 spiderling 2.6', { go: 26, rest: 44, dist: 4, off: 10 }, { look: 'granite', fly: 2 }), safe('granite', '...............', { feet: { period: 120, warn: 56, gap: 3, step: 1, off: 60 } }),
        safe('granite', 'L...S.....S...L'),
        safe('plaza', 'KKhKKKKhKKKKhKK'),
      ],
    },
    {
      id: 'parliament-hill', at: [45.4248, -75.7], by: 'hop', city: 'ottawa', name: 'Parliament Hill', where: 'Wellington Street', sky: 'gala', song: 'parade', par: 36,
      tip: 'The guards march, halt, and march back. Slip through when they halt!',
      fact: 'The Peace Tower is 92 metres tall and holds 53 bells. In summer, guards in red coats and tall bearskin hats parade on the lawn.',
      lights: { period: 520 },
      rows: [
        safe('sidewalk', 'K.L..B...B..L.K'), safe('sidewalk', 'L..C...F...C..L', { cp: true }),
        road(1, 5, 'car 3 taxi 3.4 car 3.6', { light: 0 }), road(-1, 5.4, 'bus 4.4 car 3.4', { light: 0 }), road(1, 4.8, 'bigbus 4.6 car 3.4', { light: 1 }), road(-1, 5.6, 'car 3.4 pickup 3.8 car 4', { light: 1 }),
        safe('plaza', 'L......K......L', { cp: true }), safe('plaza', 'HHHH.HHHHH.HHHH'),
        beat(1, 'guards 3 guards 3.4', { go: 110, rest: 70, dist: 5, turn: true }, { look: 'grass' }), beat(-1, 'guards 3.4 guards 3', { go: 110, rest: 70, dist: 5, turn: true, off: 40 }, { look: 'grass' }), beat(1, 'guards 3 guards 4', { go: 110, rest: 70, dist: 6, turn: true, off: 80 }, { look: 'grass', fly: 12 }),
        safe('path', 'L.B.........B.L', { cp: true }),
        road(-1, 4.4, 'bike 4.4 cart 5 bike 5', { look: 'path' }), road(1, 5, 'geese 5.6 bike 5', { look: 'path' }),
        safe('grass', 'T..K..L.L..K..T', { cp: true, up: 0.3 }),
        beat(-1, 'guards 3 guards 3', { go: 100, rest: 70, dist: 6, turn: true }, { look: 'grass' }), beat(1, 'guards 3.4 guards 3', { go: 100, rest: 70, dist: 6, turn: true, off: 30 }, { look: 'grass' }), beat(-1, 'guards 3 guards 3.6', { go: 100, rest: 70, dist: 7, turn: true, off: 60 }, { look: 'grass', fly: 3 }), beat(1, 'guards 3.6 guards 3', { go: 100, rest: 70, dist: 6, turn: true, off: 90 }, { look: 'grass' }),
        safe('plaza', 'L..K..K.K..K..L', { up: 0.3 }),
        safe('plaza', 'KhKKhKKhKKhKKhK', { up: 0.3 }),
      ],
    },
  ];
  for (const s of HO.STAGES) { let y = 0; for (const r of s.rows) { y += r.up || 0; if (y) r.y = y; } }
  HO.stage = (id) => HO.STAGES.find((s) => s.id === id);
})(typeof window !== 'undefined' ? window.HO : globalThis.HO);
