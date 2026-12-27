/* Tank Dynamics — everything flat over the 3D picture: angle, power, wind, turn order, little map, names and damage numbers.
 * Drawn on its own canvas, in HUD units: L.w wide and L.h high (720, or more on squarer screens). The weapon buttons, FIRE
 * and the arrow pads are page elements over it (index.html), so they are real buttons. */
'use strict';
(function (TD) {
  const FONT = 'Fredoka, "Arial Rounded MT Bold", system-ui, sans-serif', DISPLAY = '"Lilita One", Fredoka, system-ui, sans-serif', INK = '#14102b', { PI, sin, cos, min, max, abs, round, ceil } = Math;
  const HP = (k) => (k > 0.5 ? '#6fe38f' : k > 0.25 ? '#ffd23f' : '#ff5470');
  function panel(g, x, y, w, h, r, fill = 'rgba(18,14,44,.62)') { g.fillStyle = fill; TD.roundRect(g, x, y, w, h, r); g.fill(); g.strokeStyle = 'rgba(255,255,255,.13)'; g.lineWidth = 1.5; g.stroke(); }
  function text(g, s, x, y, size, color, align = 'left', weight = 700) { g.font = `${weight} ${size}px ${FONT}`; g.textAlign = align; g.fillStyle = color; g.fillText(s, x, y); }
  function outlined(g, s, x, y, size, color, align = 'center', font = DISPLAY, weight = 400) { g.font = `${weight} ${size}px ${font}`; g.textAlign = align; g.lineJoin = 'round'; g.lineWidth = size * 0.2; g.strokeStyle = INK; g.strokeText(s, x, y); g.fillStyle = color; g.fillText(s, x, y); }
  TD.outlined = outlined;
  const bar = (g, x, y, w, h, k, color, back = 'rgba(0,0,0,.5)') => { g.fillStyle = back; TD.roundRect(g, x, y, w, h, h / 2); g.fill(); if (k > 0.001) { g.fillStyle = color; TD.roundRect(g, x, y, max(h, w * min(1, k)), h, h / 2); g.fill(); } };
  const faces = {}; /** The little portraits: art/<id>.webp */
  const face = (id) => faces[id] || (faces[id] = Object.assign(new Image(), { src: 'art/' + id + '.webp' }));

  class Hud {
    constructor() { this.banner = null; this.power = 0; this.shown = new Map(); this.map = null; this.mapAt = -1; }
    say(s, color = '#ffe35a', sub = '', dur = 1.6) { this.banner = { text: s, color, sub, t: 0, dur }; }

    /** st: { dt, time, localTurn, keys (show keyboard help), touch, L: { w, h } , calm } */
    draw(g, m, R, st) {
      const t = m.activeTank, L = st.L, pad = L.pad || 0, big = st.touch ? 1.32 : 1, low = st.touch ? min(1.35, (L.w / 2 - 264 - pad) / 294) : 1; this.L = L; this.mid = L.w / 2 - (st.touch ? 0 : 34);
      const grow = (x, y, k, f) => { g.save(); g.translate(x, y); g.scale(k, k); g.translate(-x, -y); f(); g.restore(); }; // small print gets bigger on a phone
      this.tags(g, m, R, st); this.edges(g, m, R, st); this.floats(g, R); if (R.guide) this.guide(g, R);
      const boss = m.tanks.find((q) => q.parts); if (boss && !(R.fxOf(boss.i).dead > 3)) grow(this.mid, L.h - 8, low, () => this.boss(g, m, boss, st));
      grow(L.w / 2, 8, big, () => this.wind(g, m, st)); grow(14 + pad, 8, big, () => this.order(g, m, st, boss)); grow(L.w - 14 - pad, 8, big, () => this.mini(g, m, R)); if (t) grow(this.mid, L.h - 8, low, () => this.bottom(g, m, t, st)); grow(14 + pad, 64, big, () => this.speech(g, st)); this.say2(g, st);
    }
    say2(g, st) {
      const b = this.banner, L = this.L; if (!b) return; b.t += st.dt; const k = b.t / b.dur; if (k >= 1) { this.banner = null; return; }
      const pop = min(1, k / 0.1), a = k > 0.8 ? (1 - k) / 0.2 : 1, s = 0.7 + 0.3 * (1 - (1 - pop) ** 3) + 0.08 * sin(pop * PI); g.save(); g.globalAlpha = a; g.translate(L.w / 2, L.h * 0.3); g.scale(s, s); outlined(g, b.text, 0, 0, b.text.length > 18 ? 52 : 66, b.color); if (b.sub) outlined(g, b.sub, 0, 38, 23, '#ffffff', 'center', FONT, 700); g.restore();
    }

    /** Somebody says something: a face and a speech bubble at the top left. */
    quip(id, words, dur = 3) { this.bubble = { id, words, t: 0, dur, lines: null }; }
    quiet() { if (this.bubble) this.bubble.dur = min(this.bubble.dur, this.bubble.t + 0.15); }
    get talking() { return !!this.bubble; }
    speech(g, st) {
      const b = this.bubble; if (!b) return; b.t += st.dt; if (b.t > b.dur) { this.bubble = null; return; } const w = 380, x = 14 + (this.L.pad || 0), y = 92, k = min(1, b.t / 0.16), out = min(1, (b.dur - b.t) / 0.15); g.save(); g.globalAlpha = min(k, out); g.translate(x - 30 * (1 - k), y); g.font = `500 21px ${FONT}`;
      if (!b.lines) { b.lines = ['']; for (const q of b.words.split(' ')) { const n = b.lines.length - 1, s = b.lines[n] ? b.lines[n] + ' ' + q : q; if (g.measureText(s).width > w - 116) b.lines.push(q); else b.lines[n] = s; } } const h = max(76, b.lines.length * 26 + 26), prof = b.id === 'prof'; g.fillStyle = prof ? '#ffe9c7' : '#ffffff'; TD.roundRect(g, 90, 0, w - 74, h, 22); g.fill(); g.beginPath(); g.moveTo(96, h / 2 - 11); g.lineTo(78, h / 2 + 3); g.lineTo(96, h / 2 + 15); g.fill(); g.textAlign = 'left'; g.fillStyle = INK; b.lines.forEach((l, i) => g.fillText(l, 112, h / 2 + 8 + (i - (b.lines.length - 1) / 2) * 26)); this.head(g, b.id, 40, h / 2 + 3 * abs(sin(st.time * 9)) * (b.t < 1.6 ? 1 : 0), 78); g.restore();
    }
    /** Before a battle: only the name, between two dark bars. */
    film(g, L, dt) { this.L = L; g.fillStyle = 'rgba(12,9,30,.85)'; g.fillRect(0, 0, L.w, 58); g.fillRect(0, L.h - 58, L.w, 58); const b = this.banner; if (!b) return; b.t += dt; const k = b.t / b.dur; if (k >= 1) { this.banner = null; return; } const a = min(1, b.t / 0.3, (b.dur - b.t) / 0.4), s = 0.85 + 0.15 * (1 - (1 - min(1, b.t / 0.35)) ** 3); g.save(); g.globalAlpha = a; g.translate(L.w / 2, L.h - 128); g.scale(s, s); outlined(g, b.text, 0, 0, 84, b.color); if (b.sub) outlined(g, b.sub, 0, 44, 27, '#ffffff', 'center', FONT, 700); g.restore(); }

    /* ---------------- on the battlefield ---------------- */
    tags(g, m, R, st) {
      for (const t of m.tanks) {
        if (t.parts || R.fxOf(t.i).sunk || !t.alive) continue; const a = R.pos(t), [x, y, k] = R.X(a[0], a[1] + 4.9), s = min(1.15, max(0.62, k / 28)), act = t.i === m.active && m.phase === 'aim', team = TD.TEAM_COLORS[t.team % 4]; if (x < -60 || x > this.L.w + 60) continue;
        let hp = this.shown.get(t.i); if (hp === undefined) hp = t.hp; hp += (t.hp - hp) * min(1, st.dt * 5); this.shown.set(t.i, hp);
        g.save(); g.translate(x, y); g.scale(s, s); outlined(g, t.name.slice(0, 16), 0, -13, 18, '#ffffff', 'center', FONT, 700); g.fillStyle = INK; TD.roundRect(g, -39, -8, 78, 12, 6); g.fill(); bar(g, -36, -5, 72, 6, hp / t.maxHp, '#ffffff', 'rgba(255,255,255,.15)'); bar(g, -36, -5, 72, 6, t.hp / t.maxHp, HP(t.hp / t.maxHp), 'rgba(0,0,0,0)');
        if (t.shield > 0) bar(g, -36, 6, 72, 4, t.shield / 260, '#58c4ff'); if (t.frozen) outlined(g, 'FROZEN', 0, 24, 13, '#9fe8ff', 'center', FONT, 700);
        if (act) { const b = -34 - 5 * abs(sin(st.time * 4)); g.fillStyle = team; g.strokeStyle = INK; g.lineWidth = 4; g.lineJoin = 'round'; g.beginPath(); g.moveTo(-13, b - 14); g.lineTo(13, b - 14); g.lineTo(0, b); g.closePath(); g.stroke(); g.fill(); } g.restore();
      }
    }
    /** Arrows at the side for tanks that are out of the picture, with how far away they are. */
    edges(g, m, R, st) {
      const L = this.L, t = m.activeTank; if (!t || m.phase !== 'aim' || R.cam.h > 60) return; const used = { l: 0, r: 0 };
      for (const o of m.tanks) { if (!o.alive || o.i === t.i) continue; const [x] = R.X(o.x, o.y + 1), left = x < 20, right = x > L.w - 20; if (!left && !right) continue; const n = left ? used.l++ : used.r++, X = left ? 20 : L.w - 20, Y = L.h * (st.touch ? 0.41 : 0.33) + n * 52, d = left ? 1 : -1, c = TD.TEAM_COLORS[o.team % 4]; g.save(); g.translate(X + (4 * sin(st.time * 4)) * -d, Y); panel(g, d > 0 ? 0 : -92, -21, 92, 42, 21, 'rgba(18,14,44,.72)'); g.fillStyle = c; g.beginPath(); g.moveTo(-13 * d, 0); g.lineTo(3 * d, -11); g.lineTo(3 * d, 11); g.fill(); this.head(g, o.id, 24 * d, 0, 34); text(g, round(abs(o.x - t.x)) + ' m', d > 0 ? 44 : -44, 6, 15, '#fff', d > 0 ? 'left' : 'right'); g.restore(); }
    }
    head(g, id, x, y, size) { const i = face(id); if (!i.complete || !i.naturalWidth) return; const c = TD.HEADS[id] || [0.5, 0.35, 0.5], w = i.naturalWidth, h = i.naturalHeight, s = w * c[2]; g.drawImage(i, c[0] * w - s / 2, c[1] * h - s / 2, s, s, x - size / 2, y - size / 2, size, size); }
    floats(g, R) { for (const f of R.floaters) { const [x, y, k] = R.X(f.x, f.y), u = f.t / f.life, pop = min(1, f.t / 0.14), s = (f.word ? 40 : 38) * f.scale * (0.5 + 0.5 * pop + 0.25 * sin(pop * PI)) * min(1.1, max(0.7, k / 26)); g.globalAlpha = u > 0.7 ? (1 - u) / 0.3 : 1; outlined(g, f.text, x, y - 46 * (1 - (1 - u) ** 2), s, f.color); } g.globalAlpha = 1; }
    guide(g, R) { const P = R.guide; for (let k = 2; k < P.length; k += 2) { const a = 1 - k / P.length, [x, y] = R.X(P[k], P[k + 1]); g.globalAlpha = a; g.fillStyle = INK; g.beginPath(); g.arc(x, y, 6.4, 0, 6.29); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(x, y, 4.4, 0, 6.29); g.fill(); } g.globalAlpha = 1; }

    /* ---------------- around the edge ---------------- */
    boss(g, m, b, st) {
      const L = this.L, w = min(560, L.w * 0.4), x = this.mid - w / 2; this.up = (this.up ?? 0) + ((m.phase === 'aim' && !(m.activeTank && m.activeTank.parts) ? 1 : 0) - (this.up ?? 0)) * min(1, st.dt * 7); const y = L.h - 66 - 71 * this.up; let hp = this.shown.get('b') ?? b.hp; hp += (b.hp - hp) * min(1, st.dt * 4); this.shown.set('b', hp); const open = !m.covered(b);
      outlined(g, b.name, this.mid, y - 6, 22, b.raging ? '#ff6a4a' : '#ffd8a0'); g.fillStyle = INK; TD.roundRect(g, x - 4, y, w + 8, 20, 10); g.fill(); bar(g, x, y + 4, w, 12, hp / b.maxHp, '#ffffff', 'rgba(255,255,255,.12)'); bar(g, x, y + 4, w, 12, b.hp / b.maxHp, open ? '#ff7a3a' : '#9a86b8', 'rgba(0,0,0,0)');
      const n = b.parts.length, pw = (w - 10 * (n - 1)) / n; b.parts.forEach((p, i) => { const X = x + i * (pw + 10); bar(g, X, y + 25, pw, 7, p.hp / p.maxHp, p.armour ? '#ffc94a' : '#ff8ab0'); text(g, p.alive ? p.name : 'broken', X + pw / 2, y + 46, 13.5, p.alive ? 'rgba(255,255,255,.85)' : 'rgba(255,255,255,.4)', 'center'); });
    }
    bottom(g, m, t, st) {
      const L = this.L, mine = st.localTurn, aim = m.phase === 'aim', X = this.mid, Y = L.h - 72; if (t.parts || !aim) return; const def = t.def, w = min(470, L.w * 0.36), x = X - w / 2 + 40;
      if (!mine) { text(g, t.name + ' is aiming…', X, Y + 44, 18, 'rgba(255,255,255,.85)', 'center'); return; }
      panel(g, x - 96, Y - 6, w + 116, 70, 24);
      const cx = x - 44, cy = Y + 46, r = 40, f = t.facing, sc = (deg) => { const a = TD.launchAngle(f, deg, t.tilt); return [cos(a), -sin(a)]; }, a0 = TD.launchAngle(f, def.aimMin, t.tilt), a1 = TD.launchAngle(f, def.aimMax, t.tilt); // the angle
      g.strokeStyle = 'rgba(255,255,255,.14)'; g.lineWidth = 8; g.beginPath(); g.arc(cx, cy, r, PI, 0); g.stroke(); g.strokeStyle = 'rgba(111,227,143,.75)'; g.beginPath(); g.arc(cx, cy, r, -max(a0, a1), -min(a0, a1)); g.stroke();
      if (t.lastAim >= 0) { const [dx, dy] = sc(t.lastAim); g.strokeStyle = 'rgba(255,255,255,.4)'; g.lineWidth = 3; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + dx * r, cy + dy * r); g.stroke(); }
      const [dx, dy] = sc(t.aim); g.strokeStyle = '#ffe35a'; g.lineWidth = 5; g.lineCap = 'round'; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + dx * (r + 2), cy + dy * (r + 2)); g.stroke(); g.lineCap = 'butt'; g.fillStyle = '#ffe35a'; g.beginPath(); g.arc(cx, cy, 5, 0, 6.29); g.fill(); outlined(g, t.aim + '°', cx, cy + 14, 22, '#ffe35a');
      this.power += ((t.charging ? t.power : 0) - this.power) * (t.charging ? 1 : 0.2); const k = this.power / 100, h = 28; g.fillStyle = 'rgba(0,0,0,.5)'; TD.roundRect(g, x, Y + 8, w, h, 14); g.fill(); // the power
      if (k > 0.002) { const q = g.createLinearGradient(x, 0, x + w, 0); q.addColorStop(0, '#6fe38f'); q.addColorStop(0.55, '#ffd23f'); q.addColorStop(1, '#ff5470'); g.save(); TD.roundRect(g, x, Y + 8, w, h, 14); g.clip(); g.fillStyle = q; g.fillRect(x, Y + 8, w * k, h); g.fillStyle = 'rgba(255,255,255,.3)'; g.fillRect(x, Y + 11, w * k, 6); g.restore(); }
      g.fillStyle = 'rgba(255,255,255,.28)'; for (let i = 1; i < 10; i++) g.fillRect(x + w * i / 10 - 0.75, Y + (i === 5 ? 14 : 22), 1.5, i === 5 ? 16 : 8);
      if (t.lastPower >= 0) { const q = x + w * t.lastPower / 100; g.fillStyle = '#fff'; g.beginPath(); g.moveTo(q, Y + 7); g.lineTo(q - 7, Y - 4); g.lineTo(q + 7, Y - 4); g.fill(); g.fillRect(q - 1, Y + 6, 2, h + 2); }
      if (t.charging) outlined(g, round(t.power) + '', x + w * k, Y - 10, 26, '#ffe35a'); else text(g, st.touch ? 'hold FIRE, let go to shoot' : 'hold SPACE, let go to shoot', X + 40, Y + 28, 15, 'rgba(255,255,255,.8)', 'center');
      text(g, 'FUEL', x, Y + 55, 12.5, 'rgba(255,255,255,.65)'); bar(g, x + 40, Y + 46, w * 0.42, 8, t.fuel / def.fuel, '#5ab8ff'); const s = ceil(m.turnLeft / 60); if (aim) text(g, s + ' s', x + w, Y + 55, s <= 5 ? 18 : 14, s <= 5 ? '#ff5470' : 'rgba(255,255,255,.75)', 'right');
      if (t.boost) outlined(g, 'POWER SHOT', X + 40, Y + 55, 14, '#ff9a4a', 'center', FONT, 700); else if (st.keys && !t.lastAim) text(g, '← → drive   ↑ ↓ angle', X + 90, Y + 55, 12, 'rgba(255,255,255,.5)', 'center');
    }
    wind(g, m, st) {
      const cx = this.L.w / 2, cy = 42, w = m.wind, mag = Math.hypot(w.x, w.y), col = mag > 8 ? '#ff5470' : mag > 4 ? '#ffd23f' : '#6fe38f', kind = { gale: 'GALE', calm: 'CALM', storm: 'STORM' }[m.weather.kind]; panel(g, cx - 98, 10, 196, 62, 20); text(g, kind || 'WIND', cx, 27, 13, kind && kind !== 'CALM' ? '#ffd23f' : 'rgba(255,255,255,.65)', 'center');
      if (mag < 0.3) text(g, 'none', cx, 54, 20, '#fff', 'center'); else { const d = w.x < 0 ? -1 : 1, n = min(4, 1 + Math.floor(mag / 3)); for (let i = 0; i < 4; i++) { const on = i < n, u = (st.time * (1 + mag * 0.25) + i * -0.25) % 1; g.globalAlpha = on ? 0.45 + 0.55 * abs(sin(u * PI)) : 0.16; g.fillStyle = on ? col : '#fff'; const X = cx + d * (6 + i * 19) - d * 8; g.beginPath(); g.moveTo(X + d * 14, cy + 9); g.lineTo(X - d * 2, cy); g.lineTo(X + d * 4, cy + 9); g.lineTo(X - d * 2, cy + 18); g.fill(); } g.globalAlpha = 1; outlined(g, mag.toFixed(1), cx - d * 46, 60, 24, '#fff'); if (abs(w.y) > 1.2) text(g, w.y > 0 ? '▲' : '▼', cx - d * 82, 57, 13, col, 'center'); }
      if (m.suddenDeath) outlined(g, 'THE WATER IS RISING', cx, 94, 16, '#ff5470');
    }
    order(g, m, st, boss) {
      const list = m.tanks.filter((t) => t.alive).sort((a, b) => (a.i === m.active ? -1 : b.i === m.active ? 1 : a.delay - b.delay || a.lastTurn - b.lastTurn)).slice(0, 6); let x = 14 + (this.L.pad || 0); list.forEach((t, i) => { const act = i === 0 && t.i === m.active, s = act ? 58 : 44, y = 10, c = TD.TEAM_COLORS[t.team % 4]; g.save(); g.fillStyle = act ? c : 'rgba(18,14,44,.62)'; TD.roundRect(g, x, y, s, s, 14); g.fill(); g.save(); TD.roundRect(g, x + 3, y + 3, s - 6, s - 6, 11); g.clip(); g.fillStyle = act ? 'rgba(255,255,255,.85)' : 'rgba(255,255,255,.18)'; g.fillRect(x, y, s, s); this.head(g, t.id, x + s / 2, y + s / 2 + 1, s - 6); g.restore(); g.strokeStyle = c; g.lineWidth = 3; TD.roundRect(g, x + 1.5, y + 1.5, s - 3, s - 3, 12); g.stroke(); bar(g, x + 5, y + s + 4, s - 10, 5, t.hp / t.maxHp, HP(t.hp / t.maxHp)); if (!t.parts && t.ss >= TD.SS_MAX) outlined(g, '★', x + s - 6, y + 14, 16, '#ffe35a'); g.restore(); x += s + 8; });
    }
    mini(g, m, R) {
      const w = 184, h = 74, x = this.L.w - w - 14 - (this.L.pad || 0), y = 10, T = m.terrain; if (!this.map) { this.map = document.createElement('canvas'); this.map.width = 160; this.map.height = 72; }
      if (this.mapAt !== T.version && (this.mapWait = (this.mapWait || 0) - 1) < 0) { this.mapWait = 6; this.mapAt = T.version; const c = this.map.getContext('2d'), d = c.createImageData(160, 72), p = R.place.paint(10, 10, 0, { cls: 1, up: 1, kind: 1, deep: 0, fresh: 0 }).c; for (let i = 0; i < 160; i++) for (let j = 0; j < 72; j++) { const k = T.cells[(j * 4 + 2) * TD.COLS + i * 4 + 2], o = ((71 - j) * 160 + i) * 4, top = k && !T.cells[min(TD.ROWS - 1, j * 4 + 10) * TD.COLS + i * 4 + 2]; if (!k) continue; const q = k === 3 ? [1, 0.5, 0.8] : top ? p : [p[0] * 0.5 + 0.18, p[1] * 0.5 + 0.13, p[2] * 0.5 + 0.13]; d.data[o] = q[0] * 255; d.data[o + 1] = q[1] * 255; d.data[o + 2] = q[2] * 255; d.data[o + 3] = 235; } c.putImageData(d, 0, 0); }
      panel(g, x - 6, y, w + 12, h + 10, 14); g.save(); TD.roundRect(g, x, y + 5, w, h, 9); g.clip(); g.drawImage(this.map, x, y + 5, w, h); const sx = w / TD.WORLD_W, sy = h / TD.WORLD_H, by = y + 5 + h; g.fillStyle = 'rgba(80,160,255,.55)'; g.fillRect(x, by - m.water * sy, w, m.water * sy);
      const c = R.cam, hw = c.h * c.aspect / 2; g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 1.5; g.strokeRect(x + (c.x - hw) * sx, by - (c.y + c.h / 2) * sy, hw * 2 * sx, c.h * sy); if (m.bolt) { g.fillStyle = '#9fb8ff'; g.fillRect(x + m.bolt.x * sx - 1.5, y, 3, h + 5); } for (const q of m.crates) { g.fillStyle = '#ffc94a'; g.fillRect(x + q.x * sx - 3, by - min(72, q.y) * sy - 5, 6, 6); }
      for (const t of m.tanks) if (t.alive) { g.fillStyle = TD.TEAM_COLORS[t.team % 4]; g.strokeStyle = t.i === m.active ? '#fff' : INK; g.lineWidth = 2; g.beginPath(); g.arc(x + t.x * sx, by - (t.y + (t.parts ? 5 : 1)) * sy, t.parts ? 8 : 4.5, 0, 6.29); g.fill(); g.stroke(); } g.fillStyle = '#fff'; for (const p of m.projectiles) g.fillRect(x + p.x * sx - 2, by - min(72, p.y) * sy - 2, 4, 4); g.restore();
    }
  }
  /** Where the face is in each portrait: middle across, middle down, how wide (all as parts of the picture's width/height). */
  TD.TEAM_COLORS = ['#3fa9ff', '#ff4f6a', '#ffd23f', '#5de08a'];
  TD.roundRect = (g, x, y, w, h, r) => { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); };
  TD.HEADS = { froggo: [0.52, 0.2, 0.62], blaze: [0.56, 0.24, 0.66], frostbite: [0.48, 0.2, 0.6], roborex: [0.53, 0.2, 0.58], nova: [0.53, 0.27, 0.58], bubbles: [0.52, 0.2, 0.64], snapbot: [0.62, 0.32, 0.72], prof: [0.5, 0.26, 0.86], crab: [0.5, 0.5, 1], mole: [0.5, 0.5, 1], mammoth: [0.5, 0.5, 1], boombox: [0.5, 0.5, 1], turtle: [0.45, 0.5, 1] };
  TD.Hud = Hud; TD.face = face;
})(globalThis.TD);
