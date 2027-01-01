#!/usr/bin/env node
/* Hop Ontario browser tests: the real page in headless Chromium.
 *   npm i --no-save playwright && npx playwright install chromium     (once)
 *   node hop-ontario/tests/browser.js            everything, up to four at a time (two on GitHub, which draws slowly)
 *   node hop-ontario/tests/browser.js phone      only tests whose name contains "phone"
 *   node hop-ontario/tests/browser.js 1/3        the first of three equal parts (GitHub runs the parts side by side) */
'use strict';
const http = require('http'), fs = require('fs'), path = require('path');
const { chromium } = (() => { try { return require('playwright'); } catch (e) { return require(path.join(require('child_process').execSync('npm root -g').toString().trim(), 'playwright')); } })();
const ROOT = path.join(__dirname, '..', '..'), TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png' };
const srv = http.createServer((q, r) => { let f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (f.endsWith('/')) f += 'index.html'; fs.readFile(f, (e, d) => { r.writeHead(e ? 404 : 200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' }); r.end(d); }); });
const tests = [], test = (name, view, fn) => tests.push({ name, view, fn });
const ok = (c, m) => { if (!c) throw new Error(m); }, eq = (a, b, m) => ok(a === b, `${m}: expected ${b}, got ${a}`);
const DESK = { viewport: { width: 960, height: 600 } }, PHONE = { viewport: { width: 390, height: 780 }, hasTouch: true, isMobile: true }, WIDE = { viewport: { width: 844, height: 390 }, hasTouch: true, isMobile: true };
const state = (p) => p.evaluate(() => HO.debug.state);
const wait = (p, f, arg, ms = 25000) => p.waitForFunction(f, arg, { timeout: ms, polling: 60 });
const tabsFit = (p) => p.evaluate(() => [...document.querySelectorAll('#tabs button')].filter((b) => b.scrollWidth > b.clientWidth + 1 || b.getBoundingClientRect().right > document.querySelector('#stages').getBoundingClientRect().right + 1).map((b) => b.textContent).join());
const toPlay = async (p, id) => { await p.evaluate((i) => HO.debug.start(i), id); await wait(p, () => HO.debug.state.screen === 'play'); };
/** Everything a person can press must be inside the screen and big enough for a finger. */
const fits = (p, min) => p.evaluate((m) => [...document.querySelectorAll('button,a,input')].filter((e) => e.offsetParent && !e.closest('.scroll')).map((e) => [e, e.getBoundingClientRect()]).filter(([e, r]) => r.left < -1 || r.top < -1 || r.right > innerWidth + 1 || r.bottom > innerHeight + 1 || (e.classList.contains('btn') && r.height < m)).map(([e, r]) => `${e.id || e.textContent} ${Math.round(r.left)},${Math.round(r.top)} ${Math.round(r.width)}x${Math.round(r.height)}`).join('; '), min);

test('title, stage list, intro and play by keyboard', DESK, async (p) => {
  await p.click('#b-play'); eq((await state(p)).screen, 'select', 'screen'); eq(await p.locator('#stages button').count(), 5, 'Peterborough stages');
  await p.click('[data-city=whitby]'); eq(await p.locator('#pl-name').textContent(), 'Four Corners', 'first Whitby stage'); await p.keyboard.press('ArrowDown'); eq((await state(p)).stage, 'trafalgar-castle', 'arrow keys pick a stage');
  await p.keyboard.press('Enter'); eq((await state(p)).screen, 'intro', 'Enter starts it'); eq(await p.locator('#in-name').textContent(), 'Trafalgar Castle', 'ticket'); await p.waitForTimeout(300); await p.keyboard.press('Space'); eq((await state(p)).screen, 'play', 'a key skips the intro');
  ok(await p.locator('#h-hint').isVisible(), 'first-time hint'); await p.keyboard.press('ArrowUp'); await wait(p, () => HO.debug.state.row === 1); ok(!(await p.locator('#h-hint').isVisible()), 'hint goes away'); await p.keyboard.press('KeyA'); await wait(p, () => HO.debug.state.x === 6);
});
test('the intro plays by itself and ends in the game', DESK, async (p) => { await p.evaluate(() => HO.debug.start('the-401', false)); eq((await state(p)).screen, 'intro', 'intro'); await wait(p, () => HO.debug.state.screen === 'play'); });
for (const part of [0, 1, 2, 3, 4]) test(`every landmark draws, part ${part + 1}`, DESK, async (p) => { // draws each stage in the menu and in play
  const ids = (await p.evaluate(() => HO.STAGES.map((s) => s.id))).filter((_, i) => i % 5 === part);
  for (const id of ids) {
    await p.evaluate((i) => HO.debug.select(i), id); await p.waitForTimeout(350); const a = await p.evaluate(() => { const c = document.createElement('canvas'); c.width = c.height = 48; const x = c.getContext('2d'); return new Promise((r) => requestAnimationFrame(() => { x.drawImage(document.querySelector('#game'), 0, 0, 48, 48); const d = x.getImageData(0, 0, 48, 48).data, s = new Set(); for (let i = 0; i < d.length; i += 4) s.add((d[i] >> 4) * 256 + (d[i + 1] >> 4) * 16 + (d[i + 2] >> 4)); r(s.size); })); });
    ok(a > 40, `${id} looks blank: ${a} colours`); await toPlay(p, id); await p.waitForTimeout(250); const s = await state(p); ok(s.draws > 25, `${id}: ${s.draws} draws`); eq(await p.evaluate(() => HO.debug.gfx.gl ? HO.debug.gfx.gl.getError() : 0), 0, id + ' gl error');
  }
});
test('a full stage: three stars, results, saved, next stage', DESK, async (p) => {
  await toPlay(p, 'market-hall'); ok(await p.evaluate(() => { HO.debug.speed = 3; return HO.debug.autopilot(); }), 'plan'); await wait(p, () => HO.debug.state.screen === 'result', null, 45000); const s = await state(p); eq(s.stars, 3, 'stars saved'); eq(s.lost, 0, 'frogs lost');
  eq(await p.locator('#r-stars .on').count(), 3, 'stars shown'); eq(await fits(p, 40), '', 'results fit'); await p.reload(); await p.click('#b-play'); eq(await p.locator('#t-stars').textContent(), '3 of 60 stars', 'after a reload'); await p.evaluate(() => { HO.debug.select('market-hall'); }); eq((await state(p)).stage, 'market-hall', 'stage');
});
/** A small copy of the picture, to count its colours. */
const colours = (p) => p.evaluate(() => new Promise((r) => requestAnimationFrame(() => { const c = document.createElement('canvas'); c.width = c.height = 48; const x = c.getContext('2d'); x.drawImage(document.querySelector('#game'), 0, 0, 48, 48); const d = x.getImageData(0, 0, 48, 48).data, s = new Set(); for (let i = 0; i < d.length; i += 4) s.add((d[i] >> 4) * 256 + (d[i + 1] >> 4) * 16 + (d[i + 2] >> 4)); r(s.size); })));
/** Everything with words on it during a trip is inside the screen, and no words are cut off. */
const barsFit = (p) => p.evaluate(async () => { await Promise.all(document.getAnimations().map((a) => a.finished.catch(() => 0))); return  [...document.querySelectorAll('#s-travel .bar,#s-travel .bar h2,#s-travel .bar p,#tv-stamp')].filter((e) => { const r = e.getBoundingClientRect(); return e.offsetParent && (r.left < -1 || r.right > innerWidth + 1 || r.top < -1 || r.bottom > innerHeight + 1 || (e.id !== 'tv-stamp' && e.scrollWidth > e.clientWidth + 1)); }).map((e) => e.id || e.className || e.tagName).join(); });
test('next stage: a trip on the map from city to city, then the intro', DESK, async (p) => {
  await toPlay(p, 'lift-lock'); await p.evaluate(() => { const g = HO.debug.game; g.phase = 'won'; g.stars = [true, false, false]; g.timeBonus = 0; g.events.push({ type: 'win' }); }); await wait(p, () => HO.debug.state.screen === 'result'); await p.click('#r-next'); await wait(p, () => HO.debug.state.screen === 'travel');
  eq(await p.locator('.bar.t h2').innerText().then((t) => t.replace(/\s+/g, ' ').trim()), 'Peterborough to Whitby', 'caption'); ok(/^By bus\. \d+\skm/.test(await p.locator('#tv-how').textContent()), 'how'); eq((await state(p)).stage, 'four-corners', 'the next stage is ready'); ok(!(await p.locator('#tv-stamp').isVisible()), 'no stamp yet'); eq(await barsFit(p), '', 'words fit');
  const n = await colours(p); ok(n > 25, `the map looks blank: ${n} colours`); await wait(p, () => HO.debug.travel.t > HO.debug.travel.trip.arrive + 0.2); ok(await p.locator('#tv-stamp').isVisible(), 'stamp'); eq(await p.locator('#tv-city').textContent(), 'Whitby', 'stamp says'); ok((await state(p)).draws > 8, 'draws'); eq(await p.evaluate(() => HO.debug.gfx.gl ? HO.debug.gfx.gl.getError() : 0), 0, 'gl error');
  await wait(p, () => HO.debug.state.screen === 'intro'); eq(await p.locator('#in-name').textContent(), 'Four Corners', 'ticket'); await wait(p, () => HO.debug.state.screen === 'play'); await p.waitForTimeout(500); await p.keyboard.press('ArrowUp'); await wait(p, () => HO.debug.state.row === 1); eq(await p.evaluate(() => HO.debug.travel.trip), null, 'the map is put away');
});
test('a trip can be skipped, and only comes when the frog goes somewhere new', DESK, async (p) => {
  await p.click('#b-play'); await p.click('#b-go'); eq((await state(p)).screen, 'intro', 'the first stage starts at once'); await p.evaluate(() => HO.debug.select('little-lake')); await p.click('#b-go'); eq((await state(p)).screen, 'intro', 'same city: no trip from the menu');
  await p.evaluate(() => HO.debug.select('casa-loma')); await p.click('#b-go'); await wait(p, () => HO.debug.state.screen === 'travel'); eq(await p.locator('#tv-to').textContent(), 'Toronto', 'to another city'); await p.keyboard.down('Shift'); await p.waitForTimeout(700); await p.evaluate(() => { HO.debug.speed = 0.01; }); eq((await state(p)).screen, 'travel', 'Shift does not skip'); // so slow that only a key can end the trip
  await p.keyboard.press('Space'); await wait(p, () => HO.debug.state.screen === 'intro'); await p.evaluate(() => { HO.debug.speed = 1; }); eq((await state(p)).stage, 'casa-loma', 'stage'); await wait(p, () => getComputedStyle(document.querySelector('#wipe')).visibility === 'hidden'); // the sheet of paper leaves
  await p.keyboard.press('Space'); eq((await state(p)).screen, 'play', 'then play'); await p.evaluate(() => { HO.debug.game.lives = 1; HO.debug.game.die('squash'); }); await wait(p, () => HO.debug.state.screen === 'result'); await p.click('#r-again'); eq((await state(p)).screen, 'play', 'trying again needs no trip');
});
for (const [view, name] of [[PHONE, 'upright'], [WIDE, 'on its side']]) test(`phone ${name}: a trip fits, and a tap skips it`, view, async (p) => {
  for (const [a, b] of [['kensington-market', 'toronto-islands'], ['cn-tower', 'dows-lake']]) { await p.evaluate(([a, b]) => HO.debug.trip(a, b), [a, b]); await p.waitForTimeout(700); eq(await barsFit(p), '', b + ' words fit'); }
  await p.evaluate(() => { HO.debug.travel.t = HO.debug.travel.trip.arrive - 0.05; }); await wait(p, () => !document.querySelector('#tv-stamp').hidden); await p.waitForTimeout(400); eq(await barsFit(p), '', 'stamp fits'); await p.evaluate(() => { HO.debug.speed = 0.01; HO.debug.trip('cn-tower', 'dows-lake'); }); await p.waitForTimeout(600);
  await p.touchscreen.tap(180, 200); await wait(p, () => HO.debug.state.screen === 'intro'); await p.evaluate(() => { HO.debug.speed = 1; }); await p.waitForTimeout(500); await p.touchscreen.tap(180, 200); eq((await state(p)).screen, 'play', 'play'); await p.waitForTimeout(400); eq((await state(p)).row, 0, 'those taps are not hops');
});
test('a key pressed while the paper still slides away skips the trip', DESK, async (p) => { // slow computers used to lose it
  await p.evaluate(() => { HO.debug.speed = 0.01; HO.debug.start('market-hall'); HO.debug.select('casa-loma'); document.querySelector('#b-go').click(); }); await wait(p, () => HO.debug.state.screen === 'travel'); await p.waitForTimeout(260); await p.keyboard.press('Space'); await wait(p, () => HO.debug.state.screen === 'intro');
});
test('every trip on the map draws', { viewport: { width: 480, height: 300 } }, async (p) => {
  const r = await p.evaluate(async () => {
    const T = HO.debug.travel, gfx = HO.debug.gfx, bad = []; HO.debug.world.frame = () => {}; const f = T.frame; T.frame = () => {}; T.say = () => {};
    for (let i = 0; i + 1 < HO.STAGES.length; i++) { const t = T.start(HO.STAGES[i], HO.STAGES[i + 1]); for (const at of [0.1, t.main.t0 + t.main.T / 2, t.time - 0.05]) { T.t = at; f(0.02, 1.6); if (gfx.stats.draws < 8) bad.push(`${t.to.id}: ${gfx.stats.draws} draws`); const p = T.frog, q = gfx.project(p[0], p[1] + 0.5, p[2]); if (!q || q[0] < 0.08 || q[0] > 0.92 || q[1] < 0.14 || q[1] > 0.86) bad.push(`${t.to.id} at ${at.toFixed(1)} s: the frog is out of the picture`); } if (gfx.gl && gfx.gl.getError()) bad.push(t.to.id + ' gl error'); await new Promise((r) => setTimeout(r)); }
    return bad;
  }); eq(r.join('; '), '', 'trips');
});
test('people who ask for less motion get a still map', Object.assign({ reducedMotion: 'reduce' }, DESK), async (p) => {
  await p.evaluate(() => HO.debug.trip('harbour-light', 'kensington-market')); await p.waitForTimeout(400); const eye = () => p.evaluate(() => HO.debug.travel.cam.eye.map((v) => v.toFixed(2)).join()); const a = await eye(); await p.waitForTimeout(1500); eq(await eye(), a, 'camera'); await wait(p, () => HO.debug.state.screen === 'intro');
});
test('four cities: the tabs and the left and right keys', DESK, async (p) => {
  await p.click('#b-play'); eq(await p.locator('#tabs button').allTextContents().then((a) => a.join()), 'Peterborough,Whitby,Toronto,Ottawa', 'tabs'); await p.keyboard.press('ArrowLeft'); eq(await p.locator('[data-city=ottawa]').getAttribute('aria-selected'), 'true', 'left goes round to Ottawa'); eq(await p.locator('#pl-name').textContent(), 'Dows Lake Tulips', 'first Ottawa stage');
  await p.keyboard.press('ArrowLeft'); eq(await p.locator('#pl-name').textContent(), 'Kensington Market', 'first Toronto stage'); await p.keyboard.press('ArrowRight'); eq(await p.locator('[data-city=ottawa]').getAttribute('aria-selected'), 'true', 'right comes back');
});
for (const id of ['casa-loma', 'cn-tower', 'rideau-locks', 'skateway']) test(`the new tricks work on the real page: ${id}`, DESK, async (p) => {
  await toPlay(p, id); ok(await p.evaluate(() => { HO.debug.speed = 3; return HO.debug.autopilot(); }), 'plan'); await wait(p, () => HO.debug.state.screen === 'result', null, 45000); const s = await state(p); eq(s.phase, 'won', 'phase'); eq(s.lost, 0, 'frogs lost'); eq(s.stars, 3, 'stars');
});
test('the full picture: glow, contact shadows and water mirrors draw', { viewport: { width: 420, height: 260 } }, async (p) => { // software drawing starts plain, so the address asks for it
  const g = await state(p); ok(g.fx === 2 && g.shadows, 'starts with everything');
  for (const [id, fx] of [['little-lake', 2], ['cn-tower', 2], ['lift-lock', 1]]) {
    const a = await p.evaluate(([id, fx]) => { const gfx = HO.debug.gfx; HO.debug.select(id); gfx.fx = Math.min(gfx.best, fx); gfx.shadows = true; HO.debug.world.frame(HO.debug.game, 0.016, innerWidth / innerHeight); const c = document.createElement('canvas'); c.width = c.height = 48; const x = c.getContext('2d'); x.drawImage(document.querySelector('#game'), 0, 0, 48, 48); const d = x.getImageData(0, 0, 48, 48).data, s = new Set(); for (let i = 0; i < d.length; i += 4) s.add((d[i] >> 4) * 256 + (d[i + 1] >> 4) * 16 + (d[i + 2] >> 4)); const r = [s.size, gfx.best, gfx.fx, gfx.gl ? gfx.gl.getError() : 0]; gfx.fx = 0; return r; }, [id, fx]);
    eq(a[1], 2, 'this browser can draw everything'); eq(a[2], fx, id + ' stayed at level ' + fx); ok(a[0] > 40, `${id} looks blank: ${a[0]} colours`); eq(a[3], 0, id + ' gl error');
  }
}); tests[tests.length - 1].query = '?detail=full';
test('losing five frogs, then trying again', DESK, async (p) => {
  await toPlay(p, 'riverview-zoo'); await p.evaluate(() => { HO.debug.game.lives = 1; HO.debug.game.phase = 'play'; HO.debug.game.die('squash'); }); await wait(p, () => HO.debug.state.screen === 'result'); eq(await p.locator('#r-title').textContent(), 'Out of frogs', 'title'); ok(!(await p.locator('#r-next').isVisible()), 'no next button'); eq((await state(p)).stars, 0, 'no stars');
  await p.click('#r-again'); const s = await state(p); eq(s.screen, 'play', 'again'); eq(s.lives, 5, 'frogs');
});
test('pause, settings and speed', DESK, async (p) => {
  await toPlay(p, 'little-lake'); await p.keyboard.press('Escape'); eq((await state(p)).overlay, '#o-pause', 'paused'); const f = await p.evaluate(() => HO.debug.game.f); await p.waitForTimeout(400); eq(await p.evaluate(() => HO.debug.game.f), f, 'the world waits');
  await p.click('#z-set'); await p.click('[data-v=easy]'); eq(await p.evaluate(() => HO.debug.game.speed), 0.75, 'speed'); await p.check('#v-pad'); await p.locator('#v-music').fill('0'); await p.click('#o-set [data-close]'); eq((await state(p)).overlay, '#o-pause', 'back to pause'); await p.keyboard.press('KeyP'); eq((await state(p)).overlay, null, 'resumed'); ok(await p.locator('#pad').isVisible(), 'arrow buttons');
  await p.reload(); eq(await p.evaluate(() => [HO.settings.speed, HO.settings.pad, HO.settings.music].join()), 'easy,true,0', 'kept after a reload');
});
test('frogs unlock with stars', DESK, async (p) => {
  await p.click('#b-play'); await p.click('[data-frog=soldier]'); ok(/8 stars/.test(await p.locator('#frogline').textContent()), 'says how many stars'); eq(await p.evaluate(() => HO.settings.frog), 'green', 'still green');
  await p.evaluate(() => { FF.Profile.updateGame('hop-ontario', (g) => { g.stages = {}; HO.STAGES.slice(0, 3).forEach((s) => { g.stages[s.id] = { stars: [1, 1, 1], score: 1, time: 1 }; }); }, {}); HO.debug.select('market-hall'); }); await p.click('[data-frog=soldier]'); eq(await p.evaluate(() => HO.settings.frog), 'soldier', 'unlocked');
  await p.evaluate(() => { FF.Profile.updateGame('hop-ontario', (g) => { HO.STAGES.slice(0, 18).forEach((s) => { g.stages[s.id] = { stars: [1, 1, 1], score: 1, time: 1 }; }); }, {}); HO.debug.select('market-hall'); }); for (const k of ['raccoon', 'guard']) { await p.click(`[data-frog=${k}]`); eq(await p.evaluate(() => HO.settings.frog), k, k + ' at 54 stars'); }
});
test('music plays every tune and settles into the light loop', DESK, async (p) => {
  await p.click('#b-play'); await wait(p, () => HO.debug.state.mode === 'buffer', null, 40000); eq((await state(p)).music, 'menu', 'menu tune'); const n = (await state(p)).nodes; await p.waitForTimeout(1000); ok((await state(p)).nodes - n < 12, 'no pile-up of sound nodes');
  await p.evaluate(() => { for (const k in HO.audio.SFX) HO.debug.audio.sfx(k, 1); }); const songs = await p.evaluate(() => { const out = []; for (const s of HO.STAGES) { HO.debug.audio.playMusic(s.song); out.push(HO.debug.audio.current === s.song || (HO.debug.audio.current && HO.debug.audio.current() === s.song)); } return out; }); ok(songs.every(Boolean), 'a stage has no tune');
});
test('phone: tap, swipe, and nothing off the screen', PHONE, async (p) => {
  eq(await fits(p, 44), '', 'title'); await p.tap('#b-play'); await p.waitForTimeout(200); eq(await fits(p, 44), '', 'stage list'); eq(await tabsFit(p), '', 'city names'); ok(await p.locator('#b-go').isVisible(), 'Hop in'); ok(await p.evaluate(() => { const a = document.querySelector('#frogs').getBoundingClientRect(), b = document.querySelector('#b-go').getBoundingClientRect(); return a.bottom <= b.top + 2; }), 'frogs are visible');
  await p.tap('#b-go'); await p.waitForTimeout(300); await p.touchscreen.tap(200, 300); eq((await state(p)).screen, 'play', 'tap skips the intro'); await p.waitForTimeout(600); eq((await state(p)).row, 0, 'that tap is not a hop'); await p.touchscreen.tap(200, 400); await wait(p, () => HO.debug.state.row === 1);
  const c = await p.context().newCDPSession(p), touch = (type, x, y) => c.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] }); await touch('touchStart', 200, 400); await touch('touchMove', 170, 402); await touch('touchMove', 150, 402); await touch('touchEnd'); await wait(p, () => HO.debug.state.x === 6);
  for (let i = 0; i < 6; i++) await p.touchscreen.tap(200, 700); eq(await p.evaluate(() => window.visualViewport.scale), 1, 'zoom'); eq(await p.evaluate(() => document.documentElement.scrollWidth), 390, 'page width'); await p.evaluate(() => document.querySelector('#b-pause').click()); eq(await fits(p, 44), '', 'pause'); await p.tap('#z-set'); eq(await fits(p, 44), '', 'settings');
});
test('phone on its side: arrow buttons and panels fit', WIDE, async (p) => {
  await p.evaluate(() => { HO.settings.pad = true; }); await p.tap('#b-play'); eq(await fits(p, 40), '', 'stage list'); eq(await tabsFit(p), '', 'city names'); await toPlay(p, 'market-hall'); eq(await fits(p, 40), '', 'play'); const big = await p.evaluate(() => [...document.querySelectorAll('#pad button')].every((b) => b.offsetWidth >= 56 && b.offsetHeight >= 56)); ok(big, 'pad buttons'); await p.tap('#pad .u'); await wait(p, () => HO.debug.state.row >= 1); await p.evaluate(() => HO.debug.select('market-hall')); await p.tap('#b-help'); eq(await fits(p, 40), '', 'how to play');
});
test('small phone: city names and frogs fit', { viewport: { width: 360, height: 640 }, hasTouch: true, isMobile: true }, async (p) => { await p.tap('#b-play'); await p.waitForTimeout(200); eq(await fits(p, 40), '', 'stage list'); eq(await tabsFit(p), '', 'city names'); eq(await p.locator('#frogs button').count(), 10, 'frogs'); });
test('a very slow computer gets less detail, and the frog still hops', DESK, async (p) => {
  await wait(p, () => HO.debug.state.quality <= 0.45 && !HO.debug.state.shadows, null, 15000); await toPlay(p, 'market-hall'); await p.keyboard.press('ArrowUp'); await wait(p, () => HO.debug.state.row === 1);
}); tests[tests.length - 1].init = () => { let last = 0; window.requestAnimationFrame = (f) => setTimeout(() => f(last = performance.now()), Math.max(4, 280 - (performance.now() - last))); };
test('an old browser gets a clear message', DESK, async (p) => { ok(await p.locator('#o-bad').isVisible(), 'message'); ok(/WebGL 2/.test(await p.locator('#bad-p').textContent()), 'reason'); }); tests[tests.length - 1].init = () => { HTMLCanvasElement.prototype.getContext = () => null; };

(async () => {
  await new Promise((r) => srv.listen(0, '127.0.0.1', r)); const url = `http://127.0.0.1:${srv.address().port}/hop-ontario/`, only = process.argv[2];
  const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const cut = /^(\d+)\/(\d+)$/.exec(only || ''), todo = tests.filter((t, i) => (cut ? i % +cut[2] === +cut[1] - 1 : !only || t.name.includes(only))), total = todo.length; let bad = 0;
  const worker = async () => { for (let t; (t = todo.shift());) {
    const t0 = Date.now(), errs = [], c = await b.newContext(t.view); await c.route((u) => u.hostname !== '127.0.0.1', (r) => r.abort()); if (t.init) await c.addInitScript(t.init);
    const p = await c.newPage(); p.setDefaultTimeout(20000); p.on('pageerror', (e) => errs.push(e.message)); p.on('console', (m) => { if (/Content Security Policy/i.test(m.text())) errs.push(m.text().slice(0, 200)); }); let fail = '';
    try { await p.goto(url + (t.query || '')); await t.fn(p); if (errs.length) fail = 'page error: ' + errs[0]; } catch (e) { fail = e.message + (errs.length ? '\n      page error: ' + errs[0] : ''); }
    if (fail) bad++; console.log(`  ${fail ? 'XX' : 'ok'}  ${t.name} (${((Date.now() - t0) / 1000).toFixed(1)} s)${fail ? '\n      ' + fail : ''}`); await c.close();
  } };
  await Promise.all(Array.from({ length: Math.min(4, Math.max(1, process.env.CI ? 2 : require('os').cpus().length)) }, worker)); await b.close(); srv.close(); console.log(bad ? `${bad} of ${total} failed` : `all ${total} passed`); process.exit(bad ? 1 : 0);
})();
