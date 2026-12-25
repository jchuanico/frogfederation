/* Hop Ontario: screens, controls, the game loop, and turning game events into sound and confetti. */
'use strict';
(function () {
  const { UP, DOWN, LEFT, RIGHT } = HO, $ = (s) => document.querySelector(s), S = HO.settings, ID = 'hop-ontario';
  const canvas = $('#game'), show = (id, on = true) => { $(id).hidden = !on; };
  const full = /[?&]detail=full/.test(location.search); // the full picture, however slow: for tests and pictures
  const gfx = (() => { try { return HO.GL.create(canvas, { full }); } catch (e) { console.error(e); return null; } })();
  if (!gfx) { show('#s-title', false); show('#o-bad'); return; }
  HO.plainModels = gfx.slowGpu;
  const world = HO.World(gfx), audio = HO.createAudio(), travel = HO.Travel(gfx, world), FROGS = HO.Models.FROGS;

  /* ---------------- saved progress ---------------- */
  const rec = () => { const g = FF.Profile.game(ID, { stages: {} }); if (!g.stages) g.stages = {}; return g; };
  const best = (id) => rec().stages[id] || { stars: [0, 0, 0], score: 0, time: 0 };
  const count = (a) => a.reduce((n, v) => n + (v ? 1 : 0), 0);
  const totalStars = () => HO.STAGES.reduce((n, s) => n + count(best(s.id).stars), 0);
  const unlocked = (k, n = totalStars()) => (FROGS[k].stars || 0) <= n;

  /* ---------------- canvas size, and less detail on slow machines ---------------- */
  let quality = 1, W = 1, H = 1;
  function resize() { W = window.innerWidth; H = window.innerHeight; const d = Math.min(2, window.devicePixelRatio || 1, Math.sqrt(4.6e6 / Math.max(1, W * H))) * quality; // never more than about 4.6 million dots
    const w = Math.max(1, Math.round(W * d)), h = Math.max(1, Math.round(H * d)); if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; } }
  window.addEventListener('resize', resize); resize();
  const detail = new HO.Detail(gfx.fx, gfx.shadows), watchSpeed = (ms) => { if (!full && detail.frame(ms)) { quality = detail.quality; gfx.fx = detail.fx; gfx.shadows = detail.shadows; resize(); } };
  // iOS Safari zooms on quick taps even with user-scalable=no
  const np = { passive: false };
  for (const e of ['gesturestart', 'gesturechange', 'dblclick']) document.addEventListener(e, (v) => v.preventDefault(), np);
  document.addEventListener('touchmove', (e) => { if (e.touches.length > 1) e.preventDefault(); }, np);
  let lastEnd = 0; document.addEventListener('touchend', (e) => { const n = Date.now(); if (n - lastEnd < 350 && !(e.target.closest && e.target.closest('input,button,a'))) e.preventDefault(); lastEnd = n; }, np);
  document.addEventListener('contextmenu', (e) => e.preventDefault());
  canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); $('#bad-t').textContent = 'The picture stopped'; $('#bad-p').textContent = 'Your device ran low on graphics memory. Load the page again to keep playing.'; show('#o-bad'); });

  /* ---------------- state ---------------- */
  let screen = 'title', stage = HO.stage(rec().last) || HO.STAGES[0], city = stage.city, game = new HO.Game({ stage: HO.stage('lift-lock') }), overlay = null, bot = null, shownFlies = 0, resultAt = 0, hinted = false;
  let taps = [], held = 0, speed = 1, sway = {};
  const setScreen = (name) => {
    screen = name; for (const k of ['title', 'select', 'travel', 'intro', 'result']) show('#s-' + k, k === name); show('#hud', name === 'play'); padShown(); held = 0; taps = [];
    world.panel = name === 'select' || (name === 'title' && W > H); world.showFrog = name !== 'select' && name !== 'title'; if (name !== 'play') ambience(null);
  };
  const padShown = () => show('#pad', S.pad && screen === 'play' && !overlay);
  const open = (id) => { overlay = id; show(id); padShown(); held = 0; const b = $(id + ' .btn'); if (b) b.focus({ preventScroll: true }); };
  const close = () => { if (overlay) show(overlay, false); overlay = under; under = null; if (overlay) show(overlay); padShown(); last = performance.now(); };
  let under = null; const openOver = (id) => { under = overlay; if (under) show(under, false); open(id); };

  /* ---------------- choosing a stage ---------------- */
  const starRow = (a) => a.map((v) => `<i class="st${v ? ' on' : ''}"></i>`).join('');
  const css = (t) => `rgb(${t.map((v) => Math.round(Math.pow(v, 0.8) * 255)).join(',')})`;
  function drawSelect() {
    const list = HO.STAGES.filter((s) => s.city === city), n = totalStars();
    $('#t-stars').textContent = `${n} of ${HO.STAGES.length * 3} stars`;
    $('#tabs').innerHTML = HO.CITIES.map((c) => `<button role="tab" aria-selected="${c.id === city}" data-city="${c.id}">${c.name}</button>`).join('');
    $('#cityline').textContent = HO.CITIES.find((c) => c.id === city).line;
    $('#stages').innerHTML = list.map((s) => `<li><button data-stage="${s.id}" aria-pressed="${s === stage}">${s.name}<span aria-label="${count(best(s.id).stars)} of 3 stars">${starRow(best(s.id).stars)}</span></button></li>`).join('');
    if (!FROGS[S.frog] || !unlocked(S.frog, n)) S.frog = 'green';
    const face = '<svg viewBox="0 0 34 26" aria-hidden="true"><path d="M3 15 8 6l5 3h8l5-3 5 9-6 9H9z" fill="#0003"/><circle cx="10" cy="8" r="5" fill="#fff"/><circle cx="24" cy="8" r="5" fill="#fff"/><circle cx="10.5" cy="8.5" r="2.4"/><circle cx="23.5" cy="8.5" r="2.4"/><path d="M11 18q6 4 12 0" fill="none" stroke="#12312b" stroke-width="2" stroke-linecap="round"/></svg>';
    $('#frogs').innerHTML = Object.keys(FROGS).map((k) => { const f = FROGS[k], ok = unlocked(k, n); return `<button data-frog="${k}" aria-pressed="${k === S.frog}" class="${ok ? '' : 'lock'}" aria-label="${f.name}${ok ? '' : `, locked, needs ${f.stars} stars`}" style="background:${css(f.tint)}">${ok ? face : f.stars + '★'}</button>`; }).join('');
    $('#frogline').textContent = FROGS[S.frog].name; world.frogStyle = S.frog;
    $('#pl-name').textContent = stage.name; $('#pl-where').textContent = stage.where; $('#pl-fact').textContent = stage.fact;
  }
  function pick(s) { stage = s; city = s.city; world.build(s); game = new HO.Game({ stage: s, offset: 300 }); world.view('orbit'); drawSelect(); }
  function toSelect() { under = null; if (overlay) { show(overlay, false); overlay = null; } bot = null; setScreen('select'); pick(stage); audio.playMusic('menu'); }
  $('#tabs').onclick = (e) => { const b = e.target.closest('[data-city]'); if (b) { audio.sfx('ui'); pick(HO.STAGES.find((s) => s.city === b.dataset.city)); } };
  $('#stages').onclick = (e) => { const b = e.target.closest('[data-stage]'); if (!b) return; const s = HO.stage(b.dataset.stage); if (s === stage) return go(); audio.sfx('ui'); pick(s); const q = $(`[data-stage="${s.id}"]`); if (q) q.focus({ preventScroll: true }); };
  $('#frogs').onclick = (e) => { const b = e.target.closest('[data-frog]'); if (!b) return; const k = b.dataset.frog; if (!unlocked(k)) { audio.sfx('bonk'); $('#frogline').textContent = `${FROGS[k].name}: get ${FROGS[k].stars} stars to unlock.`; return; } S.frog = k; HO.saveSettings(); audio.sfx('ribbit'); drawSelect(); };

  /* ---------------- playing ---------------- */
  const touch = matchMedia('(pointer: coarse)').matches;
  let wiping = false; // a sheet of paper slides over the picture, `fn` changes what is under it, and the sheet slides on
  function wipe(fn) { if (wiping) return; wiping = true; const w = $('#wipe'); w.className = 'in'; setTimeout(() => { fn(); requestAnimationFrame(() => requestAnimationFrame(() => { w.className = 'out'; setTimeout(() => { w.className = ''; wiping = false; }, 350); })); }, 300); }
  function start(skipIntro, from) {
    audio.init(); under = null; if (overlay) { show(overlay, false); overlay = null; } bot = null; world.build(stage); world.particles.length = 0; world.frogStyle = S.frog;
    game = new HO.Game({ stage, speed: HO.SPEEDS[S.speed] || 1, offset: 240 + Math.floor(Math.random() * 200) }); FF.Profile.updateGame(ID, (g) => { g.last = stage.id; g.played = (g.played || 0) + 1; }, { stages: {} });
    $('#in-where').textContent = stage.where; $('#in-name').textContent = stage.name; $('#in-tip').textContent = stage.tip; $('#in-skip').textContent = touch ? 'Tap to start' : 'Press any key to start';
    hinted = false; hud(true); if (from) return setOff(from);
    if (skipIntro) { setScreen('play'); world.view('play'); tune(); } else intro();
  }
  function tune() { audio.playMusic(stage.song); audio.sfx('go'); if (stage.id === 'harbour-light') setTimeout(() => audio.sfx('foghorn'), 700); }
  function intro() { setScreen('intro'); world.view('intro'); tune(); }

  /* ---------------- the trip on the map to the next stage ---------------- */
  const SETOFF = { bus: 'honk', car: 'honk', go: 'train', train: 'train', streetcar: 'streetcar', ferry: 'foghorn', tour: 'toot', plane: 'wings', sail: 'gust', bike: 'ding', skate: 'slide', canoe: 'paddle', horse: 'clop' }, AGAIN = { canoe: ['paddle', 0.75], horse: ['clop', 0.62], skate: ['slide', 0.5], streetcar: ['streetcar', 1.4], bike: ['ding', 1.6] }; // the sound of leaving, and one that repeats on the way
  let again = 0; const still = matchMedia('(prefers-reduced-motion: reduce)');
  function setOff(from) {
    const t = travel.start(from, stage, still.matches), far = !t.local; again = 0; since = performance.now(); hurry = false; audio.playMusic('travel'); setScreen('travel');
    $('#tv-from').textContent = far ? t.A.name : from.name; $('#tv-to').textContent = far ? t.B.name : stage.name; $('#tv-how').textContent = t.how; $('#tv-skip').textContent = touch ? 'Tap to skip' : 'Press any key to skip';
    show('#tv-stamp', false); $('#tv-city').textContent = t.B.name; $('#tv-region').textContent = t.B.region || ''; $('#tv-stamp').style.setProperty('--c', t.B.colour || '');
  }
  travel.say = (what) => {
    const t = travel.trip; if (what === 'hop' || what === 'land') audio.sfx(what); if (what === 'go' && SETOFF[t.by]) { audio.sfx(SETOFF[t.by]); again = travel.t + (AGAIN[t.by] || [0, 99])[1]; } if (what === 'pop') audio.sfx('popup');
    if (what === 'arrive') { audio.sfx('ribbit'); if (!t.local) { show('#tv-stamp'); audio.sfx('stamp'); shake(0.4); } }
  };
  const arrive = () => wipe(() => { travel.stop(); intro(); });
  let since = 0, hurry = false; const skip = () => { if (performance.now() - since > 250) hurry = true; }; // remembered, in case the paper is still sliding away. The wait is for double clicks on "Next stage"
  /** Start the chosen stage, with a trip on the map first when the frog comes from somewhere else. */
  const hopIn = (from) => (from && from !== stage ? (audio.init(), wipe(() => start(false, from))) : start());
  function go() { const l = HO.stage(rec().last); hopIn(l && l.city !== stage.city ? l : null); } // from the menu: only when it is in another city
  function beginPlay() { setScreen('play'); if (world.viewMode() !== 'play') world.view('play'); if (!rec().hopped) { hinted = true; $('#h-hint').textContent = touch ? 'Tap to hop. Swipe to turn.' : 'Hop with the arrow keys'; } show('#h-hint', hinted); }
  const fmt = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  const H0 = {}; const put = (id, v) => { if (H0[id] !== v) { H0[id] = v; $(id).innerHTML = v; } };
  function hud(force) {
    if (force) for (const k in H0) delete H0[k];
    put('#h-lives', Array.from({ length: HO.LIVES }, (_, i) => `<i class="dot${i < game.lives ? ' f' : ''}"></i>`).join('')); put('#h-flies', game.flies.map((_, i) => `<i class="dot y${i < game.flies.filter((y) => y.got).length ? ' f' : ''}"></i>`).join(''));
    const s = game.time / 60; put('#h-time', `${fmt(s)} / ${fmt(stage.par)}`); $('#h-time').classList.toggle('late', s > stage.par); put('#h-score', String(game.score)); $('#h-road b').style.bottom = `calc(${(game.pose().row / game.top) * 100}% - 8px)`;
  }
  let popAt = 0, popN = 0;
  function pop(text, x, y, z, big, colour) {
    popN = performance.now() - popAt < 450 ? popN + 1 : 0; popAt = performance.now();
    const p = gfx.project(x, y, z); if (!p) return; const e = document.createElement('span'); e.textContent = text; if (big) e.className = 'big'; if (colour) e.style.color = colour;
    e.style.left = HO.clamp(p[0] * 100, 12, 88) + '%'; e.style.top = HO.clamp(p[1] * 100 - popN * 7, 14, 88) + '%'; const box = $('#pops'); while (box.children.length > 6) box.firstChild.remove(); box.append(e); setTimeout(() => e.remove(), 950);
  }
  const shake = (v) => { if (S.shake) world.cam.shake = Math.max(world.cam.shake, v); };
  const OUCH = { squash: ['SPLAT!', 'SQUISH!', 'HONK!'], splash: ['SPLASH!', 'GLUB!'], swept: ['SWEPT AWAY!'], train: ['CHOO!', 'WHOOSH!'], wave: ['WIPEOUT!'], heron: ['GULP!'], fall: ['WAAAH!', 'LOOK OUT BELOW!'], stomp: ['STOMP!', 'CRUNCH!'] };
  const START = { raccoon: 'chatter', spiderling: 'chatter', guards: 'drumroll', knight: 'clank', streetcar: 'streetcar' }; // what you hear when a waiting lane sets off
  let steered = false; const windRow = () => { const r = game.frog.row; for (let d = 0; d < 7; d++) for (const q of [r + d, r - d]) if (stage.rows[q] && stage.rows[q].wind) return q; return -99; }; // the windy row nearest the frog
  const near = (row, d = 9) => Math.abs(row - game.frog.row) <= d;
  function events() {
    for (const e of game.events) {
      const [x, y, z] = world.frogPos(), col = FROGS[world.frogStyle].tint;
      switch (e.type) {
        case 'hop': audio.sfx('hop'); world.puff('dust', x, y, z, 4); if (hinted) { hinted = false; show('#h-hint', false); FF.Profile.updateGame(ID, (g) => { g.hopped = 1; }, { stages: {} }); } break;
        case 'land': world.landed(); audio.sfx('land'); if (e.tunnel) { world.puff('spark', x, y, z, 12); } if (e.launch) { audio.sfx('checkpoint'); shake(0.5); world.puff('dust', x, y, z, 16); } break;
        case 'float': world.landed(); audio.sfx(e.kind === 'gondola' ? 'clank' : /log|raft|canoe|tour|tug|sail|kayak|ferry|gate|pedal/.test(e.kind) ? 'wood' : 'plop'); if (e.kind === 'pedal' && !steered) { steered = true; pop('Left and right to pedal!', x, y + 1.2, z); } break;
        case 'bonk': audio.sfx(e.why === 'gate' ? 'gate' : 'bonk'); if (e.why === 'gate') pop('Wait for it!', x, y + 1, z); if (e.why === 'doors') pop('Wait for the doors!', x, y + 1, z); break;
        case 'fly': audio.sfx('fly', e.n); world.puff('spark', x, y + 0.3, z, 22); pop(e.n === game.flies.length ? 'All 3 flies!' : '+100', x, y + 1, z, false, '#ffd84d'); break;
        case 'checkpoint': if (!e.first) { audio.sfx('checkpoint'); world.puff('spark', x, y, z, 10, [0.5, 1, 0.5]); } break;
        case 'close': audio.sfx(stage.rows[e.row].items[0].kind === 'geese' ? 'squawk' : 'close'); pop('Close one! +25', x, y + 1, z, false, '#ff9f8f'); break;
        case 'die': {
          const w = OUCH[e.how]; pop(w[(Math.random() * w.length) | 0], e.x - 7, y + 0.9, -e.row, true, e.how === 'splash' || e.how === 'swept' || e.how === 'wave' ? '#8fe3ff' : '#ffd84d'); shake(e.how === 'splash' ? 0.35 : e.how === 'fall' ? 0.1 : 0.9);
          if (e.how === 'splash' || e.how === 'swept') { audio.sfx('splash'); world.puff('splash', e.x - 7, world.rowY(e.row), -e.row, 34); } else if (e.how === 'fall') audio.sfx('fall'); else { audio.sfx(e.how === 'heron' ? 'peck' : e.how === 'squash' || e.how === 'stomp' ? 'squash' : 'zoom'); world.puff('paper', e.x - 7, world.rowY(e.row), -e.row, 26, col); }
          if (navigator.vibrate) try { navigator.vibrate(60); } catch (q) { /* not allowed */ } if (e.left === 1) audio.setTempo(1.07); break; }
        case 'respawn': audio.sfx('ribbit'); break;
        case 'bong': audio.sfx('bong'); audio.sfx('brakes'); pop('BONG!', x, y + 2, z - 2, true); break;
        case 'red': if (stage.rows.some((d, r) => d.light === e.group && near(r, 4))) audio.sfx('brakes'); break;
        case 'trainwarn': if (near(e.row, 6)) audio.sfx(e.kind === 'wave' ? 'foam' : e.kind === 'mini' ? 'toot' : e.kind === 'metro' ? 'chime' : 'crossing'); break;
        case 'train': if (near(e.row, 7)) { audio.sfx(e.kind === 'wave' ? 'wave' : e.kind === 'mini' ? 'minitrain' : 'train'); if (e.kind !== 'mini' && e.kind !== 'metro' && near(e.row, 4)) shake(e.kind === 'wave' ? 0.4 : 0.6); } break;
        case 'heronwarn': if (near(e.row, 3)) audio.sfx('squawk'); break;
        case 'heron': if (near(e.row, 3)) { audio.sfx('wood'); world.puff('dust', e.col - 7, 0, -e.row, 12, [0.8, 0.7, 0.5]); } break;
        case 'rumble': if (near(e.row, 6)) audio.sfx('rumble'); break;
        case 'burst': world.burst(e.row, e.col); if (near(e.row, 8)) { audio.sfx('burst'); shake(0.5); } break;
        case 'launch': audio.sfx('launch'); pop('WHOOSH!', x, y + 2, z, true, '#8fe3ff'); break;
        case 'go': if (START[e.kind] && near(e.row, 4)) audio.sfx(START[e.kind]); break;
        case 'doors': if (near(e.row, 4)) audio.sfx('doors'); break;
        case 'chime': if (near(e.row, 3)) audio.sfx('chime'); break;
        case 'tunnel': audio.sfx('tunnel'); break;
        case 'slide': audio.sfx('slide'); break;
        case 'pedal': audio.sfx('paddle'); break;
        case 'windwarn': if (near(windRow(), 6)) { audio.sfx('whistleup'); if (stage.rows[game.frog.row].wind) pop(e.dir > 0 ? 'Wind! →' : '← Wind!', x, y + 1.4, z, false, '#bfeaff'); } break;
        case 'wind': if (near(windRow(), 6)) audio.sfx('gust'); break;
        case 'gust': audio.sfx('slide'); break;
        case 'feetwarn': if (near(e.row, 3)) audio.sfx('creak'); break;
        case 'stomp': if (near(e.row, 4)) { audio.sfx('stomp'); shake(near(e.row, 2) ? 0.4 : 0.2); for (const c of e.cols) world.puff('dust', c - 7, world.rowY(e.row), -e.row, 7, [0.75, 0.62, 0.6]); } break;
        case 'win': won(); break;
        case 'over': lost(); break;
      }
    }
    game.events.length = 0;
  }
  function won() {
    const secs = game.time / 60, before = totalStars(), old = best(stage.id); world.view('win'); audio.stopMusic(); audio.playMusic('win'); resultAt = performance.now() + 1500; ambience(null); show('#pad', false);
    if (!demo) { FF.Profile.updateGame(ID, (g) => { g.stages = g.stages || {}; const p = g.stages[stage.id] || { stars: [0, 0, 0], score: 0, time: 0 }; g.stages[stage.id] = { stars: p.stars.map((v, i) => (v || game.stars[i] ? 1 : 0)), score: Math.max(p.score, game.score), time: p.time ? Math.min(p.time, secs) : secs }; g.wins = (g.wins || 0) + 1; }, { stages: {} }); }
    const after = totalStars(), got = Object.keys(FROGS).find((k) => FROGS[k].stars > before && FROGS[k].stars <= after);
    $('#r-title').textContent = 'Home safe!'; $('#r-sub').textContent = stage.name; $('#r-stars').innerHTML = ['Got home', 'All 3 flies', `Under ${fmt(stage.par)}`].map((t, i) => `<div><i class="st${game.stars[i] ? ' on' : ''}" style="animation-delay:${0.25 + i * 0.35}s"></i>${t}</div>`).join('');
    $('#r-table').innerHTML = `<dt>Time</dt><dd>${secs.toFixed(1)} s</dd><dt>Time bonus</dt><dd>${game.timeBonus}</dd><dt>Frogs left</dt><dd>${game.lives} × 100</dd><dt class="sum">Score</dt><dd class="sum">${game.score}</dd>${old.score ? `<dt>Your best</dt><dd>${Math.max(old.score, game.score)}</dd>` : ''}`;
    show('#r-unlock', !!got); if (got) $('#r-unlock').textContent = `New frog: ${FROGS[got].name}! Pick it on the stage screen.`; $('#r-fact').textContent = stage.fact; show('#r-table', true); show('#r-stars', true); const i = HO.STAGES.indexOf(stage); show('#r-next', i < HO.STAGES.length - 1); $('#r-again').className = 'btn alt';
  }
  function lost() { resultAt = performance.now() + 300; audio.stopMusic(); audio.playMusic('over'); FF.Profile.updateGame(ID, (g) => { g.losses = (g.losses || 0) + 1; }, { stages: {} }); $('#r-title').textContent = 'Out of frogs'; $('#r-sub').textContent = `You got to row ${game.maxRow} of ${game.top}. ${stage.tip}`; show('#r-table', false); show('#r-stars', false); show('#r-unlock', false); $('#r-fact').textContent = S.speed === 'easy' ? '' : 'Too fast? You can slow the traffic down in Settings.'; show('#r-next', false); $('#r-again').className = 'btn big'; }
  function results() { resultAt = 0; const w = game.phase === 'won'; setScreen('result'); if (w) { world.view('win'); game.stars.forEach((s, i) => { if (s) setTimeout(() => { if (screen === 'result') { audio.sfx('star', i); const [x, y, z] = world.frogPos(); world.puff('confetti', x, y, z, 30); } }, 300 + i * 350); }); } const b = w && !$('#r-next').hidden ? $('#r-next') : $('#r-again'); b.focus({ preventScroll: true }); }

  // traffic hum and river rush that follow the frog
  let lifted = true;
  function ambience(on) {
    if (!on) { for (const k in sway) sway[k].stop(0.3); sway = {}; return; }
    if (!audio.ready) return; if (!sway.traffic) { sway.traffic = audio.loop('traffic'); sway.river = audio.loop('river'); sway.motor = audio.loop('motor'); sway.wind = audio.loop('wind'); }
    let road = 0, wet = 0; const r = game.frog.row; for (let i = Math.max(0, r - 3); i <= Math.min(game.top, r + 4); i++) { const d = stage.rows[i], n = 1 / (1 + Math.abs(i - r)); if (d.t === 'road' && ['asphalt', 'snowroad', 'tramway'].includes(d.look)) road += n * Math.min(1.6, d.v / 4) * game.fac[i]; if (d.t === 'water') wet += n; }
    const L = stage.lock, m = L && Math.abs(r - L.row - 1) < 4 ? game.chamber(0) : 0; sway.traffic.set({ g: Math.min(0.13, road * 0.06), filter: 260 + road * 120 }); sway.river.set({ g: Math.min(0.09, wet * 0.035) }); sway.motor.set({ g: m > 0.01 && m < 0.99 ? 0.05 : 0.0001, f: 48 + m * 14 });
    if (L && L.kind === 'elevator') { const c = game.chamber(0), rest = c === 0 || c === 1; if (rest && !lifted && Math.abs(r - L.row - 1) < 4) audio.sfx('ding'); lifted = rest; }
    const up = L && L.kind === 'elevator' && r > L.row + 2, wd = game.wind(); sway.wind.set({ g: up ? (wd && wd.on ? 0.16 : 0.035) : 0.0001, filter: wd && wd.on ? 900 : 480 });
  }

  /* ---------------- controls ---------------- */
  const KEYS = { ArrowUp: UP, KeyW: UP, Space: UP, ArrowDown: DOWN, KeyS: DOWN, ArrowLeft: LEFT, KeyA: LEFT, ArrowRight: RIGHT, KeyD: RIGHT };
  const tap = (b) => { if (taps.length < 3) taps.push(b); };
  addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return; audio.init(); const k = KEYS[e.code];
    if (overlay) { if (e.code === 'Escape' || e.code === 'KeyP') { if (overlay !== '#o-bad') close(); e.preventDefault(); } return; }
    if (screen === 'travel') { if (!e.repeat && !/^(Shift|Tab)/.test(e.code)) { skip(); e.preventDefault(); } return; }
    if (screen === 'intro') { if (!e.repeat && !/^(Shift|Tab)/.test(e.code)) { beginPlay(); e.preventDefault(); } return; }
    if (screen === 'play') { if (e.code === 'Escape' || e.code === 'KeyP') { pause(); e.preventDefault(); return; } if (k) { e.preventDefault(); if (!e.repeat) { tap(k); held |= k; } } return; }
    if (screen === 'select' && k && !['Space', 'KeyW', 'KeyA', 'KeyS', 'KeyD'].includes(e.code)) { e.preventDefault(); const l = HO.STAGES.filter((s) => s.city === city), i = l.indexOf(stage); audio.sfx('ui'); if (k === UP || k === DOWN) pick(l[(i + (k === DOWN ? 1 : l.length - 1)) % l.length]); else { const o = HO.CITIES.findIndex((c) => c.id === city); const c = HO.CITIES[(o + (k === RIGHT ? 1 : HO.CITIES.length - 1)) % HO.CITIES.length].id; pick(HO.STAGES.filter((s) => s.city === c)[i] || stage); } $('#b-go').focus({ preventScroll: true }); }
  });
  addEventListener('keyup', (e) => { const k = KEYS[e.code]; if (k) held &= ~k; });
  addEventListener('blur', () => { held = 0; });
  let g0 = null;
  canvas.addEventListener('pointerdown', (e) => { audio.init(); if (screen === 'play' && !overlay) { g0 = { id: e.pointerId, x: e.clientX, y: e.clientY, used: false }; try { canvas.setPointerCapture(e.pointerId); } catch (q) { /* gone */ } } });
  canvas.addEventListener('pointermove', (e) => { if (!g0 || g0.id !== e.pointerId || screen !== 'play') return; const dx = e.clientX - g0.x, dy = e.clientY - g0.y, far = g0.used ? 46 : 24; if (Math.max(Math.abs(dx), Math.abs(dy)) < far) return; tap(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? RIGHT : LEFT) : dy > 0 ? DOWN : UP); g0.x = e.clientX; g0.y = e.clientY; g0.used = true; });
  const lift = (e) => { if (!g0 || g0.id !== e.pointerId) return; if (!g0.used && e.type === 'pointerup' && screen === 'play') tap(UP); g0 = null; }; canvas.addEventListener('pointerup', lift); canvas.addEventListener('pointercancel', lift);
  document.addEventListener('pointerdown', (e) => { if (screen === 'travel') { e.stopPropagation(); audio.init(); skip(); } else if (screen === 'intro' && !e.target.closest('button')) { e.stopPropagation(); audio.init(); beginPlay(); } }, true); // stopped here, so the tap that skips the intro is not also a hop
  for (const b of document.querySelectorAll('#pad button')) { const k = +b.dataset.k, up = () => { held &= ~k; b.classList.remove('on'); }; b.addEventListener('pointerdown', (e) => { e.preventDefault(); audio.init(); tap(k); held |= k; b.classList.add('on'); try { b.setPointerCapture(e.pointerId); } catch (q) { /* gone */ } }); b.addEventListener('pointerup', up); b.addEventListener('pointercancel', up); b.addEventListener('lostpointercapture', up); }

  /* ---------------- buttons ---------------- */
  const pause = () => { if (screen === 'play' && !overlay && game.phase !== 'won') { ambience(null); open('#o-pause'); } };
  const on = (id, fn) => { $(id).onclick = () => { audio.init(); audio.sfx('ui'); fn(); }; };
  on('#b-play', toSelect); on('#b-go', go); on('#b-help', () => open('#o-help')); on('#b-set', () => openSet()); on('#z-go', close); on('#z-again', () => start(true)); on('#z-map', toSelect); on('#z-set', () => openSet()); on('#r-map', toSelect); on('#r-again', () => start(true)); on('#r-next', () => { if (wiping) return; const from = stage; stage = HO.STAGES[HO.STAGES.indexOf(stage) + 1]; city = stage.city; hopIn(from); });
  $('#b-pause').addEventListener('pointerdown', (e) => { e.preventDefault(); pause(); }); $('#b-pause').onclick = pause;
  for (const b of document.querySelectorAll('[data-close]')) b.onclick = () => { audio.sfx('ui'); close(); };
  function openSet() { $('#v-music').value = S.music; $('#v-sfx').value = S.sfx; $('#v-pad').checked = S.pad; $('#v-shake').checked = S.shake; seg(); overlay ? openOver('#o-set') : open('#o-set'); }
  const seg = () => { for (const b of document.querySelectorAll('#v-speed button')) b.setAttribute('aria-pressed', b.dataset.v === S.speed); };
  for (const k of ['music', 'sfx']) $('#v-' + k).oninput = (e) => { S[k] = +e.target.value; HO.saveSettings(); audio.applyVolumes(); };
  for (const k of ['pad', 'shake']) $('#v-' + k).onchange = (e) => { S[k] = e.target.checked; HO.saveSettings(); };
  $('#v-speed').onclick = (e) => { const b = e.target.closest('button'); if (!b) return; S.speed = b.dataset.v; HO.saveSettings(); seg(); audio.sfx('ui'); if (screen === 'play') game.speed = HO.SPEEDS[S.speed]; };
  document.addEventListener('visibilitychange', () => { if (document.hidden) { pause(); audio.suspend(); } else { audio.resume(); last = performance.now(); } });

  /* ---------------- the loop ---------------- */
  let last = performance.now(), acc = 0, demo = false, lastBit = 0;
  const STEP = 1000 / 60;
  function input() { if (bot) return bot.bits(game); if (taps.length) { if (lastBit && taps[0] === lastBit) { lastBit = 0; return 0; } return (lastBit = taps.shift()); } return (lastBit = held); }
  function frame(now) {
    requestAnimationFrame(frame);
    const ms = Math.max(0, now - last); last = now; // the first frame can carry a time from just before `last`
    const paused = !!overlay && screen === 'play';
    if (!paused) {
      acc = Math.min(acc + ms * speed, STEP * Math.max(6, 6 * speed));
      while (acc >= STEP) {
        acc -= STEP;
        if (screen === 'play') { game.step(input()); if (game.events.length) events(); if (screen !== 'play') break; } else if (screen !== 'result' && screen !== 'travel') { game.moveWorld(); for (const e of game.events) if (e.type === 'burst') world.burst(e.row, e.col); game.events.length = 0; }
      }
    } else acc = 0;
    if (screen === 'play') { hud(); if (!paused) ambience(true); if (resultAt && now >= resultAt) results(); }
    if (screen === 'intro' && world.viewMode() === 'play') beginPlay();
    if (!document.hidden && screen !== 'travel') watchSpeed(ms); // before drawing: changing the canvas size wipes it
    if (screen === 'travel') { travel.frame(Math.min(0.25, ms / 1000) * speed, W / H); const q = AGAIN[travel.trip.by], m = travel.trip.main; if (q && travel.t > again && travel.t < m.t0 + m.T - 0.2 && travel.t > m.t0) { again = travel.t + q[1]; audio.sfx(q[0]); } if (travel.done || hurry) arrive(); return; }
    world.frame(game, paused ? 0 : Math.min(0.25, ms / 1000), W / H);
  }
  world.onBang = () => { if (screen === 'play' || screen === 'result' || screen === 'intro') audio.sfx('boom'); };
  world.build(HO.stage('lift-lock')); world.view('orbit'); setScreen('title');
  requestAnimationFrame(frame);

  /** For tests and curious people: HO.debug.start('lift-lock'); HO.debug.autopilot(); */
  HO.debug = {
    get state() { return { screen, overlay, stage: stage.id, phase: game.phase, row: game.frog.row, x: game.frog.x, lives: game.lives, lost: game.lost, flies: game.flies.filter((y) => y.got).length, score: game.score, time: game.time / 60, stars: totalStars(), quality, fx: gfx.fx, shadows: gfx.shadows, draws: gfx.stats.draws, music: audio.current, mode: audio.musicMode(), nodes: audio.stats.created }; },
    get game() { return game; }, world, gfx, audio, travel, trip(from, to) { stage = HO.stage(to); city = stage.city; start(false, HO.stage(from)); }, start(id, skip = true) { stage = HO.stage(id); city = stage.city; start(skip); if (skip) beginPlay(); }, select(id) { stage = HO.stage(id); city = stage.city; toSelect(); },
    autopilot() { const s = HO.Bot.solve(game); if (s.ok) bot = new HO.Bot.Player(s.actions); return s.ok; }, set speed(v) { speed = v; }, get speed() { return speed; },
  };
})();
