/* Tank Dynamics — the enemies of the campaign: Professor Snapjaw's wind-up Snapbots and his five giant machines. Rules only.
 *
 * A machine is a tank with parts. Places are in metres from its feet (x is minus towards the player, y up).
 *   core    the middle, with the machine's own health (hp)
 *   parts   { id, name, x, y, r, hp, armour }  armour: true covers the core, which then takes only a quarter of the damage
 *   weapons as in tanks.js, plus part: which part fires it. Break the part and the machine loses the weapon.
 *           kind 'egg' lands and hatches a Snapbot
 *   rage    under this share of its health a machine takes its turns faster
 */
'use strict';
(function (TD) {
  const W = TD.weapon;
  TD.OTHERS.push(
    {
      id: 'snapbot', name: 'Snapbot', tagline: 'Wind it up and stand back.', role: 'Robot', hp: 330, armor: 0, speed: 1.6, fuel: 7, aimMin: 15, aimMax: 78, tempo: 1.7, bot: true,
      colors: { body: '#7a9a6a', dark: '#34423a', accent: '#ffc94a', belly: '#c8b070', eye: '#ff4a2a' },
      weapons: [W({ id: 'canon', name: 'Cannonball', desc: '', dmg: 150, radius: 2.7, fx: 'spark', color: '#ffb84a' }), W({ id: 'bouncer', name: 'Spring Ball', desc: '', kind: 'bounce', bounces: 2, dmg: 130, radius: 2.5, delay: 40, fx: 'spark', color: '#c0c8e0' }), W({ id: 'canon2', name: 'Big Ball', desc: '', dmg: 210, radius: 3.4, delay: 150, fx: 'spark', color: '#ff8a4a' })],
    },
    {
      id: 'crab', name: 'Big Pinch', tagline: 'A crab the size of a house.', boss: true, hp: 620, armor: 0, speed: 2.2, fuel: 5, aimMin: 25, aimMax: 82, rage: 0.45, tempo: 0.95,
      colors: { body: '#e8583a', dark: '#7a2418', accent: '#ffc94a' }, core: { x: 0, y: 4.4, r: 3.2 },
      parts: [{ id: 'clawL', name: 'Front claw', x: -6.3, y: 5.4, r: 2.1, hp: 330, armour: true }, { id: 'clawR', name: 'Back claw', x: 5.9, y: 5.8, r: 1.9, hp: 280, armour: true }, { id: 'eyes', name: 'Eye tower', x: 0, y: 9.4, r: 1.4, hp: 210 }],
      weapons: [W({ id: 'boulder', part: 'clawL', name: 'Boulder', desc: '', dmg: 210, radius: 3.4, size: 0.9, fx: 'rock', color: '#c89a6a' }), W({ id: 'shells', part: 'clawR', name: 'Shell Storm', desc: '', kind: 'split', split: 3, spread: 6, dmg: 120, radius: 2.5, delay: 60, fx: 'bubble', color: '#aef0ff' }), W({ id: 'foam', part: 'eyes', name: 'Bubble Burst', desc: '', kind: 'multi', count: 3, gap: 14, jitter: 0.06, dmg: 85, radius: 2.4, delay: 60, fx: 'bubble', color: '#7fe6ff' })],
    },
    {
      id: 'mole', name: 'Drillzilla', tagline: 'It digs. It bites. It has headlights.', boss: true, hp: 640, armor: 0, speed: 2.4, fuel: 6, aimMin: 12, aimMax: 80, rage: 0.45, tempo: 1.1,
      colors: { body: '#d89a3a', dark: '#4a3020', accent: '#ff5a3c' }, core: { x: 0.4, y: 4.2, r: 3.3 },
      parts: [{ id: 'drill', name: 'Drill', x: -6.4, y: 3.6, r: 2.2, hp: 340, armour: true }, { id: 'rockets', name: 'Rocket rack', x: 0.4, y: 8.9, r: 1.8, hp: 250 }, { id: 'engine', name: 'Engine', x: 6.2, y: 4.6, r: 1.9, hp: 280, armour: true }],
      weapons: [W({ id: 'bore', part: 'drill', name: 'Drill Shot', desc: '', kind: 'drill', drill: 8, dmg: 230, radius: 3.0, size: 0.7, fx: 'spark', color: '#ffcf3f' }), W({ id: 'rockets', part: 'rockets', name: 'Rocket Rain', desc: '', kind: 'multi', count: 4, gap: 10, jitter: 0.07, dmg: 90, radius: 2.5, delay: 80, fx: 'fire', color: '#ff8a2a' }), W({ id: 'eggs', part: 'engine', name: 'Snapbot Egg', desc: '', kind: 'egg', dmg: 90, radius: 2.2, delay: 160, size: 0.8, fx: 'spark', color: '#ffc94a' })],
    },
    {
      id: 'mammoth', name: 'Mega Mammoth', tagline: 'Woolly on the outside, cogs on the inside.', boss: true, hp: 780, armor: 0, speed: 2.0, fuel: 5, aimMin: 18, aimMax: 82, rage: 0.45, tempo: 1.05,
      colors: { body: '#8fb4d8', dark: '#3a5578', accent: '#ff6a4a' }, core: { x: 0.8, y: 5.6, r: 3.5 },
      parts: [{ id: 'head', name: 'Trunk cannon', x: -5.6, y: 6.6, r: 2.4, hp: 400, armour: true }, { id: 'tower', name: 'Ice tower', x: 1.4, y: 11.2, r: 1.8, hp: 290 }, { id: 'plate', name: 'Ice armour', x: 5.6, y: 5.6, r: 2.0, hp: 300, armour: true }],
      weapons: [W({ id: 'avalanche', part: 'head', name: 'Avalanche', desc: '', kind: 'freeze', freeze: 220, dmg: 200, radius: 3.8, size: 1, fx: 'snow', color: '#dff4ff' }), W({ id: 'spikes', part: 'tower', name: 'Icicle Volley', desc: '', kind: 'split', split: 5, spread: 9, dmg: 95, radius: 2.4, delay: 70, fx: 'ice', color: '#8fe8ff' }), W({ id: 'stomp', part: 'plate', name: 'Snow Quake', desc: '', kind: 'shock', push: 6, dmg: 170, radius: 4.8, delay: 90, size: 0.8, fx: 'ring', color: '#bfe8ff' })],
    },
    {
      id: 'boombox', name: 'Boom Bot', tagline: 'Turn it down? Never.', boss: true, hp: 700, armor: 0, speed: 2.4, fuel: 6, aimMin: 15, aimMax: 84, rage: 0.4, tempo: 1.15,
      colors: { body: '#4a2a8a', dark: '#1a0e38', accent: '#39ffea' }, core: { x: 0, y: 6.2, r: 2.8 },
      parts: [{ id: 'speakerL', name: 'Left speaker', x: -5, y: 6.4, r: 2.3, hp: 320, armour: true }, { id: 'speakerR', name: 'Right speaker', x: 5, y: 6.4, r: 2.3, hp: 320, armour: true }, { id: 'ball', name: 'Disco ball', x: 0, y: 11.4, r: 1.7, hp: 240 }],
      weapons: [W({ id: 'bass', part: 'speakerL', name: 'Bass Drop', desc: '', kind: 'shock', push: 7, dmg: 210, radius: 4.8, size: 0.9, fx: 'ring', color: '#39ffea' }), W({ id: 'beats', part: 'speakerR', name: 'Four on the Floor', desc: '', kind: 'multi', count: 4, gap: 16, jitter: 0.05, dmg: 95, radius: 2.6, delay: 80, fx: 'neon', color: '#ff5ad9' }), W({ id: 'laser', part: 'ball', name: 'Laser Show', desc: '', kind: 'laser', beamW: 2.4, dmg: 120, radius: 2.4, beamDmg: 140, delay: 90, fx: 'laser', color: '#ff5ad9' })],
    },
    {
      id: 'turtle', name: 'Fort Snapjaw', tagline: 'The Professor\'s own walking castle.', boss: true, hp: 800, armor: 0, speed: 2.0, fuel: 6, aimMin: 15, aimMax: 84, rage: 0.4, tempo: 1.1,
      colors: { body: '#5a8a4a', dark: '#2a3a2a', accent: '#ff6fb5' }, core: { x: 0.6, y: 5, r: 3.9 },
      parts: [{ id: 'head', name: 'Snapping head', x: -7.4, y: 6, r: 2.3, hp: 330, armour: true }, { id: 'towerL', name: 'Front tower', x: -2.4, y: 10.8, r: 1.7, hp: 240, armour: true }, { id: 'towerR', name: 'Back tower', x: 3.8, y: 10.6, r: 1.7, hp: 240, armour: true }],
      weapons: [W({ id: 'fireball2', part: 'head', name: 'Dragon Breath', desc: '', kind: 'meteor', count: 4, spreadM: 8, dmg: 150, radius: 3, subDmg: 95, size: 0.9, fx: 'fire', color: '#ff6a2a' }), W({ id: 'eggs2', part: 'towerL', name: 'Snapbot Egg', desc: '', kind: 'egg', dmg: 90, radius: 2.2, delay: 130, size: 0.8, fx: 'spark', color: '#ffc94a' }), W({ id: 'barrage2', part: 'towerR', name: 'Gumball Barrage', desc: '', kind: 'multi', count: 5, gap: 11, jitter: 0.08, dmg: 75, radius: 2.4, delay: 80, fx: 'candy', color: '#ff7ad9' })],
    },
  );
  /* every machine can always fall back on a plain shot from its middle, so breaking everything still leaves a fight */
  for (const b of TD.OTHERS) if (b.parts) b.weapons.push(W({ id: 'last', part: null, name: 'Last Resort', desc: '', dmg: 150, radius: 3, size: 0.6, fx: 'spark', color: '#ff5a3c' }));
})(globalThis.TD);
