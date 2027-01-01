#!/usr/bin/env node
/* One Piece Frog Style — browser regression suite (real page in headless Chromium).
 * Covers what the engine suite can't: audio, the page shell and mobile/touch behaviour.
 *   - no page errors while booting, menus and fights
 *   - music moves to the pre-rendered loop (no timer-driven notes → no stutter)
 *   - audio node churn stays low during a long fight (no build-up that makes iOS stutter)
 *   - recorded voice clips actually play
 *   - on a phone: touch controls show, pause sits in the corner and works, and rapid taps
 *     never zoom the page (the iOS Safari bug that hid the buttons)
 *   - the stick (walk, run, jump, follows the thumb), sliding from button to button, button sizes
 *   - the voyage from the title to a finished battle with the keyboard, and what is saved
 *   - all seven places in 3D, and the flat deck when a device has no 3D graphics
 *   - two players on one keyboard, lessons, options
 * Needs Playwright + Chromium:  npm i --no-save playwright && npx playwright install chromium
 * Usage: node one-piece-frog-style/tests/browser.js
 *        node one-piece-frog-style/tests/browser.js 1/3      one of three parts (GitHub runs the parts side by side)
 */
'use strict';
const http = require('http');
const fs = require('fs');
const path = require('path');

function loadPlaywright() {
  try { return require('playwright'); } catch (e) { /* fall through */ }
  try { return require(path.join(require('child_process').execSync('npm root -g').toString().trim(), 'playwright')); } catch (e) { /* fall through */ }
  console.error('Playwright not found. Install it with: npm i --no-save playwright && npx playwright install chromium');
  process.exit(2);
}
const { chromium, devices } = loadPlaywright();

// Tiny static server for the repo root (the game fetches voices/ and fonts relative to itself).
const ROOT = path.join(__dirname, '..', '..');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.mp3': 'audio/mpeg', '.png': 'image/png' };
function serve() {
  return new Promise((res) => {
    const srv = http.createServer((req, rsp) => {
      let p = decodeURIComponent(req.url.split('?')[0]);
      if (p.endsWith('/')) p += 'index.html';
      const f = path.join(ROOT, p);
      if (!f.startsWith(ROOT) || !fs.existsSync(f)) { rsp.writeHead(404); rsp.end(); return; }
      rsp.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' });
      fs.createReadStream(f).pipe(rsp);
    });
    srv.listen(0, '127.0.0.1', () => res(srv));
  });
}

const results = [], [PART, PARTS] = (process.argv[2] || '1/1').split('/').map(Number); let nth = 0;
async function test(name, fn) {
  if (nth++ % PARTS !== PART - 1) return;
  const fails = [];
  const t0 = Date.now();
  try { await fn((c, m) => { if (!c) fails.push(m); }); } catch (e) { fails.push('threw: ' + (e && e.stack || e)); }
  results.push({ name, fails });
  console.log(`${fails.length ? '  ✗' : '  ✓'} ${name} (${((Date.now() - t0) / 1000).toFixed(1)} s)`);
  for (const f of fails) console.log('      - ' + f);
}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function waitFor(page, fn, timeout, arg) {
  const t0 = Date.now();
  while (Date.now() - t0 < timeout) { if (await page.evaluate(fn, arg)) return true; await sleep(250); }
  return false;
}
/** Until the game has drawn a few more pictures, and so has seen what was pressed, however slow this machine is. */
const drawn = (page, n = 3) => page.evaluate((k) => new Promise((done) => { const next = () => (k-- > 0 ? requestAnimationFrame(next) : done()); next(); }), n);

// Count audio nodes created by the live AudioContext (offline pre-rendering is excluded).
const INSTRUMENT = () => {
  window.__nodes = 0;
  const AC = window.AudioContext || window.webkitAudioContext;
  for (const m of ['createOscillator', 'createGain', 'createBiquadFilter', 'createBufferSource', 'createWaveShaper']) {
    const orig = AC.prototype[m] || Object.getPrototypeOf(AC.prototype)[m];
    AC.prototype[m] = function () { window.__nodes++; return orig.apply(this, arguments); };
  }
};

(async () => {
  const srv = await serve();
  const URL = `http://127.0.0.1:${srv.address().port}/one-piece-frog-style/`;
  const GL = ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'];
  const browser = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required', ...GL] });
  console.log('One Piece Frog Style — browser regression suite');

  await test('desktop: boots, music switches to the pre-rendered loop, fight audio stays light', async (check) => {
    const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('console', (m) => { if (/Content Security Policy/i.test(m.text())) errors.push(m.text().slice(0, 200)); });
    await page.addInitScript(INSTRUMENT);
    await page.goto(URL);
    await sleep(500);
    await page.keyboard.press('Enter'); // user gesture: starts audio + title music
    check(await waitFor(page, () => OP.Audio.musicMode() === 'buffer', 45000), 'title music never moved to the pre-rendered loop');
    // a CPU fight with voices on
    await page.evaluate(() => {
      OP.settings.voice = true; OP.settings.cutins = 'all';
      window.__voice = { played: 0, skipped: 0 };
      const v = OP.Audio.voice;
      OP.Audio.voice = (sp, k, o) => { const r = v(sp, k, o); window.__voice[r ? 'played' : 'skipped']++; return r; };
      OP.debug.startFight({ mode: 'cpu', level: 2, teams: [{ chars: ['luffy', 'usopp'], pal: [0, 0], ctrl: 'cpu' }, { chars: ['zoro', 'chopper'], pal: [0, 0], ctrl: 'cpu' }] });
    });
    check(await waitFor(page, () => OP.Audio.musicMode() === 'buffer', 45000), 'battle music never moved to the pre-rendered loop');
    const f0 = await page.evaluate(() => ({ n: window.__nodes, frame: OP.debug.Fight.m.frame }));
    await sleep(10000);
    const f1 = await page.evaluate(() => ({ n: window.__nodes, frame: OP.debug.Fight.m.frame, mode: OP.Audio.musicMode(), voice: window.__voice }));
    const rate = (f1.n - f0.n) / 10;
    check(f1.frame - f0.frame > 60, `the fight barely advanced (${f1.frame - f0.frame} frames in 10 s)`);
    check(rate < 80, `audio nodes created ${rate.toFixed(0)}/s during the fight (was ~220/s before the stutter fix)`);
    check(f1.mode === 'buffer', `music fell back to ${f1.mode} mid-fight`);
    check(f1.voice.played >= 3, `only ${f1.voice.played} voice lines played`);
    check(f1.voice.skipped <= 1, `${f1.voice.skipped} voice lines were skipped (clips not loaded)`);
    check(errors.length === 0, 'page errors: ' + errors.join(' | '));
    console.log(`      audio nodes ${rate.toFixed(0)}/s, voice lines played ${f1.voice.played}, skipped ${f1.voice.skipped}`);
    await page.close();
  });

  await test('phone: touch controls, corner pause button, rapid taps never zoom the page', async (check) => {
    const ctx = await browser.newContext({ ...devices['iPhone 13 landscape'] });
    const page = await ctx.newPage();
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('console', (m) => { if (/Content Security Policy/i.test(m.text())) errors.push(m.text().slice(0, 200)); });
    await page.goto(URL);
    await sleep(500);
    await page.evaluate(() => { OP.settings.voice = false; OP.debug.startFight({ mode: 'cpu', level: 0, teams: [{ chars: ['luffy', 'nami'], pal: [0, 0], ctrl: 'p1' }, { chars: ['sanji', 'chopper'], pal: [0, 0], ctrl: 'cpu' }] }); });
    await sleep(800);
    const vp = page.viewportSize();
    check(await page.evaluate(() => !document.getElementById('touch').hidden), 'touch controls are hidden on a phone');
    const pb = await page.locator('#pause-btn').boundingBox();
    check(pb && pb.x > vp.width * 0.8 && pb.y < vp.height * 0.2, `pause button isn't in the top-right corner (${pb && pb.x.toFixed(0)},${pb && pb.y.toFixed(0)})`);
    check(pb && pb.width <= 48 && pb.height <= 40, 'pause button is too big to be discreet');
    await page.touchscreen.tap(pb.x + pb.width / 2, pb.y + pb.height / 2);
    check(await waitFor(page, () => OP.debug.Fight.paused === true, 20000), 'tapping pause did not pause'); await sleep(250);
    await page.touchscreen.tap(pb.x + pb.width / 2, pb.y + pb.height / 2);
    check(await waitFor(page, () => OP.debug.Fight.paused === false, 20000), 'tapping pause again did not resume'); await sleep(250);
    // mash every action button: the page must stay at 1x and the buttons must stay on screen
    for (const sel of ['.b-l', '.b-h', '.b-s', '.b-x', '.b-a', '.b-t']) {
      const bx = await page.locator('#touch ' + sel).boundingBox();
      check(bx && bx.x + bx.width <= vp.width + 1 && bx.y + bx.height <= vp.height + 1, `${sel} is off screen`);
      for (let i = 0; i < 5; i++) { await page.touchscreen.tap(bx.x + bx.width / 2, bx.y + bx.height / 2); await sleep(70); }
    }
    const scale = await page.evaluate(() => (window.visualViewport ? visualViewport.scale : 1));
    check(Math.abs(scale - 1) < 0.01, `page zoomed to ${scale}x after rapid taps`);
    check(errors.length === 0, 'page errors: ' + errors.join(' | '));
    await ctx.close();
  });

  await test('phone: the stick walks, runs, jumps and follows the thumb; a thumb can slide from button to button', async (check) => {
    const ctx = await browser.newContext({ ...devices['iPhone SE landscape'] }), page = await ctx.newPage(), errors = []; page.on('pageerror', (e) => errors.push(e.message));
    await page.goto(URL); await waitFor(page, () => window.OP && OP.Journey, 20000);
    await page.evaluate(() => { OP.settings.voice = false; OP.settings.flat = true; OP.debug.startFight({ mode: 'training', level: 0, dummy: { guard: 'none' }, teams: [{ chars: ['luffy', 'nami'], pal: [0, 0], ctrl: 'p1' }, { chars: ['zoro', 'chopper'], pal: [0, 0], ctrl: 'cpu' }] }); });
    check(await waitFor(page, () => OP.debug.scene === OP.debug.Fight && OP.debug.Fight.m && OP.debug.Fight.m.phase === 'fight', 20000), 'the fight never started');
    const vp = page.viewportSize(), sizes = await page.evaluate(() => [...document.querySelectorAll('#buttons button')].map((b) => { const r = b.getBoundingClientRect(); return [b.textContent.trim(), r.width, r.height, r.left, r.top, r.right, r.bottom]; }));
    for (const [n, w, h, l, t, r, b] of sizes) { check(w >= 56 && h >= 56, `${n} is only ${w.toFixed(0)}x${h.toFixed(0)} px`); check(l >= 0 && t >= 0 && r <= vp.width + 1 && b <= vp.height + 1, `${n} is off the screen`); }
    for (let i = 0; i < sizes.length; i++) for (let j = 0; j < i; j++) { const [n, w, , l, t] = sizes[i], [k, w2, , l2, t2] = sizes[j], d = Math.hypot(l + w / 2 - l2 - w2 / 2, t + w / 2 - t2 - w2 / 2); check(d >= (w + w2) / 2 - 1, `${n} and ${k} overlap`); }
    // pointer events by hand: what a thumb does
    await page.evaluate(() => { window.thumb = (sel, type, x, y, id) => document.querySelector(sel).dispatchEvent(new PointerEvent(type, { pointerId: id, pointerType: 'touch', clientX: x, clientY: y, bubbles: true, cancelable: true })); Element.prototype.setPointerCapture = () => {}; });
    const zone = await page.locator('#stick-zone').boundingBox(), cx = zone.x + zone.width * 0.45, cy = zone.y + zone.height * 0.6, me = () => page.evaluate(() => { const f = OP.debug.Fight.m.teams[0].point; return { x: f.x, y: f.y, state: f.state, air: f.air }; });
    const stick = (type, dx, dy) => page.evaluate(([t, x, y]) => thumb('#stick-zone', t, x, y, 7), [type, cx + dx, cy + dy]);
    await stick('pointerdown', 0, 0); await stick('pointermove', 26, 0); check(await waitFor(page, () => OP.debug.Fight.m.teams[0].point.state === 'walk', 20000), 'pushing the stick a little does not walk');
    await stick('pointermove', 90, 0); check(await waitFor(page, () => OP.debug.Fight.m.teams[0].point.state === 'run', 20000), 'pushing it all the way does not run');
    await stick('pointermove', 40, 0); await stick('pointermove', 0, 0); check(await waitFor(page, () => OP.debug.Fight.m.teams[0].point.vx < -0.2, 20000), 'turning round needs the thumb to go all the way back: the stick does not follow it');
    await stick('pointermove', 20, -80); check(await waitFor(page, () => OP.debug.Fight.m.teams[0].point.air, 20000), 'pushing up does not jump'); await stick('pointerup', 20, -80);
    check(await waitFor(page, () => ['idle', 'guard'].includes(OP.debug.Fight.m.teams[0].point.state), 20000), `still ${(await me()).state} after letting go`);
    const mid = (n) => { const [, w, h, l, t] = sizes.find((s) => s[0] === n); return [l + w / 2, t + h / 2]; };
    await page.evaluate(() => { window.__moves = []; const m = OP.debug.Fight.m, on = m.on; m.on = (w, f, i) => { if (w === 'move' && f === m.teams[0].point) __moves.push(i); if (on) on(w, f, i); }; });
    // down on L, wait until that punch is over (by the game's clock: this machine may be slow), then slide to H and lift
    const thumb = (type, [x, y]) => page.evaluate(([t, a, b]) => window.thumb('#buttons .b-l', t, a, b, 8), [type, x, y]);
    await thumb('pointerdown', mid('L')); check(await waitFor(page, () => __moves.includes('L') && OP.debug.Fight.m.teams[0].point.actionable(), 20000), 'touching L does not punch');
    await thumb('pointermove', mid('H')); check(await waitFor(page, () => __moves.includes('H'), 20000), 'sliding from L to H gives ' + await page.evaluate(() => __moves.join(' '))); await thumb('pointerup', mid('H'));
    check(await waitFor(page, () => !OP.Input.touch.L && !OP.Input.touch.H, 20000), 'a button stays down after the thumb is lifted');
    check(errors.length === 0, 'page errors: ' + errors.join(' | ')); await ctx.close();
  });

  await test('voyage: from the title to a won battle with the keyboard; the stars are still there after a reload', async (check) => {
    const page = await browser.newPage({ viewport: { width: 1280, height: 720 } }), errors = []; page.on('pageerror', (e) => errors.push(e.message));
    await page.goto(URL); await waitFor(page, () => window.OP && OP.Journey, 20000); await page.evaluate(() => { OP.settings.voice = false; OP.settings.flat = true; });
    const until = (what, f, ms = 30000) => waitFor(page, f, ms).then((ok) => check(ok, what)), key = async (k) => { await page.keyboard.down(k); await sleep(60); await drawn(page); await page.keyboard.up(k); await sleep(260); await drawn(page); };
    await key('Enter'); await until('no menu after the title', () => OP.debug.scene === OP.debug.Menu); await sleep(400);
    await key('Enter'); await until('VOYAGE does not open the crew pick or the chart', () => OP.debug.scene === OP.debug.Select || OP.debug.scene === OP.Journey.Map);
    if (await page.evaluate(() => OP.debug.scene === OP.Journey.Map)) { await sleep(300); await key('Enter'); }
    await until('no crew pick', () => OP.debug.scene === OP.debug.Select); await sleep(300); await key('Enter'); await key('d'); await key('Enter');
    await until('the crew is not saved', () => (OP.Voyage.load().crew || []).length === 2);
    for (let i = 0; i < 8 && !(await page.evaluate(() => OP.debug.scene === OP.debug.Fight)); i++) { await key('Enter'); await sleep(500); }
    await until('the battle never starts', () => OP.debug.scene === OP.debug.Fight && OP.debug.Fight.m.phase === 'fight', 25000);
    check(await page.evaluate(() => OP.debug.Fight.m.teams[1].members[0].def.id === OP.Voyage.BATTLES[0].foes[0]), 'the wrong foe is waiting');
    await page.evaluate(() => { const m = OP.debug.Fight.m; m.stats.best[0] = 20; for (const f of m.teams[1].members) f.hp = 1; window.__go = setInterval(() => { const a = m.teams[0].point, b = m.teams[1].point; if (m.phase !== 'fight') return; a.hp = a.maxHp; if (b.alive && b.onScreen && a.actionable()) { a.x = b.x - 0.7; a.startMove('H', m); } }, 120); });
    await until('the battle never ends', () => OP.debug.scene === OP.debug.Results, 60000); await page.evaluate(() => clearInterval(__go));
    check(await page.evaluate(() => { const v = OP.Voyage.load(); return v.at === 1 && v.stars[0] === 7; }), 'the win was not saved: ' + await page.evaluate(() => JSON.stringify(OP.Voyage.load())));
    await page.reload(); await waitFor(page, () => window.OP && OP.Journey, 20000); check(await page.evaluate(() => OP.Voyage.total(OP.Voyage.load()) === 3), 'the stars are gone after a reload');
    check(errors.length === 0, 'page errors: ' + errors.join(' | ')); await page.close();
  });

  await test('places: all seven are drawn in 3D behind the fight; without 3D graphics the flat deck takes over', async (check) => {
    const page = await browser.newPage({ viewport: { width: 640, height: 360 } }), errors = []; page.on('pageerror', (e) => errors.push(e.message)); page.on('console', (c) => { if (c.type() === 'error' && !/404|favicon/.test(c.text())) errors.push(c.text()); });
    await page.goto(URL); await waitFor(page, () => window.OP && OP.Journey, 20000); await page.evaluate(() => { OP.settings.voice = false; });
    check(await page.evaluate(() => OP.World.ok), 'no 3D graphics in this browser'); const seen = new Set();
    for (const id of await page.evaluate(() => OP.PLACES)) {
      await page.evaluate((p) => { OP.debug.startFight({ mode: 'cpu', level: 2, place: p, teams: [{ chars: ['luffy', 'usopp'], pal: [0, 0], ctrl: 'cpu' }, { chars: ['zoro', 'chopper'], pal: [0, 0], ctrl: 'cpu' }] }); OP.Stage.use(p); OP.World.painted = false; }, id);
      check(await waitFor(page, () => OP.Stage.ready && OP.World.painted && OP.debug.Fight.m.frame > 20, 30000), `${id}: never appears`);
      const look = await page.evaluate(() => { const c = document.querySelector('canvas'), t = document.createElement('canvas'); t.width = 32; t.height = 18; const x = t.getContext('2d'); x.drawImage(c, 0, 0, 32, 18); const d = x.getImageData(0, 0, 32, 18).data; let r = 0, g = 0, b = 0, lo = 255, hi = 0; for (let i = 0; i < d.length; i += 4) { r += d[i]; g += d[i + 1]; b += d[i + 2]; const l = (d[i] + d[i + 1] + d[i + 2]) / 3; lo = Math.min(lo, l); hi = Math.max(hi, l); } const n = d.length / 4; return { rgb: [r / n, g / n, b / n].map((v) => Math.round(v / 6)).join(), range: hi - lo }; });
      check(look.range > 60, `${id}: the picture is empty (range ${look.range.toFixed(0)})`); seen.add(look.rgb);
    }
    check(seen.size >= 6, `only ${seen.size} of the 7 places look different`); check(errors.length === 0, 'page errors: ' + errors.join(' | ')); await page.close();
    const flat = await browser.newPage({ viewport: { width: 640, height: 360 } }), e2 = []; flat.on('pageerror', (e) => e2.push(e.message));
    await flat.addInitScript(() => { const g = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (t, ...a) { return /webgl/.test(t) ? null : g.call(this, t, ...a); }; });
    await flat.goto(URL); await waitFor(flat, () => window.OP && OP.Journey, 20000); await flat.evaluate(() => { OP.settings.voice = false; OP.UI.fight(OP.Voyage.match(0, ['luffy', 'zoro'], 0)); });
    check(await waitFor(flat, () => OP.debug.scene === OP.debug.Fight && OP.debug.Fight.m.phase === 'fight', 30000), 'no fight without 3D graphics'); check(e2.length === 0, 'errors without 3D graphics: ' + e2.join(' | ')); await flat.close();
  });

  await test('two players on one keyboard, every lesson opens, menus and options', async (check) => {
    const page = await browser.newPage({ viewport: { width: 960, height: 540 } }), errors = []; page.on('pageerror', (e) => errors.push(e.message));
    await page.goto(URL); await waitFor(page, () => window.OP && OP.Journey, 20000);
    await page.evaluate(() => { OP.settings.voice = false; OP.settings.flat = true; OP.debug.startFight({ mode: 'versus', level: 1, teams: [{ chars: ['sanji', 'nami'], pal: [0, 0], ctrl: 'p1' }, { chars: ['sanji', 'usopp'], pal: [1, 1], ctrl: 'p2' }] }); });
    check(await waitFor(page, () => OP.debug.Fight.m.phase === 'fight', 20000), 'the match never starts'); await page.keyboard.down('a'); await page.keyboard.down('ArrowRight'); await sleep(900);
    const x = await page.evaluate(() => OP.debug.Fight.m.teams.map((t) => t.point.x)); await page.keyboard.up('a'); await page.keyboard.up('ArrowRight'); check(x[0] < -2.2 && x[1] > 2.2, `they did not both walk apart (${x.map((v) => v.toFixed(1))})`);
    for (let i = 0; i < 7; i++) { await page.evaluate((k) => OP.Journey.LessonList.start(k), i); check(await waitFor(page, () => OP.debug.scene === OP.debug.Fight && OP.debug.Fight.m.lesson && OP.debug.Fight.m.phase === 'fight', 20000), `lesson ${i + 1} does not start`); await sleep(200); }
    const names = await page.evaluate(() => { OP.debug.go(OP.debug.Menu); return OP.debug.menu; });
    for (let i = 0; i < names.length; i++) { if (/ALL GAMES/i.test(names[i])) continue; await page.evaluate((k) => { OP.debug.go(OP.debug.Menu); OP.debug.Menu.sel = k; }, i); await sleep(350); await page.keyboard.press('Enter', { delay: 60 }); check(await waitFor(page, () => OP.debug.scene !== OP.debug.Menu, 20000), `${names[i]} opens nothing`); await sleep(300); await page.keyboard.press('ArrowDown', { delay: 60 }); await sleep(100); await page.keyboard.press('Escape', { delay: 60 }); check(await waitFor(page, () => OP.debug.scene === OP.debug.Menu, 6000), `Escape does not leave ${names[i]}`); }
    check(errors.length === 0, 'page errors: ' + errors.join(' | ')); await page.close();
  });

  await browser.close();
  srv.close();
  const failed = results.filter((r) => r.fails.length);
  console.log(`\n${results.length - failed.length}/${results.length} passed` + (failed.length ? ` — FAILED: ${failed.map((f) => f.name).join('; ')}` : ''));
  process.exit(failed.length ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
