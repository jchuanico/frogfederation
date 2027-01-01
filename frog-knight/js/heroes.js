/* Frog Knight: the party. Levels, skills and talents. Later chapters add heroes with FK.addHero. */
'use strict';
(function (FK) {
  /** How strong an ordinary body is at each level. Foes, heroes and gear all grow along this line, so fights feel alike. */
  FK.might = (lv) => 10 * (1 + 0.17 * (lv - 1));
  FK.MAX = 40;
  /** Experience needed to go from lv to the next one, counted in even foes: quick at first, later about one level in 45 minutes. */
  FK.need = (lv) => Math.round((lv < 2 ? 5 : Math.min(75, 10 + lv * 8)) * FK.foeXp(lv)); FK.foeXp = (lv) => Math.round(10 * Math.pow(lv, 1.25) + 6);
  FK.TALENT_AT = [3, 6, 10, 14, 18, 22, 26, 30, 34, 38];

  /* kind: R P S. to: foe foes ally allies self. pow: strength. ink: cost. at: level. fold: extra guard folds opened.
     st: what it leaves behind, [name, turns, amount]. mend: healing strength. */
  const HEROES = (FK.HEROES = {}); FK.addHero = (id, h) => { h.id = id; HEROES[id] = h; for (const s of h.skills) { s.who = id; FK.SKILLS[s.id] = s; } FK.SKILLS[h.grand.id] = h.grand; h.grand.grand = true; h.grand.who = id; };
  FK.SKILLS = {};
  FK.STATES = {
    torn: { name: 'Torn', good: false, say: 'loses health each turn' }, soggy: { name: 'Soggy', good: false, say: 'weaker armour' }, alight: { name: 'Alight', good: false, say: 'burns each turn: guard to put it out' }, slow: { name: 'Sticky', good: false, say: 'moves less often' }, faint: { name: 'Shaky', good: false, say: 'weaker blows' },
    shield: { name: 'Folded guard', good: true, say: 'soaks up damage' }, brave: { name: 'Brave', good: true, say: 'stronger blows' }, quick: { name: 'Quick', good: true, say: 'moves more often' }, mending: { name: 'Mending', good: true, say: 'heals each turn' }, dare: { name: 'Here I am!', good: true, say: 'foes aim here' },
    stony: { name: 'Stone', good: false, say: 'cannot move for a turn, and hardly anything hurts' }, cover: { name: 'In front', good: true, say: 'takes the blows that were meant for the others' },
  };

  FK.addHero('fenn', {
    name: 'Fenn', job: 'Frog Knight', kind: 'S', wears: 'sword', armour: 'plate', base: { hp: 1.05, atk: 1, mag: 0.8, def: 1.1, spd: 10 }, about: 'Sword and shield. Good at everything, and hard to knock over.',
    skills: [
      { id: 'leafcut', name: 'Leaf Cut', at: 1, kind: 'S', ink: 4, pow: 1.55, to: 'foe', say: 'One clean, strong cut.' },
      { id: 'holdfast', name: 'Hold Fast', at: 2, ink: 3, to: 'self', st: [['shield', 3, 1.3], ['dare', 3]], say: 'Raise your shield and call the foes to you.' },
      { id: 'shieldbump', name: 'Shield Bump', at: 4, kind: 'R', ink: 5, pow: 1.05, fold: 1, to: 'foe', say: 'A blunt knock. Opens one more fold.' },
      { id: 'roundcut', name: 'Round Cut', at: 8, kind: 'S', ink: 8, pow: 0.95, to: 'foes', say: 'Turn on one heel and cut every foe.' },
      { id: 'promise', name: 'Paper Promise', at: 12, kind: 'P', ink: 8, pow: 1.45, to: 'foe', self: ['shield', 2, 1], say: 'A folded blade of light. Leaves you guarded.' },
      { id: 'rally', name: 'Rally', at: 16, ink: 10, to: 'allies', st: [['brave', 3, 0.25]], say: 'Everyone hits harder.' },
      { id: 'twincut', name: 'Twin Cut', at: 21, kind: 'S', ink: 11, pow: 1.05, hits: 2, to: 'foe', say: 'Two cuts, two taps.' },
      { id: 'stonestance', name: 'Stone Stance', at: 26, kind: 'R', ink: 12, pow: 2, to: 'foe', fold: 1, say: 'All your weight behind the shield.' },
      { id: 'lilyguard', name: 'Lily Guard', at: 31, ink: 15, to: 'allies', st: [['shield', 3, 1.3]], say: 'The old guard, one last time. Covers everyone.' },
      { id: 'goldcrease', name: 'Golden Crease', at: 36, kind: 'P', ink: 17, pow: 2.7, to: 'foe', say: 'Cut along the line the Folder left.' }],
    grand: { id: 'greatlily', name: 'The Great Lily', kind: '*', pow: 2.4, to: 'foes', say: 'The first lily opens under your foes. Always the winning kind.' },
    talents: [
      [['Steady blade', 'Sword blows and Scissors skills +12%', { kS: 0.12 }], ['Broad shoulders', 'Health +12%', { hpP: 0.12 }]],
      [['First in line', 'Start every fight with a folded guard', { ward: 0.8 }], ['Eager', 'Speed +12%', { spdP: 0.12 }]],
      [['Bumper', 'Shield Bump opens another fold', { sk: { shieldbump: { fold: 1 } } }], ['Second wind', 'Get 3 ink back each turn', { inkTurn: 3 }]],
      [['Knight’s oath', 'Health +8% and blocks 10% better', { hpP: 0.08, blockP: 0.1 }], ['Long practice', 'Perfect taps hit 12% harder', { perfP: 0.12 }]],
      [['Wide swing', 'Round Cut opens another fold', { sk: { roundcut: { fold: 1 } } }], ['Kept promise', 'Paper Promise hits 25% harder', { sk: { promise: { pow: 0.25 } } }]]],
  });
  FK.addHero('pip', {
    name: 'Pip', job: 'Tinkerer', kind: 'R', wears: 'sling', armour: 'cloth', start: { weapon: 'twigsling', armour: 'apron' }, base: { hp: 0.86, atk: 1.02, mag: 0.95, def: 0.85, spd: 13 }, about: 'Slingshot, bombs and bright ideas. Quick, and rude to scissors.',
    skills: [
      { id: 'tapbomb', name: 'Tap Bomb', at: 1, kind: 'R', ink: 4, pow: 1.5, to: 'foe', say: 'Small. Round. Very loud.' },
      { id: 'syrup', name: 'Sticky Syrup', at: 3, kind: 'P', ink: 4, pow: 0.7, to: 'foe', st: [['slow', 3, 0.35], ['soggy', 3, 0.25]], say: 'Slows a foe and softens its armour.' },
      { id: 'patch', name: 'Patch Up', at: 5, ink: 5, mend: 1.7, to: 'ally', say: 'Glue, tape and a kind word.' },
      { id: 'marbles', name: 'Marble Storm', at: 8, kind: 'R', ink: 8, pow: 0.72, hits: 3, to: 'foe', spread: true, say: 'Three marbles, three taps, any foes.' },
      { id: 'springs', name: 'Spring Boots', at: 12, ink: 7, to: 'ally', st: [['quick', 4, 0.4]], say: 'A friend moves more often.' },
      { id: 'tinsnap', name: 'Tin Snap', at: 16, kind: 'S', ink: 9, pow: 1.7, to: 'foe', say: 'A trap made from Empire scrap.' },
      { id: 'bigbang', name: 'Big Banger', at: 21, kind: 'R', ink: 13, pow: 1.25, to: 'foes', say: 'Cover your ears.' },
      { id: 'windup', name: 'Clockwork Duck', at: 26, ink: 13, to: 'allies', st: [['shield', 3, 0.8], ['quick', 2, 0.25]], say: 'It quacks. It helps. Nobody knows how.' },
      { id: 'overwind', name: 'Overwind', at: 31, ink: 14, to: 'ally', again: true, say: 'A friend takes the very next turn.' },
      { id: 'moonrocket', name: 'Moon Rocket', at: 36, kind: 'R', ink: 18, pow: 3, to: 'foe', say: 'It was always going to be the rocket.' }],
    grand: { id: 'everything', name: 'Everything at Once', kind: 'R', pow: 0.8, hits: 5, to: 'foe', spread: true, st: [['slow', 2, 0.3]], say: 'Pip empties the whole bag.' },
    talents: [
      [['Louder', 'Rock blows and skills +12%', { kR: 0.12 }], ['Good listener', 'Perfect taps fill courage faster', { perfC: 3 }]],
      [['Sticky fingers', 'More materials from every fight', { loot: 0.35 }], ['Better glue', 'Patch Up heals 40% more', { sk: { patch: { mend: 0.4 } } }]],
      [['Extra marble', 'Marble Storm throws one more', { sk: { marbles: { hits: 1 } } }], ['Light feet', 'Speed +12%', { spdP: 0.12 }]],
      [['Spare parts', 'Health +10%, and 1 ink back each turn', { hpP: 0.1, inkTurn: 1 }], ['Short fuse', 'Tap Bomb hits 25% harder', { sk: { tapbomb: { pow: 0.25 } } }]],
      [['Rude noise', 'Tin Snap opens another fold', { sk: { tinsnap: { fold: 1 } } }], ['Never misses', 'Perfect taps hit 14% harder', { perfP: 0.14 }]]],
  });
  FK.addHero('brindle', {
    name: 'Brindle', job: 'Sister of the Folded Lily', kind: 'P', wears: 'staff', armour: 'cloth', start: { weapon: 'sisterstaff', armour: 'sisterrobe' }, magic: true, base: { hp: 0.92, atk: 0.8, mag: 1.12, def: 0.9, spd: 9.5 }, about: 'Folding magic and mending. Dry as old parchment, and twice as tough.',
    skills: [
      { id: 'mend', name: 'Mend', at: 1, ink: 4, mend: 2.3, to: 'ally', say: 'Smooth a friend out again.' },
      { id: 'paperwind', name: 'Paper Wind', at: 1, kind: 'P', ink: 4, pow: 1.5, to: 'foe', say: 'A gust with a hundred edges.' },
      { id: 'smooth', name: 'Smooth Out', at: 4, ink: 4, mend: 0.8, clean: true, to: 'ally', st: [['mending', 3, 0.5]], say: 'Takes away bad things and heals bit by bit.' },
      { id: 'leaves', name: 'Thousand Leaves', at: 7, kind: 'P', ink: 8, pow: 0.95, to: 'foes', say: 'It is really only about nine hundred.' },
      { id: 'foldward', name: 'Fold Ward', at: 10, ink: 6, to: 'ally', st: [['shield', 4, 1.9]], say: 'A guard folded round a friend.' },
      { id: 'softrain', name: 'Soft Rain', at: 14, ink: 11, mend: 1.5, to: 'allies', say: 'Mends everyone.' },
      { id: 'wetpaper', name: 'Wet Paper', at: 18, kind: 'P', ink: 11, pow: 0.7, to: 'foes', st: [['soggy', 3, 0.3]], say: 'All foes go soft.' },
      { id: 'crane', name: 'The Crane', at: 23, kind: 'P', ink: 13, pow: 2.3, to: 'foe', say: 'It has a temper.' },
      { id: 'unfold', name: 'Unfold', at: 28, ink: 15, mend: 3, wake: true, to: 'ally', say: 'Wakes a friend who has gone flat.' },
      { id: 'lantern', name: 'Lantern Song', at: 33, ink: 16, to: 'allies', st: [['mending', 4, 0.6], ['brave', 3, 0.2]], say: 'The one the sisters sing at night.' },
      { id: 'creaselight', name: 'Crease-light', at: 37, kind: 'P', ink: 20, pow: 1.5, to: 'foes', mendAll: 1.4, say: 'Light from every fold. Heals and hurts.' }],
    grand: { id: 'cranes', name: 'A Thousand Cranes', mend: 4, to: 'allies', wake: true, st: [['shield', 3, 1.2]], say: 'Everyone gets up again.' },
    talents: [
      [['Kind hands', 'Healing +15%', { healP: 0.15 }], ['Sharp paper', 'Paper blows and skills +12%', { kP: 0.12 }]],
      [['Deep inkwell', '8 more ink', { ink: 8 }], ['Calm', 'Blocks are 15% better', { blockP: 0.15 }]],
      [['Double fold', 'Fold Ward also mends', { sk: { foldward: { mend: 1 } } }], ['Rustle', 'Thousand Leaves opens another fold', { sk: { leaves: { fold: 1 } } }]],
      [['Long prayers', 'Get 2 ink back each turn', { inkTurn: 2 }], ['Short prayers', 'Speed +12%', { spdP: 0.12 }]],
      [['Warm rain', 'Soft Rain heals 30% more', { sk: { softrain: { mend: 0.3 } } }], ['Paper cut', 'Paper Wind hits 25% harder', { sk: { paperwind: { pow: 0.25 } } }]]],
  });

  /** A new member of the party at level lv. */
  FK.newHero = (id, lv = 1) => ({ id, lv, xp: 0, hp: 1e9, ink: 1e9, gear: {}, talents: [] });
  /** Everything that changes a hero: talents and gear, added up. */
  function mods(h) {
    const m = { sk: {} }, add = (o) => { for (const k in o) if (k === 'sk') for (const s in o.sk) { m.sk[s] = m.sk[s] || {}; for (const q in o.sk[s]) m.sk[s][q] = (m.sk[s][q] || 0) + o.sk[s][q]; } else m[k] = (m[k] || 0) + o[k]; };
    HEROES[h.id].talents.forEach((row, i) => { const c = h.talents[i]; if (c !== undefined && c !== null && h.lv >= FK.TALENT_AT[i]) add(row[c][2]); });
    for (const s in h.gear) if (h.gear[s]) add(FK.Kit.stats(h.gear[s])); return m;
  }
  /** The numbers a hero fights with. Six tenths come from the level, the rest from plain gear of that level. */
  FK.stats = (h) => {
    const d = HEROES[h.id], b = d.base, m = mods(h), M = FK.might(h.lv), up = (k) => 1 + (m[k] || 0), power = (M * 0.6 + (m.atk || 0)) * up('atkP');
    return { hp: Math.round((M * 6 * b.hp + (m.hp || 0)) * up('hpP')), ink: Math.round(20 + h.lv * 0.6 + (m.ink || 0)), atk: power * (d.magic ? b.mag : b.atk), mag: (M * 0.6 + (m.atk || 0) + (m.mag || 0)) * b.mag * up('atkP'), def: (M * 0.6 + (m.def || 0)) * b.def * up('defP'), spd: b.spd * up('spdP') + (m.spd || 0), mods: m };
  };
  FK.skillsOf = (h) => HEROES[h.id].skills.filter((s) => s.at <= h.lv);
  /** Talents that are open but not chosen yet. */
  FK.openTalents = (h) => FK.TALENT_AT.map((lv, i) => i).filter((i) => HEROES[h.id].talents[i] && h.lv >= FK.TALENT_AT[i] && (h.talents[i] === undefined || h.talents[i] === null));
  FK.rest = (h) => { const s = FK.stats(h); h.hp = s.hp; h.ink = s.ink; };
  /** Gives experience. Returns the new levels, each with what it brought. */
  FK.learn = (h, xp) => { const out = []; if (h.lv >= FK.MAX) return out; h.xp += xp; while (h.lv < FK.MAX && h.xp >= FK.need(h.lv)) { h.xp -= FK.need(h.lv); const a = FK.stats(h); h.lv++; const b = FK.stats(h); h.hp = Math.min(b.hp, h.hp + b.hp - a.hp); h.ink = Math.min(b.ink, h.ink + 4); out.push({ lv: h.lv, skills: HEROES[h.id].skills.filter((s) => s.at === h.lv), talent: FK.TALENT_AT.includes(h.lv) && !!HEROES[h.id].talents[FK.TALENT_AT.indexOf(h.lv)] }); } return out; };
  /** Experience a party of level lv gets for a foe of level f. */
  FK.xpFor = (lv, f, worth = 1) => Math.round(FK.foeXp(f) * worth * (f >= lv ? 1 + Math.min(0.5, (f - lv) * 0.12) : Math.max(0.05, 1 - (lv - f) * 0.2)));
})(globalThis.FK);
