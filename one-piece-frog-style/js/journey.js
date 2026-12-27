/* One Piece Frog Style — the screens of the voyage: the sea chart, what a battle asks for, the stars, the lessons, and
 * the coloured button signs used in help texts. The rules behind them are in voyage.js. */
'use strict';
(function (OP) {
  const { W, H, clamp } = OP, TAU = Math.PI * 2;
  const { text, portrait, FONT } = OP.HUD;
  const UI = OP.UI, V = OP.Voyage;

  // ---------- button signs ----------
  const COLOR = { L: '#3b82d6', H: '#d62828', SP: '#f08a1c', HYPER: '#b03ad6', ASSIST: '#2f9a4a', TAG: '#555c75' };
  const KEY = { L: 'J', H: 'K', SP: 'L', HYPER: 'O', ASSIST: 'U', TAG: 'I' };
  const PAD = { L: 'A', H: 'X', SP: 'B', HYPER: 'Y', ASSIST: 'LB', TAG: 'RB' };
  const ARROW = { U: '↑', D: '↓' };
  /** The word on a button for whatever the player is holding: a phone, a keyboard or a gamepad. */
  function keyName(n) { return UI.isTouch && OP.Input.lastDevice !== 'gamepad' ? n : (OP.Input.lastDevice === 'gamepad' ? PAD : KEY)[n] || n; }
  /** Text with {L} {SP} {F} ... drawn as buttons, centred on x. facing turns {F} and {B} the right way. */
  function rich(ctx, s, x, y, size, facing = 1, col = '#ffffff') {
    const parts = s.split(/(\{\w+\})/).filter(Boolean).map((p) => {
      const n = p[0] === '{' && p.slice(1, -1); ctx.font = `${size}px ${FONT}`;
      if (!n) return { s: p, w: ctx.measureText(p).width };
      if (ARROW[n] || n === 'F' || n === 'B') { const a = ARROW[n] || ((n === 'F') === (facing > 0) ? '→' : '←'); return { sign: a, bg: '#f4f1e4', fg: '#1b1216', w: size * 1.35 }; }
      const t = keyName(n); return { sign: t, bg: COLOR[n], fg: '#ffffff', w: Math.max(size * 1.35, ctx.measureText(t).width + size * 0.7) };
    });
    const total = parts.reduce((n, p) => n + p.w, 0), k = Math.min(1, (W - 120) / total); ctx.save(); ctx.translate(x, y); ctx.scale(k, k); let at = -total / 2;
    for (const p of parts) {
      if (p.s) text(ctx, p.s, at, 0, size, col, 'left', '#1b1216', size * 0.16);
      else { const h = size * 1.3; ctx.beginPath(); ctx.roundRect ? ctx.roundRect(at + 2, -size * 0.98, p.w - 4, h, size * 0.3) : ctx.rect(at + 2, -size * 0.98, p.w - 4, h); ctx.fillStyle = p.bg; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = '#1b1216'; ctx.stroke(); ctx.font = `${size * 0.92}px ${FONT}`; ctx.textAlign = 'center'; ctx.fillStyle = p.fg; ctx.fillText(p.sign, at + p.w / 2, 0); }
      at += p.w;
    }
    ctx.restore();
  }
  function star(ctx, x, y, r, on, pop = 1) {
    ctx.save(); ctx.translate(x, y); ctx.scale(pop, pop); ctx.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * 0.46 : r; ctx.lineTo(Math.cos(a) * q, Math.sin(a) * q); } ctx.closePath();
    ctx.lineJoin = 'round'; ctx.lineWidth = r * 0.32; ctx.strokeStyle = '#1b1216'; ctx.stroke(); ctx.fillStyle = on ? '#ffd23d' : 'rgba(70,60,70,.75)'; ctx.fill();
    if (on) { ctx.beginPath(); ctx.arc(-r * 0.2, -r * 0.28, r * 0.17, 0, TAU); ctx.fillStyle = 'rgba(255,255,255,.75)'; ctx.fill(); } ctx.restore();
  }

  // ---------- the sea chart ----------
  const SPOT = [[118, 398], [226, 322], [330, 408], [436, 330], [520, 214], [636, 262], [668, 396], [788, 432], [880, 316], [836, 172], [1008, 206], [1142, 296]];
  const ISLE = { merry: [150, 236, 88], harbour: [402, 212, 82], ruins: [604, 144, 84], snow: [716, 330, 78], storm: [972, 386, 84], sky: [748, 132, 80], fire: [1122, 172, 92] };
  const INK = '#4a2f1c';
  let chart = null;
  const wob = (r, i) => r * (1 + 0.16 * Math.sin(i * 2.3) + 0.1 * Math.sin(i * 5.1 + 1));
  function land(c, x, y, rx, ry, col, seed) {
    for (const [k, a] of [[1.34, 0.14], [1.2, 0.22], [1.08, 0.3]]) { c.beginPath(); for (let i = 0; i <= 26; i++) { const t = i / 26 * TAU, q = wob(1, (i % 26) + seed); c.lineTo(x + Math.cos(t) * rx * q * k, y + Math.sin(t) * ry * q * k); } c.closePath(); c.strokeStyle = `rgba(40,90,110,${a})`; c.lineWidth = 2; c.stroke(); }
    c.beginPath(); for (let i = 0; i <= 26; i++) { const t = i / 26 * TAU, q = wob(1, (i % 26) + seed); c.lineTo(x + Math.cos(t) * rx * q, y + Math.sin(t) * ry * q); } c.closePath();
    const g = c.createLinearGradient(x, y - ry, x, y + ry); g.addColorStop(0, col[0]); g.addColorStop(1, col[1]); c.fillStyle = g; c.fill(); c.strokeStyle = INK; c.lineWidth = 3; c.stroke();
  }
  function shape(c, pts, fill, lw = 2.5) { c.beginPath(); pts.forEach((p) => c.lineTo(p[0], p[1])); c.closePath(); if (fill) { c.fillStyle = fill; c.fill(); } if (lw) { c.lineWidth = lw; c.strokeStyle = INK; c.lineJoin = 'round'; c.stroke(); } }
  function disc(c, x, y, r, fill, lw = 2.5) { c.beginPath(); c.arc(x, y, r, 0, TAU); c.fillStyle = fill; c.fill(); if (lw) { c.lineWidth = lw; c.strokeStyle = INK; c.stroke(); } }
  const ICON = {
    merry(c) { land(c, 0, 18, 70, 24, ['#9ccb72', '#e8d6a0'], 1); for (const [x, y, r] of [[-26, -6, 17], [2, -16, 22], [28, -4, 15]]) { shape(c, [[x - 3, y + 24], [x + 3, y + 24], [x + 3, y], [x - 3, y]], '#8a5a34', 2); disc(c, x, y, r, '#6fae4e'); } },
    harbour(c) { land(c, 0, 20, 74, 22, ['#c9a77c', '#e8d6a0'], 4); for (const [x, h, w, r] of [[-38, 34, 26, '#8d3b34'], [-8, 50, 28, '#39506b'], [24, 32, 30, '#5f4a6b']]) { shape(c, [[x - w / 2, 16], [x + w / 2, 16], [x + w / 2, 16 - h], [x - w / 2, 16 - h]], '#f0dfbf'); shape(c, [[x - w / 2 - 5, 16 - h], [x + w / 2 + 5, 16 - h], [x, -h - 2]], r); c.fillStyle = '#ffb83c'; c.fillRect(x - 6, 24 - h, 5, 7); c.fillRect(x + 3, 24 - h, 5, 7); } c.beginPath(); c.moveTo(-56, -14); c.quadraticCurveTo(0, 14, 54, -20); c.lineWidth = 2; c.stroke(); for (const [x, y] of [[-36, -6], [-14, 0], [10, -1], [34, -9]]) disc(c, x, y + 5, 6, '#ff6a3c', 2); },
    ruins(c) { land(c, 0, 22, 82, 24, ['#f0cf8c', '#e0b06a'], 7); for (const [x, h] of [[-46, 54], [-22, 34], [22, 58], [46, 42]]) { shape(c, [[x - 7, 20], [x + 7, 20], [x + 6, 20 - h], [x - 6, 20 - h]], '#ead2a2'); shape(c, [[x - 10, 20 - h], [x + 10, 20 - h], [x + 10, 13 - h], [x - 10, 13 - h]], '#d8b878'); } shape(c, [[-22, 24], [0, -6], [22, 24]], '#d9b47a'); },
    snow(c) { land(c, 0, 18, 70, 24, ['#ffffff', '#cfe2f4'], 11); shape(c, [[-44, 14], [-14, -44], [18, 14]], '#a9bedb'); shape(c, [[-24, -26], [-14, -44], [-3, -25], [-10, -20], [-16, -27]], '#ffffff', 2); shape(c, [[-4, 16], [24, -30], [52, 16]], '#bccde6'); shape(c, [[15, -15], [24, -30], [33, -15], [25, -11]], '#ffffff', 2); for (const x of [-46, -34, 44]) shape(c, [[x - 9, 20], [x, -6], [x + 9, 20]], '#3f7a5e', 2); },
    storm(c) { for (const [x, y, r] of [[-34, 0, 24], [0, -14, 34], [36, 0, 25], [6, 8, 26]]) disc(c, x, y, r, '#8a94aa', 3); for (const [x, y, r] of [[-34, 0, 22], [0, -14, 32], [36, 0, 23], [6, 8, 25]]) disc(c, x, y, r, '#a3adc2', 0); shape(c, [[4, 20], [-12, 48], [0, 46], [-8, 74], [22, 38], [8, 40], [18, 20]], '#ffd23d'); c.lineWidth = 3; c.strokeStyle = '#4f7f98'; for (const x of [-44, -26, 34, 50]) { c.beginPath(); c.moveTo(x, 32); c.lineTo(x - 8, 52); c.stroke(); } },
    sky(c) { for (const [x, y, r] of [[-46, 26, 16], [-22, 32, 19], [8, 34, 20], [36, 28, 17], [54, 24, 12]]) disc(c, x, y, r, '#ffffff', 2.5); shape(c, [[-40, 2], [40, 2], [22, 22], [6, 40], [-12, 24]], '#b79f86'); c.beginPath(); c.ellipse(0, 0, 44, 11, 0, 0, TAU); c.fillStyle = '#86c765'; c.fill(); c.stroke(); for (const x of [-16, 16]) shape(c, [[x - 4, -2], [x + 4, -2], [x + 4, -34], [x - 4, -34]], '#fbf6ea', 2); shape(c, [[-26, -34], [26, -34], [0, -50]], '#f0bf4a'); for (const [x, y, r] of [[-36, 30, 13], [-10, 36, 14], [22, 34, 14]]) disc(c, x, y, r, '#ffffff', 0); },
    fire(c) { land(c, 0, 26, 82, 22, ['#7a6468', '#a8887c'], 15); shape(c, [[-62, 26], [-20, -44], [20, -44], [62, 26]], '#6d5458'); shape(c, [[-20, -44], [-12, -30], [-16, 0], [-6, -8], [-2, 16], [6, -12], [14, -2], [12, -32], [20, -44]], '#ff7a24', 2); for (const [x, y, r] of [[-2, -58, 13], [12, -72, 17], [-10, -82, 14]]) disc(c, x, y, r, 'rgba(120,96,100,.8)', 0); },
  };
  function drawChart() {
    const c0 = document.createElement('canvas'); c0.width = W * 1.5; c0.height = H * 1.5; const c = c0.getContext('2d'); c.scale(1.5, 1.5);
    const g = c.createRadialGradient(W / 2, H * 0.4, 100, W / 2, H * 0.4, 800); g.addColorStop(0, '#f6e6c0'); g.addColorStop(0.7, '#e7cd98'); g.addColorStop(1, '#b98d54'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    let s = 7; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 2600; i++) { c.fillStyle = `rgba(${r() < 0.5 ? '120,80,40' : '255,248,224'},${r() * 0.1})`; c.fillRect(r() * W, r() * H, 1 + r() * 26, 1 + r() * 1.5); }
    for (let i = 0; i < 8; i++) { const x = r() * W, y = r() * H, q = 40 + r() * 110, k = c.createRadialGradient(x, y, 0, x, y, q); k.addColorStop(0, 'rgba(120,74,30,.12)'); k.addColorStop(1, 'rgba(120,74,30,0)'); c.fillStyle = k; c.fillRect(x - q, y - q, q * 2, q * 2); }
    const sea = c.createLinearGradient(0, 60, 0, 520); sea.addColorStop(0, 'rgba(96,170,186,.5)'); sea.addColorStop(1, 'rgba(56,130,160,.42)'); c.fillStyle = sea; c.beginPath(); c.rect(34, 74, W - 68, 440); c.fill(); c.lineWidth = 3; c.strokeStyle = INK; c.stroke(); c.lineWidth = 1.5; c.strokeRect(41, 81, W - 82, 426);
    c.save(); c.beginPath(); c.rect(41, 81, W - 82, 426); c.clip(); c.strokeStyle = 'rgba(74,47,28,.16)'; c.lineWidth = 1.2; for (let i = 0; i < 16; i++) { const a = i / 16 * TAU; c.beginPath(); c.moveTo(1180, 436); c.lineTo(1180 + Math.cos(a) * 1500, 436 + Math.sin(a) * 1500); c.stroke(); }
    c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 2; for (let i = 0; i < 90; i++) { const x = r() * W, y = 90 + r() * 410; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 7, y - 6, x + 14, y); c.quadraticCurveTo(x + 21, y - 6, x + 28, y); c.stroke(); } c.restore();
    for (const id in ISLE) { const [x, y, q] = ISLE[id]; c.save(); c.translate(x, y); c.scale(q / 90, q / 90); c.strokeStyle = INK; ICON[id](c); c.restore(); }
    c.save(); c.translate(1196, 442); for (let i = 0; i < 8; i++) { c.rotate(TAU / 8); const L = i % 2 ? 46 : 26; shape(c, [[0, -L], [6, -7], [0, 0]], '#f6e6c0', 1.5); shape(c, [[0, -L], [-6, -7], [0, 0]], i === 7 ? '#c8322e' : '#7a5636', 1.5); } disc(c, 0, 0, 5, '#e8b84a', 1.5); c.restore();
    return c0;
  }
  // a point k (0..1) of the way from battle i to the next, on a gentle curve
  function along(i, k) { const a = SPOT[i], b = SPOT[Math.min(i + 1, SPOT.length - 1)], mx = (a[0] + b[0]) / 2 + (b[1] - a[1]) * 0.22, my = (a[1] + b[1]) / 2 - (b[0] - a[0]) * 0.22, q = 1 - k; return [q * q * a[0] + 2 * q * k * mx + k * k * b[0], q * q * a[1] + 2 * q * k * my + k * k * b[1]]; }
  function boat(ctx, x, y, t, dir) {
    ctx.save(); ctx.translate(x, y - 34 + Math.sin(t * 0.06) * 2); ctx.scale(dir < 0 ? -1 : 1, 1); ctx.rotate(Math.sin(t * 0.05) * 0.05);
    ctx.strokeStyle = INK; ctx.lineWidth = 2.5; ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(-26, 8); ctx.quadraticCurveTo(0, 14, 28, 4); ctx.quadraticCurveTo(20, 26, 4, 26); ctx.lineTo(-14, 26); ctx.quadraticCurveTo(-26, 22, -26, 8); ctx.fillStyle = '#b77a44'; ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, 10); ctx.lineTo(0, -34); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-17, -30); ctx.lineTo(17, -30); ctx.quadraticCurveTo(26, -14, 17, 2); ctx.lineTo(-17, 2); ctx.quadraticCurveTo(-7, -14, -17, -30); ctx.fillStyle = '#fbf6ea'; ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, -34); ctx.lineTo(-14, -39); ctx.lineTo(0, -44); ctx.closePath(); ctx.fillStyle = '#d62828'; ctx.fill(); ctx.stroke(); ctx.restore();
  }

  const Map = {
    sel: 0, sail: 1, from: 0,
    /** next: the battle to sail to (after a win); otherwise the chart opens on the furthest one. */
    enter() {
      this.s = V.load(); this.t = 0; chart = chart || drawChart(); OP.Audio.playMusic('select');
      const to = this.next != null ? this.next : this.keep != null ? this.keep : this.s.at; this.from = this.next != null ? Math.max(0, this.next - 1) : to; this.sail = this.next != null ? 0 : 1; this.sel = to; this.next = null; this.keep = null;
      this.prepare();
    },
    prepare() { OP.Stage.use(V.BATTLES[this.sel].place); },
    pick(i) { if (i > this.s.at) { OP.Audio.sfx('back'); return; } if (i === this.sel) return; this.sel = i; this.from = i; this.sail = 1; OP.Audio.sfx('cursor'); this.prepare(); },
    fight() { if (this.sail < 1) this.sail = 1; if (!this.s.crew) { this.crew(); return; } OP.Audio.sfx('confirm'); UI.fight(V.match(this.sel, this.s.crew, this.sel === this.s.at ? this.s.lost : 0)); },
    crew() { OP.Audio.sfx('confirm'); this.keep = this.sel; UI.startSelect('voyage'); },
    update(n) {
      this.t++; if (this.sail < 1) this.sail = Math.min(1, this.sail + 1 / 110);
      if (n.right || n.up) this.pick(Math.min(this.s.at, this.sel + 1)); if (n.left || n.down) this.pick(Math.max(0, this.sel - 1));
      if (n.ok) this.fight(); else if (n.back) { OP.Audio.sfx('back'); UI.go(UI.Menu); }
    },
    render(ctx) {
      const s = this.s, t = this.t, b = V.BATTLES[this.sel];
      ctx.drawImage(chart, 0, 0, W, H);
      text(ctx, 'THE VOYAGE', W / 2, 60, 52, '#ffe14d', 'center'); star(ctx, W - 150, 44, 18, true); text(ctx, `${V.total(s)} / ${V.BATTLES.length * 3}`, W - 124, 54, 28, '#ffffff', 'left');
      // the route: dashes ahead, a red line behind
      for (let i = 0; i < SPOT.length - 1; i++) { const open = i < s.at; ctx.beginPath(); for (let k = 0; k <= 20; k++) { const p = along(i, k / 20); k ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); } ctx.lineCap = 'round'; ctx.setLineDash(open ? [] : [3, 13]); ctx.lineWidth = open ? 6 : 5; ctx.strokeStyle = open ? '#c8322e' : 'rgba(74,47,28,.6)'; ctx.stroke(); } ctx.setLineDash([]);
      SPOT.forEach(([x, y], i) => {
        const open = i <= s.at, on = i === this.sel, got = s.stars[i], r = on ? 27 + Math.sin(t * 0.1) * 1.5 : 23;
        if (on) { ctx.beginPath(); ctx.arc(x, y, r + 8, 0, TAU); ctx.fillStyle = 'rgba(255,225,77,.45)'; ctx.fill(); }
        ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fillStyle = !open ? '#a99a86' : got ? '#2f9a4a' : '#d62828'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = '#1b1216'; ctx.stroke();
        text(ctx, String(i + 1), x, y + 10, 28, open ? '#ffffff' : '#e6dccb', 'center'); if (got) for (let k = 0; k < 3; k++) star(ctx, x - 18 + k * 18, y + r + 9, 8, got >> k & 1);
        UI.region(x - 36, y - 36, 72, 80, () => this.pick(i), 'v' + i);
      });
      const k = OP.ease.inOutSine(this.sail), p = this.sail < 1 ? along(this.from, k) : SPOT[this.sel], q = this.sail < 1 ? along(this.from, Math.min(1, k + 0.02)) : [p[0] + 1, 0]; boat(ctx, p[0], p[1] - (this.sail < 1 ? 0 : 12), t, q[0] - p[0]);
      // what is waiting there
      ctx.fillStyle = 'rgba(18,14,32,.9)'; ctx.fillRect(0, 524, W, H - 524); ctx.fillStyle = '#e8c547'; ctx.fillRect(0, 524, W, 4);
      text(ctx, `${this.sel + 1}.  ${b.name.toUpperCase()}`, 262, 566, 34, '#ffe14d', 'left'); text(ctx, OP.placeName(b.place), 262, 592, 20, '#9fe8ff', 'left', '#1b1216', 4); text(ctx, b.say, 262, 620, 22, '#ffffff', 'left', '#1b1216', 4);
      for (let i = 0; i < 3; i++) { star(ctx, 274, 643 + i * 22, 9, s.stars[this.sel] >> i & 1); text(ctx, V.starText(b, i), 292, 650 + i * 22, 18, s.stars[this.sel] >> i & 1 ? '#ffe14d' : '#ffffff', 'left', '#1b1216', 4); }
      const face = (id, x, side, r, pal) => { const def = OP.RosterById[id]; portrait(ctx, { def, pal: def.pal[pal || 0], expr: 'determined', flags: Object.assign({}, def.flags), t: UI.T, alive: true, team: { side } }, x, 612, r, side === 1); };
      if (s.crew) { s.crew.forEach((id, i) => face(id, 66 + i * 74, 0, i ? 28 : 38)); } else text(ctx, '?', 90, 632, 60, '#ffffff', 'center');
      UI.button(16, 662, 200, 50, s.crew ? 'CHANGE CREW' : 'PICK A CREW', false, () => this.crew(), 'crew', null, 22);
      b.foes.forEach((id, i) => face(id, 790 + i * 80, 1, i ? 30 : 42, s.crew && s.crew.includes(id) ? 1 : 0));
      if (this.sel === s.at && s.lost && !s.stars[s.at]) text(ctx, 'A helping hand: they are a little gentler this time', 1072, 700, 17, '#b8ffc6', 'center', '#1b1216', 4);
      UI.button(960, 566, 224, 92, 'FIGHT!', true, () => this.fight(), 'go', null, 46); UI.button(16, 12, 140, 50, 'BACK', false, () => { OP.Audio.sfx('back'); UI.go(UI.Menu); }, 'back', null, 24);
    },
  };

  /** After a voyage battle: the stars, one by one. Returns the buttons for the results screen. */
  const Outcome = {
    begin(m, cfg) { const s = V.load(), bits = V.judge(m, cfg.battle); this.i = cfg.battle; this.t = 0; this.bits = bits; this.r = V.finish(s, cfg.battle, bits); this.s = s; if (this.r.cup) OP.Audio.sfx('don'); },
    items() {
      const last = this.i === V.BATTLES.length - 1, to = (n) => { Map.next = n; UI.go(Map); }, again = { label: this.bits ? 'PLAY AGAIN' : 'TRY AGAIN', fn: () => UI.fight(V.match(this.i, this.s.crew, this.i === this.s.at ? this.s.lost : 0)) };
      const map = { label: 'SEA CHART', fn: () => { Map.keep = this.i; UI.go(Map); } };
      return this.bits && !last ? [{ label: 'SAIL ON', fn: () => to(this.i + 1) }, again, map] : this.bits ? [map, again, { label: 'MAIN MENU', fn: () => UI.go(UI.Menu) }] : [again, map, { label: 'PRACTICE A LESSON', fn: () => UI.go(LessonList) }];
    },
    render(ctx) {
      this.t++; const b = V.BATTLES[this.i];
      if (!this.bits) { text(ctx, 'So close! The next try will be a little easier.', W / 2, 410, 28, '#b8ffc6', 'center'); return; }
      for (let i = 0; i < 3; i++) { const on = this.bits >> i & 1, k = clamp((this.t - 20 - i * 22) / 12, 0, 1), x = W / 2 - 250 + i * 250; if (on && this.t === 20 + i * 22) OP.Audio.sfx('perfect'); star(ctx, x, 352, 34, on && k > 0, on && k > 0 ? OP.ease.outBack(k) : 1); text(ctx, V.starText(b, i), x, 412, 18, on ? '#ffe14d' : '#cccccc', 'center', '#1b1216', 4); }
      if (this.r.cup) text(ctx, 'YOU FINISHED THE WHOLE VOYAGE!', W / 2, 452, 36, this.t % 30 < 15 ? '#ffe14d' : '#ffffff', 'center');
      else if (this.r.next != null && this.r.next === this.s.at && this.r.fresh & 1) text(ctx, `Next: ${V.BATTLES[this.r.next].name}, ${OP.placeName(V.BATTLES[this.r.next].place)}`, W / 2, 450, 22, '#ffffff', 'center');
    },
  };

  // ---------- lessons ----------
  const LessonList = {
    sel: 0,
    enter() { this.done = OP.lessonsDone(); const n = OP.LESSONS.findIndex((l) => !this.done.includes(l.id)); this.sel = n < 0 ? 0 : n; OP.Audio.playMusic('select'); OP.Stage.use('merry'); },
    start(i) { OP.Audio.sfx('confirm'); const crew = V.load().crew || ['luffy', 'zoro'], foe = ['usopp', 'chopper', 'sanji'].filter((id) => !crew.includes(id)).slice(0, 2); UI.fight({ mode: 'training', lesson: i, place: 'merry', level: 0, dummy: { guard: 'none' }, teams: [{ chars: crew, pal: [0, 0], ctrl: 'p1' }, { chars: foe, pal: [0, 0], ctrl: 'cpu' }] }); },
    update(n) { const L = OP.LESSONS.length; if (n.up) { this.sel = (this.sel + L - 1) % L; OP.Audio.sfx('cursor'); } if (n.down) { this.sel = (this.sel + 1) % L; OP.Audio.sfx('cursor'); } if (n.ok) this.start(this.sel); else if (n.back) { OP.Audio.sfx('back'); UI.go(UI.Menu); } },
    render(ctx) {
      UI.backdrop(0.55); text(ctx, 'LESSONS', W / 2, 74, 58, '#ffe14d', 'center'); text(ctx, 'Short and easy: do what it says, a few times each', W / 2, 108, 22, '#ffffff', 'center');
      OP.LESSONS.forEach((l, i) => { const y = 132 + i * 70; UI.button(W / 2 - 280, y, 560, 60, `${i + 1}.  ${l.name.toUpperCase()}`, i === this.sel, () => { this.sel = i; this.start(i); }, 'ls' + i, null, 30); if (this.done.includes(l.id)) star(ctx, W / 2 + 316, y + 30, 18, true); });
      UI.button(20, H - 70, 160, 54, 'BACK', false, () => { OP.Audio.sfx('back'); UI.go(UI.Menu); }, 'back', null, 26);
    },
  };
  /** The card at the top of a lesson: what to do, how often, and a tick when it worked. */
  function drawLesson(ctx, L, m) {
    const s = L.step; if (!s) return; const me = m.teams[0].point, y = 172;
    ctx.fillStyle = 'rgba(14,12,30,.82)'; ctx.fillRect(110, y - 44, W - 220, 92); ctx.fillStyle = L.praise ? '#6dff8c' : '#e8c547'; ctx.fillRect(110, y - 44, 6, 92);
    if (L.praise) text(ctx, ['GREAT!', 'YES!', 'THAT\'S IT!', 'SUPER!'][L.k % 4], W / 2, y + 18, 52, '#6dff8c', 'center');
    else { rich(ctx, UI.isTouch && s.touch ? s.touch : s.say, W / 2, y + 2, 30, me.facing); if (s.n > 1) { ctx.fillStyle = 'rgba(255,255,255,.2)'; ctx.fillRect(W / 2 - 90, y + 22, 180, 10); ctx.fillStyle = '#6dff8c'; ctx.fillRect(W / 2 - 90, y + 22, 180 * clamp(L.count / s.n, 0, 1), 10); } }
    text(ctx, `${L.i + 1}. ${L.def.name.toUpperCase()}   ${L.k + 1}/${L.def.steps.length}`, 128, y + 74, 20, '#ffffff', 'left', '#1b1216', 4);
  }
  function lessonOver(L) { const d = OP.lessonsDone(), id = L.def.id; if (!d.includes(id)) OP.store.set('lessons', d.concat(id)); if (L.i + 1 < OP.LESSONS.length) LessonList.start(L.i + 1); else UI.go(LessonList); }

  Object.assign(OP, { Journey: { Map, Outcome, LessonList, drawLesson, lessonOver, rich, star, keyName } });
})(window.OP);
