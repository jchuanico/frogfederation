#!/usr/bin/env node
/* One Piece Frog Style — playtest of the voyage: plays every battle many times with stand-in players of different skill
 * and reports how often they win and how long it takes.
 *   node one-piece-frog-style/tools/playtest.js [matches per battle, default 12]
 *   node one-piece-frog-style/tools/playtest.js --check     fails when a battle is out of line (used by CI)
 * The battles are shared out over the processor's cores. A stand-in is the CPU playing the player's side: a beginner (level 0.25), a regular (1), an expert (2). */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const noop = () => {}, sb = { console, Math, JSON, Date, Map, Set, WeakMap, Object, Array, Number, String, Boolean, Error, isFinite, Promise, setTimeout: noop, clearTimeout: noop, setInterval: () => 0, clearInterval: noop, addEventListener: noop, removeEventListener: noop, navigator: { getGamepads: () => [] }, performance: { now: () => 0 } };
sb.window = sb; vm.createContext(sb);
for (const f of ['core.js', 'audio.js', 'input.js', 'draw.js', 'characters.js', 'body.js', 'fighter.js', 'stage.js', 'ai.js', 'match.js', 'fx.js', 'hud.js', 'voyage.js']) vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'js', f), 'utf8'), sb, { filename: f });
const OP = sb.OP; OP.settings.voice = false; OP.settings.cutins = 'off'; OP.settings.difficulty = 1;
const CHECK = process.argv.includes('--check'), N = CHECK ? 10 : Number(process.argv[2]) || 12;
const SKILL = { beginner: 0.25, regular: 1, expert: 2 }, CREWS = [['luffy', 'zoro'], ['sanji', 'chopper'], ['nami', 'usopp'], ['zoro', 'chopper'], ['luffy', 'nami']];

function play(i, level, lost, seed) {
  const cfg = OP.Voyage.match(i, CREWS[seed % CREWS.length], lost); cfg.seed = seed * 7919 + i * 31 + 1; cfg.teams[0].ctrl = 'cpu'; cfg.teams[0].level = level;
  const m = new OP.Match(cfg); let f = 0; while (m.phase !== 'end' && f++ < 60 * 200) m.tick();
  return { win: m.winner === m.teams[0], bits: OP.Voyage.judge(m, i), secs: cfg.rules && cfg.rules.time ? cfg.rules.time - m.timer / 60 : 99 - m.timer / 60, out: m.timer === 0, best: m.stats.best[0], done: m.phase === 'end' };
}
const pc = (n, d) => String(Math.round(100 * n / d)).padStart(3) + '%', bad = [];
const need = (ok, why) => { if (!ok) bad.push(why); };
// One process per core plays its share of the battles and sends the results back.
const { fork } = require('child_process'), os = require('os'), PART = process.env.OP_PART;
function battle(i) {
  const o = { r: {}, all: [], help: 0 };
  for (const [k, v] of Object.entries(SKILL)) { o.r[k] = 0; for (let s = 0; s < N; s++) { const g = play(i, v, 0, s); o.all.push(g); o.r[k] += g.win; } }
  for (let s = 0; s < N; s++) o.help += play(i, SKILL.beginner, OP.Voyage.HELP, s + 50).win;
  return o;
}
if (PART) { const [k, n] = PART.split('/').map(Number); OP.Voyage.BATTLES.forEach((b, i) => { if (i % n === k) process.send([i, battle(i)]); }); process.disconnect(); return; }
const done = [], cores = Math.max(1, Math.min(4, os.cpus().length));
Promise.all(Array.from({ length: cores }, (_, k) => new Promise((ok, no) => { const c = fork(__filename, process.argv.slice(2), { env: Object.assign({}, process.env, { OP_PART: k + '/' + cores }) }); c.on('message', ([i, o]) => { done[i] = o; }); c.on('exit', (e) => (e ? no(new Error('a player crashed')) : ok())); }))).then(report).catch((e) => { console.error(e); process.exit(1); });
function report() {
console.log('battle                      ' + Object.keys(SKILL).map((s) => s.padStart(10)).join('') + '  beginner+help   seconds  time up  combo star');
const sum = { beginner: 0, regular: 0, expert: 0, help: 0 };
OP.Voyage.BATTLES.forEach((b, i) => {
  const { r, all, help } = done[i]; for (const k in SKILL) sum[k] += r[k] / N; sum.help += help / N;
  const secs = all.reduce((n, g) => n + g.secs, 0) / all.length, out = all.filter((g) => g.out).length, star = all.filter((g) => g.best >= b.combo).length;
  console.log(`${String(i + 1).padStart(2)} ${b.name.padEnd(24)} ` + Object.keys(SKILL).map((k) => pc(r[k], N).padStart(10)).join('') + pc(help, N).padStart(15) + secs.toFixed(0).padStart(10) + pc(out, all.length).padStart(9) + pc(star, all.length).padStart(12));
  need(all.every((g) => g.done), `battle ${i + 1}: a match never ended`);
  need(r.expert / N >= 0.4, `battle ${i + 1}: an expert only wins ${pc(r.expert, N)}`);
  need(help > 0, `battle ${i + 1}: a beginner never wins, not even with the helping hand`);
  need(star > 0, `battle ${i + 1}: nobody ever lands ${b.combo} hits in a row`);
  need(secs > 15 && out <= all.length * 0.5, `battle ${i + 1}: ${secs.toFixed(0)} s on average, time up in ${pc(out, all.length)}`);
  if (i === 0) need(r.beginner / N >= 0.4, `battle 1: a beginner only wins ${pc(r.beginner, N)}`);
});
const K = OP.Voyage.BATTLES.length; console.log('all'.padEnd(28) + Object.keys(SKILL).map((k) => pc(sum[k], K).padStart(10)).join('') + pc(sum.help, K).padStart(15));
need(sum.expert > sum.regular && sum.regular > sum.beginner, 'better players should win more'); need(sum.help > sum.beginner, 'the helping hand does not help');
if (CHECK) { console.log(bad.length ? '\nOUT OF LINE:\n  ' + bad.join('\n  ') : '\nThe voyage is in line.'); process.exit(bad.length ? 1 : 0); }
}
