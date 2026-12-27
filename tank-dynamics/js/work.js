/* Tank Dynamics: clay models and sounds take a while to make, so helpers do it beside the page (Web Workers).
 * This one file is both sides. On the page: TD.work({ model: 'froggo.skin', fine: 1 }) or TD.work({ sound: 'splash', i: 0 })
 * gives a promise. Where helpers are not allowed, the page does the work itself, bit by bit. */
'use strict';
(function () {
  const page = typeof document !== 'undefined', here = page ? document.currentScript.src.replace(/[^/]*$/, '') : '';
  if (!page) {
    const ww = decodeURIComponent(self.location.search.slice(1));
    importScripts(...['core', 'sculpt', 'build', 'rigs', 'dsp'].map((f) => ww + f + '.js'), 'core.js', 'tanks.js', 'bosses.js', 'models.js', 'machines.js');
  }
  const pack = (d) => { const o = {}; for (const k in d) o[k] = k === 'idx' ? Uint32Array.from(d[k]) : k === 'bone' || k === 'wei' ? Uint8Array.from(d[k]) : Float32Array.from(d[k]); return o; };
  const make = (j) => { if (j.sound) return globalThis.WW.Dsp.make(j.sound, j.i || 0); const { Models } = globalThis.TD; Models.fine = j.fine || 1; return pack(Models.make(j.model)); };
  if (!page) { onmessage = (e) => { const r = make(e.data), out = r.buffer ? [r.buffer] : Object.values(r).map((a) => a.buffer); postMessage({ id: e.data.id, r }, out); }; return; }

  const ww = [...document.scripts].map((s) => s.src).find((s) => /war-of-the-warts\/js\/sculpt\.js/.test(s) || /ww\/sculpt\.js/.test(s)); const from = ww ? ww.replace(/[^/]*$/, '') : '';
  let team = null, ids = 0, alone = false, busy = false; const jobs = new Map(), line = [];
  const self1 = async () => { if (busy) return; busy = true; while (line.length) { const j = line.shift(); await new Promise((r) => setTimeout(r)); j.done(make(j)); } busy = false; };
  /** Helpers do not work here: do what is left on the page. */
  const giveUp = () => { if (alone) return; alone = true; for (const w of team || []) w.terminate(); team = []; line.unshift(...jobs.values()); jobs.clear(); self1(); };
  const next = () => { for (const w of team) if (!w.job && line.length) { const j = line.shift(); w.job = j; jobs.set(j.id, j); const { done, ...o } = j; w.postMessage(o); } };
  const start = () => { team = []; try { const n = Math.max(1, Math.min(4, (navigator.hardwareConcurrency || 2) - 1)); for (let k = 0; k < n; k++) { const w = new Worker(here + 'work.js?' + encodeURIComponent(from)); w.onerror = giveUp; w.onmessage = (e) => { const j = jobs.get(e.data.id); jobs.delete(e.data.id); w.job = null; next(); if (j) j.done(e.data.r); }; team.push(w); } } catch (e) { giveUp(); } };
  globalThis.TD.work = (j) => new Promise((done) => { line[j.model ? 'unshift' : 'push']({ ...j, id: ++ids, done }); if (!team) start(); if (alone) self1(); else next(); });
})();
