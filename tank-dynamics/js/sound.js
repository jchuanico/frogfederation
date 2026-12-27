/* Tank Dynamics — the sounds of the battlefield: bangs, splashes, machines, wind and rain. The sounds themselves come from
 * ../war-of-the-warts/js/dsp.js and are worked out by helpers (work.js) while the battle loads. Menu blips, tank voices and
 * music are in audio.js. Everything here comes from where it happens: left, right, or far away.
 *   S = TD.createSound(audio)   S.load()   S.play('blast', { v, rate, pan, far, wait, gap })   S.at('splash', x, R, o)
 *   S.on(event, match, R)       S.frame(match, R)   S.quiet() */
'use strict';
(function (TD) {
  const { min, max, abs, random, floor, exp, tanh } = Math, D = () => globalThis.WW && globalThis.WW.Dsp;
  const NAMES = { launcher: 2, scatter: 2, zapper: 2, blast: 3, bigblast: 1, burst: 3, slam: 1, stomp: 3, land: 3, splash: 3, hit: 3, shell: 3, ward: 2, wardbreak: 1, pop: 3, croak: 3, spit: 2, heave: 2, yelp: 3, roar: 2, bosshurt: 3, bubble: 1, take: 1, throw: 1, fury: 1, warn: 1, go: 1, star: 1, talk: 4, medal: 1, beam: 1, inhale: 1, air_town: 1, air_city: 1, air_falls: 1 };
  const ROAR = { crab: ['roar_gulper', 1.15], mole: ['roar_rumblehop', 1.05], mammoth: ['roar_skytongue', 0.8], boombox: ['roar_triple', 1], turtle: ['roar_emperor', 1.1] };
  const AIR = { lagoon: ['air_town', 0.16, 1], canyon: ['air_city', 0.3, 0.8], frost: ['air_city', 0.34, 1.15], neon: ['air_city', 0.2, 0.6], candy: ['air_town', 0.12, 1.3] };
  /** How a shot leaves the gun: sound, loudness, speed. */
  const FIRE = { ice: ['zapper', 0.8, 0.7], laser: ['zapper', 0.9, 0.6], star: ['launcher', 0.8, 1.35], bubble: ['bubble', 0.9, 0.9], goo: ['spit', 0.9, 0.8], void: ['throw', 1, 0.5], neon: ['launcher', 0.8, 1.2], candy: ['launcher', 0.75, 1.4], rock: ['heave', 1, 0.8] };
  TD.createSound = function (audio) {
    let ctx = null, out = null, bus = null, wet = null; const bank = {}, live = new Set(), last = {}, loops = {}, S = { stats: { played: 0 }, ready: false };
    S.init = () => {
      audio.init(); ctx = audio.context; if (!ctx || out) return; out = ctx.createGain(); bus = ctx.createGain(); const lim = ctx.createDynamicsCompressor(); lim.threshold.value = -10; lim.ratio.value = 8; lim.attack.value = 0.003; lim.release.value = 0.16; const soft = ctx.createWaveShaper(), c = new Float32Array(1025); for (let i = 0; i < 1025; i++) c[i] = tanh((i / 512 - 1) * 1.2) / tanh(1.2); soft.curve = c;
      bus.connect(lim); lim.connect(soft); soft.connect(out); out.connect(ctx.destination); wet = ctx.createConvolver(); const n = floor(1.7 * ctx.sampleRate), b = ctx.createBuffer(2, n, ctx.sampleRate); for (let k = 0; k < 2; k++) { const x = b.getChannelData(k); let y = 0; for (let i = 0; i < n; i++) { const u = i / n; y += ((random() * 2 - 1) - y) * 0.3 * (1 - 0.6 * u); x[i] = y * (1 - u) ** 3; } } wet.buffer = b; const w = ctx.createGain(); w.gain.value = 0.22; wet.connect(w); w.connect(bus); S.apply();
    };
    S.apply = () => { if (out) out.gain.value = TD.settings.sfx * 0.85; };
    /** Works out the sounds: the usual ones, and the voice of the machine that is coming. */
    S.load = (boss) => { if (!D()) return Promise.resolve(); const want = { ...NAMES, ...(boss && ROAR[boss] ? { [ROAR[boss][0]]: 1 } : {}) }, jobs = []; for (const n in want) if (!bank[n] && D().SOUNDS[n]) { bank[n] = []; for (let i = 0; i < min(want[n], D().SOUNDS[n].n); i++) jobs.push(TD.work({ sound: n, i }).then((x) => { bank[n].push(x); })); } return Promise.all(jobs).then(() => { S.ready = true; }); };
    const buffer = (n, k) => { const L = bank[n]; if (L[k] instanceof Float32Array) { const b = ctx.createBuffer(1, L[k].length, D().SR); b.copyToChannel(L[k], 0); L[k] = b; } return L[k]; };
    S.play = (n, o = {}) => {
      if (!ctx || !bank[n] || !bank[n].length || TD.settings.sfx <= 0) return; const t = ctx.currentTime; if (last[n] !== undefined && t - last[n] < (o.gap ?? 0.04) || live.size > 26 && !o.must) return; last[n] = t; const s = ctx.createBufferSource(), g = ctx.createGain(), nodes = [s, g]; s.buffer = buffer(n, floor(random() * bank[n].length)); s.playbackRate.value = (o.rate || 1) * (1 + (random() - 0.5) * 0.08) * (S.slow || 1); g.gain.value = o.v ?? 1; let e = s;
      if (o.far > 10) { const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = max(600, 18000 * exp(-o.far / 40)); e.connect(f); e = f; nodes.push(f); } e.connect(g); e = g; if (o.pan && ctx.createStereoPanner) { const p = ctx.createStereoPanner(); p.pan.value = o.pan; e.connect(p); e = p; nodes.push(p); } e.connect(bus); if (o.echo !== 0) e.connect(wet);
      s.onended = () => { live.delete(s); for (const q of nodes) q.disconnect(); }; live.add(s); s.start(t + (o.wait || 0)); S.stats.played++;
    };
    /** At a place on the battlefield. */
    S.at = (n, x, R, o = {}) => { const c = R.cam, w = max(20, c.h * c.aspect), d = (x - c.x) / w; S.play(n, { ...o, v: (o.v ?? 1) * (0.35 + 0.65 * exp(-max(0, abs(d) - 0.4) * 1.6)) * min(1.1, (40 / c.h) ** 0.35), pan: max(-0.8, min(0.8, d * 1.3)), far: max(0, abs(d) - 0.5) * 40 }); };
    S.loop = (n, v, rate = 1) => { let L = loops[n]; if (!ctx || !bank[n] || !bank[n].length) return; if (v <= 0.002) { if (L) { delete loops[n]; const t = ctx.currentTime; L.g.gain.setTargetAtTime(0, t, 0.2); L.s.stop(t + 1); } return; } if (!L) { const s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = buffer(n, 0); s.loop = true; g.gain.value = 0; s.connect(g); g.connect(bus); s.start(); L = loops[n] = { s, g, v: 0, r: 0 }; } if (abs(L.v - v) > 0.01 || abs(L.r - rate) > 0.01) { L.v = v; L.r = rate; L.g.gain.setTargetAtTime(v, ctx.currentTime, 0.25); L.s.playbackRate.setTargetAtTime(rate, ctx.currentTime, 0.25); } };
    S.quiet = () => { for (const n in loops) S.loop(n, 0); };
    S.talk = (who) => { S.play('talk', { v: who === 'prof' ? 0.75 : 0.5, rate: who === 'prof' ? 0.72 : 1.15 + ((who || '').length % 4) * 0.07, echo: 0, gap: 0.3 }); };
    /** The wind of the place, rain, the beam and the black hole. */
    S.frame = (m, R) => { if (!m) { S.quiet(); return; } S.slow = R.slow < 0.9 ? 0.6 : 1; const [n, v, r] = AIR[m.terrain.map.theme], w = Math.hypot(m.wind.x, m.wind.y); S.loop(n, v * (0.7 + w * 0.05) * (1 + R.gale), r * (1 + 0.25 * R.gale)); S.loop('air_falls', R.wet * 0.42, 1.55); S.loop('beam', R.beams ? 0.8 : 0); S.loop('inhale', R.hole ? 0.9 : 0, 0.7); };
    S.on = (e, m, R) => {
      const t = e.i !== undefined ? m.tanks[e.i] : null, boss = t && t.parts, A = (n, o) => S.at(n, t ? t.x : e.x, R, o), E = (n, o) => S.at(n, e.x, R, o);
      switch (e.type) {
        case 'fire': case 'fire2': { const w = t.def.weapons[t.usedWeapon ?? t.weapon], [n, v, r] = FIRE[w.fx] || ['launcher', 0.95, 1]; A(n, { v, rate: r * (boss ? 0.7 : 1), must: true }); if (boss) A('slam', { v: 0.5, rate: 1.2 }); break; }
        case 'explode': { const f = e.fx, soft = f === 'bubble' || f === 'goo' || f === 'snow'; E(soft ? 'burst' : e.big ? 'bigblast' : 'blast', { v: e.big ? 1.1 : 0.85, rate: soft ? 0.9 : max(0.7, 1.35 - e.r * 0.1), must: true }); if (f === 'bubble') E('pop', { v: 0.7, rate: 1.4 }); if (f === 'ice' || f === 'snow') E('ward', { v: 0.5, rate: 1.5 }); if (f === 'goo') E('hit', { v: 0.8, rate: 0.7 }); break; }
        case 'damage': if (boss) A('bosshurt', { v: 0.55, rate: 0.9, wait: 0.1, gap: 0.5 }); else A('yelp', { v: 0.5, rate: { froggo: 0.95, blaze: 0.75, frostbite: 1.35, roborex: 0.6, nova: 1.25, bubbles: 1.1 }[t.id] || 0.8, wait: 0.08, gap: 0.2 }); break;
        case 'partHit': A('shell', { v: 0.8, rate: 0.7, gap: 0.08 }); break;
        case 'partBreak': E('bigblast', { v: 1, rate: 1.15, must: true }); E('shell', { v: 0.9, rate: 0.5 }); A('bosshurt', { v: 0.9, rate: 0.8, wait: 0.2 }); break;
        case 'coreOpen': S.play('warn', { v: 0.6, wait: 0.5 }); break;
        case 'rage': if (ROAR[t.id]) A(ROAR[t.id][0], { v: 0.9, rate: ROAR[t.id][1], must: true }); break;
        case 'turn': if (boss && ROAR[t.id]) A('roar', { v: 0.5, rate: ROAR[t.id][1] * 0.8 }); else if (t.id === 'froggo') A('croak', { v: 0.45 }); break;
        case 'ko': if (boss && ROAR[t.id]) { A(ROAR[t.id][0], { v: 1, rate: ROAR[t.id][1] * 0.8, must: true }); A('bigblast', { v: 1.1, must: true }); } else A('blast', { v: 1, rate: 0.85, gap: 0, must: true }); break;
        case 'splash': case 'drown': E('splash', { v: 0.95, rate: e.type === 'drown' ? 0.7 : 0.95 }); break;
        case 'land': if (e.drop > 1.2) A(boss ? 'stomp' : 'land', { v: min(1, 0.4 + e.drop * 0.1), rate: 0.9 }); break;
        case 'bolt': E('bigblast', { v: 1.1, rate: 1.4, must: true }); E('zapper', { v: 1, rate: 0.5, gap: 0 }); break;
        case 'boltMark': S.play('warn', { v: 0.4, rate: 0.9 }); break;
        case 'crate': E('throw', { v: 0.35, rate: 0.6 }); break; case 'crateLand': E('land', { v: 0.5 }); break;
        case 'crateLost': E(e.boom ? 'burst' : 'splash', { v: 0.6, rate: 1.2 }); break; case 'gift': E('take', { v: 0.8, must: true }); break;
        case 'hatch': A('pop', { v: 0.9, rate: 0.7 }); A('yelp', { v: 0.6, rate: 1.5, wait: 0.15 }); break;
        case 'shield': A(e.left > 0 ? 'ward' : 'wardbreak', { v: 0.8 }); break;
        case 'bounce': E('heave', { v: 0.4, rate: 1.7, gap: 0.08 }); break;
      }
    };
    S.thunder = () => S.play('bigblast', { v: 0.35, rate: 0.55, far: 70, pan: random() * 1.4 - 0.7 });
    S.boom = (x, R) => S.at('blast', x, R, { v: 0.8, gap: 0.06 }); S.step = (x, R) => S.at('stomp', x, R, { v: 0.55, gap: 0.12 }); return S;
  };
})(globalThis.TD);
