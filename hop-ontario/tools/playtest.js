#!/usr/bin/env node
/* Hop Ontario play-test. For every stage: the perfect run (all flies, no frogs lost), and how a
 * so-so computer player does over many tries.
 *   node hop-ontario/tools/playtest.js            table
 *   node hop-ontario/tools/playtest.js --check    fails if a stage is impossible, too easy or too hard
 *   node hop-ontario/tools/playtest.js lift-lock  one stage */
'use strict';
const HO = require('../tests/load')();
const check = process.argv.includes('--check'), only = process.argv.slice(2).find((a) => !a.startsWith('--'));
const TRIES = 24, bad = [];
console.log('stage               perfect   par   casual wins   frogs lost   casual time');
for (const st of HO.STAGES) {
  if (only && st.id !== only) continue;
  const s = HO.Bot.solve(new HO.Game({ stage: st }));
  let wins = 0, lost = 0, time = 0;
  for (let i = 0; i < TRIES; i++) {
    const g = new HO.Game({ stage: st, offset: i * 137 }); const b = new HO.Bot.Casual(i * 31 + 5);
    let n = 0; while (g.phase !== 'won' && g.phase !== 'over' && n++ < 60 * 240) { g.step(b.bits(g)); g.events.length = 0; }
    if (g.phase === 'won') { wins++; time += g.time / 60; } lost += g.lost;
  }
  const w = wins / TRIES;
  console.log(st.id.padEnd(18), (s.ok ? s.seconds.toFixed(1) + ' s' : 'STUCK: ' + s.stuck).padStart(8), String(st.par).padStart(5), (Math.round(w * 100) + '%').padStart(10), (lost / TRIES).toFixed(1).padStart(12), wins ? (time / wins).toFixed(0).padStart(11) + ' s' : '          -');
  if (!s.ok) bad.push(st.id + ' cannot be finished with all flies'); else if (s.seconds > st.par * 0.6 || s.seconds < st.par * 0.1) bad.push(`${st.id}: par ${st.par} does not suit a perfect run of ${s.seconds.toFixed(1)} s`);
  if (w < 0.25) bad.push(st.id + ' is too hard');
}
if (check) { for (const b of bad) console.log('  x ' + b); console.log(bad.length ? 'play-test failed' : 'play-test passed'); process.exit(bad.length ? 1 : 0); }
