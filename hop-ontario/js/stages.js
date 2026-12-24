/* Hop Ontario: cities and stages. To add a city, add a CITIES entry and its STAGES.
 *
 * A stage is a list of rows from the start (south) to the home pads (north). Rows are made with:
 *   safe(look, cells, {cp})      solid ground. `cells` has 15 letters, one per column:
 *                                . free   F golden fly   h home pad (last row only)   anything else is
 *                                a solid prop: T tree  P pine  H hedge  B bench  L lamp  K planter
 *                                R rock  C cafe table  M market stall  N snowman  c cattails  W crates
 *                                cp: true makes it a checkpoint.
 *   road(dir, speed, pattern)    things that squash. dir 1 goes right, -1 left. Speed in cells a second.
 *                                pattern: 'car 3 bus 4' = car, 3 cells of gap, bus, 4 cells of gap, repeat.
 *   water(dir, speed, pattern)   things to ride. Missing them means a splash.
 *   rail(dir, speed, length)     a train (or a wave) that comes every `period` frames after a warning.
 *   lock(part)                   three rows of Lift Lock chamber.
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
  const lock = (part) => ({ t: 'lock', look: 'lock', part });

  HO.CITIES = [
    { id: 'peterborough', name: 'Peterborough', line: 'The Electric City, on the Otonabee River', colour: '#f39a2d' },
    { id: 'whitby', name: 'Whitby', line: 'On the north shore of Lake Ontario', colour: '#2b8fc4' },
  ];

  HO.STAGES = [
    /* ------------------------------ Peterborough ------------------------------ */
    {
      id: 'market-hall', city: 'peterborough', name: 'Market Hall', where: 'George Street, downtown', sky: 'morning', song: 'reel', par: 32,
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
      id: 'riverview-zoo', city: 'peterborough', name: 'Riverview Park & Zoo', where: 'Water Street North', sky: 'noon', song: 'reel', par: 28,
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
      id: 'hunter-bridge', city: 'peterborough', name: 'Hunter Street Bridge', where: 'Crossing the Otonabee River', sky: 'autumn', song: 'reel', par: 32,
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
      id: 'little-lake', city: 'peterborough', name: 'Little Lake', where: 'Around the Centennial Fountain', sky: 'sunset', song: 'lake', par: 30,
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
      id: 'lift-lock', city: 'peterborough', name: 'The Lift Lock', where: 'Lock 21, Trent–Severn Waterway', sky: 'clear', song: 'finale', par: 46,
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
      id: 'four-corners', city: 'whitby', name: 'Four Corners', where: 'Brock and Dundas, downtown', sky: 'snow', song: 'surf', par: 34,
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
      id: 'trafalgar-castle', city: 'whitby', name: 'Trafalgar Castle', where: 'Reynolds Street', sky: 'spring', song: 'surf', par: 38,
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
      id: 'the-401', city: 'whitby', name: 'The 401 & GO Station', where: 'Highway 401 to Iroquois Park', sky: 'dawn', song: 'highway', par: 32,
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
      id: 'lynde-shores', city: 'whitby', name: 'Lynde Shores', where: 'Lynde Creek Marsh', sky: 'mist', song: 'lake', par: 34,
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
      id: 'harbour-light', city: 'whitby', name: 'Harbour Light', where: 'Port Whitby, Lake Ontario', sky: 'night', song: 'night', par: 32,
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
  ];
  HO.stage = (id) => HO.STAGES.find((s) => s.id === id);
})(typeof window !== 'undefined' ? window.HO : globalThis.HO);
