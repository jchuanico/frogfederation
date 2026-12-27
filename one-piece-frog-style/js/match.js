/* One Piece Frog Style — a 2-vs-2 tag match: teams, hit resolution, projectiles,
 * camera, special-move face cut-ins, particles and match flow. */
'use strict';
(function (OP) {
  const { W, H, clamp, lerp, rnd } = OP;
  const Dr = OP.Draw;
  const Body = OP.Body, LIFT = OP.Fighter.LIFT;
  const CAN_BLOCK = new Set(['idle', 'walk', 'run', 'crouch', 'guard', 'blockstun', 'air', 'land']);
  // Camera framing (logical pixels / metres)
  const CAM_TOP = 128;                    // keep the action below the health bars
  const CAM_MARGIN_X = 0.6, CAM_MARGIN_TOP = 0.35;
  const CAM_ZMIN = W / 13, CAM_ZMAX = W / 5.8; // widest ≈13 m view, closest ≈5.8 m
  const JUGGLE_CEIL = 3.5;                 // metres: highest apex a hit can send someone to
  const THROW_TECH = 8;                   // frames of the throw (after the grab's short freeze) in which H still breaks it: 0.2 s in all
  const THROWABLE = new Set(['idle', 'walk', 'run', 'crouch', 'guard', 'land', 'dash', 'attack', 'jumpsquat', 'recoil']);
  const HK = 1.5, HK_AIR = 1.32;          // how much of the knock-back in the move data is felt on the ground / in the air
  const FORCE = 1.16;                     // every blow counts for a little more than the move data says
  const PERFECT = 7;                      // frames: guard raised this shortly before a blow is a perfect guard
  const BREAK_COST = 1000;                // hyper meter a Break Free uses

  class Team {
    constructor(cfg, side, m) {
      this.side = side;
      this.ctrl = cfg.ctrl;
      this.members = cfg.chars.map((id, i) => new OP.Fighter(OP.RosterById[id], cfg.pal[i] || 0, this, i));
      this.pi = 0;
      this.meter = m.mode === 'training' ? 3000 : 0;
      this.pad = new OP.Input.Pad();
      this.ai = cfg.ctrl === 'cpu' ? new OP.AI(this, cfg.level ?? m.level, m.mode === 'training' ? m.dummy : null) : null;
      this.assistCD = 0; this.tagCD = 0; this.pendingEntry = 0;
      this.combo = { hits: 0, dmg: 0, t: 0, show: 0, last: 0 };
      this.lag = this.members.map((f) => f.hp);
      this.lagDelay = 0;
    }
    get point() { return this.members[this.pi]; }
    get partner() { return this.members[1 - this.pi]; }
    get alive() { return this.members.some((f) => f.alive); }
    get healthFrac() { return this.members.reduce((s, f) => s + f.hp, 0) / this.members.reduce((s, f) => s + f.maxHp, 0); }
  }

  // What a battle can change (voyage.js): seconds on the clock, how strong gravity and the grip of the floor are, how hard
  // blows land, how fast the hyper meter fills and guards wear down, and how much of the damage each team takes.
  const RULES = { time: 99, gravity: 1, grip: 1, power: 1, charge: 1, crush: 1, take: [1, 1], meter: [0, 0] };

  class Match {
    constructor(cfg) {
      OP.seed(cfg.seed != null ? cfg.seed : (Math.random() * 1e9) | 0);
      this.mode = cfg.mode; this.level = cfg.level ?? OP.settings.difficulty; this.dummy = cfg.dummy || { guard: 'none' };
      this.rules = Object.assign({}, RULES, cfg.rules);
      this.teams = cfg.teams.map((t, i) => new Team(t, i, this));
      OP.Audio.loadVoices(['announcer'].concat(...cfg.teams.map((t) => t.chars)));
      this.humans = cfg.teams.filter((t) => t.ctrl !== 'cpu').length;
      this.stats = { hits: 0, blocks: 0, perfect: 0, clashes: 0, breaks: 0, crushes: 0, techs: 0, counters: 0, walls: 0, best: [0, 0] };
      this.proj = []; this.parts = []; this.texts = [];
      this.cam = { x: 0, y: 0, zoom: 175, gy: H * 0.86, sx: 0, sy: 0, kvx: 0, kvy: 0, punch: 0, roll: 0, kroll: 0, yaw: 0 };
      this.frame = 0; this.timer = this.rules.time * 60; this.phase = 'intro'; this.phaseT = 0;
      this.hitstop = 0; this.slow = 0; this.cutin = null; this.impact = 0; this.koCam = null;
      this.done = false; this.winner = null; this.frameInfo = null;
      const [a, b] = this.teams;
      if (this.mode !== 'training') for (const t of this.teams) t.meter = this.rules.meter[t.side];
      a.point.role = 'point'; a.point.reset(-2.2, 1); a.point.state = 'intro';
      b.point.role = 'point'; b.point.reset(2.2, -1); b.point.state = 'intro';
      for (const t of this.teams) { t.partner.role = 'bench'; t.partner.x = -99; }
      if (this.mode === 'training') { this.phase = 'fight'; a.point.state = b.point.state = 'idle'; this.banner('TRAINING', '#7fe3ff', 70); }
    }

    // ---------- helpers ----------
    get fighters() { return this.teams.flatMap((t) => t.members.filter((f) => f.onScreen)); }
    enemyTeam(f) { return this.teams[1 - f.team.side]; }
    opponentOf(f) { const t = this.enemyTeam(f), p = t.point; return p.onScreen ? p : null; }
    // Tells whoever is watching (the lessons) what just happened: who did it, and what with.
    note(what, f, info) { if (this.on) this.on(what, f, info); }
    // The hyper meter fills (a place with a tailwind fills it faster).
    charge(t, n) { t.meter = Math.min(3000, t.meter + n * this.rules.charge); }
    banner(text, color, dur, size) { this.texts.push({ text, color: color || '#ffe14d', t: 0, dur: dur || 70, size: size || 110, x: W / 2, y: H * 0.42, pop: true }); }
    clampX(x) { return clamp(x, -OP.STAGE_HALF + 0.3, OP.STAGE_HALF - 0.3); }
    humanTeam(t) { return t.ctrl !== 'cpu'; }
    // The easy helper: guards by itself when you stand still, gets up by itself, ends combos with a hyper.
    helper(t) { return this.humanTeam(t) && (OP.settings.autoGuard === 'on' || (OP.settings.autoGuard === 'easy' && this.level < 0.5 && this.humans < 2 && this.mode !== 'training')); }
    // When the CPU will flip out of a fall / roll with a landing: frames from now, or -1 for not at all.
    techPlan(f, where) {
      const ai = f.team.ai; if (!ai || !ai.L || f.role !== 'point') return -1;
      return rnd() < ai.L.tech * (where === 'air' ? 0.7 : 0.6) ? (where === 'air' ? 2 + ((rnd() * 10) | 0) : 0) : -1;
    }

    // Is an enemy attack or projectile about to reach f? Used for proximity guard.
    threatNear(f) {
      for (const e of this.enemyTeam(f).members) {
        if (e.onScreen && e.state === 'attack' && Math.abs(e.x - f.x) < 3.2 && e.mt < e.move.startup + e.move.active) return true;
      }
      for (const p of this.proj) if (p.team !== f.team && Math.abs(p.x - f.x) < 3.5) return true;
      return false;
    }

    // ---------- main tick ----------
    tick() {
      this.frame++;
      for (const t of this.teams) {
        let raw = t.ai ? t.ai.think(this) : OP.Input.raw(t.ctrl === 'p2' ? 1 : 0, this.humans);
        if (this.phase !== 'fight') raw = OP.Input.blank();
        t.pad.update(raw, t.point.stop > 0 || this.hitstop > 0 || !!this.cutin); // presses are remembered while a blow holds everything still
      }
      this.updateParticles();
      if (this.impact > 0) this.impact--;
      for (const f of this.fighters) if (f.flashT > 0) f.flashT--;
      if (this.cutin) { this.updateCutin(); this.updateCamera(); return; }
      if (this.hitstop > 0) { this.hitstop--; for (const f of this.fighters) if (f.stop > 0) { f.stop--; f.buildPose(); } this.updateCamera(); return; }
      if (this.slow > 0) { this.slow--; if (this.slow % 3 !== 0) { this.updateCamera(); return; } }
      this.phaseT++;
      this.flow();
      this.step();
      this.updateCamera();
    }

    flow() {
      const [a, b] = this.teams;
      if (this.phase === 'intro') {
        if (this.phaseT === 10) { a.point.say('quote'); }
        if (this.phaseT === 60) { b.point.say('quote'); }
        if (this.phaseT === 125) { this.banner('READY?', '#ffffff', 50, 90); OP.Audio.announce('ready'); }
        if (this.phaseT === 180) {
          this.banner('FIGHT!', '#ffe14d', 55, 140); OP.Audio.sfx('don'); OP.Audio.announce('fight');
          for (const t of this.teams) { t.point.state = 'idle'; t.point.st = 0; }
          this.phase = 'fight'; this.phaseT = 0;
        }
        return;
      }
      if (this.phase === 'fight' && this.mode !== 'training') {
        if (this.timer > 0) this.timer--;
        if (this.timer === 20 * 60) OP.Audio.setTempo(1.1);
        if (this.timer === 0) {
          this.phase = 'timeover'; this.phaseT = 0; this.banner('TIME OVER', '#ff8a3d', 120, 100); OP.Audio.announce('timeover');
          const fa = a.healthFrac, fb = b.healthFrac;
          this.winner = fa > fb ? a : fb > fa ? b : null;
        }
      }
      if ((this.phase === 'ko' || this.phase === 'timeover') && this.phaseT === 150) {
        this.phase = 'end'; this.phaseT = 0;
        OP.Audio.playMusic('victory');
        if (this.winner) {
          const w = this.winner.point.alive ? this.winner.point : this.winner.members.find((f) => f.alive);
          if (w && !w.onScreen) { this.bringIn(this.winner, w); }
          if (w) { w.state = 'win'; w.st = 0; w.move = null; w.setExpr('win'); w.say('win'); }
          const names = this.winner.members.map((f) => f.def.short).join(' & ');
          this.banner(names + ' WIN!', this.winner.side === 0 ? '#ffd23d' : '#7fd6ff', 400, 70);
        } else { this.banner('DRAW GAME', '#ffffff', 400, 90); OP.Audio.announce('draw'); }
      }
      if (this.phase === 'end' && this.phaseT > 210) this.done = true;
    }

    step() {
      if (this.phase === 'fight') for (const t of this.teams) this.teamActions(t);
      for (const f of this.fighters) {
        const pad = f.role === 'point' && this.phase === 'fight' ? f.team.pad : null;
        f._opp = this.opponentOf(f);
        if (f.stop > 0) { f.stop--; continue; } // held by a blow
        if (f.state === 'attack' && pad) f.tryCancel(pad, this);
        f.think(pad, this);
        if (f.role === 'assist' && !f.move && (f.state === 'idle' || f.state === 'air' || f.state === 'land')) f.leave(this);
        f.physics(this);
      }
      this.pushApart();
      this.clampSeparation();
      for (const f of this.fighters) f.buildPose();
      this.checkClash();
      this.checkHits();
      for (const f of this.fighters) if (f.state === 'attack' && f.move && !f.stop) f.advanceMove(this);
      this.updateProjectiles();
      this.fighterFx();
      for (const t of this.teams) this.teamUpkeep(t);
    }

    // ---------- tag team ----------
    teamActions(t) {
      const p = t.point, q = t.partner, pad = t.pad;
      if (!p.alive || p.state === 'tagin') return;
      const benchReady = q.alive && q.role === 'bench';
      // Delayed Hyper Combo: tag during your hyper to chain into your partner's hyper
      if (pad.pressed('T') && p.state === 'attack' && p.move.kind === 'hyper' && p.mt >= p.move.startup && benchReady && t.meter >= 1000) {
        pad.consume('T'); this.dhc(t); return;
      }
      if (pad.pressed('T') && p.actionable() && !p.air && benchReady && t.tagCD === 0) { pad.consume('T'); this.tag(t); return; }
      if (pad.pressed('A') && benchReady && t.assistCD === 0 && ['idle', 'walk', 'run', 'crouch', 'guard', 'air', 'attack', 'dash', 'land', 'jumpsquat', 'recoil'].includes(p.state)) {
        pad.consume('A'); this.assist(t);
      }
    }

    tag(t) {
      this.note('tag', t.point);
      const out = t.point, inn = t.partner;
      out.role = 'out'; out.leave(this);
      t.pi = 1 - t.pi;
      this.bringIn(t, inn, out.x - out.facing * 0.3, out.facing);
      t.tagCD = 150;
      OP.Audio.sfx('tag'); inn.say('tag');
    }

    bringIn(t, inn, x, facing) {
      const opp = this.enemyTeam(inn).point;
      x = this.clampX(x ?? (this.cam.x - (t.side === 0 ? 2.5 : -2.5)));
      inn.reset(x, facing ?? (opp.x > x ? 1 : -1));
      t.pi = t.members.indexOf(inn);
      inn.role = 'point'; inn.state = 'tagin'; inn.air = true; inn.y = 3.6; inn.vy = -3; inn.vx = inn.facing * 2.2;
      inn.invuln = 0;
    }

    assist(t) {
      this.note('assist', t.point);
      const a = t.partner, p = t.point;
      const x = this.clampX(p.x - p.facing * 1.4);
      a.reset(x, p.facing); a.role = 'assist'; a.state = 'assistIn'; a.air = true; a.y = 2.2; a.vy = 1.5; a.vx = p.facing * 3.6;
      t.assistCD = 360;
      OP.Audio.sfx('tag');
    }

    dhc(t) {
      const out = t.point, inn = t.partner, opp = this.enemyTeam(out).point;
      out.role = 'out'; out.leave(this);
      const x = this.clampX(out.x - out.facing * 0.2);
      inn.reset(x, opp.x > x ? 1 : -1);
      t.pi = 1 - t.pi; inn.role = 'point';
      this.banner('CREW COMBO!', '#ff5ad0', 60, 80); OP.Audio.announce('crew');
      inn.startMove('X', this);
    }

    teamUpkeep(t) {
      if (t.assistCD > 0 && t.partner.role === 'bench') t.assistCD--;
      if (t.tagCD > 0) t.tagCD--;
      if (this.mode === 'training') {
        t.meter = 3000;
        const e = this.enemyTeam(t.point);
        if (t.ai && e.combo.t === 0) for (const f of t.members) { f.hp = Math.min(f.maxHp, f.hp + 12); f.red = 0; }
      }
      // tagged-out partner regains red health
      for (const f of t.members) {
        if (f.role === 'bench') f.burn = 0;
        if (f.role === 'bench' && f.alive && f.red > 0) { const r = Math.min(f.red, 0.18); f.hp += r; f.red -= r; }
      }
      // combo timeout
      const e = this.enemyTeam(t.point);
      const victims = e.members.filter((f) => f.onScreen);
      const stunned = victims.some((f) => f.helpless);
      if (t.combo.hits > 0 && !stunned) {
        if (++t.combo.t > 2) { this.stats.best[t.side] = Math.max(this.stats.best[t.side], t.combo.hits); t.combo.show = 90; t.combo.last = t.combo.hits; t.combo.lastDmg = t.combo.dmg; t.combo.hits = 0; t.combo.dmg = 0; t.combo.t = 0; }
      }
      if (t.combo.show > 0) t.combo.show--;
      // lagging damage bar
      const inCombo = e.combo.hits > 0;
      t.members.forEach((f, i) => { if (!inCombo) t.lag[i] = Math.max(f.hp, t.lag[i] - 4); if (t.lag[i] < f.hp) t.lag[i] = f.hp; });
      // replace a KO'd point
      if (t.pendingEntry > 0 && --t.pendingEntry === 0) {
        const dead = t.point; const q = t.partner;
        if (q.alive) {
          if (q.role !== 'bench') { t.pendingEntry = 10; return; }
          dead.role = 'bench'; dead.x = -99;
          this.bringIn(t, q);
          q.say('tag');
        }
      }
      // dead assist goes home
      for (const f of t.members) if (!f.alive && f.role === 'assist' && !f.air && f.st > 60) { f.role = 'bench'; f.x = -99; }
    }

    // ---------- collisions ----------
    pushApart() {
      const A = this.teams[0].point, B = this.teams[1].point;
      if (!A.onScreen || !B.onScreen) return;
      const pass = (f) => f.state === 'tagin' || f.state === 'tagout' || f.state === 'ko' || f.state === 'throw' || f.state === 'thrown' || f.state === 'tech' || f.state === 'wall' || (f.move && f.move.passThrough && f.mt < f.move.startup + f.move.active + 4);
      if (pass(A) || pass(B)) return;
      const a = A.pushBox(), b = B.pushBox();
      if (!(a.y0 < b.y1 && b.y0 < a.y1)) return;
      const over = a.hw + b.hw - Math.abs(a.x - b.x);
      if (over <= 0) return;
      let dir = Math.sign(B.x - A.x);
      if (dir === 0) dir = A.facing;
      const Wl = OP.STAGE_HALF - 0.25;
      const ma = Math.sqrt(A.def.mass), mb = Math.sqrt(B.def.mass);
      let da = -dir * over * mb / (ma + mb), db = dir * over * ma / (ma + mb); // the heavier one gives less ground
      // if one fighter is pinned against a wall, the other one takes the whole push
      const na = A.x + da, nb = B.x + db;
      if (Math.abs(na) > Wl) { const fix = na - Math.sign(na) * Wl; da -= fix; db -= fix; }
      else if (Math.abs(nb) > Wl) { const fix = nb - Math.sign(nb) * Wl; da -= fix; db -= fix; }
      A.x += da; B.x += db;
    }

    clampSeparation() {
      const A = this.teams[0].point, B = this.teams[1].point;
      if (!A.onScreen || !B.onScreen || A.state === 'tagout' || B.state === 'tagout') return;
      const dx = B.x - A.x, d = Math.abs(dx);
      if (d <= OP.MAX_SEP) return;
      const ex = (d - OP.MAX_SEP) / 2, s = Math.sign(dx);
      A.x += s * ex; B.x -= s * ex;
      if (A.state === 'walk' && Math.sign(A.vx) === -s) A.vx = 0;
      if (B.state === 'walk' && Math.sign(B.vx) === s) B.vx = 0;
    }

    // Two blows that meet: neither gets through, both are thrown back in a burst of sparks. A
    // stronger kind of attack (special over normal) swings straight through the weaker one.
    checkClash() {
      const A = this.teams[0].point, B = this.teams[1].point;
      if (A.state !== 'attack' || B.state !== 'attack' || A.connected || B.connected || !A.move || !B.move) return;
      const rank = (f) => f.move.kind === 'hyper' ? 3 : f.move.kind === 'special' ? 2 : 1;
      if (A.move.passThrough || B.move.passThrough || A.air !== B.air) return;
      const ha = A.hitBoxes(), hb = B.hitBoxes();
      if (!ha.length || !hb.length || rank(A) !== rank(B)) return;
      let c = null;
      for (const a of ha) for (const b of hb) c = c || OP.capsHit(a.c, b.c);
      if (!c) return;
      const big = rank(A), dir = Math.sign(B.x - A.x) || 1;
      for (const [f, d] of [[A, -dir], [B, dir]]) {
        f.state = 'recoil'; f.st = 0; f.move = null; f.fistScale = 1; f.connected = false; f.clashT = 30; f.fire = false; f.alpha = 1; f.stretch.aF = f.stretch.lF = 0; f.stretchV.aF = f.stretchV.lF = 0;
        f.vx = d * (3.4 + big * 1.1); if (f.air) f.vy = 3; f.setExpr('intense', 40);
        f.freeze(9 + big * 5, 0.03); Body.jolt(f, 'high', 1, 0.5 + big * 0.4);
        this.charge(f.team, 80 * big);
      }
      this.stats.clashes++;
      this.clashFx(c.x, c.y, big);
    }

    checkHits() {
      const fs = this.fighters;
      for (const att of fs) {
        const boxes = att.hitBoxes();
        if (!boxes.length) continue;
        const mv = boxes[0].mv;
        for (const def of this.enemyTeam(att).members) {
          if (!def.onScreen || !def.alive) continue;
          const last = att.hitList.get(def);
          if (last != null && (mv.hits <= 1 || att.mt - last < mv.every || att.hitCount >= mv.hits)) continue;
          const c = bestContact(boxes.map((b) => b.c), def.hurtBoxes());
          if (c) this.resolveHit(att, def, mv, c, null);
        }
      }
    }

    // Which guard would stop this? null when he can't guard at all.
    canBlock(def, src, props) {
      if (props.guard === 'unblockable' || def.role !== 'point') return false;
      if (!CAN_BLOCK.has(def.state)) return false;
      const pad = def.team.pad;
      let away = Math.sign(def.x - src.x);
      if (away === 0) away = -def.facing;
      const back = away > 0 ? pad.cur.right : pad.cur.left;
      def.perfect = false;
      if (!back) {
        // the easy helper: stand still (or just crouch) and he guards by himself
        const c = pad.cur;
        if (!this.helper(def.team) || c.left || c.right || c.up || c.L || c.H || c.S || c.X || def.air) return false;
        def.crouchBlock = props.guard === 'low' || (props.guard !== 'high' && !!c.down);
        return true;
      }
      if (def.air) return true;
      const crouch = pad.cur.down;
      if (props.guard === 'low' && !crouch) return false;
      if (props.guard === 'high' && crouch) return false;
      def.crouchBlock = crouch;
      def.perfect = def.state !== 'blockstun' && pad.tapT[away > 0 ? 'right' : 'left'] <= PERFECT;
      return true;
    }

    resolveHit(att, def, mv, contact, proj) {
      const src = proj || att;
      att.hitList.set(def, att.mt);
      if (proj) proj.hitList.set(def, proj.t);
      // Zoro's Toro Nagashi parries a strike and answers it
      if (!proj && def.counterArmed && def.move && def.move.counter && def.mt >= def.move.counter.from && def.mt < def.move.counter.to) {
        def.facing = Math.sign(att.x - def.x) || def.facing;
        def.startMove('counterHit', this);
        att.connected = true;
        this.hitstop = 16; att.freeze(26, 0.02); this.shake(5, -def.facing, 0);
        OP.Audio.sfx('clang'); OP.Audio.sfx('counter');
        this.spark(contact.x, contact.y, 'block', 1.4);
        this.popText('PARRY!', contact.x, contact.y + 0.5, '#9fe8ff');
        return;
      }
      const count = proj ? proj.hitCount : att.hitCount;
      const hits = proj ? proj.hits : mv.hits;
      const isLast = hits > 1 && count === hits - 1;
      let props = mv;
      if (isLast && mv.last) props = Object.assign({}, mv, mv.last);
      if (proj && isLast && proj.lastProps) props = Object.assign({}, mv, proj.lastProps);
      if (proj) proj.hitCount++; else att.hitCount++;
      att.connected = true;

      let dir = proj ? (Math.sign(proj.vx) || Math.sign(def.x - proj.x) || att.facing) : att.facing;
      const mk = Body.massK(def.def);
      const tAtt = att.team, tDef = def.team;
      const flurry = hits > 1 && !isLast;                       // one of many quick hits
      const power = props.kind === 'hyper' ? 3 : flurry ? 0 : props.dmg >= 85 ? 2 : props.dmg >= 60 ? 1 : 0;
      if (!proj) this.stopLimb(att, def, mv, dir, contact);     // a rubber fist stops on him, it doesn't go through

      if (this.canBlock(def, src, props)) {
        const perfect = def.perfect;
        this.stats.blocks++; if (perfect) this.stats.perfect++;
        this.note('block', def, { perfect });
        def.state = 'blockstun'; def.blockstun = perfect ? 5 : props.blockstun; def.st = 0; def.move = null; def.flashT = 3;
        const chip = perfect ? 0 : props.chip || 0;
        def.hp = Math.max(this.mode === 'training' ? 1 : 0, def.hp - chip);
        const push = (1.7 + props.kb[0] * 0.5) * Math.min(1.35, mk) * (flurry ? 0.5 : 1) * (perfect ? 0.4 : 1);
        def.vx = dir * push;
        const cornered = Math.abs(def.x) > OP.STAGE_HALF - 0.6;
        if (!att.air && !proj) att.vx = -dir * push * (cornered ? 0.95 : perfect ? 1 : 0.3); // the guard pushes back
        const stop = flurry ? 3 : Math.max(5, props.hitstop - 2) + (perfect ? 4 : 0);
        def.freeze(stop, 0.012); if (!proj) att.freeze(stop + (perfect ? 8 : 0), 0); if (props.kind === 'hyper') this.hitstop = stop;
        Body.jolt(def, 'high', 1, 0.25 + power * 0.18);
        this.shake(1 + power, dir, 0);
        const sword = props.spark === 'slash';
        OP.Audio.sfx(perfect ? 'perfect' : sword ? 'clang' : 'block');
        this.guardFx(contact.x, contact.y, dir, perfect, power);
        this.charge(tAtt, props.dmg * 0.25); this.charge(tDef, props.dmg * 0.35 + (perfect ? 120 : 0));
        def.setExpr(perfect ? 'smug' : 'grit', 24);
        this.frameData(att, props, true);
        // guarding for too long breaks the guard
        if (perfect) def.guardP = Math.min(100, def.guardP + 25);
        else {
          def.guardP -= Math.min(46, 5 + props.dmg * 0.27) * this.rules.crush; def.guardHold = 50;
          if (def.guardP <= 0 && def.hp > 0) this.guardCrush(def, dir);
        }
        if (def.hp <= 0) this.onKO(def, dir);
        return;
      }

      // --- clean hit ---
      this.stats.hits++; this.note('hit', att, { move: mv, proj: !!proj, air: def.air, def });
      const counterHit = def.state === 'attack' && def.move && def.mt < def.move.startup;
      const combo = tAtt.combo;
      const scale = Math.max(props.kind === 'hyper' ? 0.5 : 0.3, 1 - 0.07 * Math.max(0, combo.hits - 1));
      let dmg = props.dmg * FORCE * scale * (counterHit ? 1.2 : 1) * (att.motionBonus ? 1.1 : 1) * (def.role === 'assist' ? 1.5 : 1) * this.rules.power * this.rules.take[tDef.side];
      if (att.def.id === 'sanji' && def.def.id === 'nami') { dmg *= 0.5; att.setExpr('heart', 70); this.hearts(att); } // he can't bring himself to kick a lady
      if (att.def.id === 'nami' && def.def.id === 'sanji') { def.setExpr('heart', 50); this.hearts(def); }
      dmg *= att.def.dmgMul || 1; // Chopper's Heavy (+5%) and Monster (+25%) Points
      const guardPoint = def.move && def.move.armor && def.mt >= def.move.armor.from && def.mt < def.move.armor.to;
      if (guardPoint) dmg *= def.move.armor.mul;
      dmg = Math.round(dmg);
      def.hp = Math.max(0, def.hp - dmg);
      def.red = Math.min(def.maxHp - def.hp, def.red + dmg * 0.55);
      if (this.mode === 'training' && def.hp < 1) def.hp = 1;
      combo.hits++; combo.dmg += dmg; combo.t = 0; combo.show = 0;
      def.comboTaken++;
      if (props.burn) this.ignite(def, props.burn);
      // Chopper's big forms shrink back to Brain Point after two clean hits
      let reverted = false;
      if (def.def.formHits && ++def.formHits >= def.def.formHits) { def.setForm('brain', this); reverted = true; }
      const stop = flurry ? Math.min(3, props.hitstop) : props.hitstop + 1 + (counterHit ? 5 : 0);
      if (!proj) att.freeze(stop, 0);
      // Super armour (Monster Point) and Guard Point take the damage without flinching
      if ((def.def.armor || guardPoint) && !reverted && def.hp > 0) {
        def.flashT = 4; def.freeze(Math.max(4, stop - 3), 0.02); this.shake(2, dir, 0);
        OP.Audio.sfx(props.hitSfx || 'hitL'); this.spark(contact.x, contact.y, 'block', 1.2, dir);
        this.popText(guardPoint ? 'GUARD!' : 'ARMOR!', def.x, def.y + def.def.height + 0.3, '#9fe8ff', 0.8);
        this.charge(tAtt, dmg * 0.9); this.charge(tDef, dmg * 0.5);
        this.frameData(att, props, false);
        return;
      }

      const decay = Math.max(0.55, 1 - def.comboTaken * 0.03);
      const wasAir = def.air, wasCrouching = def.crouching;
      // A jump-in normal that hits a grounded opponent keeps them grounded (so you can land and
      // combo) instead of popping them into the air; air-to-air hits still juggle.
      const jumpIn = !proj && props.air && props.kind === 'normal' && !def.air;
      // (a plain blow with a little lift in it only rocks somebody who stands: it does not floor him)
      const lift = props.kind === 'normal' ? 1.5 : 0.5;
      const airborne = !jumpIn && (def.air || props.launch || props.kb[1] > lift || props.kb[1] < -0.5);
      const drop = props.knockdown && !airborne && !jumpIn;
      const front = dir === -def.facing ? 1 : -1;               // hit from the front or from behind
      const rel = clamp((contact.y - def.y) / def.def.height, 0, 1.1);
      def.move = null; def.state = 'hitstun'; def.st = 0; def.counterArmed = false; def.limp = false; def.techAt = -1; def.flipT = 0; def.fire = false; def.alpha = 1;
      def.hitstun = Math.round(props.hitstun * (airborne ? decay : 1) + (counterHit ? 8 : 0));
      def.react = props.guard === 'low' || rel < 0.3 ? 'low' : contact.tag === 'head' || rel > 0.74 ? 'high' : 'body';
      if (wasCrouching && !airborne && !drop) def.react = 'crouch';
      def.airHit = rel < 0.4 ? 'low' : 'high'; def.hardKD = props.kind === 'hyper';
      if (wasAir) def.juggle += flurry ? 0.3 : 1; else { def.juggle = 0; def.wallUsed = false; def.rot = 0; }
      def.groundBounce = !jumpIn && !!props.groundBounce && !(def.bounced > 1); def.wallBounce = !!props.wallBounce; def.bounceVy = props.bounceVy || 0;
      if (!wasAir) def.bounced = 0; if (def.groundBounce) def.bounced = (def.bounced || 0) + 1;
      // the attacker's own speed goes into the blow
      const drive = proj || att.air ? 0 : Math.max(0, att.vx * dir) * 0.22;
      def.vx = dir * (props.kb[0] * (airborne || drop ? HK_AIR : HK) * (jumpIn ? 0.75 : 1) + (flurry ? 0 : drive)) * mk;
      if (airborne || drop) {
        // light bodies fly higher, long juggles sink, and nobody leaves the picture
        let vy = drop ? 4.6 : props.kb[1] * LIFT * Math.min(mk, 1.1);
        if (vy > 0) vy *= Math.max(0.5, 1 - 0.07 * def.juggle);
        if (vy < 0) vy *= 1.5; else if (def.air) vy = Math.max(vy, 4.4);
        if (vy > 0) vy = Math.min(vy, Math.sqrt(2 * OP.GF * Math.max(0.3, JUGGLE_CEIL - def.y)));
        def.vy = vy; def.air = true;
        if (def.y <= 0 && vy > 0) def.y = 0.01;
        // where it lands decides how he turns
        const spin = (rel - 0.47) * Math.abs(def.vx) * 95 + Math.abs(vy) * 20;
        def.rotV = clamp(-front * spin * (0.8 + rnd() * 0.4) * (flurry ? 0.4 : 1), -780, 780);
        if (!proj && att.air && wasAir && props.kind === 'normal' && vy > 0) { // two bodies trading height: hang there for a moment
          att.vy = Math.max(att.vy, vy * 0.92); att.vx = def.vx * 0.75; att.floatT = def.floatT = 9; att.chasing = true;
        }
        if (def.juggle >= 9) { def.invuln = 90; def.hardKD = false; } // enough: he drops out of reach
      } else {
        def.vy = 0;
        if (counterHit && power >= 1 && !proj && def.hp > 0 && def.def.form !== 'monster') { def.react = 'crumple'; def.hitstun = 54; def.vx *= 0.45; }
      }
      def.flashT = 4; def.setExpr('hurt');
      def.fistScale = 1; def.stretch.aF = def.stretch.lF = 0; def.stretchV.aF = def.stretchV.lF = 0;
      if (def.hp > 0 && (props.dmg >= 70 || rnd() < 0.25) && !(def.lastCry > this.frame - 40)) { def.lastCry = this.frame; def.say(rnd() < 0.5 ? 'hurt1' : 'hurt2'); } // pain cry

      // he reacts the instant it lands, and rattles while everything holds still
      Body.jolt(def, airborne || drop ? 'body' : def.react === 'crouch' ? 'high' : def.react === 'crumple' ? 'body' : def.react, front, 0.55 + power * 0.42);
      def.freeze(stop + (power >= 2 ? 2 : 0), [0.02, 0.034, 0.05, 0.075][power]);
      def.buildPose();
      if (props.kind === 'hyper') this.hitstop = stop;
      this.hitFx(contact.x, contact.y, props, power, dir, { counterHit, isLast, flurry, up: airborne && def.vy > 5, down: def.vy < -3 });
      OP.Audio.sfx(props.hitSfx || 'hitL'); if (power >= 2 && !flurry) OP.Audio.sfx('boom');
      if (props.don || (props.kind === 'hyper' && isLast)) { this.popText('ドン!!', contact.x, contact.y + 0.9, '#fff3b0', 1.8); OP.Audio.sfx('don'); this.impact = 4; }
      if (counterHit) { this.stats.counters++; this.popText('COUNTER!', def.x, def.y + 2.1, '#ff5a5a', 0.9); OP.Audio.sfx('counter'); }
      this.charge(tAtt, dmg * 0.9); this.charge(tDef, dmg * 0.5);
      if (OP.settings.vibrate && navigator.vibrate && (this.humanTeam(tDef) || this.humanTeam(tAtt))) { try { navigator.vibrate(props.kind === 'hyper' ? 90 : dmg > 70 ? 35 : 15); } catch (e) { /* ignore */ } }
      this.frameData(att, props, false);
      if (def.hp <= 0) this.onKO(def, dir);
    }

    // Luffy's stretched limbs end where they land.
    stopLimb(att, def, mv, dir, contact) {
      const st = mv.stretch; if (!st || mv.hits > 1 || !att.stretch[st.limb]) return;
      const tip = att.toWorld(att.J[st.limb === 'aF' ? 'haF' : 'ftF']);
      const over = (tip[0] - def.x) * dir + 0.17 + (att.fistScale > 2 ? 0.45 : 0);
      if (over <= 0) return;
      att.stretch[st.limb] = Math.max(0, att.stretch[st.limb] - over); att.stretchV[st.limb] = 0;
      att.J = OP.Draw.joints(att.def, att.P, att.stretch);
      const t2 = att.toWorld(att.J[st.limb === 'aF' ? 'haF' : 'ftF']); contact.x = t2[0] + dir * 0.05; contact.y = t2[1];
    }

    // Guard gone: he staggers and is wide open.
    guardCrush(f, dir) {
      this.stats.crushes++; this.note('crush', this.opponentOf(f));
      f.guardP = 100; f.state = 'hitstun'; f.react = 'dizzy'; f.hitstun = 66; f.st = 0; f.air = false; f.y = 0; f.vy = 0; f.vx = dir * 4; f.limp = false; f.setExpr('ko', 60);
      f.freeze(16, 0.05); Body.jolt(f, 'high', 1, 2);
      this.popText('GUARD BREAK!', f.x, f.y + f.def.height + 0.4, '#ff8a3d', 1.1); this.shake(6, dir, 0);
      this.shatterFx(f.x - dir * 0.3, f.y + f.def.height * 0.6, dir); OP.Audio.sfx('crush');
    }

    // Paid with a bar of the hyper meter: bursts out of a combo and throws the attacker back.
    breakFree(f) {
      const o = this.opponentOf(f);
      f.team.meter -= BREAK_COST; f.breaker = 60 * 10; this.stats.breaks++; this.note('break', f);
      f.state = f.air ? 'air' : 'idle'; f.st = 0; f.hitstun = 0; f.limp = false; f.comboTaken = 0; f.juggle = 0; f.rot = 0; f.rotV = 0; f.invuln = 34; f.vx = 0; if (f.air) f.vy = 3.4;
      f.setExpr('shout', 40); f.say('kiai2');
      if (o && !o.air && Math.abs(o.x - f.x) < 2.8 && o.alive) { o.state = 'recoil'; o.st = -8; o.move = null; o.vx = (Math.sign(o.x - f.x) || 1) * 8; Body.jolt(o, 'high', 1, 1.4); }
      else if (o && o.alive && Math.abs(o.x - f.x) < 2.8) { o.state = 'air'; o.st = 0; o.move = null; o.vx = (Math.sign(o.x - f.x) || 1) * 6; o.vy = 4; }
      if (o) { o.fistScale = 1; o.alpha = 1; o.fire = false; }
      this.hitstop = 14; this.burstFx(f.x, f.y + f.def.height * 0.55);
      this.popText('BREAK FREE!', f.x, f.y + f.def.height + 0.5, '#7fe3ff', 1.2); OP.Audio.sfx('don'); OP.Audio.sfx('burst');
    }

    // Training-mode readout: frame advantage = stun − attacker's remaining frames.
    frameData(att, props, blocked) {
      if (this.mode !== 'training' || att.team.ai) return;
      const mv = att.move || props;
      const remain = att.move ? mv.total - att.mt : 0;
      const adv = (blocked ? props.blockstun : props.hitstun) - remain;
      this.frameInfo = { name: props.name, startup: mv.startup, active: mv.active, recovery: mv.recovery, adv, blocked, dmg: props.dmg, guard: props.guard };
    }

    onKO(f, dir) {
      f.hp = 0; f.red = 0; f.state = 'ko'; f.st = 0; f.move = null; f.air = true; f.y = Math.max(f.y, 0.01); f.limp = false; f.flipT = 0;
      f.say('ko');
      f.vy = clamp(f.vy, 7.5, 11); f.vx = dir * 5.6 * Body.massK(f.def); f.rotV = dir * f.facing * (300 + rnd() * 160); f.setExpr('ko');
      const t = f.team;
      const lastStanding = !t.members.some((m) => m !== f && m.alive);
      OP.Audio.sfx('ko');
      if (lastStanding) {
        this.hitstop = Math.max(this.hitstop, 20); this.slow = 110; this.koCam = { f, t: 0 }; this.koFx(f, dir); this.phase = 'ko'; this.phaseT = 0;
        this.winner = this.enemyTeam(f);
        this.banner('K.O.', '#ff3b3b', 150, 170); OP.Audio.announce('ko');
        OP.Audio.stopMusic();
      } else {
        this.banner('K.O.', '#ff3b3b', 70, 110);
        if (f.role === 'point') t.pendingEntry = 80;
      }
    }

    // ---------- throws ----------
    // Forward + H next to a grounded, free opponent grabs them. Returns false (so a normal heavy
    // comes out) when nobody is in reach or the opponent can't be thrown right now.
    tryThrow(f) {
      const o = this.opponentOf(f), T = f.def.throw;
      if (!o || !T || this.phase !== 'fight' || f.air || o.air || !o.alive || o.role !== 'point') return false;
      if (!THROWABLE.has(o.state) || o.invuln > 0 || o.def.armor) return false; // stunned, knocked down or a giant can't be thrown
      if (o.state === 'attack' && o.move && o.move.invuln && o.mt >= o.move.invuln[0] && o.mt < o.move.invuln[1]) return false;
      const dx = (o.x - f.x) * f.facing;
      if (dx <= 0 || dx > f.pushBox().hw + o.pushBox().hw + 0.35) return false;
      f.state = 'throw'; f.throwT = 0; f.st = 0; f.move = null; f.vx = 0; f.throwVictim = o;
      o.state = 'thrown'; o.throwT = 0; o.st = 0; o.move = null; o.vx = o.vy = 0; o.thrower = f; o.facing = -f.facing; o.counterArmed = false;
      o.setExpr('hurt');
      f.freeze(5, 0); o.freeze(5, 0.02); OP.Audio.sfx('grab'); f.say('throw');
      return true;
    }

    updateThrow(f) {
      const T = f.def.throw, v = f.throwVictim, t = f.throwT;
      if (v && v.state === 'thrown' && v.thrower === f) {
        const p = samplePath(T.victim, t);
        v.x = this.clampX(f.x + f.facing * p.x); v.y = p.y; v.air = v.y > 0.01;
        // the victim can break the throw with H in the first few frames
        if (t <= THROW_TECH && v.team.pad.edge('H')) { this.breakThrow(f, v); return; }
        if (t === T.release) this.releaseThrow(f, v);
      }
      if (t >= T.dur) { f.state = 'idle'; f.st = 0; f.throwVictim = null; }
    }

    releaseThrow(f, v) {
      const T = f.def.throw, dir = T.behind ? -f.facing : f.facing, mk = Body.massK(v.def);
      let dmg = T.dmg * (f.def.dmgMul || 1) * this.rules.power * this.rules.take[v.team.side];
      if (f.def.id === 'sanji' && v.def.id === 'nami') { dmg *= 0.5; f.setExpr('heart', 70); this.hearts(f); }
      dmg = Math.round(dmg);
      v.hp = Math.max(this.mode === 'training' ? 1 : 0, v.hp - dmg);
      v.red = Math.min(v.maxHp - v.hp, v.red + dmg * 0.55);
      const combo = f.team.combo; combo.hits++; combo.dmg += dmg; combo.t = 0; combo.show = 0;
      v.comboTaken++; v.thrower = null; f.throwVictim = null;
      // thrown bodies fly until they hit the deck (knockdown) and can't be juggled on the way
      v.state = 'hitstun'; v.hitstun = 120; v.st = 0; v.air = true; v.y = Math.max(v.y, 0.05); v.invuln = 90; v.hardKD = true; v.limp = false; v.react = 'body'; v.airHit = 'high'; v.juggle = 0; v.wallUsed = false;
      v.vx = dir * T.kb[0] * HK_AIR * mk;
      v.vy = Math.min(T.kb[1] * LIFT * Math.min(mk, 1.1), Math.sqrt(2 * OP.GF * Math.max(0.3, JUGGLE_CEIL - v.y)));
      v.rotV = dir * v.facing * (240 + Math.abs(v.vy) * 22);
      v.groundBounce = false; v.wallBounce = false; v.flashT = 4; v.setExpr('hurt');
      if (v.def.formHits && ++v.formHits >= v.def.formHits) v.setForm('brain', this);
      const cx = (f.x + v.x) / 2, cy = v.y + v.def.height * 0.55;
      f.freeze(12, 0); v.freeze(14, 0.05); OP.Audio.sfx('hitH'); OP.Audio.sfx('boom');
      this.hitFx(cx, cy, T, 2, dir, { up: v.vy > 5 });
      if (T.popText) this.popText(T.popText, v.x, v.y + v.def.height + 0.5, '#ffe14d', 1.1);
      v.say(rnd() < 0.5 ? 'hurt1' : 'hurt2');
      this.charge(f.team, dmg * 0.9); this.charge(v.team, dmg * 0.5); this.note('throw', f);
      if (v.hp <= 0) this.onKO(v, dir);
    }

    // Throw countered: the victim slips free and the thrower is knocked back for a little damage.
    breakThrow(f, v) {
      const mk = Body.massK(f.def);
      v.thrower = null; f.throwVictim = null; f.stretch.nk = 0;
      v.state = v.y > 0.05 ? 'air' : 'blockstun'; v.blockstun = 8; v.st = 0; v.vx = -f.facing * 1.2; v.facing = f.x > v.x ? 1 : -1;
      const dmg = 20;
      f.hp = Math.max(this.mode === 'training' ? 1 : 0, f.hp - dmg); f.red = Math.min(f.maxHp - f.hp, f.red + dmg * 0.55);
      f.state = 'hitstun'; f.hitstun = 22; f.react = 'high'; f.st = 0; f.vx = -f.facing * 6.6 * Math.min(mk, 1.4); f.vy = 0; f.flashT = 4; f.setExpr('hurt');
      f.freeze(12, 0.04); v.freeze(8, 0); Body.jolt(f, 'high', 1, 1.2); this.shake(4, -f.facing, 0); OP.Audio.sfx('clang'); OP.Audio.sfx('counter');
      this.spark((f.x + v.x) / 2, v.y + v.def.height * 0.6, 'block', 1.4);
      this.popText('COUNTERED!', v.x, v.y + v.def.height + 0.45, '#9fe8ff', 1);
      v.say(rnd() < 0.5 ? 'kiai1' : 'kiai2');
      this.charge(v.team, 60);
      if (f.hp <= 0) this.onKO(f, -f.facing);
    }

    // Set someone on fire: damage over time for `frames` (Sanji's Hell Memories burns 5 s).
    ignite(f, frames) {
      if (!f.burn) this.popText('BURN!', f.x, f.y + f.def.height + 0.35, '#ff9a3d', 0.9);
      f.burn = Math.max(f.burn || 0, frames); f.burnTick = 0;
    }

    transformFx(f, grow) {
      for (let i = 0; i < 18; i++) this.parts.push({ type: 'dust', x: f.x + (Math.random() - 0.5) * f.def.height * 0.6, y: f.y + Math.random() * f.def.height, vx: (Math.random() - 0.5) * 3, vy: Math.random() * 2, life: 30, max: 34, s: 0.2 + Math.random() * 0.25 });
      this.ring(f.x, f.y + f.def.height * 0.5, grow ? '#ff8fb8' : '#ffffff');
      this.popText(grow ? 'RUMBLE!' : 'POP!', f.x, f.y + f.def.height + 0.4, grow ? '#ff8fb8' : '#ffffff', grow ? 1.2 : 0.8);
      OP.Audio.sfx(grow ? 'don' : 'bounce'); this.shake(grow ? 6 : 3);
    }

    // ---------- specials & cut-ins ----------
    onSpecial(f, mv) {
      f.say(mv.key);
      const hyper = mv.kind === 'hyper';
      OP.Audio.sfx(hyper ? 'flash' : 'special');
      this.ring(f.x, f.y + 1, hyper ? '#ffe14d' : '#ffffff');
      if (f.role === 'assist') return;
      const mode = OP.settings.cutins;
      // Specials zoom to the face at most once every few seconds per fighter (and not mid-combo),
      // so the fight keeps its rhythm; hypers always get the full cinematic.
      const fresh = this.frame - (f.lastCutin || -9999) > 240 && f.team.combo.hits === 0;
      if ((hyper && mode !== 'off') || (!hyper && mode === 'all' && fresh)) {
        f.lastCutin = this.frame;
        this.cutin = { f, mv, t: 0, dur: hyper ? 84 : 26, hyper, from: Object.assign({}, this.cam) };
        f.cutPrev = f.expr;
        f.expr = mv.cutExpr || (hyper ? 'intense' : 'shout');
        if (f.def.id === 'luffy' && hyper) f.flags.noHat = false;
      }
      if (hyper) this.teams.forEach((t) => { if (t !== f.team) t.combo.t = 0; });
    }

    updateCutin() {
      const c = this.cutin;
      c.t++;
      // the camera flies into the fighter's face while time stops
      if (c.t >= c.dur) { c.f.expr = c.mv.expr || 'determined'; this.cutin = null; this.hitstop = 0; }
    }

    teleportBehind(f) {
      const o = this.opponentOf(f);
      if (!o) return;
      const side = Math.sign(f.x - o.x) || 1;
      const nx = this.clampX(o.x - side * 1.0);
      for (let i = 0; i < 6; i++) this.parts.push({ type: 'mirage', x: f.x + (Math.random() - 0.5) * 0.8, y: f.y + 0.9, vx: 0, vy: 0, life: 24, max: 24, J: f.J, facing: f.facing, f });
      f.x = nx; f.facing = o.x > nx ? 1 : -1;
    }

    // ---------- projectiles ----------
    spawnProjectile(f, mv) {
      const p = mv.proj, dir = f.facing, opp = this.opponentOf(f);
      // a projectile can carry its own hit properties (e.g. Hell Memories' fire burst)
      const pm = p.dmg != null ? Object.assign({}, mv, { dmg: p.dmg, kb: p.kb || mv.kb, hitstun: p.hitstun || mv.hitstun, knockdown: !!p.knockdown, burn: p.burn, hits: 1, last: null, don: false, shake: 5, hitstop: 12, launch: false, wallBounce: false }) : mv;
      const base = { team: f.team, owner: f, mv: pm, kind: p.kind, t: 0, life: p.life, hits: p.hits || 1, every: p.every || 0, hitCount: 0, hitList: new Map(), dead: false, dir,
        homing: p.homing || 0, grow: p.grow || 0, maxR: p.maxR || 0, explode: !!p.explode, tabasco: !!p.tabasco };
      if (p.lastKb) base.lastProps = { kb: p.lastKb, hitstun: p.lastHitstun || mv.hitstun, knockdown: true, hitstop: 14 };
      const add = (o) => this.proj.push(Object.assign({}, base, o));
      switch (p.kind) {
        case 'cloud': {
          for (const q of this.proj) if (q.owner === f && q.kind === 'cloud') q.dead = true;
          const tx = opp ? this.clampX(opp.x + opp.vx * 0.3) : f.x + dir * 2.5;
          add({ x: tx, y: p.y, vx: 0, vy: 0, r: 0.3, delay: p.delay, life: p.delay + 12 });
          break;
        }
        case 'zeus': {
          const tx = opp ? opp.x : f.x + dir * 2.5;
          p.spread.forEach((o, i) => add({ kind: 'cloud', big: true, x: this.clampX(tx + o), y: p.y + (i % 2) * 0.3, vx: 0, vy: 0, r: 0.34, delay: p.delay + i * p.stagger, life: p.delay + i * p.stagger + 12 }));
          break;
        }
        case 'roar': // shockwave centred on the (now giant) body
          add({ x: f.x, y: p.y, vx: 0, vy: 0, r: p.r, len: 0 });
          this.popText('ガオオッ!!', f.x, f.y + f.def.height + 1.6, '#ffffff', 1.6); this.shake(10); OP.Audio.sfx('don');
          break;
        default: {
          // shots are aimed down at someone small or crouching
          let y = p.y; if (opp && !opp.air && opp.J && !p.vy) y = Math.min(y, Math.max(0.4, opp.J.head[1] + opp.J.D.headR - 0.22));
          add({ x: f.x + dir * 0.7, y, vx: dir * p.vx, vy: p.vy || 0, r: p.r, len: p.len });
        }
      }
    }

    projBox(p) {
      switch (p.kind) {
        case 'cloud': return p.t >= p.delay && p.t < p.delay + 9 ? OP.cap(p.x, p.y, p.x, 0, p.big ? 0.42 : 0.3) : null;
        case 'slash': return OP.cap(p.x, p.y - p.len / 2, p.x + p.dir * 0.1, p.y + p.len / 2, p.r);
        case 'cyclone': return OP.cap(p.x, p.y - 0.55, p.x, p.y + 0.75, p.r);
        case 'hellfire': return OP.cap(p.x, 0.35, p.x, 1.7, p.r);
        case 'lance': case 'pellet': { const s = Math.hypot(p.vx, p.vy) || 1, ux = p.vx / s, uy = p.vy / s; return OP.cap(p.x - ux * p.len / 2, p.y - uy * p.len / 2, p.x + ux * p.len / 2, p.y + uy * p.len / 2, p.r); }
        case 'firebird': return OP.cap(p.x, p.y, p.x, p.y, p.r);
        case 'fireburst': return OP.cap(p.x, p.y - 0.35, p.x, p.y + 0.35, p.r);
        case 'roar': return OP.cap(p.x, p.y - 0.5, p.x, p.y + 0.5, p.r);
      }
      return null;
    }

    updateProjectiles() {
      for (const p of this.proj) {
        p.t++;
        if (p.kind === 'pellet') p.vy -= OP.G * OP.DT; // slingshot shots drop under gravity
        if (p.homing) { // heat-seeking: turn toward the opponent's chest at a limited rate
          const o = this.enemyTeam(p.owner).point;
          if (o && o.onScreen && o.alive) {
            const want = Math.atan2(o.y + o.def.height * 0.55 - p.y, o.x - p.x), cur = Math.atan2(p.vy, p.vx);
            let d = want - cur; while (d > Math.PI) d -= Math.PI * 2; while (d < -Math.PI) d += Math.PI * 2;
            if (Math.abs(d) > 2.4) d = Math.abs(d) * (p.vx >= 0 ? 1 : -1); // target behind: loop up and over, never dive into the deck
            const a = cur + clamp(d, -p.homing, p.homing), sp = Math.hypot(p.vx, p.vy);
            p.vx = Math.cos(a) * sp; p.vy = Math.sin(a) * sp;
            if (p.y < 0.5 && p.vy < 0) p.vy *= 0.3; // skim above the planks
          }
          if (p.t % 2 === 0) this.parts.push({ type: 'fire', x: p.x - p.vx * 0.03, y: p.y - p.vy * 0.03, vx: -p.vx * 0.2, vy: 0.5, life: 22, max: 22, s: 0.15 + Math.random() * 0.15 });
        }
        if (p.grow) { p.r = Math.min(p.maxR, p.r + p.grow); if (p.kind === 'fireburst' && p.t % 2 === 0) for (let i = 0; i < 3; i++) this.parts.push({ type: 'fire', x: p.x + (Math.random() - 0.5) * p.r * 1.6, y: p.y + (Math.random() - 0.5) * p.r * 1.6, vx: p.vx * 0.4, vy: 1 + Math.random(), life: 20, max: 20, s: 0.15 + Math.random() * 0.2 }); }
        p.x += p.vx * OP.DT; p.y += p.vy * OP.DT;
        if (p.kind === 'cloud' && p.t === p.delay) {
          OP.Audio.sfx('thunder'); this.shake(p.big ? 6 : 4); this.flash = 3;
          for (let i = 0; i < 8; i++) this.parts.push({ type: 'spark', kind: 'bolt', x: p.x + (Math.random() - 0.5) * 0.6, y: 0.05, vx: (Math.random() - 0.5) * 4, vy: Math.random() * 4, life: 16, max: 16, s: 0.7 });
        }
        if (p.kind === 'hellfire' && p.t % 2 === 0) this.parts.push({ type: 'fire', x: p.x + (Math.random() - 0.5) * 0.8, y: Math.random() * 1.8, vx: p.vx * 0.3, vy: 1 + Math.random() * 2, life: 26, max: 26, s: 0.25 + Math.random() * 0.25 });
        if (--p.life <= 0 || Math.abs(p.x) > OP.STAGE_HALF + 1 || p.y < -0.5 || p.y > 12) p.dead = true;
      }
      // clashes between opposing projectiles
      for (let i = 0; i < this.proj.length; i++) for (let j = i + 1; j < this.proj.length; j++) {
        const a = this.proj[i], b = this.proj[j];
        if (a.team === b.team || a.dead || b.dead) continue;
        const ca = this.projBox(a), cb = this.projBox(b);
        if (ca && cb && OP.capsHit(ca, cb)) {
          a.hits--; b.hits--; if (a.hits <= a.hitCount) a.dead = true; if (b.hits <= b.hitCount) b.dead = true;
          this.spark((a.x + b.x) / 2, (a.y + b.y) / 2, 'block', 1.3); OP.Audio.sfx('clang');
        }
      }
      for (const p of this.proj) {
        if (p.dead) continue;
        const box = this.projBox(p);
        if (!box) continue;
        for (const def of this.enemyTeam(p.owner).members) {
          if (!def.onScreen || !def.alive) continue;
          const last = p.hitList.get(def);
          if (last != null && (p.hits <= 1 || p.t - last < p.every)) continue;
          if (p.hitCount >= p.hits) break;
          const c = bestContact([box], def.hurtBoxes());
          if (!c) continue;
          this.resolveHit(p.owner, def, p.mv, c, p);
          if (p.explode) { this.spark(c.x, c.y, 'fire', 2); this.ring(c.x, c.y, '#ffb347'); this.shake(5, Math.sign(p.vx), 0.3); }
          if (p.tabasco && def.state === 'hitstun') { def.setExpr('ko', 40); this.popText('HOT!!', def.x, def.y + def.def.height + 0.3, '#ff5a3d', 0.8); }
          if (p.hitCount >= p.hits && p.kind !== 'cloud' && p.kind !== 'fireburst') p.dead = true;
        }
      }
      this.proj = this.proj.filter((p) => !p.dead);
    }

    // ---------- camera ----------
    // World-space box around everything that matters on screen: heads, hands, feet and
    // weapon tips of every active fighter (not just their origins).
    actionBox() {
      let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
      const add = (p, r = 0) => { x0 = Math.min(x0, p[0] - r); x1 = Math.max(x1, p[0] + r); y0 = Math.min(y0, p[1] - r); y1 = Math.max(y1, p[1] + r); };
      for (const f of this.fighters) {
        if (!(f.role === 'point' || f.role === 'assist' || f.state === 'tagin') || f.state === 'tagout' || !f.J || Math.abs(f.x) > 20) continue;
        const J = f.J, P = J.P;
        add(f.toWorld(J.head), J.D.headR * 1.6); // hair and hat
        for (const k of ['haF', 'haB', 'ftF', 'ftB', 'hip']) add(f.toWorld(J[k]), 0.1 * (k[0] === 'h' ? f.fistScale : 1));
        const tip = (h, deg, len) => { const d = OP.limbDir(deg); return f.toWorld([h[0] + d[0] * len, h[1] + d[1] * len]); };
        if (f.flags.swordsOut) { add(tip(J.haF, P.swF ?? P.aF2 + 70, 0.85)); add(tip(J.haB, P.swB ?? P.aB2 + 70, 0.85)); }
        if (P.staff != null && f.def.weapon) add(tip(J['ha' + (f.def.staffHand || 'F')], P.staff, 0.62));
      }
      if (x0 === Infinity) return null;
      return { x0, x1, y0: Math.max(0, y0), y1 };
    }

    // The fight camera that frames the action box: fit width AND height, keep the deck
    // on its line when there's room, never show past the ship's ends.
    fightCam() {
      const box = this.actionBox(), c = this.cam;
      if (!box) return { x: 0, y: 0, zoom: 175, fit: 175 };
      const band = c.gy - CAM_TOP;          // usable pixels between the HUD and the deck line
      const w = box.x1 - box.x0 + CAM_MARGIN_X * 2, h = box.y1 - box.y0 + CAM_MARGIN_TOP;
      const fit = Math.min(W / w, band / h); // largest zoom that still shows everything
      const zoom = clamp(fit, CAM_ZMIN, CAM_ZMAX);
      const vis = band / zoom, mid = (box.y0 + box.y1 + CAM_MARGIN_TOP) / 2;
      const y = Math.max(box.y0, mid - vis / 2); // deck stays put unless the action is taller than the view
      const half = W / 2 / zoom;
      let x = clamp((box.x0 + box.x1) / 2, -OP.STAGE_HALF - 0.6 + half, OP.STAGE_HALF + 0.6 - half);
      // on a phone the buttons lie over the right side: keep the fighters to the left of them as far as the picture allows
      if (OP.thumbs) x += clamp(box.x0 - CAM_MARGIN_X * 0.55 - (x - half), 0, 0.085 * W / zoom);
      return { x, y, zoom, fit, box };
    }

    updateCamera() {
      const c = this.cam;
      if (c.z0) c.zoom = c.z0;                       // without the kick of the last blow
      const T = this.fightCam(); c.fit = T.fit;
      let tx = T.x, ty = T.y, tz = T.zoom;
      if (this.phase === 'intro') { const k = clamp(this.phaseT / 170, 0, 1); tz = Math.min(T.fit, lerp(W / 5.2, tz, OP.ease.inOutSine(k))); }
      // KO: slow-motion push-in on the loser's face
      if (this.koCam) {
        const f = this.koCam.f; this.koCam.t++;
        const h = f.toWorld(f.J.head);
        const k = clamp(this.koCam.t / 40, 0, 1) * (this.koCam.t > 150 ? clamp(1 - (this.koCam.t - 150) / 40, 0, 1) : 1);
        const z = tz * 2.2;
        tx = lerp(tx, h[0], k); ty = lerp(ty, Math.max(0, h[1] - (c.gy - H * 0.5) / z), k); tz = lerp(tz, z, k);
        if (k > 0) { c.x = lerp(c.x, tx, 0.2); c.y = lerp(c.y, ty, 0.2); c.zoom = lerp(c.zoom, tz, 0.2); this.applyShake(); return; }
      }
      if (this.cutin) {
        // Fly from where the camera was into the face, then back out landing exactly on the
        // fight camera on the last frozen frame — nothing is left zoomed in when play resumes.
        const ci = this.cutin, f = ci.f;
        const h = f.toWorld(f.J.head);
        const zin = ci.hyper ? 1.0 : 0.62; // fraction of screen height the face fills
        const z = (H * zin) / (f.J.D.headR * 2 * 2.1);
        const inT = ci.hyper ? 14 : 8, outT = ci.hyper ? 12 : 7;
        const out = ci.t > ci.dur - outT;
        const k = !out ? OP.ease.outCubic(clamp(ci.t / inT, 0, 1)) : 1 - OP.ease.inCubic(clamp((ci.t - (ci.dur - outT)) / (outT - 1), 0, 1));
        const base = out ? { x: tx, y: ty, zoom: tz } : ci.from;
        const fx = h[0] + f.facing * f.J.D.headR * (ci.hyper ? 0.6 : 0.9);
        const fy = h[1] - (c.gy - H * (ci.hyper ? 0.52 : 0.46)) / z;
        c.x = lerp(base.x, fx, k); c.y = lerp(base.y, fy, k); c.zoom = Math.exp(lerp(Math.log(base.zoom), Math.log(z), k));
        this.applyShake();
        return;
      }
      // zoom out quickly so action never outruns the camera; zoom back in gently
      c.zoom = lerp(c.zoom, tz, tz < c.zoom ? 0.3 : 0.07);
      c.x = lerp(c.x, tx, 0.2); c.y = lerp(c.y, ty, ty > c.y ? 0.25 : 0.15);
      // hard guarantee: whatever the smoothing did, the whole action box stays in view
      if (T.box) {
        c.zoom = Math.min(c.zoom, Math.max(T.fit, CAM_ZMIN));
        const half = W / 2 / c.zoom, band = (c.gy - CAM_TOP) / c.zoom;
        const lo = T.box.x0 - CAM_MARGIN_X * 0.5, hi = T.box.x1 + CAM_MARGIN_X * 0.5;
        if (lo < c.x - half) c.x = lo + half;
        if (hi > c.x + half) c.x = hi - half;
        if (T.box.y1 + CAM_MARGIN_TOP * 0.5 > c.y + band) c.y = T.box.y1 + CAM_MARGIN_TOP * 0.5 - band;
        if (T.box.y0 < c.y) c.y = T.box.y0;
      }
      this.applyShake();
    }

    // A kick to the camera: it is knocked along (dx, dy) and springs back. Without a direction it jolts down.
    shake(mag, dx, dy) {
      const c = this.cam; if (dx == null) { dx = Math.random() - 0.5; dy = -1; }
      const l = Math.hypot(dx, dy) || 1, v = mag * 62;
      c.kvx += (dx / l) * v; c.kvy += (dy / l) * v;
    }
    applyShake() {
      const c = this.cam;
      for (const k of ['x', 'y']) {
        const v = 'kv' + k, p = 's' + k;
        c[v] += (-2600 * c[p] - 22 * c[v]) * OP.DT; c[p] = clamp(c[p] + c[v] * OP.DT, -46, 46);
        if (Math.abs(c[p]) < 0.05 && Math.abs(c[v]) < 2) c[p] = c[v] = 0;
      }
      c.kroll += (-900 * c.roll - 16 * c.kroll) * OP.DT; c.roll = clamp(c.roll + c.kroll * OP.DT, -3, 3);
      if (Math.abs(c.roll) < 0.01 && Math.abs(c.kroll) < 0.3) c.roll = c.kroll = 0;
      // a heavy blow kicks the camera in for an instant, never so far that something leaves the picture
      c.z0 = c.zoom; if (this.cutin) c.punch = 0;
      if (c.punch > 0.002) { c.zoom = Math.max(c.zoom, Math.min(c.zoom * (1 + c.punch), Math.max(CAM_ZMIN, c.fit || CAM_ZMIN))); c.punch *= 0.84; } else c.punch = 0;
      // the big moments swing the place around the fighters
      let y = 0; const w = this.teams[0].point, big = (f) => f.move && f.state === 'attack' && f.move.kind === 'hyper';
      if (this.koCam) y = 0.2 * (this.koCam.f.facing || 1);
      else if (this.cutin) y = (this.cutin.hyper ? 0.34 : 0.12) * this.cutin.f.facing;
      else if (this.phase === 'intro') y = 0.3 * (1 - OP.ease.inOutSine(clamp(this.phaseT / 150, 0, 1)));
      else { const h = this.fighters.find(big); if (h) y = -0.2 * h.facing; else if (w && w.state === 'win') y = 0.14; }
      c.yaw += (y - c.yaw) * (this.cutin ? 0.14 : 0.055); if (Math.abs(c.yaw) < 0.0005) c.yaw = 0;
    }
  }

  // Where a blow lands: the head or the body counts before an arm held out in front of it.
  function bestContact(boxes, hurts) {
    let best = null, bv = Infinity;
    for (const b of boxes) for (const hu of hurts) {
      const c = OP.capsHit(b, hu); if (!c) continue;
      const v = (hu.tag === 'head' || hu.tag === 'torso' ? 0 : hu.tag === 'leg' ? 1 : 2) + c.d2;
      if (v < bv) { bv = v; best = c; best.tag = hu.tag; }
    }
    return best;
  }

  // Linear interpolation along [{f, x, y}] keyframes.
  function samplePath(keys, t) {
    if (t <= keys[0].f) return keys[0];
    for (let i = 1; i < keys.length; i++) if (t <= keys[i].f) { const a = keys[i - 1], b = keys[i], k = OP.ease.inOutSine((t - a.f) / Math.max(1, b.f - a.f)); return { x: lerp(a.x, b.x, k), y: lerp(a.y, b.y, k) }; }
    return keys[keys.length - 1];
  }

  OP.Match = Match;
})(window.OP);
