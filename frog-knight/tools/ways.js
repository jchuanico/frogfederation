/* Walls that turn over like pages, and rails: which corners to pull and which carts to take, and in what order.
 * Used by the stand-in player, and by the test that nobody can ever get stuck. */
'use strict';
module.exports = (FK) => {
  const D = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  /** Every tile that can be walked to from here. stop(x, y): something solid stands there. */
  const flood = (M, [sx, sy], flags, stop) => {
    const seen = new Uint8Array(M.w * M.h), q = [[sx, sy]]; seen[M.i(sx, sy)] = 1; let low = M.i(sx, sy);
    while (q.length) { const [x, y] = q.pop(); for (const [dx, dy] of D) { const u = x + dx, v = y + dy; if (!M.in(u, v) || seen[M.i(u, v)] || stop(u, v) || Math.abs(M.edgeZ(x, y, dx, dy) - M.edgeZ(u, v, -dx, -dy)) > 0.3 || !M.free(u + 0.5, v + 0.5, M.height(u + 0.5, v + 0.5), flags)) continue; seen[M.i(u, v)] = 1; if (M.i(u, v) < low) low = M.i(u, v); q.push([u, v]); } }
    return { seen, low };
  };
  const shutOn = (M, [x, y], flags) => M.gates.some((g) => !g.bridge && !FK.gateOpen(g, flags) && x >= g.x && y >= g.y && x < g.x + g.w && y < g.y + g.h);
  /** Looks through everything that can be done. A = the things on the map now ({ x, y, type, def }), ok = is this condition true (given the flags)?
   *  won(seen): stop here. Answers { how, all }: the list of things to do, and every state that was found. */
  function explore(M, A, start, flags0, ok, won, most = 4000) {
    const cell = (a) => [Math.floor(a.x), Math.floor(a.y)], levers = A.filter((a) => a.type === 'lever' && a.def.back), carts = A.filter((a) => a.type === 'cart'), F = [...new Set(levers.map((a) => a.def.flag))], hard = new Set(A.filter((a) => a.solid).map((a) => cell(a).join())), stop = (x, y) => hard.has(x + ',' + y);
    const first = F.reduce((b, f, i) => b | (flags0[f] ? 1 << i : 0), 0), all = new Map(), q = [{ b: first, at: start, how: [], from: null }];
    while (q.length && all.size < most) {
      const s = q.shift(), flags = { ...flags0 }; F.forEach((f, i) => { flags[f] = (s.b >> i) & 1; }); const { seen, low } = flood(M, s.at, flags, stop), key = s.b + ':' + low; if (s.from) s.from.to.push(key); if (all.has(key)) continue; const me = { key, seen, to: [], b: s.b }; all.set(key, me); if (won && won(seen)) return { how: s.how, all };
      for (const a of levers) { const [x, y] = cell(a), b = s.b ^ (1 << F.indexOf(a.def.flag)), f2 = { ...flags, [a.def.flag]: (b >> F.indexOf(a.def.flag)) & 1 }; for (const [dx, dy] of D) { const at = [x + dx, y + dy]; if (!M.in(...at) || !seen[M.i(...at)] || shutOn(M, at, f2)) continue; q.push({ b, at, how: [...s.how, { a, at }], from: me }); } }
      for (const a of carts) { const [x, y] = cell(a); if (!D.some(([dx, dy]) => M.in(x + dx, y + dy) && seen[M.i(x + dx, y + dy)])) continue; const r = M.ride(a.def, (w) => ok(w, flags)); if (r) q.push({ b: s.b, at: r.to.off, how: [...s.how, { a, ride: true }], from: me }); }
    }
    return { how: null, all };
  }
  /** Is it next to somewhere that was reached (or on it)? */
  const beside = (M, seen, x, y, solid) => { const X = Math.floor(x), Y = Math.floor(y); if (!solid) return !!seen[M.i(X, Y)]; return D.some(([dx, dy]) => M.in(X + dx, Y + dy) && seen[M.i(X + dx, Y + dy)]); };
  return { explore, beside, flood };
};
