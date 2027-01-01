/* Frog Knight: things. Materials, food, weapons, armour, charms, their colours, and how they are made. */
'use strict';
(function (FK) {
  FK.QUALITY = [['Plain', '#cfd3dc', 1], ['Fine', '#7ddb6a', 1.14], ['Rare', '#5fb4ff', 1.3], ['Royal', '#c58bff', 1.48], ['Legend', '#ffae4a', 1.7]];
  const ITEMS = (FK.ITEMS = {}), RECIPES = (FK.RECIPES = {});
  /** Every name is used once: a later chapter must never write over an earlier one. */ FK.fresh = (have, o) => { for (const k in o) if (Object.hasOwn(have, k)) throw new Error('the name ' + k + ' is taken'); return o; };
  FK.addItems = (o) => { FK.fresh(ITEMS, o); for (const k in o) { o[k].id = k; ITEMS[k] = o[k]; } }; FK.addRecipes = (o) => { FK.fresh(RECIPES, o); for (const k in o) { o[k].id = k; RECIPES[k] = o[k]; } };
  /* Small gifts on fine and better gear. One for each colour step, chosen from the item itself, so the same item always has the same ones. */
  const GIFTS = [['kR', 0.07, 'Rock blows'], ['kP', 0.07, 'Paper blows'], ['kS', 0.07, 'Scissors blows'], ['hpP', 0.06, 'health'], ['spdP', 0.05, 'speed'], ['ink', 4, 'ink'], ['healP', 0.08, 'healing'], ['perfP', 0.08, 'perfect taps'], ['blockP', 0.07, 'blocks']];
  const SLOT = { sword: 'weapon', sling: 'weapon', staff: 'weapon', bow: 'weapon', shears: 'weapon', maul: 'weapon', plate: 'armour', cloth: 'armour', charm: 'charm' };
  const Kit = (FK.Kit = {
    GIFTS, SLOT, slot: (g) => SLOT[ITEMS[g.b].type],
    /** A piece of gear: b what it is, q colour 0-4, t times tempered, s its own number. */
    make: (b, q = 0, s = 0) => ({ b, q: Math.max(q, ITEMS[b].q || 0), t: 0, s: s >>> 0 }),
    gifts(g) { const it = ITEMS[g.b], own = it.gifts || {}, d = FK.dice(FK.hash(g.b) ^ (g.s * 2654435761)), out = { ...own }, bag = GIFTS.slice(); for (let i = 0; i < Math.min(3, g.q); i++) { const [k, v] = bag.splice(d.int(bag.length), 1)[0], big = v * (k === 'ink' ? 1 : 1 + it.lv * 0.01); out[k] = (out[k] || 0) + (k === 'ink' ? Math.round(big) : big); } return out; },
    /** The numbers it adds. */
    stats(g) {
      const it = ITEMS[g.b], sl = SLOT[it.type], M = FK.might(it.lv) * FK.QUALITY[g.q][2] * (1 + g.t * 0.06), out = this.gifts(g);
      if (sl === 'weapon') out.atk = M * 0.4 * (it.w || 1); if (sl === 'armour') { out.def = M * 0.4 * (it.w || 1); out.hp = M * 0.35 * (it.w || 1); } if (sl === 'charm') { out.hp = (out.hp || 0) + M * 0.3 * (it.w || 1); out.mag = M * 0.05; } return out;
    },
    /** One number to compare gear by. */
    worth(g) { const s = this.stats(g); return Math.round(((s.atk || 0) + (s.def || 0) + (s.hp || 0) * 0.4) * 5); },
    name: (g) => (g.q ? FK.QUALITY[g.q][0] + ' ' : '') + ITEMS[g.b].name + (g.t ? ' +' + g.t : ''),
    canWear: (hero, g) => { const h = FK.HEROES[hero.id], ty = ITEMS[g.b].type; return (ty === h.wears || ty === h.armour || ty === 'charm') && hero.lv >= ITEMS[g.b].lv - 2; },
    says(g) { const s = this.stats(g), out = []; const pc = (x) => Math.round(x * 100) + '%'; if (s.atk) out.push(`Power ${Math.round(s.atk * 5)}`); if (s.def) out.push(`Armour ${Math.round(s.def * 5)}`); if (s.hp) out.push(`Health +${Math.round(s.hp)}`); for (const [k, , n] of GIFTS) if (s[k]) out.push(k === 'ink' ? `+${s[k]} ink` : `+${pc(s[k])} ${n}`); if (s.sk || s.ward || s.inkTurn) out.push(ITEMS[g.b].gift); return out; },
    price: (g) => Math.round(FK.might(ITEMS[g.b].lv) * FK.QUALITY[g.q][2] ** 2 * 2.2),
    /** What comes out when gear is taken apart: about a third of what it took, and scraps. */
    apart(g) { const r = Object.values(RECIPES).find((x) => x.make === g.b), out = {}; if (r) for (const k in r.need) { const n = Math.floor(r.need[k] * 0.35 + 0.3); if (n) out[k] = n; } out.scrap = (out.scrap || 0) + 1 + g.q; if (g.q >= 2) out.brightcrease = g.q - 1; return out; },
    /** Three taps, each 0, 1 or 2: how good did it get? A bright crease lifts it one step. Never luck. */
    grade: (taps, bright) => Math.min(3, (taps.reduce((a, b) => a + b, 0) >= 5 ? 2 : taps.reduce((a, b) => a + b, 0) >= 3 ? 1 : 0) + (bright ? 1 : 0)),
    temperCost: (g) => ({ buttons: Math.round(FK.might(ITEMS[g.b].lv) * (g.t + 1) * 0.8), mats: { scrap: 2 + g.t * 2, ...(g.t >= 2 ? { brightcrease: g.t - 1 } : {}) } }),
  });

  FK.addItems({
    // food and mixtures: how: what it does in a battle or in the bag
    lilytea: { name: 'Lily tea', type: 'food', price: 12, use: { to: 'ally', heal: 0.4 }, say: 'Heals 40% of health.' },
    pondpie: { name: 'Pond pie', type: 'food', price: 30, use: { to: 'allies', heal: 0.35 }, say: 'Heals everyone 35%.' },
    inkberry: { name: 'Inkberry juice', type: 'food', price: 22, use: { to: 'ally', ink: 14 }, say: 'Gives 14 ink.' },
    smoothstone: { name: 'Smoothing stone', type: 'food', price: 40, use: { to: 'ally', wake: 0.5 }, say: 'Wakes a friend who has gone flat.' },
    popbark: { name: 'Pop bark', type: 'food', price: 18, use: { to: 'foe', kind: 'R', pow: 1.6 }, say: 'Rock. Goes bang on one foe.' },
    papercuts: { name: 'Paper storm', type: 'food', price: 18, use: { to: 'foes', kind: 'P', pow: 0.9 }, say: 'Paper. Blows over all foes.' },
    bravesoup: { name: 'Brave soup', type: 'food', price: 26, use: { to: 'ally', st: ['brave', 4, 0.3] }, say: 'Stronger blows for 4 turns.' },
    // materials
    reed: { name: 'Marsh reed', type: 'mat', price: 3, say: 'Bends and does not break.' }, bogiron: { name: 'Bog iron', type: 'mat', price: 6, say: 'Red lumps from the bottom of the marsh.' }, mudroot: { name: 'Mudroot', type: 'mat', price: 4, say: 'Bitter. Good for you.' }, lilypetal: { name: 'Lily petal', type: 'mat', price: 5, say: 'Still warm from the sun.' }, inkcap: { name: 'Ink cap', type: 'mat', price: 5, say: 'A mushroom that writes back.' }, silk: { name: 'Pond silk', type: 'mat', price: 7, say: 'Spun by striders on still mornings.' }, shell: { name: 'Snail shell', type: 'mat', price: 8, say: 'Given, never taken.' }, scrap: { name: 'Empire scrap', type: 'mat', price: 5, say: 'Bits of cold steel.' }, brightcrease: { name: 'Bright crease', type: 'mat', price: 60, say: 'A fold that shines by itself. Lifts what you make by one colour.' },
  });
})(globalThis.FK);
