#!/usr/bin/env node
/* Hop Ontario rules tests (no browser needed).
 *   node hop-ontario/tests/run.js            everything
 *   node hop-ontario/tests/run.js fountain   only tests whose name contains "fountain" */
'use strict';
const fs = require('fs'), path = require('path');
const HO = require('./load')();
const { UP, DOWN, LEFT, RIGHT, MID, W } = HO;
const tests = [], test = (name, fn) => tests.push({ name, fn });
const ok = (c, m) => { if (!c) throw new Error(m || 'assertion failed'); };
const eq = (a, b, m) => ok(a === b, `${m || 'value'}: expected ${b}, got ${a}`);

/** A stage made only for one test. Row 0 and the last row are safe. */
const safe = (cells = '.'.repeat(W), o) => ({ t: 'safe', look: 'grass', cells, ...o });
const lane = (t, dir, v, kinds, L = 60) => ({ t, dir, v, L, look: 'asphalt', items: kinds.map(([kind, off]) => ({ kind, off, len: HO.KINDS[kind].len })) });
const make = (rows, o = {}) => new HO.Game({ stage: { id: 'test', par: 30, rows: [safe(), ...rows, safe('.......h.......')], ...o } });
const run = (g, n, bits = 0) => { const seen = []; for (let i = 0; i < n; i++) { g.step(bits); seen.push(...g.events); g.events.length = 0; } return seen; };
const hop = (g, b) => { const e = run(g, 1, b); return e.concat(run(g, HO.HOP + 1)); };
const has = (e, type) => e.find((x) => x.type === type);
const until = (g, fn, max = 3000) => { const seen = []; let n = 0; while (!fn(g)) { if (n++ > max) throw new Error('waited too long'); seen.push(...run(g, 1)); } return seen; };

/* ---------------- stage data ---------------- */
test('stages: ids are unique and every city has five', () => {
  eq(new Set(HO.STAGES.map((s) => s.id)).size, HO.STAGES.length, 'unique ids');
  for (const c of HO.CITIES) eq(HO.STAGES.filter((s) => s.city === c.id).length, 5, c.id);
});
test('stages: rows are the right width, with 3 flies, pads and checkpoints', () => {
  for (const s of HO.STAGES) {
    const g = new HO.Game({ stage: s }); eq(g.flies.length, 3, s.id + ' flies');
    s.rows.forEach((r, i) => { if (r.cells) eq(r.cells.length, W, `${s.id} row ${i} width`); if (r.items) for (const it of r.items) { ok(HO.KINDS[it.kind], it.kind); ok(r.t !== 'water' || HO.KINDS[it.kind].float, `${s.id} row ${i}: ${it.kind} does not float`); ok(r.L >= 40, `${s.id} row ${i}: the lane repeats on screen`); } });
    const last = s.rows[g.top].cells; ok(last.split('h').length - 1 >= 3, s.id + ' has too few pads'); ok(!s.rows.slice(0, -1).some((r) => r.cells && r.cells.includes('h')), s.id + ' pad before the end');
    ok(!g.solid(0, MID), s.id + ': the frog starts inside something'); ok(s.rows.filter((r) => r.cp).length >= 3, s.id + ' checkpoints');
  }
});
test('stages: no dead ends after a ride: every landing place has a way on', () => {
  for (const s of HO.STAGES) { const g = new HO.Game({ stage: s }); s.rows.forEach((d, r) => {
    if (!d.cells || r === g.top || s.rows[r - 1]?.t !== 'water') return; const up = s.rows[r + 1], gate = up.gate && up.items.map((_, i) => Math.round(g.itemX(r + 1, i)));
    const open = (c) => (up.cells ? !g.solid(r + 1, c) : gate ? gate.some((q) => Math.abs(q - c) <= 1) : true);
    for (let c = 0; c < W; c++) { if (g.solid(r, c)) continue; const from = c; let way = false; for (; c < W && !g.solid(r, c); c++) way = way || open(c) || d.cells[c] === 'Q'; ok(way, `${s.id} row ${r}: columns ${from} to ${c - 1} are a trap`); }
  }); }
});
test('stages: every stage has words, a sky, a tune and a time to beat', () => {
  const sky = fs.readFileSync(path.join(__dirname, '../js/world.js'), 'utf8'), audio = fs.readFileSync(path.join(__dirname, '../js/audio.js'), 'utf8'), models = ['models', 'models-cities'].map((f) => fs.readFileSync(path.join(__dirname, `../js/${f}.js`), 'utf8')).join('\n');
  for (const s of HO.STAGES) { for (const k of ['name', 'where', 'tip', 'fact']) ok(s[k] && s[k].length <= (k === 'fact' ? 160 : 80), `${s.id} ${k}`); ok(sky.includes(`    ${s.sky}: sky(`), s.sky); ok(audio.includes(`    ${s.song}: { bpm`), s.song); ok(models.includes(`'${s.id}'(`), s.id + ' landmark'); ok(s.par >= 20 && s.par <= 90, 'par'); }
});
for (const speed of ['easy', 'normal', 'fast']) for (const s of HO.STAGES) test(`solve: ${s.id} can be finished with all 3 stars on ${speed}`, () => {
  const r = HO.Bot.solve(new HO.Game({ stage: s, speed: HO.SPEEDS[speed], offset: 260 })); ok(r.ok, 'stuck at ' + r.stuck);
  const g = new HO.Game({ stage: s, speed: HO.SPEEDS[speed], offset: 260 }), b = new HO.Bot.Player(r.actions); let n = 0; while (g.phase !== 'won' && n++ < 6000) g.step(b.bits(g));
  eq(g.phase, 'won', 'replay'); eq(g.lost, 0, 'frogs lost'); ok(g.stars.every(Boolean), 'stars ' + g.stars);
});

/* ---------------- rules ---------------- */
test('detail: a good computer keeps the full picture, even after a stage loads or the tab sleeps', () => {
  const d = new HO.Detail(2, true); for (let i = 0; i < 2000; i++) d.frame(i % 300 === 299 ? 700 : i === 1000 ? 60000 : 16.7); eq([d.fx, d.quality, d.shadows].join(), '2,1,true', 'kept');
});
test('detail: a very weak computer gets the simplest picture within ten frames', () => {
  for (const ms of [450, 5000]) { const d = new HO.Detail(0, true); for (let i = 0; i < 10; i++) d.frame(ms); eq([d.fx, d.quality, d.shadows].join(), '0,0.45,false', ms + ' ms'); }
  const e = new HO.Detail(2, true); for (let i = 0; i < 40; i++) e.frame(150); eq([e.fx, e.quality].join(), '0,0.45', '150 ms');
});
test('detail: a slower computer settles in the middle, a phone held at 30 a second keeps the full picture', () => {
  const d = new HO.Detail(2, true); for (let i = 0; i < 2000; i++) d.frame(d.fx === 2 ? 45 : d.quality > 0.9 ? 30 : 18); eq([d.fx, d.quality, d.shadows].join(), '1,0.8,true', 'middle');
  const s = new HO.Detail(2, true); for (let i = 0; i < 2000; i++) s.frame(33.3); eq([s.fx, s.quality, s.shadows].join(), '2,1,true', 'battery saver');
});
test('same buttons give the same game', () => {
  for (const s of HO.STAGES) { const a = new HO.Game({ stage: s, offset: 77 }), b = new HO.Game({ stage: s, offset: 77 }), r = HO.rng(9); for (let i = 0; i < 1500; i++) { const k = [0, 0, UP, UP, LEFT, RIGHT, DOWN][Math.floor(r.next() * 7)]; a.step(k); b.step(k); } eq(a.hash(), b.hash(), s.id); }
});
test('a copy plays on by itself', () => { const g = new HO.Game({ stage: HO.STAGES[0] }); run(g, 50); const c = g.clone(), h = g.hash(); eq(c.hash(), h, 'copy'); for (let i = 0; i < 90; i++) c.step(UP); eq(g.hash(), h, 'original changed'); });
test('the clock starts with the first hop', () => { const g = make([safe()]); run(g, 100); eq(g.time, 0, 'time'); hop(g, UP); ok(g.time > 0, 'started'); });
test('one press is one hop, holding keeps hopping', () => {
  const g = make([safe(), safe(), safe(), safe(), safe()]); hop(g, UP); run(g, 30); eq(g.frog.row, 1, 'row'); run(g, 40, UP); ok(g.frog.row >= 3, 'held: row ' + g.frog.row);
});
test('a press during a hop is remembered', () => { const g = make([safe(), safe(), safe()]); run(g, 1, UP); run(g, 3); run(g, 1, LEFT); run(g, 30); eq(g.frog.row, 1, 'row'); eq(g.frog.x, MID - 1, 'column'); });
test('trees and map edges stop the frog', () => {
  const g = make([safe('.......T.......')]); ok(has(hop(g, UP), 'bonk'), 'tree'); eq(g.frog.row, 0, 'row'); eq(has(hop(g, DOWN), 'bonk').why, 'edge', 'bottom'); for (let i = 0; i < 9; i++) hop(g, LEFT); eq(g.frog.x, 0, 'left edge');
});
test('cars squash, and the next frog starts at the checkpoint', () => {
  const g = make([safe(undefined, { cp: true }), lane('road', 1, 6, [['car', 0]])]); hop(g, UP); hop(g, RIGHT); hop(g, UP);
  const e = until(g, () => g.phase === 'dead'); eq(has(e, 'die').how, 'squash', 'how'); eq(g.lives, HO.LIVES - 1, 'frogs'); until(g, () => g.phase === 'play'); eq(g.frog.row, 1, 'row'); eq(g.frog.x, MID, 'the spot where the checkpoint was touched');
});
test('out of frogs ends the try', () => { const g = make([lane('water', 1, 0.01, [['log2', 0]])]); for (let i = 0; i < HO.LIVES; i++) { until(g, () => g.phase === 'play' || g.phase === 'ready'); hop(g, UP); eq(g.phase, 'dead', 'splash'); } ok(has(until(g, () => g.phase === 'over'), 'over')); });
test('logs carry the frog, and off the map it is swept away', () => {
  const g = make([lane('water', 1, 3, [['log4', 30]])]); until(g, () => Math.abs(g.itemX(1, 0) - MID) < 0.1); hop(g, UP); const x = g.frog.x; run(g, 40); ok(g.frog.x > x + 1.9, 'carried'); eq(has(until(g, () => g.phase === 'dead'), 'die').how, 'swept', 'how');
});
test('no log means a splash', () => { const g = make([lane('water', 1, 1, [['log2', 0]])]); eq(has(hop(g, UP), 'die').how, 'splash', 'how'); });
test('a lily pad sinks if you wait', () => { const g = make([lane('water', 1, 0.01, [['lily', 30]])]); hop(g, UP); eq(g.phase, 'play', 'on the pad'); const n = until(g, () => g.phase === 'dead'); ok(has(n, 'sink')); });
test('some turtles dive, with a warning first', () => {
  const g = make([lane('water', 1, 0.01, [['turtle2', 30], ['turtle2', 50]])]); const seq = []; for (let i = 0; i < 700; i++) { run(g, 1); const s = g.floatState(1, 0); if (seq[seq.length - 1] !== s) seq.push(s); eq(g.floatState(1, 1), 0, 'the second group stays up'); } ok(/0,1,2/.test(seq.join()), seq.join());
});
test('trains always warn first', () => {
  for (const s of HO.STAGES) s.rows.forEach((r, i) => { if (r.t !== 'rail') return; ok(r.warn >= 45, `${s.id} row ${i} warns ${r.warn} frames`); const g = new HO.Game({ stage: s }); let warned = 0; for (let f = 0; f < 1500; f++) { g.events.length = 0; g.step(0); for (const e of g.events) if (e.row === i) { if (e.type === 'trainwarn') warned = 1; if (e.type === 'train') { ok(warned || f < r.warn, 'no warning'); warned = 0; } } } });
});
test('a train squashes a frog on the track', () => { const r = { t: 'rail', kind: 'train', look: 'rail', dir: 1, v: 20, len: 12, period: 300, warn: 60, off: 0 }; const g = make([r]); hop(g, UP); eq(has(until(g, () => g.phase === 'dead'), 'die').how, 'train', 'how'); });
test('market hall: the clock stops all traffic, and stopped cars are walls', () => {
  const st = HO.stage('market-hall'), g = new HO.Game({ stage: st }); ok(has(until(g, () => g.clockStop()), 'bong')); run(g, 40); const p = g.pos.slice(); run(g, 20); st.rows.forEach((r, i) => { if (r.t === 'road') eq(g.pos[i], p[i], 'row ' + i); });
  const c = make([lane('road', 1, 5, [['bus', 30]])], { clock: { period: 600, hold: 200 } }); until(c, () => Math.abs(c.itemX(1, 0) - MID) < 1 || c.clockStop()); c.f = 400; c.pos[1] = 0; run(c, 30); c.pos[1] = 0; const e = hop(c, UP); eq(has(e, 'bonk').why, 'car', 'bump'); eq(c.lives, HO.LIVES, 'frogs');
});
test('four corners: a red light stops its own cars only', () => {
  const st = HO.stage('four-corners'), g = new HO.Game({ stage: st }); until(g, () => g.light(0) === 2 && g.light(1) === 0); run(g, 30); const p = g.pos.slice(); run(g, 5); let a = 0, b = 0; st.rows.forEach((r, i) => { if (r.light === 0) { eq(g.pos[i], p[i], 'row ' + i); a++; } if (r.light === 1 && g.light(1) !== 2) { ok(g.pos[i] !== p[i], 'row ' + i + ' should drive'); b++; } }); ok(a && b, 'both groups checked');
});
test('little lake: the fountain throws the frog over the next rows', () => {
  const st = HO.stage('little-lake'), row = st.rows.findIndex((r) => r.jet), g = new HO.Game({ stage: st }); g.phase = 'play'; g.frog.row = row; g.frog.x = MID; const e = until(g, () => g.frog.row !== row && !g.frog.hop); ok(has(e, 'rumble') && has(e, 'launch'), 'events'); eq(g.frog.row, row + st.rows[row].jet.up, 'landed'); eq(g.phase, 'play', 'safe');
});
test('lift lock: the two chambers balance, and the gate only opens at the bottom', () => {
  const st = HO.stage('lift-lock'), g = new HO.Game({ stage: st }), L = st.lock; let lo = 1, hi = 0;
  for (let i = 0; i < 2000; i++) { run(g, 1); const a = g.chamber(0), b = g.chamber(1); ok(Math.abs(a + b - 1) < 1e-9, 'balance'); lo = Math.min(lo, a); hi = Math.max(hi, a); } ok(lo === 0 && hi === 1, 'full travel');
  g.phase = 'play'; g.frog = g.newFrog(); g.frog.row = L.row - 1; g.frog.x = 3; until(g, () => g.chamber(0) > 0.5); eq(has(hop(g, UP), 'bonk').why, 'gate', 'raised'); until(g, () => g.chamber(0) === 0); hop(g, UP); eq(g.frog.row, L.row, 'on board'); until(g, () => g.chamber(0) === 1); ok(g.height(g.frog.row, g.frog.x) === HO.LIFT, 'at the top');
});
test('lynde shores: the heron warns, then pecks one spot', () => {
  const st = HO.stage('lynde-shores'), row = st.rows.findIndex((r) => r.heron), g = new HO.Game({ stage: st }); g.phase = 'play'; g.frog.row = row; g.frog.x = 7; while (g.solid(row, g.frog.x)) g.frog.x++; const e = until(g, () => g.phase === 'dead'); eq(has(e, 'die').how, 'heron', 'how'); ok(has(e, 'heronwarn'), 'warning'); ok(st.rows[row].heron.warn >= 40, 'time to move');
});
/* ---------------- Toronto and Ottawa ---------------- */
const at = (id, row, x, o = {}) => { const g = new HO.Game({ stage: HO.stage(id), ...o }); g.phase = 'play'; g.frog.row = row; g.frog.x = x; return g; };
const beatRow = (dir, kinds, beat) => ({ ...lane('road', dir, beat.dist / (beat.go / 60), kinds), beat });
test('kensington market: raccoons sit, then dash, and a sitting raccoon is a wall', () => {
  const g = make([beatRow(1, [['raccoon', 30]], { go: 30, rest: 80, dist: 3 })]), e = run(g, 10); eq(g.fac[1], 0, 'sitting'); eq(has(hop(g, UP), 'bonk').why, 'car', 'bump'); eq(g.lives, HO.LIVES, 'no frog lost'); ok(!has(e, 'go'), 'not yet');
  const x = g.itemX(1, 0); ok(has(until(g, () => g.fac[1] === 1), 'go').kind === 'raccoon', 'go'); ok(has(until(g, () => g.fac[1] === 0), 'halt'), 'halt'); ok(Math.abs(g.itemX(1, 0) - x - 3) < 1e-6, 'three cells along');
  const s = make([beatRow(1, [['raccoon', 28]], { go: 60, rest: 40, dist: 4 })]); run(s, 5); hop(s, UP); eq(s.frog.row, 1, 'beside it'); eq(has(until(s, () => s.phase === 'dead'), 'die').how, 'squash', 'caught by the dash');
});
test('parliament hill: guards march out and come back the same way', () => {
  const g = make([beatRow(1, [['guards', 20]], { go: 50, rest: 30, dist: 5, turn: true })]), x = g.itemX(1, 0); eq(g.dirOf(1), 1, 'faces right'); run(g, 80); ok(Math.abs(g.itemX(1, 0) - x - 5) < 1e-6, 'out'); eq(g.dirOf(1), -1, 'turns round'); run(g, 80); ok(Math.abs(g.itemX(1, 0) - x) < 1e-6, 'back');
});
test('union station: the train is a wall, except where its doors are open', () => {
  const st = HO.stage('union-station'), row = st.rows.findIndex((r) => r.stop), [a] = st.rows[row].stop.doors, g = at('union-station', row - 1, a); let e = until(g, () => g.train(row).open); ok(has(e, 'trainwarn') && has(e, 'doors'), 'chime and doors');
  g.frog.x = a + 2; eq(has(hop(g, UP), 'bonk').why, 'doors', 'the side of the train'); g.frog.x = a; hop(g, UP); eq(g.frog.row, row, 'in the doorway'); hop(g, UP); eq(g.frog.row, row + 1, 'out the other side'); eq(g.lost, 0, 'frogs lost');
  const s = at('union-station', row - 1, a); until(s, () => s.train(row).open); hop(s, UP); e = until(s, () => s.phase === 'dead'); ok(has(e, 'chime'), 'a chime before the doors close'); eq(has(e, 'die').how, 'train', 'left standing in the door');
});
test('toronto islands: ferries wait at the dock, cross, and come back', () => {
  const st = HO.stage('toronto-islands'), row = st.rows.findIndex((r) => r.t === 'water' && r.beat), d = st.rows[row], g = new HO.Game({ stage: st }), x = g.itemX(row, 0); let lo = 99, hi = -99, still = 0;
  for (let i = 0; i < 2 * (d.beat.go + d.beat.rest); i++) { run(g, 1); const q = g.itemX(row, 0); lo = Math.min(lo, q); hi = Math.max(hi, q); if (!g.fac[row]) still++; } eq(Math.round(hi - lo), d.beat.dist, 'how far'); ok(Math.abs(g.itemX(row, 0) - x) < 1e-6, 'back at the start'); ok(still >= 2 * d.beat.rest - 2, 'waits at both docks');
});
test('casa loma: secret doors go both ways, and every wall has a door on each side', () => {
  const st = HO.stage('casa-loma'); for (const [a, b] of st.passages) for (const [p, q] of [[a, b], [b, a]]) {
    eq(st.rows[p[0]].cells[p[1]], 'Q', `door at row ${p[0]}, column ${p[1]}`); const g = at('casa-loma', p[0], p[1]); g.frog.hop = { r0: p[0], r1: p[0], x0: p[1], x1: p[1], k: 0, n: 1 }; const e = run(g, 120); ok(has(e, 'tunnel'), 'goes in'); eq(g.frog.row, q[0], 'row'); eq(g.frog.x, q[1], 'column'); eq(e.filter((v) => v.type === 'tunnel').length, 1, 'comes out once');
  }
  st.rows.forEach((r, i) => { if (r.cells !== 'X'.repeat(W)) return; ok(st.passages.some(([a, b]) => Math.min(a[0], b[0]) < i && Math.max(a[0], b[0]) > i), 'no way past the wall in row ' + i); });
});
test('cn tower: the wind warns, then pushes a frog that is not behind something', () => {
  const o = { wind: { period: 200, warn: 60, blow: 80, every: 20 } }, g = make([safe('.....K.........', { wind: true })], o); hop(g, UP); const e = until(g, () => g.wind().on), x = g.frog.x; ok(has(e, 'windwarn'), 'warning first'); eq(x, MID, 'not pushed yet'); run(g, 60); ok(g.frog.x > x, 'pushed right');
  const s = make([safe('......K........', { wind: true })], o); hop(s, UP); until(s, () => s.wind().on); run(s, 78); eq(s.frog.x, MID, 'safe behind the planter');
  const c = make([safe('.'.repeat(W))], o); hop(c, UP); until(c, () => c.wind().on); run(c, 78); eq(c.frog.x, MID, 'no wind down in the street'); const q = new HO.Game({ stage: { id: 't', par: 30, rows: [safe(), safe()], ...o } }); q.f = 130; eq(q.wind().dir, 1, 'right'); q.f = 330; eq(q.wind().dir, -1, 'then left');
});
test('cn tower: the elevators climb, and falling off the top costs a frog', () => {
  const st = HO.stage('cn-tower'), L = st.lock, g = at('cn-tower', L.row, 3); until(g, () => g.chamber(0) === 0); ok(g.height(L.row, 3) === 0, 'street'); until(g, () => g.chamber(0) === 1); eq(g.height(L.row, 3), HO.liftOf(L), 'top'); eq(HO.liftOf(L), 7, 'higher than the Lift Lock');
  const row = st.rows.findIndex((r) => r.look === 'air'), a = at('cn-tower', row - 1, MID); until(a, () => a.under(row, MID, 0.5) < 0); eq(has(hop(a, UP), 'die').how, 'fall', 'how');
});
test('dows lake: left and right steer a pedal boat', () => {
  const st = HO.stage('dows-lake'), row = st.rows.findIndex((r) => r.items && r.items[0].kind === 'pedal'), g = at('dows-lake', row - 1, 1), x0 = g.itemX(row, 0); hop(g, UP); eq(g.frog.row, row, 'on board'); const x = g.frog.x, e = hop(g, RIGHT); ok(has(e, 'pedal'), 'pedals'); run(g, 30); ok(g.frog.x > x + 0.9 && Math.abs(g.itemX(row, 0) - x0 - 1) < 0.05, 'boat and frog move together');
  for (let i = 0; i < 20; i++) { run(g, 1, RIGHT); run(g, 24); } ok(g.itemX(row, 0) <= W - 1, 'stays on the map'); eq(g.lost, 0, 'frogs lost'); hop(g, UP); g.frog.row = row - 1; g.frog.x = 0; g.frog.hop = null; run(g, 400); ok(Math.abs(g.itemX(row, 0) - x0) < 0.05, 'an empty boat drifts back');
});
test('rideau locks: gates shake, open, and drop the frog in the water', () => {
  const row = (o) => ({ ...lane('water', 1, 0, [['gate', 30]]), gate: { period: 300, open: 100, warn: 50, off: 0, ...o } }), g = make([row()]); eq(g.floatState(1, 0), 0, 'shut'); hop(g, UP); eq(g.frog.row, 1, 'on the gate'); eq(g.frog.x, MID, 'gates do not move along');
  until(g, () => g.floatState(1, 0) === 1); eq(g.phase, 'play', 'still safe while it shakes'); eq(has(until(g, () => g.phase === 'dead'), 'die').how, 'splash', 'how'); ok(g.f >= 200, 'not before it opens');
});
test('skateway: the frog slides until something stops it, or until you turn', () => {
  const ice = (c) => safe(c, { look: 'ice', ice: true }), g = make([ice('.......N.......'), ice('.......N.......')]); hop(g, LEFT); hop(g, UP); run(g, 60); eq(g.frog.row, 3, 'slid north to the snow'); eq(g.frog.x, MID - 1, 'straight');
  const s = make([ice('..N............'), ice('.'.repeat(W))]); run(s, 1, UP); run(s, 3); run(s, 1, LEFT); run(s, 80); eq(s.frog.row, 1, 'turned on the ice'); eq(s.frog.x, 3, 'slid until the snowman'); ok(!s.frog.hop, 'stopped');
});
test('maman: a shadow warns before each foot, and the feet move along', () => {
  const st = HO.stage('maman'); st.rows.forEach((d, r) => { if (!d.feet) return; ok(d.feet.warn >= 50, `row ${r} warns ${d.feet.warn} frames`); const g = at('maman', 0, 0), a = g.feet(r).cols.join(); run(g, d.feet.period); ok(g.feet(r).cols.join() !== a, `row ${r}: the feet step along`); });
  const row = st.rows.findIndex((r) => r.feet), g = at('maman', row, 7); until(g, () => g.feet(row).t === 0); g.frog.x = g.feet(row).cols[1]; const e = until(g, () => g.phase === 'dead'); eq(has(e, 'die').how, 'stomp', 'how'); ok(e.some((v) => v.type === 'stomp' && v.row === row && v.cols.includes(g.frog.x)), 'under a foot');
  const s = at('maman', row, 7); until(s, () => s.feet(row).t === 0); s.frog.x = s.feet(row).cols[1] + 1; run(s, st.rows[row].feet.period - 1); eq(s.lost, 0, 'one step beside it is safe');
});
test('points: flies, new rows, frogs left and a quick finish', () => {
  const g = make([safe('.......F.......')]); const e = hop(g, UP); eq(has(e, 'fly').n, 1, 'fly'); eq(g.score, 110, 'fly and a row'); hop(g, UP); eq(g.phase, 'won', 'home'); ok(g.stars.every(Boolean), 'three stars'); eq(g.score, 120 + 500 + g.timeBonus + 500, 'total');
});
test('a slow finish still wins, without the time star', () => { const g = make([safe()]); hop(g, UP); run(g, 60 * 31); hop(g, UP); eq(g.phase, 'won', 'home'); eq(g.stars[2], false, 'time star'); });

/* ---------------- the trips on the map ---------------- */
const M = HO.Map, AWAY = { paris: ['Paris', 48.858, 2.294, 'France'], tokyo: ['Tokyo', 35.68, 139.7, 'Japan'], vancouver: ['Vancouver', 49.26, -123.1, 'Canada'], sydney: ['Sydney', -33.87, 151.0, 'Australia'], lima: ['Lima', -12.0, -76.9, 'Peru'] };
const far = (id) => ({ id, name: AWAY[id][0], city: id, at: [AWAY[id][1], AWAY[id][2]] });
const abroad = (fn) => { const n = HO.CITIES.length; for (const id in AWAY) HO.CITIES.push({ id, name: AWAY[id][0], at: [AWAY[id][1], AWAY[id][2]] }); try { fn(); } finally { HO.CITIES.length = n; } };
const legs = HO.STAGES.slice(1).map((s, i) => [HO.STAGES[i], s]);
/** Plays a trip through and checks that the frog never jumps, always moves on, and ends in front of the next landmark. */
const ride = (t) => {
  const name = `${t.from.id} to ${t.to.id}`, fast = t.legs.reduce((m, l) => Math.max(m, l.line.len / l.T), 0); let p = M.pose(t, 0), u = 0; const near = (q, s) => Math.hypot(q.x - s[0], q.z - s[1]); ok(near(p, t.a) < 0.3, `${name}: starts ${near(p, t.a).toFixed(2)} from the landmark`);
  for (let s = 1 / 60; s <= t.time; s += 1 / 60) { const q = M.pose(t, s); for (const k of ['x', 'y', 'z', 'dir', 'u']) ok(Number.isFinite(q[k]), `${name}: ${k} at ${s.toFixed(2)} s`); const d = Math.hypot(q.x - p.x, q.z - p.z); ok(d < 0.2 + fast / 60 * 3, `${name}: jumps ${d.toFixed(2)} at ${s.toFixed(2)} s`); ok(q.u >= u - 1e-6, `${name}: goes back at ${s.toFixed(2)} s`); u = q.u; p = q; }
  ok(near(p, t.b) < 0.3, `${name}: ends ${near(p, t.b).toFixed(2)} from the landmark`); ok(t.pop > t.main.t0 && t.pop < t.arrive, name + ': the landmark pops up on the way'); ok(t.arrive < t.time, name + ': time to look around');
};
test('map: it was made for every city we have (if not: node hop-ontario/tools/make-map.js)', () => { eq(HO.MAP.cities.join(), HO.CITIES.map((c) => c.id).join(), 'cities'); });
test('map: every stage has its real place, close to its city', () => {
  for (const c of HO.CITIES) { ok(c.region && /^#[0-9a-f]{6}$/.test(c.colour), c.id + ' region and colour'); ok(!c.by || M.RIDES[c.by], c.id + ' ride'); }
  for (const s of HO.STAGES) { const d = M.km(s.at, HO.CITIES.find((c) => c.id === s.city).at); ok(d < 15, `${s.id} is ${d.toFixed(0)} km from ${s.city}`); ok(!s.by || M.RIDES[s.by], s.id + ' ride'); }
  eq(Math.round(M.km([45.4215, -75.6972], [48.8566, 2.3522]) / 50) * 50, 5650, 'Ottawa to Paris, km');
});
test('map: every trip from stage to stage is smooth, short and ends in the right place', () => { for (const [a, b] of legs) { const t = M.plan(a, b); ride(t); eq(t.local, a.city === b.city, t.how); ok(t.time > 3.5 && t.time < 10, `${a.id} to ${b.id} takes ${t.time.toFixed(1)} s`); ok(/ \d[\d,.]*\s(km|metres) as the frog hops\.$/.test(t.how), t.how); } });
test('map: boats stay on the water, and names do not cover each other or the landmarks', () => {
  for (const [a, b] of legs) {
    const t = M.plan(a, b), T = M.terrain(t), l = t.main.line; ok(T.strips.length > 0 && T.strips.length < 30000, `${b.id}: ${T.strips.length} strips`);
    if (M.RIDES[t.by].wet) { let dry = 0; for (const p of l) if (T.at(p[0], p[1]) >= 0) dry++; ok(dry / l.length < 0.06, `${a.id} to ${b.id}: the ${t.by} is on land for ${dry} of ${l.length} points`); }
    const shown = T.names.filter((n) => n.text); eq(shown.filter((n) => n.kind === 'stop').length, 2, b.id + ' both ends have a name'); ok(shown.length <= 32, 'no more names than fit in one picture');
    for (const n of shown) for (const m of T.names) if (n !== m && n.kind !== 'stop') ok(Math.abs(n.x - m.x) >= (n.w + m.w) / 2 - 0.01 || Math.abs(n.z - m.z) >= (n.h + m.h) / 2 - 0.01, `${b.id}: ${n.text} covers ${m.text || 'a landmark'}`);
  }
});
test('map: cities in other countries work without any new map', () => abroad(() => {
  for (const [a, b] of [['ottawa', 'paris'], ['paris', 'tokyo'], ['vancouver', 'tokyo'], ['tokyo', 'sydney'], ['sydney', 'lima'], ['lima', 'ottawa'], ['toronto', 'vancouver']]) {
    const s = (id) => (AWAY[id] ? far(id) : HO.STAGES.find((q) => q.city === id)), t = M.plan(s(a), s(b)), T = M.terrain(t); ride(t); eq(t.by, 'plane', `${a} to ${b}`); ok(t.time < 11, 'time'); ok(T.strips.length < 60000, `${a} to ${b}: ${T.strips.length} strips`);
    for (const id of [a, b]) if (AWAY[id]) { const p = t.put([AWAY[id][1], AWAY[id][2]]), c = T.at(p[0], p[1]); eq(c >= 0 && HO.MAP.lands[c][0], AWAY[id][3], id + ' is in'); }
  }
}));
test('page: every script is loaded once, in order, and no dev leftovers', () => {
  const html = fs.readFileSync(path.join(__dirname, '../index.html'), 'utf8'), js = [...html.matchAll(/<script src="([^"]+)"/g)].map((m) => m[1]);
  eq(js.map((f) => path.basename(f, '.js')).join(' '), 'ff-profile ff-audio core stages game bot map-data map build gl models models-cities world travel audio main', 'scripts'); for (const f of js) { const p = path.join(__dirname, '..', f); ok(fs.existsSync(p), f); ok(!/console\.log|debugger/.test(fs.readFileSync(p, 'utf8')), f + ' has console.log'); }
});

const only = process.argv[2]; let bad = 0, n = 0;
for (const t of tests) { if (only && !t.name.includes(only)) continue; n++; const t0 = Date.now(); try { t.fn(); console.log(`  ok  ${t.name} (${Date.now() - t0} ms)`); } catch (e) { bad++; console.log(`  XX  ${t.name}\n      ${e.message}`); } }
console.log(bad ? `${bad} of ${n} failed` : `all ${n} passed`); process.exit(bad ? 1 : 0);
