/* Frog Knight: everything written over the picture: talking, the display while walking, and the display and menus of a fight.
 * Windows (party, bag, shop...) are in panels.js. The layer is always 720 units high; main.js scales it. */
'use strict';
(function (FK) {
  const Art = FK.Art, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])), pct = (a, b) => Math.max(0, Math.min(100, (100 * a) / Math.max(1, b))).toFixed(1) + '%';
  FK.dom = { $, $$, esc, pct };
  const el = (cls, html = '', tag = 'div') => { const d = document.createElement(tag); d.className = cls; d.innerHTML = html; return d; }, kind = (k) => (k && k !== '*' ? Art.img(k, 'ki') : k === '*' ? Art.img('lily', 'ki') : ''), face = (who, mood, look, talk) => Art.url(`f.${who}.${mood || ''}.${look || ''}.${talk || 0}`, () => Art.face(who, mood, look, talk)); FK.dom.el = el; FK.dom.kind = kind; FK.dom.face = face;

  class UI {
    /** o: { sound, painter, game(), touch } */
    constructor(o) {
      Object.assign(this, o); this.L = { w: 1280, h: 720, pad: 0 }; this.root = $('#ui'); this.panels = []; this.toasts = []; this.tags = new Map(); this.was = {}; this.typing = null; this.choice = null; const R = this.root;
      this.hudEl = $('#hud'); this.talkEl = $('#talk'); this.fightEl = $('#fight'); this.numEl = $('#nums'); this.toastEl = $('#toasts'); this.winEl = $('#wins'); void R;
      this.talkEl.addEventListener('click', (e) => { const b = e.target.closest('button[data-i]'); if (b) { this.pickAnswer(+b.dataset.i); return; } this.advance(); });
      this.fightEl.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b && b.dataset.do) { e.stopPropagation(); this.cmd(b.dataset.do, b.dataset.id); } if (b && b.dataset.u !== undefined && this.picking) { e.stopPropagation(); this.picking.done(this.picking.list[+b.dataset.u]); } });
      this.fightEl.addEventListener('pointerover', (e) => { const b = e.target.closest('button[data-u]'); if (b && this.picking) this.aimAt(+b.dataset.u); });
    }
    get G() { return this.game(); }
    /** Somebody else has the player's attention: no walking, no story. */
    get open() { return this.panels.length > 0; }
    px(p) { return [p[0] * this.L.w, p[1] * this.L.h]; }

    /* ---------------- talking ---------------- */
    look(who) { const S = this.G.S, id = who === 'me' ? 'fenn' : who; return S.heroes[id] ? FK.outside(this.G, S.heroes[id]) : ''; }
    /** Shows one line. done() is called when the player has read it. */
    say(u, done) {
      const T = this.talkEl, told = u.kind === 'tell', C = FK.CAST[u.who], art = told ? null : u.who === 'me' ? 'fenn' : Array.isArray(C) ? C[1] : u.who, name = u.who === 'me' ? this.G.S.name : Array.isArray(C) ? C[0] : ''; const mood = FK.Art.MOODS[u.mood] ? u.mood : '';
      T.className = told ? 'told' : art ? '' : 'nobody'; T.hidden = false; this.root.classList.add('talking'); this.pic = art ? [art, mood, this.look(u.who)] : null; $('#talk-face').hidden = !art; if (art) $('#talk-face').style.backgroundImage = `url(${face(...this.pic, 0)})`; $('#talk-name').textContent = told ? '' : name; $('#talk-name').hidden = told || !name; $('#talk-answers').innerHTML = ''; const p = $('#talk-text'); p.className = u.text.length > 250 ? 'long' : ''; p.innerHTML = `<span></span><span class="rest">${esc(u.text)}</span>`; this.typing = { text: u.text, n: 0, done, p, f: FK.voiceOf(u.who || ''), quiet: told, at: performance.now() }; this.choice = null; $('#talk-go').hidden = true;
    }
    ask(u, done) {
      this.say({ kind: 'say', who: 'me', text: u.text }, null); this.talkEl.classList.add('ask'); this.finishTyping(); $('#talk-go').hidden = true; this.choice = done; this.typing.done = null; $('#talk-answers').innerHTML = u.answers.map((a, i) => `<button data-i="${i}">${esc(a[0])}</button>`).join(''); const b = $('#talk-answers button'); if (b) b.focus({ preventScroll: true }); this.askedAt = performance.now();
    }
    pickAnswer(i) { const f = this.choice; if (!f || performance.now() - this.askedAt < 180) return; this.choice = null; this.sound.play('click'); this.hush(); f(i); }
    finishTyping() { const t = this.typing; if (!t) return; t.n = t.text.length; t.p.innerHTML = esc(t.text); $('#talk-go').hidden = false; if (this.pic) $('#talk-face').style.backgroundImage = `url(${face(...this.pic, 0)})`; }
    advance() { const t = this.typing; if (!t || this.choice) return; if (t.n < t.text.length) { if (performance.now() - t.at < 60) return; this.finishTyping(); return; } const d = t.done; this.typing = null; if (d) { this.sound.play('move'); d(); } }
    hush() { this.talkEl.hidden = true; this.typing = null; this.choice = null; this.root.classList.remove('talking'); }
    type(dt) { const t = this.typing; if (!t || t.n >= t.text.length) return; const was = Math.floor(t.n), sp = FK.settings.words >= 3 ? 1e6 : 46 * FK.settings.words, ch = t.text[was - 1]; t.n = Math.min(t.text.length, t.n + dt * sp * (/[.!?]/.test(ch) ? 0.22 : ch === ',' ? 0.45 : 1)); const n = Math.floor(t.n); if (n === was) return; if (n >= t.text.length) { this.finishTyping(); return; } t.p.innerHTML = `<span>${esc(t.text.slice(0, n))}</span><span class="rest">${esc(t.text.slice(n))}</span>`; if (!t.quiet && Math.floor(n / 3) !== Math.floor(was / 3)) this.sound.play('talk', { f: t.f }); if (this.pic) { const o = Math.floor(n / 4) % 2; if (o !== t.o) { t.o = o; $('#talk-face').style.backgroundImage = `url(${face(...this.pic, o)})`; } } }

    /* ---------------- cards and short messages ---------------- */
    /** The big name of a chapter. */
    card(text, done) { const S = this.G.S, c = el('card', `<div><small>${S.chapter ? 'Chapter ' + S.chapter : 'Prologue'}</small><h2>${esc(text)}</h2><i></i></div>`); this.root.append(c); this.cardUp = c; let over = false; const end = () => { if (over || c.age < 0.6) return; over = true; c.classList.add('out'); this.cardUp = null; setTimeout(() => c.remove(), 500); done(); }; c.age = 0; c.end = end; c.addEventListener('click', end); }
    toast(html, cls = '') { const t = el('toast ' + cls, html); t.left = cls.includes('big') ? 4.2 : 2.6; this.toastEl.append(t); this.toasts.push(t); while (this.toasts.length > 5) this.toasts.shift().remove(); }
    place(name) { const p = $('#place'); p.innerHTML = `<span>${esc(name)}</span>`; p.classList.remove('on'); void p.offsetWidth; p.classList.add('on'); }
    got(list, small) { for (const g of list) { if (g.gear) this.toast(`${Art.img(g.gear.b)}${FK.dom.qn(g.gear)}`, 'gear'); else if (g.recipe) { const r = FK.RECIPES[g.recipe]; this.toast(`${Art.img('book')}New recipe: <b>${esc(FK.ITEMS[r.make].name)}</b>`, 'gear'); } else this.toast(`${Art.img(g.id)}<b>${g.id === 'buttons' ? `${g.n} buttons` : esc(FK.ITEMS[g.id].name)}</b>${g.id !== 'buttons' && g.n > 1 ? ' ×' + g.n : ''}`); } void small; }
    quest(e) { const Q = FK.QUESTS[e.id], st = Q.steps[this.G.S.quests[e.id]]; if (e.how === 'done') this.toast(`<small>Quest done</small><b>${esc(Q.name)}</b>${e.n ? `<em>+${e.n} experience</em>` : ''}`, 'big done'); else if (e.how === 'new') this.toast(`<small>New quest</small><b>${esc(Q.name)}</b><em>${esc(st.text)}</em>`, 'big'); else this.toast(`<small>${esc(Q.name)}</small><em>${esc(st.text)}</em>`, 'big step'); }

    /* ---------------- while walking ---------------- */
    set(id, html) { if (this.was[id] === html) return; this.was[id] = html; $('#' + id).innerHTML = html; }
    hud(show, near, arrow) {
      const G = this.G, H = this.hudEl; if (H.hidden === show) H.hidden = !show; if (!show) return; const S = G.S; this.set('party', G.team.map((h) => { const s = FK.stats(h), d = FK.HEROES[h.id]; return `<div class="mate ${h.hp <= 0 ? 'flat' : ''}"><i class="pf" style="background-image:url(${face(h.id, h.hp <= 0 ? 'sad' : '', FK.lookOf(h))})"></i><b>${esc(h.id === 'fenn' ? S.name : d.name)}</b><small>Lv ${h.lv}</small><u class="hp"><i style="width:${pct(h.hp, s.hp)}"></i></u><u class="ink"><i style="width:${pct(h.ink, s.ink)}"></i></u>${FK.openTalents(h).length ? '<em>!</em>' : ''}</div>`; }).join(''));
      const id = S.track, Q = id && FK.QUESTS[id], i = id && S.quests[id]; if (Q && i !== 'done' && i !== undefined) { const st = Q.steps[i], [a, b] = G.progress(id); this.set('track', `<b>${esc(Q.name)}</b><span>${esc(st.text)}${b > 1 ? ` <em>${a}/${b}</em>` : ''}</span>`); $('#trackbox').hidden = false; } else $('#trackbox').hidden = true;
      const c = $('#compass'), a = arrow; if (a && !a.here) { const deg = Math.round(Math.atan2(a.y - G.me.y, a.x - G.me.x) * 180 / Math.PI / 5) * 5; if (this.was.deg !== deg) { this.was.deg = deg; c.style.transform = `rotate(${deg}deg)`; } c.hidden = false; } else c.hidden = true;
      const u = $('#use'), pr = $('#prompt'); const w = near ? near.word : ''; if (this.was.word !== w) { this.was.word = w; $('#use b').textContent = w; u.classList.toggle('on', !!w); pr.innerHTML = w ? `<kbd>E</kbd> ${w}` : ''; } if (near && !this.touch) { const y = near.duck ? 2.15 : near.a.type === 'npc' ? 1.75 : 1.05, p = this.px(this.painter.see(near.a.x, near.a.y + 0.1, G.map.height(near.a.x, near.a.y) + y)); pr.hidden = false; pr.style.transform = `translate(${Math.round(p[0])}px,${Math.round(p[1])}px) translate(-50%,-100%)`; } else pr.hidden = true;
      const r = G.race; $('#race').hidden = !r; if (r) $('#race i').style.width = pct(r.t, r.all);
    }

    /* ================ a fight ================ */
    fightOn(F) { this.F = F; this.fightEl.hidden = false; this.cmdEl = $('#cmd'); this.cmdEl.hidden = true; $('#foes').innerHTML = ''; this.tags.clear(); this.was.heroes = this.was.order = null; $('#fname').className = ''; $('#fsay').className = ''; }
    fightOff() { this.F = null; this.fightEl.hidden = true; this.numEl.innerHTML = ''; this.picking = null; this.stopAsk = null; }
    hud2(B) {
      const F = this.F; if (!F) return; const S = this.G.S; this.set('order', B.order(7).map((u, i) => `<i class="${u.side} ${i ? '' : 'now'}" style="background-image:url(${face(u.side === 'h' ? u.id : u.def0.art || u.id, '', u.side === 'h' ? F.looks[u.id] : '')})"></i>`).join(''));
      this.set('heroes', B.heroes.map((u) => { const s = u.show, st = Object.keys(u.st).filter((k) => FK.STATES[k]); return `<div class="hero ${F.now === u ? 'now' : ''} ${u.flat ? 'flat' : ''}"><i class="pf" style="background-image:url(${face(u.id, u.flat ? 'sad' : s.hp < u.max * 0.3 ? 'alarm' : '', F.looks[u.id])})"></i><b>${esc(u.id === 'fenn' ? S.name : u.name)}</b><span class="n">${s.hp}</span><u class="hp ${s.hp < u.max * 0.3 ? 'low' : ''}"><i style="width:${pct(s.hp, u.max)}"></i></u><u class="ink"><i style="width:${pct(u.ink, u.inkMax)}"></i></u><span class="k">${u.ink}</span><p>${st.map((k) => `<q class="${FK.STATES[k].good ? 'g' : 'b'}">${FK.STATES[k].name}</q>`).join('')}</p></div>`; }).join(''));
      for (const u of B.foes) { let t = this.tags.get(u); if (!t) { t = el('foe'); $('#foes').append(t); this.tags.set(u, t); } const s = u.show; if (!s) continue; const st = Object.keys(u.st).filter((k) => FK.STATES[k] && k !== 'shield'), h = `${kind(s.kind)}<b>${esc(u.name)}</b><u class="hp"><i style="width:${pct(s.hp, u.max)}"></i></u><span class="folds">${Array.from({ length: u.foldMax }, (_, i) => `<i class="${i < s.folds ? 'on' : ''}"></i>`).join('')}</span>${u.wind ? '<em>Big blow coming!</em>' : u.crumpled ? '<em class="c">Crumpled</em>' : st.length ? `<em class="s">${st.map((k) => FK.STATES[k].name).join(', ')}</em>` : ''}${this.vs(u)}`; if (t.was !== h) { t.was = h; t.innerHTML = h; t.half = t.offsetWidth / 2 + 8; } t.classList.toggle('gone', u.flat && s.hp <= 0); t.classList.toggle('boss', !!u.def0.boss); }
      const c = Math.round(B.courage); this.set('courage', `${Art.img('lily')}<u><i style="width:${c}%"></i></u><b>${c >= 100 ? 'Courage is full!' : 'Courage'}</b>`); $('#courage').classList.toggle('full', c >= 100);
    }
    /** While choosing: is this kind strong or weak against that foe? */
    vs(u) { const k = this.thinking; if (!k || u.flat) return ''; const v = k === '*' ? 1 : FK.versus(k, u.show.kind); return v > 0 ? '<strong class="up">Strong</strong>' : v < 0 ? '<strong class="dn">Weak</strong>' : ''; }
    /** Moves names, numbers and choices along with the picture. */
    fightStep(dt) {
      const F = this.F; if (!F) return; for (const n of this.numEl.children) if (n.w) this.putNum(n, this.painter.see(...n.w)); for (const [u, t] of this.tags) { const s = F.units.get(u); if (!s || s.gone > 0.5) { t.classList.add('gone'); continue; } const p = this.px(F.at(s, s.tall)), hf = t.half || 60; p[0] = Math.max(hf, Math.min(this.L.w - hf, p[0])); t.style.transform = `translate(${Math.round(p[0])}px,${Math.round(Math.max(u.def0.boss ? 150 : 118, p[1]))}px) translate(-50%,-100%)`; }
      if (this.picking) for (const b of $$('#picks button')) { const s = F.units.get(this.picking.list[+b.dataset.u]), p = this.px(F.at(s, s.big ? 1 : 0.62)); b.style.transform = `translate(${Math.round(p[0])}px,${Math.round(p[1])}px) translate(-50%,-50%)`; }
      const r = F.ring, h = $('#hint'), show = !!r && !F.auto && ((this.G.S.counts.taps || 0) < 5 || (r.mine ? 0 : (this.G.S.counts.blocks || 0) < 4)); if (h.hidden === show) h.hidden = !show; if (show) { const w = r.mine ? 'Tap when the ring closes!' : 'Tap when the ring closes to block!'; if (h.textContent !== w) h.textContent = w; }
    }
    number(p, text, cls) { const n = el('num ' + cls, `<b>${esc(text)}</b>`); n.w = p.w; n.dx = (Math.random() - 0.5) * 18; n.at = this.clock; n.dy = 0; for (const q of this.numEl.children) if (p.w && q.w && this.clock - q.at < 0.5 && Math.hypot(q.w[0] - p.w[0], q.w[1] - p.w[1]) < 0.7) n.dy = Math.min(n.dy, q.dy + (q.w[2] - p.w[2]) * -40 - 44); this.putNum(n, p); this.numEl.append(n); n.addEventListener('animationend', () => n.remove()); if (this.numEl.childElementCount > 26) this.numEl.firstChild.remove(); }
    putNum(n, p) { const [x, y] = this.px(p); n.style.left = Math.round(x + n.dx) + 'px'; n.style.top = Math.round(Math.max(90, y + n.dy)) + 'px'; }
    /** The name of a skill, across the top. */
    name(text, grand, foe) { $('#fsay').className = ''; const n = $('#fname'); n.innerHTML = `<span>${esc(text)}</span>`; n.className = ''; void n.offsetWidth; n.className = `on ${grand ? 'grand' : ''} ${foe ? 'foe' : ''}`; }
    async fsay(text, t, who) { const n = $('#fsay'); n.innerHTML = `${who ? `<b>${esc(who)}</b>` : ''}<span>${esc(text)}</span>`; n.className = 'on'; clearTimeout(this.fsayT); this.fsayT = setTimeout(() => { n.className = ''; }, (t || 1.8) * 1000 + 700); if (t && this.F) await this.F.wait(t); }
    /* ---------------- the player's turn ---------------- */
    command(u, B, F) {
      if (F.auto) { const a = FK.think(B, u, 1); return Promise.resolve(a); }
      return new Promise((ok) => { this.turn = { u, B, F, ok: (a) => { this.turn = null; this.thinking = null; F.pick = null; this.picking = null; $('#picks').innerHTML = ''; this.cmdEl.hidden = true; this.fightEl.classList.remove('choosing'); ok(a); } }; this.fightEl.classList.add('choosing'); this.main(); });
    }
    main(back) {
      const { u, B } = this.turn, S = this.G.S; this.thinking = u.kind; this.level = 'main'; const full = B.courage >= 100, items = Object.keys(B.bag).filter((k) => B.bag[k] > 0 && FK.ITEMS[k].use).length; this.cmdEl.hidden = false; this.cmdEl.className = 'main'; this.cmdEl.innerHTML = `<h3>${esc(u.id === 'fenn' ? S.name : u.name)}</h3><button data-do="attack">${kind(u.kind)}<b>Attack</b></button><button data-do="skills">${Art.img('star', 'ki')}<b>Skills</b></button><button data-do="items" ${items ? '' : 'disabled'}>${Art.img('bag', 'ki')}<b>Items</b></button><button data-do="guard">${Art.img('guard', 'ki')}<b>Guard</b></button>${full ? `<button data-do="grand" class="grand">${Art.img('lily', 'ki')}<b>${esc(FK.HEROES[u.id].grand.name)}</b></button>` : ''}${B.noFlee ? '' : `<button data-do="flee" class="small">${Art.img('run', 'ki')}<b>Run</b></button>`}`; this.focus(back ? `[data-do="${back}"]` : full ? '.grand' : '[data-do="attack"]'); this.hud2(B);
    }
    list(what) {
      const { u, B } = this.turn; this.level = what; this.cmdEl.className = 'list'; let h; if (what === 'skills') { h = B.skills(u).map((s) => { const c = B.cost(u, s); return `<button data-do="skill" data-id="${s.id}" ${u.ink >= c ? '' : 'disabled'}>${s.kind ? kind(s.kind) : Art.img(s.mend ? 'mend' : 'guard', 'ki')}<b>${esc(s.name)}</b><em>${c}</em><small>${esc(s.say)}</small></button>`; }); } else h = Object.keys(B.bag).filter((k) => B.bag[k] > 0 && FK.ITEMS[k].use).map((k) => `<button data-do="item" data-id="${k}">${Art.img(k, 'ki')}<b>${esc(FK.ITEMS[k].name)}</b><em>×${B.bag[k]}</em><small>${esc(FK.ITEMS[k].say)}</small></button>`);
      this.cmdEl.innerHTML = `<div class="scroll">${h.join('')}</div><button data-do="back" class="back">Back</button>`; this.focus('button:not([disabled])');
    }
    focus(sel) { const b = $(sel, this.cmdEl); if (b) b.focus({ preventScroll: true }); }
    cmd(what, id) {
      const T = this.turn; if (!T || this.picking && what !== 'back') return; const { u, B } = T; if (what === 'skills' || what === 'items') { this.sound.play('click'); this.list(what); return; } if (what === 'back') { this.sound.play('back'); if (this.picking) { this.unpick(); return; } this.main(this.level); return; }
      const a = { do: what, id }, s = what === 'attack' ? { to: 'foe', kind: u.kind } : what === 'skill' ? FK.SKILLS[id] : what === 'grand' ? FK.HEROES[u.id].grand : what === 'item' ? FK.ITEMS[id].use : null; if (!B.can(u, a)) { this.sound.play('no'); return; } this.sound.play('click'); if (!s) { T.ok(a); return; }
      if (s.to === 'foe') { const L = B.up('f'); this.thinking = s.kind || u.kind; if (L.length < 2 || what === 'grand') { T.ok({ ...a, to: L[0] }); return; } const val = (f) => (s.kind === '*' ? 1 : FK.versus(s.kind || u.kind, f.kind)) * 10 + (f.crumpled ? 8 : 0) + (f.wind ? 4 : 0) + (this.last === f ? 3 : 0) - f.hp / f.max; this.choose(L, L.indexOf(L.slice().sort((p, q) => val(q) - val(p))[0]), (t) => { this.last = t; T.ok({ ...a, to: t }); }); return; }
      if (s.to === 'ally') { const L = s.wake && !s.mend ? B.heroes.filter((h) => h.flat) : s.wake ? B.heroes : B.up('h'); if (!L.length) { this.sound.play('no'); this.toast('Nobody has gone flat.'); return; } if (L.length < 2) { T.ok({ ...a, to: L[0] }); return; } const low = L.slice().sort((p, q) => p.hp / p.max - q.hp / q.max)[0]; this.choose(L, L.indexOf(low), (t) => T.ok({ ...a, to: t })); return; } T.ok({ ...a, to: s.to === 'foes' ? B.up('f')[0] : u });
    }
    choose(list, i, done) { this.picking = { list, i, done: (t) => { if (!t) return; this.sound.play('click'); this.picking = null; done(t); } }; this.cmdEl.classList.add('aim'); $('#picks').innerHTML = list.map((u, n) => `<button data-u="${n}" aria-label="${esc(u.name)}"></button>`).join('') + '<span>Choose!</span>'; this.aimAt(i); this.hud2(this.turn.B); }
    aimAt(i) { const P = this.picking; if (!P) return; if (P.i !== i) this.sound.play('move'); P.i = i; this.F.pick = [P.list[i]]; for (const b of $$('#picks button')) b.classList.toggle('on', +b.dataset.u === i); }
    unpick() { this.picking = null; this.F.pick = null; $('#picks').innerHTML = ''; this.cmdEl.classList.remove('aim'); this.focus('button:not([disabled])'); }

    /* ---------------- keys: arrows walk through whatever can be pressed ---------------- */
    /** The part of the page the keys belong to now. */
    area() { if (this.panels.length) return this.panels[this.panels.length - 1].el; if (this.choice) return $('#talk-answers'); if (this.turn && !this.picking) return this.cmdEl; return null; }
    /** k: up down left right ok back. Answers true when somebody used it. */
    key(k) {
      if (this.cardUp) { if (k === 'ok' || k === 'back') this.cardUp.end(); return true; } const F = this.F; if (F && F.ring) { if (k === 'ok') F.press(); return true; } const top = this.panels[this.panels.length - 1]; if (top && top.key && top.key(k)) return true;
      if (!top && this.picking) { const P = this.picking, n = P.list.length; if (k === 'ok') P.done(P.list[P.i]); else if (k === 'back') { this.sound.play('back'); this.unpick(); } else { const p = (q) => { const s = F.units.get(q); return [s.x, s.y]; }, me = p(P.list[P.i]), d = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] }[k]; let b = -1, bs = 1e9; P.list.forEach((q, i) => { if (i === P.i) return; const c = p(q), x = c[0] - me[0], y = c[1] - me[1], a = x * d[0] + y * d[1]; if (a > 0.05) { const s = a + Math.abs(x * d[1] + y * d[0]) * 0.8; if (s < bs) { bs = s; b = i; } } }); this.aimAt(b < 0 ? (P.i + (k === 'up' || k === 'left' ? n - 1 : 1)) % n : b); } return true; }
      const A = this.area(); if (!A) { if (!this.talkEl.hidden && this.typing) { if (k === 'ok') this.advance(); return true; } return !!F; }
      if (k === 'back') { if (top) this.back(); else if (this.turn && this.level !== 'main') this.cmd('back'); return true; } const act = document.activeElement, inA = act && A.contains(act) && act.matches('button, input'); if (k === 'ok') { if (inA) act.click(); else this.first(A); return true; }
      if (inA && act.type === 'range' && (k === 'left' || k === 'right')) { act.value = +act.value + (k === 'left' ? -1 : 1) * (+act.step || 1); act.dispatchEvent(new Event('input', { bubbles: true })); return true; }
      const L = $$('button:not([disabled]), input, a[href]', A).filter((b) => b.offsetParent !== null); if (!inA) { this.first(A); return true; } const c = (b) => { const r = b.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2, r.width / 2, r.height / 2]; }, m = c(act), d = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] }[k]; let b = null, bs = 1e9; for (const q of L) { if (q === act) continue; const r = c(q), x = r[0] - m[0], y = r[1] - m[1], a = x * d[0] + y * d[1], over = d[0] ? Math.max(0, Math.abs(y) - r[3] - m[3]) : Math.max(0, Math.abs(x) - r[2] - m[2]); if (a < 4 || (d[0] ? Math.abs(x) < r[2] : Math.abs(y) < r[3] * 0.5)) continue; const s = a + over * 3 + (d[0] ? Math.abs(y) : Math.abs(x)) * 0.35; if (s < bs) { bs = s; b = q; } } if (b) { b.focus(); b.scrollIntoView({ block: 'nearest' }); this.sound.play('move'); } return true;
    }
    first(A) { const b = $('[data-first]:not([disabled])', A) || $('button:not([disabled])', A); if (b) b.focus({ preventScroll: true }); }

    /** Every frame. */
    step(dt) { this.clock = (this.clock || 0) + dt; this.type(dt); if (this.cardUp) { this.cardUp.age += dt; if (this.cardUp.age > 3.6) this.cardUp.end(); } for (const t of this.toasts) { t.left -= dt; if (t.left < 0.4) t.classList.add('out'); if (t.left <= 0) t.remove(); } this.toasts = this.toasts.filter((t) => t.left > 0); this.fightStep(dt); }
  }
  FK.UI = UI;
})(globalThis.FK);
