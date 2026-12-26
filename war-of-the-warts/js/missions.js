/* War of the Warts: the story, and the five rides.
 * A beat: go = metres to move on (or to = a place on the path), v = speed, look = [degrees right, degrees up],
 * wave = who comes and when ({kind, at seconds, x, z ahead, y, how}), say = [seconds, who, words], boss, tip, music.
 * In a mission with cruise, the ride never stops and a beat lasts until its monsters are gone. */
'use strict';
(function (WW) {
  const { sin, atan2 } = WW, w = (kind, at, x, z, o) => ({ kind, at, x, z, ...o }), box = (crate, at, x, z, y = 2.6, o) => ({ crate, at, x, z, y, ...o });
  /** A row of the same monster: n of them from x0 to x1. */
  const row = (kind, n, at, every, x0, x1, z, o = {}) => Array.from({ length: n }, (_, i) => w(kind, at + i * every, n > 1 ? x0 + (x1 - x0) * i / (n - 1) : x0, z + (i % 2) * (o.dz || 2), o));
  const L = 'prodigyking', SH = 'sharkyking', OI = 'oink', GO = 'gojo', MO = 'monkeyoink', EMP = 'Emperor Wart';
  /** A long road with easy bends that never ends. */
  const endless = (A, len) => ({ at: (s) => [A * sin(s / len) + A * 0.4 * sin(s / len * 2.3 + 1), 0, s], yaw(s) { const a = this.at(s - 1), b = this.at(s + 1); return atan2(b[0] - a[0], b[2] - a[2]); }, length: 1e9 });
  const ORBIT = 64, HIGH = 160, circle = Array.from({ length: 24 }, (_, i) => { const a = -(45 + i * 15) * WW.TAU / 360; return [ORBIT * sin(a), HIGH, ORBIT * WW.cos(a)]; });

  WW.MISSIONS = [
    { id: 'first-night', name: 'First Night', place: 'Peterborough', boss: 'gulper', theme: 'town', par: 45000, eye: 2.2,
      brief: ['Green fire falls on Peterborough. It is not rain. It is frogs, and they are hungry.', 'Ride down George Street and hold the line at Little Lake.'],
      paths: { street: { p: [[0, 0, 0], [0, 0, 60], [0, 0, 120], [0, 0, 180], [3, 0, 232], [18, 0, 272], [46, 0, 300], [80, 0, 312]] } },
      beats: [
        { go: 26, v: 6, look: [0, 5], music: 'march', cue: 'pods', time: 6.5, say: [[0.6, L, 'All paper frogs, this is prodigyking. The sky is falling, and it has teeth.'], [5.2, SH, 'sharkyking here, Peterborough pond. They are on George Street!']] },
        { go: 8, v: 5, look: [0, 0], tip: 'fire', wave: [w('nibbler', 0.6, -3, 19, { how: 'drop' }), w('nibbler', 1.4, 3.4, 21, { how: 'drop' }), w('nibbler', 3.4, 0, 24, { how: 'drop' })], say: [[0.4, L, 'Nibblers! Point and hold to fire.']] },
        { go: 24, v: 8, look: [4, 1], tip: 'guard', wave: [w('spitter', 0.4, -5, 22, { how: 'drop' }), w('spitter', 2.6, 6, 25, { how: 'drop' }), w('nibbler', 4.5, 0, 26), w('nibbler', 5, 3, 27)], say: [[1.2, SH, 'That one spits! Shoot the glowing throat, or raise your bubble.']] },
        { go: 22, v: 9, look: [-6, 0], tip: 'crate', wave: [box('scatter', 0.3, -2.4, 11), ...row('nibbler', 8, 1.6, 0.55, -8, 8, 22), w('spitter', 5, 7, 27, { y: 6.2, how: 'leap' })], say: [[0.4, L, 'Supply fly, straight ahead. Shoot it and take the Fly swatter.']] },
        { go: 34, v: 10, look: [0, 7], wave: [w('skeeter', 0.4, -6, 24, { y: 6 }), w('skeeter', 1, 6, 27, { y: 7.5 }), w('skeeter', 3.8, 0, 30, { y: 9 }), w('spitter', 3, -7, 25), box('bomb', 4, 4, 14, 3)], say: [[0.8, SH, 'They can fly now? That is just rude.']] },
        { go: 34, v: 10, look: [8, 0], tip: 'bomb', wave: [w('bloater', 0.6, -2, 30), w('nibbler', 0.7, -5, 29), w('nibbler', 0.9, 1, 30), w('nibbler', 1.1, -3.6, 32), w('nibbler', 3, 4, 28), w('bloater', 4.4, 4, 32), w('spitter', 5, -7, 27), w('nibbler', 5.4, 7, 30)], say: [[0.6, L, 'See the fat one? Pop it next to its friends.']] },
        { go: 30, v: 10, look: [0, 1], tip: 'reload', wave: [w('shellback', 0.4, 0, 24, { how: 'drop' }), w('nibbler', 2.4, -7, 24), w('nibbler', 2.8, 7, 24), w('spitter', 6, -7, 25), box('heal', 6.5, 5.5, 14, 2.4)], say: [[0.7, SH, 'That one has a shield. Keep shooting until it breaks!']] },
        { go: 48, v: 11, look: [-14, 0], wave: [w('spitter', 0.6, -9, 25, { how: 'drop' }), w('spitter', 1, 7, 27, { how: 'drop' }), ...row('nibbler', 6, 2.6, 0.5, -9, 9, 25), w('skeeter', 5.4, 0, 30, { y: 6 }), w('shellback', 6.4, 1, 28), box('launcher', 3, -4, 13, 3)], say: [[0.5, L, 'Nearly at the lake. Something big just moved the water.']] },
        { go: 200, v: 9, look: [6, 4], music: 'hush', time: 5.5, say: [[0.6, SH, 'The fountain stopped. Why did the fountain stop?'], [4, L, 'Bubbles up, everybody.']] },
        { boss: 'gulper', z: 37, y: -5.2, music: 'boss', wait: 0.4, look: [6, 13] },
        { music: 'hush', look: [6, 6], time: 7, say: [[0.6, SH, 'You popped Old Gulper! Peterborough is ours again!'], [4, L, 'Look at the pods. They all came from the same way. Down the 401.']] },
      ] },
    { id: 'the-chase', name: 'The Chase', place: 'Highway 401', boss: 'rumblehop', theme: 'highway', par: 45000, eye: 2.7, cruise: 27, look: [180, 2],
      brief: ['oink of Windsor stole a beacon from a crashed pod. It calls the monsters, and they want it back.', 'Get it to Toronto. You are in the back of the truck, looking the wrong way. Good.'],
      paths: { road: endless(13, 260) },
      beats: [
        { music: 'chase', time: 4.5, say: [[0.4, OI, 'oink here! I drive, you shoot, nobody brakes.'], [3.4, OI, 'Company behind us!']] },
        { wave: [...row('nibbler', 5, 0.3, 0.6, -6, 6, 20, { how: 'run' }), w('spitter', 3.4, -5, 21, { how: 'drive', seat: 'disc', y: 0.9 }), w('spitter', 4.4, 5, 23, { how: 'drive', seat: 'disc', y: 0.9 })] },
        { v: 30, wave: [box('zapper', 0.2, 3, 12, 3), ...row('skeeter', 4, 0.8, 0.7, -8, 8, 22, { y: 5 }), ...row('nibbler', 4, 4, 0.5, -5, 5, 19, { how: 'run' })], say: [[0.4, L, 'Take the Zap tongue. It jumps from frog to frog.']] },
        { wave: [w('bloater', 0.4, -4, 32, { how: 'run' }), w('bloater', 1.8, 4, 34, { how: 'run' }), w('nibbler', 0.6, -6, 31, { how: 'run' }), w('nibbler', 0.9, -2, 32, { how: 'run' }), w('nibbler', 2, 6, 33, { how: 'run' }), w('shellback', 3.4, 0, 23, { how: 'drive', seat: 'disc', y: 0.9 }), box('bomb', 4, -4, 13, 3)], say: [[1, OI, 'Round ones on the road! Do not let them touch my truck!']] },
        { v: 32, look: [180, 8], wave: [w('podship', 0.3, 0, 30, { y: 9 }), w('skeeter', 3, -8, 24, { y: 5 }), w('skeeter', 4, 8, 24, { y: 5 }), w('spitter', 6, 6, 22, { how: 'drive', seat: 'disc', y: 0.9 })], say: [[0.4, OI, 'What is THAT? It has petals!'], [3, L, 'A Podfly. Shoot the glowing belly.']] },
        { look: [172, 3], wave: [box('scatter', 0.2, -3, 12, 3), w('licker', 0.5, -7, 18, { how: 'drive', seat: 'disc', y: 0.9 }), w('licker', 2.5, 7, 19, { how: 'drive', seat: 'disc', y: 0.9 }), ...row('nibbler', 5, 2, 0.5, -6, 6, 20, { how: 'run' }), w('spitter', 5, 0, 24, { how: 'drive', seat: 'disc', y: 0.9 })], say: [[0.8, OI, 'I can hear one, but I cannot see it. That is worse!'], [4, L, 'Lickers. Watch for the shimmer, then shoot the tongue.']] },
        { v: 34, look: [188, 4], wave: [...row('skeeter', 5, 0.3, 0.45, -9, 9, 22, { y: 5 }), w('shellback', 2.6, -4, 22, { how: 'drive', seat: 'disc', y: 0.9 }), w('shellback', 3.4, 4, 23, { how: 'drive', seat: 'disc', y: 0.9 }), box('heal', 5, 0, 13, 3.4), w('bloater', 6, 0, 34, { how: 'run' })] },
        { v: 25, look: [180, 4], music: 'hush', time: 5.5, say: [[0.4, OI, 'They all ran away. We won?'], [3, OI, 'Why is the road shaking?']] },
        { v: 33, boss: 'rumblehop', z: 34, y: 0, how: 'run', music: 'boss', look: [180, 9], dips: 1 },
        { v: 22, music: 'hush', look: [180, 5], time: 7, say: [[0.6, OI, 'It blew a tire! Do frogs have tires?'], [3.8, L, 'The beacon just pointed at the CN Tower. Get in the air. Now.']] },
      ] },
    { id: 'tower-under-attack', name: 'Tower Under Attack', place: 'Toronto', boss: 'skytongue', theme: 'city', par: 38000, eye: 1, sky: true, look: [0, -3],
      brief: ['The Murk is turning the CN Tower into a giant call for help. Their help, not ours.', 'Fly through downtown Toronto and knock Skytongue off the tower.'],
      paths: { flight: { p: [[-560, 26, -450], [-420, 27, -352], [-290, 34, -250], [-130, 46, -200], [40, 58, -182], [190, 72, -122], [276, 90, 20], [262, 108, 160], [160, 126, 246], [64, 142, 178], [10, 154, 92], [-45.3, 160, 45.3]] }, orbit: { p: circle, loop: true } },
      beats: [
        { go: 130, v: 24, music: 'march', time: 4, say: [[0.5, L, 'That is Toronto. It had fewer monsters on Tuesday.']] },
        { ride: true, go: 110, v: 17, wave: [...row('skeeter', 5, 0.3, 0.6, -10, 10, 25, { y: 3 }), box('zapper', 2.6, 3, 13, 2)] },
        { ride: true, go: 150, v: 18, look: [-8, -2], wave: [w('spitter', 0.4, -9, 24, { seat: 'disc', how: 'fly', y: 0.5 }), w('spitter', 1.2, 9, 25, { seat: 'disc', how: 'fly', y: 2 }), w('spitter', 3.2, 0, 28, { seat: 'disc', how: 'fly', y: 3.5 }), w('skeeter', 4, -8, 22, { y: 5 }), w('skeeter', 4.6, 8, 22, { y: 5 })], say: [[0.6, GO, 'gojo, Norwood wing. I have the left side. You have... everything else.']] },
        { ride: true, go: 160, v: 19, look: [10, 0], wave: [w('podship', 0.4, 6, 30, { y: 4 }), w('skeeter', 2, -9, 24, { y: 2 }), w('skeeter', 2.6, -5, 26, { y: 5 }), w('bloater', 4, -2, 34, { seat: 'disc', how: 'fly', y: 1 }), w('skeeter', 4.4, -4, 32, { y: 2 }), box('launcher', 1.6, -4, 13, 2)] },
        { ride: true, go: 170, v: 20, look: [-12, 2], wave: [box('scatter', 0.2, 2, 12, 2.4), w('licker', 0.5, -8, 18, { seat: 'disc', how: 'fly', y: 1 }), w('licker', 1.4, 8, 19, { seat: 'disc', how: 'fly', y: 1 }), w('shellback', 2.6, 0, 23, { seat: 'disc', how: 'fly', y: 1 }), ...row('skeeter', 4, 4, 0.5, -9, 9, 24, { y: 4 })], say: [[0.8, L, 'Bay Street. Mind the windows, somebody has to pay for those.']] },
        { ride: true, go: 150, v: 20, look: [8, 2], wave: [w('podship', 0.3, -7, 30, { y: 4 }), w('spitter', 2.4, 8, 24, { seat: 'disc', how: 'fly', y: 2 }), w('shellback', 3.2, 4, 24, { seat: 'disc', how: 'fly', y: 0 }), w('skeeter', 5, 0, 26, { y: 6 }), w('skeeter', 5.5, 6, 26, { y: 6 }), box('heal', 5, -3, 13, 2.4), box('bomb', 7, 3, 13, 2.4)] },
        { to: 9999, v: 24, look: [-10, 5], music: 'hush', say: [[0.5, GO, 'There is something wrapped around the tower.'], [3.6, GO, 'It has wings. Of COURSE it has wings.']] },
        { path: 'orbit', s: 0, to: 9e5, v: 7, boss: 'skytongue', z: 33, y: -4, how: 'fly', ride: true, look: [-90, 3], music: 'boss' },
        { path: 'orbit', go: 60, v: 7, look: [-90, 2], music: 'hush', time: 7.5, say: [[0.6, GO, 'It let go! The tower is free!'], [3.4, MO, 'monkeyoink here. The beacon has a map in it. The front door is under Niagara Falls.']] },
      ] },
    { id: 'thunder-gate', name: 'The Thunder Gate', place: 'Niagara Falls', boss: 'triple', theme: 'falls', par: 42000, eye: 3.2,
      brief: ['Behind Niagara Falls there is a gate. Every monster on Earth came through it.', 'Take the boat in. Try not to look up. Three heads will be looking down.'],
      paths: { river: { p: [[-14, 0, -150], [-10, 0, -90], [-2, 0, -30], [4, 0, 30], [2, 0, 90], [0, 0, 150], [0, 0, 200], [0, 0, 240]] } },
      beats: [
        { go: 40, v: 8, music: 'march', look: [0, 4], time: 6, say: [[0.5, MO, 'Welcome aboard. Ponchos are under the seats. So are bombs.'], [4, L, 'I can feel it in my paper. It is damp.']] },
        { go: 30, v: 7, look: [0, 1], wave: [...row('nibbler', 5, 0.4, 0.6, -8, 8, 18, { seat: 'pad', how: 'rise' }), w('spitter', 3, -9, 23, { seat: 'pad', how: 'rise' }), w('spitter', 3.8, 9, 24, { seat: 'pad', how: 'rise' })] },
        { go: 36, v: 8, look: [-14, 3], wave: [box('zapper', 0.2, 2, 12, 3.4), ...row('skeeter', 6, 0.6, 0.45, -10, 10, 24, { y: 5 }), w('licker', 3.4, -7, 17, { seat: 'pad', how: 'rise' }), w('licker', 4.4, 6, 18, { seat: 'pad', how: 'rise' })], say: [[0.6, MO, 'On your left, the American Falls. On your right, teeth.']] },
        { go: 34, v: 8, look: [12, 3], wave: [w('podship', 0.3, 7, 30, { y: 9 }), w('shellback', 1.8, -6, 21, { seat: 'pad', how: 'rise' }), w('shellback', 2.8, 2, 23, { seat: 'pad', how: 'rise' }), box('launcher', 1.4, -2, 13, 3.4), ...row('nibbler', 4, 5, 0.5, -7, 7, 18, { seat: 'pad', how: 'rise' })] },
        { go: 36, v: 8, look: [0, 5], wave: [w('brute', 0.4, 0, 25, { seat: 'pad', how: 'rise' }), w('skeeter', 5, -9, 24, { y: 6 }), w('skeeter', 6, 9, 24, { y: 6 }), box('heal', 7, 4, 13, 3.4), box('bomb', 3, -4, 13, 3.4)], say: [[0.7, MO, 'That one is standing on the river. Who taught it that?'], [4.4, L, 'Bogbrute! It throws whatever it can lift. Break its throat first.']] },
        { go: 34, v: 8, look: [6, 3], wave: [box('scatter', 0.2, -2, 12, 3.4), w('bloater', 0.5, -3, 28, { seat: 'pad', how: 'rise' }), w('bloater', 1.5, 4, 30, { seat: 'pad', how: 'rise' }), ...row('nibbler', 6, 0.6, 0.5, -9, 9, 24, { seat: 'pad', how: 'rise' }), w('spitter', 4.4, -9, 24, { seat: 'pad', how: 'rise' }), w('spitter', 5, 9, 24, { seat: 'pad', how: 'rise' }), w('licker', 6, 0, 18, { seat: 'pad', how: 'rise' })] },
        { to: 9999, v: 9, look: [0, 9], music: 'hush', time: 5, say: [[0.6, MO, 'The Horseshoe. It should not be glowing, right?'], [3.4, L, 'Something is standing behind the water.']] },
        { boss: 'triple', z: 45, y: -3, music: 'boss', look: [0, 13], wait: 0.3 },
        { music: 'hush', look: [0, 9], time: 8, say: [[0.6, MO, 'Three heads, zero wins. The gate is open!'], [3.6, L, 'Then we go up. All the way up. To their pond.']] },
      ] },
    { id: 'the-mother-pond', name: 'The Mother Pond', place: 'Above Ontario', boss: 'emperor', theme: 'hive', par: 70000, eye: 2.2, look: [0, 1],
      brief: ['The gate opens inside their mothership. It is a pond the size of a city, and it is nearly dry.', 'Find Emperor Wart. End the invasion.'],
      paths: { hive: { p: [[0, 0, 0], [0, 3, 50], [14, 8, 100], [44, 10, 142], [88, 6, 164], [134, 0, 160], [172, -5, 136], [214, -7, 124], [262, -4, 140], [300, 0, 178], [318, 0, 226], [320, 0, 268]] } },
      beats: [
        { go: 34, v: 8, music: 'hive', time: 5.5, look: [0, 2], say: [[0.5, L, 'It smells like the bottom of a lunch box.'], [3.6, SH, 'All area leaders are holding the gate. You go on, we stay.']] },
        { go: 26, v: 8, wave: [...row('nibbler', 7, 0.3, 0.45, -8, 8, 20), w('licker', 2.8, -7, 17), w('licker', 3.6, 7, 18), box('scatter', 0.2, 2, 12)] },
        { go: 48, v: 10, look: [8, 4], wave: [w('shellback', 0.3, -5, 22), w('shellback', 1, 5, 23), ...row('skeeter', 4, 2.4, 0.5, -8, 8, 24, { y: 6 }), w('spitter', 5, 0, 26, { y: 0 }), box('launcher', 3, -3, 13, 3)] },
        { go: 50, v: 11, look: [-6, 2], wave: [w('bloater', 0.3, -4, 28), w('bloater', 1.2, 4, 30), w('bloater', 3.6, 0, 32), ...row('nibbler', 8, 0.5, 0.4, -9, 9, 27), w('spitter', 5, -8, 25), w('spitter', 5.6, 8, 25), box('bomb', 4, 3, 13, 3)], say: [[0.6, L, 'Look at the walls. All this mud used to be water.']] },
        { go: 48, v: 11, look: [0, 5], wave: [w('brute', 0.4, 0, 25), w('skeeter', 4, -8, 24, { y: 6 }), w('skeeter', 5, 8, 24, { y: 6 }), w('licker', 7, -7, 18), box('heal', 6, 4, 13, 3), box('zapper', 2, -4, 13, 3)] },
        { go: 50, v: 11, look: [6, 3], wave: [w('podship', 0.3, -6, 28, { y: 8 }), w('shellback', 2, 4, 22), w('spitter', 3, -7, 24), w('spitter', 3.6, 8, 25), ...row('nibbler', 5, 5, 0.5, -8, 8, 23), box('scatter', 5, 0, 12, 3)], say: [[0.8, OI, 'oink at the gate! Still here! Mostly fine!']] },
        { go: 48, v: 11, look: [-4, 3], wave: [w('brute', 0.3, -5, 25), w('brute', 5, 6, 27), ...row('skeeter', 3, 3, 0.6, -8, 8, 25, { y: 7 }), box('launcher', 1, 2, 13, 3), box('heal', 8, -3, 13, 3)] },
        { to: 9999, v: 11, look: [0, 8], music: 'hush', time: 6.5, say: [[0.6, EMP, 'SMALL. PAPER. FROG.'], [3.2, EMP, 'OUR POND DRIED UP. SO WE TAKE YOURS.']] },
        { boss: 'emperor', z: 47, y: -7, music: 'final', look: [0, 16], wait: 0.3 },
        { music: 'hush', look: [0, 8], time: 9, say: [[0.8, EMP, 'WE ONLY WANTED... WATER.'], [3.8, L, 'You could have just asked.'], [6.4, L, 'Everybody out. And bring the tadpoles.']] },
      ],
      ending: ['The mothership came down softly in Lake Ontario, and for the first time in a hundred years the Mother Pond was full.', 'Most of the monsters shrank back to the size of a thumb. Warts, it turns out, are what happens to a frog without water.', 'The tadpoles live in Little Lake now. They are honorary members of the Frog Federation. They still bite a bit.'] },
  ];
})(globalThis.WW);
