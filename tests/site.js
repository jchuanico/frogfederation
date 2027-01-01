/* Site pages: every link resolves, no script errors, nothing wider than a phone, interactive bits work.
   Run: node tests/site.js [screenshot-folder]   (needs playwright) */
const http = require('http'), fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const ROOT = path.join(__dirname, '..'), shots = process.argv[2];
const T = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2', '.webp': 'image/webp' };
const srv = http.createServer((q, r) => {
  let f = path.join(ROOT, decodeURIComponent(new URL(q.url, 'http://x').pathname));
  if (f.endsWith('/')) f += 'index.html';
  fs.readFile(f, (e, d) => { r.writeHead(e ? 404 : 200, { 'content-type': T[path.extname(f)] || 'application/octet-stream' }); r.end(d); });
});
const OUTSIDE = ['mailto:hello@frogfederation.ca', 'https://stripe.com/privacy']; // the only links that may leave the site
const bad = [], check = (ok, m) => { console.log(ok ? '  ok ' : 'FAIL ', m); if (!ok) bad.push(m); };
(async () => {
  await new Promise((r) => srv.listen(0, r));
  const base = `http://localhost:${srv.address().port}/`, b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 360, height: 740 } });
  await ctx.route((u) => u.hostname !== 'localhost', (r) => r.abort());
  const errs = []; ctx.on('weberror', (e) => errs.push(e.error().message));
  // every page says where it may load things from (its Content-Security-Policy): nothing may run into that, and nobody else is asked for anything
  let probe = null; ctx.on('console', (m) => { if (/Content Security Policy/i.test(m.text()) && !(probe && m.page() === probe)) errs.push(`${m.page()?.url()} ${m.text().slice(0, 200)}`); });
  ctx.on('request', (r) => { const h = new URL(r.url()); if (/^http|^ws/.test(h.protocol) && !['localhost', 'frogfederation-forms.netlify.app', 'checkout.stripe.com'].includes(h.hostname)) errs.push(`asks ${h.hostname} for ${h.pathname.slice(0, 60)}`); });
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
      if (OUTSIDE.includes(l)) continue;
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
  const own = (d) => fs.readdirSync(path.join(ROOT, d), { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? (/^\.|node_modules|forms-backend|tests|tools/.test(e.name) ? [] : own(path.join(d, e.name))) : e.name.endsWith('.html') ? [path.join(d, e.name)] : [])), html = own('');
  for (const f of html) { const s = fs.readFileSync(path.join(ROOT, f), 'utf8'), rule = (s.match(/<meta charset="?utf-8"?>\s*<meta http-equiv="Content-Security-Policy" content="([^"]+)">/i) || [])[1] || '';
    if (!/^default-src 'self'; /.test(rule) || /script-src|unsafe-eval|\*|http:/.test(rule)) bad.push(`${f}: needs the page rules first thing in its head`); if (/<script>|\son[a-z]+="|javascript:/i.test(s)) bad.push(`${f}: has a script written inside the page`); if (/(src|href)="(https?:)?\/\/(?!frogfederation\.ca|stripe\.com\/privacy)/.test(s.replace(/<link rel="canonical"[^>]*>/, ''))) bad.push(`${f}: loads something from another site`); }
  check(html.length >= 32, `${html.length} pages say what they may load`);
  for (const g of ['frog-knight', 'hop-ontario', 'one-piece-frog-style', 'tank-dynamics', 'war-of-the-warts']) {
    const q = await at(`${g}/`, { width: 800, height: 450 }); await q.waitForTimeout(1200); probe = q; const stopped = q.waitForEvent('console', { predicate: (m) => /inline event handler/i.test(m.text()), timeout: 15000 }).then(() => true, () => false);
    await q.evaluate(() => { const d = document.createElement('div'); d.innerHTML = '<img src="nothing" onerror="window.RAN = 1">'; document.body.append(d); });
    if (!(await stopped) || await q.evaluate(() => !!window.RAN)) bad.push(`${g}: a script slipped into the page can run`); await q.close(); probe = null;
  }
  check(!bad.some((b) => /can run/.test(b)), 'a script slipped into a game’s page does not run');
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
  for (const [u, f] of [['worker-sign-up', 'worker-sign-up'], ['rent-a-chat-room', 'chat-room-request'], ['question', 'question'], ['report', 'report'], ['rate', 'rating']]) {
    p = await at(`${u}/`); got = null;
    for (const i of await p.locator('form input[type=text]:not([readonly]), form textarea').all()) if (await i.isVisible()) await i.fill('Tad <b>');
    for (const fs_ of await p.locator('form fieldset').all()) await fs_.locator('label').first().click();
    await p.click('form button'); await p.waitForSelector('.slip:not([hidden])');
    check(got && got.get('form-name') === f && /Tad <b>|1 frog/.test(got.get('details')) && /^FROG-/.test(got.get('code')) && got.get('bot-field') === '' && /Sent!/.test(await p.innerText('.slip')), `${u} sends`);
    if (!receiver.includes(`"${f}"`) || !declared.includes(`name="${f}"`)) bad.push(`receiver does not know ${f}`);
  }
  // the shop: a slip for the seller, or a card payment for the mail (Stripe is played by this test)
  let ask = null, reply = { ok: true, url: 'https://checkout.stripe.com/c/pay/test' };
  await ctx.route('https://frogfederation-forms.netlify.app/checkout', (r) => { ask = new URLSearchParams(r.request().postData()); return r.fulfill({ status: reply.ok ? 200 : 503, json: reply, headers: { 'access-control-allow-origin': '*' } }); });
  await ctx.route('https://checkout.stripe.com/**', (r) => r.fulfill({ contentType: 'text/html', body: '<h1>Stripe</h1>' }));
  p = await at('buy-frogs/'); const total = () => p.inputValue('#total'), more = (n) => p.click(`[aria-label="One more ${n}"]`), start = await total(), off = await p.isDisabled('#go');
  await more('green tank frog'); await more('green tank frog'); await more('blue soldier frog'); await more('surprise frog'); await p.click('[aria-label="One less surprise frog"]'); const mail = await total(); await p.click('label:has-text("From my seller")'); const hand = await total();
  check(/Pick a frog/.test(start) && off && mail === '$4.75' && hand === '$1.25', 'order total, with and without mail');
  await p.fill('[data-as=nickname] input', 'Tad <b>'); got = ask = null; await p.click('#go'); await p.waitForSelector('#order + .slip:not([hidden])'); const d = got?.get('details') || '';
  check(got?.get('form-name') === 'frog-order' && /2 x Tank frog, green\n1 x Soldier frog, blue/.test(d) && /Total to pay: \$1\.25/.test(d) && /Seller: sharkyking/.test(d) && !ask, 'seller order sends a slip and asks for no card');
  if (shots) { await p.waitForTimeout(300); await p.screenshot({ path: `${shots}/slip.m.png` }); }
  p = await at('buy-frogs/'); await more('pink tank frog'); await p.fill('#note', 'Call it Bob'); got = null; await p.click('#go'); await p.waitForURL('https://checkout.stripe.com/**');
  check(ask.get('items') === '[["Tank frog","Pink",1]]' && ask.get('note') === 'Call it Bob' && !got, 'mail order opens the payment page and sends no slip');
  await p.goto(base + 'buy-frogs/'); check((await total()) === '$4.00', 'the basket is still there after coming back');
  reply = { ok: false, why: 'closed' }; await p.click('#go'); await p.waitForSelector('#oops:not([hidden])'); check(/not open yet/.test(await p.innerText('#oops')) && await p.isEnabled('#go'), 'says so when card payments are closed');
  reply = { ok: true, url: 'https://evil.example/' }; await p.click('#go'); await p.waitForFunction(() => /nothing was charged/.test(document.querySelector('#oops').textContent)); check(p.url() === base + 'buy-frogs/', 'only ever goes to Stripe');
  for (let i = 0; i < 20; i++) await more('green tank frog'); check(await p.isVisible('#many') && await p.isDisabled('#go'), 'no more than 20 frogs in one envelope');
  await p.goto(base + 'buy-frogs/?paid=FROG-AB2CD'); check(/FROG-AB2CD/.test(await p.innerText('#paid')) && !(await p.isVisible('#shop')) && !p.url().includes('paid'), 'thank-you page after paying'); await p.click('#again'); check(/Pick a frog/.test(await total()), 'and the basket is empty again');
  check(await p.locator('#shop a[href="mailto:hello@frogfederation.ca"]').count() === 2 && await p.isVisible('#privacy'), 'the shop says how to reach us and what we keep');
  await p.goto(base + 'buy-frogs/?paid=%3Cimg%3E'); check(!(await p.isVisible('#paid')), 'a made-up code shows nothing');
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
