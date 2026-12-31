/* Frog Knight: the page. Size, keys, touch, the clock, saving, and passing what the game tells on to picture, sound and screens. */
'use strict';
(function (FK) {
  const { $, esc } = FK.dom, canvas = $('#game'), pic = $('#pic'), root = $('#ui'), body = document.body, Q = new URLSearchParams(location.search), clamp = FK.clamp, hyp = Math.hypot;
  const touch = 'ontouchstart' in window || navigator.maxTouchPoints > 0; body.classList.toggle('touch', touch);
  const G = new FK.Game(), sound = FK.createSound(), L = { w: 1280, h: 720, s: 1, pad: 0 };
  let P = null, V = null, world = null, ui = null, mode = 'load', fight = null, busy = false, slot = 0, ended = false;

  /* ---------------- size ---------------- */
  const safe = $('#safe'); let turned = false;
  function resize() { const w = innerWidth, h = innerHeight, s = Math.min(w / 1160, h / 720), st = getComputedStyle(safe); L.s = s; L.w = w / s; L.h = h / s; L.pad = Math.max(parseFloat(st.paddingLeft) || 0, parseFloat(st.paddingRight) || 0) / s; root.style.width = L.w + 'px'; root.style.height = L.h + 'px'; root.style.transform = `scale(${s})`; root.style.setProperty('--pad', L.pad + 'px'); if (ui) ui.L = L; $('#rotate').hidden = !(touch && h > w * 1.05) || turned; if (P) P.size(w, h, devicePixelRatio || 1); }
  $('#rotate-ok').onclick = () => { turned = true; resize(); }; addEventListener('resize', resize); addEventListener('orientationchange', () => setTimeout(resize, 250));
  // iOS zooms on quick taps even with user-scalable=no: block it, and snap back if it happens anyway
  const np = { passive: false }; for (const e of ['gesturestart', 'gesturechange', 'dblclick']) document.addEventListener(e, (v) => v.preventDefault(), np);
  document.addEventListener('touchmove', (e) => { if (e.touches.length > 1 || (e.scale && e.scale !== 1) || !(e.target.closest && e.target.closest('.scroll, .det, input'))) e.preventDefault(); }, np); let lastEnd = 0; document.addEventListener('touchend', (e) => { const n = Date.now(); if (n - lastEnd < 350 && !(e.target.closest && e.target.closest('input, button, a, #talk, .craft'))) e.preventDefault(); lastEnd = n; }, np);
  const vm = $('meta[name=viewport]'), VP = vm.content; if (window.visualViewport) visualViewport.addEventListener('resize', () => { if (Math.abs(visualViewport.scale - 1) > 0.01) { vm.content = VP + ', minimum-scale=1'; setTimeout(() => { vm.content = VP; resize(); }, 60); } });
  document.addEventListener('contextmenu', (e) => e.preventDefault());

  /* ---------------- detail: as good as the device can draw smoothly ---------------- */
  const fixed = Q.has('fx') ? +Q.get('fx') : null; let auto = touch ? 1 : 2, slow = 0, frames = 0; const level = () => fixed ?? (FK.settings.detail === 'auto' ? auto : +FK.settings.detail);
  function setLevel() { const d = clamp(level(), 0, 3); if (P.detail !== d) { P.levels(d); resize(); } } function watch(ms) { if (fixed !== null || FK.settings.detail !== 'auto' || document.hidden || ms > 200) return; frames++; slow += ms; if (frames >= 100) { if (slow / frames > 23 && auto > 0) { auto--; setLevel(); } frames = 0; slow = 0; } }

  /* ---------------- fading ---------------- */
  const veil = { c: [0, 0, 0], a: 0, to: 0, sp: 2 }, wipe = { t: 0, to: 0, sp: 2.4, c: [0.06, 0.04, 0.14], done: null };
  const fadeTo = (to, sp, c) => { if (c) veil.c = c; veil.to = to; veil.sp = sp; }, wipeTo = (to, sp = 2.2) => new Promise((r) => { wipe.to = to; wipe.sp = sp; wipe.done = r; });
  function veils(dt) { const d = Math.sign(veil.to - veil.a) * dt * veil.sp; veil.a = Math.abs(veil.to - veil.a) <= Math.abs(d) ? veil.to : veil.a + d; const w = Math.sign(wipe.to - wipe.t) * dt * wipe.sp; if (Math.abs(wipe.to - wipe.t) <= Math.abs(w) + 1e-6) { wipe.t = wipe.to; if (wipe.done) { const f = wipe.done; wipe.done = null; f(); } } else wipe.t += w; return { fade: veil.a > 0.002 ? [...veil.c, veil.a] : undefined, wipe: wipe.t > 0.002 ? [wipe.t, ...wipe.c] : undefined }; }

  /* ---------------- music ---------------- */
  let over = null; const songNow = () => over || (G.map && G.map.def.song) || 'village', music = () => { if (!busy) sound.music(songNow()); };

  /* ---------------- saving ---------------- */
  let want = false, since = 0; const calm = () => mode === 'play' && !busy && G.mode === 'walk' && !G.ui && !G.stack.length && !G.hold && !G.wait && !G.race;
  function save(show) { want = true; if (!calm()) return false; want = false; since = 0; FK.Save.write(slot, G.save()); if (show) sound.play('save'); return true; }

  /* ---------------- what the game tells ---------------- */
  let spot = null, last = null, picture = 'none', picT = 0; const offers = [];
  function event(e) {
    switch (e.t) {
      case 'enter': world.enter(); route = null; over = null; music(); veil.a = 1; if (veil.to) veil.c = [0, 0, 0]; fadeTo(0, 2.6); last = null; if (!e.quiet) { const n = G.map.def.name; if (n && n !== spot) ui.place(n); } spot = G.map.def.name; want = true; break;
      case 'place': if (e.name !== spot) { ui.place(e.name); spot = e.name; } break;
      case 'song': over = e.id; if (e.id === 'none') sound.music('none'); else music(); break; case 'sound': sound.play(e.id); if (e.id === 'cut' || e.id === 'bigcut') V.shake(0.5); break;
      case 'toast': ui.toast(`<b>${esc(e.text)}</b>`); break; case 'got': ui.got(e.got, e.small); if (!e.small) sound.play('got'); for (const g of e.got) if (g.gear) offers.push(g.gear); break; case 'quest': ui.quest(e); sound.play(e.how === 'done' ? 'questdone' : 'quest'); if (e.up) ups(e.up); want = true; break; case 'xp': if (!e.quiet) ups(e.up); break;
      case 'save': case 'chapter': want = true; break; case 'rest': sound.play('rest'); world.event(e); break; case 'swap': world.warm(); break; case 'fly': sound.play('fly'); veil.a = 1; veil.c = [1, 1, 1]; fadeTo(0, 1.2); break; case 'join': ui.toast(`<small>New friend</small><b>${esc(FK.HEROES[e.id].name)} joins you!</b><em>${esc(FK.HEROES[e.id].job)}</em>`, 'big done'); sound.play('questdone'); world.warm(); break; case 'leave': ui.toast(`<b>${esc(FK.HEROES[e.id].name)} leaves.</b>`); break; case 'gear': world.warm(); break;
      case 'fade': if (e.to === 'in') fadeTo(0, 0.9); else fadeTo(1, 1.8, e.to === 'white' ? [1, 1, 1] : [0, 0, 0]); break; case 'race': sound.play('horn'); ui.toast('<b>Go!</b>'); break; case 'raceover': sound.play(e.won ? 'questdone' : 'miss'); break; case 'rps': ui.showRps(e); break; case 'alert': sound.play('alert'); world.event(e); break;
      case 'battle': battle(e); break; case 'won': ui.toast(`<b>They gave up!</b> +${e.xp} experience`); sound.play('got'); ups(e.up); break; default: world.event(e);
    }
  }
  const ups = (up) => { for (const u of up || []) for (const l of u.l) { ui.toast(`<small>Level up!</small><b>${esc(u.id === 'fenn' ? G.S.name : FK.HEROES[u.id].name)} is level ${l.lv}</b>${l.skills.map((s) => `<em>New skill: ${esc(s.name)}</em>`).join('')}${l.talent ? '<em>A talent to pick</em>' : ''}`, 'big done'); sound.play('level'); } };
  const reply = (i) => { G.reply(i); pump(); };
  function pump() {
    if (mode !== 'play') return; while (G.events.length && !busy) event(G.events.shift()); if (busy) return; const u = G.ui; if (u === last) return; last = u; if (!u) { ui.hush(); return; } route = null; stick.on = false; $('#stick').hidden = true;
    switch (u.kind) {
      case 'say': case 'tell': ui.say(u, () => reply()); break; case 'choice': ui.ask(u, reply); break; case 'title': ui.hush(); ui.card(u.text, () => reply()); sound.play('questdone'); break;
      case 'picture': if (picture !== u.id) { picture = u.id; if (u.id !== 'none') picT = 0; pic.classList.toggle('now', veil.a > 0.5); pic.classList.toggle('on', u.id !== 'none'); if (u.id === 'sheet') sound.music('title'); else if (u.id === 'none') music(); } reply(); break;
      case 'battle': break; case 'lost': ui.hush(); sound.music('lost'); ui.lost(u, (i) => { reply(i); music(); }); break; case 'shop': ui.hush(); ui.shop(u.id, () => reply()); break; case 'bench': ui.hush(); ui.bench(u.at, () => reply()); break; case 'pond': ui.hush(); ui.pond(u, () => { if (G.ui === u) reply(); else pump(); }); break; case 'board': ui.hush(); ui.board(() => reply()); break;
      case 'tune': ui.hush(); ui.tune(u, reply); break; case 'rps': ui.hush(); ui.rps(u, reply); break; case 'end': ui.hush(); sound.music('chorus'); ui.end(u, () => { reply(); music(); }); break; default: reply();
    }
  }

  /* ---------------- a fight from beginning to end ---------------- */
  async function battle(e) {
    busy = true; route = null; ui.hush(); sound.play(e.boss ? 'roar' : 'alert'); V.shake(0.6); sound.music(e.song || (e.boss ? 'boss' : 'battle')); const B = G.battle, looks = {}; for (const h of G.team) looks[h.id] = FK.lookOf(h); const C = G.S.counts;
    const F = new Promise((r) => { r(); }); await F; await wipeTo(1, 2); const f = new FK.Fight(V, B, { boss: e.boss, arena: FK.arenaFor(G), looks, sound: (id, o) => { if (id === 'good' || id === 'perfect') C.taps = (C.taps || 0) + 1; if (id === 'block' || id === 'block2') C.blocks = (C.blocks || 0) + 1; sound.play(id, o); }, ui: { hud: (b) => ui.hud2(b), name: (...a) => ui.name(...a), number: (...a) => ui.number(...a), say: (...a) => ui.fsay(...a), command: (...a) => ui.command(...a) } });
    f.auto = api.auto; f.speed = api.speed; ui.hud(false); ui.fightOn(f); fight = f; const open = wipeTo(0, 1.9), run = f.run(); await open; await run; if (fight !== f) return;
    const loose = B.over === 'won' ? B.foes.filter((u) => u.def0.tied && !u.def0.boss).map((u) => u.def0.art || u.id) : [], spotOf = G.last.o.group ? [G.last.o.group.x, G.last.o.group.y] : null; G.finish(); const i = G.events.findIndex((q) => q.t === 'won'), w = i >= 0 ? G.events.splice(i, 1)[0] : null; if (w) { sound.music('won'); ui.fightEl.hidden = true; if (api.auto && api.speed > 1) await f.wait(0.3); else await new Promise((r) => ui.won(w, r)); }
    if (fight !== f) return; await wipeTo(1, 2.6); ui.fightOff(); fight = null; world.enter(); if (spotOf && loose.length && !G.last.o.scene) world.letGo(loose, ...spotOf); last = null; if (!(G.ui && G.ui.kind === 'lost')) sound.music(songNow()); busy = false; want = true; const o = wipeTo(0, 2.2); pump(); await o;
  }

  /* ---------------- walking: keys, stick, or a tap on the ground ---------------- */
  const held = new Set(), stick = { on: false, id: null, x: 0, y: 0, dx: 0, dy: 0 }; let route = null, goal = null, pad = { x: 0, y: 0, was: {} };
  /** The place on the ground under a point of the window. */
  function ground(px, py) { const u = px / innerWidth, v = py / innerHeight, m = G.map; let z = 0, x = G.me.x, y = G.me.y; for (let k = 0; k < 3; k++) { let a = V.cam.y - 16, b = V.cam.y + 16; for (let i = 0; i < 22; i++) { const c = (a + b) / 2; if (P.see(V.cam.x, c, z)[1] < v) a = c; else b = c; } y = (a + b) / 2; a = V.cam.x - 24; b = V.cam.x + 24; for (let i = 0; i < 22; i++) { const c = (a + b) / 2; if (P.see(c, y, z)[0] < u) a = c; else b = c; } x = (a + b) / 2; z = m.height(clamp(x, 0, m.w - 0.01), clamp(y, 0, m.h - 0.01)); } return [x, y]; }
  const solid = (u, v) => G.actors.some((a) => a !== goal && (a.solid || a.type === 'npc') && a.type !== 'plate' && hyp(a.x - u, a.y - v) < 0.62);
  function walkTo(x, y, a) { const m = G.map, me = G.me; goal = a || null; if (a && a.type !== 'foes' && hyp(a.x - me.x, a.y - me.y) < 1.2) { route = null; const n = G.near(); if (n && n.a === a) use(); return; }  const far = a && (a.solid || a.type === 'npc' || a.type === 'pond' || a.type === 'bench' || a.type === 'node' || a.type === 'chest'), to = (u, v, stop) => m.way(me.x, me.y, clamp(u, 0.3, m.w - 0.3), clamp(v, 0.3, m.h - 0.3), G.S.flags, solid, stop); let p = null; if (far) for (const [u, v] of [[0, 1], [-1, 0], [1, 0], [0, -1]].map(([i, j]) => [x + i, y + j]).sort((q, r) => hyp(q[0] - me.x, q[1] - me.y) - hyp(r[0] - me.x, r[1] - me.y))) if (!p && m.free(u, v, m.height(clamp(u, 0, m.w - 0.01), clamp(v, 0, m.h - 0.01)), G.S.flags)) p = to(u, v, 0); p = p || (far ? null : to(x, y, 0)) || to(x, y, 1); const door = !a && m.exits.find((e) => e.door && Math.abs(x - e.x - e.w / 2) < 0.8 && Math.abs(y - e.y - 0.5) < 0.9); route = p && (p.length > 1 || door) ? { p, i: 1, a, up: !!door, stuck: 0, map: G.S.map } : null; if (!route && a) { const n = G.near(); if (n && n.a === a) use(); } }
  function tapAt(px, py) {
    if (!calm() && !(mode === 'play' && G.race)) return; const [x, y] = ground(px, py); let b = null, bs = 1; const u = px / innerWidth, v = py / innerHeight, asp = innerWidth / innerHeight; for (const a of G.actors) { if (a.extra || (a.type === 'chest' && a.open) || (a.type === 'node' && a.empty) || (a.type === 'plate')) continue; const q = P.see(a.x, a.y, G.map.height(a.x, a.y) + (a.type === 'node' ? 0.25 : 0.55)), d = hyp((q[0] - u) * asp, q[1] - v) / 0.075; if (d < bs) { bs = d; b = a; } }
    for (const e of G.map.exits) if (e.door && Math.abs(x - e.x - 0.5) < 0.8 && y < e.y + 0.9 && y > e.y - 2.4) { walkTo(e.x + 0.5, e.y + 0.35); mark(e.x + 0.5, e.y + 0.6); return; } if (b) { walkTo(b.x, b.y, b); mark(b.x, b.y); } else { walkTo(x, y); mark(x, y); } }
  const mark = (x, y) => V.fx.add(2, { x, y, z: G.map.height(clamp(x, 0, G.map.w - 0.1), clamp(y, 0, G.map.h - 0.1)) + 0.08, s: 0.5, c: [1.3, 1, 0.4], life: 0.4, flat: 1 });
  function steer() {
    let x = 0, y = 0; if (held.has('left')) x--; if (held.has('right')) x++; if (held.has('up')) y--; if (held.has('down')) y++; if (stick.on) { x = stick.dx; y = stick.dy; } if (hyp(pad.x, pad.y) > 0.25) { x = pad.x; y = pad.y; } if (x || y) { route = null; return { x, y }; } const r = route; if (!r) return {}; if (r.map !== G.S.map) { route = null; return {}; } const me = G.me;
    if (r.a && G.actors.includes(r.a)) { const n = G.near(); if (n && n.a === r.a) { route = null; use(); return {}; } } while (r.i < r.p.length && hyp(r.p[r.i][0] - me.x, r.p[r.i][1] - me.y) < 0.16) r.i++; if (r.i >= r.p.length) { if (r.up && r.lean === undefined) r.lean = 40; if (r.up && r.lean-- > 0) return { x: 0, y: -1 }; if (r.a && r.lean === undefined) r.lean = 10; if (r.a && r.lean-- > 0) { const dx = r.a.x - me.x, dy = r.a.y - me.y, l = hyp(dx, dy) || 1; return { x: dx / l * 0.4, y: dy / l * 0.4 }; } route = null; return {}; }
    const [tx, ty] = r.p[r.i], dx = tx - me.x, dy = ty - me.y, l = hyp(dx, dy); if (r.x === me.x && r.y === me.y) { if (++r.stuck > 24) { route = null; return {}; } } else r.stuck = 0; r.x = me.x; r.y = me.y; const k = Math.min(1, l / 0.16); return { x: dx / l * k, y: dy / l * k };
  }
  const use = () => { if (mode !== 'play' || busy || ui.open) return; if (G.use()) { route = null; pump(); } };

  /* ---------------- keys ---------------- */
  const KEY = { ArrowUp: 'up', KeyW: 'up', ArrowDown: 'down', KeyS: 'down', ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right', Enter: 'ok', Space: 'ok', KeyE: 'ok', KeyZ: 'ok', NumpadEnter: 'ok', Escape: 'back', Backspace: 'back', KeyX: 'back', KeyM: 'menu', Tab: 'menu', KeyI: 'menu' };
  function press(k, rep) { sound.init(); if (k === 'menu') { menu(); return; } if (rep && (k === 'ok' || k === 'back')) return; if (ui.key(k)) return; if (mode !== 'play' || busy) return; if (k === 'ok') use(); else if (k === 'back') menu(); }
  function menu() { if (mode !== 'play' || busy) return; const t = ui.panels[ui.panels.length - 1]; if (t) { if (t.cls === 'menu') ui.back(); return; } if (G.ui || G.stack.length || G.race) return; sound.play('open_menu'); route = null; ui.menu(); }
  addEventListener('keydown', (e) => { const ty = document.activeElement && document.activeElement.id === 'kname', k = KEY[e.code]; if (!k || e.ctrlKey || e.metaKey || e.altKey || !ui) return; if (ty && !['Enter', 'Escape'].includes(e.code)) return; e.preventDefault(); body.classList.add('keys'); if (['up', 'down', 'left', 'right'].includes(k)) { held.add(k); if (ui.area() || ui.picking || (fight && fight.ring)) press(k, e.repeat); return; } press(k, e.repeat); });
  addEventListener('keyup', (e) => { const k = KEY[e.code]; if (k) held.delete(k); }); addEventListener('blur', () => { held.clear(); stick.on = false; });
  /* gamepad: stick or cross to walk, A to talk and tap, B back, Start for the menu */
  function gamepad() { const g = navigator.getGamepads && [...navigator.getGamepads()].find(Boolean); if (!g) { pad.x = pad.y = 0; return; } const b = (i) => g.buttons[i] && g.buttons[i].pressed, now = { ok: b(0) || b(2), back: b(1), menu: b(9) || b(3), up: b(12) || g.axes[1] < -0.6, down: b(13) || g.axes[1] > 0.6, left: b(14) || g.axes[0] < -0.6, right: b(15) || g.axes[0] > 0.6 }; pad.x = b(14) ? -1 : b(15) ? 1 : g.axes[0] || 0; pad.y = b(12) ? -1 : b(13) ? 1 : g.axes[1] || 0; for (const k in now) { if (now[k] && !pad.was[k]) { body.classList.add('keys'); if (['up', 'down', 'left', 'right'].includes(k)) { if (ui.area() || ui.picking) press(k); } else press(k); } } pad.was = now; if (ui.area() || G.ui) pad.x = pad.y = 0; }

  /* ---------------- fingers and mouse ---------------- */
  const down = new Map(); addEventListener('pointerdown', (e) => {
    sound.init(); body.classList.remove('keys'); if (!ui) return; const on = e.target.closest && e.target.closest('button, a, input, label, .win, #talk'); if (fight && fight.ring) { fight.press(); return; } if (on) return; if (ui.cardUp) { ui.cardUp.end(); return; } if (ui.typing && !ui.choice) { ui.advance(); return; } if (mode !== 'play' || busy || ui.open) return; down.set(e.pointerId, { x: e.clientX, y: e.clientY, t: performance.now(), touch: e.pointerType !== 'mouse' });
  });
  addEventListener('pointermove', (e) => { const d = down.get(e.pointerId); if (!d) return; const dx = e.clientX - d.x, dy = e.clientY - d.y, l = hyp(dx, dy); if (d.touch) { if (!d.st && l > 12 && !stick.on && !G.ui) { d.st = true; stick.on = true; stick.id = e.pointerId; stick.x = d.x; stick.y = d.y; route = null; const s = $('#stick'); s.hidden = false; s.style.left = d.x / L.s + 'px'; s.style.top = d.y / L.s + 'px'; } if (d.st) { const R = 55 * L.s, k = Math.min(1, l / R); stick.dx = l ? dx / l * k : 0; stick.dy = l ? dy / l * k : 0; $('#stick i').style.transform = `translate(${stick.dx * 52}px,${stick.dy * 52}px)`; } } else if (l > 8 && performance.now() - (d.m || 0) > 160) { d.m = performance.now(); d.drag = true; if (calm()) { const [x, y] = ground(e.clientX, e.clientY); walkTo(x, y); } } });
  const lift = (e) => { const d = down.get(e.pointerId); down.delete(e.pointerId); if (stick.on && stick.id === e.pointerId) { stick.on = false; stick.dx = stick.dy = 0; $('#stick').hidden = true; } if (d && !d.st && !d.drag && e.type === 'pointerup' && performance.now() - d.t < 450) tapAt(e.clientX, e.clientY); }; addEventListener('pointerup', lift); addEventListener('pointercancel', lift);
  $('#use').addEventListener('pointerdown', (e) => { e.preventDefault(); use(); }); $('#menu-btn').addEventListener('click', () => { sound.init(); menu(); });

  /* ---------------- the title ---------------- */
  function title() {
    mode = 'title'; ui.hud(false); ui.hush(); pic.classList.remove('on'); picture = 'none'; busy = false; fight = null; ui.fightOff(); while (ui.panels.length) ui.close(); const m = FK.mapOf('reedwick0'); V.S = { quests: {}, flags: {} }; V.setMap(m, { quests: {}, flags: {} }); V.K = FK.SKY.dusk; V.cam.pitch = 0.62; V.cam.tall = 9.4; veil.a = 1; veil.c = [0, 0, 0]; fadeTo(0, 1); sound.music('title');
    const L0 = FK.Save.list(), i = L0.reduce((b, s, j) => (s && (b < 0 || s.time > L0[b].time) ? j : b), -1), lastSlot = FK.store.get('ff.frogknight.last'), j = lastSlot !== null && L0[+lastSlot] ? +lastSlot : i; ui.win('title', { stuck: true, draw: (e) => { const s = j >= 0 ? L0[j] : null; e.innerHTML = `<div class="logo"><b>Frog Knight</b><small>A folded land. An empire of scissors. One small knight.</small></div><div class="go">${s ? `<button class="ok" data-first data-a="on">Go on<small>${esc(s.name)}, level ${s.heroes.fenn.lv}, ${esc(FK.MAPS[s.map] ? FK.MAPS[s.map].name : '')}</small></button>` : ''}<button class="${s ? '' : 'ok'}" ${s ? '' : 'data-first'} data-a="new">New story</button><div>${s ? '<button data-a="load">Stories</button>' : '<button data-a="how">How to play</button>'}<button data-a="set">Settings</button><a href="../games/">Games</a></div></div>`; }, act: (a) => { sound.init(); sound.play('click'); full(); if (a === 'on') begin(j, L0[j]); if (a === 'set') ui.settings(); if (a === 'how') ui.howto(); if (a === 'load') ui.slots('load', (n) => begin(n, FK.Save.read(n))); if (a === 'new') { const free = FK.Save.list().findIndex((q) => !q), go = (n) => ui.askName('Fenn', (name) => begin(n, null, name)); if (free >= 0) go(free); else ui.slots('new', go); } } });
  }
  function begin(n, s, name) { slot = n; FK.store.set('ff.frogknight.last', String(n)); while (ui.panels.length) ui.close(); G.events.length = 0; last = null; over = null; offers.length = 0; mode = 'play'; spot = null; if (s) G.load(s); else G.fresh(name); const PR = globalThis.FF && FF.Profile; if (PR) try { PR.updateGame('frog-knight', (g) => { g.played = (g.played || 0) + (s ? 0 : 1); }); } catch { /* not important */ } veil.a = 1; veil.c = [0, 0, 0]; fadeTo(0, 1.4); pump(); }
  let tried = false; function full() { if (!touch || tried) return; tried = true; const el = document.documentElement; try { const p = el.requestFullscreen ? el.requestFullscreen({ navigationUI: 'hide' }) : el.webkitRequestFullscreen && el.webkitRequestFullscreen(); if (p && p.then) p.then(() => screen.orientation && screen.orientation.lock && screen.orientation.lock('landscape').catch(() => {})).catch(() => {}); } catch { /* iPhones cannot */ } }
  function drawTitle(dt, o) { const t = V.t, c = V.cam; c.x = 27 + Math.sin(t * 0.07) * 2.2; c.y = 30.9 + Math.cos(t * 0.05) * 0.5; c.z = 0; V.spent = 0; V.begin(); V.aim({}); V.stills(); for (const [n, x, y, d, l] of [['fenn', 25.6, 31.5, 's', 'reedblade,reedmail'], ['pip', 27.4, 31.35, 's', ''], ['brindle', 29.1, 31.6, 's', '']]) V.body({ art: n, x, y, z: V.m.height(x, y), dir: d, anim: 'idle', look: l, mood: 'happy' }, { sil: false }); V.airs(dt); V.show(dt, { lights: V.lamps(), ...o, focusY: P.see(27, 32, 0)[1] }); }

  /* ---------------- the clock ---------------- */
  let then = 0, stepD = 0; const pg = pic.getContext('2d'); pg.imageSmoothingEnabled = false;
  function tick(dt) {
    if (mode === 'load') return; gamepad(); const o = veils(dt); ui.step(dt); ui.panelStep(dt);
    if (mode === 'title') { drawTitle(dt, o); return; } if (picture !== 'none' || +getComputedStyle(pic).opacity > 0.02) { picT += dt; if (picture !== 'none') { FK.Art.picture(pg, picture, picT); } }
    if (fight) { fight.draw(dt, o); return; } const stop = busy || ui.panels.some((p) => !G.ui || p.cls === 'made'); if (!stop) { const calmNow = !G.ui && !G.stack.length, was = [G.me.x, G.me.y]; G.step(dt, calmNow ? steer() : {}); if (G.events.length || G.ui !== last) pump(); if (!busy) { const d = hyp(G.me.x - was[0], G.me.y - was[1]); if (d < 1) stepD += d; if (stepD > 0.86) { stepD = 0; const g = FK.GROUND[G.map.g[G.map.i(G.me.x, G.me.y)]]; sound.play('step', { on: g.step }); } } }
    if (calm() && !ui.open) { since += dt; if (want || since > 45) save(); if (offers.length) { const g = offers.shift(); ui.offer(g, () => {}); } }
    const near = calm() && !ui.open ? G.near() : null, free = !busy && !ui.open; ar -= dt; if (ar <= 0) { ar = 0.25; arrow = calm() ? G.arrow() : null; if (arrow) arrow.here = hyp(arrow.x - G.me.x, arrow.y - G.me.y) < 1.6; } world.low = G.ui && (G.ui.kind === 'choice' ? 2 : G.ui.kind === 'say' ? 1 : 0); ui.hud(!busy && !ui.open && (calm() || !!G.race), near, arrow); world.draw(dt, { ...o, talking: !!ui.typing && ui.typing.n < ui.typing.text.length, target: free && arrow && arrow.map === G.S.map ? arrow : null });
  }
  let ar = 0, arrow = null;
  function loop(now) { requestAnimationFrame(loop); if (ended || document.hidden || api.still) { then = now; return; } const ms = now - then; then = now; if (mode === 'play') watch(ms); tick(Math.min(0.05, ms / 1000)); }
  document.addEventListener('visibilitychange', () => { if (document.hidden) { sound.suspend(); if (mode === 'play') save(); } else sound.resume(); }); addEventListener('pagehide', () => { if (mode === 'play') save(); });

  /* ---------------- starting ---------------- */
  const api = (FK.page = { G, sound, get ui() { return ui; }, get view() { return V; }, get painter() { return P; }, get world() { return world; }, get fight() { return fight; }, get mode() { return mode; }, get busy() { return busy; }, get route() { return route; }, calm: () => calm(), begin, title, pump, tick, save, tapAt, walkTo, ground, use, press, auto: false, speed: 1, still: false, ready: false });
  const rest = () => new Promise((r) => setTimeout(r, 0)), bar = (x) => { $('#load i').style.width = x + '%'; };
  (async () => {
    resize(); bar(12); await rest(); try { P = new FK.Painter(canvas, clamp(level(), 0, 3)); } catch (e) { console.error(e); } if (!P) { $('#load').hidden = true; $('#bad').hidden = false; return; } canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); ended = true; $('#bad h2').textContent = 'The picture stopped'; $('#bad p').textContent = 'Your device ran low on graphics memory. Load the page again: your story is saved.'; $('#bad').hidden = false; });
    bar(30); await rest(); await FK.paintStacks(P); bar(70); await rest(); V = new FK.View(P); world = new FK.World(V, G); ui = new FK.UI({ sound, painter: P, game: () => G, touch }); ui.quit = () => { save(); title(); }; ui.onSettings = () => { setLevel(); }; resize(); V.aim(); bar(88); await rest(); if (document.fonts && document.fonts.load) await Promise.race([Promise.all(['600 20px "Pixelify Sans"', '600 20px "Jersey 10"', '500 20px Alegreya', '700 20px Alegreya'].map((f) => document.fonts.load(f))), new Promise((r) => setTimeout(r, 2500))]).catch(() => {});
    title(); bar(100); $('#load').classList.add('out'); setTimeout(() => { $('#load').hidden = true; }, 600); api.ready = true; requestAnimationFrame((t) => { then = t; loop(t); });
  })();
})(globalThis.FK);
