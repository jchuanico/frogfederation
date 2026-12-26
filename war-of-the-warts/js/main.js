/* War of the Warts: screens, the clock, saved stars, and passing what happens in the game on to picture, sound and display. */
'use strict';
(function () {
  const WW = globalThis.WW, $ = (s) => document.querySelector(s), S = WW.settings, ID = 'war-of-the-warts', body = document.body, canvas = $('#game'), { min, max, round, floor } = Math;
  const query = new URLSearchParams(location.search), full = query.get('detail') === 'full'; // the full picture, however slow: for tests and pictures
  const gfx = (() => { try { return WW.GL.create(canvas, { full }); } catch (e) { console.error(e); return null; } })();
  if (!gfx) { $('#s-title').hidden = true; $('#o-bad').hidden = false; return; }
  if (query.has('fx')) gfx.fx = +query.get('fx'); WW.lowModels = !full && gfx.fx < 2;
  const stage = new WW.Stage(gfx), sound = WW.createSound(), calm = matchMedia('(prefers-reduced-motion: reduce)'), fmt = (n) => round(n).toLocaleString('en-CA');

  /* ---------------- saved progress ---------------- */
  const rec = () => { const g = FF.Profile.game(ID, { missions: {} }); if (!g.missions) g.missions = {}; return g; }, best = (id) => rec().missions[id] || { stars: [0, 0, 0], score: 0 };
  const count = (a) => a.reduce((n, v) => n + (v ? 1 : 0), 0), open1 = (i) => !i || !!best(WW.MISSIONS[i - 1].id).stars[0], starRow = (a) => `<span class="stars" role="img" aria-label="${count(a)} of ${a.length} stars">${a.map((v) => `<i class="${v ? 'on' : ''}"></i>`).join('')}</span>`;

  /* ---------------- the canvas, and less detail on slow machines ---------------- */
  let quality = 1; const detail = new WW.Detail(gfx.fx);
  function resize() { const w0 = innerWidth, h0 = innerHeight, d = min(gfx.fx > 1 ? 1.5 : 1.25, devicePixelRatio || 1, Math.sqrt((gfx.fx > 1 ? 2.6e6 : 1.3e6) / max(1, w0 * h0))) * quality, w = max(1, round(w0 * d)), h = max(1, round(h0 * d)); if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; drawn = false; } }
  addEventListener('resize', () => resize()); let drawn = false; resize();
  const np = { passive: false }; for (const e of ['gesturestart', 'gesturechange', 'dblclick']) document.addEventListener(e, (v) => v.preventDefault(), np); // iOS zooms on quick taps even with user-scalable=no
  document.addEventListener('touchmove', (e) => { if (e.touches.length > 1 || !(e.target.closest && e.target.closest('#missions,#card,.box,#s-result'))) e.preventDefault(); }, np); let lastEnd = 0; document.addEventListener('touchend', (e) => { const n = Date.now(); if (n - lastEnd < 350 && !(e.target.closest && e.target.closest('input,button,a'))) e.preventDefault(); lastEnd = n; }, np);
  document.addEventListener('contextmenu', (e) => e.preventDefault());
  canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); $('#bad-t').textContent = 'The picture stopped'; $('#bad-p').textContent = 'Your device ran low on graphics memory. Load the page again to keep playing.'; $('#o-bad').hidden = false; dead = true; });

  /* ---------------- screens ---------------- */
  let screen = 'title', overlay = null, under = null, mission = WW.MISSIONS[0], players = 1, game = null, demo = null, bot = null, run = 0, loading = Promise.resolve(), dead = false, freeze = 0, acc = 0, last = performance.now(), overT = 0;
  const poster = (() => { const [a, b] = document.querySelectorAll('#poster i'); let on = a, now = ''; return (id) => { if (now === id) return; now = id; const to = on === a ? b : a, im = new Image(); im.onload = im.onerror = () => { if (now !== id) return; to.style.backgroundImage = `url(img/${id}.webp)`; to.classList.add('on'); on.classList.remove('on'); on = to; }; im.src = `img/${id}.webp`; }; })();
  const show = (name) => { screen = name; body.dataset.screen = name; for (const k of ['title', 'select', 'load', 'result', 'end']) $('#s-' + k).hidden = k !== name; $('#hud').hidden = name !== 'play'; canvas.classList.toggle('on', name === 'play' || name === 'result' || (name === 'title' && !!demo)); cursor(); };
  const cursor = () => body.classList.toggle('menu', !!overlay);
  const openBox = (id) => { if (overlay) { under = overlay; $(overlay).hidden = true; } overlay = id; $(id).hidden = false; input.clear(); cursor(); const b = $(id + ' .btn'); if (b) b.focus({ preventScroll: true }); };
  const closeBox = () => { if (overlay) $(overlay).hidden = true; overlay = under; under = null; if (overlay) { $(overlay).hidden = false; $(overlay + ' .btn').focus({ preventScroll: true }); } input.clear(); cursor(); acc = 0; }, closeAll = () => { under = null; closeBox(); };
  const playing = () => screen === 'play' && !overlay && !!game;

  /* ---------------- what to press, for what you hold ---------------- */
  const WORDS = {
    mouse: { fire: 'Hold the left button to fire', guard: 'Hold the right button to raise your bubble', crate: 'Shoot the supply fly to open it', bomb: 'Press G to throw a bomb', reload: 'Press R to reload, and R again on the green mark for stronger shots', fury: 'Fury: press F' },
    keys: { fire: 'Aim with the arrow keys. Hold Space to fire', guard: 'Hold Shift to raise your bubble', crate: 'Shoot the supply fly to open it', bomb: 'Press G to throw a bomb', reload: 'Press R to reload, and R again on the green mark for stronger shots', fury: 'Fury: press F' },
    touch: { fire: 'Slide your thumb anywhere to aim. Hold Fire to shoot', guard: 'Hold Bubble to block', crate: 'Shoot the supply fly to open it', bomb: 'Tap Bomb to throw one', reload: 'Tap Reload, then again on the green mark for stronger shots', fury: 'Fury!' },
    pad: { fire: 'Aim with the stick. Hold A or the right trigger to fire', guard: 'Hold the left trigger to raise your bubble', crate: 'Shoot the supply fly to open it', bomb: 'Press B to throw a bomb', reload: 'Press X to reload, and X again on the green mark for stronger shots', fury: 'Fury: press Y' },
  };
  const LIST = { mouse: [['Move', 'aim'], ['Left button', 'fire'], ['Right button or Shift', 'bubble'], ['R', 'reload'], ['G', 'bomb'], ['F', 'fury']], keys: [['Arrow keys', 'aim'], ['Space', 'fire'], ['Shift', 'bubble'], ['R', 'reload'], ['G', 'bomb'], ['F', 'fury']], touch: [['Slide your thumb', 'aim'], ['Fire', 'hold to shoot'], ['Bubble', 'hold to block'], ['Bomb', 'when it gets busy'], ['Fury', 'when it glows']], pad: [['Stick', 'aim'], ['A or right trigger', 'fire'], ['Left trigger', 'bubble'], ['X', 'reload'], ['B', 'bomb'], ['Y', 'fury']] };
  const input = WW.Input({ playing, pause: () => { if (playing() && !game.out && !game.done) { sound.play('ui'); openBox('#o-pause'); } else if (overlay === '#o-pause' || overlay === '#o-set') closeBox(); }, menu: (k) => { const L = [...document.querySelectorAll('button,a,input')].filter((b) => b.offsetParent && !b.disabled && (!overlay || b.closest(overlay))), i = L.indexOf(document.activeElement); if (k === 'a') (i >= 0 ? L[i] : L.find((b) => b.classList.contains('big')) || L[0])?.click(); else if (k === 'b') { if (overlay && overlay !== '#o-cont') closeBox(); } else L[(i + (k === 'down' ? 1 : -1) + L.length) % L.length]?.focus(); }, device: (d) => { body.classList.toggle('touch', d === 'touch'); keyList(); } });
  const hud = WW.Hud({ furyText: (i) => (i && !(input.P[1].stick) ? 'Fury: press F' : WORDS[i ? 'pad' : input.device].fury) });
  function keyList() { $('#l-keys').innerHTML = (players > 1 ? [['Player 1', 'mouse or touch'], ['Player 2', 'arrow keys, Space to fire, Shift for the bubble, or a game controller']] : LIST[input.device]).map(([a, b]) => `<li><b>${a}</b> ${b}</li>`).join(''); $('#keys').innerHTML = LIST[input.device === 'touch' ? 'touch' : 'mouse'].map(([a, b]) => `<dt>${a}</dt><dd>${b[0].toUpperCase() + b.slice(1)}</dd>`).join(''); }
  body.classList.toggle('touch', input.device === 'touch'); keyList();

  /* ---------------- choosing ---------------- */
  function drawSelect() {
    const all = WW.MISSIONS.reduce((n, m) => n + count(best(m.id).stars), 0); $('#t-stars').textContent = `${all} of ${WW.MISSIONS.length * 3} stars`;
    $('#missions').innerHTML = WW.MISSIONS.map((m, i) => `<li><button data-m="${i}" aria-pressed="${m === mission}" ${open1(i) ? '' : 'disabled'}><em>${i + 1}</em><b>${open1(i) ? m.name : 'Locked'}</b><small>${open1(i) ? m.place : 'Win mission ' + i + ' first'}</small>${open1(i) ? starRow(best(m.id).stars) : ''}</button></li>`).join('');
    const b = best(mission.id); $('#c-place').textContent = mission.place; $('#c-name').textContent = mission.name; $('#c-brief').innerHTML = mission.brief.map((t) => `<p>${t}</p>`).join(''); $('#c-best').textContent = b.score ? `Your best: ${fmt(b.score)}. Third star at ${fmt(mission.par)}.` : `Boss: ${WW.KINDS[mission.boss].name}`;
    $('#g-level').innerHTML = Object.entries(WW.LEVELS).map(([k, l]) => `<button data-l="${k}" aria-pressed="${k === S.level}">${l.name}</button>`).join(''); for (const q of $('#g-players').children) q.setAttribute('aria-pressed', +q.dataset.n === players); poster(mission.id);
  }
  function toSelect() { run++; closeAll(); game = null; sound.quiet(); show('select'); drawSelect(); sound.song('menu'); }
  $('#missions').onclick = (e) => { const b = e.target.closest('[data-m]'); if (!b) return; const m = WW.MISSIONS[+b.dataset.m]; if (m === mission) return go(); sound.play('ui'); mission = m; drawSelect(); $(`[data-m="${b.dataset.m}"]`).focus({ preventScroll: true }); };
  $('#g-level').onclick = (e) => { const b = e.target.closest('[data-l]'); if (b) { S.level = b.dataset.l; WW.saveSettings(); sound.play('ui'); drawSelect(); $(`[data-l="${S.level}"]`).focus(); } }; $('#g-players').onclick = (e) => { const b = e.target.closest('[data-n]'); if (b) { players = +b.dataset.n; sound.play('ui'); drawSelect(); keyList(); } };

  /* ---------------- getting a mission ready ---------------- */
  /** Draws one crowded moment before the start, so the first shot does not wait for the graphics chip. */
  function warm(def) { const w = new WW.Game(def.id, { seed: 5 }); for (const [i, k] of stage.kinds(def).filter((q) => stage.bodies[q] && !WW.KINDS[q].boss).slice(0, 3).entries()) { const m = w.enter({ kind: k, x: i * 4 - 4, z: 14, y: 1, f: 'ride', how: 'run' }); m.st = 'idle'; m.x = i * 4 - 4; m.z = 12; if (i === 1) { m.guard = 50; m.guardMax = 100; } } stage.reset(); for (let i = 0; i < 4; i++) { w.step([{ fire: true, guard: i > 2 }]); for (const e of w.events) stage.on(e, w); w.events.length = 0; } resize(); stage.draw(w, 1 / 60); gfx.gl.finish(); stage.reset(); }
  async function load(def, tell, token, kinds) { const before = loading; let done; loading = new Promise((r) => { done = r; }); await before; try { if (token !== run) return false; return (await stage.load(def, tell, () => token !== run, kinds)) && token === run; } finally { done(); } }
  async function start(o = {}) {
    const token = ++run, def = mission, t0 = performance.now(); sound.init(); closeAll(); demo = null; game = null; sound.quiet(); show('load'); poster(def.id); $('#l-place').textContent = def.place; $('#l-name').textContent = def.name; $('#l-brief').innerHTML = def.brief.map((t) => `<p>${t}</p>`).join(''); keyList(); sound.song('menu');
    const part = [0, 0], bar = (i) => (v) => { part[i] = v; if (token === run) $('#l-bar i').style.transform = `scaleX(${(part[0] * 0.75 + part[1] * 0.2).toFixed(3)})`; }; bar(0)(0); const voices = sound.load(bar(1)); if (!(await load(def, bar(0), token))) return; await voices; if (token !== run) return; await new Promise((r) => setTimeout(r)); warm(def); $('#l-bar i').style.transform = 'none'; const left = (o.quick ? 0 : 2600) - (performance.now() - t0); if (left > 0) await new Promise((r) => setTimeout(r, left)); if (token !== run) return;
    game = new WW.Game(def.id, { level: S.level, seed: o.seed || 1 + floor(Math.random() * 1e6), players, assist: S.assist, touch: input.device === 'touch' }); input.players = players; input.clear(); input.centre(); stage.reset(); hud.reset(game); acc = 0; freeze = 0; overT = 0; detail.fresh(); show('play'); sound.play('go', { v: 0.7 }); FF.Profile.updateGame(ID, (g) => { g.played = (g.played || 0) + 1; }, { missions: {} });
  }
  const go = () => { start(); };
  stage.bang = (p, final) => { if (game) sound.at(final ? 'bigblast' : 'blast', p, game, { v: final ? 1 : 0.7, big: final ? 200 : 60, gap: 0.12, must: final }); };

  /* ---------------- behind the title the game plays by itself ---------------- */
  const FEW = ['nibbler', 'spitter', 'skeeter', 'bloater', 'shellback'];
  async function attract() { if (calm.matches || gfx.fx < 1) return; const token = run, def = WW.MISSIONS[0]; if (!(await load(def, () => {}, token, FEW)) || screen !== 'title') return; warm(def); newDemo(); canvas.classList.add('on'); sound.load(); }
  function newDemo() { demo = new WW.Game('first-night', { seed: 1 + floor(Math.random() * 999), level: 'easy' }); bot = new WW.Bot({ skill: 0.8, seed: 4 }); while (demo.beat < 1) demo.step([{}]); demo.events.length = 0; stage.reset(); }

  /* ---------------- things that happen ---------------- */
  const shake = (v) => { if (navigator.vibrate && input.device === 'touch') try { navigator.vibrate(v); } catch (e) { /* not allowed */ } };
  function tell(e) {
    stage.on(e, game); sound.on(e, game); hud.on(e, game);
    if (e.type === 'tip') hud.tip(WORDS[input.device][e.tip], e.tip); if (e.type === 'hurt') shake(40); if ((e.type === 'pop' && e.m.K.big) || e.type === 'guardbreak') freeze = 3; if (e.type === 'stagger' || e.type === 'partoff') freeze = 6; if (e.type === 'out') overT = 0.0001; if (e.type === 'win') { overT = 0.0001; }
  }
  function step(n) {
    for (; n > 0 && playing(); n--) {
      if (freeze > 0) { freeze--; continue; } const film = game.boss && game.boss.st === 'intro', b = game.players.map((_, i) => (bot && WW.debug.auto ? bot.play(game) : input.read(i, game))); if (film) for (const q of b) q.fire = q.bomb = q.guard = false; game.step(b); for (const e of game.events) tell(e); game.events.length = 0;
      if (overT) { overT += 1 / 60; if (game.out && overT > 1) { overT = 0; askContinue(); } else if (game.done && overT > 1.4) { overT = 0; if (mission.ending && game.done === 'win') ending(); else result(); } }
    }
  }
  let timer = 0; function askContinue() { let n = 9; $('#k-num').textContent = n; openBox('#o-cont'); clearInterval(timer); timer = setInterval(() => { if (overlay !== '#o-cont' || !game) return clearInterval(timer); if (--n < 0) { clearInterval(timer); giveUp(); } else { $('#k-num').textContent = n; sound.play('beat', { v: 0.7, echo: 0 }); } }, 1000); }
  function giveUp() { closeAll(); if (game) { game.done = 'lose'; game.out = false; result(); } }
  $('#b-cont').onclick = () => { clearInterval(timer); closeAll(); game.carryOn(); for (const e of game.events) tell(e); game.events.length = 0; overT = 0; }; $('#b-give').onclick = () => { clearInterval(timer); giveUp(); };

  /* ---------------- the end of a mission ---------------- */
  function result() {
    const win = game.done === 'win', stars = game.stars(), score = game.players.reduce((n, p) => n + p.score, 0), was = best(mission.id), i = WW.MISSIONS.indexOf(mission), P = game.players, sum = (f) => P.reduce((n, p) => n + f(p), 0), medals = {}; for (const p of P) for (const k in p.medals || {}) medals[k] = (medals[k] || 0) + p.medals[k];
    FF.Profile.updateGame(ID, (g) => { g.missions = g.missions || {}; g.missions[mission.id] = { stars: was.stars.map((v, k) => (v || stars[k] ? 1 : 0)), score: win ? max(was.score, score) : was.score }; if (win) g.wins++; else g.losses++; }, { missions: {} });
    sound.quiet(); if (win) { sound.song('win'); setTimeout(() => { if (screen === 'result') sound.song('menu'); }, 9000); } else sound.song('hush');
    $('#r-where').textContent = mission.place; $('#r-title').textContent = win ? mission.name + ' won' : 'They got through'; $('#r-stars').innerHTML = [`${WW.KINDS[mission.boss].name} popped`, 'No continues', `${fmt(mission.par * (P.length > 1 ? 1.4 : 1))} points`].map((t, k) => `<li class="${stars[k] ? 'on' : ''}" style="animation-delay:${0.3 + k * 0.35}s">${starRow([stars[k]])} ${t}</li>`).join(''); stars.forEach((v, k) => { if (v) setTimeout(() => sound.play('star', { v: 0.7, rate: 1 + k * 0.12, vary: 0 }), 300 + k * 350); });
    $('#r-stats').innerHTML = [['Score', fmt(score) + (win && score > was.score && was.score ? ' (best yet)' : '')], ['Monsters', fmt(sum((p) => p.pops))], ['Hits', round(min(1, sum((p) => p.hits) / max(1, sum((p) => p.shots))) * 100) + '%'], ['Longest combo', fmt(max(...P.map((p) => p.best)))], ['Medals', fmt(Object.values(medals).reduce((a, b) => a + b, 0))]].concat(P.length > 1 ? P.map((p, k) => ['Player ' + (k + 1), fmt(p.score)]) : []).map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('');
    const next = WW.MISSIONS[i + 1]; $('#b-next').hidden = !(win && next); show('result'); ($('#b-next').hidden ? $('#b-replay') : $('#b-next')).focus({ preventScroll: true });
  }
  let page = 0; function ending() { page = 0; sound.quiet(); sound.song('menu'); poster('ending'); show('end'); endPage(); } const endPage = () => { const t = $('#e-text'); t.textContent = mission.ending[page]; t.style.animation = 'none'; void t.offsetWidth; t.style.animation = 'in .7s both'; $('#b-end').focus({ preventScroll: true }); };
  $('#b-end').onclick = () => { sound.play('ui'); if (++page < mission.ending.length) endPage(); else result(); };

  /* ---------------- buttons ---------------- */
  const on = (id, f) => { $(id).onclick = () => { sound.init(); sound.play('ui'); f(); }; };
  on('#b-play', () => { const i = WW.MISSIONS.findIndex((m, k) => open1(k) && !best(m.id).stars[0]); mission = WW.MISSIONS[i < 0 ? 0 : i]; toSelect(); }); on('#b-title', () => { run++; game = null; sound.quiet(); show('title'); poster('title'); if (!demo) attract(); }); on('#b-go', go); on('#b-resume', closeBox); on('#b-again', go); on('#b-quit', toSelect); on('#b-list', toSelect); on('#b-replay', go); on('#b-next', () => { mission = WW.MISSIONS[WW.MISSIONS.indexOf(mission) + 1]; toSelect(); }); $('#b-pause').onclick = () => { if (playing() && !game.out && !game.done) { sound.play('ui'); openBox('#o-pause'); } };
  const sets = () => { keyList(); $('#r-music').value = S.music; $('#r-sfx').value = S.sfx; $('#r-aim').value = S.aim; $('#r-shake').checked = S.shake; $('#r-assist').checked = S.assist; openBox('#o-set'); }; on('#b-set', sets); on('#b-set2', sets); on('#b-done', closeBox);
  for (const k of ['music', 'sfx']) $('#r-' + k).oninput = (e) => { S[k] = +e.target.value; WW.saveSettings(); sound.apply(); if (k === 'sfx') sound.play('rifle', { v: 0.6, gap: 0.12 }); }; $('#r-aim').oninput = (e) => { S.aim = +e.target.value; WW.saveSettings(); }; for (const k of ['shake', 'assist']) $('#r-' + k).onchange = (e) => { S[k] = e.target.checked; WW.saveSettings(); };
  document.addEventListener('visibilitychange', () => { if (document.hidden) { if (playing() && !game.out && !game.done) openBox('#o-pause'); sound.suspend(); } else { sound.resume(); last = performance.now(); } }); addEventListener('blur', () => { if (playing() && !game.out && !game.done && !WW.debug.stay) openBox('#o-pause'); });

  /* ---------------- the clock ---------------- */
  function frame(now) {
    if (dead) return; requestAnimationFrame(frame); const ms = now - last; last = now; if (document.hidden || WW.debug.still) return; input.poll();
    const live = screen === 'play' ? game : screen === 'result' ? game : screen === 'title' ? demo : null; if (!live) { sound.frame(null, min(0.1, ms / 1000)); return; }
    if (!full && !query.has('fx') && !overlay && detail.frame(ms)) { quality = detail.quality; gfx.fx = detail.fx; resize(); }
    acc += Math.abs(ms - 1000 / 60) < 2.6 ? 1 : min(ms, 120) * 0.06; let n = floor(acc + 1e-3); acc = max(0, acc - n); n = min(n, 6); // one step for every picture on a 60 Hz screen
    if (screen === 'play') { step(n); if (!game || screen !== 'play') return; hud.frame(game, n / 60, input.P, innerWidth / innerHeight); }
    else if (n) { if (live === demo) { for (let i = 0; i < n; i++) { demo.step([bot.play(demo)]); for (const e of demo.events) stage.on(e, demo); demo.events.length = 0; } if (demo.beat > 7 || demo.out) newDemo(); } else { game.step([]); game.events.length = 0; } }
    sound.frame(screen === 'play' ? game : null, n / 60 || ms / 1000, stage.scene); if (overlay && drawn) return; if (n || !drawn) { stage.draw(live === demo ? demo : game, n / 60); drawn = true; }
  }
  WW.debug = { stage, sound, input, hud, gfx, detail, auto: false, still: false, stay: false, start(id, o = {}) { mission = WW.MISSIONS.find((m) => m.id === id); if (o.level) S.level = o.level; players = o.players || 1; bot = new WW.Bot({ skill: o.skill || 0.7, seed: 3 }); this.auto = !!o.auto; return start({ quick: true, seed: o.seed || 3 }); }, get game() { return game; }, get demo() { return demo; }, get screen() { return screen; }, get overlay() { return overlay; }, step, draw: (dt = 1 / 60) => { hud.frame(game, dt, input.P, innerWidth / innerHeight); stage.draw(game, dt); }, finish: (how = 'win') => { closeAll(); game.done = how; result(); }, ending: () => { closeAll(); mission = WW.MISSIONS[4]; game.done = 'win'; ending(); }, toSelect };
  show('title'); poster('title'); requestAnimationFrame(frame); attract();
})();
