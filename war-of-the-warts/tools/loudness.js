#!/usr/bin/env node
/* Loudness of every song, in dB. Aim for an rms near -14 for each; change MIX in js/sound.js.
 *   node war-of-the-warts/tools/loudness.js [song ...]      (needs playwright) */
'use strict';
const path = require('path'), http = require('http'), fs = require('fs'), root = path.join(__dirname, '..', '..'), { chromium } = (() => { try { return require('playwright'); } catch (e) { return require(path.join(require('child_process').execSync('npm root -g').toString().trim(), 'playwright')); } })();
(async () => {
  const srv = http.createServer((q, r) => { const p = q.url.split('?')[0]; if (p === '/x') { r.writeHead(200, { 'content-type': 'text/html' }); return r.end('<button>x</button><script src="/shared/ff-audio.js"></script><script src="/war-of-the-warts/js/core.js"></script><script src="/war-of-the-warts/js/sound.js"></script>'); } fs.readFile(path.join(root, p), (e, d) => { r.writeHead(e ? 404 : 200, { 'content-type': 'text/javascript' }); r.end(d); }); }); await new Promise((r) => srv.listen(0, r));
  const b = await chromium.launch(), names = process.argv.slice(2), p0 = await b.newPage(); await p0.goto(`http://127.0.0.1:${srv.address().port}/x`); const all = names.length ? names : await p0.evaluate(() => Object.keys(WW.SONGS));
  const one = async (n) => { const p = await b.newPage(); await p.goto(`http://127.0.0.1:${srv.address().port}/x`); await p.click('button'); console.log(await p.evaluate(async ([n, chunk]) => { const A = FF.Audio.create({ songs: WW.SONGS, instruments: WW.INSTRUMENTS, prerender: [], chunk, volumes: () => ({ music: 1, sfx: 1 }) }); A.init(); const t = performance.now(), f = await A.renderSong(n), d = f.getChannelData(0), db = (v) => (20 * Math.log10(v + 1e-9)).toFixed(1); let s = 0, k = 0; for (const v of d) { s += v * v; k = Math.max(k, Math.abs(v)); } return `${n.padEnd(8)} rms ${db(Math.sqrt(s / d.length))}  peak ${db(k)}  ${f.duration.toFixed(1)} s, made in ${((performance.now() - t) / 1000).toFixed(1)} s`; }, [n, +(process.env.CHUNK ?? 32)])); await p.close(); };
  for (let i = 0; i < all.length; i += 3) await Promise.all(all.slice(i, i + 3).map(one)); await b.close(); srv.close();
})();
