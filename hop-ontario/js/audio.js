/* Hop Ontario: music and sound effects for shared/ff-audio.js. All original, all synthesized: a
 * fiddle reel for Peterborough, surf guitar for Whitby, and in Toronto and Ottawa a tune for every stage. */
'use strict';
(function (HO) {
  const instruments = {
    fiddle(a, t, f, d, v) { for (const dt of [-5, 5]) a.tone({ t, f, dur: d * 0.85, type: 'sawtooth', g: 0.055 * v, a: 0.018, r: 0.07, detune: dt, filter: 3000, filterEnd: 1900, q: 1.4, vib: d > 0.3 ? 16 : 5, vibRate: 6, dest: 'music', rev: 0.35 }); a.tone({ t, f: f * 2, dur: d * 0.5, type: 'triangle', g: 0.012 * v, a: 0.01, r: 0.05, dest: 'music' }); },
    squeeze(a, t, f, d, v) { a.tone({ t, f, dur: d * 0.7, type: 'square', g: 0.022 * v, a: 0.02, r: 0.05, filter: 1700, dest: 'music', rev: 0.2 }); a.tone({ t, f, dur: d * 0.7, type: 'sawtooth', g: 0.016 * v, a: 0.02, r: 0.05, detune: 14, filter: 2200, dest: 'music' }); },
    whistle(a, t, f, d, v) { a.tone({ t, f, dur: d * 0.9, type: 'sine', g: 0.11 * v, a: 0.03, r: 0.1, vib: 18, vibRate: 5.5, dest: 'music', rev: 0.5 }); a.tone({ t, f: f * 2, dur: d * 0.8, type: 'triangle', g: 0.012 * v, a: 0.03, r: 0.08, dest: 'music' }); },
    mallet(a, t, f, d, v) { a.tone({ t, f, dur: 0.01, type: 'sine', g: 0.2 * v, a: 0.002, r: 0.38, dest: 'music', rev: 0.35 }); a.tone({ t, f: f * 3.93, dur: 0.01, type: 'sine', g: 0.05 * v, a: 0.001, r: 0.09, dest: 'music' }); },
    surf(a, t, f, d, v) { a.tone({ t, f, dur: d * 0.75, type: 'sawtooth', g: 0.06 * v, a: 0.004, r: 0.16, filter: 3400, filterEnd: 1300, q: 2, vib: 10, vibRate: 7, dest: 'music', rev: 0.75 }); a.tone({ t, f, dur: d * 0.5, type: 'square', g: 0.025 * v, a: 0.004, r: 0.1, detune: 6, filter: 2400, dest: 'music', rev: 0.4 }); },
    synth(a, t, f, d, v) { for (const dt of [-9, 0, 9]) a.tone({ t, f, dur: d * 0.85, type: 'sawtooth', g: 0.032 * v, a: 0.01, r: 0.14, detune: dt, filter: 3600, filterEnd: 1500, q: 2.5, dest: 'music', rev: 0.4 }); },
    sax(a, t, f, d, v) { a.tone({ t, f, dur: d * 0.82, type: 'sawtooth', g: 0.075 * v, a: 0.02, r: 0.07, filter: 1500, filterEnd: 2300, q: 3, vib: d > 0.3 ? 14 : 4, vibRate: 5.5, dest: 'music', rev: 0.3 }); a.tone({ t, f, dur: d * 0.7, type: 'square', g: 0.02 * v, a: 0.02, r: 0.06, filter: 1100, dest: 'music' }); },
    pan(a, t, f, d, v) { a.tone({ t, f, dur: 0.03, type: 'sine', g: 0.19 * v, a: 0.004, r: 0.34, vib: 7, vibRate: 7, dest: 'music', rev: 0.4 }); a.tone({ t, f: f * 2.01, dur: 0.02, type: 'sine', g: 0.085 * v, a: 0.002, r: 0.24, dest: 'music', rev: 0.3 }); a.tone({ t, f: f * 3.02, dur: 0.01, type: 'triangle', g: 0.03 * v, a: 0.002, r: 0.1, dest: 'music' }); },
    clav(a, t, f, d, v) { a.tone({ t, f, dur: 0.03, type: 'sawtooth', g: 0.07 * v, a: 0.002, r: Math.min(0.5, d * 0.8 + 0.1), filter: 5200, filterEnd: 1400, q: 1, dest: 'music', rev: 0.3 }); a.tone({ t, f: f * 2, dur: 0.02, type: 'square', g: 0.02 * v, a: 0.001, r: 0.2, filter: 5200, dest: 'music', rev: 0.2 }); },
    fife(a, t, f, d, v) { a.tone({ t, f, dur: d * 0.8, type: 'square', g: 0.03 * v, a: 0.012, r: 0.05, filter: 3000, vib: d > 0.3 ? 12 : 0, vibRate: 6, dest: 'music', rev: 0.35 }); a.tone({ t, f, dur: d * 0.85, type: 'sine', g: 0.07 * v, a: 0.012, r: 0.06, dest: 'music', rev: 0.35 }); },
  };
  const REEL = 'D:16 D:16 G:16 A:16 D:16 Bm:16 G:8 A:8 D:16 D:16 G:16 D:16 A:16 D:16 G:16 A:16 D:16';
  const LAKE = 'G:16 Em:16 C:16 D:16 G:16 Bm:16 C:16 D:16';
  const FIN = 'D:16 Bb:16 C:16 D:16 Gm:16 D5:16 Em7:8 A:8 D:16 G:16 A:16 Bm:16 G:16 D:16 Em:16 A:16 D:16';
  const SURF = 'Am:16 Am:16 G:16 G:16 F:16 F:16 E:16 E:16 Am:16 C:16 G:16 Dm:16 F:16 Am:16 E:16 Am:16';
  const ROAD = 'Em:16 C:16 G:16 D:16 Em:16 C:16 Am:16 B:16';
  const NIGHT = 'Am:16 F:16 C:16 G:16 Am:16 Dm:16 F:16 E:16';
  const MENU = 'C:16 Am:16 F:16 G:16 C:16 Em:16 F:8 G:8 C:16';
  const MARKET = 'F:16 Dm:16 Gm:16 C7:16 F:16 Dm:16 Bb:8 C7:8 F:16 Bb:16 F:16 G7:16 C7:16 Bb:16 Dm:16 Gm:8 C7:8 F:16';
  const STATION = 'Gm:16 Gm:16 Cm7:16 Gm:16 Eb:16 Cm7:16 D7:16 D7:16 Gm:16 Bb:16 Eb:16 Bb:16 Cm7:16 Gm:8 Eb:8 D7:16 Gm:16';
  const ISLES = 'G:16 C:16 D7:16 G:16 G:16 C:16 D7:16 G:16 C:16 G:16 D7:16 Em:16 C:16 G:8 Em:8 Am:8 D7:8 G:16';
  const CASTLE = 'Dm:16 A:16 Dm:8 C:8 F:16 Gm:8 Dm:8 A:16 Bb:8 A7:8 Dm:16 F:16 C:16 Gm:16 Dm:16 Bb:8 F:8 Gm:8 A:8 Dm:8 A7:8 Dm:16';
  const TOWER = 'Fm:16 Db:16 Ab:16 Eb:16 Fm:16 Db:16 Bbm:16 C:16 Db:16 Eb:16 Fm:16 Ab:16 Db:16 Eb:16 C:16 C7:16';
  const WALTZ = 'C:12 C:12 F:12 G7:12 C:12 Am:12 Dm:12 G7:12 F:12 C:12 Dm:12 Em:12 F:12 C:12 G7:12 C:12';
  const JIG = 'G:12 G:12 C:12 D:12 G:12 Em:12 C:6 D:6 G:12 Em:12 Bm:12 C:12 G:12 Em:12 C:12 Am:6 D:6 G:12';
  const ICE = 'C:16 G:16 Am:16 F:16 C:16 G:16 F:8 G:8 C:16 Am:16 Em:16 F:16 C:16 Dm:16 Am:16 F:8 G7:8 C:16';
  const TANGO = 'Dm:16 Dm:16 Gm:16 Dm:16 Bb:16 Gm:16 A7:16 A7:16 Dm:16 Gm:16 C:16 F:16 Bb:16 Gm:16 A7:16 Dm:16';
  const MARCH = 'Bb:16 F:16 Gm:16 Eb:16 Bb:16 Gm:16 Cm:8 F7:8 Bb:16 Eb:16 Bb:16 F:16 Gm:16 Eb:16 Bb:8 Gm:8 Cm:8 F7:8 Bb:16';
  const SONGS = {
    menu: { bpm: 112, live: [0, 2, 3], tracks: [
      { inst: 'whistle', seq: 'E5:4 G5:4 C6:6 B5:2 A5:4 G5:4 E5:8 F5:4 A5:4 G5:6 E5:2 D5:12 -:4 E5:4 G5:4 C6:6 D6:2 E6:4 D6:4 B5:8 A5:4 F5:4 G5:4 B5:4 C6:12 -:4' },
      { inst: 'mallet', chords: MENU, arp: 'x..x..x...x.x...', oct: 4, vol: 0.55 }, { inst: 'bass', chords: MENU, bassPat: 'x.....x.x...o...' },
      { drums: { k: ['x.......x.x.....'], s: ['....x.......x...'], h: ['x.x.x.x.x.x.x.xx'] }, vol: 0.7 }, { inst: 'pad', chords: MENU, oct: 4, vol: 0.6 }] },
    reel: { bpm: 124, live: [0, 2, 3], tracks: [
      { inst: 'fiddle', seq: 'A4:2 D5:2 F#5:2 D5:2 A5:2 F#5:2 D5:2 F#5:2 E5:2 F#5:2 E5:2 D5:2 B4:2 D5:2 A4:4 B4:2 D5:2 G5:2 D5:2 B5:2 G5:2 D5:2 G5:2 E5:2 G5:2 F#5:2 E5:2 C#5:2 E5:2 A4:4 ' +
        'A4:2 D5:2 F#5:2 D5:2 A5:2 F#5:2 D5:2 F#5:2 E5:2 F#5:2 A5:2 F#5:2 B5:2 A5:2 F#5:2 D5:2 G5:2 F#5:2 E5:2 G5:2 F#5:2 E5:2 D5:2 C#5:2 D5:4 D5:2 E5:2 D5:8 ' +
        'D6:2 A5:2 F#5:2 A5:2 D6:4 A5:4 B5:2 G5:2 D5:2 G5:2 B5:4 G5:4 A5:2 F#5:2 D5:2 F#5:2 A5:2 B5:2 A5:2 F#5:2 E5:2 F#5:2 G5:2 F#5:2 E5:4 A5:4 ' +
        'D6:2 A5:2 F#5:2 A5:2 D6:2 E6:2 D6:2 A5:2 B5:2 A5:2 G5:2 F#5:2 G5:2 B5:2 A5:2 G5:2 F#5:2 E5:2 D5:2 F#5:2 E5:2 D5:2 C#5:2 E5:2 D5:8 D5:4 -:4' },
      { inst: 'squeeze', chords: REEL, arp: '..x...x...x...x.', oct: 4 }, { inst: 'bass', chords: REEL, bassPat: 'x...x...x...x.o.' },
      { drums: { k: ['x...x...x...x...', 'x...x...x..xx...'], s: ['....x.......x...', '....x.......x.xo'], h: ['..x...x...x...x.', '..x.o.x...x.o.x.'], c: ['x...............', '................', '................', '................', '................', '................', '................', '................'] }, vol: 0.85 },
      { inst: 'whistle', seq: '-:128 F#6:8 D6:8 D6:8 B5:8 F#6:8 A5:8 C#6:16 F#6:8 D6:8 G6:8 B5:8 A5:8 C#6:8 D6:16', vol: 0.5 }, { inst: 'pad', chords: REEL, oct: 4, vol: 0.5 }] },
    lake: { bpm: 98, swing: 0.12, live: [0, 2, 3], tracks: [
      { inst: 'whistle', seq: 'D5:6 E5:2 G5:8 B5:6 A5:2 G5:8 E5:6 G5:2 A5:8 A5:12 -:4 D5:6 E5:2 G5:4 B5:4 D6:6 B5:2 F#5:8 G5:6 E5:2 D5:4 E5:4 G5:4 A5:4 F#5:8', vol: 0.9 },
      { inst: 'mallet', chords: LAKE, arp: 'x..x..x..x..x.x.', oct: 4, vol: 0.55 }, { inst: 'bass', chords: LAKE, bassPat: 'x.......x..x....', vol: 0.8 },
      { drums: { k: ['x.........x.....'], s: ['........x.......'], h: ['..o...x...o...x.'] }, vol: 0.55 }, { inst: 'pad', chords: LAKE, oct: 4, vol: 0.9 }, { inst: 'bell', seq: '-:16 B5:8 E6:8 -:16 A5:8 D6:8 -:16 F#6:16 -:16 A6:16', vol: 0.4 }] },
    finale: { bpm: 134, live: [0, 3, 5], tracks: [
      { inst: 'brass', seq: 'D5:6 A4:2 D5:4 F#5:4 F5:6 D5:2 Bb4:8 E5:6 C5:2 E5:4 G5:4 F#5:12 -:4 G5:6 F5:2 D5:4 Bb4:4 A5:6 F#5:2 D5:8 G5:4 B5:4 A5:4 C#5:4 D5:12 -:4 ' +
        'D6:6 B5:2 G5:4 B5:4 C#6:6 A5:2 E5:8 D6:6 C#6:2 B5:4 F#5:4 G5:6 A5:2 B5:8 A5:6 F#5:2 D5:4 A5:4 G5:4 F#5:4 E5:8 E5:4 F#5:4 G5:4 C#6:4 D6:12 -:4', vol: 0.95 },
      { inst: 'strings', chords: FIN, arp: 'x.xxx.xxx.xxx.x.', oct: 3, root: true }, { inst: 'choir', chords: FIN, oct: 4, vol: 0.55 }, { inst: 'bass', chords: FIN, bassPat: 'x..x..x.x..x..x.' },
      { inst: 'violins', seq: '-:128 G6:16 A6:16 F#6:16 D6:16 F#6:16 G6:16 E6:16 D6:16', vol: 0.7 },
      { drums: { k: ['x.......x.......', 'x..x....x.......'], s: ['....x.......x...', '....x.......x.xx'], h: ['..x...x...x...x.'], taiko: ['x..x..x...x.x...', 'x..x..x...xxx.xx'], c: ['x...............', '................', '................', '................'], timp: ['................', '................', '................', '............xxxx'] } }] },
    surf: { bpm: 152, live: [0, 2, 3], tracks: [
      { inst: 'surf', seq: 'A4:2 A4:2 C5:2 A4:2 E5:4 D5:2 C5:2 A4:2 A4:2 C5:2 D5:2 C5:4 A4:4 G4:2 G4:2 B4:2 G4:2 D5:4 C5:2 B4:2 G4:2 G4:2 B4:2 C5:2 B4:4 G4:4 F4:2 F4:2 A4:2 F4:2 C5:4 B4:2 A4:2 F4:2 A4:2 C5:2 F5:2 E5:4 C5:4 E5:4 D5:4 C5:4 B4:4 G#4:4 B4:4 E5:8 ' +
        'A5:6 G5:2 E5:4 C5:4 E5:6 D5:2 C5:4 E5:4 D5:6 B4:2 G4:4 B4:4 F5:6 E5:2 D5:4 A4:4 C5:4 F5:4 A5:4 G5:4 E5:6 C5:2 A4:8 B4:4 E5:4 G#5:4 B5:4 A5:12 -:4' },
      { inst: 'guitar', chords: SURF, arp: '..x...x...x...x.', oct: 3, vol: 0.7 }, { inst: 'bass', chords: SURF, bassPat: 'x.x.o.x.x.x.o.x.' },
      { drums: { k: ['x.......x.x.....'], s: ['....x..x....x...', '....x..x....x.xx'], h: ['x.x.x.x.x.x.x.x.'], tom: ['................', '................', '................', '........x.x.xxxx'], c: ['x...............', '................', '................', '................'] }, vol: 0.9 }, { inst: 'pad', chords: SURF, oct: 4, vol: 0.45 }] },
    highway: { bpm: 138, live: [0, 2, 3], tracks: [
      { inst: 'synth', seq: 'B4:4 E5:4 G5:6 F#5:2 E5:4 G5:4 C6:8 B5:6 A5:2 G5:4 D5:4 F#5:12 -:4 B4:4 E5:4 G5:6 A5:2 B5:4 C6:4 E6:8 D6:6 C6:2 A5:4 E5:4 D#5:4 F#5:4 B5:8' },
      { inst: 'synth', chords: ROAD, arp: 'x.xx.x.xx.xx.x.x', oct: 3, root: true, vol: 0.7 }, { inst: 'bass', chords: ROAD, bassPat: 'x.xxx.xxx.xxx.xx' },
      { drums: { k: ['x...x...x...x...'], s: ['....x.......x...', '....x.......x.xx'], h: ['..x...x...x...x.', '..x.x.x...x.x.x.'], c: ['x...............', '................', '................', '................'] } }, { inst: 'pad', chords: ROAD, oct: 4, vol: 0.8 }, { inst: 'bell', seq: '-:32 D6:4 B5:4 G5:8 -:16 -:32 E6:4 C6:4 A5:8 D#6:16', vol: 0.4 }] },
    night: { bpm: 116, live: [0, 3, 4], tracks: [
      { inst: 'bell', seq: 'E5:4 A5:4 C6:8 A5:4 F5:4 C6:8 G5:4 C6:4 E6:8 D6:12 -:4 E5:4 A5:4 C6:4 E6:4 F6:6 E6:2 D6:8 C6:4 A5:4 F5:4 C6:4 B5:8 G#5:8', vol: 1.1 },
      { inst: 'strings', chords: NIGHT, arp: 'x..x..x.x..x..x.', oct: 3, vol: 0.9 }, { inst: 'choir', chords: NIGHT, oct: 4, vol: 0.6 }, { inst: 'bass', chords: NIGHT, bassPat: 'x..x....x..x..o.' },
      { drums: { k: ['x.....x.x.......'], s: ['....x.......x...'], h: ['x.xxx.xxx.xxx.xx'], taiko: ['x...............', '..........x.x...'] }, vol: 0.75 }, { inst: 'horn', seq: '-:64 A3:16 D4:16 F4:16 E4:16', vol: 0.8 }] },
    market: { bpm: 116, swing: 0.22, live: [0, 2, 3], tracks: [
      { inst: 'sax', seq: 'C5:2 D5:2 F5:4 A5:4 G5:2 F5:2 D5:4 F5:2 D5:2 C5:6 -:2 Bb4:2 D5:2 G5:4 F5:2 E5:2 D5:4 E5:4 G5:2 E5:2 C5:6 -:2 F5:2 F5:2 A5:4 C6:4 A5:2 G5:2 F5:4 D5:4 A5:6 -:2 Bb5:4 A5:2 G5:2 G5:2 F5:2 E5:4 F5:6 C5:2 F5:4 -:4 ' +
        'D6:6 C6:2 Bb5:4 F5:4 C6:6 A5:2 F5:8 B5:4 A5:2 G5:2 D5:4 F5:4 E5:4 G5:4 C6:6 -:2 D6:4 D6:2 C6:2 Bb5:4 D5:4 F5:4 A5:4 D6:4 A5:4 Bb5:4 G5:2 Bb5:2 E5:4 G5:4 F5:10 -:6' },
      { inst: 'squeeze', chords: MARKET, arp: '..x...x...x..ox.', oct: 4, vol: 1.1 }, { inst: 'bass', chords: MARKET, bassPat: 'x..x..o.x...x.o.' },
      { drums: { k: ['x.....x.x.......', 'x.....x.x..x....'], s: ['....x.......x...', '....x.......x..x'], h: ['x.x.x.x.x.x.x.xx'], tom: ['................', '................', '................', '..........x.x.x.'] }, vol: 0.8 },
      { inst: 'mallet', seq: '-:128 F5:4 -:4 D5:4 -:4 A5:4 -:4 F5:4 -:4 G5:4 -:4 B5:4 -:4 E5:4 -:4 G5:4 -:4 Bb5:4 -:4 F5:4 -:4 A5:4 -:4 F5:4 -:4 G5:4 -:4 E5:4 -:4 F5:10 -:6', vol: 0.6 }] },
    station: { bpm: 158, swing: 0.3, live: [0, 2, 3], tracks: [
      { inst: 'brass', seq: 'G4:2 Bb4:2 D5:4 F5:2 D5:2 G5:4 -:4 F5:2 D5:2 Bb4:4 G4:4 C5:2 Eb5:2 G5:4 Bb5:2 G5:2 Eb5:4 D5:10 -:6 Eb5:4 G5:4 Bb5:2 G5:2 F5:4 Eb5:4 C5:2 Eb5:2 G5:4 Eb5:4 F#5:2 A5:2 D5:4 C5:2 A4:2 F#4:4 A4:12 -:4 ' +
        'Bb5:4 G5:2 Bb5:2 D6:4 Bb5:4 F5:4 D5:2 F5:2 Bb5:8 G5:4 Eb5:2 G5:2 Bb5:4 G5:4 F5:12 -:4 Eb5:2 Eb5:2 G5:4 C6:4 Bb5:4 D6:4 Bb5:4 G5:4 Bb5:4 A5:2 F#5:2 D5:4 A5:4 C6:4 G5:4 D5:2 F5:2 G5:4 -:4' },
      { inst: 'guitar', chords: STATION, arp: '....x.......x...', oct: 3, vol: 0.6 }, { inst: 'bass', chords: STATION, bassPat: 'x...x.o.x...o.x.' },
      { drums: { k: ['x.......x.......'], s: ['x.xox.xox.xox.xo'], h: ['....x..x....x..x'], c: ['x...............', '................', '................', '................', '................', '................', '................', '................'] }, vol: 0.62 },
      { inst: 'sax', chords: STATION, arp: 'x.....x.........', oct: 4, vol: 0.45 }] },
    islands: { bpm: 114, live: [0, 2, 3], tracks: [
      { inst: 'pan', seq: 'B5:3 D6:3 B5:2 G5:4 D5:4 E5:3 G5:3 C6:2 G5:4 A5:4 F#5:3 A5:3 C6:2 A5:4 F#5:4 G5:3 B5:3 D6:2 G5:6 -:2 B5:3 D6:3 B5:2 G5:4 B5:4 C6:3 E6:3 C6:2 G5:4 E5:4 D6:3 C6:3 A5:2 F#5:4 A5:4 G5:12 -:4 ' +
        'E6:3 E6:3 D6:2 C6:4 G5:4 D6:3 B5:3 G5:2 D5:8 F#5:3 A5:3 D6:2 C6:4 A5:4 B5:6 G5:2 E5:8 E6:3 C6:3 G5:2 C6:4 E6:4 D6:3 B5:3 G5:2 E5:4 G5:4 C6:3 A5:3 E5:2 F#5:4 A5:4 G5:3 D5:3 G5:6 -:4', vol: 1.1 },
      { inst: 'pluck', chords: ISLES, arp: '..x..xx...x..xx.', oct: 4, vol: 0.5 }, { inst: 'bass', chords: ISLES, bassPat: 'x.....x.o...x...' },
      { drums: { k: ['x.......x.......'], s: ['...o..x....o..x.'], h: ['x.xxx.xxx.xxx.xx'], tom: ['............x.x.', '................'] }, vol: 0.6 }, { inst: 'whistle', seq: '-:128 G5:16 B5:16 A5:16 G5:16 C6:16 B5:8 G5:8 A5:8 F#5:8 G5:16', vol: 0.4 }] },
    castle: { bpm: 112, live: [0, 2, 3], tracks: [
      { inst: 'clav', seq: 'D5:2 E5:2 F5:2 A5:2 D6:4 A5:4 C#6:2 B5:2 A5:2 G5:2 E5:4 A5:4 F5:2 G5:2 A5:4 E5:2 F5:2 G5:4 F5:2 E5:2 F5:2 G5:2 A5:8 Bb5:4 G5:4 A5:4 F5:4 E5:2 F5:2 G5:2 E5:2 C#5:8 D5:2 F5:2 Bb5:4 A5:2 G5:2 E5:4 D5:12 -:4 ' +
        'C6:4 A5:2 C6:2 F6:4 C6:4 E6:2 D6:2 C6:4 G5:8 Bb5:2 A5:2 G5:4 D6:4 Bb5:4 A5:12 -:4 D6:2 C6:2 Bb5:4 C6:2 Bb5:2 A5:4 Bb5:2 A5:2 G5:4 A5:2 G5:2 E5:4 F5:2 A5:2 D6:4 C#6:4 E5:4 D5:12 -:4', vol: 1.15 },
      { inst: 'strings', chords: CASTLE, arp: 'x...x.x.x...x.x.', oct: 3, vol: 0.75 }, { inst: 'bass', chords: CASTLE, bassPat: 'x.......x...o...', vol: 0.85 },
      { drums: { k: ['x.......x.......'], tom: ['....x.......x.x.', '....x.......xxx.'], h: ['x...x.x.x...x.x.'], timp: ['x...............', '................', '................', '................'] }, vol: 0.7 }, { inst: 'horn', seq: '-:128 F4:16 E4:16 D4:16 A4:16 D4:8 C4:8 D4:8 C#4:8 D4:8 E4:8 D4:16', vol: 0.8 }] },
    tower: { bpm: 126, live: [0, 2, 3], tracks: [
      { inst: 'synth', seq: 'C5:6 F5:6 G5:4 Ab5:8 F5:8 Eb5:6 C5:6 Eb5:4 G5:8 Bb5:8 Ab5:6 G5:6 F5:4 Ab5:8 Db6:8 C6:6 Bb5:6 F5:4 G5:12 -:4 ' +
        'F6:6 Eb6:6 Db6:4 Eb6:8 Bb5:8 C6:6 Ab5:6 F5:4 Eb5:8 Ab5:8 F5:4 Ab5:4 Db6:4 F6:4 G6:6 Eb6:6 Bb5:4 C6:8 E6:8 G6:4 E6:4 C6:4 -:4' },
      { inst: 'synth', chords: TOWER, arp: 'x.xx.xx.x.xx.xx.', oct: 3, root: true, vol: 0.75 }, { inst: 'bass', chords: TOWER, bassPat: 'x.x.x.x.x.x.x.o.' },
      { drums: { k: ['x...x...x...x...'], s: ['....x.......x...', '....x.......x..x'], h: ['..x...x...x...x.', '..x.x.x...x.x.x.'], c: ['x...............', '................', '................', '................', '................', '................', '................', '................'] }, vol: 0.9 },
      { inst: 'pad', chords: TOWER, oct: 4, vol: 1 }, { inst: 'bell', chords: TOWER, arp: 'x.......o.......', oct: 5, vol: 0.18 }] },
    tulips: { bpm: 132, live: [0, 2, 3], tracks: [ // a waltz: three beats of four steps
      { inst: 'whistle', seq: 'G5:8 E5:4 G5:8 C6:4 A5:8 F5:4 D5:8 G5:4 E5:8 G5:4 C6:8 A5:4 F5:4 A5:4 D6:4 B5:12 C6:8 A5:4 G5:8 E5:4 F5:4 E5:4 D5:4 G5:12 A5:4 B5:4 C6:4 E6:8 C6:4 D6:4 B5:4 G5:4 C6:8 -:4', vol: 0.95 },
      { inst: 'mallet', chords: WALTZ, arp: '....x...x...', oct: 4, vol: 0.5 }, { inst: 'bass', chords: WALTZ, bassPat: 'x...........' },
      { drums: { k: ['x...........x...', '........x.......', '....x...........'], h: ['....x...x.......', 'x...x.......x...', 'x.......x...x...'] }, vol: 0.55 },
      { inst: 'violins', seq: '-:96 A4:12 G4:12 A4:12 B4:12 C5:12 C5:12 B4:12 C5:12', vol: 0.7 }, { inst: 'pad', chords: WALTZ, oct: 4, vol: 0.6 }] },
    locks: { bpm: 172, live: [0, 2, 3], tracks: [ // a jig: two beats of three
      { inst: 'fiddle', seq: 'G5:4 D5:2 B4:2 D5:2 G5:2 B5:4 A5:2 G5:2 F#5:2 G5:2 E5:4 G5:2 C6:2 B5:2 A5:2 F#5:6 D5:6 G5:4 D5:2 B4:2 D5:2 G5:2 B5:2 C6:2 B5:2 G5:6 A5:2 G5:2 E5:2 F#5:2 G5:2 A5:2 G5:10 -:2 ' +
        'E6:4 B5:2 G5:2 B5:2 E6:2 D6:4 B5:2 F#5:6 C6:2 D6:2 C6:2 B5:2 A5:2 G5:2 D5:6 G5:6 E6:4 D6:2 B5:2 G5:2 B5:2 C6:4 A5:2 G5:2 E5:2 G5:2 A5:2 B5:2 C6:2 A5:2 F#5:2 D5:2 G5:8 -:4' },
      { inst: 'squeeze', chords: JIG, arp: '..x.x...x.x.', oct: 4, vol: 0.9 }, { inst: 'bass', chords: JIG, bassPat: 'x.....x.....' },
      { drums: { k: ['x.....x.....x...', '..x.....x.....x.', '....x.....x.....'], h: ['....x.....x.....', 'x.....x.....x...', '..x.....x.....x.'], s: ['................', '................', '..........o.....'] }, vol: 0.75 }, { inst: 'whistle', seq: '-:96 B5:12 F#5:12 G5:12 D6:12 B5:12 G5:12 E5:6 F#5:6 G5:12', vol: 0.4 }] },
    skate: { bpm: 118, swing: 0.1, live: [0, 2, 3], tracks: [
      { inst: 'mallet', seq: 'E5:4 G5:4 C6:6 B5:2 D6:4 B5:4 G5:8 C6:4 B5:2 A5:2 E5:4 A5:4 A5:4 G5:2 F5:2 C6:8 E6:4 D6:2 C6:2 G5:4 C6:4 B5:4 D6:4 G5:8 A5:4 C6:4 B5:4 D6:4 C6:12 -:4 ' +
        'A5:4 C6:4 E6:6 D6:2 B5:4 G5:4 E5:8 F5:4 A5:4 C6:4 F6:4 E6:12 -:4 D6:4 F6:2 E6:2 D6:4 A5:4 C6:4 E6:4 A5:8 A5:4 C6:4 B5:4 F6:4 E6:4 G5:4 C6:6 -:2', vol: 1.1 },
      { inst: 'pluck', chords: ICE, arp: '..x...x...x.x...', oct: 4, vol: 0.5 }, { inst: 'bass', chords: ICE, bassPat: 'x...x...x...o.x.', vol: 0.85 },
      { drums: { k: ['x.......x.......'], s: ['....x.......x...'], h: ['x.xxx.xxx.xxx.xx'], anvil: ['x...x...x...x...', '................'] }, vol: 0.6 }, { inst: 'bell', chords: ICE, arp: 'x...............', oct: 5, vol: 0.28 }, { inst: 'pad', chords: ICE, oct: 4, vol: 0.7 }] },
    spider: { bpm: 122, live: [0, 2, 3], tracks: [ // a sneaky tango on tiptoe
      { inst: 'pluck', seq: 'D5:2 -:2 D5:2 E5:2 F5:4 E5:2 D5:2 C#5:2 -:2 D5:2 -:2 A4:6 -:2 G4:2 -:2 Bb4:2 D5:2 G5:4 F5:2 E5:2 F5:2 -:2 E5:2 -:2 D5:6 -:2 Bb5:2 -:2 A5:2 G5:2 F5:4 D5:4 G5:2 -:2 F5:2 Eb5:2 D5:4 Bb4:4 A4:2 C#5:2 E5:2 G5:2 Bb5:4 A5:4 C#5:2 -:2 E5:2 -:2 A5:6 -:2 ' +
        'D6:4 C#6:2 D6:2 A5:4 F5:4 Bb5:4 A5:2 Bb5:2 G5:4 D5:4 E5:2 -:2 G5:2 -:2 C6:4 Bb5:2 G5:2 A5:2 -:2 F5:2 -:2 C5:6 -:2 D5:2 -:2 F5:2 -:2 Bb5:4 A5:2 F5:2 G5:4 Bb5:4 Eb6:4 D6:4 C#6:2 -:2 Bb5:2 A5:2 G5:2 F5:2 E5:4 D5:2 -:2 A4:2 -:2 D4:4 -:4', vol: 1.2 },
      { inst: 'strings', chords: TANGO, arp: 'x...x...x...x.x.', oct: 3 }, { inst: 'bass', chords: TANGO, bassPat: 'x.....x.x...o...' },
      { drums: { k: ['x.......x.......'], s: ['............x.xx', '............x...'], h: ['....x.......x...'], tom: ['x.....x.........', 'x.....x.......x.'] }, vol: 0.7 }, { inst: 'choir', chords: TANGO, oct: 4, vol: 0.5 }, { inst: 'violins', seq: '-:128 D5:16 D5:16 E5:16 F5:16 F5:16 G5:16 C#5:16 D5:16', vol: 0.6 }] },
    parade: { bpm: 120, live: [0, 2, 3], tracks: [
      { inst: 'fife', seq: 'F5:2 G5:2 F5:2 D5:2 Bb5:4 F5:4 A5:2 Bb5:2 C6:2 A5:2 F5:8 G5:2 A5:2 Bb5:2 G5:2 D6:4 Bb5:4 G5:4 Bb5:4 Eb6:8 D6:2 C6:2 Bb5:2 A5:2 Bb5:4 F5:4 G5:2 F5:2 G5:2 A5:2 Bb5:4 D6:4 Eb6:4 C6:4 A5:4 C6:4 Bb5:10 -:6 ' +
        'G5:4 Bb5:2 Eb6:2 G6:4 Eb6:4 F6:4 D6:2 Bb5:2 F5:8 A5:2 C6:2 F6:4 Eb6:4 C6:4 D6:4 Bb5:2 G5:2 D5:8 G5:4 Bb5:2 Eb6:2 G6:4 F6:4 D6:2 Eb6:2 F6:4 D6:4 Bb5:4 C6:4 Eb6:4 A5:4 C6:4 Bb5:8 Bb5:4 -:4', vol: 1.15 },
      { inst: 'brass', chords: MARCH, arp: '....x...x...x...', oct: 3, vol: 0.32 }, { inst: 'bass', chords: MARCH, bassPat: 'x.......o.......', vol: 1.1 },
      { drums: { k: ['x.......x.......'], s: ['x..xx.x.x..xx.xx', 'x..xx.x.x.xxxxxx'], c: ['x...............', '................', '................', '................'], timp: ['................', '................', '................', '........x...x.x.'] }, vol: 0.7 },
      { inst: 'horn', seq: '-:128 Eb4:8 G4:8 D4:8 F4:8 C4:8 F4:8 G4:16 Eb4:8 G4:8 F4:8 G4:8 Eb4:8 F4:8 D4:16', vol: 1 }, { inst: 'strings', chords: MARCH, arp: 'x.xxx.xxx.xxx.xx', oct: 3, root: true, vol: 0.6 }] },
    travel: { bpm: 138, live: [0, 2, 3], tracks: [ // off we go: for the trips on the map
      { inst: 'whistle', seq: 'D5:2 E5:2 G5:4 B5:4 G5:2 A5:2 B5:4 D6:4 B5:8 C6:4 B5:2 A5:2 G5:4 E5:4 A5:12 -:4 D5:2 E5:2 G5:4 B5:4 G5:2 A5:2 B5:4 D6:4 E6:8 D6:4 C6:2 B5:2 A5:4 F#5:4 G5:12 -:4' },
      { inst: 'squeeze', chords: 'G:16 Em:16 C:16 D:16 G:16 Em:16 D:16 G:16', arp: '..x...x...x...x.', oct: 4 }, { inst: 'bass', chords: 'G:16 Em:16 C:16 D:16 G:16 Em:16 D:16 G:16', bassPat: 'x...o...x...o.x.' },
      { drums: { k: ['x.......x.......'], s: ['....x.......x..x'], h: ['x.xxx.xxx.xxx.xx'], c: ['x...............', '................', '................', '................'] }, vol: 0.8 }, { inst: 'mallet', chords: 'G:16 Em:16 C:16 D:16 G:16 Em:16 D:16 G:16', arp: 'x..x..x...x.x...', oct: 5, vol: 0.4 }] },
    win: { bpm: 132, loop: false, tracks: [{ inst: 'fiddle', seq: 'D5:2 F#5:2 A5:2 D6:2 A5:2 D6:2 F#6:12', vol: 1.2 }, { inst: 'brass', seq: 'D4:4 F#4:4 A4:4 D5:12' }, { inst: 'pad', chords: 'D:8 G:4 D:16', oct: 4 }, { inst: 'bass', chords: 'D:8 G:4 D:16', bassPat: 'x...x...x.......' }, { drums: { k: ['x...x...x.......'], s: ['..x...x.x.......'], c: ['........x.......'] } }] },
    over: { bpm: 96, loop: false, tracks: [{ inst: 'horn', seq: 'E4:4 D4:4 C4:4 B3:12' }, { inst: 'pluck', chords: 'Am:8 E:16', arp: 'x.x.x.x.x.......', oct: 4 }] },
  };

  // Evens out the loudness, so no stage is a shout or a whisper. Measured with tools/loudness.js.
  const MIX = { menu: 1.1, reel: 0.85, lake: 1.5, finale: 0.36, surf: 0.8, highway: 0.68, night: 0.8, win: 1, over: 2.4, market: 0.93, station: 1.1, islands: 1.28, castle: 1.25, tower: 0.82, tulips: 1.8, locks: 1.12, skate: 1.4, spider: 1.15, parade: 1.12, travel: 1 };
  for (const k in SONGS) for (const t of SONGS[k].tracks) t.vol = (t.vol === undefined ? 1 : t.vol) * MIX[k];

  const R = Math.random;
  const bell = (a, f, t, g = 0.2, r = 0.5) => { a.tone({ t, f, dur: 0.01, type: 'sine', g, r, rev: 0.4 }); a.tone({ t, f: f * 2.76, dur: 0.01, type: 'sine', g: g * 0.4, r: r * 0.5 }); };
  const SFX = {
    hop(a) { const f = 270 + R() * 50; a.tone({ f, slide: f * 2.1, slideT: 0.08, dur: 0.05, type: 'triangle', g: 0.2, r: 0.06 }); a.tone({ f: f * 1.5, slide: f * 2.8, slideT: 0.07, dur: 0.03, type: 'sine', g: 0.08, r: 0.04 }); },
    land(a) { a.noise({ dur: 0.012, g: 0.07, f: 900, r: 0.04 }); },
    wood(a) { a.tone({ f: 190, slide: 130, dur: 0.02, type: 'triangle', g: 0.22, r: 0.08 }); a.noise({ dur: 0.02, g: 0.05, f: 1400, r: 0.05 }); },
    plop(a) { a.tone({ f: 330, slide: 620, slideT: 0.06, dur: 0.04, type: 'sine', g: 0.16, r: 0.06 }); },
    bonk(a) { a.tone({ f: 150, slide: 90, dur: 0.05, type: 'square', g: 0.09, r: 0.08, filter: 900 }); },
    splash(a) { a.noise({ dur: 0.12, g: 0.42, f: 1100, fEnd: 3800, ft: 'bandpass', q: 0.6, r: 0.5, rev: 0.4 }); for (let i = 0; i < 5; i++) a.tone({ t: a.now + 0.1 + i * 0.07, f: 300 + R() * 500, slide: 900 + R() * 500, slideT: 0.05, dur: 0.03, type: 'sine', g: 0.09, r: 0.05 }); },
    squash(a) { a.noise({ dur: 0.04, g: 0.4, f: 500, r: 0.16 }); a.tone({ f: 320, slide: 60, slideT: 0.24, dur: 0.2, type: 'sawtooth', g: 0.18, r: 0.1, filter: 1300 }); a.tone({ t: a.now + 0.16, f: 90, slide: 200, slideT: 0.1, dur: 0.09, type: 'sine', g: 0.3, r: 0.14 }); },
    peck(a) { a.noise({ dur: 0.03, g: 0.35, f: 2600, r: 0.05 }); a.tone({ f: 700, slide: 190, slideT: 0.3, dur: 0.24, type: 'square', g: 0.09, r: 0.1, filter: 1800 }); },
    zoom(a) { a.tone({ f: 260, slide: 1500, slideT: 0.45, dur: 0.4, type: 'sawtooth', g: 0.09, r: 0.15, filter: 2600 }); a.noise({ dur: 0.2, g: 0.3, f: 700, fEnd: 3400, r: 0.3 }); },
    ribbit(a) { for (const [d, f] of [[0, 150], [0.13, 205]]) for (let i = 0; i < 4; i++) a.tone({ t: a.now + d + i * 0.024, f: f * (1 + i * 0.05), dur: 0.012, type: 'sawtooth', g: 0.16, r: 0.014, filter: 1500, q: 4 }); },
    fly(a, n) { const k = [0, 4, 7, 12][Math.min(3, (n || 1) - 1)], f = a.mtof(79 + k); bell(a, f, a.now, 0.2); bell(a, f * 1.26, a.now + 0.07, 0.17); bell(a, f * 1.5, a.now + 0.14, 0.2, 0.8); },
    close(a) { a.noise({ dur: 0.05, g: 0.22, f: 500, fEnd: 2600, ft: 'bandpass', q: 1.5, r: 0.22 }); for (const f of [392, 494]) a.tone({ f, dur: 0.16, type: 'square', g: 0.05, r: 0.05, filter: 1700 }); },
    honk(a) { for (const o of [0, 0.17]) a.tone({ t: a.now + o, f: 330, slide: 250, dur: 0.09, type: 'sawtooth', g: 0.16, r: 0.04, filter: 1100, q: 6 }); },
    checkpoint(a) { [72, 76, 79, 84].forEach((m, i) => a.tone({ t: a.now + i * 0.065, f: a.mtof(m), dur: 0.05, type: 'triangle', g: 0.17, r: 0.16, rev: 0.3 })); },
    bong(a) { for (let i = 0; i < 3; i++) { const t = a.now + i * 0.95; for (const [f, g, r] of [[131, 0.4, 2.4], [262, 0.16, 1.8], [314, 0.13, 1.5], [392, 0.08, 1.2], [524, 0.06, 0.8]]) a.tone({ t, f, dur: 0.02, type: 'sine', g, r, rev: 0.7 }); a.noise({ t, dur: 0.01, g: 0.14, f: 2200, r: 0.05 }); } },
    brakes(a) { a.tone({ f: 1900, slide: 1350, slideT: 0.3, dur: 0.24, type: 'sawtooth', g: 0.025, r: 0.1, filter: 3200, q: 5 }); },
    crossing(a) { for (let i = 0; i < 7; i++) bell(a, i % 2 ? 740 : 880, a.now + i * 0.24, 0.13, 0.3); },
    toot(a) { for (const o of [0, 0.3]) for (const f of [784, 988]) a.tone({ t: a.now + o, f, dur: 0.16, type: 'triangle', g: 0.13, r: 0.07, vib: 12 }); for (let i = 0; i < 5; i++) bell(a, 1320, a.now + 0.6 + i * 0.16, 0.07, 0.16); },
    train(a) { for (const f of [311, 370, 466, 554]) a.tone({ f, dur: 0.9, type: 'sawtooth', g: 0.05, a: 0.05, r: 0.35, filter: 1500, rev: 0.5 }); a.noise({ dur: 1.5, g: 0.42, a: 0.2, f: 260, fEnd: 900, r: 0.7 }); for (let i = 0; i < 9; i++) a.noise({ t: a.now + 0.2 + i * 0.16, dur: 0.02, g: 0.16, f: 1500, r: 0.05 }); },
    minitrain(a) { for (let i = 0; i < 10; i++) a.noise({ t: a.now + i * 0.17, dur: 0.05, g: 0.12, f: 1300, ft: 'bandpass', r: 0.06 }); },
    foam(a) { a.noise({ dur: 0.9, a: 0.6, g: 0.16, f: 3200, ft: 'highpass', r: 0.4 }); },
    wave(a) { a.noise({ dur: 0.7, a: 0.25, g: 0.5, f: 420, fEnd: 2200, r: 0.9, rev: 0.4 }); a.noise({ t: a.now + 0.3, dur: 0.5, a: 0.2, g: 0.16, f: 4200, ft: 'highpass', r: 0.7 }); },
    squawk(a) { for (const o of [0, 0.2]) a.tone({ t: a.now + o, f: 520, slide: 330, dur: 0.12, type: 'sawtooth', g: 0.11, r: 0.05, filter: 1500, q: 7, vib: 60, vibRate: 32 }); },
    rumble(a) { a.noise({ dur: 1.2, a: 0.9, g: 0.4, f: 160, fEnd: 420, r: 0.3 }); for (let i = 0; i < 8; i++) a.tone({ t: a.now + i * 0.16, f: 180 + i * 34, slide: 320 + i * 60, slideT: 0.06, dur: 0.04, type: 'sine', g: 0.1, r: 0.05 }); },
    burst(a) { a.noise({ dur: 1.1, g: 0.6, f: 900, fEnd: 4800, ft: 'bandpass', q: 0.5, r: 1.1, rev: 0.4 }); a.tone({ f: 70, slide: 40, dur: 0.3, type: 'sine', g: 0.5, r: 0.4 }); },
    launch(a) { a.tone({ f: 300, slide: 1700, slideT: 0.42, dur: 0.4, type: 'sine', g: 0.17, r: 0.1, vib: 30, vibRate: 11 }); a.tone({ t: a.now + 0.46, f: 1700, slide: 420, slideT: 0.4, dur: 0.38, type: 'sine', g: 0.13, r: 0.1, vib: 30, vibRate: 11 }); },
    gate(a) { a.tone({ f: 330, dur: 0.05, type: 'square', g: 0.06, r: 0.04, filter: 1200 }); a.tone({ t: a.now + 0.1, f: 247, dur: 0.09, type: 'square', g: 0.06, r: 0.05, filter: 1200 }); },
    star(a, n) { const f = a.mtof(76 + (n || 0) * 5); for (const [m, d] of [[1, 0], [1.25, 0.05], [1.5, 0.1], [2, 0.15]]) bell(a, f * m, a.now + d, 0.2, 0.9); a.noise({ dur: 0.05, g: 0.1, f: 6000, ft: 'highpass', r: 0.4 }); },
    ui(a) { a.tone({ f: 520, slide: 780, slideT: 0.05, dur: 0.03, type: 'triangle', g: 0.13, r: 0.05 }); },
    go(a) { [67, 72, 76].forEach((m, i) => a.tone({ t: a.now + i * 0.06, f: a.mtof(m), dur: 0.06, type: 'square', g: 0.06, r: 0.1, filter: 2600 })); },
    chatter(a) { for (let i = 0; i < 5; i++) a.tone({ t: a.now + i * 0.055, f: 620 + R() * 240, slide: 880 + R() * 200, slideT: 0.03, dur: 0.02, type: 'sawtooth', g: 0.05, r: 0.02, filter: 2400, q: 5 }); },
    doors(a) { a.noise({ dur: 0.32, a: 0.03, g: 0.2, f: 2600, fEnd: 900, r: 0.2 }); a.tone({ t: a.now + 0.3, f: 120, slide: 80, dur: 0.05, type: 'triangle', g: 0.25, r: 0.08 }); },
    chime(a) { [79, 72, 76].forEach((m, i) => bell(a, a.mtof(m), a.now + i * 0.2, 0.2, 0.55)); },
    tunnel(a) { a.tone({ f: 420, slide: 90, slideT: 0.24, dur: 0.24, type: 'sine', g: 0.22, r: 0.1 }); a.noise({ dur: 0.35, a: 0.1, g: 0.16, f: 400, r: 0.25, rev: 0.6 }); a.tone({ t: a.now + 0.62, f: 160, slide: 640, slideT: 0.12, dur: 0.12, type: 'sine', g: 0.22, r: 0.1 }); },
    whistleup(a) { a.tone({ f: 520, slide: 900, slideT: 0.7, dur: 0.75, a: 0.3, type: 'sine', g: 0.05, r: 0.3, vib: 26, vibRate: 5, rev: 0.6 }); a.noise({ dur: 0.7, a: 0.5, g: 0.12, f: 700, fEnd: 1500, ft: 'bandpass', q: 1.2, r: 0.4 }); },
    gust(a) { a.noise({ dur: 1.5, a: 0.3, g: 0.34, f: 500, fEnd: 1500, ft: 'bandpass', q: 0.9, r: 1.0, rev: 0.4 }); a.noise({ dur: 1.2, a: 0.4, g: 0.05, f: 3800, ft: 'highpass', r: 0.8 }); },
    slide(a) { a.noise({ dur: 0.1, a: 0.02, g: 0.14, f: 3600, fEnd: 5200, ft: 'bandpass', q: 1.4, r: 0.1 }); },
    paddle(a) { for (const o of [0, 0.12]) a.noise({ t: a.now + o, dur: 0.05, g: 0.16, f: 700, fEnd: 1600, ft: 'bandpass', q: 0.8, r: 0.1 }); a.tone({ f: 240, slide: 330, slideT: 0.1, dur: 0.06, type: 'triangle', g: 0.08, r: 0.06 }); },
    creak(a) { for (let i = 0; i < 3; i++) a.tone({ t: a.now + i * 0.13, f: 74 + i * 9, slide: 98 + i * 8, slideT: 0.1, dur: 0.09, type: 'sawtooth', g: 0.12, r: 0.04, filter: 620, q: 7 }); },
    stomp(a) { a.tone({ f: 96, slide: 34, slideT: 0.18, dur: 0.16, type: 'sine', g: 0.62, r: 0.26 }); a.noise({ dur: 0.04, g: 0.34, f: 420, r: 0.2, rev: 0.4 }); },
    fall(a) { a.tone({ f: 1300, slide: 210, slideT: 0.8, dur: 0.78, type: 'sine', g: 0.18, r: 0.12, vib: 26, vibRate: 9, rev: 0.4 }); },
    ding(a) { bell(a, 1047, a.now, 0.18, 0.9); bell(a, 1319, a.now + 0.18, 0.16, 1); },
    drumroll(a) { for (let i = 0; i < 8; i++) a.noise({ t: a.now + i * 0.06, dur: 0.02, g: 0.05 + (i === 7 ? 0.14 : i * 0.006), f: 1900, ft: 'bandpass', q: 0.6, r: 0.06 }); },
    clank(a) { for (const f of [410, 640, 930]) a.tone({ f: f * (0.97 + R() * 0.06), dur: 0.02, type: 'triangle', g: 0.07, r: 0.2 }); a.noise({ dur: 0.02, g: 0.12, f: 1700, r: 0.06 }); },
    streetcar(a) { for (const o of [0, 0.22]) bell(a, 1175, a.now + o, 0.12, 0.35); },
    boom(a) { a.tone({ f: 88, slide: 40, slideT: 0.2, dur: 0.12, type: 'sine', g: 0.22, r: 0.3 }); a.noise({ dur: 0.05, g: 0.12, f: 900, fEnd: 300, r: 0.5, rev: 0.5 }); for (let i = 0; i < 6; i++) a.noise({ t: a.now + 0.2 + R() * 0.7, dur: 0.01, g: 0.04, f: 5200, ft: 'highpass', r: 0.04 }); },
    popup(a) { a.noise({ dur: 0.06, g: 0.22, f: 900, fEnd: 3600, ft: 'bandpass', q: 0.9, r: 0.2 }); a.tone({ f: 190, slide: 760, slideT: 0.13, dur: 0.1, type: 'triangle', g: 0.24, r: 0.1 }); [72, 76, 79, 84].forEach((m, i) => bell(a, a.mtof(m), a.now + 0.12 + i * 0.05, 0.13, 0.5)); },
    stamp(a) { a.tone({ f: 130, slide: 52, slideT: 0.08, dur: 0.07, type: 'triangle', g: 0.55, r: 0.12 }); a.noise({ dur: 0.02, g: 0.3, f: 700, r: 0.08 }); },
    wings(a) { a.noise({ dur: 0.9, a: 0.35, g: 0.3, f: 500, fEnd: 2600, ft: 'bandpass', q: 0.8, r: 0.9, rev: 0.3 }); a.tone({ f: 330, slide: 990, slideT: 0.9, dur: 0.8, a: 0.2, type: 'sine', g: 0.07, r: 0.4, vib: 8 }); },
    clop(a) { for (const [d, f] of [[0, 900], [0.13, 700], [0.3, 960], [0.43, 740]]) { a.tone({ t: a.now + d, f, slide: f * 0.6, slideT: 0.03, dur: 0.02, type: 'triangle', g: 0.16, r: 0.05 }); a.noise({ t: a.now + d, dur: 0.01, g: 0.07, f: 1600, r: 0.03 }); } },
    foghorn(a) { for (const f of [98, 147]) a.tone({ f, dur: 1.4, a: 0.25, type: 'sawtooth', g: 0.12, r: 0.6, filter: 420, rev: 0.7 }); },
  };
  const LOOPS = { traffic: { noise: true, g: 0.0001, filter: 340 }, river: { noise: true, g: 0.0001, filter: 1300, filterType: 'bandpass', q: 0.5 }, motor: { type: 'sawtooth', f: 52, g: 0.0001, filter: 200 }, wind: { noise: true, g: 0.0001, filter: 620, filterType: 'bandpass', q: 1.1 } };
  HO.audio = { SONGS, SFX, LOOPS, instruments };
  HO.createAudio = () => root.FF.Audio.create({ songs: SONGS, sfx: SFX, loops: LOOPS, instruments, prerender: ['menu'], volumes: () => ({ music: HO.settings.music, sfx: HO.settings.sfx }) });
  const root = typeof window !== 'undefined' ? window : globalThis;
})(typeof window !== 'undefined' ? window.HO : globalThis.HO);
