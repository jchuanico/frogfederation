/* One Piece Frog Style — everything a fight looks like that isn't a rule: sparks, dust, splinters,
 * shockwaves, light on the fighters, their shadows, projectiles, cut-ins and the drawing order.
 * These methods are added to OP.Match; none of them changes the outcome of a fight. */
'use strict';
(function (OP) {
  const { W, H, DT, clamp, lerp } = OP;
  const Dr = OP.Draw;
  const R = Math.random, TAU = Math.PI * 2;
  const rr = (a, b) => a + R() * (b - a);
  const FONTS = 'Bangers, Impact, "Hiragino Kaku Gothic Pro", "Noto Sans JP", sans-serif';
  const MAX_PARTS = 520;

  // Soft round pictures (glow, puff) drawn once and reused; without a page (tests) plain circles do.
  const sprites = {};
  function sprite(name) {
    if (name in sprites) return sprites[name];
    if (typeof document === 'undefined' || !document.createElement) return (sprites[name] = null);
    const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d');
    if (name.startsWith('glow')) {
      const col = name.slice(4), gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
      gr.addColorStop(0, `rgba(${col},1)`); gr.addColorStop(0.25, `rgba(${col},.62)`); gr.addColorStop(0.6, `rgba(${col},.16)`); gr.addColorStop(1, `rgba(${col},0)`);
      g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
    } else { // puff: several soft blobs, lit from above
      const col = name.slice(4);
      for (let i = 0; i < 16; i++) {
        const a = (i / 16) * TAU, d = i % 2 ? 30 : 16, x = 64 + Math.cos(a) * d, y = 64 + Math.sin(a) * d, r = 22 + (i * 7) % 11;
        const gr = g.createRadialGradient(x, y - 5, 0, x, y, r); gr.addColorStop(0, `rgba(${col},.42)`); gr.addColorStop(1, `rgba(${col},0)`);
        g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
      }
    }
    return (sprites[name] = c);
  }
  function soft(ctx, name, x, y, r) {
    const s = sprite(name);
    if (s) ctx.drawImage(s, x - r, y - r, r * 2, r * 2);
    else { ctx.beginPath(); ctx.arc(x, y, r * 0.6, 0, TAU); ctx.fill(); }
  }
  const GLOW = { punch: '255,214,120', slash: '150,215,255', fire: '255,140,50', bolt: '255,240,120', block: '120,195,255', wind: '210,240,255', big: '255,236,190' };

  const FX = {
    // ---------- making particles ----------
    add(p) { this.parts.push(p); },
    // A burst where something lands: a jagged star, a glow, and streaks flying off along the blow.
    spark(x, y, kind, s = 1, dir = 1) {
      const block = kind === 'block';
      this.add({ type: 'glow', kind, x, y, life: 9, max: 9, s: 1.15 * s });
      this.add({ type: 'star', kind, x, y, life: 11, max: 11, s, rot: rr(0, TAU), n: 7 + ((R() * 3) | 0), j: Array.from({ length: 20 }, () => rr(0.55, 1.25)) });
      const n = Math.round((block ? 7 : 12) * Math.min(2, s));
      for (let i = 0; i < n; i++) {
        const a = block ? rr(-1.3, 1.3) + (dir > 0 ? Math.PI : 0) : (R() < 0.65 ? rr(-0.9, 0.9) + (dir > 0 ? 0 : Math.PI) : rr(0, TAU)), v = rr(3, 9) * (0.7 + s * 0.4);
        this.add({ type: 'streak', kind, x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v + 0.8, life: rr(9, 20), max: 20, s: rr(0.02, 0.045) * (0.8 + s * 0.3), g: 9.81 });
      }
      if (kind === 'fire') for (let i = 0; i < 8 * s; i++) this.add({ type: 'fire', x: x + rr(-0.2, 0.2), y: y + rr(-0.2, 0.2), vx: rr(-1.5, 1.5) + dir * 1.4, vy: rr(0.5, 3), life: rr(14, 26), max: 26, s: rr(0.1, 0.24) });
      if (kind === 'slash') this.add({ type: 'slashline', x, y, life: 11, max: 11, rot: rr(-0.5, 0.5) + (dir > 0 ? -0.5 : 0.5), s });
      if (kind === 'bolt') for (let i = 0; i < 3; i++) this.add({ type: 'zap', x, y, a: rr(0, TAU), l: rr(0.5, 1.1) * s, life: 8, max: 8 });
    },
    // A clean hit. power 0 tap, 1 solid, 2 heavy, 3 hyper.
    hitFx(x, y, props, power, dir, o) {
      const kind = props.spark || 'punch';
      this.spark(x, y, kind, [0.75, 1.1, 1.6, 2.4][power] * (o.flurry ? 0.8 : 1), dir);
      const vx = o.up ? dir * 0.25 : dir, vy = o.up ? 1 : o.down ? -1 : 0.12;
      this.shake((o.flurry ? 1.2 : [1.6, 4, 7.5, 13][power]) + (o.counterHit ? 3 : 0), vx, vy);
      if (power >= 1 && !o.flurry) {
        this.add({ type: 'ring', x, y, life: 14, max: 14, col: `rgb(${GLOW[kind] || GLOW.punch})`, s: 0.55 + power * 0.4, tilt: dir });
        this.cam.punch = Math.max(this.cam.punch, [0, 0.03, 0.075, 0.12][power]);
        this.cam.kroll += -dir * [0, 5, 14, 26][power];
      }
      if (power >= 2 && !o.flurry) {
        this.back = { x, y, t: 0, dur: power === 3 ? 16 : 10, dir, kind };   // speed lines behind the fighters
        this.light = { x, y, t: 0, dur: 14, col: GLOW[kind] || GLOW.punch, k: power === 3 ? 1 : 0.6 };
        for (let i = 0; i < 4 + power * 2; i++) this.add({ type: 'streak', kind, x, y, vx: vx * rr(7, 15) + rr(-3, 3), vy: vy * rr(6, 13) + rr(-3, 3), life: rr(12, 24), max: 24, s: rr(0.04, 0.075), g: 9.81 });
      }
    },
    guardFx(x, y, dir, perfect, power) {
      this.spark(x, y, 'block', perfect ? 1.7 : 0.8 + power * 0.15, dir);
      this.add({ type: 'shield', x: x + dir * 0.05, y, dir, life: perfect ? 16 : 10, max: perfect ? 16 : 10, s: perfect ? 1.25 : 0.85, perfect });
      if (perfect) { this.popText('PERFECT GUARD!', x, y + 1, '#9fe8ff', 0.85); this.ring(x, y, '#ffffff'); this.light = { x, y, t: 0, dur: 14, col: GLOW.block, k: 0.7 }; }
    },
    clashFx(x, y, big) {
      this.spark(x, y, 'punch', 1.6 + big * 0.4, 1); this.spark(x, y, 'block', 1.6 + big * 0.4, -1);
      this.add({ type: 'ring', x, y, life: 20, max: 20, col: '#ffffff', s: 1.2 + big * 0.5 }); this.add({ type: 'ring', x, y, life: 26, max: 26, col: '#ffd23d', s: 0.9 + big * 0.4 });
      this.popText(big === 3 ? 'ドドドン!!' : 'CLASH!', x, y + 0.9, '#ffe14d', 1 + big * 0.25);
      this.shake(6 + big * 3, 0.2, -1); this.cam.punch = 0.06 + big * 0.03; this.flash = 2; this.impact = big > 1 ? 3 : 0;
      this.back = { x, y, t: 0, dur: 16, dir: 0, kind: 'block' }; this.light = { x, y, t: 0, dur: 18, col: GLOW.big, k: 1 };
      this.groundWave(x, 1 + big * 0.4);
      OP.Audio.sfx('clash'); OP.Audio.sfx('boom');
    },
    shatterFx(x, y, dir) {
      for (let i = 0; i < 22; i++) this.add({ type: 'shard', x, y: y + rr(-0.5, 0.5), vx: dir * rr(-1, 5), vy: rr(-1, 5), life: rr(26, 48), max: 48, s: rr(0.05, 0.13), rot: rr(0, 6), vr: rr(-12, 12) });
      this.add({ type: 'glow', kind: 'block', x, y, life: 14, max: 14, s: 2.4 }); this.light = { x, y, t: 0, dur: 16, col: GLOW.block, k: 0.8 };
    },
    burstFx(x, y) {
      for (let i = 0; i < 3; i++) this.add({ type: 'ring', x, y, life: 18 + i * 6, max: 18 + i * 6, col: ['#ffffff', '#7fe3ff', '#ffe14d'][i], s: 1.9 - i * 0.3 });
      this.add({ type: 'glow', kind: 'block', x, y, life: 20, max: 20, s: 4 }); this.groundWave(x, 1.8); this.shake(12, 0, -1); this.cam.punch = 0.08; this.flash = 3;
      this.back = { x, y, t: 0, dur: 20, dir: 0, kind: 'block' }; this.light = { x, y, t: 0, dur: 24, col: GLOW.block, k: 1 };
    },
    koFx(f, dir) {
      const y = f.y + f.def.height * 0.6;
      this.back = { x: f.x, y, t: 0, dur: 26, dir, kind: 'fire' }; this.impact = 5; this.shake(16, dir, 0.3);
      this.add({ type: 'ring', x: f.x, y, life: 34, max: 34, col: '#ffffff', s: 2.6 });
    },
    ring(x, y, col) { this.add({ type: 'ring', x, y, life: 18, max: 18, col, s: 1 }); },
    // Air pushed out along the deck.
    groundWave(x, s) {
      this.add({ type: 'wave', x, y: 0.02, life: 22, max: 22, s });
      for (const d of [-1, 1]) for (let i = 0; i < 7 * s; i++) this.add({ type: 'dust', x: x + d * rr(0.1, 0.5), y: 0.05, vx: d * rr(1.5, 5.5) * s, vy: rr(0, 0.9), drag: 3.4, life: rr(22, 40), max: 40, s: rr(0.12, 0.26) * Math.min(1.4, s) });
    },
    dust(x, y, s = 1, wall) {
      for (let i = 0; i < 6 * s; i++) this.add({ type: 'dust', x: x + rr(-0.2, 0.2) * s, y: y + 0.05, vx: wall ? rr(-1, 1) : rr(-1.9, 1.9) * s, vy: rr(0, 1.1) * s, drag: 2.6, life: rr(20, 36), max: 36, s: rr(0.1, 0.2) * (0.7 + s * 0.4) });
    },
    // Someone sliding along on his back.
    scrape(x, vx) { this.add({ type: 'dust', x, y: 0.05, vx: vx * 0.35, vy: rr(0.2, 0.9), drag: 2, life: 24, max: 24, s: rr(0.1, 0.2) }); if (R() < 0.4) this.add({ type: 'chip', x, y: 0.05, vx: vx * rr(0.2, 0.6), vy: rr(1, 2.6), life: 28, max: 28, s: rr(0.02, 0.04), rot: 0, vr: rr(-10, 10), col: null }); },
    // A body hitting the deck at `v` m/s: dust, splinters, and the whole ship feels it.
    slam(x, v, f) {
      const k = clamp((v - 3) / 9, 0, 1.4), heavy = Math.sqrt(f.def.mass / 70);
      this.dust(x, 0, 0.7 + k);
      if (k < 0.25) return;
      this.shake((2 + k * 8) * heavy, 0, -1); this.groundWave(x, 0.5 + k * 0.8 * heavy);
      for (let i = 0; i < 14 * k * heavy; i++) this.add({ type: 'chip', x: x + rr(-0.4, 0.4), y: 0.04, vx: rr(-3, 3), vy: rr(2, 6.5) * (0.6 + k * 0.5), life: rr(34, 64), max: 64, s: rr(0.025, 0.075), rot: rr(0, 6), vr: rr(-16, 16), col: null });
      OP.Stage.jolt && OP.Stage.jolt(x, k * heavy);
    },
    // Thrown into the end of the stage.
    crash(x, y, side, v) {
      this.stats.walls++;
      this.shake(5 + v, side, 0); this.cam.punch = 0.05; OP.Audio.sfx('hitH'); OP.Audio.sfx('crash');
      this.add({ type: 'ring', x, y, life: 16, max: 16, col: '#ffffff', s: 1.3 });
      for (let i = 0; i < 20; i++) this.add({ type: 'chip', x, y: y + rr(-0.6, 0.6), vx: -side * rr(0.5, 5), vy: rr(-1, 5), life: rr(34, 60), max: 60, s: rr(0.03, 0.09), rot: rr(0, 6), vr: rr(-14, 14), col: null });
      this.dust(x, y, 1.6, true); OP.Stage.jolt && OP.Stage.jolt(x, 1);
    },
    hearts(f) { OP.Audio.sfx('heart'); for (let i = 0; i < 4; i++) this.add({ type: 'heart', x: f.x + (R() - 0.5) * 0.5, y: f.y + 1.7, vx: (R() - 0.5) * 0.8, vy: 1 + R(), life: 50, max: 50, s: 0.1 + R() * 0.05 }); },
    popText(text, x, y, color, s = 1) { this.add({ type: 'text', text, x, y, vx: 0, vy: 0.6, life: 50, max: 50, color, s }); },

    fighterFx() {
      for (const f of this.fighters) {
        // burning: 6 damage every 20 frames plus flames licking up the body
        if (f.burn > 0) {
          if (!f.alive || f.state === 'tagout') f.burn = 0;
          else {
            f.burn--;
            if (++f.burnTick % 20 === 0) {
              f.hp = Math.max(this.mode === 'training' ? 1 : 0, f.hp - 6); f.red = Math.min(f.maxHp - f.hp, f.red + 3);
              if (f.hp <= 0) this.onKO(f, -f.facing);
            }
            if (f.t % 2 === 0) this.add({ type: 'fire', x: f.x + (R() - 0.5) * 0.45 * f.def.height / 1.75, y: f.y + R() * f.def.height * 0.9, vx: -f.vx * 0.2, vy: 1.2 + R(), life: 18, max: 18, s: 0.08 + R() * 0.1 });
          }
        }
        const J = f.J; if (!J || f.stop) continue;
        // Sanji's cigarette smoke curls up from the mouth
        if (f.def.id === 'sanji' && f.state !== 'ko' && f.t % 12 === 0) {
          const h = f.toWorld([J.head[0] + J.D.headR * 1.3, J.head[1] - J.D.headR * 0.5]);
          this.add({ type: 'smoke', x: h[0], y: h[1], vx: 0.05 * f.facing, vy: 0.25, life: 70, max: 70, s: 0.03 });
        }
        // Diable Jambe: the kicking leg blazes
        if (f.fire && f.state === 'attack' && f.mt >= f.move.startup - 8 && f.mt < f.move.startup + f.move.active + 8) {
          const a = f.toWorld(J.knF), b = f.toWorld(J.ftF);
          for (let i = 0; i < 3; i++) { const k = R(); this.add({ type: 'fire', x: lerp(a[0], b[0], k), y: lerp(a[1], b[1], k), vx: (R() - 0.5), vy: 1 + R() * 1.5, life: 18, max: 18, s: 0.1 + R() * 0.12 }); }
        }
        if (f.move && f.move.fx === 'tornado' && f.state === 'attack' && f.mt % 2 === 0) this.add({ type: 'wind', x: f.x, y: f.y + 0.9, vx: 0, vy: 0.5, life: 16, max: 16, s: 0.7 + R() * 0.3, rot: R() * 6 });
        // someone flying fast leaves a trail of air behind him
        if (f.helpless && f.air && Math.hypot(f.vx, f.vy) > 7 && f.t % 2 === 0) this.add({ type: 'rush', x: f.x, y: f.y + f.def.height * 0.4, vx: 0, vy: 0, a: Math.atan2(f.vy, f.vx), life: 12, max: 12, s: f.def.height * rr(0.2, 0.36), o: rr(-0.35, 0.35) });
        // stars circle a broken guard
        if (f.state === 'hitstun' && f.react === 'dizzy' && f.t % 5 === 0) { const h = f.toWorld(J.head), a = f.t * 0.16; this.add({ type: 'dizzy', x: h[0] + Math.cos(a) * 0.28, y: h[1] + 0.24 + Math.sin(a) * 0.05, life: 16, max: 16, s: 0.055 }); }
      }
    },

    updateParticles() {
      for (const p of this.parts) {
        p.life--;
        if (p.vx != null) {
          if (p.drag) { const d = Math.exp(-p.drag * DT); p.vx *= d; p.vy *= d; }
          p.x += (p.vx || 0) * DT; p.y += (p.vy || 0) * DT;
        }
        if (p.type === 'streak') p.vy -= p.g * DT;
        else if (p.type === 'chip' || p.type === 'shard') {
          p.vy -= 12 * DT; p.rot += p.vr * DT;
          if (p.y < 0.02 && p.vy < 0) { p.y = 0.02; p.vy *= -0.35; p.vx *= 0.55; p.vr *= 0.4; }
        }
        if (p.type === 'smoke') p.vx += Math.sin(p.life * 0.1) * 0.004;
      }
      this.parts = this.parts.filter((p) => p.life > 0);
      if (this.parts.length > MAX_PARTS) this.parts.splice(0, this.parts.length - MAX_PARTS);
      for (const t of this.texts) t.t++;
      this.texts = this.texts.filter((t) => t.t < t.dur);
      if (this.flash > 0) this.flash--;
      if (this.back && ++this.back.t >= this.back.dur) this.back = null;
      if (this.light && ++this.light.t >= this.light.dur) this.light = null;
    },

    // ---------- drawing ----------
    render(ctx) {
      const c = this.cam, t = this.frame, S = OP.Stage, ci = this.cutin;
      S.draw(ctx, c, t, this);
      if (ci && ci.hyper) { ctx.fillStyle = `rgba(10,5,30,${0.62 * Math.min(1, ci.t / 8)})`; ctx.fillRect(0, 0, W, H); }
      if (this.back) this.drawBackLines(ctx, c, this.back);
      ctx.save();
      this.worldTransform(ctx);
      const order = this.fighters.slice().sort((a, b) => (a.role === 'point') - (b.role === 'point') || (a.helpless ? 0 : 1) - (b.helpless ? 0 : 1));
      for (const f of order) f.pic = f.x < -50 ? null : this.figure(ctx, f);
      for (const f of order) this.drawShadow(ctx, f);
      for (const p of this.parts) if (p.type === 'wave') this.drawPart(ctx, p);
      for (const f of order) this.drawFighter(ctx, f, ci);
      for (const p of this.proj) this.drawProj(ctx, p);
      this.drawParticles(ctx);
      if (OP.settings.hitboxes) this.drawBoxes(ctx);
      ctx.restore();
      S.drawFront(ctx, c, t, this);
      if (this.flash > 0) { ctx.fillStyle = `rgba(255,255,230,${this.flash * 0.18})`; ctx.fillRect(0, 0, W, H); }
      if (ci) this.drawCutinOverlay(ctx, ci);
      this.drawScreenTexts(ctx);
      if (this.impact > 0) { // anime impact frame: invert everything for a few frames
        ctx.save(); ctx.globalCompositeOperation = 'difference'; ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, W, H); ctx.restore();
      }
    },
    worldTransform(ctx) {
      const c = this.cam;
      ctx.translate(W / 2 + c.sx, c.gy + c.sy);
      if (c.roll) ctx.rotate(c.roll * Math.PI / 180);
      ctx.translate(-c.x * c.zoom, c.y * c.zoom);
      ctx.scale(c.zoom, -c.zoom);
    },
    toScreen(x, y) { const c = this.cam; return [W / 2 + (x - c.x) * c.zoom + c.sx, c.gy - (y - c.y) * c.zoom + c.sy]; },

    // Speed lines bursting from a heavy blow, behind the fighters.
    drawBackLines(ctx, c, b) {
      const [x, y] = this.toScreen(b.x, b.y), k = 1 - b.t / b.dur, col = GLOW[b.kind] || GLOW.punch;
      ctx.save();
      ctx.fillStyle = `rgba(8,6,20,${0.42 * k})`; ctx.fillRect(0, 0, W, H);
      ctx.globalAlpha = 0.85 * k; ctx.fillStyle = `rgb(${col})`;
      for (let i = 0; i < 34; i++) {
        const a = (i / 34) * TAU + rr(-0.09, 0.09), r0 = 90 + (1 - k) * 260 + R() * 130, w = rr(0.003, 0.014);
        ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * r0, y + Math.sin(a) * r0);
        ctx.lineTo(x + Math.cos(a - w) * 1500, y + Math.sin(a - w) * 1500); ctx.lineTo(x + Math.cos(a + w) * 1500, y + Math.sin(a + w) * 1500); ctx.fill();
      }
      ctx.restore();
    },

    // ---------- fighters ----------
    // The drawing itself never changes; here it gets the light of the place it stands in: the shade
    // of the sky, a bright edge on the side of the sun, a flash from a nearby blow, and a shadow
    // that has his shape. Done on a small picture beside the screen.
    figure(ctx, f) {
      const all = this._fig = this._fig || new Map(), mk = () => document.createElement('canvas'); let o = all.get(f); if (!o && typeof document !== 'undefined' && document.createElement) { all.edge = all.edge || mk(); all.set(f, o = [mk(), all.edge, mk()]); }
      if (!o || OP.settings.plain) return null;
      const J = f.J, P = J.P; let x0 = 9, x1 = -9, y0 = 9, y1 = -9;
      const add = (p, r) => { x0 = Math.min(x0, p[0] - r); x1 = Math.max(x1, p[0] + r); y0 = Math.min(y0, p[1] - r); y1 = Math.max(y1, p[1] + r); };
      const big = f.def.height * (f.def.bulk || 1);
      for (const k of ['hip', 'neck', 'knF', 'knB', 'elF', 'elB']) add(J[k], 0.13 * big); add(J.head, J.D.headR * 2.3);
      for (const k of ['haF', 'haB', 'ftF', 'ftB']) add(J[k], 0.1 * big + 0.04 + (k === 'haF' && f.fistScale > 1 ? f.fistScale * 0.045 * f.def.height : 0));
      const tip = (h, deg, len) => { const d = OP.limbDir(deg); add([h[0] + d[0] * len, h[1] + d[1] * len], 0.05); add([h[0] - d[0] * 0.5, h[1] - d[1] * 0.5], 0.05); };
      if (f.flags.swordsOut) { tip(J.haF, P.swF ?? P.aF2 + 70, 0.9); tip(J.haB, P.swB ?? P.aB2 + 70, 0.9); }
      if (P.staff != null && f.def.weapon) tip(J['ha' + (f.def.staffHand || 'F')], P.staff, 0.75);
      const m = ctx.getTransform ? ctx.getTransform() : null, dev = Math.min(m ? Math.hypot(m.a, m.b) : this.cam.zoom, 900);
      const px = Math.min(dev, 1500 / (x1 - x0), 1500 / (y1 - y0)), w = Math.ceil((x1 - x0) * px), h = Math.ceil((y1 - y0) * px);
      for (const c of o) { if (c.width < w || c.height < h) { c.width = Math.max(c.width, w); c.height = Math.max(c.height, h); } }
      const g = o[0].getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.clearRect(0, 0, w + 2, h + 2);
      g.setTransform(px, 0, 0, -px, -x0 * px, y1 * px);
      const keep = [f.x, f.y, f.facing]; f.x = 0; f.y = 0; f.facing = 1;
      Dr.drawFighter(g, f, J, {});
      f.x = keep[0]; f.y = keep[1]; f.facing = keep[2];
      const L = OP.Stage.light || {}, lit = this.light;
      g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'source-atop';
      if (f.flashT > 1) { g.fillStyle = 'rgba(255,250,235,.72)'; g.fillRect(0, 0, w, h); }
      else {
        const gr = g.createLinearGradient(0, 0, 0, h), am = L.shade || '20,30,70';
        gr.addColorStop(0, `rgba(${am},0)`); gr.addColorStop(0.45, `rgba(${am},${(L.shadeK ?? 0.2) * 0.45})`); gr.addColorStop(1, `rgba(${am},${L.shadeK ?? 0.2})`);
        g.fillStyle = gr; g.fillRect(0, 0, w, h);
        if (L.tint) { g.fillStyle = `rgba(${L.tint},${L.tintK})`; g.fillRect(0, 0, w, h); }
        // bright edge: what is left of the shape when it is moved away from the light
        const e = o[1].getContext('2d'); e.setTransform(1, 0, 0, 1, 0, 0); e.globalCompositeOperation = 'source-over'; e.clearRect(0, 0, w + 2, h + 2);
        e.drawImage(o[0], 0, 0, w, h, 0, 0, w, h); e.globalCompositeOperation = 'source-in'; e.fillStyle = `rgb(${L.rim || '255,240,205'})`; e.fillRect(0, 0, w, h);
        e.globalCompositeOperation = 'destination-out'; const ew = clamp(0.02 * px, 1.5, 8), sx = (L.x ?? -0.7) * f.facing;
        e.drawImage(o[0], 0, 0, w, h, -sx * ew, (L.y ?? 0.7) * ew, w, h);
        g.globalAlpha = L.rimK ?? 0.65; g.drawImage(o[1], 0, 0, w, h, 0, 0, w, h); g.globalAlpha = 1;
        if (lit) { // light of the blow
          const k = (1 - lit.t / lit.dur) * lit.k, lx = ((lit.x - f.x) * f.facing - x0) * px, ly = (y1 - (lit.y - f.y)) * px, gl = g.createRadialGradient(lx, ly, 0, lx, ly, 1.7 * px);
          gl.addColorStop(0, `rgba(${lit.col},${0.85 * k})`); gl.addColorStop(1, `rgba(${lit.col},0)`); g.fillStyle = gl; g.fillRect(0, 0, w, h);
        }
      }
      return { c: o[0], shade: o[2], w, h, x0, y0, x1, y1 };
    },
    rattle(f) { // where he is shaken to while a blow holds him
      if (!f.stop || !f.shakeAmp) return [0, 0];
      const a = f.shakeAmp * (f.stop / f.stopMax) * (f.stop % 2 ? 1 : -1) * Math.sqrt(f.def.height / 1.7);
      return f.air ? [a * 0.5, a] : [a, 0];
    },
    // The shadow is the fighter's own shape laid down on the deck, away from the light (L.x, L.lay: how far it falls
    // away from the viewer, or towards when negative). A wet deck also shows him upside down.
    drawShadow(ctx, f) {
      if (f.x < -50) return;
      const L = OP.Stage.light || {}, s = clamp(1 - f.y / 4.5, 0.25, 1), w = 0.36 * Math.sqrt(f.def.height / 1.7) * (f.def.bulk || 1) * (f.state === 'knockdown' || f.state === 'ko' ? 1.9 : 1);
      const pic = f.pic, dark = (L.shadow ?? 0.42) * (f.alpha ?? 1), lay = L.lay ?? -0.12;
      ctx.save(); ctx.fillStyle = '#0a0612';
      ctx.globalAlpha = dark * s * (pic ? 0.7 : 1);
      ctx.beginPath(); ctx.ellipse(f.x + (pic ? 0 : -(L.x ?? -0.7) * (0.12 + f.y * 0.25)), -0.03, w * (0.7 + 0.5 * s), 0.07, 0, 0, TAU); ctx.fill();
      if (!pic) { ctx.globalAlpha *= 0.55; ctx.beginPath(); ctx.ellipse(f.x - (L.x ?? -0.7) * (0.2 + f.y * 0.25), -0.05, w * (1.3 + 0.7 * s), 0.13, 0, 0, TAU); ctx.fill(); ctx.restore(); return; }
      const q = 0.22, sw = Math.max(2, Math.ceil(pic.w * q)), sh = Math.max(2, Math.ceil(pic.h * q)), c = pic.shade, g = c.getContext('2d');
      if (c.width < sw || c.height < sh) { c.width = Math.max(c.width, sw); c.height = Math.max(c.height, sh); }
      g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, sw + 1, sh + 1);
      if (L.wet) { // his mirror image, breaking up with distance
        g.drawImage(pic.c, 0, 0, pic.w, pic.h, 0, 0, sw, sh);
        ctx.save(); ctx.globalAlpha = L.wet * s; ctx.translate(f.x + Math.sin(this.frame * 0.13) * 0.01, -f.y - 0.05); ctx.scale(f.facing, 1);
        ctx.drawImage(c, 0, 0, sw, sh, pic.x0, -pic.y1, pic.x1 - pic.x0, pic.y1 - pic.y0); ctx.restore();
        g.clearRect(0, 0, sw + 1, sh + 1);
      }
      g.drawImage(pic.c, 0, 0, pic.w, pic.h, 0, 0, sw, sh); g.globalCompositeOperation = 'source-in'; g.fillStyle = '#0a0612'; g.fillRect(0, 0, sw, sh);
      ctx.globalAlpha = dark * s; ctx.transform(1, 0, L.skew ?? -(L.x ?? -0.7) * 0.75, lay, f.x, -0.03);
      ctx.translate(0, f.y); ctx.scale(f.facing, -1);
      ctx.drawImage(c, 0, 0, sw, sh, pic.x0, -pic.y1, pic.x1 - pic.x0, pic.y1 - pic.y0);
      ctx.restore();
    },
    drawFighter(ctx, f, ci) {
      if (f.x < -50) return;
      const dim = ci && ci.hyper && ci.f !== f;
      if (f.trail.length) {
        for (const tr of f.trail) {
          ctx.save(); ctx.globalAlpha = (tr.life / 12) * 0.35;
          Dr.drawFighter(ctx, Object.assign(Object.create(f), { x: tr.x, y: tr.y, facing: tr.facing }), tr.J, {});
          ctx.restore();
        }
      }
      ctx.save();
      if (f.alpha < 1) ctx.globalAlpha = f.alpha;
      if (dim) ctx.globalAlpha *= 0.35;
      const [ox, oy] = this.rattle(f), sq = f.body ? clamp(f.body.sq.x, -0.11, 0.09) : 0;
      ctx.translate(f.x + ox, f.y + oy); if (sq) ctx.scale(1 - sq * 0.7, 1 + sq); ctx.translate(-f.x, -f.y);
      if (f.move && f.move.fx === 'gatling' && f.state === 'attack' && f.mt >= f.move.startup && f.mt < f.move.startup + f.move.active) this.drawGatling(ctx, f);
      if (f.bladeTrail.length > 1) this.drawBladeTrail(ctx, f);
      const pic = f.pic;
      if (pic) { ctx.translate(f.x, f.y); ctx.scale(f.facing, -1); ctx.drawImage(pic.c, 0, 0, pic.w, pic.h, pic.x0, -pic.y1, pic.x1 - pic.x0, pic.y1 - pic.y0); }
      else Dr.drawFighter(ctx, f, f.J, { flash: f.flashT > 2 });
      ctx.restore();
      if (f.move && f.move.fx === 'tornado' && f.state === 'attack') this.drawTornado(ctx, f);
    },

    // Gomu Gomu no Gatling: a blur of stretched fists
    drawGatling(ctx, f) {
      const J = f.J, sh = f.toWorld(J.sh);
      ctx.save(); ctx.lineCap = 'round';
      for (let i = 0; i < 7; i++) {
        const ang = (Math.random() - 0.5) * 0.5, reach = 0.6 + Math.random() * 1.2;
        const ex = sh[0] + Math.cos(ang) * reach * f.facing, ey = sh[1] - 0.05 + Math.sin(ang) * reach;
        ctx.globalAlpha = 0.35 + Math.random() * 0.4;
        ctx.strokeStyle = Dr.OUT; ctx.lineWidth = 0.075; ctx.beginPath(); ctx.moveTo(sh[0], sh[1]); ctx.lineTo(ex, ey); ctx.stroke();
        ctx.strokeStyle = f.pal.skin; ctx.lineWidth = 0.05; ctx.stroke();
        ctx.fillStyle = f.pal.skin; ctx.beginPath(); ctx.arc(ex, ey, 0.075, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = Dr.OUT; ctx.lineWidth = 0.02; ctx.stroke();
      }
      ctx.restore();
    },

    // Crescent smear behind a sword swing — makes Zoro's cuts readable at speed.
    drawBladeTrail(ctx, f) {
      const tr = f.bladeTrail;
      ctx.save();
      for (const sd of ['F', 'B']) {
        for (let i = 1; i < tr.length; i++) {
          const a = tr[i - 1][sd], b = tr[i][sd];
          if (!a || !b) continue;
          ctx.globalAlpha = (i / tr.length) * 0.55;
          ctx.fillStyle = i > tr.length - 3 ? '#ffffff' : '#bfe8ff';
          ctx.beginPath(); ctx.moveTo(a[0][0], a[0][1]); ctx.lineTo(a[1][0], a[1][1]); ctx.lineTo(b[1][0], b[1][1]); ctx.lineTo(b[0][0], b[0][1]); ctx.closePath(); ctx.fill();
        }
      }
      ctx.restore();
    },

    drawTornado(ctx, f) {
      ctx.save(); ctx.strokeStyle = 'rgba(220,245,255,0.7)'; ctx.lineWidth = 0.04;
      for (let i = 0; i < 6; i++) {
        const y = f.y + 0.2 + i * 0.3, r = 0.35 + i * 0.1, ph = f.t * 0.6 + i;
        ctx.beginPath(); ctx.ellipse(f.x, y, r, 0.1, 0, ph % 6, (ph % 6) + 4); ctx.stroke();
      }
      ctx.restore();
    },

    drawProj(ctx, p) {
      ctx.save();
      switch (p.kind) {
        case 'slash': { // flying crescent air-blade
          ctx.translate(p.x, p.y); ctx.scale(p.dir, 1);
          for (let k = 0; k < 3; k++) {
            ctx.globalAlpha = 1 - k * 0.3;
            ctx.beginPath(); ctx.ellipse(-k * 0.15, 0, 0.18, p.len * 0.65, 0, -Math.PI / 2, Math.PI / 2);
            ctx.ellipse(-k * 0.15 - 0.05, 0, 0.08, p.len * 0.55, 0, Math.PI / 2, -Math.PI / 2, true);
            ctx.fillStyle = k ? 'rgba(160,220,255,0.6)' : '#f0fbff'; ctx.fill();
          }
          break;
        }
        case 'cyclone': {
          ctx.strokeStyle = 'rgba(235,245,255,0.85)'; ctx.lineWidth = 0.05;
          for (let i = 0; i < 7; i++) { const y = p.y - 0.6 + i * 0.22, r = 0.2 + i * 0.06, ph = p.t * 0.5 + i; ctx.beginPath(); ctx.ellipse(p.x, y, r, 0.07, 0, ph % 6, (ph % 6) + 4.2); ctx.stroke(); }
          break;
        }
        case 'hellfire': {
          const g = ctx.createRadialGradient(p.x, 1, 0.1, p.x, 1, 1.3);
          g.addColorStop(0, 'rgba(255,250,200,0.95)'); g.addColorStop(0.35, 'rgba(255,160,40,0.85)'); g.addColorStop(1, 'rgba(200,40,0,0)');
          ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(p.x, 1, 0.9 + Math.sin(p.t) * 0.05, 1.3, 0, 0, Math.PI * 2); ctx.fill();
          break;
        }
        case 'pellet': {
          const s = Math.hypot(p.vx, p.vy) || 1, ux = p.vx / s, uy = p.vy / s;
          ctx.strokeStyle = 'rgba(255,255,255,0.6)'; ctx.lineWidth = p.r; ctx.lineCap = 'round';
          ctx.beginPath(); ctx.moveTo(p.x - ux * 0.6, p.y - uy * 0.6); ctx.lineTo(p.x, p.y); ctx.stroke();
          ctx.fillStyle = p.explode ? '#d0342c' : p.tabasco ? '#ff6a2a' : '#3a3a44';
          ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill(); ctx.lineWidth = 0.015; ctx.strokeStyle = '#1b1216'; ctx.stroke();
          if (p.explode && p.t % 4 < 2) { ctx.fillStyle = '#ffe14d'; ctx.beginPath(); ctx.arc(p.x - ux * 0.08, p.y + p.r, 0.035, 0, Math.PI * 2); ctx.fill(); }
          break;
        }
        case 'firebird': { // blazing bird with flapping wings, pointing along its flight
          const a = Math.atan2(p.vy, p.vx), flap = Math.sin(p.t * 0.5) * 0.35;
          ctx.translate(p.x, p.y); ctx.rotate(a);
          const g = ctx.createRadialGradient(0, 0, 0.05, 0, 0, p.r * 1.6);
          g.addColorStop(0, 'rgba(255,250,200,0.95)'); g.addColorStop(0.4, 'rgba(255,150,40,0.8)'); g.addColorStop(1, 'rgba(220,40,0,0)');
          ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, p.r * 1.6, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#ff7a1a';
          for (const sgn of [1, -1]) { ctx.beginPath(); ctx.moveTo(0.05, 0); ctx.quadraticCurveTo(-0.2, sgn * (0.5 + flap), -0.5, sgn * (0.7 + flap)); ctx.quadraticCurveTo(-0.3, sgn * 0.2, -0.2, 0); ctx.fill(); }
          ctx.fillStyle = '#ffd23d'; ctx.beginPath(); ctx.ellipse(0, 0, p.r * 0.8, p.r * 0.35, 0, 0, Math.PI * 2); ctx.fill();
          ctx.beginPath(); ctx.moveTo(p.r * 0.8, 0.04); ctx.lineTo(p.r * 1.15, 0); ctx.lineTo(p.r * 0.8, -0.04); ctx.fill();
          ctx.fillStyle = '#1b1216'; ctx.beginPath(); ctx.arc(p.r * 0.55, 0.05, 0.025, 0, Math.PI * 2); ctx.fill();
          break;
        }
        case 'roar': { // expanding shockwave rings
          const k = p.t / 16;
          for (let i = 0; i < 3; i++) {
            const rr = p.r * (1 - i * 0.18);
            ctx.globalAlpha = Math.max(0, (1 - k) * (0.8 - i * 0.2));
            ctx.strokeStyle = i ? '#ffd9ec' : '#ffffff'; ctx.lineWidth = 0.08 - i * 0.02;
            ctx.beginPath(); ctx.ellipse(p.x, p.y, rr, rr * 0.8, 0, 0, Math.PI * 2); ctx.stroke();
          }
          break;
        }
        case 'fireburst': {
          const g = ctx.createRadialGradient(p.x, p.y, p.r * 0.2, p.x, p.y, p.r * 1.2);
          g.addColorStop(0, 'rgba(255,255,220,0.95)'); g.addColorStop(0.45, 'rgba(255,150,30,0.85)'); g.addColorStop(1, 'rgba(210,40,0,0)');
          ctx.globalAlpha = Math.min(1, p.life / 10);
          ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(p.x, p.y, p.r * 1.2, p.r * 1.3, 0, 0, Math.PI * 2); ctx.fill();
          break;
        }
        case 'lance': {
          const s = Math.hypot(p.vx, p.vy), ux = p.vx / s, uy = p.vy / s;
          bolt(ctx, p.x - ux * 1.4, p.y - uy * 1.4, p.x + ux * 0.3, p.y + uy * 0.3, 0.05, 5);
          break;
        }
        case 'cloud': {
          const grow = clamp(p.t / 14, 0, 1), sz = (p.big ? 1.35 : 1) * grow;
          ctx.fillStyle = '#4a4f63';
          for (const [dx, dy, r] of [[-0.35, 0, 0.3], [0, 0.12, 0.38], [0.36, 0, 0.3], [0.1, -0.08, 0.3]]) { ctx.beginPath(); ctx.arc(p.x + dx * sz, p.y + dy * sz, r * sz, 0, Math.PI * 2); ctx.fill(); }
          if (p.t < p.delay && p.t % 10 < 3) { ctx.strokeStyle = '#fff7a0'; ctx.lineWidth = 0.02; ctx.beginPath(); ctx.moveTo(p.x - 0.2, p.y - 0.2); ctx.lineTo(p.x - 0.05, p.y - 0.35); ctx.lineTo(p.x + 0.1, p.y - 0.25); ctx.stroke(); }
          if (p.t < p.delay) { ctx.fillStyle = 'rgba(255,255,160,0.25)'; ctx.beginPath(); ctx.ellipse(p.x, 0.01, 0.4, 0.06, 0, 0, Math.PI * 2); ctx.fill(); }
          if (p.t >= p.delay && p.t < p.delay + 10) bolt(ctx, p.x, p.y - 0.2, p.x, 0, p.big ? 0.09 : 0.07, 9);
          break;
        }
      }
      ctx.restore();
    },
    drawParticles(ctx) { for (const p of this.parts) if (p.type !== 'wave') this.drawPart(ctx, p); },
    drawPart(ctx, p) {
      const k = p.life / p.max;
      ctx.save();
      switch (p.type) {
        case 'glow': ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = k * 0.9; ctx.fillStyle = `rgba(${GLOW[p.kind] || GLOW.punch},.3)`; soft(ctx, 'glow' + (GLOW[p.kind] || GLOW.punch), p.x, p.y, p.s * (0.7 + (1 - k) * 0.5)); break;
        case 'star': {
          const g = 1 - Math.pow(k, 3), r = (0.22 + g * 0.42) * p.s;
          ctx.translate(p.x, p.y); ctx.rotate(p.rot);
          for (const [scale, col] of [[1.25, `rgba(${GLOW[p.kind] || GLOW.punch},.85)`], [0.85, '#ffffff']]) {
            ctx.globalAlpha = Math.min(1, k * 1.6); ctx.fillStyle = col; ctx.beginPath();
            for (let i = 0; i < p.n * 2; i++) { const a = (i / (p.n * 2)) * TAU, q = i % 2 ? r * 0.3 * k : r * p.j[i] * scale; ctx.lineTo(Math.cos(a) * q, Math.sin(a) * q); }
            ctx.closePath(); ctx.fill();
          }
          break;
        }
        case 'streak': {
          const l = 0.035; ctx.globalAlpha = Math.min(1, k * 1.5); ctx.strokeStyle = `rgb(${GLOW[p.kind] || GLOW.punch})`; ctx.lineWidth = p.s * k + 0.006; ctx.lineCap = 'round';
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x - p.vx * l, p.y - p.vy * l); ctx.stroke();
          ctx.strokeStyle = '#fffdf0'; ctx.lineWidth *= 0.45; ctx.stroke(); break;
        }
        case 'slashline': {
          ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.globalAlpha = k;
          ctx.fillStyle = 'rgba(120,200,255,0.6)'; ctx.beginPath(); ctx.ellipse(0, 0, 1.3 * p.s, 0.09 * k, 0, 0, TAU); ctx.fill();
          ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.ellipse(0, 0, 1.15 * p.s * (1.2 - k * 0.2), 0.036 * k, 0, 0, TAU); ctx.fill();
          break;
        }
        case 'zap': bolt(ctx, p.x, p.y, p.x + Math.cos(p.a) * p.l, p.y + Math.sin(p.a) * p.l, 0.02 * k, 6); break;
        case 'shield': {
          ctx.translate(p.x, p.y); ctx.globalAlpha = k * 0.85; const r = p.s * (0.5 + (1 - k) * 0.22);
          const a0 = p.dir > 0 ? Math.PI * 0.62 : -Math.PI * 0.38;
          for (const [w, col] of [[0.16, 'rgba(90,180,255,.35)'], [0.07, p.perfect ? '#ffffff' : '#9fdcff']]) { ctx.lineWidth = w * k; ctx.strokeStyle = col; ctx.beginPath(); ctx.arc(p.dir * 0.35, 0, r, a0, a0 + Math.PI * 0.76); ctx.stroke(); }
          break;
        }
        case 'shard': ctx.globalAlpha = Math.min(1, k * 2) * 0.85; ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.fillStyle = p.s > 0.09 ? '#d9f2ff' : '#7fc4ff'; ctx.beginPath(); ctx.moveTo(-p.s, -p.s * 0.5); ctx.lineTo(p.s, 0); ctx.lineTo(-p.s * 0.2, p.s * 0.8); ctx.fill(); break;
        case 'chip': { const col = p.col || (OP.Stage.light && OP.Stage.light.chip) || '#b98a54'; ctx.globalAlpha = Math.min(1, k * 3); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.fillStyle = '#1b1216'; ctx.fillRect(-p.s * 1.5 - 0.008, -p.s * 0.4 - 0.008, p.s * 3 + 0.016, p.s * 0.8 + 0.016); ctx.fillStyle = col; ctx.fillRect(-p.s * 1.5, -p.s * 0.4, p.s * 3, p.s * 0.8); break; }
        case 'fire': {
          const r = p.s * (0.7 + k * 0.7); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = Math.min(1, k * 1.3) * 0.9;
          ctx.fillStyle = k > 0.6 ? 'rgba(255,220,130,.8)' : k > 0.3 ? 'rgba(255,130,40,.7)' : 'rgba(190,50,20,.6)';
          soft(ctx, k > 0.62 ? 'glow255,226,140' : k > 0.32 ? 'glow255,138,44' : 'glow200,60,24', p.x, p.y, r * 1.9); break;
        }
        case 'dust': ctx.globalAlpha = Math.min(0.75, k); ctx.fillStyle = 'rgba(217,195,160,.6)'; soft(ctx, 'puff' + ((OP.Stage.light && OP.Stage.light.dust) || '226,208,178'), p.x, p.y, p.s * (2.6 - k * 1.3)); break;
        case 'wave': ctx.globalAlpha = k * 0.6; ctx.strokeStyle = '#fff6e0'; ctx.lineWidth = 0.05 * k + 0.006; ctx.beginPath(); ctx.ellipse(p.x, p.y, (1 - k * k) * 2.3 * p.s + 0.2, (1 - k * k) * 0.24 * p.s + 0.02, 0, 0, TAU); ctx.stroke(); break;
        case 'smoke': ctx.globalAlpha = k * 0.45; ctx.fillStyle = '#e8e8e8'; ctx.beginPath(); ctx.arc(p.x, p.y, p.s * (1 + (1 - k) * 3), 0, TAU); ctx.fill(); break;
        case 'ring': {
          const g = 1 - Math.pow(k, 2.4); ctx.globalAlpha = k; ctx.strokeStyle = p.col; ctx.lineWidth = 0.09 * k * p.s + 0.008;
          ctx.beginPath(); ctx.ellipse(p.x, p.y, (g * 1.6 + 0.1) * p.s * (p.tilt ? 0.55 : 1), (g * 1.6 + 0.1) * p.s, p.tilt ? -0.18 * p.tilt : 0, 0, TAU); ctx.stroke(); break;
        }
        case 'rush': ctx.globalAlpha = k * 0.5; ctx.translate(p.x, p.y); ctx.rotate(p.a); ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.ellipse(-p.s, p.o, p.s * 2.4, 0.014 * k + 0.003, 0, 0, TAU); ctx.fill(); break;
        case 'dizzy': ctx.globalAlpha = Math.min(1, k * 2); ctx.translate(p.x, p.y); ctx.fillStyle = '#ffe14d'; ctx.strokeStyle = '#1b1216'; ctx.lineWidth = 0.012; ctx.beginPath(); for (let i = 0; i < 10; i++) { const a = i / 10 * TAU + p.life * 0.1, q = i % 2 ? p.s * 0.45 : p.s; ctx.lineTo(Math.cos(a) * q, Math.sin(a) * q); } ctx.closePath(); ctx.stroke(); ctx.fill(); break;
          case 'wind': ctx.globalAlpha = k * 0.7; ctx.strokeStyle = '#eaf6ff'; ctx.lineWidth = 0.03; ctx.beginPath(); ctx.ellipse(p.x, p.y, p.s * (1.3 - k * 0.3), 0.15, 0, p.rot, p.rot + 3); ctx.stroke(); break;
          case 'heart': {
            ctx.globalAlpha = Math.min(1, k * 2); ctx.fillStyle = '#ff4f8b';
            const s = p.s, x = p.x, y = p.y;
            ctx.beginPath(); ctx.moveTo(x, y - s); ctx.bezierCurveTo(x - s * 1.6, y, x - s * 0.6, y + s * 1.2, x, y + s * 0.4); ctx.bezierCurveTo(x + s * 0.6, y + s * 1.2, x + s * 1.6, y, x, y - s); ctx.fill();
            break;
          }
          case 'mirage': {
            ctx.globalAlpha = k * 0.4; const f = p.f;
            Dr.drawFighter(ctx, Object.assign(Object.create(f), { x: p.x, y: 0, facing: p.facing, alpha: 1 }), p.J, {});
            break;
          }
          case 'text': {
            ctx.translate(p.x, p.y); ctx.scale(1, -1);
            const pop = 1 + Math.max(0, (k - 0.85) * 4);
            ctx.globalAlpha = Math.min(1, k * 3);
            ctx.font = `${0.42 * p.s * pop}px Bangers, Impact, "Hiragino Kaku Gothic Pro", "Noto Sans JP", sans-serif`;
            ctx.textAlign = 'center'; ctx.lineJoin = 'round';
            ctx.lineWidth = 0.08 * p.s; ctx.strokeStyle = '#1b1216'; ctx.strokeText(p.text, 0, 0);
            ctx.fillStyle = p.color; ctx.fillText(p.text, 0, 0);
            break;
          }
      }
      ctx.restore();
    },

    drawBoxes(ctx) {
      const capsule = (c, fill, strokeCol) => {
        const dx = c.bx - c.ax, dy = c.by - c.ay, L = Math.hypot(dx, dy), a = Math.atan2(dy, dx);
        ctx.save(); ctx.translate(c.ax, c.ay); ctx.rotate(a);
        ctx.beginPath(); ctx.arc(0, 0, c.r, Math.PI / 2, Math.PI * 1.5); ctx.lineTo(L, -c.r); ctx.arc(L, 0, c.r, -Math.PI / 2, Math.PI / 2); ctx.closePath();
        ctx.fillStyle = fill; ctx.fill(); ctx.lineWidth = 0.012; ctx.strokeStyle = strokeCol; ctx.stroke(); ctx.restore();
      };
      for (const f of this.fighters) {
        for (const h of f.hurtBoxes()) capsule(h, 'rgba(60,200,255,0.18)', 'rgba(60,200,255,0.9)');
        for (const h of f.hitBoxes()) capsule(h.c, 'rgba(255,40,40,0.3)', 'rgba(255,60,60,1)');
        const pb = f.pushBox();
        ctx.strokeStyle = 'rgba(255,230,60,0.9)'; ctx.lineWidth = 0.012; ctx.strokeRect(pb.x - pb.hw, pb.y0, pb.hw * 2, pb.y1 - pb.y0);
      }
      for (const p of this.proj) { const b = this.projBox(p); if (b) capsule(b, 'rgba(255,40,40,0.3)', 'rgba(255,60,60,1)'); }
    },

    drawCutinOverlay(ctx, ci) {
      const k = ci.t / ci.dur;
      const fade = Math.min(1, ci.t / 6) * Math.min(1, (ci.dur - ci.t) / 6);
      // radial speed lines around the face
      const cx = W / 2, cy = H * (ci.hyper ? 0.52 : 0.46);
      ctx.save(); ctx.globalAlpha = 0.75 * fade;
      ctx.fillStyle = ci.hyper ? '#ffffff' : '#fff8d0';
      const n = ci.hyper ? 70 : 44;
      for (let i = 0; i < n; i++) {
        const a = Math.random() * Math.PI * 2, r0 = (ci.hyper ? 330 : 250) + Math.random() * 120, w = 0.004 + Math.random() * 0.01;
        ctx.beginPath(); ctx.moveTo(cx + Math.cos(a - w) * 1400, cy + Math.sin(a - w) * 1400);
        ctx.lineTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0); ctx.lineTo(cx + Math.cos(a + w) * 1400, cy + Math.sin(a + w) * 1400); ctx.fill();
      }
      ctx.restore();
      // letterbox bars + move name
      const bar = (ci.hyper ? 90 : 56) * fade;
      ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, bar); ctx.fillRect(0, H - bar, W, bar);
      const team = ci.f.team.side;
      const slide = OP.ease.outBack(Math.min(1, ci.t / 10));
      ctx.save();
      ctx.globalAlpha = fade;
      const bandY = ci.hyper ? H - 180 : H - 130;
      ctx.translate((team === 0 ? -1 : 1) * (1 - slide) * W, 0);
      ctx.fillStyle = team === 0 ? 'rgba(214,40,40,0.92)' : 'rgba(40,110,214,0.92)';
      ctx.beginPath(); ctx.moveTo(0, bandY); ctx.lineTo(W, bandY - 30); ctx.lineTo(W, bandY + 60); ctx.lineTo(0, bandY + 90); ctx.fill();
      ctx.fillStyle = '#ffe14d'; ctx.fillRect(0, bandY + 86, W, 4);
      ctx.font = `${ci.hyper ? 64 : 50}px Bangers, Impact, sans-serif`; ctx.textAlign = 'center'; ctx.lineJoin = 'round';
      ctx.lineWidth = 8; ctx.strokeStyle = '#1b1216';
      const name = ci.mv.name.toUpperCase();
      ctx.strokeText(name, W / 2, bandY + 52); ctx.fillStyle = '#fff'; ctx.fillText(name, W / 2, bandY + 52);
      ctx.font = '26px Bangers, Impact, sans-serif'; ctx.textAlign = team === 0 ? 'left' : 'right';
      ctx.strokeText(ci.f.def.name, team === 0 ? 40 : W - 40, bandY - 4); ctx.fillStyle = '#ffe14d'; ctx.fillText(ci.f.def.name, team === 0 ? 40 : W - 40, bandY - 4);
      ctx.restore();
      if (ci.hyper && ci.t < 4) { ctx.fillStyle = 'rgba(255,255,255,0.8)'; ctx.fillRect(0, 0, W, H); }
      void k;
    },

    drawScreenTexts(ctx) {
      for (const t of this.texts) {
        const k = t.t / t.dur;
        const pop = t.pop ? (t.t < 8 ? 1.6 - OP.ease.outBack(t.t / 8) * 0.6 : 1) : 1;
        const a = Math.min(1, (t.dur - t.t) / 10);
        ctx.save(); ctx.globalAlpha = a;
        ctx.translate(t.x, t.y); ctx.scale(pop, pop); ctx.rotate(-0.04);
        ctx.font = `${t.size}px Bangers, Impact, sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
        ctx.lineWidth = t.size * 0.14; ctx.strokeStyle = '#1b1216'; ctx.strokeText(t.text, 0, 0);
        ctx.fillStyle = t.color; ctx.fillText(t.text, 0, 0);
        ctx.restore();
        void k;
      }
    },
  };

  function bolt(ctx, x0, y0, x1, y1, w, n) {
    const pts = [[x0, y0]];
    for (let i = 1; i < n; i++) { const k = i / n; pts.push([lerp(x0, x1, k) + (Math.random() - 0.5) * 0.25, lerp(y0, y1, k) + (Math.random() - 0.5) * 0.08]); }
    pts.push([x1, y1]);
    ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    for (const [lw, col] of [[w * 4, 'rgba(255,240,120,0.35)'], [w * 1.6, '#fff26b'], [w * 0.6, '#ffffff']]) {
      ctx.lineWidth = lw; ctx.strokeStyle = col; ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (const p of pts) ctx.lineTo(p[0], p[1]); ctx.stroke();
    }
  }


  Object.assign(OP.Match.prototype, FX);
  OP.FXSprites = { sprite, soft, bolt };
})(window.OP);
