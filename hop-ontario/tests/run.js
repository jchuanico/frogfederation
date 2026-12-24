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
test('stages: every stage has words, a sky, a tune and a time to beat', () => {
  const sky = fs.readFileSync(path.join(__dirname, '../js/world.js'), 'utf8'), audio = fs.readFileSync(path.join(__dirname, '../js/audio.js'), 'utf8'), models = fs.readFileSync(path.join(__dirname, '../js/models.js'), 'utf8');
  for (const s of HO.STAGES) { for (const k of ['name', 'where', 'tip', 'fact']) ok(s[k] && s[k].length <= (k === 'fact' ? 160 : 80), `${s.id} ${k}`); ok(sky.includes(`    ${s.sky}: sky(`), s.sky); ok(audio.includes(`    ${s.song}: { bpm`), s.song); ok(models.includes(`'${s.id}'(`), s.id + ' landmark'); ok(s.par >= 20 && s.par <= 90, 'par'); }
});
for (const speed of ['easy', 'normal', 'fast']) for (const s of HO.STAGES) test(`solve: ${s.id} can be finished with all 3 stars on ${speed}`, () => {
  const r = HO.Bot.solve(new HO.Game({ stage: s, speed: HO.SPEEDS[speed], offset: 260 })); ok(r.ok, 'stuck at ' + r.stuck);
  const g = new HO.Game({ stage: s, speed: HO.SPEEDS[speed], offset: 260 }), b = new HO.Bot.Player(r.actions); let n = 0; while (g.phase !== 'won' && n++ < 6000) g.step(b.bits(g));
  eq(g.phase, 'won', 'replay'); eq(g.lost, 0, 'frogs lost'); ok(g.stars.every(Boolean), 'stars ' + g.stars);
});

/* ---------------- rules ---------------- */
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
test('points: flies, new rows, frogs left and a quick finish', () => {
  const g = make([safe('.......F.......')]); const e = hop(g, UP); eq(has(e, 'fly').n, 1, 'fly'); eq(g.score, 110, 'fly and a row'); hop(g, UP); eq(g.phase, 'won', 'home'); ok(g.stars.every(Boolean), 'three stars'); eq(g.score, 120 + 500 + g.timeBonus + 500, 'total');
});
test('a slow finish still wins, without the time star', () => { const g = make([safe()]); hop(g, UP); run(g, 60 * 31); hop(g, UP); eq(g.phase, 'won', 'home'); eq(g.stars[2], false, 'time star'); });
test('page: every script is loaded once, in order, and no dev leftovers', () => {
  const html = fs.readFileSync(path.join(__dirname, '../index.html'), 'utf8'), js = [...html.matchAll(/<script src="([^"]+)"/g)].map((m) => m[1]);
  eq(js.map((f) => path.basename(f, '.js')).join(' '), 'ff-profile ff-audio core stages game bot gl models world audio main', 'scripts'); for (const f of js) { const p = path.join(__dirname, '..', f); ok(fs.existsSync(p), f); ok(!/console\.log|debugger/.test(fs.readFileSync(p, 'utf8')), f + ' has console.log'); }
});

const only = process.argv[2]; let bad = 0, n = 0;
for (const t of tests) { if (only && !t.name.includes(only)) continue; n++; const t0 = Date.now(); try { t.fn(); console.log(`  ok  ${t.name} (${Date.now() - t0} ms)`); } catch (e) { bad++; console.log(`  XX  ${t.name}\n      ${e.message}`); } }
console.log(bad ? `${bad} of ${n} failed` : `all ${n} passed`); process.exit(bad ? 1 : 0);
