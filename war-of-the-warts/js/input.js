/* War of the Warts: mouse, touch, keyboard and game controllers become the same few buttons.
 *   input.read(player, g) -> { x, y, fire, guard, reload, bomb, fury }     once for every step of the game
 * A press shorter than one step still counts. */
'use strict';
(function (WW) {
  const { clamp } = WW, { abs, max, min, hypot } = Math, KEYS = { ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right', ArrowUp: 'up', KeyW: 'up', ArrowDown: 'down', KeyS: 'down', Space: 'fire', ShiftLeft: 'guard', ShiftRight: 'guard', KeyE: 'guard', KeyQ: 'guard', KeyR: 'reload', KeyG: 'bomb', KeyB: 'bomb', KeyF: 'fury', Enter: 'fury' };
  WW.Input = function (hooks) {
    const mk = () => ({ x: 0, y: 0, vx: 0, vy: 0, dx: 0, dy: 0, held: {}, tap: {} }), P = [mk(), mk()], I = { P, players: 1, device: matchMedia('(pointer: coarse)').matches ? 'touch' : 'mouse' }; let pads = [], menuWas = {}; const fingers = new Map();
    const use = (d) => { if (I.device !== d) { I.device = d; hooks.device(d); } };
    const press = (i, a, from) => { (P[i].held[a] = P[i].held[a] || new Set()).add(from); P[i].tap[a] = true; }, let1 = (i, a, from) => { if (P[i].held[a]) P[i].held[a].delete(from); };
    const aim = (x, y, i = 0) => { P[i].x = clamp((x / innerWidth * 2 - 1) * (innerWidth / innerHeight) / (16 / 9), -1.6, 1.6); P[i].y = clamp(1 - y / innerHeight * 2, -1, 1); P[i].vx = P[i].vy = 0; };
    const keysFor = () => (I.players > 1 && !pads.length ? 1 : 0), ui = (e) => e.target.closest && e.target.closest('button,a,input,label,.box');
    I.clear = () => { fingers.clear(); for (const p of P) { p.held = {}; p.tap = {}; p.vx = p.vy = p.dx = p.dy = 0; } for (const b of document.querySelectorAll('#pad .down')) b.classList.remove('down'); }; I.centre = () => { P[0].x = I.players > 1 ? -0.3 : 0; P[1].x = 0.3; P[0].y = P[1].y = 0; };

    /* mouse: with two buttons down the browser sends no second "pointerdown", so these are the old events */
    addEventListener('mousemove', (e) => { if (I.quiet && performance.now() - I.quiet < 700) return; if (e.movementX || e.movementY) use('mouse'); if (hooks.playing()) aim(e.clientX, e.clientY); });
    addEventListener('mousedown', (e) => { if (I.quiet && performance.now() - I.quiet < 700) return; if (!hooks.playing() || ui(e)) return; e.preventDefault(); use('mouse'); aim(e.clientX, e.clientY); press(0, ['fire', 'bomb', 'guard'][e.button] || 'fire', 'm' + e.button); });
    addEventListener('mouseup', (e) => let1(0, ['fire', 'bomb', 'guard'][e.button] || 'fire', 'm' + e.button));
    /* touch: slide a thumb anywhere and the sights move by as much, like a mouse, so a hand never covers the target.
     * The round buttons do the rest. A thumb on Fire can slide too, so one hand is enough. */
    const down = (e) => { if (e.pointerType === 'mouse') return; I.quiet = performance.now(); use('touch'); if (!hooks.playing()) return; const b = e.target.closest && e.target.closest('#pad button'), a = b && b.id.slice(2); if (b) { e.preventDefault(); b.classList.add('down'); press(0, a, 't' + e.pointerId); if (a !== 'fire') return; } else if (ui(e)) return; fingers.set(e.pointerId, { x: e.clientX, y: e.clientY, t: e.timeStamp, v: 0 }); };
    const up = (e) => { if (e.pointerType === 'mouse') return; I.quiet = performance.now(); for (const a of ['fire', 'guard', 'reload', 'bomb', 'fury']) let1(0, a, 't' + e.pointerId); for (const b of document.querySelectorAll('#pad .down')) if (!P[0].held[b.id.slice(2)] || !P[0].held[b.id.slice(2)].size) b.classList.remove('down'); fingers.delete(e.pointerId); };
    /** A slow slide is exact, a quick one goes far. */
    const slide = (e) => { const f = fingers.get(e.pointerId); if (!f || !hooks.playing()) return; const dx = e.clientX - f.x, dy = e.clientY - f.y; f.v += (hypot(dx, dy) / max(4, e.timeStamp - f.t) - f.v) * 0.5; f.x = e.clientX; f.y = e.clientY; f.t = e.timeStamp; const k = WW.settings.aim * (1.15 + 1.5 * clamp((f.v - 0.12) / 1.1)) * 2 / innerHeight; P[0].dx += dx * k / (16 / 9); P[0].dy -= dy * k; };
    addEventListener('pointerdown', down); addEventListener('pointerup', up); addEventListener('pointercancel', up); addEventListener('pointermove', slide);
    addEventListener('keydown', (e) => { if (e.code === 'Escape' || e.code === 'KeyP') { if (!e.repeat) hooks.pause(); return; } const a = KEYS[e.code]; if (!a || !hooks.playing() || e.ctrlKey || e.metaKey || e.altKey) return; e.preventDefault(); if (e.repeat) return; if (['left', 'right', 'up', 'down', 'fire'].includes(a) && !I.duoKeys) use('keys'); press(keysFor(), a, e.code); });
    addEventListener('keyup', (e) => { const a = KEYS[e.code]; if (a) { let1(0, a, e.code); let1(1, a, e.code); } }); addEventListener('blur', () => I.clear());

    const BTN = { 7: 'fire', 5: 'fire', 0: 'fire', 6: 'guard', 4: 'guard', 2: 'reload', 1: 'bomb', 3: 'fury' };
    /** Once a frame: which controllers are there, and what they do in the menus. */
    I.poll = () => {
      pads = navigator.getGamepads ? [...navigator.getGamepads()].filter((q) => q && q.connected && q.buttons.length > 9) : []; pads.forEach((q, n) => { const i = I.players > 1 && (pads.length === 1 || n === 1) ? 1 : 0, was = q.id + q.index; for (const b in BTN) { const on = q.buttons[b] && (q.buttons[b].pressed || q.buttons[b].value > 0.4), has = P[i].held[BTN[b]] && P[i].held[BTN[b]].has(was + b); if (on && !has) { if (hooks.playing()) press(i, BTN[b], was + b); use('pad'); } else if (!on && has) let1(i, BTN[b], was + b); } P[i].stick = [q.axes[0] || 0, q.axes[1] || 0, q.axes[2] || 0, q.axes[3] || 0, (q.buttons[15] || {}).pressed ? 1 : (q.buttons[14] || {}).pressed ? -1 : 0, (q.buttons[12] || {}).pressed ? -1 : (q.buttons[13] || {}).pressed ? 1 : 0]; const now = { start: q.buttons[9].pressed, a: q.buttons[0].pressed, b: q.buttons[1].pressed, up: P[i].stick[1] < -0.6 || P[i].stick[5] < 0 || P[i].stick[0] < -0.6 || P[i].stick[4] < 0, down: P[i].stick[1] > 0.6 || P[i].stick[5] > 0 || P[i].stick[0] > 0.6 || P[i].stick[4] > 0 }, old = menuWas[was] || {}; for (const k in now) if (now[k] && !old[k]) { if (k === 'start') hooks.pause(); else if (!hooks.playing()) hooks.menu(k); } menuWas[was] = now; }); if (!pads.length) for (const p of P) p.stick = null;
    };
    I.read = (i, g) => {
      const p = P[i], on = (a) => !!(p.tap[a] || (p.held[a] && p.held[a].size)), s = p.stick, dead = (v) => (abs(v) < 0.16 ? 0 : (v - Math.sign(v) * 0.16) / 0.84); let dx = (on('right') ? 1 : 0) - (on('left') ? 1 : 0), dy = (on('up') ? 1 : 0) - (on('down') ? 1 : 0); if (s) { const a = dead(abs(s[0]) > abs(s[2]) ? s[0] : s[2]) + s[4], b = dead(abs(s[1]) > abs(s[3]) ? s[1] : s[3]) + s[5]; dx += a * (0.4 + 0.6 * abs(a)); dy -= b * (0.4 + 0.6 * abs(b)); }
      const wide = min(1.6, (innerWidth / innerHeight) / (16 / 9));
      if (p.dx || p.dy) { const q = g.players[i], slow = q && g.find(g.ray(q), 0.02) ? 0.62 : 1; p.x = clamp(p.x + p.dx * slow, -wide, wide); p.y = clamp(p.y + p.dy * slow, -1, 1); p.dx = p.dy = 0; } // over a monster the sights are a little sticky
      if (dx || dy || p.vx || p.vy) { const q = g.players[i], slow = q && g.find(g.ray(q), 0.02) ? 0.55 : 1, k = 0.2; p.vx += (clamp(dx, -1, 1) * 1.75 * slow - p.vx) * k; p.vy += (clamp(dy, -1, 1) * 2.1 * slow - p.vy) * k; if (!dx && abs(p.vx) < 0.02) p.vx = 0; if (!dy && abs(p.vy) < 0.02) p.vy = 0; p.x = clamp(p.x + p.vx / 60, -wide, wide); p.y = clamp(p.y + p.vy / 60, -1, 1); }
      const b = { x: p.x, y: p.y, fire: on('fire'), guard: on('guard'), reload: on('reload'), bomb: on('bomb'), fury: on('fury') }; p.tap = {}; return b;
    };
    return I;
  };
})(globalThis.WW);
