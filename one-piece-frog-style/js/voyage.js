/* One Piece Frog Style — the voyage (twelve battles across the places) and the lessons, as plain rules: no drawing, so
 * the tests can play them. The screens are in journey.js. */
'use strict';
(function (OP) {
  const { clamp } = OP;

  // ---------- the voyage ----------
  // foes: who is waiting (first one starts); level: how sharp the CPU is (0 easy .. 2 hard, steps in between count);
  // rules: what is different here (match.js RULES); combo: the hits in a row the third star asks for
  const BATTLES = [
    { place: 'merry', name: 'Warm-Up on Deck', foes: ['usopp', 'chopper'], level: 0, combo: 4, say: 'Sunny skies. Shake off the sleep!' },
    { place: 'merry', name: 'A Following Wind', foes: ['nami', 'usopp'], level: 0.15, combo: 5, rules: { charge: 1.7 }, say: 'Tailwind: the HYPER meter fills faster.' },
    { place: 'harbour', name: 'Lantern Night', foes: ['chopper', 'nami'], level: 0.35, combo: 5, say: 'The whole market has come to watch.' },
    { place: 'harbour', name: 'Last Boat Out', foes: ['sanji', 'usopp'], level: 0.5, combo: 6, rules: { time: 70 }, say: 'The boat leaves soon: only 70 seconds.' },
    { place: 'ruins', name: 'Crumbling Columns', foes: ['zoro', 'nami'], level: 0.7, combo: 6, rules: { crush: 1.9 }, say: 'Guards wear down fast here. Don\'t just block!' },
    { place: 'ruins', name: 'High Noon', foes: ['luffy', 'chopper'], level: 0.85, combo: 7, rules: { power: 1.25 }, say: 'Hot sand, hot tempers: every blow hits harder.' },
    { place: 'snow', name: 'Slippery When Icy', foes: ['chopper', 'sanji'], level: 1, combo: 7, rules: { grip: 0.32 }, say: 'Ice! Everybody slides.' },
    { place: 'snow', name: 'Snowball\'s Chance', foes: ['usopp', 'zoro'], level: 1.15, combo: 7, rules: { grip: 0.5, meter: [1000, 1000] }, say: 'Still icy, and everyone starts with a full HYPER bar.' },
    { place: 'storm', name: 'Hold On Tight', foes: ['nami', 'sanji'], level: 1.3, combo: 8, rules: { charge: 1.5, power: 1.1 }, say: 'The storm is wild and so are the fighters.' },
    { place: 'sky', name: 'Thin Air', foes: ['usopp', 'luffy'], level: 1.5, combo: 8, rules: { gravity: 0.68 }, say: 'Up here you jump higher and fall slower.' },
    { place: 'fire', name: 'Hot Feet', foes: ['zoro', 'sanji'], level: 1.7, combo: 8, rules: { power: 1.25, crush: 1.4 }, say: 'Keep moving. This floor is hot.' },
    { place: 'fire', name: 'The Last Battle', foes: ['luffy', 'zoro'], level: 2, combo: 10, rules: { charge: 1.4, meter: [1000, 1000] }, say: 'Everything you have learned. Give it all!' },
  ];
  const STARS = ['Win the battle', 'Keep both of your crew standing', (b) => `Land ${b.combo} hits in a row`];
  const HELP = 3; // after this many lost tries the helping hand doesn't get any stronger

  const fresh = () => ({ crew: null, at: 0, stars: BATTLES.map(() => 0), lost: 0, won: false });
  const Voyage = OP.Voyage = {
    BATTLES, STARS, HELP,
    /** What is saved: {crew:[id,id]|null, at: the furthest battle open, stars: [bits per battle], lost: tries lost there, won}. */
    load() { const s = Object.assign(fresh(), OP.store.get('voyage', {})); if (!Array.isArray(s.stars) || s.stars.length !== BATTLES.length) s.stars = fresh().stars; s.at = clamp(s.at | 0, 0, BATTLES.length - 1); if (s.crew && !(s.crew.length === 2 && s.crew.every((id) => OP.RosterById[id]))) s.crew = null; return s; },
    save(s) { OP.store.set('voyage', s); return s; },
    reset() { const s = fresh(); s.crew = Voyage.load().crew; return Voyage.save(s); },
    starCount: (bits) => (bits & 1) + (bits >> 1 & 1) + (bits >> 2 & 1),
    starText: (b, i) => (typeof STARS[i] === 'function' ? STARS[i](b) : STARS[i]),
    total(s) { return s.stars.reduce((n, b) => n + Voyage.starCount(b), 0); },
    /** The match for battle i. `lost`: tries already lost there; every one makes the next a little kinder. */
    match(i, crew, lost = 0, difficulty = OP.settings.difficulty) {
      const b = BATTLES[i], h = Math.min(lost, HELP), level = clamp(b.level + [-0.5, 0, 0.4][difficulty] - h * 0.3, 0, 2), R = b.rules || {};
      return {
        mode: 'voyage', battle: i, place: b.place, level, rules: Object.assign({}, R, { take: [(difficulty === 0 ? 0.8 : 1) * (1 - 0.12 * h), 1] }),
        teams: [{ chars: crew.slice(), pal: [0, 0], ctrl: 'p1' }, { chars: b.foes.slice(), pal: b.foes.map((id) => (crew.includes(id) ? 1 : 0)), ctrl: 'cpu' }],
      };
    },
    /** Stars earned in a finished match, as bits (1 won, 2 nobody knocked out, 4 the combo). 0 when it was lost. */
    judge(m, i) { const [me] = m.teams; if (m.winner !== me) return 0; return 1 | (me.members.every((f) => f.alive) ? 2 : 0) | (Math.max(m.stats.best[0], me.combo.hits) >= BATTLES[i].combo ? 4 : 0); },
    /** Books the result: returns {bits, fresh: newly earned stars, next: the battle that opens, cup: the voyage was just won}. */
    finish(s, i, bits) {
      if (!bits) { if (i === s.at) s.lost++; Voyage.save(s); return { bits, fresh: 0, next: null, cup: false }; }
      const got = bits & ~s.stars[i], cup = i === BATTLES.length - 1 && !s.won; s.stars[i] |= bits;
      let next = null; if (i === s.at && i < BATTLES.length - 1) { s.at = i + 1; s.lost = 0; next = s.at; } else if (i < BATTLES.length - 1) next = i + 1;
      if (i === BATTLES.length - 1) { s.won = true; s.lost = 0; }
      Voyage.save(s); return { bits, fresh: got, next, cup };
    },
  };

  // ---------- the lessons ----------
  // need(what, f, info, m) is asked about everything that happens; true counts one. Or hold(me, foe, m): true while it is
  // being done right (n = frames). {F} / {B}: towards / away from the other fighter; {L} {H} {SP} ... : the buttons.
  const mine = (m, f) => f && f.team === m.teams[0];
  const LESSONS = [
    { id: 'move', name: 'Find Your Feet', steps: [
      { say: 'Walk towards your partner: {F}', hold: (me) => (me.state === 'walk' || me.state === 'run' || me.state === 'dash') && me.vx * me.facing > 0.4, n: 35, far: true },
      { say: 'Step back again: {B}', hold: (me) => me.vx * me.facing < -0.4 && !me.air, n: 30 },
      { say: 'Jump! {U}', need: (w, f, i, m) => w === 'jump' && mine(m, f), n: 2 },
      { say: 'Dash in: {F} {F} quickly', touch: 'Dash in: push the stick {F} all the way, or flick it twice', need: (w, f, i, m) => w === 'dash' && mine(m, f) && i > 0, hold: (me) => me.state === 'run', n: 1, far: true },
    ] },
    { id: 'hit', name: 'Throw a Punch', steps: [
      { say: 'Get close and hit with {L}', need: (w, f, i, m) => w === 'hit' && mine(m, f) && i.move.key === 'L', n: 2 },
      { say: 'Hit hard with {H}', need: (w, f, i, m) => w === 'hit' && mine(m, f) && i.move.key === 'H', n: 1 },
      { say: 'Now tap {L} again and again: the blows link up by themselves', need: (w, f, i, m) => w === 'hit' && mine(m, f) && m.teams[0].combo.hits === 3, n: 1 },
    ] },
    { id: 'launch', name: 'Up in the Air', steps: [
      { say: 'Hold {D} and press {H} to knock them up', need: (w, f, i, m) => w === 'hit' && mine(m, f) && i.move.key === 'cH', n: 1 },
      { say: 'Do it again, then hold {U} and leap after them', need: (w, f, i, m) => w === 'jump' && mine(m, f) && m.teams[1].point.air, n: 1 },
      { say: 'Knock them up, leap, and hit them in the air: {L} {L} {H}', need: (w, f, i, m) => w === 'hit' && mine(m, f) && f.air && i.air, n: 2 },
    ] },
    { id: 'special', name: 'Special Moves', steps: [
      { say: 'Your special move: {SP}', need: (w, f, i, m) => w === 'move' && mine(m, f) && /^sN/.test(i), n: 1 },
      { say: 'A different one: {F} + {SP}', need: (w, f, i, m) => w === 'move' && mine(m, f) && i === 'sF', n: 1 },
      { say: 'And another: {D} + {SP}', need: (w, f, i, m) => w === 'move' && mine(m, f) && i === 'sD', n: 1 },
      { say: 'Against someone in the air: {U} + {SP}', need: (w, f, i, m) => w === 'move' && mine(m, f) && i === 'sU', n: 1 },
    ] },
    { id: 'guard', name: 'Not Today!', steps: [
      { say: 'They attack now. Hold {B} to guard', need: (w, f, i, m) => w === 'block' && mine(m, f), n: 3, dummy: { act: 'jab' } },
      { say: 'Perfect guard: tap {B} just before the blow lands', need: (w, f, i, m) => w === 'block' && mine(m, f) && i.perfect, n: 1, dummy: { act: 'jab' } },
      { say: 'They guard now. Go close: {F} + {H} grabs them', need: (w, f, i, m) => w === 'throw' && mine(m, f), n: 1, dummy: { guard: 'block' } },
    ] },
    { id: 'crew', name: 'Two Are a Crew', steps: [
      { say: 'Call your partner for help: {ASSIST}', need: (w, f, i, m) => w === 'assist' && mine(m, f), n: 1 },
      { say: 'Swap places: {TAG}. Whoever rests gets better again', need: (w, f, i, m) => w === 'tag' && mine(m, f), n: 1 },
    ] },
    { id: 'hyper', name: 'The Big One', steps: [
      { say: 'When a bar at the bottom is full: {HYPER}', need: (w, f, i, m) => w === 'move' && mine(m, f) && i === 'X', n: 1 },
      { say: 'Caught in a combo? {HYPER} bursts you free', need: (w, f, i, m) => w === 'break' && mine(m, f), n: 1, dummy: { act: 'combo' } },
    ] },
  ];

  /** One lesson being practised in a training match. */
  class Lesson {
    constructor(m, i) {
      this.m = m; this.i = i; this.def = LESSONS[i]; this.k = -1; this.count = 0; this.praise = 0; this.over = false; m.lesson = this;
      m.on = (what, f, info) => { const s = this.step; if (s && !this.praise && s.need && s.need(what, f, info, m)) this.add(1); };
      this.next();
    }
    get step() { return this.def.steps[this.k]; }
    next() {
      this.k++; this.count = 0; this.praise = 0; const s = this.step; if (!s) { this.over = true; return; }
      this.m.dummy.guard = (s.dummy && s.dummy.guard) || 'none'; this.m.dummy.act = (s.dummy && s.dummy.act) || null;
    }
    add(n) { this.count += n; if (this.count >= this.step.n) { this.praise = 70; this.m.dummy.act = null; this.m.dummy.guard = 'none'; OP.Audio.sfx('perfect'); } }
    /** Once a frame, after the match has moved. */
    update() {
      if (this.over) return;
      if (this.praise) { if (--this.praise === 0) this.next(); return; }
      const s = this.step, me = this.m.teams[0].point, foe = this.m.teams[1].point;
      if (s.hold && s.hold(me, foe, this.m)) this.add(1);
    }
  }
  Object.assign(OP, { LESSONS, Lesson });
  OP.lessonsDone = () => OP.store.get('lessons', []);
})(window.OP);
