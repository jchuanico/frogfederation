#!/usr/bin/env node
/* Loudness of every song, in dB. Aim for an rms near -12 for each; change MIX in js/audio.js.
 *   node hop-ontario/tools/loudness.js [song ...]      (needs playwright) */
'use strict';
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), root = require('path').join(__dirname, '..', '..');
(async () => {
  const srv = http.createServer((q, r) => { let p = q.url.split('?')[0]; const f = root + p; if (p === '/x') { r.writeHead(200, { 'Content-Type': 'text/html' }); return r.end('<button>x</button><script src="/shared/ff-audio.js"></script><script>window.HO={settings:{music:1,sfx:1}}</script><script src="/hop-ontario/js/audio.js"></script>'); } if (!fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': 'text/javascript' }); fs.createReadStream(f).pipe(r); }).listen(0);
  const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] }), p = await b.newPage(); p.on('pageerror', (e) => console.log('ERR', e.message)); await p.goto(`http://127.0.0.1:${srv.address().port}/x`); await p.click('button');
  console.log(await p.evaluate(async (only) => {
    const songs = { ...HO.audio.SONGS }, inst = { ...HO.audio.instruments }; const db = (v) => (20 * Math.log10(v + 1e-9)).toFixed(1);
    const A = FF.Audio.create({ songs, sfx: HO.audio.SFX, instruments: inst, prerender: [], volumes: () => ({ music: 1, sfx: 1 }) }); A.init(); const out = [];
    for (const n in songs) { if (only.length && !only.includes(n)) continue;  const t = performance.now(), buf = await A.renderSong(n); let s = 0, pk = 0, L = 0; const d = buf.getChannelData(0); for (const v of d) { s += v * v; pk = Math.max(pk, Math.abs(v)); } out.push(`${n.padEnd(8)} rms ${db(Math.sqrt(s / d.length))}  peak ${db(pk)}  ${(buf.duration).toFixed(1)} s  rendered in ${(performance.now() - t).toFixed(0)} ms`); }
    return out.join('\n');
  }, process.argv.slice(2)));
  await b.close(); srv.close();
})();
