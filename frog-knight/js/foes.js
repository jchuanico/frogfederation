/* Frog Knight: foes. Each chapter adds its own with FK.addFoes. Numbers are shares of an ordinary body of that level. */
'use strict';
(function (FK) {
  const FOES = (FK.FOES = {});
  /* kind R P S. folds: its guard. hp atk def: 1 is ordinary. moves: name, kind, pow, w how often, to hero|heroes|self|foes, st state,
     wind: words while it gets ready for a big one (it lands on its next turn). phases for bosses: below a share of health, change. */
  FK.addFoes = (o, up = {}) => { FK.fresh(FOES, o); for (const k in o) { const f = o[k]; f.id = k; f.folds = f.folds || 3; f.hp = (f.hp || 1) * (up.hp || 1); f.atk = (f.atk || 1) * (up.atk || 1); f.def = f.def || 1; f.spd = f.spd || 9; f.tied = f.tied ?? !f.own; f.worth = f.worth || (f.boss ? 12 : f.rare ? 5 : 1); for (const m of f.moves) { m.to = m.to || 'hero'; m.w = m.w ?? 1; if (m.kind === undefined && m.pow) m.kind = f.kind; } FOES[k] = f; } };
  FK.foeStats = (id, lv) => { const f = FOES[id], M = FK.might(lv); return { hp: Math.round(M * 3.6 * (1 + lv * 0.014) * f.hp), atk: M * 1.6 * f.atk, def: M * 0.75 * f.def, spd: f.spd }; };
})(globalThis.FK);
