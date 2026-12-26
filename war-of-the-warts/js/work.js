/* War of the Warts: making the clay monsters and the sounds takes a second or two each, so helpers do it beside the page (Web Workers).
 * This one file is both sides. On the page: WW.Work.do({ body: 'gulper', low }) or WW.Work.do({ sound: 'rifle', i: 0 }) gives a promise.
 * Where helpers are not allowed, the page does the work itself. */
'use strict';
(function () {
  const page = typeof document !== 'undefined', here = page ? document.currentScript.src.replace(/[^/]*$/, '') : '';
  if (!page) importScripts('core.js', 'sculpt.js', 'rigs.js', 'kinds.js', 'bodies.js', 'dsp.js');
  const WW = globalThis.WW;
  const make = (j) => { if (j.sound) return WW.Dsp.make(j.sound, j.i); WW.lowModels = !!j.low; const d = WW.Bodies.make(j.body), o = {}; for (const k in d) o[k] = k === 'idx' ? Uint32Array.from(d[k]) : k === 'bone' || k === 'wei' ? Uint8Array.from(d[k]) : Float32Array.from(d[k]); return o; };
  if (!page) { onmessage = (e) => { const r = make(e.data), out = r.buffer ? [r.buffer] : Object.values(r).map((a) => a.buffer); postMessage({ id: e.data.id, r }, out); }; return; }

  let team = null, ids = 0, alone = false; const jobs = new Map(), line = [];
  const self1 = async () => { if (self1.busy) return; self1.busy = true; while (line.length) { const j = line.shift(); await new Promise((r) => setTimeout(r)); j.done(make(j)); } self1.busy = false; };
  /** Helpers do not work here: do what is left on the page. */
  const giveUp = () => { if (alone) return; alone = true; for (const w of team || []) w.terminate(); team = []; line.unshift(...jobs.values()); jobs.clear(); self1(); };
  const next = () => { for (const w of team) if (!w.job && line.length) { const j = line.shift(); w.job = j; jobs.set(j.id, j); const { id, body, sound, i, low } = j; w.postMessage({ id, body, sound, i, low }); } };
  const start = () => { team = []; try { const n = Math.max(1, Math.min(4, (navigator.hardwareConcurrency || 2) - 1)); for (let k = 0; k < n; k++) { const w = new Worker(here + 'work.js'); w.onerror = giveUp; w.onmessage = (e) => { const j = jobs.get(e.data.id); jobs.delete(e.data.id); w.job = null; next(); if (j) j.done(e.data.r); }; team.push(w); } } catch (e) { giveUp(); } };
  WW.Work = { do: (j) => new Promise((done) => { line[j.body ? 'unshift' : 'push']({ ...j, id: ++ids, done }); if (!team) start(); if (alone) self1(); else next(); }), get alone() { return alone; } };
})();
