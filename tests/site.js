/* Site pages: every link resolves, no script errors, nothing wider than a phone, interactive bits work.
   Run: node tests/site.js [screenshot-folder]   (needs playwright) */
const http = require('http'), fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const ROOT = path.join(__dirname, '..'), shots = process.argv[2];
const T = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png' };
const srv = http.createServer((q, r) => {
  let f = path.join(ROOT, decodeURIComponent(new URL(q.url, 'http://x').pathname));
  if (f.endsWith('/')) f += 'index.html';
  fs.readFile(f, (e, d) => { r.writeHead(e ? 404 : 200, { 'content-type': T[path.extname(f)] || 'application/octet-stream' }); r.end(d); });
});
const bad = [], check = (ok, m) => { console.log(ok ? '  ok ' : 'FAIL ', m); if (!ok) bad.push(m); };
(async () => {
  await new Promise((r) => srv.listen(0, r));
  const base = `http://localhost:${srv.address().port}/`, b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 360, height: 740 } });
  await ctx.route((u) => u.hostname !== 'localhost', (r) => r.abort());
  const errs = []; ctx.on('weberror', (e) => errs.push(e.error().message));
  const at = async (u, size) => { const p = await ctx.newPage(); if (size) await p.setViewportSize(size); await p.goto(base + u); return p; };
  // crawl
  const seen = new Set(['']), todo = [''], pages = [];
  const visit = async (u) => {
    const p = await at(u); pages.push(u);
    const r = await p.evaluate(() => ({ w: document.documentElement.scrollWidth, h1: document.querySelectorAll('h1').length, d: !!document.querySelector('meta[name=description]')?.content, l: [...document.querySelectorAll('a[href]')].map((a) => a.href), ids: [...document.querySelectorAll('[id]')].map((e) => e.id), dup: [...document.querySelectorAll('[id]')].map((e) => e.id).filter((x, i, a) => a.indexOf(x) !== i) }));
    if (r.w > 360) bad.push(`${u}: ${r.w}px wide on a 360px phone`);
    if (r.h1 !== 1) bad.push(`${u}: ${r.h1} h1`); if (!r.d) bad.push(`${u}: no description`); if (r.dup.length) bad.push(`${u}: duplicate ids ${r.dup}`);
    if (shots) for (const [n, s] of [['m', { width: 390, height: 780 }], ['d', { width: 1200, height: 760 }]]) { await p.setViewportSize(s); await p.waitForTimeout(250); await p.screenshot({ path: `${shots}/${u.replace(/\//g, '_') || 'home'}.${n}.png` }); }
    await p.close();
    for (const l of r.l) {
      if (!l.startsWith(base)) { bad.push(`${u}: outside link ${l}`); continue; }
      const t = l.slice(base.length).split('#')[0];
      if (seen.has(t)) continue; seen.add(t);
      if (!fs.existsSync(path.join(ROOT, t, 'index.html'))) bad.push(`${u}: broken link ${l}`);
      else if (!/^(one-piece|tank-dyn|hop-ont)/.test(t)) todo.push(t);
    }
  };
  while (todo.length) await Promise.all(todo.splice(0, 4).map(visit));
  check(pages.length >= 24, `${pages.length} pages reached by links`);
  const map = fs.readFileSync(path.join(ROOT, 'sitemap.xml'), 'utf8');
  for (const [, u] of map.matchAll(/frogfederation\.ca\/([^<]*)</g)) if (!fs.existsSync(path.join(ROOT, u, 'index.html'))) bad.push(`sitemap: ${u}`);
  // home slider
  let p = await at('', { width: 1200, height: 760 });
  await p.click('nav a[href="#games"]'); await p.waitForTimeout(1300);
  check(await p.evaluate(() => Math.round(track.scrollLeft / track.clientWidth) === 3 && location.hash === '#games'), 'home slides to games');
  await p.click('nav a[href="#learn"]'); await p.waitForTimeout(1100); await p.fill('#ans', '15'); await p.click('#quiz .btn');
  check(/right/.test(await p.textContent('#say')), 'quiz marks a right answer');
  p = await at('news/', { width: 1200, height: 760 }); await p.click('nav a:has-text("Club")'); await p.waitForTimeout(1200);
  check(await p.evaluate(() => Math.round(track.scrollLeft / track.clientWidth) === 4), 'lily pad on a page opens that home section');
  // sending forms: the receiver is faked, so tests never reach the real one
  let mode = 'ok', got = null;
  await ctx.route('https://frogfederation-forms.netlify.app/**', (r) => { got = new URLSearchParams(r.request().postData()); return mode === 'ok' ? r.fulfill({ json: { ok: true }, headers: { 'access-control-allow-origin': '*' } }) : mode === 'refuse' ? r.fulfill({ status: 502, json: { ok: false }, headers: { 'access-control-allow-origin': '*' } }) : r.abort(); });
  const receiver = fs.readFileSync(path.join(ROOT, 'forms-backend/netlify/functions/send.mts'), 'utf8'), declared = fs.readFileSync(path.join(ROOT, 'forms-backend/public/index.html'), 'utf8');
  for (const [u, f] of [['buy-frogs', 'frog-order'], ['worker-sign-up', 'worker-sign-up'], ['rent-a-chat-room', 'chat-room-request'], ['question', 'question'], ['report', 'report'], ['rate', 'rating']]) {
    p = await at(`${u}/`); got = null;
    for (const i of await p.locator('form input[type=text]:not([readonly]), form textarea').all()) if (await i.isVisible()) await i.fill('Tad <b>');
    for (const fs_ of await p.locator('form fieldset').all()) await fs_.locator('label').first().click();
    await p.click('form button'); await p.waitForSelector('.slip:not([hidden])');
    check(got && got.get('form-name') === f && /Tad <b>|1 frog/.test(got.get('details')) && /^FROG-/.test(got.get('code')) && got.get('bot-field') === '' && /Sent!/.test(await p.innerText('.slip')), `${u} sends`);
    if (!receiver.includes(`"${f}"`) || !declared.includes(`name="${f}"`)) bad.push(`receiver does not know ${f}`);
    if (shots && u === 'buy-frogs') { await p.waitForTimeout(300); await p.screenshot({ path: `${shots}/slip.m.png` }); }
  }
  p = await at('buy-frogs/'); const total = () => p.inputValue('#total'), start = await total();
  await p.click('label:has-text("Tank frog")'); await p.fill('[type=number]', '3'); const tank = await total();
  await p.click('label:has-text("Soldier frog")'); const soldier = await total(); await p.click('label:has-text("Surprise me")'); const surprise = await total(); await p.fill('[type=number]', '0'); const none = await total();
  check(/Pick a frog/.test(start) && tank === '$1.50' && soldier === '$0.75' && /^\$0\.75 to \$1\.50/.test(surprise) && /how many/.test(none), 'order total');
  await p.click('label:has-text("Tank frog")'); await p.fill('[type=number]', '2'); await p.fill('[data-as=nickname] input', 'Tad'); await p.click('label:has-text("Green")'); await p.click('form button'); await p.waitForSelector('.slip:not([hidden])');
  check(/Total to pay: \$1\.00/.test(got.get('details')), 'total is sent with the order');
  for (mode of ['refuse', 'offline']) { p = await at('rate/'); await p.locator('fieldset label').first().click(); await p.click('form button'); await p.waitForSelector('.slip:not([hidden])'); check(/did not send/.test(await p.innerText('.slip')), `says so when sending fails (${mode})`); }
  mode = 'ok';
  // chat, court, door, jump, card, vid
  p = await at('chat-terminals/terminal-b/#b2'); await p.fill('#msg', 'Hello my friend'); await p.keyboard.press('Enter'); await p.waitForTimeout(600);
  check((await p.innerText('#log')).includes('Ribbit rib ribbit'), 'robot frog answers');
  for (const [t, r] of [['a', 'a1 a2 a3'], ['b', 'b1 b3'], ['c', 'c1 c2 c3']]) { p = await at(`chat-terminals/terminal-${t}/`); for (const x of r.split(' ')) { await p.click(`[data-room=${x}]`); for (const m of ['give up', '50', 'x', 'y', 'z']) { await p.fill('#msg', m); await p.keyboard.press('Enter'); await p.waitForTimeout(480); } const n = await p.locator('#log p').count(); if (n !== 11) bad.push(`room ${x}: ${n} messages`); } }
  p = await at('frog-court/'); for (const [i, v] of ['cookie', 'Ann', 'Bo'].entries()) await p.locator('#case input').nth(i).fill(v); await p.click('#case button');
  check((await p.textContent('#vt')).includes('cookie'), 'frog court rules');
  p = await at('restricted-room/'); await p.fill('#key', '12'); await p.click('#door button'); const shut = await p.isHidden('#gold'); await p.fill('#key', '88'); await p.click('#door button');
  check(shut && await p.isVisible('#gold'), 'restricted room riddle');
  p = await at('how-to-jump-a-frog/'); await p.hover('#hold'); await p.mouse.down(); await p.waitForTimeout(1150); await p.mouse.up(); await p.waitForTimeout(1000);
  check(/\d+ cm\. Your best/.test(await p.textContent('#res')), 'practice jump');
  p = await at('join/'); await p.fill('#jf input', 'Lily & Co'); const [dl] = await Promise.all([p.waitForEvent('download'), p.click('#save')]);
  await p.waitForFunction(() => /You have joined/.test(document.querySelector('#jm').textContent)); check(dl.suggestedFilename().endsWith('.png') && got.get('form-name') === 'join' && got.get('nickname') === 'Lily & Co' && /Frog colour: Green\nBest at: Folding/.test(got.get('details')), 'joining sends and saves the card'); if (shots) await dl.saveAs(`${shots}/card.png`);
  p = await at('frog-vid/'); await p.click('#go'); await p.waitForTimeout(8500); check(/The end/.test(await p.textContent('#cap')), 'frog vid plays to the end');
  if (errs.length) bad.push(...errs.map((e) => `script error: ${e}`));
  await b.close(); srv.close();
  console.log(bad.length ? `\n${bad.length} problems:\n${bad.join('\n')}` : '\nall good'); process.exit(bad.length ? 1 : 0);
})();
