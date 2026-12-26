#!/usr/bin/env node
/* War of the Warts play-test: a computer player that only uses the buttons plays every mission a few times,
 * as a small child on Tadpole, a regular player on Frog, and an expert on Bullfrog.
 *   node war-of-the-warts/tools/playtest.js                 table
 *   node war-of-the-warts/tools/playtest.js --check         fails when a mission is too hard, too easy, too long or too short
 *   node war-of-the-warts/tools/playtest.js the-chase       one mission */
'use strict';
const { Worker, isMainThread, parentPort, workerData } = require('worker_threads'), WHO = [['child', 'easy', 0.35], ['regular', 'normal', 0.7], ['expert', 'hard', 1]], SEEDS = [1, 2, 3, 4, 5];
if (!isMainThread) {
  const WW = require('../tests/load')(); for (const id of workerData) for (const [who, level, skill] of WHO) { const R = SEEDS.map((seed) => { let from = 0, boss = 0; const r = WW.playMission(id, { seed, skill, level, watch: (g, ev) => { for (const e of ev) { if (e.type === 'boss') from = g.time; if (e.type === 'bossdown') boss = g.time - from; } } }); return { won: r.done === 'win', time: r.time, boss, cont: r.continues, score: r.score, hurts: r.hurts }; }); parentPort.postMessage({ id, who, R }); }
} else (async () => {
  const WW = require('../tests/load')(), only = process.argv.slice(2).find((a) => !a.startsWith('--')), ids = WW.MISSIONS.map((m) => m.id).filter((i) => !only || i === only), got = {}, bad = [], avg = (R, k) => R.reduce((n, r) => n + r[k], 0) / R.length;
  await Promise.all([0, 1, 2].map((n) => new Promise((done, no) => { const w = new Worker(__filename, { workerData: ids.filter((_, i) => i % 3 === n) }); w.on('message', (m) => { got[m.id + m.who] = m.R; }); w.on('error', no); w.on('exit', done); })));
  console.log('mission              player    won   minutes   boss   continues   hurts      score     third star at');
  for (const m of WW.MISSIONS) for (const [who] of WHO) { const R = got[m.id + who]; if (!R) continue; const w = R.filter((r) => r.won).length, a = (k) => avg(R, k); console.log(m.id.padEnd(20), who.padEnd(8), `${w}/${R.length}`.padStart(4), (a('time') / 60).toFixed(1).padStart(8), (a('boss').toFixed(0) + ' s').padStart(8), a('cont').toFixed(1).padStart(9), a('hurts').toFixed(0).padStart(9), String(Math.round(a('score'))).padStart(11), String(m.par).padStart(14));
    const x = (c, t) => { if (c) bad.push(`${m.id}, ${who}: ${t}`); }; x(w < R.length, 'cannot always finish'); x(a('cont') > { child: 1.5, regular: 1, expert: 1.5 }[who], 'too many continues'); x(a('time') < 130 || a('time') > 400, 'too short or too long'); x(a('boss') < 28 || a('boss') > 200, 'the boss is over too soon or takes too long'); if (who === 'regular') { const over = R.filter((r) => r.score >= m.par).length; x(over < 3, 'the third star is too hard'); x(a('score') > m.par * 2.2, 'the third star is too easy'); } }
  if (process.argv.includes('--check')) { for (const b of bad) console.log('  x ' + b); console.log(bad.length ? 'play-test failed' : 'play-test passed'); process.exit(bad.length ? 1 : 0); }
})();
