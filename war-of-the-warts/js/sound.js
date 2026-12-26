/* War of the Warts: plays the sounds from dsp.js in the right place around you, and the music. The five places each echo in their own way.
 * Music comes from the shared Frog Federation engine (../shared/ff-audio.js). */
'use strict';
(function (WW) {
  const { V, clamp, lerp } = WW, { random, max, min, abs, floor, exp } = Math;

  const D1 = { k: ['x.....x.x.....x.', 'x.....x.x...x.x.'], s: ['....x.......x...'], h: ['x.x.x.x.x.x.x.x.'], c: ['x...............', '................', '................', '................'], taiko: ['x.......x.....x.', 'x.......x..x..x.'] };
  const HERO = 'D4:6 D4:2 F4:4 A4:4 D5:8 C5:4 A4:4 Bb4:6 A4:2 G4:4 F4:4 A4:12 -:4 D4:6 D4:2 F4:4 A4:4 F5:8 E5:4 D5:4 C5:6 Bb4:2 A4:4 G4:4 A4:16', HERO2 = 'F5:8 E5:4 D5:4 C5:8 A4:8 Bb4:8 D5:4 F5:4 E5:12 C#5:4 D5:6 E5:2 F5:4 G5:4 A5:12 F5:4 G5:8 E5:8 D5:16', HC = 'Dm:16 Dm:16 Bb:16 F:16 Dm:16 Bb:16 C:16 A:16', HC2 = 'F:16 C:16 Bb:16 A:16 Dm:16 F:16 C:16 Dm:16';
  const SONGS = {
    menu: { bpm: 84, live: [1, 2], tracks: [{ inst: 'choir', chords: 'Dm:32 Bb:32 Gm:32 A:32', oct: 3, vol: 0.8 }, { inst: 'horn', seq: 'D4:8 F4:4 A4:4 D5:16 C5:8 Bb4:8 F4:16 G4:8 Bb4:4 D5:4 F5:12 E5:4 E5:8 C#5:8 A4:16' }, { inst: 'bass', chords: 'Dm:32 Bb:32 Gm:32 A:32', bassPat: 'x.......x.......', vol: 0.8 }, { inst: 'strings', chords: 'Dm:32 Bb:32 Gm:32 A:32', arp: 'x..o..x..o..x.o.', oct: 3, vol: 0.55 }, { drums: { taiko: ['x...............', '..............o.'], timp: ['................', '........x...x...'] }, vol: 0.8 }] },
    march: { bpm: 118, live: [0, 2, 4], tracks: [{ inst: 'brass', seq: HERO + ' ' + HERO2, vol: 1 }, { inst: 'strings', chords: HC + ' ' + HC2, arp: 'x.xxx.xxx.xxx.xx', oct: 3, vol: 0.75 }, { inst: 'bass', chords: HC + ' ' + HC2, bassPat: 'x...x.x.x...x.xo' }, { inst: 'choir', chords: 'Dm:128 F:16 C:16 Bb:16 A:16 Dm:16 F:16 C:16 Dm:16', oct: 4, vol: 0.4 }, { drums: D1 }] },
    chase: { bpm: 148, live: [0, 2, 3], tracks: [{ inst: 'lead', seq: 'E5:4 G5:4 F#5:4 D5:4 E5:12 B4:4 C5:6 D5:2 E5:8 D5:6 C5:2 B4:8 E5:4 G5:4 B5:4 A5:4 G5:12 F#5:4 G5:8 D5:8 D#5:8 F#5:8', vol: 0.85 }, { inst: 'guitar', chords: 'Em:32 C:16 D:16 Em:32 G:16 B:16', arp: 'x.xx.xx.x.xx.xxx', root: true, oct: 2, vol: 1.1 }, { inst: 'bass', chords: 'Em:32 C:16 D:16 Em:32 G:16 B:16', bassPat: 'x.x.x.x.x.x.x.xo' }, { drums: { k: ['x...x...x...x.x.'], s: ['....x.......x...', '....x.......x.xx'], h: ['x.x.x.x.x.x.x.x.'], c: ['x...............', '................', '................', '................'], tom: ['................', '................', '................', '..........x.x.xx'] } }, { inst: 'brass', chords: 'Em:32 C:16 D:16 Em:32 G:16 B:16', oct: 3, arp: 'x.....x.........', vol: 0.55 }] },
    boss: { bpm: 132, live: [0, 2, 4], tracks: [{ inst: 'brass', seq: 'C4:6 C4:2 Eb4:4 D4:4 C4:12 G3:4 Ab3:6 Ab3:2 C4:4 Eb4:4 D4:12 Bb3:4 C4:4 Eb4:4 G4:4 F#4:4 G4:12 Eb4:4 F4:6 Eb4:2 D4:8 B3:8 D4:8', vol: 1.15 }, { inst: 'strings', chords: 'Cm:32 Ab:16 Gm:16 Cm:16 Eb:16 Fm:16 G:16', arp: 'x.x.xx.x.xx.x.xx', root: true, oct: 2, vol: 1.3 }, { inst: 'grind', chords: 'Cm:32 Ab:16 Gm:16 Cm:16 Eb:16 Fm:16 G:16', bassPat: 'x..x..x...x.x...', vol: 0.9 }, { inst: 'choir', seq: 'C5:32 Eb5:16 D5:16 G5:32 F5:16 D5:16', vol: 0.9 }, { drums: { taiko: ['x..x..x.x..x..x.', 'x..x..x.x.x.x.xx'], k: ['x.......x.......'], s: ['....x.......x...'], c: ['x...............', '................', '................', '................'], anvil: ['................', '............x...'] } }] },
    hush: { bpm: 70, live: [0, 1], tracks: [{ inst: 'pad', chords: 'Am:32 F:32 Dm:32 E:32', oct: 3, vol: 0.9 }, { inst: 'bell', seq: '-:8 E5:8 -:16 -:4 C5:4 -:24 -:8 F5:4 E5:4 -:16 -:16 B4:8 -:8', vol: 0.8 }, { inst: 'violins', seq: 'A4:32 A4:16 C5:16 D5:32 E5:16 G#4:16', vol: 0.5 }, { drums: { taiko: ['o..o............'] }, vol: 0.55 }] },
    hive: { bpm: 104, live: [1, 2, 4], tracks: [{ inst: 'choir', chords: 'F#m:32 G:32 F#m:32 Em:16 G:16', oct: 3, vol: 1 }, { inst: 'grind', chords: 'F#m:32 G:32 F#m:32 Em:16 G:16', bassPat: 'x..x..x...x..x..', vol: 0.8 }, { inst: 'pluck', chords: 'F#m:32 G:32 F#m:32 Em:16 G:16', arp: 'x..o..x..o..x.o.', oct: 4, vol: 0.5 }, { inst: 'horn', seq: '-:16 C#4:8 D4:8 -:16 B3:8 G3:8 -:16 F#4:8 E4:8 G4:12 F#4:4 D4:8 B3:8', vol: 0.9 }, { drums: { tom: ['x..x..x.....x.x.', 'x..x..x...x.x...'], taiko: ['x.......x.......'], anvil: ['................', '..............o.'] }, vol: 0.9 }] },
    final: { bpm: 140, live: [0, 2, 5], tracks: [{ inst: 'brass', seq: HERO + ' ' + HERO2, vol: 1.1 }, { inst: 'guitar', chords: HC + ' ' + HC2, arp: 'x.xxx.xxx.xxx.xx', root: true, oct: 2, vol: 1.1 }, { inst: 'grind', chords: HC + ' ' + HC2, bassPat: 'x.x.x.x.x.x.x.xo', vol: 0.8 }, { inst: 'choir', chords: HC + ' ' + HC2, oct: 4, vol: 0.75 }, { inst: 'strings', chords: HC + ' ' + HC2, arp: 'xxxxxxxxxxxxxxxx', root: true, oct: 4, vol: 0.4 }, { drums: { k: ['x...x...x...x...', 'x...x...x...x.x.'], s: ['....x.......x...', '....x..x....x.xx'], taiko: ['x..x..x.x..x..x.'], h: ['x.x.x.x.x.x.x.x.'], c: ['x...............', '................', 'x...............', '................'] } }] },
    win: { bpm: 112, loop: false, tracks: [{ inst: 'brass', seq: 'D4:4 F#4:4 A4:4 D5:4 F#5:12 E5:4 D5:32' }, { inst: 'choir', chords: 'D:16 G:16 D:32', oct: 4, vol: 0.9 }, { inst: 'bass', chords: 'D:16 G:16 D:32', bassPat: 'x...x...x...x...' }, { drums: { timp: ['x...x...x...x...', 'x.......x...x...', 'x...............', '................'], c: ['................', 'x...............', 'x...............', '................'] } }] },
  };
  const instruments = { grind(a, t, f, d, v) { for (const q of [-9, 9]) a.tone({ t, f, dur: d * 0.8, type: 'sawtooth', g: 0.085 * v, a: 0.004, r: 0.07, detune: q, filter: 1500, filterEnd: 260, q: 5, dist: true, dest: 'music' }); a.tone({ t, f, dur: d * 0.8, type: 'sine', g: 0.2 * v, a: 0.004, r: 0.06, dest: 'music' }); } };
  /** Echo: [seconds, how loud, how dull]. */
  const ECHO = { street: [1.1, 0.2, 3400], open: [1.7, 0.12, 2200], gorge: [2.8, 0.24, 2600], cave: [3.4, 0.34, 1900] };

  const MIX = { chase: 0.5, march: 0.36, hush: 1.6, hive: 0.58, boss: 0.33, win: 1.1, final: 0.33 }; for (const n in SONGS) for (const t of SONGS[n].tracks) t.vol = (t.vol ?? 1) * (MIX[n] ?? 1); // tools/loudness.js
  WW.SONGS = SONGS; WW.INSTRUMENTS = instruments;
  WW.createSound = function () {
    const music = FF.Audio.create({ songs: SONGS, sfx: {}, instruments, prerender: ['menu'], chunk: 32, volumes: () => ({ music: WW.settings.music * duck, sfx: 1 }) }); let duck = 1, want = 1, ctx = null, out = null, wet = null, conv = null, bus = null; const bank = {}, live = new Set(), last = {}, loops = {}, stats = { played: 0, dropped: 0 }; let changed = 0, beat = 0;
    const S = { stats, music, bank, loops, ready: false };
    S.init = () => { music.init(); ctx = music.context; if (!ctx || out) return; out = ctx.createGain(); const lim = ctx.createDynamicsCompressor(); lim.threshold.value = -9; lim.ratio.value = 9; lim.attack.value = 0.002; lim.release.value = 0.14; bus = ctx.createGain(); bus.connect(lim); wet = ctx.createGain(); conv = ctx.createConvolver(); wet.connect(conv); conv.connect(bus); const soft = ctx.createWaveShaper(), c = new Float32Array(1025); for (let i = 0; i < 1025; i++) c[i] = Math.tanh((i / 512 - 1) * 1.5) * 0.82; soft.curve = c; lim.connect(soft); soft.connect(out); S.out = out; out.connect(ctx.destination); S.apply(); S.place('street'); };
    S.apply = () => { if (out) out.gain.value = WW.settings.sfx * 0.9; music.applyVolumes(); };
    /** Works out all the sounds. */
    S.load = (tell = () => {}) => S.loading || (S.loading = (async () => { const D = WW.Dsp, all = D.names.flatMap((n) => { bank[n] = []; return Array.from({ length: D.SOUNDS[n].n }, (_, i) => ({ sound: n, i })); }); let k = 0; await Promise.all(all.map((j) => WW.Work.do(j).then((x) => { bank[j.sound].push(x); tell(++k / all.length); }))); S.ready = true; })());
    const buffer = (n, k) => { const L = bank[n]; if (!L) return null; if (L[k] instanceof Float32Array) { const b = ctx.createBuffer(1, L[k].length, WW.Dsp.SR); b.copyToChannel(L[k], 0); L[k] = b; } return L[k]; };
    S.place = (echo) => { if (!ctx || S.echo === echo) return; S.echo = echo; const [d, g, dull] = ECHO[echo] || ECHO.open, n = floor(d * ctx.sampleRate), b = ctx.createBuffer(2, n, ctx.sampleRate); for (let c = 0; c < 2; c++) { const x = b.getChannelData(c); let y = 0; const k0 = 1 - exp(-6.283 * dull / ctx.sampleRate); for (let i = 0; i < n; i++) { const u = i / n; y += ((random() * 2 - 1) - y) * k0 * (1 - 0.6 * u); x[i] = y * (1 - u) ** 3 * (i < 900 ? i / 900 : 1); } for (let e = 0; e < (echo === 'street' ? 7 : echo === 'gorge' ? 5 : 3); e++) { const o = floor((0.03 + random() * 0.22 * d) * ctx.sampleRate); for (let i = 0; i < 260 && o + i < n; i++) x[o + i] += (random() * 2 - 1) * 0.7 * (1 - i / 260); } } conv.buffer = b; wet.gain.value = g; };
    /** o: v loudness, pan -1 to 1, rate, far (metres away, for dullness), echo, wait (seconds), gap (least seconds between two of these). */
    S.play = (n, o = {}) => {
      if (!ctx || !bank[n] || !bank[n].length || WW.settings.sfx <= 0) return null; const t = ctx.currentTime; if (last[n] !== undefined && t - last[n] < (o.gap ?? 0.03)) return null; if (live.size > 34 && !o.must) { stats.dropped++; return null; } last[n] = t; let k = floor(random() * bank[n].length); if (bank[n].length > 1 && k === S['was' + n]) k = (k + 1) % bank[n].length; S['was' + n] = k; const b = buffer(n, k); if (!b) return null;
      const s = ctx.createBufferSource(), g = ctx.createGain(), nodes = [s, g]; s.buffer = b; s.playbackRate.value = (o.rate || 1) * (1 + (random() - 0.5) * (o.vary ?? 0.07)) * (S.slow || 1); g.gain.value = o.v ?? 1; let e = s; if (o.far > 12) { const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = max(700, 19000 * exp(-o.far / 34)); f.Q.value = 0.4; e.connect(f); e = f; nodes.push(f); } e.connect(g); e = g; if (o.pan && ctx.createStereoPanner) { const p = ctx.createStereoPanner(); p.pan.value = clamp(o.pan, -1, 1); g.connect(p); e = p; nodes.push(p); } e.connect(bus); if (o.echo !== 0) { const w = ctx.createGain(); w.gain.value = o.echo ?? 1; e.connect(w); w.connect(wet); nodes.push(w); }
      s.onended = () => { live.delete(s); for (const q of nodes) try { q.disconnect(); } catch (x) { /* gone */ } }; live.add(s); s.start(t + (o.wait || 0)); stats.played++; return s;
    };
    /** A sound at a place in the world. big: how far it carries, in metres. */
    S.at = (n, p, g, o = {}) => { if (!p) return S.play(n, o); const r = V.sub(p, g.pos), c = g.cam, x = r[0] * c[0] + r[1] * c[4] + r[2] * c[8], d = V.len(r), big = o.big || 16; return S.play(n, { ...o, v: (o.v ?? 1) / (1 + (d / big) ** 1.25), pan: clamp(x / (d + 2) * 1.15, -0.9, 0.9), far: d * 16 / big, echo: (o.echo ?? 1) * (0.6 + min(1.4, d / 26)) }); };
    S.loop = (n, v, o = {}) => { let L = loops[n]; if (v <= 0.001) { if (L) { delete loops[n]; const t = ctx.currentTime; L.g.gain.cancelScheduledValues(t); L.g.gain.setTargetAtTime(0, t, o.fade || 0.12); L.s.stop(t + (o.fade || 0.12) * 5); } return; } if (!ctx || !bank[n] || !bank[n].length) return; if (!L) { const b = buffer(n, 0), s = ctx.createBufferSource(), g = ctx.createGain(), p = ctx.createStereoPanner ? ctx.createStereoPanner() : null; s.buffer = b; s.loop = true; g.gain.value = 0; s.connect(g); if (p) { g.connect(p); p.connect(bus); } else g.connect(bus); s.onended = () => { s.disconnect(); g.disconnect(); if (p) p.disconnect(); }; s.start(0, random() * b.duration); L = loops[n] = { s, g, p }; stats.played++; } const t = ctx.currentTime; L.g.gain.setTargetAtTime(v, t, o.fade || 0.12); if (L.p) L.p.pan.setTargetAtTime(clamp(o.pan || 0, -0.9, 0.9), t, 0.08); if (o.rate) L.s.playbackRate.setTargetAtTime(o.rate, t, 0.1); };
    S.quiet = () => { for (const n in loops) S.loop(n, 0); };
    S.song = (n) => { if (!n) return music.stopMusic(); if (music.current !== n) { changed = performance.now(); music.playMusic(n); } };
    S.duck = (k) => { want = min(want, k); };

    /** What each thing that happens sounds like. */
    S.on = (e, g) => {
      const m = e.m, boss = m && m.K.boss, mp = m && m.world ? [m.world[3], m.world[7] + 1.5, m.world[11]] : m ? (() => { const w = g.at(m); return [w[3], w[7] + 1.5, w[11]]; })() : null, A = (n, o) => S.at(n, mp, g, o), size = m ? { nibbler: 1.3, skeeter: 1.45, bloater: 0.95, licker: 1.08, shellback: 0.82, spitter: 1, brute: 0.6, podship: 0.55 }[m.kind] || 1 : 1;
      switch (e.type) {
        case 'music': S.song(e.song); break;
        case 'cue': S.play('blast', { v: 0.5, far: 60, pan: -0.5, wait: 0.3 }); S.play('blast', { v: 0.4, far: 70, pan: 0.6, wait: 1.1, gap: 0 }); S.play('roar', { v: 0.25, far: 60, wait: 1.8 }); break;
        case 'line': S.play('radio', { v: 0.7, echo: 0 }); if (e.who === 'Emperor Wart') S.play('bigtalk', { v: 0.95, echo: 1.6, wait: 0.1 }); else S.play('talk', { v: 0.5, echo: 0.05, wait: 0.1, rate: 0.86 + ([...e.who].reduce((a, c) => a + c.charCodeAt(0), 0) % 7) * 0.055, vary: 0.02 }); S.duck(0.75); break;
        case 'fire': S.play(e.gun, { v: { rifle: 0.5, scatter: 0.85, zapper: 0.42, launcher: 0.85 }[e.gun], pan: 0.12, gap: 0.02, echo: 0.7, rate: e.hot ? 0.93 : 1 }); break;
        case 'dust': S.at('land', e.p, g, { v: 0.14, gap: 0.12, rate: 1.7 }); break;
        case 'hit': if (e.p) S.at(e.sort === 'weak' ? 'weak' : e.sort === 'shell' ? 'shell' : 'hit', e.p, g, { v: e.sort === 'weak' ? 0.6 : 0.42, gap: e.sort === 'shell' ? 0.07 : 0.045, big: boss ? 45 : 20, rate: boss ? 0.8 : 1 }); break;
        case 'ping': S.at(m ? 'ward' : 'shell', e.p, g, { v: 0.4, gap: 0.05 }); break;
        case 'guardbreak': A('wardbreak', { v: 0.9, big: 24 }); break;
        case 'pop': A('pop', { v: m.kind === 'nibbler' ? 0.62 : 0.85, rate: m.K.big ? 0.62 : size ** 0.5, big: 24 }); if (random() < 0.55 && e.how !== 'end') A('yelp', { v: 0.42, rate: size }); if (m.K.mini) A('bosshurt', { v: 0.8, big: 40, rate: 1.2 }); break;
        case 'blast': S.at('blast', e.p, g, { v: 0.95, big: 30, gap: 0.07, must: true }); S.duck(0.6); break;
        case 'burst': S.at('burst', e.p, g, { v: 0.8, big: 24 }); break;
        case 'break': S.at(e.kind === 'car' ? 'blast' : 'burst', e.p, g, { v: e.kind === 'car' ? 0.7 : 0.55, big: 22 }); break;
        case 'fling': S.at(e.d.kind === 'heavy' || e.d.kind === 'car' ? 'heave' : 'spit', e.d.pos, g, { v: 0.6, gap: 0.07, rate: e.d.own && e.d.own.K.boss ? 0.62 : size, big: e.d.own && e.d.own.K.boss ? 45 : 22 }); break;
        case 'arc': S.at('zapper', e.b, g, { v: 0.3, rate: 1.3, gap: 0.05 }); break;
        case 'enter': if (random() < 0.6 && !m.K.fly) A('croak', { v: 0.4, rate: size, wait: random() * 0.3, gap: 0.15 }); if (e.how === 'rise' && m.seat) A('splash', { v: 0.6, big: 24 }); if (e.how === 'drop') S.at('lash', mp, g, { v: 0.5, rate: 0.5 }); break;
        case 'land': if (e.hard) { A('stomp', { v: 0.95, big: 30 }); A('burst', { v: 0.6, rate: 0.7 }); } else A(m.seat === 'pad' ? 'splash' : 'land', { v: 0.5, rate: m.seat === 'pad' ? 1.3 : size, gap: 0.06 }); break;
        case 'hop': if (random() < 0.4) A('croak', { v: 0.36, rate: size, gap: 0.2 }); break;
        case 'growl': A('growl', { v: 0.75, rate: size, big: 22 }); break;
        case 'leapat': A('snarl', { v: 0.85, rate: size, big: 22 }); break;
        case 'charge': if (boss || e.big) A('deepcharge', { v: 0.85, big: 50, rate: boss ? 1 : 1.5 }); else A('charge', { v: 0.6, rate: e.buzz ? 1.7 : size, big: 24 }); break;
        case 'roar': if (e.boss) { A('roar_' + m.kind, { v: 1, big: 90, must: true, vary: 0.02 }); S.duck(0.35); } else if (boss) { A('bosshurt', { v: 0.8, big: 70, rate: 0.72 }); S.duck(0.7); } else A('roar', { v: 0.95, big: 44 }); break;
        case 'lash': A('lash', { v: 0.85, big: e.big ? 60 : 24, rate: e.big ? 0.66 : 1 }); break;
        case 'tongueoff': A('yelp', { v: 0.85, big: 34, rate: boss ? 0.4 : size }); S.at('weak', e.p, g, { v: 0.8, big: 30 }); break;
        case 'fuse': A('charge', { v: 0.8, rate: 1.6, big: 24 }); break;
        case 'stomp': A('stomp', { v: e.big ? 0.7 : 0.8, big: 44, gap: 0.1 }); break;
        case 'slam': S.at('slam', e.p, g, { v: 1, big: 60, must: true }); if (e.water) S.at('splash', e.p, g, { v: 0.9, big: 50, rate: 0.7 }); S.duck(0.5); break;
        case 'boss': S.play('slam', { v: 0.6, far: 40, rate: 0.7 }); if (g.def.theme === 'town' || g.def.theme === 'falls') S.play('splash', { v: 0.8, rate: 0.55, wait: 0.5 }); break;
        case 'stagger': A(boss ? 'bosshurt' : 'roar', { v: 0.95, big: 70, rate: 1.1 }); S.at('burst', e.p, g, { v: 0.9, big: 40, rate: 0.7 }); break;
        case 'partoff': A('bosshurt', { v: 1, big: 90, rate: 0.85, must: true }); S.at('blast', e.p, g, { v: 0.9, big: 50, gap: 0 }); break;
        case 'phase': S.play('fury', { v: 0.4, rate: 0.6, wait: 0.2 }); break;
        case 'bossdown': A('roar_' + m.kind, { v: 1, big: 100, rate: 0.8, must: true }); S.song(null); break;
        case 'guard': S.play('bubble', { v: 0.55, echo: 0.3 }); break;
        case 'unguard': S.play('bubble', { v: 0.28, rate: 0.72, echo: 0.3 }); break;
        case 'block': S.play(e.fresh ? 'parry' : 'block', { v: 0.85, must: true }); break;
        case 'drained': S.play('drained', { v: 0.8 }); break;
        case 'hurt': S.play('hurt', { v: 0.85, gap: 0.12, echo: 0.2, must: true }); if (e.kind === 'bite') S.play('bite', { v: 0.8, echo: 0.2 }); if (e.kind === 'boom') S.play('blast', { v: 1, rate: 1.1 }); if (e.kind === 'orb' || e.kind === 'heavy' || e.kind === 'dart') S.play('hit', { v: 0.7, rate: 0.7, echo: 0.2 }); break;
        case 'reload': S.play('magout', { v: 0.6, echo: 0.2, pan: 0.15 }); break;
        case 'loaded': S.play('magin', { v: 0.65, echo: 0.2, pan: 0.15 }); break;
        case 'hotload': S.play('hotload', { v: 0.8, echo: 0.3 }); break;
        case 'fumble': S.play('fumble', { v: 0.75, echo: 0.2 }); break;
        case 'gun': S.play('magin', { v: 0.7, rate: 0.85, echo: 0.2 }); break;
        case 'throw': S.play('throw', { v: 0.8, echo: 0.3 }); break;
        case 'take': S.at('take', e.p, g, { v: 0.8, big: 30 }); break;
        case 'medal': S.play('medal', { v: 0.6, wait: 0.05, gap: 0.12 }); break;
        case 'multi': S.play('medal', { v: 0.5, rate: 0.75 + 0.06 * e.n, vary: 0 }); break;
        case 'warn': S.play('warn', { v: 0.6, echo: 0.1, gap: 0.5 }); break;
        case 'furyready': S.play('star', { v: 0.7 }); break;
        case 'fury': S.play('fury', { v: 0.95, must: true }); S.duck(0.5); break;
        case 'furyend': S.play('drained', { v: 0.4, rate: 0.8 }); break;
        case 'out': S.play('drained', { v: 0.9, rate: 0.55, must: true }); S.duck(0.3); break;
        case 'back': S.play('go', { v: 0.95, must: true }); break;
        default:
      }
    };
    /** Every frame: things that hum, buzz and rush. */
    S.frame = (g, dt, place) => {
      if (!ctx) return; if (abs(duck - want) > 0.01 && performance.now() - changed > 500) { duck += (want - duck) * min(1, dt * (want < duck ? 18 : 1.6)); music.applyVolumes(); } want = min(1, want + dt * 1.4); if (!g) return; S.slow = lerp(0.7, 1, clamp((g.slow - 0.4) / 0.6)); S.place(place.echo); S.loop('air_' + g.def.theme, g.out ? 0.12 : g.boss ? 0.26 : 0.36, { fade: 0.6, rate: place.speed ? 0.75 + clamp(g.v / 30, 0, 1.2) * 0.32 : 1 });
      let near = 1e9, pan = 0; for (const m of g.monsters) if (m.kind === 'skeeter' && !m.dead && m.world) { const r = V.sub([m.world[3], m.world[7], m.world[11]], g.pos), d = V.len(r); if (d < near) { near = d; pan = (r[0] * g.cam[0] + r[1] * g.cam[4] + r[2] * g.cam[8]) / (d + 2); } } S.loop('wings', near < 60 ? 0.34 / (1 + (near / 9) ** 1.4) : 0, { pan, rate: near < 7 ? 1.25 : 1 }); const b = g.boss; S.loop('beam', b && b.beam ? 0.6 : 0, { fade: 0.05 }); S.loop('inhale', b && b.inhale ? 0.75 : 0, { fade: 0.25 });
      if (g.hp < 28 && !g.out && !g.done) { beat -= dt; if (beat <= 0) { beat = 0.86; S.play('beat', { v: 0.8, echo: 0 }); } }
    };
    S.suspend = () => music.suspend(); S.resume = () => music.resume(); return S;
  };
})(globalThis.WW);
