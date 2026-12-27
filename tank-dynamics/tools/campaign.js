#!/usr/bin/env node
/* Plays the whole campaign without a screen: a computer player stands in for the person, in every battle, with three
 * different tanks, on Easy and on Normal. Shows how often it wins, how many shots it needs and how long it takes.
 *
 *   node tank-dynamics/tools/campaign.js             # everything, side by side on all but one processor core
 *   node tank-dynamics/tools/campaign.js --check     # exit 1 if a battle cannot be won, is unfair, or never ends (CI)
 *   node tank-dynamics/tools/campaign.js --boss      # only the five machines
 */
'use strict';
const { Worker, isMainThread, parentPort, workerData } = require('worker_threads'), { load, cpuMatch } = require('../tests/load.js'), TD = load(), HEROES = ['froggo', 'blaze', 'nova'];

function play({ c, b, level }) {
  const bt = TD.CAMPAIGN[c].battles[b], r = { c, b, level, name: bt.name, par: bt.par, n: 0, wins: 0, shots: 0, stars: 0, turns: 0, minutes: 0, unfinished: 0 };
  HEROES.forEach((hero, i) => { const o = TD.campaignMatch(c, b, [hero], level); o.players[0].level = 'normal'; o.salt = 5 + i; const m = cpuMatch(TD, { ...o, maxFrames: 60 * 60 * 30 }); r.n++; r.turns += m.turn; r.minutes += m.framesRun / 3600; if (m.phase !== 'over') r.unfinished++; else if (m.winner === 0) { const s = TD.campaignStars(m, c, b); r.wins++; r.shots += s.shots; r.stars += s.stars; } });
  return r;
}
if (!isMainThread) { for (const job of workerData) parentPort.postMessage(play(job)); return; }

const args = process.argv.slice(2), jobs = []; TD.CAMPAIGN.forEach((ch, c) => ch.battles.forEach((bt, b) => { if (!args.includes('--boss') || b === 2) for (const level of ['easy', 'normal']) jobs.push({ c, b, level }); }));
const n = Math.max(1, require('os').cpus().length - 1), out = [], t0 = Date.now(), parts = Array.from({ length: n }, (_, i) => jobs.filter((_, k) => k % n === i));
Promise.all(parts.map((p) => new Promise((ok, no) => { const w = new Worker(__filename, { workerData: p }); w.on('message', (r) => out.push(r)); w.on('error', no); w.on('exit', ok); }))).then(() => {
  out.sort((a, b) => a.c - b.c || a.b - b.b || (a.level < b.level ? -1 : 1)); const bad = []; let easy = 0, normal = 0;
  for (const r of out) { console.log(`${r.c + 1}.${r.b + 1} ${r.name.padEnd(18)} ${r.level.padEnd(6)} won ${r.wins} of ${r.n}, ${(r.shots / Math.max(1, r.wins)).toFixed(1)} shots (third star at ${r.par}), ${(r.stars / Math.max(1, r.wins)).toFixed(1)} stars, ${(r.turns / r.n).toFixed(0)} turns, ${(r.minutes / r.n).toFixed(1)} min`); if (r.level === 'easy') easy += r.wins / r.n; else normal += r.wins / r.n; if (r.unfinished) bad.push(r.name + ' never ends'); if (r.level === 'easy' && !r.wins) bad.push(r.name + ' cannot be won on Easy'); }
  const half = out.length / 2; easy /= half; normal /= half; console.log(`\n${out.length * HEROES.length} battles in ${((Date.now() - t0) / 1000).toFixed(0)} s. Won on Easy ${(easy * 100).toFixed(0)}%, on Normal ${(normal * 100).toFixed(0)}%`);
  if (easy < 0.7) bad.push('Easy is not easy'); if (normal < 0.5) bad.push('Normal is too hard'); if (easy < normal - 0.05) bad.push('Easy is harder than Normal'); if (bad.length) console.log('CAMPAIGN CHECK FAILED: ' + bad.join(', ')); else if (args.includes('--check')) console.log('campaign check passed'); process.exit(bad.length && args.includes('--check') ? 1 : 0);
});
