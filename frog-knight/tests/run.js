#!/usr/bin/env node
/* Frog Knight rules tests (no browser needed).
 *   node frog-knight/tests/run.js            everything
 *   node frog-knight/tests/run.js thread     only tests whose name contains "thread" */
'use strict';
const FK = require('./load.js'), { Kit } = FK, tests = [], test = (name, fn) => tests.push({ name, fn });
const ok = (c, m) => { if (!c) throw new Error(m || 'assertion failed'); }, eq = (a, b, m) => ok(a === b, `${m || 'value'}: expected ${b}, got ${a}`), near = (a, b, e, m) => ok(Math.abs(a - b) <= e, `${m || 'value'}: expected about ${b}, got ${a}`);

/* small helpers */
const geared = (h) => { for (const r of Object.values(FK.RECIPES)) { const it = FK.ITEMS[r.make]; if (!Kit.SLOT[it.type] || it.lv > h.lv) continue; const g = Kit.make(r.make, 1, 5); if (Kit.canWear(h, g) && (!h.gear[Kit.slot(g)] || Kit.worth(h.gear[Kit.slot(g)]) < Kit.worth(g))) h.gear[Kit.slot(g)] = g; } FK.rest(h); return h; };
const party = (lv, ids = ['fenn', 'pip', 'brindle']) => ids.map((id) => geared(FK.newHero(id, lv)));
const battle = (foes, o = {}) => new FK.Battle({ party: party(o.lv || 5, o.who), foes, seed: 3, ...o });
const hitOf = (ev) => ev.filter((e) => e.t === 'hit');
/** Plays a whole fight the way the stand-in player does. */
const fightOut = (B, skill = 1, seed = 9) => { const d = FK.dice(seed); let n = 0; while (!B.over) { ok(++n < 400, 'the fight never ends'); const u = B.next(); if (u.side === 'h') { const a = FK.think(B, u, skill); B.act(u, a, Array.from({ length: B.blows(u, a) }, () => FK.tapLike(d, skill))); } else { const p = B.plan(u); B.act(u, p, Array.from({ length: 12 }, () => FK.tapLike(d, skill))); } } return n; };
const game = (map, x, y, more = {}) => { const G = new FK.Game(); G.dice = FK.dice(4); G.fresh('Moss'); G.ui = null; G.stack = []; Object.assign(G.S, { chapter: 1, ...more }); G.mode = 'walk'; if (map) G.enter(map, x, y, 's', true); G.ui = null; G.stack = []; G.hold = 0; return G; };
const wild = (G, list, o = {}) => { G.fight(list, o); return G.battle; };
/** Answers everything until the screen is calm. pick chooses at questions. */
const through = (G, pick = 0, max = 4000) => { const said = []; for (let n = 0; n < max; n++) { const u = G.ui; if (u) { said.push(u.kind + ':' + (u.text || u.id || '')); if (u.kind === 'battle') { const B = G.battle; for (const f of B.foes) { f.hp = 0; f.flat = true; } B.settle(); if (!B.over) B.over = 'won'; B.after(); G.finish(); continue; } G.reply(u.kind === 'choice' ? pick : 0); continue; } if (!G.stack.length && !G.hold && !G.wait) return said; G.step(1 / 30); } throw new Error('a scene waits for ever: ' + said.slice(-3)); };

/* ---------------- rock, paper, scissors ---------------- */
test('kinds: rock beats scissors, scissors beat paper, paper beats rock', () => { eq(FK.versus('R', 'S'), 1); eq(FK.versus('S', 'P'), 1); eq(FK.versus('P', 'R'), 1); eq(FK.versus('S', 'R'), -1); eq(FK.versus('R', 'R'), 0); for (const k of 'RPS') { eq(FK.versus(FK.LOSES[k], k), 1, 'what beats ' + k); eq(FK.versus(k, FK.BEATS[k]), 1, 'what it beats'); } });
test('dice: the same seed falls the same way', () => { const a = FK.dice(7), b = FK.dice(7); for (let i = 0; i < 50; i++) eq(a(), b()); const c = FK.dice(8); let same = 0; for (let i = 0; i < 50; i++) same += FK.dice(7)() === c(); ok(same < 3); });

/* ---------------- battle ---------------- */
test('battle: a strong blow hurts more than an even one, and a weak one less', () => {
  const dmg = (kind) => { const B = battle([['mudling', 5]]), f = B.foes[0]; f.kind = kind; f.hp = f.max = 9999; f.folds = f.foldMax = 99; return hitOf(B.act(B.heroes[0], { do: 'attack', to: f }, [0]))[0].dmg; }, k = FK.HEROES.fenn.kind;
  const strong = dmg(FK.BEATS[k]), even = dmg(k), weak = dmg(FK.LOSES[k]); near(strong / even, 1.5, 0.12, 'strong'); near(weak / even, 0.6, 0.1, 'weak');
});
test('battle: a good tap hits harder, and a good block hurts less', () => {
  const hit = (tap) => { const B = battle([['mudling', 5]]), f = B.foes[0]; f.hp = f.max = 9999; f.folds = f.foldMax = 99; return hitOf(B.act(B.heroes[0], { do: 'attack', to: f }, [tap]))[0].dmg; }; near(hit(2) / hit(0), 1.5, 0.1, 'perfect'); near(hit(1) / hit(0), 1.25, 0.1, 'good');
  const took = (tap) => { const B = battle([['mudling', 5]]), f = B.foes[0], m = f.def0.moves.find((x) => x.pow); return hitOf(B.act(f, { do: 'move', move: m, to: [B.heroes[0]] }, [tap]))[0].dmg; }; ok(took(2) < took(1) && took(1) < took(0), 'blocks'); near(took(2) / took(0), 0.4, 0.09, 'perfect block');
});
test('battle: breaking every fold crumples a foe: it loses a turn and takes more', () => {
  const B = battle([['mudling', 5]]), f = B.foes[0]; f.hp = f.max = 99999; f.kind = FK.BEATS[FK.HEROES.fenn.kind]; let ev = [], n = 0; while (!f.crumpled && n++ < 20) ev = B.act(B.heroes[0], { do: 'attack', to: f }, [2]); ok(f.crumpled, 'crumpled'); ok(ev.some((e) => e.t === 'crumple')); eq(B.plan(f).do, 'rise', 'its next turn'); B.act(f, B.plan(f)); ok(!f.crumpled); eq(f.folds, f.foldMax, 'folds back');
});
test('battle: ink is spent on skills, comes back with blows, and stops you when it is gone', () => {
  const B = battle([['mudling', 5]]), u = B.heroes[0], s = B.skills(u).find((x) => x.ink); B.foes[0].hp = B.foes[0].max = 9999; const was = u.ink; B.act(u, { do: 'skill', id: s.id, to: B.foes[0] }, [1, 1, 1]); eq(u.ink, Math.min(u.inkMax, was + 1 + (u.mods.inkTurn || 0)) - B.cost(u, s), 'ink'); u.ink = 0; ok(!B.can(u, { do: 'skill', id: s.id })); B.act(u, { do: 'attack', to: B.foes[0] }, [0]); ok(u.ink >= 4, 'ink back');
});
test('battle: courage fills up from good timing and pays for a grand move', () => { const B = battle([['mudling', 5]]), u = B.heroes[0]; B.foes[0].hp = B.foes[0].max = 99999; ok(!B.can(u, { do: 'grand' })); let n = 0; while (B.courage < 100 && n++ < 60) B.act(u, { do: 'attack', to: B.foes[0] }, [2]); ok(n > 6 && n < 30, 'after ' + n); ok(B.can(u, { do: 'grand' })); B.act(u, { do: 'grand', to: B.foes[0] }, [2, 2, 2, 2]); ok(B.courage < 60, 'spent'); });
test('battle: the line at the top tells the truth about who is next', () => { const B = battle([['mudling', 5], ['strider', 5]]); for (let i = 0; i < 12 && !B.over; i++) { const w = B.order(1)[0], u = B.next(); ok(w === u, 'turn ' + i); if (u.side === 'h') B.act(u, { do: 'guard' }); else B.act(u, B.plan(u), [2, 2, 2]); } });
test('battle: flat friends can be woken, and everyone flat is a loss', () => { const B = battle([['mudling', 5]], { bag: { smoothstone: 1 } }), [a, b, c] = B.heroes, ev = []; B.fall(b, ev); ok(b.flat); B.act(a, { do: 'item', id: 'smoothstone', to: b }); ok(!b.flat && b.hp > 0, 'awake'); eq(B.bag.smoothstone, 0); B.fall(a, ev); B.fall(b, ev); ok(!B.over); B.fall(c, ev); eq(B.over, 'lost'); });
test('battle: you can run from a wild fight but never from a boss', () => { const B = battle([['mudling', 5]]); B.act(B.heroes[0], { do: 'flee' }); eq(B.over, 'fled'); const C = battle([['snipjack', 3]], { boss: true }); ok(!C.can(C.heroes[0], { do: 'flee' })); C.act(C.heroes[0], { do: 'flee' }); eq(C.over, null); });
test('battle: every foe there is can be fought to the end, and uses all of its moves', () => {
  for (const id in FK.FOES) { const d = FK.FOES[id]; for (let s = 1; s < 5; s++) { const B = battle([[id, 6]], { lv: 9, seed: s, boss: !!d.boss }); fightOut(B, 1, s); ok(['won', 'lost', 'fled'].includes(B.over), id); }
    const used = new Set(), B = battle([[id, 6], [id, 6]], { lv: 9, boss: !!d.boss }), f = B.foes[0]; for (let i = 0; i < 160; i++) { const last = (d.phases || []).length; f.phase = i < 80 ? 0 : last; f.hp = i % 3 ? f.max * 0.3 : f.max; B.foes.length = 2; B.foes[1].flat = false; B.foes[1].hp = B.foes[1].max * 0.4; for (const h of B.heroes) { h.hp = h.max; h.flat = false; } const p = B.plan(f); if (p.move) used.add(p.move.name); B.act(f, p); B.over = null; f.flat = false; }
    for (const m of d.moves) ok(used.has(m.name), `${id} never uses ${m.name}`); }
});
test('battle: a boss changes when its health falls', () => { for (const id in FK.FOES) { const d = FK.FOES[id]; if (!d.phases) continue; const B = battle([[id, 6]], { boss: true }), f = B.foes[0]; let ev = []; f.hp = 1; B.turnBoss(f, ev); eq(ev.filter((e) => e.t === 'phase').length, d.phases.length, id); eq(f.phase, d.phases.length); } });

/* ---------------- heroes and gear ---------------- */
test('levels: experience adds up, and the last level is the last', () => { const h = FK.newHero('fenn', 1); FK.rest(h); const l = FK.learn(h, FK.need(1) + FK.need(2)); eq(h.lv, 3); eq(l.length, 2); eq(h.xp, 0); FK.learn(h, 1e12); eq(h.lv, FK.MAX); eq(FK.learn(h, 1e9).length, 0); });
test('levels: every level makes every hero stronger', () => { for (const id in FK.HEROES) { let was = null; for (let lv = 1; lv <= FK.MAX; lv++) { const s = FK.stats(FK.newHero(id, lv)); if (was) for (const k of ['hp', 'atk', 'def']) ok(s[k] > was[k], `${id} ${k} at ${lv}`); was = s; } } });
test('levels: weak foes stop being worth it, so grinding never pays', () => { eq(FK.xpFor(8, 8), Math.round(FK.foeXp(8))); ok(FK.xpFor(10, 5) < FK.foeXp(5) * 0.1); ok(FK.xpFor(5, 7) > FK.foeXp(7)); });
test('talents: two to choose from, and the choice counts', () => { for (const id in FK.HEROES) { const h = FK.newHero(id, FK.MAX); FK.HEROES[id].talents.forEach((row, i) => { eq(row.length, 2, id + ' talent ' + i); const bare = JSON.stringify(FK.stats({ ...h, talents: [] })); for (const c of [0, 1]) { const t = []; t[i] = c; ok(JSON.stringify(FK.stats({ ...h, talents: t })) !== bare, `${id} talent ${i}.${c} does nothing`); } }); } });
test('gear: better colours, higher levels and tempering are always better', () => { for (const id in FK.ITEMS) { const it = FK.ITEMS[id]; if (!Kit.SLOT[it.type]) continue; let was = 0; for (let q = it.q || 0; q < 5; q++) { const w = Kit.worth(Kit.make(id, q)); ok(w > was, id + ' q' + q); was = w; } const g = Kit.make(id, 1); const a = Kit.worth(g); g.t = 3; ok(Kit.worth(g) > a, id + ' tempered'); ok(Kit.says(g), id); } });
test('gear: the same piece always has the same gifts', () => { const a = Kit.make('bogsword', 3, 77), b = JSON.parse(JSON.stringify(a)); eq(JSON.stringify(Kit.gifts(a)), JSON.stringify(Kit.gifts(b))); ok(Object.keys(Kit.gifts(a)).length >= 3); });
test('crafting: timing decides the colour, never luck', () => { eq(Kit.grade([0, 0, 0]), 0); eq(Kit.grade([1, 1, 1]), 1); eq(Kit.grade([2, 2, 1]), 2); eq(Kit.grade([2, 2, 2], true), 3); });
test('crafting: making takes the materials, tempering and taking apart work', () => {
  const G = game('reedwick', 28, 9), r = Object.values(FK.RECIPES).find((x) => x.at === 'forge'); G.S.recipes.push(r.id); eq(G.make(r.id, [1, 1, 1]), null, 'without materials'); for (const k in r.need) G.S.bag[k] = r.need[k]; G.S.buttons = 9999; const o = G.make(r.id, [2, 2, 2]); ok(o, 'made'); for (const k in r.need) eq(G.S.bag[k], 0, k);
  const g = G.S.gear.find((x) => x.b === r.make); ok(g, 'in the bag'); G.S.bag.scrap = 50; ok(G.temper(g)); eq(g.t, 1); const n = G.S.gear.length; ok(G.apart(G.S.gear.indexOf(g)).scrap > 0); eq(G.S.gear.length, n - 1);
});
test('shop: buying and selling, and no money from nothing', () => { const G = game('reedwick', 28, 9), S = G.S; S.buttons = 50; ok(G.buy('lilytea')); eq(S.buttons, 50 - FK.ITEMS.lilytea.price); G.sellItem('lilytea'); ok(S.buttons < 50, 'a loss'); S.buttons = 0; ok(!G.buy('lilytea')); for (const id in FK.ITEMS) { const it = FK.ITEMS[id]; if (it.price) { S.buttons = it.price; S.bag[id] = 0; if (G.buy(id)) { G.sellItem(id); ok(S.buttons <= it.price, id); } } } });
test('gear: wearing swaps, "wear the best" does, and nobody wears what they cannot', () => { const G = game('reedwick', 28, 9), S = G.S; S.heroes.fenn.lv = 6; const sword = Object.values(FK.ITEMS).filter((i) => i.type === 'sword' && i.lv <= 6), staff = Object.values(FK.ITEMS).find((i) => i.type === 'staff'); S.gear = [Kit.make(sword[0].id, 0), Kit.make(sword[0].id, 3, 9), Kit.make(staff.id, 4)]; G.best('fenn'); eq(S.heroes.fenn.gear.weapon.q, 3); ok(!G.wear('fenn', S.gear.findIndex((g) => g.b === staff.id)), 'a staff'); ok(S.gear.length >= 2, 'nothing is lost'); });

test('walking: you can only use what you face, and nobody turns round for you', () => { const G = game('camp', 30.5, 12.4); G.S.quests.dotted = 2; G.refresh(); G.actors = G.actors.filter((a) => a.type !== 'foes'); const at = (d) => { G.me.dir = d; const n = G.near(); return n && n.a.id; }; eq(at('n'), 'cage2', 'facing it'); for (const d of ['s', 'e', 'w']) ok(at(d) !== 'cage2', 'facing ' + d); G.me.dir = 's'; G.use(); eq(G.me.dir, 's', 'not turned'); ok(!G.S.flags.cage2, 'still shut'); G.step(1 / 30, { x: 0, y: -1 }); eq(at(G.me.dir), 'cage2', 'one step toward it'); });

/* ---------------- the red thread ---------------- */
test('thread: only the Empire\'s own are not tied, and they are the few', () => { const own = Object.values(FK.FOES).filter((f) => f.own), tied = Object.values(FK.FOES).filter((f) => f.tied); for (const id of ['nipper', 'pinner', 'stapler', 'hound', 'snipguard', 'snipjack', 'nick']) ok(FK.FOES[id].own, id); for (const id of ['wolf', 'boar', 'raven', 'adder', 'bat', 'gargoyle', 'oldarmour', 'troll', 'dragonling', 'quire']) ok(FK.FOES[id].tied, id); ok(tied.length > own.length, 'more creatures than scissors'); });
test('thread: beaten creatures are counted as freed, the Empire\'s own are not', () => { const G = game('marsh', 57, 74); G.S.heroes.fenn.lv = 9; G.S.flags.sawthread = 1; const won = (l) => { const B = wild(G, l); for (const f of B.foes) { f.hp = 0; f.flat = true; } B.settle(); B.after(); G.finish(); through(G); }; won([['wolf', 2], ['boar', 2]]); eq(G.S.counts.loose, 2); won([['nipper', 2]]); eq(G.S.counts.loose, 2); });

/* ---------------- the story ---------------- */
test('story: a scene after a boss is told, both when you walk into it and when the story starts the fight', () => {
  for (const id in FK.MAPS) for (const a of FK.mapOf(id).actors) if (a.type === 'foes' && a.boss && a.after) { const G = game(id, Math.floor(a.x), Math.floor(a.y) + 1); G.S.party = ['fenn', 'pip', 'brindle']; for (const h of ['pip', 'brindle']) G.S.heroes[h] = FK.newHero(h, 7); for (const w of (a.when || '').split(/\s+/)) if (w && !/[!:]/.test(w)) G.S.flags[w] = 1; G.refresh();
    if (!G.actors.some((q) => q.id === a.id)) continue; FK.addScenes(`=== test.boss\n@battle ${a.id}\n* And after.\n`); const told = []; G.stack = Object.assign([], { push(...x) { told.push(...x.map((q) => q.id)); return Array.prototype.push.apply(this, x); } }); G.tell('test.boss'); through(G); delete FK.SCENES['test.boss']; ok(told.includes(a.after), `${id}: ${a.after} was never told`); }
});
test('story: words, orders and names all fit together', () => { const r = require('./words.js')(FK); eq(r.bad.length, 0, r.bad.join('; ')); ok(r.words > 8000, r.words + ' words'); });
test('story: every person, chest, plant and way out can be walked to', () => { const bad = require('./reach.js')(FK); eq(bad.length, 0, bad.join('; ')); });
test('story: losing puts everything back and lets you try again', () => { const G = game('marsh', 57, 74); G.S.bag.lilytea = 3; FK.rest(G.S.heroes.fenn); const B = wild(G, [['wolf', 3]]); B.act(B.heroes[0], { do: 'item', id: 'lilytea', to: B.heroes[0] }); B.fall(B.heroes[0], []); B.after(); G.finish(); eq(G.ui.kind, 'lost'); G.reply(0); eq(G.ui.kind, 'battle', 'another go'); eq(G.S.bag.lilytea, 3, 'the tea is back'); });
test('story: a saved game opens exactly where it was', () => { const G = game('marsh', 57, 74, { buttons: 321 }); G.S.flags.sawthread = 1; G.quest('mail'); G.changed(); const s = G.save(); FK.Save.write(1, s); const H = new FK.Game(); H.load(FK.Save.read(1)); eq(H.S.buttons, 321); eq(H.S.map, 'marsh'); eq(H.me.x, G.me.x); eq(JSON.stringify(H.S.quests), JSON.stringify(G.S.quests)); FK.Save.remove(1); eq(FK.Save.read(1), null); });
test('story: a broken or foreign save is left alone, not a crash', () => { FK.store.set('ff.frogknight.save2', '{oops'); eq(FK.Save.read(2), null); FK.store.set('ff.frogknight.save2', '{"v":99}'); eq(FK.Save.read(2), null); FK.store.del('ff.frogknight.save2'); });
test('story: people have something to say at every point they can be met', () => { for (const id in FK.MAPS) for (const a of FK.mapOf(id).actors) if (a.type === 'npc' && a.talk) { const t = a.talk[a.talk.length - 1]; ok(!t[0] || a.when, `${id}: ${a.id} can be left without words`); } });

/* ---------------- run ---------------- */
const only = process.argv[2], list = tests.filter((t) => !only || t.name.includes(only)); let bad = 0; const t0 = Date.now();
for (const t of list) { try { t.fn(); console.log('ok   ' + t.name); } catch (e) { bad++; console.log('FAIL ' + t.name + '\n     ' + (e.stack || e).toString().split('\n').slice(0, 3).join('\n     ')); } }
console.log(`${list.length - bad} of ${list.length} passed in ${((Date.now() - t0) / 1000).toFixed(1)} s`); process.exit(bad ? 1 : 0);
