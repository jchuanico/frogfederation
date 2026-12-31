/* Can every person, chest, plant and way out be walked to? Looks at each map with all gates open. */
'use strict';
module.exports = (FK) => {
  const bad = []; for (const id in FK.MAPS) { const M = FK.mapOf(id), flags = {}; M.gates.forEach((g) => { flags[g.flag] = 1; }); const W = M.w, seen = new Uint8Array(M.w * M.h), q = [];
    // a place that has changed is reached like the place that it was, or from a scene
    const was = Object.keys(FK.MAPS).filter((o) => o === id || (FK.MAPS[o].turns || [])[1] === id); let start = null; for (const o in FK.MAPS) for (const e of FK.mapOf(o).exits) if (was.includes(e.to[0]) && !start && e.need !== 'never') start = [e.to[1], e.to[2]]; if (!start && FK.START.map === id) start = [FK.START.x | 0, FK.START.y | 0]; if (!start && id === 'cottage') start = [8, 5]; if (!start && was.length < 2) { bad.push(id + ': no way in'); continue; }
    if (!M.free(start[0] + 0.5, start[1] + 0.5, M.height(start[0] + 0.5, start[1] + 0.5), flags)) bad.push(`${id}: you arrive inside something at ${start}`); q.push(start); seen[M.i(...start)] = 1; const solid = (x, y) => M.actors.some((a) => a.solid && a.type !== 'block' && Math.floor(a.x) === x && Math.floor(a.y) === y);
    while (q.length) { const [x, y] = q.pop(); for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const u = x + dx, v = y + dy; if (!M.in(u, v) || seen[M.i(u, v)] || solid(u, v)) continue; if (Math.abs(M.edgeZ(x, y, dx, dy) - M.edgeZ(u, v, -dx, -dy)) > 0.3 || !M.free(u + 0.5, v + 0.5, M.height(u + 0.5, v + 0.5), flags)) continue; seen[M.i(u, v)] = 1; q.push([u, v]); } }
    const near = (x, y, r = 1) => { for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) if (M.in(x + i, y + j) && seen[M.i(x + i, y + j)]) return true; return false; };
    for (const a of M.actors) { const x = Math.floor(a.x), y = Math.floor(a.y); if (a.solid || a.type === 'npc' ? !near(x, y) : !seen[M.i(x, y)]) bad.push(`${id}: cannot reach ${a.id} at ${x},${y}`); if (M.solid[M.i(x, y)]) bad.push(`${id}: ${a.id} stands inside something at ${x},${y}`); }
    for (const e of M.exits) { const x = e.x + (e.w >> 1), y = e.y; if (!near(x, y, 0) && !near(e.x, e.y, 0)) bad.push(`${id}: cannot reach the way to ${e.to[0]} at ${x},${y}`); if (e.to[0] !== id) { const T = FK.mapOf(e.to[0]);  if (!T.free(e.to[1] + 0.5, e.to[2] + 0.5, T.height(e.to[1] + 0.5, e.to[2] + 0.5), {})) bad.push(`${id}: the way to ${e.to[0]} ends inside something at ${e.to[1]},${e.to[2]}`); } } }
  return bad;
};
if (require.main === module) console.log(module.exports(require('./load.js')).join('\n') || 'all good');
