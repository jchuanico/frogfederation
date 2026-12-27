/* Tank Dynamics — the campaign: five places, three battles each, and the last battle of every place is a giant machine.
 * Rules and words only. main.js shows it, tools/playtest.js plays it.
 *
 *   TD.CAMPAIGN[c].battles[b] = { name, brief, foes: [{ tank, x, level, hpMul }], friend, extras, par }
 *   x     how far across the map somebody starts (0..1)      par   win in this many of your own shots for the third star
 */
'use strict';
(function (TD) {
  const bot = (x, o) => ({ tank: 'snapbot', x, level: 'easy', ...o });
  TD.CAMPAIGN = [
    {
      map: 'lagoon', name: 'Lily Pad Lagoon', boss: 'crab',
      battles: [
        { name: 'Wind-up Trouble', seed: 11, par: 5, foes: [bot(0.6, { hpMul: 0.8 })], extras: {},
          brief: [['prof', 'Mwa-ha! I am Professor Snapjaw, and ponds are SOGGY. My Snapbots will flatten yours into a lovely parking lot!'], ['me', 'Nobody parks on my pond. One Snapbot ahead. Aim, mind the wind, and let it have it!']] },
        { name: 'Double Trouble', seed: 23, par: 8, foes: [bot(0.56), bot(0.78, { level: 'normal' })], extras: { crates: true },
          brief: [['me', 'Two of them this time. Look up: the Federation is sending supply crates by parachute.'], ['me', 'Drive over a crate, or shoot it, and what is inside is yours.']] },
        { name: 'Big Pinch', seed: 37, par: 13, boss: 'crab', foes: [{ tank: 'crab', x: 0.76, level: 'easy' }], extras: { crates: true },
          brief: [['prof', 'Meet Big Pinch, my giant crab machine! It does NOT walk sideways. I fixed that.'], ['me', 'Its claws cover the middle. Break the claws first, then hit the engine!']] },
      ],
    },
    {
      map: 'canyon', name: 'Sunset Canyon', boss: 'mole',
      battles: [
        { name: 'Dust Storm', seed: 5, par: 9, foes: [bot(0.66, { level: 'normal' }), bot(0.84, { level: 'normal' })], extras: { crates: true, weather: true }, weather: 'gale',
          brief: [['me', 'Hold on to your hats. The wind in the canyon is wild today.'], ['prof', 'Windy? Those are my fans. I bought a hundred of them. Mwa-ha!']] },
        { name: 'Three\'s a Crowd', seed: 19, par: 12, foes: [bot(0.6), bot(0.74, { level: 'normal' }), bot(0.9, { level: 'normal' })], friend: { x: 0.24, level: 'normal' }, extras: { crates: true },
          brief: [['me', 'Three Snapbots on the ridge, but I brought a friend.'], ['friend', 'Ready when you are! I will take the ones you miss.']] },
        { name: 'Drillzilla', seed: 41, par: 14, boss: 'mole', foes: [{ tank: 'mole', x: 0.78, level: 'normal' }], extras: { crates: true },
          brief: [['prof', 'Drillzilla shoots straight THROUGH hills. Hiding is so last week.'], ['me', 'Careful, its engine lays Snapbot eggs. Break that and it has no more helpers.']] },
      ],
    },
    {
      map: 'frost', name: 'Frost Peaks', boss: 'mammoth',
      battles: [
        { name: 'Snowball Fight', seed: 8, par: 11, foes: [bot(0.62, { level: 'normal' }), bot(0.82, { level: 'normal', hpMul: 1.2 })], extras: { crates: true },
          brief: [['prof', 'Brrr! Frozen ponds make excellent skating rinks. Five dollars to get in!'], ['me', 'Skating is free here. Over the big peak we go: aim high.']] },
        { name: 'Thunder Snow', seed: 29, par: 12, foes: [bot(0.6, { level: 'normal' }), bot(0.72, { level: 'normal' }), bot(0.88, { level: 'normal' })], friend: { x: 0.26, level: 'normal' }, extras: { crates: true, weather: true }, weather: 'storm',
          brief: [['friend', 'See the glowing ring on the ground? Lightning hits there when the turn ends.'], ['me', 'Then let\'s not park there. And let\'s hope they do.']] },
        { name: 'Mega Mammoth', seed: 53, par: 15, boss: 'mammoth', foes: [{ tank: 'mammoth', x: 0.8, level: 'normal' }], extras: { crates: true, weather: true },
          brief: [['prof', 'A mammoth! Extinct for thousands of years, until I found one in a catalogue.'], ['me', 'Its snowballs freeze you. Knock out the trunk and it cannot throw any more.']] },
      ],
    },
    {
      map: 'neon', name: 'Neon Nights', boss: 'boombox',
      battles: [
        { name: 'City Lights', seed: 14, par: 12, foes: [bot(0.58, { level: 'normal' }), bot(0.76, { level: 'normal', hpMul: 1.2 }), bot(0.9, { level: 'hard' })], extras: { crates: true, weather: true },
          brief: [['prof', 'My Snapbots love the city. So many buttons to press!'], ['me', 'Mind the floating islands. You can go over, under, or straight through.']] },
        { name: 'Night Shift', seed: 31, par: 13, foes: [bot(0.6, { level: 'normal', hpMul: 1.2 }), bot(0.72, { level: 'hard' }), bot(0.9, { level: 'hard' })], friend: { x: 0.24, level: 'normal' }, extras: { crates: true, weather: true }, weather: 'storm',
          brief: [['friend', 'The storm is right over the power lines. Everything is buzzing!'], ['me', 'Quick shots, quick wheels. Let\'s go.']] },
        { name: 'Boom Bot', seed: 47, par: 16, boss: 'boombox', foes: [{ tank: 'boombox', x: 0.78, level: 'normal' }], extras: { crates: true, weather: true },
          brief: [['prof', 'BOOM BOT! Four on the floor and none of it is good for your ears!'], ['me', 'Two speakers, one disco ball. This party is over.']] },
      ],
    },
    {
      map: 'candy', name: 'Candy Clouds', boss: 'turtle',
      battles: [
        { name: 'Sticky Situation', seed: 6, par: 12, foes: [bot(0.58, { level: 'hard' }), bot(0.8, { level: 'normal', hpMul: 1.4 }), bot(0.92, { level: 'hard' })], extras: { crates: true, weather: true },
          brief: [['prof', 'You followed me to my secret snack base? Rude!'], ['me', 'Watch the gaps. Blast the ground from under them and down they go.']] },
        { name: 'The Last Snapbots', seed: 27, par: 15, foes: [bot(0.56, { level: 'hard' }), bot(0.68, { level: 'hard' }), bot(0.82, { level: 'hard', hpMul: 1.3 }), bot(0.94, { level: 'hard' })], friend: { x: 0.24, level: 'hard' }, extras: { crates: true, weather: true },
          brief: [['friend', 'That is every Snapbot he has left.'], ['me', 'Then let\'s make it none.']] },
        { name: 'Fort Snapjaw', seed: 61, par: 18, boss: 'turtle', foes: [{ tank: 'turtle', x: 0.79, level: 'normal' }], extras: { crates: true, weather: true },
          brief: [['prof', 'ENOUGH! You broke my toys. Now you meet my CASTLE. It walks!'], ['me', 'Head, towers, then the middle. For every pond in the Federation!']] },
      ],
    },
  ];
  TD.CAMPAIGN_END = [['prof', 'My castle! My fans! My CATALOGUE!'], ['me', 'Ponds are for everyone, Professor. Even you, if you wipe your feet.'], ['prof', '...Is the water warm?']];

  /** How hard the campaign is: health and damage of the enemies. */
  TD.CAMPAIGN_LEVELS = { easy: { hp: 0.7, dmg: 0.45, name: 'Easy' }, normal: { hp: 0.9, dmg: 0.7, name: 'Normal' }, hard: { hp: 1.1, dmg: 1, name: 'Hard' } };

  /** Everything TD.Match needs for a battle. heroes: tank ids, one or two players. */
  TD.campaignMatch = function (c, b, heroes, level = 'normal', names = []) {
    const ch = TD.CAMPAIGN[c], bt = ch.battles[b], L = TD.CAMPAIGN_LEVELS[level] || TD.CAMPAIGN_LEVELS.normal, players = [];
    heroes.forEach((tank, i) => players.push({ tank, team: 0, name: names[i] || (heroes.length > 1 ? 'Player ' + (i + 1) : TD.tankById(tank).name), kind: 'local', hero: true, x: i ? 0.2 : 0.12 }));
    const more = heroes.length > 1; if (bt.friend && !more) { const id = TD.TANKS.map((t) => t.id).filter((id) => id !== heroes[0])[(c + b) % 5]; players.push({ tank: id, team: 0, name: TD.tankById(id).name, kind: 'cpu', level: bt.friend.level, x: bt.friend.x }); }
    bt.foes.forEach((f, i) => { const d = TD.tankById(f.tank); players.push({ tank: f.tank, team: 1, name: d.boss ? d.name : 'Snapbot ' + (i + 1), kind: 'cpu', level: f.level, x: f.x, hpMul: (f.hpMul || 1) * L.hp * (more ? 1.25 : 1), dmgMul: L.dmg, late: 120 + i * 40 }); });
    return { map: ch.map, seed: bt.seed, players, extras: { ...bt.extras }, noRise: true, weather: bt.weather || null, turnFrames: 45 * 60 };
  };
  /** Stars for a win: one for winning, one for half your health left, one for few shots. */
  TD.campaignStars = function (m, c, b) { const me = m.tanks.filter((t) => t.hero), hp = me.reduce((s, t) => s + t.hp, 0) / me.reduce((s, t) => s + t.maxHp, 0), shots = me.reduce((s, t) => s + t.stats.shots, 0), par = TD.CAMPAIGN[c].battles[b].par * (me.length > 1 ? 1.3 : 1); return { stars: 1 + (hp >= 0.5 ? 1 : 0) + (shots <= par ? 1 : 0), hp, shots, par: Math.round(par) }; };
})(globalThis.TD);
