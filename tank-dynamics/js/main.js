/* Tank Dynamics — screens, buttons, the clock, and passing what happens in the rules on to picture (world.js), sound
 * (sound.js, audio.js) and display (hud.js). Battles: campaign, against the computer, local party, rated match. */
'use strict';
(function (TD) {
  const WW = window.WW, B = TD.BITS, $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)], { min, max, round, abs, floor, random, hypot } = Math;
  const canvas = $('#game'), paper = $('#hud'), ink = paper.getContext('2d'), ui = $('#ui'), body = document.body, params = new URLSearchParams(location.search), ID = 'tank-dynamics';
  const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0, calmDown = matchMedia('(prefers-reduced-motion: reduce)').matches, esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const A = TD.Audio || { init() {}, playMusic() {}, stopMusic() {}, sfx() {}, loop: () => ({ set() {}, stop() {} }), applyVolumes() {}, setTempo() {}, musicMode: () => 'none', stats: { created: 0 }, suspend() {}, resume() {} }, S = TD.createSound(A);
  const full = params.get('detail') === 'full', gfx = (() => { try { return WW.GL.create(canvas, { full }); } catch (e) { console.error(e); return null; } })();
  if (params.has('fx') && gfx) gfx.fx = +params.get('fx');
  body.classList.toggle('touch', isTouch); TD.touch = isTouch;

  /* ---------------- size: everything over the picture is measured in HUD units, 720 high on a wide screen ---------------- */
  const L = { w: 1280, h: 720, s: 1, pad: 0, dpr: 1 }, safe = document.createElement('div'); safe.id = 'safe'; body.append(safe);
  let quality = 1, turned = false; const detail = gfx ? new WW.Detail(gfx.fx) : null;
  function resize() {
    const w = innerWidth, h = innerHeight, s = min(w / 1280, h / 720), st = getComputedStyle(safe); L.s = s; L.w = w / s; L.h = h / s; L.pad = max(parseFloat(st.paddingLeft) || 0, parseFloat(st.paddingRight) || 0) / s; L.dpr = min(devicePixelRatio || 1, isTouch ? 1.75 : 2);
    ui.style.width = L.w + 'px'; ui.style.height = L.h + 'px'; ui.style.transform = `scale(${s})`; ui.style.setProperty('--pad', L.pad + 'px'); paper.width = round(w * L.dpr); paper.height = round(h * L.dpr); $('#rotate').hidden = !(isTouch && h > w) || turned;
    if (gfx) { const d = min(gfx.fx > 1 ? 1.5 : 1.25, devicePixelRatio || 1, Math.sqrt((gfx.fx > 1 ? 2.6e6 : 1.3e6) / max(1, w * h))) * quality, a = max(1, round(w * d)), b = max(1, round(h * d)); if (canvas.width !== a || canvas.height !== b) { canvas.width = a; canvas.height = b; } }
  }
  $('#rotate-dismiss').onclick = () => { turned = true; resize(); }; addEventListener('resize', resize); addEventListener('orientationchange', () => setTimeout(resize, 200));
  // iOS zooms on quick taps even with user-scalable=no: block it, and snap back if it happens anyway
  const np = { passive: false }; for (const e of ['gesturestart', 'gesturechange', 'dblclick']) document.addEventListener(e, (v) => v.preventDefault(), np);
  document.addEventListener('touchmove', (e) => { if (e.touches.length > 1 || (e.scale && e.scale !== 1)) e.preventDefault(); }, np); let lastEnd = 0; document.addEventListener('touchend', (e) => { const n = Date.now(); if (n - lastEnd < 400 && !(e.target.closest && e.target.closest('input'))) e.preventDefault(); lastEnd = n; }, np);
  const vmeta = $('meta[name=viewport]'), VIEWPORT = vmeta.content; if (window.visualViewport) visualViewport.addEventListener('resize', () => { if (abs(visualViewport.scale - 1) > 0.01) { vmeta.content = VIEWPORT + ', minimum-scale=1'; setTimeout(() => { vmeta.content = VIEWPORT; resize(); }, 60); } resize(); });
  document.addEventListener('contextmenu', (e) => e.preventDefault()); resize();
  if (!gfx) { for (const s of $$('.screen')) s.hidden = true; $('#o-bad').hidden = false; return; }
  let dead = false; canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); dead = true; $('#bad-t').textContent = 'The picture stopped'; $('#bad-p').textContent = 'Your device ran low on graphics memory. Load the page again to keep playing.'; $('#o-bad').hidden = false; });
  const store = new TD.Store(gfx);

  /* ---------------- the player's record ---------------- */
  const Profile = window.FF && FF.Profile, START = { rating: TD.Elo.START, history: [], favorite: 'froggo', campaign: {}, level: 'normal' };
  // records from the first version of the game have no campaign yet, so gaps are filled in
  const fill = (r) => { for (const k in START) if (r[k] === undefined) r[k] = typeof START[k] === 'object' ? (Array.isArray(START[k]) ? [] : {}) : START[k]; return r; }, alone = fill({ wins: 0, losses: 0, played: 0 }), rec = () => fill(Profile ? Profile.game(ID, START) : alone), save = (fn) => { if (Profile) Profile.updateGame(ID, (g) => fn(fill(g)), START); else fn(alone); }, me = () => (Profile ? Profile.get() : { id: 'guest', name: 'Player' });
  const tabNonce = random().toString(36).slice(2, 8), stars = (c, b) => rec().campaign[c + '-' + b] || 0, open = (c, b) => (!c && !b) || stars(b ? c : c - 1, b ? b - 1 : 2) > 0, allStars = () => Object.values(rec().campaign).reduce((a, v) => a + v, 0), row = (n, of = 3) => `<span class="stars" role="img" aria-label="${n} of ${of} stars">${Array.from({ length: of }, (_, i) => `<i class="${i < n ? 'on' : ''}"></i>`).join('')}</span>`;
  function drawHome() { const p = me(), r = rec(); $('#p-name').textContent = p.name; $('#p-rating').textContent = r.rating; $('#p-title').textContent = TD.Elo.title(r.rating); $('#p-stats').textContent = `${r.wins} wins, ${r.losses} losses`; $('#p-avatar').src = `art/${r.favorite}.webp`; const n = allStars(); $('#home-camp').textContent = n ? `${n} of 45 stars` : 'Stop Professor Snapjaw and his giant machines'; }
  $('#p-rename').onclick = () => { const f = $('#name-in'); f.value = me().name; overlay('name', true); f.focus(); f.select(); };
  $('#name-form').onsubmit = (e) => { e.preventDefault(); const n = $('#name-in').value.trim(); if (n && Profile) Profile.rename(n); overlay('name', false); $('#name-in').blur(); drawHome(); };

  /* ---------------- screens ---------------- */
  let screen = 'title', battle = null, run = 0, paused = false;
  function show(id) { screen = id; body.dataset.screen = id; for (const s of $$('.screen')) s.hidden = s.id !== 's-' + id; if (id === 'home') { drawHome(); A.playMusic('menu'); } if (id === 'camp') { drawCamp(); A.playMusic('menu'); } if (id === 'select') wantShowroom(); }
  function overlay(id, on) { $('#o-' + id).hidden = !on; if (id === 'settings' && on) { $('#set-music').value = TD.settings.music; $('#set-sfx').value = TD.settings.sfx; $('#set-shake').checked = TD.settings.shake; $('#set-guide').checked = TD.settings.aimGuide; } }
  let toastT = 0; function toast(msg, ms = 2800) { $('#toast').textContent = msg; overlay('toast', true); clearTimeout(toastT); toastT = setTimeout(() => overlay('toast', false), ms); }
  document.addEventListener('click', (e) => {
    const el = e.target.closest && e.target.closest('button, a'); if (!el) return; S.init(); if (el.matches('button') && el.id !== 'btn-start') A.sfx(el.hasAttribute('data-back') ? 'back' : 'click');
    const go = el.dataset.go; if (go === 'howto' || go === 'settings') overlay(go, true); else if (go === 'camp') show('camp'); else if (go) startSetup(go); if (el.hasAttribute('data-close')) el.closest('.overlay').hidden = true; if (el.hasAttribute('data-back')) back();
  });
  function back() { if (screen === 'select' && setup.picks.length) { setup.picks.pop(); drawSelect(); } else show(screen === 'select' && setup.mode === 'camp' ? 'camp' : 'home'); }
  $('#btn-start').onclick = () => { S.init(); A.sfx('start'); goFull(); show('home'); };
  let tried = false; function goFull() { if (!isTouch || tried) return; tried = true; const el = document.documentElement; try { const p = el.requestFullscreen ? el.requestFullscreen({ navigationUI: 'hide' }) : el.webkitRequestFullscreen && el.webkitRequestFullscreen(); if (p && p.then) p.then(() => window.screen.orientation && window.screen.orientation.lock && window.screen.orientation.lock('landscape').catch(() => {})).catch(() => {}); } catch (e) { /* iPhones cannot */ } }
  for (const id of ['music', 'sfx', 'shake', 'guide']) $('#set-' + id).addEventListener('input', () => { TD.settings.music = +$('#set-music').value; TD.settings.sfx = +$('#set-sfx').value; TD.settings.shake = $('#set-shake').checked; TD.settings.aimGuide = $('#set-guide').checked; TD.saveSettings(); A.applyVolumes(); S.apply(); if (id === 'sfx') S.play('blast', { v: 0.6, gap: 0.3 }); });

  /* ---------------- the campaign map ---------------- */
  function drawCamp() {
    const r = rec(); let first = null; TD.CAMPAIGN.forEach((c, i) => c.battles.forEach((b, j) => { if (!first && open(i, j) && !stars(i, j)) first = i + '-' + j; })); $('#camp-stars').textContent = `${allStars()} of 45 stars`; for (const b of $$('[data-level]')) b.classList.toggle('on', b.dataset.level === r.level); for (const b of $$('[data-crew]')) b.classList.toggle('on', +b.dataset.crew === setup.crew);
    $('#places').innerHTML = TD.CAMPAIGN.map((c, i) => `<article class="place ${open(i, 0) ? '' : 'shut'}"><div class="pic" style="background-image:url(art/place_${c.map}.webp)"><img src="art/${c.boss}.webp" alt=""></div><h3>${c.name}</h3><div class="list">${c.battles.map((b, j) => { const ok = open(i, j); return `<button class="fight ${b.boss ? 'boss' : ''} ${first === i + '-' + j ? 'next' : ''}" data-c="${i}" data-b="${j}" ${ok ? '' : 'disabled'}><b>${ok ? b.name : 'Locked'}</b>${ok ? row(stars(i, j)) : ''}</button>`; }).join('')}</div></article>`).join('');
  }
  $('#s-camp').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.level) { save((g) => { g.level = b.dataset.level; }); drawCamp(); } if (b.dataset.crew) { setup.crew = +b.dataset.crew; drawCamp(); } if (b.dataset.c) { setup.c = +b.dataset.c; setup.b = +b.dataset.b; startSetup('camp'); } });

  /* ---------------- choosing a tank ---------------- */
  const setup = { mode: 'cpu', diff: 'normal', size: '1v1', players: 2, teams: 'ffa', map: 'random', picks: [], sel: 0, crew: 1, c: 0, b: 0 }, many = () => (setup.mode === 'party' ? setup.players : setup.mode === 'camp' ? setup.crew : 1);
  TD.TANKS.forEach((t, i) => { const b = document.createElement('button'); b.className = 'tcard'; b.innerHTML = `<img src="art/${t.id}.webp" alt=""><b>${t.name}</b><small>${t.role}</small><span class="taken" hidden></span>`; b.onclick = () => pick(i); $('#tank-grid').append(b); });
  for (const m of TD.MAPS) { const b = document.createElement('button'); b.dataset.map = m.id; b.textContent = m.name; $('#opt-map').append(b); }
  $('#sel-options').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b || b.id === 'btn-ready') return; for (const k of ['diff', 'size', 'players', 'teams', 'map']) if (b.dataset[k] != null) { setup[k] = k === 'players' ? +b.dataset[k] : b.dataset[k]; for (const x of b.parentElement.querySelectorAll(`[data-${k}]`)) x.classList.toggle('on', x === b); if (k === 'players') setup.picks.length = 0; drawSelect(); } });
  function pick(i) { setup.sel = i; A.sfx('voice_' + TD.TANKS[i].id); if (room && room.ready) { const f = room.R.fxOf(i); f.happy = 1.8; } drawSelect(); }
  function startSetup(mode) {
    setup.mode = mode; setup.picks = []; setup.sel = max(0, TD.TANKS.findIndex((t) => t.id === rec().favorite)); $('#opt-diff').hidden = $('#opt-size').hidden = mode !== 'cpu'; $('#opt-players').hidden = mode !== 'party'; $('#opt-map').hidden = mode === 'quick' || mode === 'camp';
    $('#btn-ready').textContent = mode === 'quick' ? 'Find a match' : 'Ready!'; $('#sel-title').textContent = mode === 'camp' ? TD.CAMPAIGN[setup.c].battles[setup.b].name : mode === 'quick' ? 'Rated Match' : mode === 'cpu' ? 'Vs Computer' : 'Local Party'; show('select'); drawSelect();
  }
  function drawSelect() {
    const t = TD.TANKS[setup.sel], bar = (n, v) => `<span>${n}</span><i style="--v:${round(TD.clamp(v, 0.08, 1) * 100)}%"></i>`; $$('.tcard').forEach((c, i) => { c.classList.toggle('on', i === setup.sel); const who = setup.picks.indexOf(TD.TANKS[i].id), k = c.querySelector('.taken'); k.hidden = who < 0; k.textContent = 'P' + (who + 1); }); $('#d-name').textContent = t.name; $('#d-tag').textContent = t.tagline;
    const vals = [['Health', (t.hp - 850) / 300], ['Armour', t.armor / 0.14], ['Speed', (t.speed - 1.4) / 1.4], ['Fuel', (t.fuel - 7) / 9], ['Aim range', (t.aimMax - t.aimMin) / 85]], st = $('#d-stats'); if (!st.children.length) st.innerHTML = vals.map(([n, v]) => bar(n, v)).join(''); else st.querySelectorAll('i').forEach((e, i) => e.style.setProperty('--v', round(TD.clamp(vals[i][1], 0.08, 1) * 100) + '%'));
    $('#d-weapons').innerHTML = t.weapons.map((w, i) => `<li class="${i === 2 ? 'ss' : ''}"><b>${i === 2 ? 'Super' : i + 1}: ${w.name}</b>${w.desc}</li>`).join(''); const who = $('#sel-who'), n = many(); who.textContent = n > 1 ? `Player ${setup.picks.length + 1}, pick!` : ''; who.style.background = TD.TEAM_COLORS[setup.mode === 'camp' ? 0 : setup.picks.length % 4];
 fitDetail();
  }
  /** The words must fit in their box, also while the page still shows the device's own, wider letters. */
  const fitDetail = () => { const d = $('.detail'); d.classList.remove('tight', 'tighter'); for (const c of ['tight', 'tighter']) if (d.scrollHeight > d.clientHeight + 1) d.classList.add(c); };
  if (document.fonts) document.fonts.addEventListener('loadingdone', fitDetail);
  const pickMap = () => (setup.map === 'random' ? TD.MAPS[floor(random() * TD.MAPS.length)].id : setup.map), DROPS = { crates: true, weather: true };
  $('#btn-ready').onclick = () => {
    const tank = TD.TANKS[setup.sel].id; if (!setup.picks.length) save((g) => { g.favorite = tank; }); if (setup.mode === 'quick') return startMatchmaking(tank); setup.picks.push(tank); if (setup.picks.length < many()) { drawSelect(); return; } const picks = setup.picks.splice(0);
    if (setup.mode === 'camp') return startBattle(campConfig(setup.c, setup.b, picks)); if (setup.mode === 'cpu') return startBattle(cpuConfig(tank, setup.diff, setup.size, false));
    startBattle({ mode: 'party', map: pickMap(), extras: DROPS, players: picks.map((tk, i) => ({ tank: tk, team: setup.teams === 'teams' ? i % 2 : i, name: 'Player ' + (i + 1), kind: 'local' })) });
  };
  function campConfig(c, b, picks) { const o = TD.campaignMatch(c, b, picks, rec().level, picks.length > 1 ? [] : [me().name]); return { ...o, mode: 'camp', c, b, picks, brief: TD.CAMPAIGN[c].battles[b].brief }; }
  function cpuConfig(tank, diff, size, rated) {
    const o = TD.TANKS.map((t) => t.id).filter((id) => id !== tank).sort(() => random() - 0.5), foe = (id, team) => ({ tank: id, team, name: TD.tankById(id).name, kind: 'cpu', level: diff }), players = [{ tank, team: 0, name: me().name, kind: 'local' }]; if (size === '2v2') players.push(foe(o[0], 1), foe(o[1], 0), foe(o[2], 1)); else if (size === 'ffa3') players.push(foe(o[0], 1), foe(o[1], 2)); else players.push(foe(o[0], 1)); return { mode: 'cpu', map: pickMap(), players, rated, diff, extras: rated ? {} : DROPS };
  }

  /* ---------------- rated match: another tab of this browser, or the computer ---------------- */
  let mm = null, hub = null, mmTank = null, mmTimer = 0, pending = null;
  function startMatchmaking(tank) {
    mmTank = tank; const p = me(); hub = hub || TD.defaultHub(); const who = { id: p.id + ':' + tabNonce, name: p.name, rating: rec().rating, tank }; mm = new TD.Matchmaker(hub, who); show('mm'); A.playMusic('lobby'); $('#mm-cpu').hidden = false; $('#mm-status').textContent = 'Finding an opponent…'; $('#mm-where').textContent = hub instanceof TD.Net.WebSocketHub ? 'Looking online.' : 'For now this finds players in other tabs of this browser. Playing friends far away comes later.';
    const upd = () => { if (!mm || mm.state !== 'seeking') return; const w = round(mm.window()); $('#mm-detail').textContent = `Players rated ${who.rating - w}–${who.rating + w}, ${floor(mm.waited())} seconds`; }; mm.onUpdate = upd; upd(); mmTimer = setInterval(upd, 500);
    mm.onMatch = (info) => {
      clearInterval(mmTimer); A.sfx('found'); $('#mm-status').textContent = `Found ${info.opponent.name}!`; $('#mm-detail').textContent = `Rating ${info.opponent.rating}, connecting…`; $('#mm-cpu').hidden = true; const session = pending = new TD.Session(hub, info, who), giveUp = setTimeout(() => { if (pending === session) { session.close(false); pending = null; toast('Could not connect to that player. Looking again.'); startMatchmaking(tank); } }, 8000);
      const go = () => { clearTimeout(giveUp); pending = null; const opp = session.remote.hello, players = []; players[info.slot] = { tank, team: info.slot, name: who.name, kind: 'local' }; players[1 - info.slot] = { tank: opp.tank || info.opponent.tank, team: 1 - info.slot, name: opp.name || info.opponent.name, kind: 'remote' }; startBattle({ mode: 'online', map: info.map, seed: info.seed, players, rated: true, session, opponentRating: info.opponent.rating }); }; if (session.ready) go(); else session.onReady = go;
    }; mm.start(); upd();
  }
  function stopMatchmaking() { if (mm) mm.stop(); mm = null; clearInterval(mmTimer); if (pending) { pending.close(); pending = null; } }
  $('#mm-cancel').onclick = () => { stopMatchmaking(); show('home'); }; $('#mm-cpu').onclick = () => { stopMatchmaking(); const r = rec().rating; startBattle(cpuConfig(mmTank, r < 950 ? 'easy' : r < 1200 ? 'normal' : 'hard', '1v1', true)); };

  /* ---------------- keys, buttons, fingers, a game controller ---------------- */
  const KEYS = { ArrowLeft: B.LEFT, KeyA: B.LEFT, ArrowRight: B.RIGHT, KeyD: B.RIGHT, ArrowUp: B.UP, KeyW: B.UP, ArrowDown: B.DOWN, KeyS: B.DOWN, Space: B.FIRE, Digit1: B.W1, Digit2: B.W2, Digit3: B.W3, Numpad1: B.W1, Numpad2: B.W2, Numpad3: B.W3, KeyQ: B.SKIP };
  let held = 0, lastRead = 0, keyed = false; const taps = []; const down = new Map(), MOVE = B.LEFT | B.RIGHT | B.UP | B.DOWN | B.FIRE;
  const recount = () => { held = 0; for (const b of down.values()) held = b & B.W3 ? (held & ~B.W3) | b : held | b; }, tap = (b) => { if (taps.length > 12) return; if (lastRead & b || taps.some((t) => t.b === b)) taps.push({ b, off: true }); taps.push({ b }); },
    press = (k, b) => { if (!down.has(k)) { down.set(k, b); tap(b); if (b & MOVE && battle) battle.R.lookBack(); } recount(); }, release = (k) => { down.delete(k); recount(); };
  addEventListener('keydown', (e) => {
    S.init(); if (e.code === 'Escape') { const o = $$('.overlay').find((q) => !q.hidden && q.id !== 'o-toast' && q.id !== 'o-pause' && q.id !== 'o-bad'); if (o) o.hidden = true; else if (screen === 'battle' && !battle.over) togglePause(); else if (['camp', 'select'].includes(screen)) back(); return; } if (e.target.matches && e.target.matches('input')) return;
    if (screen === 'title' && (e.code === 'Enter' || e.code === 'Space')) { $('#btn-start').click(); e.preventDefault(); return; }
    if (screen === 'select' && !e.repeat) { const d = { ArrowRight: 1, ArrowLeft: -1, ArrowUp: -2, ArrowDown: 2 }[e.code]; if (d) { pick((setup.sel + d + 6) % 6); e.preventDefault(); return; } if (e.code === 'Enter' && !e.target.matches('button')) { $('#btn-ready').click(); return; } }
    if ((screen === 'load' || screen === 'end') && (e.code === 'Enter' || e.code === 'Space') && !e.repeat) { const b = $(screen === 'load' ? '#l-go' : '#e-next'); if (!b.hidden) b.click(); e.preventDefault(); return; }
    if (screen !== 'battle' || paused) return; if (e.code === 'KeyZ' || e.code === 'Tab') { toggleView(); e.preventDefault(); return; } const b = KEYS[e.code]; if (b) { keyed = true; if (battle.film) skipFilm(); else if (!e.repeat) press(e.code, b); e.preventDefault(); }
  });
  addEventListener('keyup', (e) => { if (down.has(e.code)) release(e.code); }); addEventListener('blur', () => { down.clear(); recount(); });
  for (const el of $$('[data-k]')) { const b = B[el.dataset.k], id = 'ui-' + el.dataset.k, up = () => { el.classList.remove('on'); release(id); }; el.addEventListener('pointerdown', (e) => { e.preventDefault(); S.init(); if (el.setPointerCapture) el.setPointerCapture(e.pointerId); el.classList.add('on'); press(id, b); if (navigator.vibrate && isTouch && b !== B.FIRE) try { navigator.vibrate(8); } catch (x) { /* not allowed */ } }); for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) el.addEventListener(n, up); }
  for (const el of $$('.wbtn')) el.addEventListener('pointerdown', (e) => { e.preventDefault(); S.init(); tap([B.W1, B.W2, B.W3][+el.dataset.w]); });
  // battle buttons act at once, and so a quick second tap is never lost to the zoom guard above
  const onPress = (sel, fn) => $(sel).addEventListener('pointerdown', (e) => { e.preventDefault(); S.init(); A.sfx('click'); fn(); }); onPress('#btn-skip', () => tap(B.SKIP)); onPress('#btn-view', () => toggleView()); onPress('#btn-pause', () => togglePause());
  // the picture itself: drag to look around, pinch or scroll to zoom
  const fingers = new Map(); canvas.addEventListener('pointerdown', (e) => { if (screen !== 'battle' || paused) return; if (battle.film) { skipFilm(); return; } fingers.set(e.pointerId, [e.clientX, e.clientY]); canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener('pointermove', (e) => { const f = fingers.get(e.pointerId); if (!f || !battle) return; const dx = e.clientX - f[0], dy = e.clientY - f[1]; let zoom = 1; if (fingers.size > 1) { const o = [...fingers.entries()].find(([k]) => k !== e.pointerId)[1], a = hypot(f[0] - o[0], f[1] - o[1]), b = hypot(e.clientX - o[0], e.clientY - o[1]); zoom = b / max(30, a); } else if (!f.moved && hypot(dx, dy) < 7) return; const k = fingers.size > 1 ? 0.5 : 1; battle.R.look(dx / innerHeight * k, dy / innerHeight * k, zoom); battle.overview = false; const n = [e.clientX, e.clientY]; n.moved = true; fingers.set(e.pointerId, n); });
  for (const n of ['pointerup', 'pointercancel']) canvas.addEventListener(n, (e) => fingers.delete(e.pointerId)); canvas.addEventListener('wheel', (e) => { if (screen !== 'battle' || paused) return; e.preventDefault(); battle.overview = false; battle.R.look(0, 0, Math.exp(-e.deltaY * 0.0012)); }, np);
  const PAD = [[12, B.UP], [13, B.DOWN], [14, B.LEFT], [15, B.RIGHT], [0, B.FIRE], [2, B.W1], [3, B.W2], [1, B.W3], [8, B.SKIP]]; let padWas = {};
  function pollPad() { const p = navigator.getGamepads && [...navigator.getGamepads()].find((q) => q && q.connected); if (!p) return; const now = {}, x = p.axes[0] || 0, y = p.axes[1] || 0; for (const [i, b] of PAD) now['p' + b] = [b, (p.buttons[i] && p.buttons[i].pressed) || (b === B.LEFT && x < -0.5) || (b === B.RIGHT && x > 0.5) || (b === B.UP && y < -0.5) || (b === B.DOWN && y > 0.5)]; for (const k in now) { const [b, on] = now[k]; if (on && !padWas[k]) press(k, b); if (!on && padWas[k]) release(k); padWas[k] = on; } const st = p.buttons[9] && p.buttons[9].pressed; if (st && !padWas.start && screen === 'battle') togglePause(); padWas.start = st; }
  /** What the player holds now. Every tap counts for one step of the rules, also when several come between two pictures. */
  function read() { if (battle && battle.film) taps.length = 0; const t = taps.shift(), b = !t ? held : t.off ? held & ~t.b : (t.b & B.W3 ? held & ~B.W3 : held) | t.b; return (lastRead = b); }

  /* ---------------- behind the menus: a battle that plays itself, and the six tanks up close ---------------- */
  let attract = null, room = null, want = 0; const drop = (w) => { if (w) { w.gone = true; if (w.ready) w.R.free(); } }, lazy = () => (calmDown || gfx.fx < 1) && !params.has('fx');
  async function open3D(w) { const ok = await w.R.load(() => {}, () => !w.gone); if (w.gone) { w.R.free(); return false; } if (ok) { w.R.update(1 / 60, w === room ? showOne() : { calm: true }); w.R.cam.snap(); w.ready = true; } return ok; }
  function startAttract() { if (lazy() || battle) return; drop(attract); const ids = TD.TANKS.map((t) => t.id).sort(() => random() - 0.5), seed = floor(random() * 4e9), m = new TD.Match({ seed, map: TD.MAPS[floor(random() * 5)].id, extras: DROPS, players: [0, 1, 2].map((i) => ({ tank: ids[i], team: i, cpu: true })), turnFrames: 720 }); attract = { m, R: new TD.WorldRenderer(m, store), slots: [0, 1, 2].map((i) => ({ kind: 'cpu', brain: new TD.AI.Brain('hard', seed + i) })), attract: true, time: 0 }; open3D(attract); }
  function wantShowroom() { if (room || lazy()) return; const at = [16, 35, 49, 96, 119, 147], m = new TD.Match({ seed: 26, map: 'lagoon', players: TD.TANKS.map((t, i) => ({ tank: t.id, team: i, x: at[i] / 160 })) }); for (const t of m.tanks) { t.facing = 1; t.aim = 32; } m.phase = 'wait'; m.active = -1; room = { m, R: new TD.WorldRenderer(m, store), time: 0 }; open3D(room); }
  const showOne = () => { const t = room.m.tanks[setup.sel], narrow = (L.w - 2 * L.pad) < 1400; return { show: { x: t.x + (narrow ? 0.35 : 0), y: t.y + 1.75, h: narrow ? 8.6 : 7.4, yaw: -0.42 + 0.1 * Math.sin(room.R.time * 0.5), pitch: 0.07, rate: 5 } }; };
  const clearMenus = () => { drop(attract); drop(room); attract = room = null; };

  /* ---------------- getting a battle ready ---------------- */
  const line = ([who, text], hero, friend) => { const id = who === 'me' ? hero : who === 'friend' ? friend || hero : 'prof', name = who === 'prof' ? 'Professor Snapjaw' : TD.tankById(id).name; return `<div class="line ${who === 'prof' ? 'prof' : ''}"><img src="art/${id}.webp" alt=""><p><b>${name}</b>${text}</p></div>`; };
  async function startBattle(cfg) {
    const token = ++run, t0 = performance.now(); endBattle(); clearMenus(); $('#game').classList.remove('on'); A.stopMusic(); overlay('pause', false); paused = false; down.clear(); recount(); taps.length = lastRead = 0; cfg.seed = cfg.seed ?? floor(random() * 4294967295);
    const m = new TD.Match({ seed: cfg.seed, map: cfg.map, extras: cfg.extras, noRise: cfg.noRise, weather: cfg.weather, turnFrames: cfg.turnFrames, players: cfg.players.map((p) => ({ ...p, cpu: p.kind === 'cpu' })) }), R = new TD.WorldRenderer(m, store), b = { cfg, m, R, hud: new TD.Hud(), session: cfg.session || null, over: false, overview: false, stalled: 0, time: 0, ssWas: m.tanks.map(() => false), film: 0, tips: {} };
    b.slots = cfg.players.map((p, i) => slot(p, cfg.seed, i, cfg)); const foes = m.tanks.filter((t) => t.team !== m.tanks[0].team), hero = cfg.players.find((p) => p.kind === 'local') || cfg.players[0], pal = cfg.players.find((p) => p.team === hero.team && p.kind === 'cpu'), boss = m.tanks.find((t) => t.parts), pic = (t) => `<img class="${t.parts ? 'huge' : ''}" src="art/${t.id}.webp" alt="">`; b.boss = boss; b.hero = hero.tank;
    show('load'); $('#poster').style.backgroundImage = `url(art/place_${cfg.map}.webp)`; $('#l-place').textContent = TD.CAMPAIGN.find((c) => c.map === cfg.map).name; $('#l-name').textContent = cfg.mode === 'camp' ? TD.CAMPAIGN[cfg.c].battles[cfg.b].name : cfg.mode === 'party' ? 'Local Party' : cfg.mode === 'online' ? 'Rated Match' : 'Battle!'; $('#l-us').innerHTML = m.tanks.filter((t) => !foes.includes(t)).map(pic).join(''); $('#l-them').innerHTML = foes.map(pic).join(''); $('#l-talk').innerHTML = (cfg.brief || []).map((q) => line(q, hero.tank, pal && pal.tank)).join(''); $('#l-go').hidden = true; $('#l-bar').hidden = false; const bar = (v) => { $('#l-bar i').style.transform = `scaleX(${v})`; }; bar(0);
    if (cfg.brief) (cfg.brief.forEach((q, i) => setTimeout(() => { if (token === run && screen === 'load') S.talk(q[0] === 'me' ? hero.tank : q[0]); }, 300 + i * 1500))); R.flags = m.tanks.length > 2 || cfg.mode === 'party'; const sounds = S.load(boss && boss.id), ok = await R.load((v) => { if (token === run) bar(v * 0.9); }, () => token === run && !dead); if (!ok || token !== run) { R.free(); if (b.session) b.session.close(true); return; }
    R.onThunder = () => S.thunder(); R.onBoom = () => S.boom(R.cam.x, R); R.onStep = () => boss && S.step(boss.x, R); R.update(1 / 60, { overview: true }); R.cam.snap(); R.draw(); R.introT = 0; await Promise.race([sounds, new Promise((r) => setTimeout(r, cfg.session ? 0 : 2500))]); bar(1); if (token !== run) { R.free(); return; }
    if (cfg.brief && !cfg.quick) { await new Promise((r) => { $('#l-bar').hidden = true; const g = $('#l-go'); g.hidden = false; g.onclick = r; }); if (token !== run) { R.free(); return; } } else if (!cfg.quick && !cfg.session) await new Promise((r) => setTimeout(r, max(0, 1100 - (performance.now() - t0)))); if (token !== run) { R.free(); return; } begin(b);
  }
  function slot(p, seed, i, cfg) { return p.kind === 'cpu' ? { kind: 'cpu', brain: new TD.AI.Brain(p.level || 'normal', (seed ^ (i * 7919)) >>> 0) } : p.kind === 'remote' ? { kind: 'remote', session: cfg.session } : { kind: 'local', bits: read }; }
  function begin(b) {
    const { cfg, m } = b; battle = b; b.film = cfg.session || cfg.quick || calmDown ? 0 : b.boss ? 5.2 : 2.8; acc = 0; detail.fresh(); if (cfg.session) { const s = cfg.session; s.onBye = () => endOnline('left'); s.onDisconnect = () => endOnline('lost'); s.onDesync = () => { toast('The two games stopped matching, so this one does not count.'); b.desync = true; finish(-2); }; }
    show('battle'); $('#touch-pad').hidden = $('#fire-btn').hidden = !isTouch; canvas.classList.add('on'); A.sfx('vs'); A.playMusic(b.boss ? 'boss' : R0(b).music); S.play('go', { v: 0.5 }); if (b.boss) { b.hud.say(b.boss.name, '#ff8a5a', b.boss.def.tagline, 4.6); setTimeout(() => { if (battle === b) S.on({ type: 'rage', i: b.boss.i }, m, b.R); }, 700); } else b.hud.say(cfg.mode === 'camp' ? TD.CAMPAIGN[cfg.c].battles[cfg.b].name : TD.CAMPAIGN.find((c) => c.map === cfg.map).name, '#ffffff', cfg.mode === 'online' ? 'against ' + cfg.players.find((p) => p.kind === 'remote').name : '', 2.4);
  }
  const R0 = (b) => b.R.place, isMine = (b = battle) => { const a = b.m.active; return a >= 0 && b.slots[a] && b.slots[a].kind === 'local'; }, skipFilm = () => { battle.film = 0; battle.hud.banner = null; };
  function togglePause() { if (!battle || battle.over) return; paused = !paused; overlay('pause', paused); const on = battle.cfg.mode === 'online'; $('#pz-quit').textContent = on ? 'Give up' : 'Leave the battle'; $('#pz-again').hidden = on || battle.cfg.rated; if (paused) S.quiet(); }
  function toggleView() { if (!battle) return; battle.overview = !battle.overview; battle.R.lookBack(); $('#btn-view').classList.toggle('on', battle.overview); }
  $('#pz-resume').onclick = () => togglePause(); $('#pz-again').onclick = () => again(battle.cfg);
  $('#pz-quit').onclick = () => { overlay('pause', false); paused = false; if (!battle) return; const c = battle.cfg; if (c.mode === 'online') { battle.session.close(true); finish(1 - c.players.findIndex((p) => p.kind === 'local'), 'You gave up.'); } else if (c.rated) finish(1, 'You left the battle.'); else leave(c.mode === 'camp' ? 'camp' : 'home'); };
  const leave = (to) => { run++; endBattle(); canvas.classList.remove('on'); show(to); }, again = (cfg) => { overlay('pause', false); paused = false; if (cfg.mode === 'camp') startBattle({ ...campConfig(cfg.c, cfg.b, cfg.picks), brief: null }); else startBattle({ ...cfg, seed: undefined, map: setup.map === 'random' && cfg.mode !== 'camp' ? pickMap() : cfg.map }); };
  function endOnline(why) { if (!battle || battle.over) return; toast(why === 'left' ? 'The other player left. You win!' : 'Lost the other player. You win!'); const i = battle.cfg.players.findIndex((p) => p.kind === 'local'); finish(battle.cfg.players[i].team, why === 'left' ? 'The other player left.' : 'The connection was lost.'); }
  const stopLoops = (b) => { for (const k of ['whistle', 'treads', 'charge']) if (b[k]) { b[k].stop(); b[k] = null; } S.quiet(); };
  function endBattle() { if (!battle) return; stopLoops(battle); if (battle.session && !battle.session.closed) battle.session.close(!battle.over); battle.R.free(); battle = null; }

  /* ---------------- the end of a battle ---------------- */
  /** winner: team number, -1 a draw, -2 does not count. */
  function finish(winner, reason) {
    const b = battle; if (!b || b.over) return; b.over = true; for (const k of ['whistle', 'treads', 'charge']) if (b[k]) { b[k].stop(); b[k] = null; } const { cfg, m } = b, i = cfg.players.findIndex((p) => p.kind === 'local'), mine = i >= 0 ? cfg.players[i].team : -1, won = winner === mine, draw = winner === -1; let rating = null, camp = null;
    if (cfg.mode === 'camp') { const k = cfg.c + '-' + cfg.b; if (won) { camp = TD.campaignStars(m, cfg.c, cfg.b); camp.first = !stars(cfg.c, cfg.b); losses = 0; } else losses++; save((g) => { g.played++; if (won) { g.wins++; g.campaign[k] = max(g.campaign[k] || 0, camp.stars); } else g.losses++; }); }
    else if (cfg.rated && winner !== -2) { const r = rec(), opp = cfg.mode === 'online' ? cfg.opponentRating : TD.AI.LEVELS[cfg.diff].rating, now = TD.Elo.update(r.rating, opp, won ? 1 : draw ? 0.5 : 0, cfg.mode === 'online' ? TD.Elo.K : TD.Elo.K / 2), old = r.rating; rating = { old, now }; save((g) => { g.rating = now; g.played++; if (won) g.wins++; else if (!draw) g.losses++; g.history = (g.history || []).concat([{ at: Date.now(), mode: cfg.mode, result: won ? 'win' : draw ? 'draw' : 'loss', delta: now - old }]).slice(-20); }); }
    else if (cfg.mode === 'cpu' && winner !== -2) save((g) => { g.played++; if (won) g.wins++; else if (!draw) g.losses++; });
    if (b.boss && !b.boss.alive) b.hud.quip('prof', ["I'll be back! With a bigger catalogue!", 'My beautiful machine! That was NOT the deal!', 'This is going in my diary!'][floor(random() * 3)], 3.6), S.talk('prof');
    setTimeout(() => { if (battle !== b) return; stopLoops(b); A.playMusic(won || cfg.mode === 'party' ? 'victory' : 'defeat'); if (won && cfg.mode === 'camp' && cfg.c === 4 && cfg.b === 2 && camp.first) story(() => results(b, winner, won, rating, reason, camp)); else results(b, winner, won, rating, reason, camp); }, m.phase === 'over' ? (b.boss && !b.boss.alive ? 4600 : 2600) / (TD.debug.speed || 1) : 300);
  }
  let losses = 0;
  function results(b, winner, won, rating, reason, camp) {
    const { m, cfg } = b, party = cfg.mode === 'party', h = $('#r-title'), W = m.tanks.filter((t) => t.team === winner); h.textContent = winner === -2 ? 'No result' : winner === -1 ? 'Draw!' : party ? W.map((t) => t.name).join(' and ') + (W.length > 1 ? ' win!' : ' wins!') : won ? 'Victory!' : 'So close!'; h.classList.toggle('lose', !won && !party); h.style.fontSize = h.textContent.length > 20 ? '56px' : '';
    $('#r-sub').textContent = reason || (won ? camp ? TD.CAMPAIGN[cfg.c].battles[cfg.b].name + ' is yours.' : 'Great shooting!' : party ? 'What a battle!' : cfg.mode === 'camp' && losses > 1 && rec().level !== 'easy' ? 'Tip: you can switch to Easy on the campaign map.' : 'Look at the wind arrow and try again.');
    const s = $('#r-stars'); s.hidden = !camp; if (camp) { const got = [['Battle won', true], [`Half your health left (${round(camp.hp * 100)}%)`, camp.hp >= 0.5], [`${camp.par} shots or fewer (${camp.shots})`, camp.shots <= camp.par]]; s.innerHTML = got.map(([t, on], i) => `<li class="${on ? 'on' : ''}" style="animation-delay:${0.35 + i * 0.4}s">${row(on ? 1 : 0, 1)}${t}</li>`).join(''); got.forEach(([, on], i) => on && setTimeout(() => S.play('star', { v: 0.8, rate: 1 + i * 0.12 }), 400 + i * 400)); }
    $('#r-rating').hidden = !rating; if (rating) { const d = rating.now - rating.old; $('#r-old').textContent = rating.old; $('#r-new').textContent = rating.now; $('#r-delta').textContent = (d >= 0 ? '+' : '') + d; $('#r-delta').classList.toggle('neg', d < 0); }
    $('#r-table').hidden = !!camp; $('#r-table').innerHTML = '<tr><th>Player</th><th>Tank</th><th>Damage</th><th>Hits</th><th>Knocked out</th></tr>' + m.tanks.filter((t) => !t.def.bot || t.stats.shots).map((t) => `<tr class="${t.team === winner ? 'win' : ''}"><td>${esc(t.name)}</td><td>${t.def.name}</td><td>${t.stats.dealt}</td><td>${t.stats.hits} of ${t.stats.shots}</td><td>${t.stats.kills}</td></tr>`).join('');
    const n = camp && (cfg.b < 2 ? [cfg.c, cfg.b + 1] : cfg.c < 4 ? [cfg.c + 1, 0] : null), next = $('#r-next'); next.hidden = !n; next.onclick = () => startBattle(campConfig(n[0], n[1], cfg.picks)); $('#r-again').textContent = cfg.mode === 'online' ? 'Find another match' : cfg.mode === 'camp' ? 'Try again' : 'Play again'; $('#r-again').className = 'big ' + (n ? 'c4' : 'c1'); $('#r-home').textContent = cfg.mode === 'camp' ? 'Campaign map' : 'Home'; show('results');
    if (camp && camp.first && cfg.b === 2 && cfg.c < 4) toast(`${TD.CAMPAIGN[cfg.c + 1].name} is open!`, 4000);
    $('#r-again').onclick = () => { if (cfg.mode === 'online') { const t = cfg.players.find((p) => p.kind === 'local').tank; endBattle(); canvas.classList.remove('on'); startMatchmaking(t); } else again(cfg); }; $('#r-home').onclick = () => leave(cfg.mode === 'camp' ? 'camp' : 'home');
  }
  function story(then) { let i = 0; const next = () => { if (i >= TD.CAMPAIGN_END.length) return then(); $('#e-talk').innerHTML = line(TD.CAMPAIGN_END[i], battle.hero); S.talk(TD.CAMPAIGN_END[i][0] === 'prof' ? 'prof' : battle.hero); i++; }; show('end'); next(); $('#e-next').onclick = next; }

  /* ---------------- what happens in the rules ---------------- */
  const BROKEN = ['Hey! That part was EXPENSIVE!', 'My lovely machine! Do you know what paint costs?', 'I meant for that to fall off.', 'Who told you about that part?!'], HITS = ['Mwa-ha! Right on the lily pad!', 'Did that tickle?', 'That is what I call parking!'], wind = (w) => { const s = hypot(w.x, w.y); return s < 0.5 ? 'No wind' : `Wind ${s.toFixed(1)} ${w.x >= 0 ? '→' : '←'}`; };
  function handle(b, quiet) {
    const { m, R, hud } = b, blip = quiet ? () => {} : (n) => A.sfx(n), say = (...a) => { if (!quiet) hud.say(...a); }, prof = (L2, p = 1) => { if (!quiet && b.boss && random() < p && !hud.talking) { hud.quip('prof', L2[floor(random() * L2.length)]); S.talk('prof'); } };
    for (const e of m.events) {
      const t = e.i !== undefined ? m.tanks[e.i] : null, f = t ? R.fxOf(t.i) : null; if (!quiet) S.on(e, m, R);
      switch (e.type) {
        case 'turn': if (b.session) b.session.sendHash(m.turn, m.turnHash); if (quiet) break; b.overview = false; R.lookBack(); $('#btn-view').classList.remove('on'); if (isMine(b)) { say(b.cfg.players.filter((p) => p.kind === 'local').length > 1 ? t.name + ', your turn!' : 'Your turn!', '#ffe35a', wind(m.wind), 1.3); blip('yourTurn'); } else { say(t.name, t.parts ? '#ff8a5a' : TD.TEAM_COLORS[t.team % 4], wind(m.wind), 1.2); blip('theirTurn'); } break;
        case 'fire': case 'fire2': { const i = e.type === 'fire2' ? 2 : t.usedWeapon ?? t.weapon, w = t.def.weapons[i]; R.muzzle(t, w.fx, w.color, i); if (['star', 'ice', 'laser', 'void', 'bubble', 'candy'].includes(w.fx)) blip('fire_' + w.fx); break; }
        case 'explode': R.explosion(e); break;
        case 'damage': f.hurt = 0.9; f.dmgShake = 0.4; f.flash = 1; R.number(e.amount, t.x, t.y + (t.parts ? 10 : 3.6), e.direct); if (e.from >= 0 && m.tanks[e.from].team !== t.team) { R.fxOf(e.from).happy = 1.8; if (m.tanks[e.from].parts && isHero(b, t)) prof(HITS, 0.5); } if (e.direct && !t.parts) { R.callout('DIRECT HIT!', t.x, t.y + 7, '#ff6a9a', 0.9); blip('hitDing'); } break;
        case 'partHit': { const p = t.parts.find((q) => q.id === e.part); f.parts[e.part] = 1; f.dmgShake = 0.25; R.number(e.amount, t.x + p.x, t.y + p.y + 1, false); if (e.from >= 0) R.fxOf(e.from).happy = 1; break; }
        case 'partBreak': { const p = t.parts.find((q) => q.id === e.part); R.partBreak(t, e.part); R.callout(p.name.toUpperCase() + ' BROKEN!', t.x + p.x, t.y + p.y + 4, '#ffc94a', 1); prof(BROKEN, 0.8); break; }
        case 'coreOpen': say('Its middle is open!', '#ff9a4a', 'Aim for the glowing engine', 2.2); break; case 'rage': say(t.name + ' is angry!', '#ff5a3c', 'It moves faster now', 1.8); break;
        case 'ko': R.knockout(t); if (e.how === 'drown') R.fxOf(t.i).sunk = t.y < m.water; R.callout(e.how === 'drown' ? 'SPLASH!' : 'K.O.!', t.x, t.y + (t.parts ? 14 : 6), '#ffe35a', 1.4); if (!t.parts) blip('hitDing'); break;
        case 'drown': case 'splash': R.splash(e.x, m.water); break; case 'bounce': R.fx.ring([e.x, e.y, 0], 1.6, [2, 2, 1.6], 0.25); R.fx.puff([e.x, e.y, 0], 4, 0.4, [0.8, 0.8, 0.75], 0.4, 0.7, 3); break; case 'split': R.fx.add(5, [e.x, e.y, 0], [0, 0, 0], { s0: 1.6, s1: 2.4, c: [3, 3, 2.4], life: 0.14 }); blip('split'); break;
        case 'drill': blip('drill'); R.chunks([e.x, e.y, -1], 1.6, R.place.dust, 5); break; case 'freeze': blip('freeze'); R.callout('FROZEN!', t.x, t.y + 7, '#9feaff', 0.8); break; case 'laser': blip('laser'); R.beam(e); break; case 'blackhole': blip('blackhole'); R.vortex(e); break; case 'meteorCall': blip('meteor'); break;
        case 'land': if (e.drop > 1.5) { R.cam.kick(min(14, e.drop * 2.4)); R.fx.puff([t.x, t.y + 0.2, -0.5], 9, 1.2, WW.V.mul(R.place.dust, 1.6), 0.5, 1.2, 5); } break;
        case 'suddenDeath': say('Sudden death!', '#ff6a7a', 'The water is rising', 2.2); blip('suddenDeath'); A.setTempo(1.08); break; case 'aim': if (!quiet && b.time - (b.aimT || 0) > 0.05) { b.aimT = b.time; blip('aim'); } break; case 'weapon': blip('weapon'); break;
        case 'denied': blip('denied'); if (isMine(b)) say('Super is not ready', '#d9a6ff', 'It charges when you hit and get hit', 1.2); break; case 'nofuel': blip('nofuel'); if (isMine(b)) say('Out of fuel', '#8ad0ff', '', 0.9); break; case 'face': blip('face'); break; case 'timeout': say("Time's up!", '#ff6a7a', '', 1); break; case 'skip': say('Pass', '#ffffff', '', 0.8); break;
        case 'miss': if (!quiet && random() < 0.5) R.callout(['Whoosh!', 'So close!', 'Missed!'][floor(random() * 3)], t.x, t.y + (t.parts ? 13 : 6), '#ffffff', 0.7); break;
        case 'weather': say({ storm: 'Storm!', gale: 'Strong wind!', calm: 'All calm', clear: 'The sky clears' }[e.kind], '#cfe0ff', { storm: 'Stay away from the glowing ring', gale: 'Shots get pushed much further', calm: 'No wind for a while', clear: '' }[e.kind], 2); break; case 'boltMark': R.callout('LIGHTNING SOON', e.x, m.terrain.top(e.x) + 7, '#a9c4ff', 0.75); break; case 'bolt': R.strike(e); break;
        case 'crate': if (!quiet && !b.tips.crate) { b.tips.crate = 1; tip(b, 'A supply crate! Drive over it or shoot it.'); } break; case 'gift': R.gift(e); f.happy = 1.6; R.callout({ heal: 'HEALTH!', super: 'SUPER READY!', shield: 'SHIELD!', power: 'POWER SHOT!' }[e.kind], t.x, t.y + 6.5, { heal: '#7ff0a0', super: '#ffe35a', shield: '#7fd0ff', power: '#ff9a4a' }[e.kind], 1); break;
        case 'hatch': b.slots[e.i] = slot({ kind: 'cpu', level: 'easy' }, b.cfg ? b.cfg.seed : 1, e.i); R.callout('IT HATCHED!', t.x, t.y + 5, '#ffc94a', 0.9); R.fx.puff([t.x, t.y + 1, -1], 10, 1, [0.8, 0.7, 0.4], 0.5, 1.2, 5); break; case 'shield': f.flash = 0.5; R.callout(e.left > 0 ? 'BLOCKED!' : 'SHIELD GONE', t.x, t.y + 6, '#7fd0ff', 0.8); break;
        case 'over': if (!quiet) finish(e.winner); break;
      }
    }
    m.events.length = 0; m.tanks.forEach((t, i) => { const r = t.alive && t.ss >= TD.SS_MAX; if (b.ssWas && r && !b.ssWas[i] && !quiet && !t.parts) { blip('ssReady'); if (isHero(b, t) && !b.tips.ss) { b.tips.ss = 1; tip(b, 'Your Super is ready! Pick shot 3.'); } } if (b.ssWas) b.ssWas[i] = r; });
  }
  const isHero = (b, t) => !!b.slots[t.i] && b.slots[t.i].kind === 'local', tip = (b, text, dur = 5) => { if (b.cfg && b.cfg.mode === 'camp') b.hud.quip(b.hero, text, dur); };
  /** Shows a new player what to press, one thing at a time, in the very first battle. */
  function coach(b) {
    const { m, cfg, tips } = b; if (cfg.mode !== 'camp' || cfg.c || cfg.b || b.over || !isMine(b) || m.phase !== 'aim') return; const t = m.activeTank, n = t.stats.shots; if (tips.n !== n) { tips.n = n; tips.step = 0; tips.aim = t.aim; tips.t = 0; } tips.t += 1 / 60; const up = isTouch ? '▲ and ▼' : 'the up and down arrows', fire = isTouch ? 'FIRE' : 'Space', tell = (k, s) => { if (tips.step < k) { tips.step = k; b.hud.quip(b.hero, s, 60); S.talk(b.hero); } };
    if (t.charging) { if (b.hud.talking) b.hud.quiet(); return; } if (n === 0) { if (tips.t > 0.8) tell(1, `Point the cannon with ${up}.`); if (abs(t.aim - tips.aim) > 2) tell(2, `Now hold ${fire} to fill the bar. Let go to shoot!`); } else if (n === 1) { if (tips.t > 1) tell(1, 'The white mark is your last shot. Go a bit over it, or a bit under.'); } else if (n === 2 && tips.t > 1) tell(1, 'See the arrow at the top? The wind pushes your shot that way.');
  }
  function loops(b) {
    const m = b.m, p = m.projectiles.find((q) => q.main) || m.projectiles[0], t = m.activeTank, aim = m.phase === 'aim' && t, set = (k, on, v) => { if (on) { if (!b[k]) b[k] = A.loop(k); if (v) b[k].set(v); } else if (b[k]) { b[k].stop(); b[k] = null; } }; set('whistle', p && !b.over, p && { f: TD.clamp(700 + p.vy * 18, 260, 1500) * (b.R.slow < 0.9 ? 0.6 : 1), g: p.vy < 0 ? 0.05 : 0.02 }); set('treads', aim && t.moving); set('charge', aim && t.charging, aim && { f: 160 + t.power * 9, filter: 800 + t.power * 30 }); S.frame(b.over ? null : m, b.R);
  }
  let shown = ''; function buttons(b) {
    const t = b.m.activeTank, mine = isMine(b) && b.m.phase === 'aim' && !b.film, key = [mine, b.film > 0, t && t.i, t && t.weapon, t && round(t.ss), b.stalled > 45].join(); if (key === shown) return; shown = key; const s = $('#s-battle'); s.classList.toggle('theirs', !mine); s.classList.toggle('film', b.film > 0); $('#waiting').hidden = b.stalled <= 45; if (!t || t.parts) return;
    $$('.wbtn').forEach((el, i) => { const w = t.def.weapons[i]; el.classList.toggle('on', t.weapon === i); el.querySelector('span').textContent = w.name; if (i === 2) { el.classList.toggle('ready', t.ss >= TD.SS_MAX); el.querySelector('.gauge').style.transform = `scaleX(${t.ss / TD.SS_MAX})`; } });
  }

  /* ---------------- the clock ---------------- */
  let last = performance.now(), acc = 0; const STEP = 1000 / 60;
  // what a player presses here is written down for the player on the other side
  const drive = (b, n = 1) => { const { m, slots, session: s } = b; return TD.driveMatch(m, s ? slots.map((q) => (q.kind === 'local' ? { kind: 'local', bits: () => { const v = q.bits(); s.pushInput(m.frame, v); return v; } } : q)) : slots, null, n); };
  function tick(b) {
    b.time += 1 / 60; const m = b.m; b.R.before(); if (b.attract) { drive(b); handle(b, true); if (m.phase === 'over' && (b.endT = (b.endT || 0) + 1) > 240) startAttract(); return; } if (b.film > 0) { b.film = max(0, b.film - 1 / 60); return; } if (b.over && m.phase === 'over') return; if (!isMine(b)) taps.length = lastRead = 0;
    const a = m.needsInput(), far = a >= 0 && b.slots[a].kind === 'remote' ? b.session.remote.upto - m.frame : 0, n = drive(b, far > 6 ? 4 : 1); if (b.session) { b.since = (b.since || 0) + 1; if (b.since >= 5 || (m.needsInput() < 0 && a >= 0)) { b.session.flush(); b.since = 0; } } b.stalled = n === 0 ? b.stalled + 1 : 0; coach(b); handle(b, false);
  }
  function frame(now) {
    if (dead) return; requestAnimationFrame(frame); const ms = min(250, now - last); last = now; if (document.hidden && !(battle && battle.session)) return; pollPad(); const speed = TD.debug.speed || 1;
    const pickOne = screen === 'select' && room && room.ready ? room : null, b = battle || pickOne || (attract && attract.ready ? attract : null); if (!b || dead) { canvas.classList.remove('on'); clear(); return; } if (!full && !params.has('fx') && !paused && detail.frame(ms)) { quality = detail.quality; gfx.fx = detail.fx; resize(); }
    if (b === pickOne) { b.R.update(ms / 1000, showOne()); const t = b.m.tanks[setup.sel]; t.aim = 30 + 14 * Math.sin(b.R.time * 0.9); b.R.draw(); canvas.classList.add('on'); clear(); return; }
    if (b !== battle || !paused) { acc += ms * speed * (b === battle ? b.R.slow : 1); let n = 0; const most = 6 * speed; while (acc >= STEP && n < most) { acc -= STEP; n++; tick(b); if (b !== battle && b !== attract) return; } if (n >= most) acc = 0; }
    const local = b === battle && isMine(b), dt = b === battle && paused ? 0 : ms / 1000 * min(3, speed); if (b !== battle || !paused) { b.R.guide = null; if (local && TD.settings.aimGuide && b.m.phase === 'aim' && !b.film) { const t = b.m.activeTank, p = t.charging ? max(20, t.power) : t.lastPower > 0 ? t.lastPower : 60; b.R.guide = TD.predict(b.m, t.i, t.aim, p, t.weapon, t.facing, { path: true, stopAfter: b.cfg.mode === 'camp' && rec().level === 'easy' ? 34 : 15 }).path; }
      const intro = b === battle && b.film > 0 ? (b.boss ? 5.2 : 2.8) : 0; b.R.hudH = L.h; if (intro) b.R.introT = intro - b.film; const W = b.over && b.m.winner >= 0 && screen !== 'battle' ? b.m.tanks.find((t) => t.alive && t.team === b.m.winner) : null; b.R.update(dt, { alpha: min(1, acc / STEP), overview: b.overview, calm: b.attract, intro, boss: !!b.boss, online: !!b.session || speed > 1, show: W ? { x: W.x - (W.parts ? 24 : 12) * 0.25 * b.R.cam.aspect, y: W.y + (W.parts ? 6 : 2.4), h: W.parts ? 24 : 12, yaw: 0.35 * Math.sin(b.R.time * 0.3), pitch: 0.08, rate: 1.6 } : null }); if (b === battle) loops(b); }
    b.R.draw(); canvas.classList.add('on'); clear(); if (b === battle && screen === 'battle') { const k = L.s * L.dpr; ink.setTransform(k, 0, 0, k, 0, 0); if (b.film > 0) b.hud.film(ink, L, dt); else b.hud.draw(ink, b.m, b.R, { dt, time: b.R.time, localTurn: local && !b.over, keys: keyed || !isTouch, touch: isTouch, L }); buttons(b); }
  }
  let wet = true; const clear = () => { const need = battle && screen === 'battle'; if (need || wet) { ink.setTransform(1, 0, 0, 1, 0, 0); ink.clearRect(0, 0, paper.width, paper.height); } wet = need; };
  document.addEventListener('visibilitychange', () => { if (document.hidden) { A.suspend(); if (battle && !battle.over && !battle.session && screen === 'battle' && !paused) togglePause(); } else { A.resume(); last = performance.now(); } });

  /* ---------------- for tests and trying things out ---------------- */
  TD.debug = {
    speed: +(params.get('speed') || 1), gfx, store, detail, L, get screen() { return screen; }, get battle() { return battle; }, get attract() { return attract; }, get room() { return room; }, get audio() { return A; }, sound: S, startBattle, startSetup, startMatchmaking, show, finish, campConfig, cpuConfig, press: tap, hold: (b, on) => (on ? press('dbg' + b, b) : release('dbg' + b)),
    /** The computer plays the player's turns, through the same path as a person's. */
    autopilot(level = 'normal') { if (!battle) return false; battle.slots.forEach((q, i) => { if (q.kind === 'local') { const brain = new TD.AI.Brain(level, 1000 + i); q.bits = () => brain.bits(battle.m); } }); return true; },
    state() { const b = battle; if (!b) return { screen }; return { screen, mode: b.cfg.mode, phase: b.m.phase, turn: b.m.turn, frame: b.m.frame, active: b.m.active, winner: b.m.winner, over: b.over, hash: b.m.hash(), tanks: b.m.tanks.map((t) => ({ id: t.id, hp: t.hp, x: t.x, y: t.y, alive: t.alive, aim: t.aim, power: t.power, weapon: t.weapon, ss: t.ss })) }; },
  };
  show('title'); requestAnimationFrame(frame); const auto = params.get('auto'); if (auto === 'cpu') { S.init(); startBattle({ ...cpuConfig('froggo', 'normal', '1v1', false), quick: true }); } else if (/^\d-\d$/.test(auto || '')) startBattle({ ...campConfig(+auto[0], +auto[2], [params.get('tank') || 'froggo']), quick: !params.has('film') }); else startAttract();
})(window.TD);
