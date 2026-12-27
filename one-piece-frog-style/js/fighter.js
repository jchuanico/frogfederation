/* One Piece Frog Style — a single fighter: state machine, body physics, pose and boxes.
 *
 * States: idle walk run crouch guard jumpsquat air land dash attack | recoil (blows met) blockstun
 * hitstun (react: high body low crouch crumple dizzy, or tumbling through the air) wall (stuck to
 * the end of the stage) knockdown tech (rolling to his feet) getup ko | throw thrown | tagin tagout
 * assistIn intro win. */
'use strict';
(function (OP) {
  const { DT, GF, clamp, approach, limbDir, rnd, wrapDeg } = OP;
  const Dr = OP.Draw, PZ = OP.Poses, Body = OP.Body;

  // Rubber limb spring: ω ≈ 30 rad/s — a 3 m Pistol reaches full length in ~3 frames.
  const SPRING_K = 900, ZETA_OUT = 0.5, ZETA_BACK = 0.3;
  const DRAG = 0.5 * OP.AIR_RHO * 1.0 * 0.5; // ½ρ·Cd·A with A ≈ 0.5 m² for a tumbling body
  // How hard the deck holds each state back, m/s²: planted feet stop at once, a body slides.
  const GRIP = { idle: 34, walk: 40, run: 40, crouch: 34, guard: 34, land: 30, jumpsquat: 10, attack: 15, recoil: 13, throw: 60, win: 30, intro: 30, getup: 30 };
  const WALK = 1.28, RUN = 0.86;             // walking speed-up; running speed as a share of the dash
  const LIFT = 1.2;                          // the move data was written for 9.81 m/s²; the higher gravity needs more push
  const TECH_WINDOW = 12;                    // frames around touching the deck in which a button rolls him back up

  // What is left of the previous pose after each frame (see body.js): blows start fast, a body goes down fast.
  const BLEND = { attack: 0.56, hitstun: 0.5, blockstun: 0.5, recoil: 0.5, knockdown: 0.6, ko: 0.6, wall: 0.35, throw: 0.6, thrown: 0.6, dash: 0.6, jumpsquat: 0.6, tech: 0.55, land: 0.66, getup: 0.8, idle: 0.78, walk: 0.76, win: 0.86, tagin: 0.5 };
  // How much of the springs shows: a blow must land where it was aimed, a loose body flops.
  const SWAY = { attack: 0.22, throw: 0.15, thrown: 0.6, hitstun: 1, ko: 1, knockdown: 0.6, tech: 0, wall: 0.5, intro: 0.4, win: 0.4 };

  class Fighter {
    constructor(def, palIdx, team, slot) {
      this.def = def;
      this.pal = def.pal[palIdx % def.pal.length];
      this.palIdx = palIdx;
      this.team = team;
      this.slot = slot;
      this.maxHp = def.hp;
      this.hp = def.hp;
      this.red = 0;          // recoverable ("red") health, regenerates while tagged out
      this.role = 'bench';
      this.flags = Object.assign({}, def.flags);
      this.t = (rnd() * 1000) | 0;
      this.reset(0, 1);
    }

    reset(x, facing) {
      if (this.def.baseDef) this.def = this.def.baseDef; // Chopper shrinks back when he leaves the screen
      Object.assign(this, {
        x, y: 0, vx: 0, vy: 0, facing, air: false, state: 'idle', st: 0,
        move: null, mt: 0, hitstun: 0, blockstun: 0, invuln: 0, airJumps: this.def.airJumps,
        stretch: { aF: 0, aB: 0, lF: 0, lB: 0 }, stretchV: { aF: 0, aB: 0, lF: 0, lB: 0 },
        fistScale: 1, expr: 'neutral', exprT: 0, blink: false, blinkT: 120 + rnd() * 180,
        trail: [], hitList: new Map(), connected: false, hitCount: 0, kd: false, groundBounce: false, wallBounce: false,
        lowHit: false, superJ: false, flipT: 0, dashDir: 0, walkPh: 0, counterArmed: false, alpha: 1, flashT: 0, lastTrail: 0,
        comboTaken: 0, motionBonus: false, fire: false, burn: 0, formHits: 0, bladeTrail: [],
        stop: 0, stopMax: 1, shakeAmp: 0, juggle: 0, limp: false, techAt: -1, react: 'body', hardKD: false, wallUsed: false,
        rot: 0, rotV: 0, faceDown: false, rollDir: 0, guardP: 100, guardHold: 0, chain: 0, aimDeg: 0, floatT: 0, chasing: false,
        body: Body.make(), breaker: this.breaker || 0, wakeRoll: 0, clashT: 0,
      });
      this.flags = Object.assign({}, this.def.flags, { bandana: this.flags && this.flags.bandana });
      this.buildPose();
    }

    get D() { return Dr.dims(this.def); }
    get alive() { return this.hp > 0; }
    get onScreen() { return this.role !== 'bench'; }
    get grounded() { return !this.air; }
    get crouching() { return this.state === 'crouch' || (this.state === 'blockstun' && this.crouchBlock) || (this.state === 'attack' && this.move && (this.move.key === 'cL' || this.move.key === 'cH')); }

    actionable() {
      const s = this.state;
      return s === 'idle' || s === 'walk' || s === 'run' || s === 'crouch' || s === 'air' || s === 'guard' || (s === 'dash' && this.st > 4) || (s === 'land' && this.st > 2);
    }
    // Knocked about: hits now belong to the same combo.
    get helpless() { return this.state === 'hitstun' || this.state === 'wall' || this.state === 'thrown' || (this.state === 'knockdown' && this.air); }

    // Play one of this character's recorded voice lines (quote, win, tag, sN…X, kiai1/2, hurt1/2, ko).
    say(key, o) { return OP.Audio.voice(this.def.id, key, o); }
    setExpr(e, t) { this.expr = e; this.exprT = t || 0; }

    // ---------- moves ----------
    startMove(key, m, bonus) {
      // Chopper: in Heavy/Monster Point his neutral special becomes Heavy Gong; no Monster Point while already a monster
      if (this.def.form && this.def.form !== 'brain') { if (key === 'sN') key = 'sN2'; if (key === 'X' && this.def.form === 'monster') return false; }
      const mv = this.def.moves[key];
      if (!mv) return false;
      if (this.air && !mv.air) return false;
      if (!this.air && mv.air && !mv.ground) return false;
      if (mv.kind === 'hyper') { if (this.team.meter < 1000) return false; this.team.meter -= 1000; }
      this.state = 'attack'; this.move = mv; this.mt = 0; this.st = 0;
      this.moveId = (this.moveId || 0) + 1; this.hitList.clear(); this.connected = false; this.hitCount = 0; this.motionBonus = !!bonus;
      this.counterArmed = !!mv.counter;
      this.fire = !!mv.fire;
      m.note('move', this, key);
      if (mv.kind !== 'normal' && this.def.id === 'zoro') this.flags.bandana = true; // getting serious
      // a running start is carried into the blow
      if (!this.air) this.vx = Math.max(0, this.vx * this.facing) * 0.62 * this.facing;
      this.chain = (key === 'L' || key === 'jL') ? this.chain + 1 : key === 'H' && this.chain > 0 ? 3 : 0;
      this.aimDeg = 0;
      this.setExpr(mv.expr || 'determined');
      if (mv.kind !== 'normal') m.onSpecial(this, mv);
      else if ((key === 'H' || key === 'cH' || key === 'jH') && rnd() < 0.4) this.say(rnd() < 0.5 ? 'kiai1' : 'kiai2'); // effort shout
      return true;
    }

    // Per-frame move scripting that happens before physics.
    moveEvents(m) {
      const mv = this.move, t = this.mt;
      if (mv.vel) for (const v of mv.vel) {
        if (t >= v.from && t < v.to) {
          if (v.impulse) { if (t === v.from) { if (v.vx != null) this.vx = v.vx * this.facing; if (v.vy != null) this.vy = v.vy * LIFT; this.air = this.vy > 0 || this.air; } }
          else { if (v.vx != null) this.vx = v.vx * this.facing; if (v.vy != null) { this.vy = v.vy; this.air = true; } }
        } else if (t === v.to && !v.impulse && !this.air) this.vx *= 0.3;
      }
      // normal blows on the ground are thrown with a step behind them
      const o = this._opp;
      if (mv.step && !this.air && t === Math.max(1, mv.startup - 5)) {
        // following up on someone he has just hit, he goes after him
        const gap = o && o.state === 'hitstun' && !o.air ? (o.x - this.x) * this.facing - 0.62 : 0;
        this.vx = Math.max(this.vx * this.facing, gap > 0 ? clamp(Math.sqrt(30 * gap), mv.step, 6.4) : mv.step) * this.facing;
      }
      if (t === Math.max(1, mv.startup - 4)) this.aimDeg = o ? Body.aimDrop(this, mv, o) : 0;
      if (t === Math.max(0, mv.startup - 3) && mv.sfx) OP.Audio.sfx(mv.sfx);
      if (mv.proj && t === mv.proj.at) m.spawnProjectile(this, mv);
      if (mv.teleport === t) m.teleportBehind(this);
      if (mv.transform && t === mv.transform.at) this.setForm(mv.transform.form, m);
      if (mv.sheathe && t === mv.sheathe && this.connected) OP.Audio.sfx('sheathe');
      if (mv.fist) this.fistScale = t >= mv.startup - 6 && t < mv.startup + mv.active + 10 ? approach(this.fistScale, mv.fist, 1.2) : approach(this.fistScale, 1, 0.8);
      this.flags.bladeGlow = mv.glow && t < mv.startup + mv.active ? 1 : 0;
      if (mv.teleport) this.alpha = t < mv.teleport ? clamp(1 - (t - 3) / 9, 0.08, 1) : clamp((t - mv.teleport) / 10, 0.08, 1);
    }

    // Chopper's Rumble Ball forms: swap to the form's body (height, mass, hit/hurtbox scale, damage).
    setForm(form, m) {
      const d = OP.ChopperForms && OP.ChopperForms[form];
      if (!d || d === this.def) return;
      const grow = d.height > this.def.height;
      this.def = d; this.formHits = 0;
      this.buildPose();
      if (m) m.transformFx(this, grow);
    }

    advanceMove(m) {
      const mv = this.move;
      this.mt++;
      if (this.mt >= mv.total) this.endMove(m);
    }

    endMove(m) {
      const was = this.move;
      this.move = null; this.fistScale = 1; this.fire = false; this.flags.bladeGlow = 0; this.alpha = 1; this.counterArmed = false;
      if (this.role === 'assist') { this.leave(m); return; }
      if (this.air) this.state = 'air';
      else this.state = 'idle';
      this.st = 0; if (!was || (was.key !== 'L' && was.key !== 'jL')) this.chain = 0;
      if (was && was.key === 'X') this.setExpr('smug', 60);
    }

    // Leave the screen (end of assist or tag out).
    leave(m) {
      this.state = 'tagout'; this.st = 0; this.move = null; this.air = true;
      this.vx = -this.facing * 9; this.vy = 11; this.invuln = 0; this.rot = 0;
    }

    // ---------- input → actions ----------
    think(pad, m) {
      this.t++;
      if (this.exprT > 0 && --this.exprT === 0) this.expr = 'neutral';
      if (--this.blinkT <= 0) { this.blink = !this.blink; this.blinkT = this.blink ? 6 : 120 + rnd() * 200; }
      if (this.invuln > 0) this.invuln--;
      if (this.clashT > 0) this.clashT--;
      if (this.breaker > 0) this.breaker--;
      if (this.guardHold > 0) this.guardHold--; else if (this.guardP < 100) this.guardP = Math.min(100, this.guardP + 0.4);
      this.st++;
      const opp = m.opponentOf(this);

      switch (this.state) {
        case 'attack': if (this.move) this.moveEvents(m); break;
        case 'hitstun':
          if (this.hitstun > 0) this.hitstun--;
          if (pad && this.breaker === 0 && this.team.meter >= 1000 && this.comboTaken >= 2 && (pad.pressed('X') || (pad.pressed('L') && pad.pressed('H')))) { pad.consume('X'); pad.consume('L'); pad.consume('H'); m.breakFree(this); break; }
          if (this.hitstun <= 0) {
            if (this.air) { // still falling: a button or a direction flips him back onto his feet
              if (!this.limp) { this.limp = true; this.techAt = m.techPlan(this, 'air'); }
              if (this.wantsUp(pad, m)) this.airTech(pad, m);
            } else if (this.react === 'crumple') { this.fall(); }
            else { this.state = 'idle'; this.st = 0; this.comboTaken = 0; this.juggle = 0; }
          }
          break;
        case 'wall': if (this.st >= 16) { this.state = 'hitstun'; this.hitstun = 14; this.limp = false; this.air = true; this.vy = 0; this.vx = -this.wallSide * 1.1; this.st = 0; } break;
        case 'blockstun': if (--this.blockstun <= 0) { this.state = this.air ? 'air' : 'idle'; this.st = 0; } break;
        case 'recoil':
          // blows met: whoever thinks first can follow up at once
          if (pad && this.st > 5 && (pad.pressed('S') || pad.pressed('X') || pad.pressed('H') || pad.pressed('L') || pad.dashDir)) { this.state = this.air ? 'air' : 'idle'; this.st = 6; break; }
          if (this.st >= 20) { this.state = this.air ? 'air' : 'idle'; this.st = 0; }
          break;
        case 'jumpsquat': // up a moment before the special button still means the upward special
          if (pad && pad.pressed('S')) { pad.consume('S'); if (this.startMove('sU', m)) break; }
          if (this.st >= 3) this.doJump(pad, m); break;
        case 'land': if (this.st >= 5) { this.state = 'idle'; this.st = 0; } break;
        case 'dash':
          if (this.dashDir < 0) this.invuln = this.st < 9 ? 1 : 0; // the hop back slips past a blow
          if (this.st >= 16) { this.state = 'idle'; this.st = 0; }
          break;
        case 'knockdown':
          this.invuln = 2;
          if (this.air) break;
          if (!this.hardKD && this.st <= TECH_WINDOW - 4 && this.wantsUp(pad, m)) { this.roll(pad, m); break; }
          if (this.st >= (this.hardKD ? 34 : 24)) {
            const d = pad ? pad.fwd(1) : 0;
            if (d && !this.hardKD) this.roll(pad, m); else { this.state = 'getup'; this.st = 0; this.setExpr('grit', 30); }
          }
          break;
        case 'getup': this.invuln = 5; if (this.st >= 18) { this.state = 'idle'; this.st = 0; this.comboTaken = 0; this.juggle = 0; } break;
        case 'tech': this.invuln = 4; this.rot = this.rollDir * this.facing * 360 * OP.ease.inOutSine(clamp(this.st / 18, 0, 1)); if (this.st >= 20) { this.state = 'idle'; this.st = 0; this.rot = 0; this.comboTaken = 0; this.juggle = 0; } break;
        case 'tagout': if (this.st > 50) { this.role = 'bench'; this.state = 'idle'; this.x = -99; } break;
        case 'throw': this.throwT++; m.updateThrow(this); break;
        case 'thrown': this.throwT++; break;
      }
      if (this.flipT > 0 && this.state !== 'tech') { this.flipT--; this.rot = this.flipT > 0 ? (1 - OP.ease.inOutSine(this.flipT / 18)) * 360 * (this.flipDir || 1) : 0; }
      if (this.role === 'point' && pad && this.actionable()) this.handleInput(pad, m, opp);
      // auto-face the opponent when on the ground and free
      if (opp && (this.state === 'idle' || this.state === 'walk' || this.state === 'run' || this.state === 'crouch' || this.state === 'guard' || this.state === 'land' || this.state === 'jumpsquat')) {
        const dx = opp.x - this.x;
        if (Math.abs(dx) > 0.05) this.facing = dx > 0 ? 1 : -1;
      }
    }

    // Does he pick himself up now? A press for players (automatic with the easy helper), a planned moment for the CPU.
    wantsUp(pad, m) {
      if (this.role !== 'point' || !this.alive) return false;
      if (this.team.ai) return this.techAt >= 0 && --this.techAt < 0;
      if (!pad) return false;
      if (m.helper(this.team) && this.st > 5) return true;
      return pad.pressed('L') || pad.pressed('H') || pad.pressed('S') || pad.edge('up');
    }
    airTech(pad, m) {
      const d = pad ? pad.fwd(1) : 0;
      this.state = 'air'; this.st = 0; this.invuln = 14; this.limp = false; this.comboTaken = 0; this.juggle = 0; this.rotV = 0; this.wallUsed = false;
      this.vy = Math.max(this.vy, 4.6); this.vx = d ? d * 3.2 : this.vx * 0.3;
      this.flipT = 18; this.flipDir = d && d === this.facing ? 1 : -1; this.setExpr('grit', 30); m.stats.techs++; m.note('tech', this);
      if (pad) for (const b of ['L', 'H', 'S']) pad.consume(b);
      OP.Audio.sfx('jump'); m.ring(this.x, this.y + 0.9, '#bfe8ff');
    }
    roll(pad, m) {
      const d = pad ? pad.fwd(1) : 0;
      this.state = 'tech'; this.st = 0; m.stats.techs++; m.note('tech', this); this.rollDir = d || -this.facing; this.vx = this.rollDir * 6.2; this.invuln = 4; this.hardKD = false;
      this.setExpr('grit', 30); if (pad) for (const b of ['L', 'H', 'S']) pad.consume(b);
      OP.Audio.sfx('dash'); m.dust(this.x, 0, 0.8);
    }
    // Drop to the deck from standing (after a crumple).
    fall() { this.state = 'knockdown'; this.st = 6; this.hardKD = true; this.faceDown = true; this.hitstun = 0; }

    handleInput(pad, m, opp) {
      const f = this.facing;
      const fwd = pad.fwd(f), dn = pad.held('down'), up = pad.held('up');
      // Hyper: dedicated button or Light+Heavy together
      if ((pad.pressed('X') || (pad.pressed('L') && pad.pressed('H'))) && this.team.meter >= 1000) {
        pad.consume('X'); pad.consume('L'); pad.consume('H');
        if (this.startMove('X', m)) return;
      }
      if (pad.pressed('S')) {
        pad.consume('S');
        let key = 'sN', bonus = false;
        if (pad.motion([6, 2, 3], f)) { key = 'sU'; bonus = true; }
        else if (pad.motion([2, 3, 6], f)) { key = 'sF'; bonus = true; }
        else if (pad.motion([2, 1, 4], f)) { key = 'sD'; bonus = true; }
        else if (up) key = 'sU'; else if (dn) key = 'sD'; else if (fwd > 0) key = 'sF';
        if (this.startMove(key, m, bonus)) return;
      }
      // forward + H next to a grounded opponent = throw (otherwise it's a normal heavy)
      if (pad.pressed('H') && !this.air && fwd > 0 && !dn && m.tryThrow(this)) { pad.consume('H'); return; }
      if (pad.pressed('H')) { pad.consume('H'); if (this.startMove(this.air ? 'jH' : dn ? 'cH' : 'H', m)) return; }
      if (pad.pressed('L')) { pad.consume('L'); this.chain = 0; if (this.startMove(this.air ? 'jL' : dn ? 'cL' : 'L', m)) return; }

      if (this.air) {
        // Sanji-style double jump
        if (pad.edge('up') && this.airJumps > 0 && this.st > 4) {
          this.airJumps--; this.vy = Math.sqrt(2 * GF * this.def.jumpH * 0.8); this.vx = fwd * 3.6 * this.facing * (fwd ? 1 : 0);
          this.flipT = 18; this.flipDir = fwd < 0 ? -1 : 1; this.body.sq.v += 1.6; OP.Audio.sfx('jump'); m.dust(this.x, this.y, 0.6);
        } else if (!this.chasing && pad.fwd(1)) this.vx = clamp(this.vx + pad.fwd(1) * 5 * DT, -Math.max(3.4, Math.abs(this.vx)), Math.max(3.4, Math.abs(this.vx))); // a little steering
        return;
      }
      if (pad.dashDir) { this.state = 'dash'; this.st = 0; this.dashDir = pad.dashDir * f; this.vx = pad.dashDir * this.def.dash * (this.dashDir > 0 ? 1.12 : 0.95); OP.Audio.sfx('dash'); m.note('dash', this, this.dashDir); m.dust(this.x, 0, 0.8); return; }
      if (up) { this.leap = this.state === 'run' || (this.state === 'dash' && this.dashDir > 0); this.state = 'jumpsquat'; this.st = 0; this.superJ = pad.superJump(); this.jumpFwd = fwd; return; }
      if (this.state === 'dash') { if (this.dashDir > 0 && this.st >= 9 && fwd > 0) { this.state = 'run'; this.st = 0; } return; }
      const threatened = fwd < 0 && m.threatNear(this);
      if (dn) { this.state = 'crouch'; this.guardPose = threatened; return; }
      if (threatened) { this.state = 'guard'; return; }
      if (fwd > 0 && (this.state === 'run' || pad.cur.run)) { if (this.state !== 'run') { this.state = 'run'; this.st = 0; m.dust(this.x, 0, 0.5); } return; }
      if (fwd) { this.state = 'walk'; this.walkDir = fwd * f; return; }
      if (this.state !== 'idle') { this.state = 'idle'; this.st = 0; }
    }

    doJump(pad, m) {
      const h = this.def.jumpH * (this.superJ ? 1.7 : 1);
      this.vy = Math.sqrt(2 * GF * h); // v = √(2gh)
      const fwd = pad ? pad.fwd(this.facing) : this.jumpFwd;
      this.vx = (fwd > 0 ? (this.leap ? 6 : 4.1) : fwd < 0 ? -3.4 : this.leap ? 3 : 0) * this.facing;
      this.air = true; this.state = 'air'; this.st = 0; this.airJumps = this.def.airJumps; this.chasing = false;
      this.body.sq.v += 2.2;
      OP.Audio.sfx('jump'); if (m) m.note('jump', this); if (m) m.dust(this.x, 0, this.leap ? 0.8 : 0.5);
    }

    // Leap after someone he just launched, aimed so that both meet near the top.
    chase(m) {
      const o = this._opp, T = 0.3; // seconds until they meet
      this.move = null; this.superJ = true; this.leap = false; this.doJump(null, m); this.chasing = true;
      if (o && o.air) {
        const G = m.rules.gravity * GF, g = G * 0.92 * (1 + 0.055 * o.juggle), oy = o.y + o.vy * T - 0.5 * g * T * T, ox = o.x + o.vx * T - this.facing * 0.55;
        this.vy = clamp((oy + 0.1 - this.y + 0.5 * G * T * T) / T, 6.5, 13.5);
        this.vx = clamp((ox - this.x) / T, -2, 9);
      } else this.vx = 2.4 * this.facing;
      m.ring(this.x, 0.2, '#ffffff');
    }

    // What a connected blow may turn into: light → heavy → special → hyper, launcher → chase.
    tryCancel(pad, m) {
      const mv = this.move;
      if (!mv || !this.connected || this.role !== 'point' || !pad) return;
      if (this.mt < mv.startup) return;
      const k = mv.key, f = this.facing, o = this._opp, hit = o && o.helpless;
      if (k === 'cH' && hit && !this.air && this.mt >= mv.startup + 1 && (pad.held('up') || pad.pressed('H') || pad.pressed('L'))) { pad.consume('H'); pad.consume('L'); this.chase(m); return; }
      const rank = mv.kind === 'hyper' ? 3 : mv.kind === 'special' ? 2 : (k === 'L' || k === 'cL' || k === 'jL') ? 0 : 1;
      if (rank < 3 && (pad.pressed('X') || (pad.pressed('L') && pad.pressed('H'))) && this.team.meter >= 1000) {
        pad.consume('X'); pad.consume('L'); pad.consume('H'); this.air = this.y > 0.01; this.startMove('X', m); return;
      }
      if (rank < 2 && pad.pressed('S')) {
        let key = 'sN';
        if (pad.motion([6, 2, 3], f) || pad.held('up')) key = 'sU'; else if (pad.motion([2, 3, 6], f) || pad.fwd(f) > 0) key = 'sF'; else if (pad.motion([2, 1, 4], f) || pad.held('down')) key = 'sD';
        const t = this.def.moves[key];
        if (t && (!this.air || t.air)) { pad.consume('S'); this.startMove(key, m); return; }
      }
      if (rank === 0 && pad.pressed('H')) {
        const key = this.air ? 'jH' : pad.held('down') ? 'cH' : 'H'; pad.consume('H'); this.startMove(key, m); return;
      }
      if (k === 'H' && pad.pressed('H') && pad.held('down') && !this.air) { pad.consume('H'); this.startMove('cH', m); return; } // heavy → launcher
      // Tapping Light alone goes a long way: light, light, heavy, special (and a hyper with the helper on).
      if (!pad.pressed('L') || this.mt < mv.startup + 2) return;
      if (rank === 0) {
        pad.consume('L');
        const third = this.chain >= 2 && !pad.held('down');
        this.startMove(this.air ? (third ? 'jH' : 'jL') : third ? 'H' : pad.held('down') ? 'cL' : 'L', m);
      } else if (rank === 1 && this.chain >= 3 && !this.air) { pad.consume('L'); this.startMove('sF', m); }
      else if (rank === 2 && this.team.meter >= 1000 && m.helper(this.team) && hit && this.hitCount >= mv.hits) { pad.consume('L'); this.air = this.y > 0.01; this.startMove('X', m); }
    }

    // ---------- physics ----------
    physics(m) {
      if (this.state === 'thrown') return; // carried by the thrower
      const mass = this.def.mass, s = this.state, grip = m.rules.grip; // on ice everything slides further
      if (s === 'wall') { this.vx = 0; this.vy = 0; return; }
      const helpless = s === 'hitstun' || s === 'ko' || s === 'knockdown';
      if (this.air) {
        let g = m.rules.gravity * (helpless ? GF * 0.92 * (1 + 0.055 * this.juggle) : this.vy > 0 ? GF : GF * 1.14); // the longer a juggle, the heavier he gets
        if (this.floatT > 0) { this.floatT--; g *= 0.4; }
        this.vy -= g * DT;
        // quadratic air drag, a = ½ρCdA·v²/m
        const sp = Math.hypot(this.vx, this.vy);
        if (sp > 0.5) { const a = (DRAG * sp * sp) / mass; this.vx -= (this.vx / sp) * a * DT; this.vy -= (this.vy / sp) * a * DT; }
        if (helpless) this.tumble();
      } else if (s === 'walk') {
        const want = this.walkDir * (this.walkDir === this.facing ? this.def.walk : this.def.backWalk) * WALK;
        this.vx = approach(this.vx, want, 42 * grip * DT);
      } else if (s === 'run') { this.vx = approach(this.vx, this.def.dash * RUN * this.facing, 38 * grip * DT); if (this.st % 9 === 0) m.dust(this.x - this.facing * 0.25, 0, 0.35); }
      else if (s === 'dash') this.vx = approach(this.vx, 0, 12 * grip * DT);
      else if (s === 'tech') this.vx = approach(this.vx, 0, 13 * DT);
      else if (s === 'attack' && this.move.vel && this.move.vel.some((v) => this.mt >= v.from && this.mt < v.to)) { /* the move drives him */ }
      else {
        const v = Math.abs(this.vx);
        // someone who was hit slides: a hard shove that dies away quickly
        const a = s === 'hitstun' || s === 'blockstun' ? 9 + 3 * v : helpless ? 7 + 1.6 * v : GRIP[s] || 34;
        this.vx = approach(this.vx, 0, a * grip * DT);
        if (helpless && v > 1.6 && this.t % 3 === 0) m.scrape(this.x, this.vx);
      }
      this.x += this.vx * DT;
      this.y += this.vy * DT;
      if (!this.air && this.y !== 0) { this.y = 0; this.vy = 0; }
      if (this.air && this.y <= 0 && this.vy <= 0) this.land(m);
      // the ends of the stage
      const W = OP.STAGE_HALF - 0.25;
      if (this.x < -W || this.x > W) {
        const side = this.x < 0 ? -1 : 1, v = Math.abs(this.vx);
        this.x = side * W;
        if (helpless && this.air && v > 3.5 && this.wallBounce) {
          this.vx = -this.vx * 0.38; this.vy = Math.max(this.vy, 5.5); this.wallBounce = false; this.rotV = -this.rotV * 0.7;
          m.crash(this.x, this.y + 0.9, side, v); this.freeze(7, 0.05);
        } else if (helpless && this.air && v > 5.2 && !this.wallUsed && s !== 'knockdown') { // slammed flat against it
          this.wallUsed = true; this.wallSide = side; this.facing = -side; this.rot = 0; this.rotV = 0; this.vx = 0; this.vy = 0;
          if (s === 'hitstun') { this.state = 'wall'; this.st = 0; } else { this.vx = -side * 1.5; }
          m.crash(this.x, this.y + 0.9, side, v); this.freeze(9, 0.06);
        } else if (helpless && v > 1.5) this.vx = -this.vx * 0.25;
        else if (s !== 'tagout') this.vx = 0;
      }
      // stretch springs
      const mv = s === 'attack' ? this.move : null;
      for (const limb of ['aF', 'lF']) {
        let tgt = 0;
        if (mv && mv.stretch && mv.stretch.limb === limb) {
          const sr = mv.stretch;
          const live = this.mt >= sr.from && this.mt < mv.startup + mv.active && !(this.connected && mv.hits === 1);
          tgt = live ? sr.len : 0;
          if (live && sr.wobble) tgt = sr.len * (0.4 + 0.6 * Math.abs(Math.sin(this.mt * 1.3)));
        }
        const len = this.stretch[limb], v = this.stretchV[limb];
        const zeta = tgt > len ? ZETA_OUT : ZETA_BACK;
        const acc = SPRING_K * (tgt - len) - 2 * zeta * Math.sqrt(SPRING_K) * v;
        let nv = v + acc * DT, nl = len + nv * DT;
        if (nl < -0.04) { nl = -0.04; nv = -nv * 0.3; }
        if (this.def.id !== 'luffy') { nl = 0; nv = 0; }
        if (tgt === 0 && Math.abs(nl) < 0.004 && Math.abs(nv) < 0.05) { nl = 0; nv = 0; }
        if (tgt === 0 && len > 0.5 && nl <= 0.5 && nv < 0) OP.Audio.sfx('snap'); // rubber snapping home
        this.stretch[limb] = nl; this.stretchV[limb] = nv;
      }
    }

    // A body in the air turns about its middle; close to the deck it settles onto its back or belly.
    tumble() {
      if (this.vy < 0 && this.y < 1.1) {
        const lie = Math.round(this.rot / 180) * 180; // 0 = on his back, 180 = face down
        this.rotV += ((lie - this.rot) * 60 - this.rotV * 11) * DT;
      } else this.rotV *= 0.995;
      this.rot += this.rotV * DT;
    }

    // Hold still for a few frames (a blow landing); amp = how far the body rattles, in metres.
    freeze(frames, amp) { if (frames >= this.stop) { this.stop = frames; this.stopMax = Math.max(1, frames); this.shakeAmp = amp || 0; } }

    land(m) {
      const impact = -this.vy;
      this.y = 0;
      const rest = this.def.restitution;
      if (this.state === 'hitstun' || this.state === 'knockdown' || this.state === 'ko') {
        const luffy = this.def.id === 'luffy';
        if (this.groundBounce && impact > 3) {
          this.groundBounce = false; this.vy = this.bounceVy ? this.bounceVy * LIFT : Math.max(8, impact * 0.72); this.vx *= 0.6; this.bounceVy = 0; this.rotV = -260 + rnd() * 80;
          m.slam(this.x, impact, this); OP.Audio.sfx(luffy ? 'bounce' : 'hitH');
          this.freeze(5, 0.04);
          return;
        }
        if (this.state === 'hitstun' && !this.hardKD && this.alive && this.role === 'point') { // rolls with the fall
          if (this.techAt < 0 && this.team.ai) this.techAt = m.techPlan(this, 'ground');
          const quick = this.team.ai ? this.techAt === 0 || (this.techAt > 0 && this.techAt < 4) : this.st > 4 && this.wantsUp(this.team.pad, m);
          if (quick) { this.vy = 0; this.air = false; this.rot = 0; this.rotV = 0; this.limp = false; this.roll(this.team.pad, m); return; }
        }
        const bounce = impact * (0.16 + rest * 0.42);
        if (bounce > 2.3) { // bodies bounce once off the deck (v' = e·v)
          this.vy = Math.min(bounce, 6); this.vx *= 0.72; this.rotV *= 0.4;
          if (this.state !== 'ko') { this.state = 'knockdown'; this.st = 0; this.hitstun = 0; }
          m.slam(this.x, impact, this); OP.Audio.sfx(luffy ? 'bounce' : 'thud');
          return;
        }
        this.vy = 0; this.air = false; this.faceDown = Math.abs(wrapDeg(this.rot)) > 90; this.rot = 0; this.rotV = 0; this.limp = false;
        if (this.state !== 'ko') { this.state = 'knockdown'; this.st = 0; this.hitstun = 0; this.setExpr('hurt'); }
        m.slam(this.x, impact * 0.6, this); OP.Audio.sfx('thud');
        return;
      }
      this.vy = 0; this.air = false; this.airJumps = this.def.airJumps; this.flipT = 0; this.rot = 0; this.chasing = false;
      this.body.sq.v -= Math.min(3.4, impact * 0.32); this.body.hip.v -= Math.min(2.2, impact * 0.16);
      if (this.def.mass > 120) { m.shake(3, 0, 1); m.dust(this.x, 0, 1.4); }
      if (this.state === 'assistIn') {
        this.state = 'idle'; this.st = 0; this.vx = 0;
        const o = m.opponentOf(this); if (o) this.facing = o.x > this.x ? 1 : -1;
        this.startMove(this.def.assist, m); m.dust(this.x, 0, 0.8); return;
      }
      if (this.state === 'tagin') { this.state = 'land'; this.st = 0; this.role = 'point'; this.move = null; m.dust(this.x, 0, 1.2); OP.Audio.sfx('land'); m.shake(4, 0, 1); return; }
      if (this.state === 'attack') {
        if (this.move.air || this.move.airEnd) { const late = this.move.airEnd ? -4 : this.connected ? 0 : -2; this.move = null; this.fistScale = 1; this.state = 'land'; this.st = late; this.vx *= 0.3; }
        else return; // grounded move briefly airborne (e.g. hop) keeps going
      } else if (this.state === 'blockstun') {
        // stay in blockstun on the ground
      } else if (this.state === 'tagout') {
        return;
      } else { this.state = 'land'; this.st = 0; this.vx *= 0.35; }
      m.dust(this.x, 0, 0.5); OP.Audio.sfx('land');
    }

    // ---------- pose & boxes ----------
    // Loose limbs of a flying body; the middle comes down to deck height as he falls.
    limpPose(base) {
      const P = Dr.solve(this.airHit === 'low' ? PZ.hitAirLow : PZ.hitAir, base);
      const k = this.vy > 0 ? 1 : clamp(this.y / 0.55, 0, 1), up = clamp(this.vy / 9, -1, 1);
      return Object.assign({}, P, { hipH: OP.lerp(0.11, 0.5, k), aF1: P.aF1 - up * 26, aF2: P.aF2 - up * 40, aB1: P.aB1 + up * 18, aB2: P.aB2 + up * 30, lF2: P.lF2 + up * 22, lB2: P.lB2 - up * 16 });
    }

    buildPose() {
      const def = this.def, base = def.stance, s = this.state;
      let P;
      if (s !== 'throw') this.stretch.nk = 0;
      const opp = this._opp;
      switch (s) {
        case 'attack': P = Dr.sample(this.move.keys, this.mt, base); break;
        case 'run': {
          if (!this.stop) this.walkPh += Math.abs(this.vx) * 0.058;
          const ph = this.walkPh, sn = Math.sin(ph), cs = Math.cos(ph);
          P = Dr.solve({ fF: [sn * 0.3, Math.max(0, cs) * 0.17], fB: [-sn * 0.3, Math.max(0, -cs) * 0.17], hipH: 0.43 + Math.abs(cs) * 0.03, lean: 24, head: -14,
            aF1: def.id === 'sanji' ? base.aF1 : -20 - sn * 55, aF2: def.id === 'sanji' ? base.aF2 : 40 - sn * 45, aB1: def.id === 'sanji' ? base.aB1 : -20 + sn * 55, aB2: def.id === 'sanji' ? base.aB2 : 40 + sn * 45 }, base);
          break;
        }
        case 'walk': {
          if (!this.stop) this.walkPh += Math.abs(this.vx) * 0.09;
          const ph = this.walkPh, dir = Math.sign(this.vx * this.facing) || 1;
          const st = def.stance;
          const sF = Math.sin(ph) * 0.1 * dir, sB = -Math.sin(ph) * 0.1 * dir;
          P = Dr.solve({ fF: [st.fF[0] + sF, Math.max(0, Math.cos(ph)) * 0.06], fB: [st.fB[0] + sB, Math.max(0, -Math.cos(ph)) * 0.06], hipH: st.hipH + Math.abs(Math.sin(ph)) * 0.01, lean: st.lean + 3 * dir }, base);
          break;
        }
        case 'crouch': P = Dr.solve(this.guardPose ? PZ.cblock : PZ.crouch, base); break;
        case 'guard': P = Dr.solve(PZ.block, base); break;
        case 'jumpsquat': P = Dr.solve(PZ.squat, base); break;
        case 'land': P = Dr.solve(PZ.land, base); break;
        case 'air': case 'tagout': {
          if (this.flipT > 0) P = Dr.solve(PZ.tuck, base);
          else {
            const k = clamp(0.5 - this.vy / 9, 0, 1);
            P = Dr.mix(Dr.solve(PZ.jumpUp, base), Dr.solve(PZ.jumpFall, base), k);
          }
          break;
        }
        case 'tech': P = Dr.solve(PZ.tuckLow, base); break;
        case 'recoil': P = Dr.solve(this.air ? PZ.jumpFall : PZ.recoil, base); break;
        case 'wall': P = Dr.solve(PZ.wall, base); break;
        case 'tagin': case 'assistIn': P = Dr.solve(PZ.tagIn, base); break;
        case 'dash': P = Dr.solve(this.dashDir > 0 ? PZ.dash : PZ.backdash, base); break;
        case 'hitstun':
          if (this.air) P = this.limpPose(base);
          else if (this.react === 'crumple') P = Dr.sample(PZ.crumple, this.st, base);
          else if (this.react === 'dizzy') { const w = Math.sin(this.st * 0.13); P = Dr.mix(Dr.solve(PZ.dizzyA, base), Dr.solve(PZ.dizzyB, base), 0.5 + 0.5 * w); }
          else P = Dr.solve(this.react === 'crouch' ? PZ.hitCrouch : this.react === 'high' ? PZ.hit : this.react === 'low' ? PZ.hitLow : PZ.hitBody, base);
          break;
        case 'blockstun': P = Dr.solve(this.crouchBlock ? PZ.cblock : PZ.block, base); break;
        case 'knockdown': case 'ko': P = this.air ? this.limpPose(base) : Dr.solve(this.faceDown ? PZ.downF : PZ.down, base); break;
        case 'getup': P = this.st < 12 ? Dr.solve(PZ.getup, base) : Dr.solve({}, base); break;
        case 'intro': P = Dr.mix(Dr.solve({}, base), Dr.solve(def.intro, base), OP.ease.inOutSine(clamp(Math.sin(this.st / 40), 0, 1))); break;
        case 'win': P = Dr.solve(def.win, base); break;
        case 'throw': {
          const T = def.throw; P = Dr.sample(T.keys, this.throwT, base);
          // Gomu Gomu no Bell: the neck stretches way back, then snaps forward into a headbutt
          const t = this.throwT;
          this.stretch.nk = T.stretchNeck ? (t < 18 ? (t / 18) * 0.75 : t < 31 ? 0.75 * (1 - (t - 18) / 13) : 0) : 0;
          break;
        }
        case 'thrown': P = Dr.solve(this.y > 0.3 ? PZ.hitAir : PZ.hitBody, base); break;
        default: { // idle: breathing
          const b = Math.sin(this.t * 0.07);
          const s0 = Dr.solve({}, base);
          P = Object.assign({}, s0, { hipH: s0.hipH + b * 0.005, aF2: s0.aF2 + b * 3, aB2: s0.aB2 + b * 2, lean: s0.lean + b * 0.8 });
          if (def.id === 'usopp' && this.hp < this.maxHp * 0.35) { const k = Math.sin(this.t * 1.4) * 7; P.lF2 += k; P.lB2 -= k; } // knees knocking
        }
      }
      // Monster Point hunches forward like a beast, bringing its huge reach down to human height
      if (def.form === 'monster' && s !== 'knockdown' && s !== 'ko') P = Object.assign({}, P, { lean: P.lean + 22, head: P.head - 12 });
      if (s === 'attack') P = Body.aim(this, P, this.move, this.mt);
      // from here on it is the body, not the pose: turning, flowing from pose to pose, springs
      const key = s + (s === 'attack' ? this.move.key + this.moveId : s === 'hitstun' ? this.react + (this.air ? 'a' : 'g') : s === 'knockdown' || s === 'ko' ? (this.air ? 'a' : 'g') : s === 'air' ? (this.flipT > 0 ? 'f' : '') : s === 'getup' ? (this.st < 12 ? '1' : '2') : '');
      if (this.rot) P = Body.rotate(P, this.rot);
      P = Body.blend(this.body, P, key, BLEND[s] || 0.74);
      const J0 = this.J;
      if (!this.stop || !J0) P = Body.sway(this, this.body, P, SWAY[s] ?? 1);
      this.P = P;
      this.J = Dr.joints(def, P, this.stretch);
      if (s !== 'attack' || !this.air) { const g = Body.grounded(def, P, this.J, this.stretch, this.y); if (g) { this.J = g; this.P = g.P; } }
      if (s !== 'attack' && s !== 'throw') { const g = Body.layArms(def, this.P, this.J, this.stretch, this.y); if (g) { this.J = g; this.P = g.P; } }
      // sword swing trail (Zoro): hand→tip positions for the last few frames of the swing
      const mv = this.state === 'attack' ? this.move : null;
      if (mv && mv.bladeTrail && this.mt >= mv.startup - 4 && this.mt < mv.startup + mv.active + 2) {
        const e = {};
        for (const sd of mv.bladeTrail === 'both' ? ['F', 'B'] : [mv.bladeTrail]) {
          const h = this.J['ha' + sd], d = limbDir(P['sw' + sd] ?? P['a' + sd + '2'] + 70);
          e[sd] = [this.toWorld([h[0] + d[0] * 0.3, h[1] + d[1] * 0.3]), this.toWorld([h[0] + d[0] * 0.86, h[1] + d[1] * 0.86])];
        }
        this.bladeTrail.push(e); if (this.bladeTrail.length > 7) this.bladeTrail.shift();
      } else if (this.bladeTrail.length) this.bladeTrail.shift();
      // afterimage trail
      if (this.stop) return;
      const trailing = (this.state === 'attack' && this.move.trail && this.mt < this.move.startup + this.move.active) || this.state === 'dash' || this.state === 'tagin';
      if (trailing && this.t - this.lastTrail >= 2) { this.trail.push({ x: this.x, y: this.y, facing: this.facing, J: this.J, life: 12 }); this.lastTrail = this.t; if (this.trail.length > 6) this.trail.shift(); }
      for (const tr of this.trail) tr.life--;
      this.trail = this.trail.filter((t) => t.life > 0);
    }

    toWorld(p) { return [this.x + p[0] * this.facing, this.y + p[1]]; }
    capL(a, b, r, tag) { const A = this.toWorld(a), B = this.toWorld(b); return OP.cap(A[0], A[1], B[0], B[1], r, tag); }

    // Hurtboxes follow the actual limbs — including a stretched rubber arm, which can be hit.
    hurtBoxes() {
      if (!this.onScreen || this.invuln > 0 || this.state === 'ko' || this.state === 'throw' || this.state === 'thrown' || (this.state === 'tagout' && this.st > 8)) return [];
      if (this.move && this.move.invuln && this.mt >= this.move.invuln[0] && this.mt < this.move.invuln[1]) return [];
      const J = this.J, H = this.def.height * (this.def.bulk || 1); // chubby/muscular bodies are wider
      const out = [
        this.capL(J.head, J.head, J.D.headR * 1.02, 'head'),
        this.capL(J.hip, J.neck, 0.078 * H, 'torso'),
        this.capL(J.sh, J.elF, 0.03 * H, 'arm'), this.capL(J.elF, J.haF, 0.028 * H * (this.fistScale > 1.5 ? 3 : 1), 'arm'),
        this.capL(J.sh, J.elB, 0.03 * H, 'arm'), this.capL(J.elB, J.haB, 0.028 * H, 'arm'),
        this.capL(J.hip, J.knF, 0.045 * H, 'leg'), this.capL(J.knF, J.ftF, 0.035 * H, 'leg'),
        this.capL(J.hip, J.knB, 0.045 * H, 'leg'), this.capL(J.knB, J.ftB, 0.035 * H, 'leg'),
      ];
      return out;
    }

    // Active hitboxes for the current frame.
    hitBoxes() {
      if (this.stop) return [];
      if (this.state === 'tagin') return this.vy < 0 ? [{ c: this.capL(this.J.knF, this.J.ftF, 0.14), mv: OP.TAG_ENTRY }] : [];
      if (this.state !== 'attack') return [];
      const mv = this.move, t = this.mt;
      if (mv.noBox || !mv.box || t < mv.startup || t >= mv.startup + mv.active) return [];
      const J = this.J, b = mv.box, out = [];
      const r = b.r * (this.def.boxScale || 1);
      if (b.seg) out.push(this.capL(J[b.seg[0]], J[b.seg[1]], r));
      if (b.segs) for (const sg of b.segs) out.push(this.capL(J[sg[0]], J[sg[1]], r));
      // up close a weapon still counts: the forearm behind it hits too
      if ((b.sword && b.sword !== 'both') || b.staff) { const h = b.sword || this.def.staffHand || 'F'; out.push(this.capL(J['el' + h], J['ha' + h], r)); }
      else if (b.sword) out.push(this.capL(J.elF, J.haF, r));
      // an uppercut starts low: the first frames sweep up the front of whoever stands there
      if (mv.launch && mv.kind === 'normal' && !mv.air && mv.guard !== 'unblockable' && t < mv.startup + 3) { const H = this.def.height; out.push(this.capL([0.2 * H, 0.26 * H], [0.27 * H, 0.56 * H], 0.075 * H)); }
      if (b.sword) {
        for (const s of b.sword === 'both' ? ['F', 'B'] : [b.sword]) {
          const h = J['ha' + s], ang = this.P['sw' + s] ?? this.P['a' + s + '2'] + 70, d = limbDir(ang);
          out.push(this.capL([h[0] + d[0] * 0.12, h[1] + d[1] * 0.12], [h[0] + d[0] * 0.86, h[1] + d[1] * 0.86], r));
        }
      }
      if (b.staff) {
        const h = J['ha' + (this.def.staffHand || 'F')], d = limbDir(this.P.staff);
        const a = b.staff === 'tip' ? 0.2 : -0.5;
        out.push(this.capL([h[0] + d[0] * a, h[1] + d[1] * a], [h[0] + d[0] * 0.64, h[1] + d[1] * 0.64], r));
      }
      if (b.custom === 'gatling') {
        const s = J.sh, reach = 0.5 + Math.max(this.stretch.aF, 0.3) + 0.4, d = limbDir(90 - this.aimDeg);
        out.push(this.capL([s[0] + d[0] * 0.2, s[1] + d[1] * 0.2], [s[0] + d[0] * reach, s[1] + d[1] * reach - 0.05], r));
      }
      if (b.custom === 'tableKick') {
        const h = J.hip;
        out.push(this.capL([h[0] - 0.55, h[1] + 0.25], [h[0] + 0.55, h[1] + 0.25], r));
      }
      return out.map((c) => ({ c, mv }));
    }

    // Pushbox. Airborne bodies use a shorter box that starts above the feet, so a jump that
    // clears the opponent's shoulders passes over (cross-ups) instead of sliding off their head.
    pushBox() {
      const s = this.def.height / 1.75;
      const hw = 0.2 * s * Math.sqrt(this.def.bulk || 1);
      if (this.air && this.state !== 'knockdown' && this.state !== 'ko') return { x: this.x, hw, y0: this.y + 0.35 * s, y1: this.y + 1.35 * s };
      const top = this.state === 'knockdown' || this.state === 'ko' ? 0.35 : this.crouching ? 1.0 : 1.55;
      return { x: this.x, hw, y0: this.y, y1: this.y + top * s };
    }
  }

  Fighter.LIFT = LIFT;
  OP.Fighter = Fighter;
})(window.OP);
