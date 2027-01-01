/* Frog Knight: story scripts and quests. A script is plain text:
 *   === marl.first            a new scene
 *   marl: Words.              someone speaks (marl(angry): changes the face)
 *   * Words.                  the storyteller
 *   ? What do you say?        a choice; every answer starts with - and its lines are indented by two spaces
 *     - [flag] Words.       an answer that is only there when something is true
 *   @give reed 3              an order (see ORDERS in game.js)
 *   @if flag / @else / @end   only when something is true
 * What can be true: flag, !flag, q:quest (going on), q:quest=1 (at that step), q:quest>1, d:quest (done), n:quest (not started),
 * has:item*3, with:hero, lv>4. Several words: all of them. */
'use strict';
(function (FK) {
  const SCENES = (FK.SCENES = {}), CAST = (FK.CAST = {}), QUESTS = (FK.QUESTS = {});
  FK.addCast = (o) => Object.assign(CAST, FK.fresh(CAST, o));
  FK.addQuests = (o) => { FK.fresh(QUESTS, o); for (const k in o) { o[k].id = k; QUESTS[k] = o[k]; } };
  FK.addScenes = (text) => {
    const lines = text.split('\n').map((l) => l.replace(/\s+$/, '')).filter((l) => l.trim() && !/^\s*\/\//.test(l)); let i = 0, name = '';
    const depth = (l) => /^ */.exec(l)[0].length;
    const block = (d, stop) => { const out = []; while (i < lines.length) { const l = lines[i], t = l.trim(), k = depth(l); if (t.startsWith('===') || k < d || (stop && stop.test(t))) break; i++;
      let m; if (t[0] === '*') out.push(['tell', t.slice(1).trim()]);
      else if (t[0] === '?') { const c = ['choice', t.slice(1).trim(), []]; while (i < lines.length && depth(lines[i]) === k && lines[i].trim()[0] === '-') { const a = lines[i++].trim().slice(1).trim(), w = /^\[(.+?)\]\s*(.+)$/.exec(a); c[2].push([w ? w[2] : a, block(k + 1), w ? w[1] : '']); } if (c[2].length < 2) throw new Error(`${name}: a choice needs two answers: ${t}`); out.push(c); }
      else if ((m = /^@if\s+(.+)$/.exec(t))) { const yes = block(d, /^@(else|end)$/); let no = []; if (lines[i] && lines[i].trim() === '@else') { i++; no = block(d, /^@end$/); } if (!lines[i] || lines[i].trim() !== '@end') throw new Error(`${name}: @if without @end`); i++; out.push(['if', m[1], yes, no]); }
      else if (t[0] === '@') { const p = t.slice(1).split(/\s+/); out.push(p[0] === 'title' || p[0] === 'toast' ? [p[0], t.slice(p[0].length + 2)] : p); }
      else if ((m = /^([a-z][\w-]*)(?:\((\w+)\))?:\s*(.+)$/.exec(t))) out.push(['say', m[1], m[3], m[2] || '']);
      else throw new Error(`${name}: cannot read "${t}"`); } return out; };
    while (i < lines.length) { const m = /^===\s*(\S+)/.exec(lines[i].trim()); if (!m) throw new Error('outside a scene: ' + lines[i]); name = m[1]; i++; if (SCENES[name]) throw new Error('scene twice: ' + name); SCENES[name] = block(0); }
  };
  /** Is it true? S is the saved part of a game. */
  FK.ok = (S, cond) => { if (!cond) return true; if (cond.includes(' | ')) return cond.split(' | ').some((c) => FK.ok(S, c)); return cond.trim().split(/\s+/).every((c) => { if (c[0] === '!') return !FK.ok(S, c.slice(1)); let m; if ((m = /^q:([\w-]+)(?:([=<>])(\d+))?$/.exec(c))) { const q = S.quests[m[1]]; if (q === undefined || q === 'done') return false; return !m[2] || (m[2] === '=' ? q === +m[3] : m[2] === '>' ? q > +m[3] : q < +m[3]); } if ((m = /^d:([\w-]+)$/.exec(c))) return S.quests[m[1]] === 'done'; if ((m = /^n:([\w-]+)$/.exec(c))) return S.quests[m[1]] === undefined; if ((m = /^has:([\w-]+)(?:\*(\d+))?$/.exec(c))) return (S.bag[m[1]] || 0) >= +(m[2] || 1); if ((m = /^with:(\w+)$/.exec(c))) return !!S.heroes[m[1]]; if ((m = /^c:([\w.-]+)>(\d+)$/.exec(c))) return (S.counts[m[1]] || 0) > +m[2]; if ((m = /^lv([<>])(\d+)$/.exec(c))) return m[1] === '>' ? S.heroes.fenn.lv > +m[2] : S.heroes.fenn.lv < +m[2]; if (!/^[\w.@,-]+$/.test(c)) throw new Error('cannot read condition ' + c); return !!S.flags[c]; }); };
  /** Words in a list of lines, for the reading time. */
  FK.words = (list) => list.reduce((n, l) => n + (l[0] === 'say' ? l[2].split(/\s+/).length : l[0] === 'tell' ? l[1].split(/\s+/).length : l[0] === 'choice' ? l[1].split(/\s+/).length + l[2].reduce((a, c) => a + c[0].split(/\s+/).length + FK.words(c[1]), 0) : l[0] === 'if' ? FK.words(l[2]) + FK.words(l[3]) : 0), 0);
})(globalThis.FK);
