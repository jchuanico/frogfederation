/* War of the Warts: everything flat on top of the picture: sights, health, ammo, radio, warnings, medals. It only looks at the game, never changes it. */
'use strict';
(function (WW) {
  const $ = (s) => document.querySelector(s), { clamp } = WW, { max, min, round, ceil, random } = Math, C = 34 * WW.TAU, put = (e, k, v) => { if (e['_' + k] !== v) { e['_' + k] = v; if (k === 'text') e.textContent = v; else if (k[0] === '.') e.classList.toggle(k.slice(1), v); else e.style.setProperty(k, v); } };
  const SIGHT = `<svg viewBox="0 0 92 92" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="4"><g class="arms"><path d="M46 17v13M46 62v13M17 46h13M62 46h13"/></g><circle cx="46" cy="46" r="2.6" fill="currentColor" stroke="none"/><path class="hit" d="M31 31l8 8M61 31l-8 8M31 61l8-8M61 61l-8-8"/><g class="re"><circle cx="46" cy="46" r="34" stroke-width="6" stroke="#07110f99"/><circle cx="46" cy="46" r="34" stroke-width="8" stroke="#b8f23a" stroke-dasharray="${0.2 * C} ${C}" stroke-dashoffset="${-0.42 * C}" transform="rotate(-90 46 46)"/><path class="hand" d="M46 3v18" stroke-width="5"/></g></svg>`;
  const GUN = '<div class="f1"></div><div class="n"></div><div class="a"></div><div class="b"></div><div class="m e"><i></i></div><div class="m f"><i></i></div>';

  /* the frogs on the radio, folded from a few flat shapes */
  const FACE = { prodigyking: ['#58c04a', '#ffd34d', 'crown'], sharkyking: ['#6f9fc4', '#dfe9f2', 'fin'], oink: ['#ff9bb8', '#ffd0dc', 'cap'], gojo: ['#cfd6ea', '#5b7cff', 'goggles'], monkeyoink: ['#b98452', '#f0d5a8', 'hood'], 'Emperor Wart': ['#43622a', '#ffc23d', 'spikes'] };
  const face = (who) => { const [a, b, hat] = FACE[who] || FACE.prodigyking, boss = who === 'Emperor Wart', eye = boss ? '#ff4b36' : '#fff', on = { crown: `<path d="M20 15l3-10 6 6 3-8 3 8 6-6 3 10z" fill="${b}"/>`, fin: `<path d="M26 18Q30 4 42 3 37 10 40 18z" fill="${b}"/>`, cap: `<path d="M17 19Q32 3 47 19z" fill="#2f5aa8"/><path d="M43 17l13 3-13 3z" fill="#22417c"/>`, goggles: `<path d="M8 20h48" stroke="#3a2a20" stroke-width="5"/>`, hood: '<path d="M10 40Q8 6 32 5q24 1 22 35l-6-16Q32 10 16 24z" fill="#2f78c9"/>', spikes: `<path d="M12 20l2-15 8 11 4-14 6 13 6-13 4 14 8-11 2 15z" fill="${b}"/>` }[hat];
    return `${hat === 'hood' ? on : ''}<path d="M8 40 14 24l12-5h12l12 5 6 16-10 14H18z" fill="${a}"/><path d="M8 40h48L46 54H18z" fill="#0002"/><path d="M14 24l12-5 6 10-10 8z" fill="#fff3"/>${hat !== 'hood' ? on : ''}<circle cx="20" cy="23" r="7.5" fill="${eye}"/><circle cx="44" cy="23" r="7.5" fill="${eye}"/><circle cx="21" cy="24" r="3.4" fill="#0a1512"/><circle cx="43" cy="24" r="3.4" fill="#0a1512"/>${hat === 'goggles' ? `<circle cx="20" cy="23" r="9" fill="${b}66" stroke="#3a2a20" stroke-width="3"/><circle cx="44" cy="23" r="9" fill="${b}66" stroke="#3a2a20" stroke-width="3"/>` : ''}${boss ? '<path d="M12 16l14 6M52 16l-14 6" stroke="#1d2c10" stroke-width="4"/><path d="M17 43h30l-4 6-4-5-4 6-3-6-4 6-4-6-4 5z" fill="#f3ecd8"/>' : '<path class="mouth" d="M19 43q13 8 26 0" fill="none" stroke="#0a1512" stroke-width="3" stroke-linecap="round"/>'}`; };

  WW.Hud = function (hooks) {
    const H = {}, hp = $('#h-hp'), bars = [...hp.children], sights = [$('#sg0'), $('#sg1')], guns = [$('#gn0'), $('#gn1')], multi = $('#h-multi'), boss = $('#h-boss'), warn = $('#h-warn'), tip = $('#h-tip'), line = $('#h-line'), card = $('#h-card'), medals = $('#medals'), splats = $('#splats'); let shown = 0, lineT = 0, tipT = 0, warnT = 0, tipDone = null, card1 = null;
    sights.forEach((s) => { s.innerHTML = SIGHT; s.hand = s.querySelector('.hand'); s.hit = s.querySelector('.hit'); s.arms = s.querySelector('.arms'); }); guns.forEach((e) => { e.innerHTML = GUN; for (const k of ['f1', 'n', 'a', 'b', 'e', 'f']) e[k] = e.querySelector('.' + k); e.e1 = e.e.firstChild; e.f2 = e.f.firstChild; });
    const again = (e, c) => { e.classList.remove(c); void e.offsetWidth; e.classList.add(c); };
    H.reset = (g) => { $('#p-fire').classList.add('new'); const two = g.players.length > 1; shown = 0; lineT = tipT = warnT = 0; card1 = null; line.hidden = tip.hidden = boss.hidden = true; warn.classList.remove('on'); card.classList.remove('on'); medals.textContent = splats.textContent = ''; $('#hud').classList.toggle('two-up', two); guns.forEach((e) => e.classList.toggle('duo', two)); put(sights[1], 'display', two ? '' : 'none'); };
    H.medal = (text, i, two) => { const s = document.createElement('span'); s.textContent = text; if (two) s.style.color = i ? 'var(--ember)' : ''; medals.append(s); while (medals.children.length > 3) medals.firstChild.remove(); setTimeout(() => s.remove(), 1300); };
    H.warn = (text) => { warn.textContent = text; warnT = 2.4; again(warn, 'on'); };
    H.tip = (text, done) => { tip.textContent = text; tip.hidden = !text; tipT = 7; tipDone = done; };
    H.did = (what) => { if (tipDone === what && tipT > 1.2) tipT = 1.2; };
    H.splat = (hue) => { const c = `rgb(${hue.map((v) => round(min(1, v * 0.75 + 0.1) * 215)).join(',')})`, R = (a, b) => a + (b - a) * random(), dots = Array.from({ length: 13 }, (_, k) => { const t = k / 13 * WW.TAU + R(-0.2, 0.2), d = k % 3 ? R(12, 22) : R(27, 41), r = k % 3 ? R(9, 14) : R(2, 6); return [50 + d * Math.cos(t), 42 + d * Math.sin(t), r]; }), blob = dots.map(([x, y, r]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}"/>`).join(''), drip = [36, 49, 61].map((x) => `<path d="M${x + R(-3, 3)} 52v${R(16, 40)}" stroke="${c}" stroke-width="${R(4, 8)}" stroke-linecap="round"/>`).join(''), s = document.createElement('div'); s.innerHTML = `<svg viewBox="0 0 100 100" style="left:${random() * 76}%;top:${random() * 55}%"><g fill="${c}"><circle cx="50" cy="42" r="19"/>${blob}${drip}</g><g fill="#fff" opacity=".45"><ellipse cx="41" cy="31" rx="7" ry="3.4" transform="rotate(-28 41 31)"/><circle cx="${dots[0][0] - 1}" cy="${dots[0][1] - 1}" r="1.4"/></g></svg>`; const e = s.firstChild; splats.append(e); while (splats.children.length > 5) splats.firstChild.remove(); setTimeout(() => e.remove(), 1500); };
    H.on = (e, g) => {
      const two = g.players.length > 1;
      switch (e.type) {
        case 'line': $('#h-line svg').innerHTML = face(e.who); $('#h-line b').textContent = e.who; $('#h-line p').textContent = e.text; line.classList.toggle('boss', e.who === 'Emperor Wart'); line.hidden = true; void line.offsetWidth; line.hidden = false; lineT = 1.8 + e.text.length * 0.055; break;
        case 'warn': H.warn(e.text); break;
        case 'medal': H.medal(e.text, e.player, two); break;
        case 'multi': again(multi, 'pop'); break;
        case 'block': if (e.fresh) H.medal('Perfect bubble', e.player, two); H.did('guard'); break;
        case 'guard': H.did('guard'); break;
        case 'throw': H.did('bomb'); break;
        case 'take': H.did('crate'); H.medal({ heal: 'Patched up', bomb: 'Two more bombs' }[e.gives] || WW.GUNS[e.gives].name, e.player, two); break;
        case 'hotload': H.did('reload'); H.medal('Hot reload', e.player, two); break;
        case 'fire': H.did('fire'); if (!e.player) $('#p-fire').classList.remove('new'); break;
        case 'hit': case 'pop': if (e.player >= 0) { const h = sights[e.player].hit; h.classList.toggle('weak', e.sort === 'weak'); again(h, 'go'); } break;
        case 'hurt': again(hp, 'ouch'); if (e.kind === 'orb' || e.kind === 'heavy' || e.kind === 'bite' || e.dmg > 14) H.splat(e.kind === 'bite' ? [1, 0.3, 0.4] : [0.45, 0.85, 0.15]); break;
        case 'guardbreak': H.medal('Shield down', 0, false); break;
        case 'partoff': H.medal('Broken!', 0, false); break;
        case 'stagger': H.warn('Now! Give it everything!'); break;
        case 'boss': card1 = e.m; $('#h-card p').textContent = e.m.K.title; $('#h-card h2').textContent = e.m.K.name; boss.firstElementChild.textContent = e.m.K.name; for (const i of boss.querySelectorAll('i')) i.style.transform = ''; break;
        case 'out': tip.hidden = true; break;
        default:
      }
    };
    /** Every frame. aims: where the sights are, in the game's measure. */
    H.frame = (g, dt, aims, shape) => {
      const film = !!(g.boss && g.boss.st === 'intro'); put($('#hud'), '.film', film); put(card, '.on', film && g.boss.k > 1.1 && g.boss.k < g.boss.D.intro - 0.5); const score = g.players.reduce((n, p) => n + p.score, 0); shown += (score - shown) * min(1, dt * 12); if (score - shown < 2) shown = score; put($('#h-score'), 'text', round(shown).toLocaleString('en-CA'));
      const best = g.players.reduce((a, p) => (g.multi(p) > g.multi(a) ? p : a)), k = g.multi(best); put(multi, '.on', k > 1); if (k > 1) { put(multi.firstChild, 'text', '×' + k); put(multi.lastChild, 'transform', `scaleX(${clamp(best.comboT / 3.6).toFixed(2)})`); }
      bars.forEach((b, i) => put(b, '--v', clamp(g.hp / 25 - i).toFixed(2))); put(hp, '.low', g.hp < 28); if (hp._l !== ceil(g.hp)) { hp._l = ceil(g.hp); hp.setAttribute('aria-label', `Health ${hp._l} of 100`); }
      g.players.forEach((p, i) => {
        const s = sights[i], e = guns[i], G = WW.GUNS[p.gun], a = aims[i], re = p.reload > 0; s.style.transform = `translate(${((0.5 + a.x * (16 / 9) / shape / 2) * innerWidth).toFixed(1)}px,${((0.5 - a.y / 2) * innerHeight).toFixed(1)}px)`; put(s.arms, 'transform', `scale(${(1 + p.heat * 0.28).toFixed(2)})`); put(s, '.load', re); if (re) s.hand.setAttribute('transform', `rotate(${round((1 - p.reload / G.reload) * 360)} 46 46)`);
        put(e.n, 'text', G.name); put(e.a, 'text', re ? '··' : String(G.all ? p.left : p.ammo)); put(e.a, '.low', !re && !G.all && p.ammo <= 8); put(e.a, '.hot', p.hot); if (e.b._n !== p.bombs) { e.b._n = p.bombs; e.b.innerHTML = Array.from({ length: max(3, p.bombs) }, (_, j) => `<i class="${j < p.bombs ? 'on' : ''}"></i>`).join(''); e.b.setAttribute('aria-label', p.bombs + ' bombs'); }
        put(e.e1, 'transform', `scaleX(${(p.energy / 100).toFixed(2)})`); put(e.f2, 'transform', `scaleX(${(p.rage > 0 ? p.rage / 6.5 : p.fury / 100).toFixed(2)})`); put(e.f, '.full', p.fury >= 100 || p.rage > 0); put(e.f1, '.on', p.fury >= 100); put(e.f1, 'text', hooks.furyText(i)); if (!i) put($('#p-fury'), '.on', p.fury >= 100);
      });
      const b = g.boss, up = !!b && b.st !== 'intro' && !b.dead; if (boss.hidden === up) boss.hidden = !up; if (up) for (const i of boss.querySelectorAll('i')) put(i, 'transform', `scaleX(${clamp(b.hp / b.hpMax).toFixed(3)})`);
      if (lineT > 0 && (lineT -= dt) <= 0) line.hidden = true; if (tipT > 0 && (tipT -= dt) <= 0) tip.hidden = true; if (warnT > 0 && (warnT -= dt) <= 0) warn.classList.remove('on'); if (film) tip.hidden = true;
    };
    H.face = face; return H;
  };
})(globalThis.WW);
