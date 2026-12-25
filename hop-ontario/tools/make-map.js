#!/usr/bin/env node
/* Makes js/map-data.js: the whole world for the travel map, with fine coastlines near our cities and
 * simpler ones far away, so the file stays small. Run it again after adding a city to HO.CITIES.
 *
 * Everything comes from Natural Earth (naturalearthdata.com), which is in the public domain. Get it with:
 *   mkdir -p /tmp/ne && cd /tmp/ne
 *   curl -s https://registry.npmjs.org/world-atlas/-/world-atlas-2.0.2.tgz | tar xz                 (countries)
 *   curl -s https://registry.npmjs.org/sane-topojson/-/sane-topojson-4.0.0.tgz | tar xz package/dist/north-america_50m.json     (provinces and states)
 *   curl -s https://conda.anaconda.org/conda-forge/noarch/cartopy_offlinedata-0.2.4-pyhd8ed1ab_0.tar.bz2 | tar xj --wildcards '*ne_10m_lakes.*' '*ne_10m_rivers_lake*'
 *   node hop-ontario/tools/make-map.js /tmp/ne */
'use strict';
const fs = require('fs'), path = require('path'), HO = require('../tests/load')(), SRC = process.argv[2];
if (!SRC) { console.log('Usage: node make-map.js <folder with the Natural Earth files>. See the top of this file.'); process.exit(1); }
const find = (dir, name) => { for (const f of fs.readdirSync(dir, { withFileTypes: true })) { const p = path.join(dir, f.name); if (f.isDirectory()) { const q = find(p, name); if (q) return q; } else if (f.name === name) return p; } return null; };
const need = (name) => { const p = find(SRC, name); if (!p) throw new Error('missing ' + name); return fs.readFileSync(p); };

/* ---------------- readers ---------------- */
function shapes(name) { // rings or lines of a .shp, with the columns of its .dbf
  const b = need(name + '.shp'), d = need(name + '.dbf'), out = [], n = d.readUInt32LE(4), head = d.readUInt16LE(8), size = d.readUInt16LE(10), cols = []; let i = 32;
  for (; d[i] !== 13; i += 32) cols.push([d.toString('latin1', i, i + 11).replace(/\0.*/, ''), d[i + 16]]);
  for (let o = 100, r = 0; o < b.length; r++) {
    const len = b.readInt32BE(o + 4) * 2, q = o + 8, type = b.readInt32LE(q), props = {}; let c = head + r * size + 1; for (const [k, l] of cols) { props[k] = d.toString('utf8', c, c + l).replace(/\0/g, '').trim(); c += l; }
    if (type === 3 || type === 5) { const parts = b.readInt32LE(q + 36), pts = b.readInt32LE(q + 40), P = q + 44 + parts * 4, s = []; for (let k = 0; k < parts; k++) s.push(b.readInt32LE(q + 44 + k * 4)); s.push(pts); out.push({ props, parts: s.slice(0, -1).map((a, k) => { const l = []; for (let j = a; j < s[k + 1]; j++) l.push([b.readDoubleLE(P + j * 16), b.readDoubleLE(P + j * 16 + 8)]); return l; }) }); }
    o = q + len;
  }
  if (out.length > n) throw new Error('bad dbf'); return out;
}
function topo(name) { const t = JSON.parse(need(name)), { scale: s, translate: r } = t.transform; t.pts = t.arcs.map((a) => { let x = 0, y = 0; return a.map((p) => { x += p[0]; y += p[1]; return [x * s[0] + r[0], y * s[1] + r[1]]; }); }); return t; }
const ringsOf = (g) => (g.type === 'Polygon' ? g.arcs : g.type === 'MultiPolygon' ? g.arcs.flat() : []);

/* ---------------- keep only the points that matter ---------------- */
const RAD = Math.PI / 180, KM = 111.2, cities = HO.CITIES.map((c) => [c.at[1], c.at[0]]);
const trips = cities.slice(1).map((c, i) => [cities[i], c]);
const flat = (p, q) => [(p[0] - q[0]) * Math.cos(q[1] * RAD) * KM, (p[1] - q[1]) * KM];
function away(p) { // km to the nearest city, or to the line between two cities in a row
  let d = Infinity; for (const c of cities) d = Math.min(d, Math.hypot(...flat(p, c)));
  for (const [a, b] of trips) { const v = flat(b, a), w = flat(p, a), l = v[0] * v[0] + v[1] * v[1], t = l ? HO.clamp((v[0] * w[0] + v[1] * w[1]) / l, 0, 1) : 0; d = Math.min(d, Math.hypot(w[0] - v[0] * t, w[1] - v[1] * t)); } return d;
}
const tol = (p) => HO.clamp(0.3 + away(p) * 0.011, 0.3, 15); // how far off a line may be here, in km
function simple(l) { // Douglas-Peucker, with the tolerance of the place
  if (l.length < 3) return l; const keep = new Uint8Array(l.length); keep[0] = keep[l.length - 1] = 1; const todo = [[0, l.length - 1]];
  while (todo.length) {
    const [a, b] = todo.pop(); let worst = 1, at = -1; const v = flat(l[b], l[a]), L = v[0] * v[0] + v[1] * v[1];
    for (let i = a + 1; i < b; i++) { const w = flat(l[i], l[a]), t = L ? HO.clamp((v[0] * w[0] + v[1] * w[1]) / L, 0, 1) : 0, e = Math.hypot(w[0] - v[0] * t, w[1] - v[1] * t) / tol(l[i]); if (e > worst) { worst = e; at = i; } }
    if (at > 0) { keep[at] = 1; todo.push([a, at], [at, b]); }
  }
  return l.filter((_, i) => keep[i]);
}
const loop = (r) => { const m = r.length >> 1; return simple(r.slice(0, m + 1)).concat(simple(r.slice(m)).slice(1)); }; // a ring has no ends, so it is cut in two
const area = (r) => { let s = 0; const o = r[0]; for (let i = 0; i < r.length; i++) { const a = flat(r[i], o), b = flat(r[(i + 1) % r.length], o); s += a[0] * b[1] - a[1] * b[0]; } return Math.abs(s) / 2; };
const big = (r, k) => { const t = Math.min(...r.filter((_, i) => i % 5 === 0).map(tol)); return Math.sqrt(area(r)) > t * k; };

/* ---------------- write lines as text: whole steps of 1/400 degree, each from the point before ---------------- */
const Q = 400, enc = (l) => { let x = 0, y = 0; const o = []; for (const p of l) { const a = Math.round(p[0] * Q), b = Math.round(p[1] * Q); if (o.length && a === x && b === y) continue; o.push(a - x, b - y); x = a; y = b; } return o.join(' ').replace(/ -/g, '-'); };
let points = 0; const text = (l) => { points += l.length; return enc(l); };

const T = topo('countries-10m.json'), used = new Map(), arcs = [], lands = [];
const arc = (i) => { const k = i < 0 ? ~i : i; if (!used.has(k)) { used.set(k, arcs.length); const a = T.pts[k], closed = a[0][0] === a[a.length - 1][0] && a[0][1] === a[a.length - 1][1]; arcs.push(text(closed ? loop(a) : simple(a))); } const n = used.get(k); return i < 0 ? ~n : n; };
const join = (r) => r.flatMap((i) => (i < 0 ? T.pts[~i].slice().reverse() : T.pts[i]).slice(1));
for (const g of T.objects.countries.geometries) { if (g.properties.name === 'Antarctica') continue; const rings = ringsOf(g).filter((r) => big(join(r), 2.4)); if (rings.length) lands.push([g.properties.name, rings.map((r) => r.map(arc))]); }

const names = [], lakes = shapes('ne_10m_lakes').flatMap((s) => { const r = s.parts[0]; if (!big(r, 2)) return []; const l = loop(r), ys = r.map((p) => p[1]), xs = r.map((p) => p[0]); if (s.props.name) names.push(['lake', s.props.name, r, ys, xs]); return [text(l), ...s.parts.slice(1).filter((q) => big(q, 2)).map((q) => '!' + text(loop(q)))]; }); // ! marks an island in the lake
const rivers = shapes('ne_10m_rivers_lake_centerlines').flatMap((s) => { const rank = Math.round(+s.props.scalerank); return s.parts.filter((l) => /River/.test(s.props.featurecla) && (rank <= 3 || Math.min(...l.filter((_, i) => i % 4 === 0).map(away)) < 420)).map((l) => rank + ':' + text(simple(l))); });

const S = topo('north-america_50m.json'), count = new Map(); for (const g of S.objects.subunits.geometries) for (const r of ringsOf(g)) for (const i of r) { const k = i < 0 ? ~i : i; count.set(k, (count.get(k) || new Set()).add(g.properties.gu + g.id)); }
const states = [...count].filter(([, s]) => s.size === 2 && new Set([...s].map((v) => v.slice(0, 3))).size === 1).map(([k]) => text(simple(S.pts[k])));

/** Where a name fits best: the point farthest from the shore, and how wide the lake is there. */
const inside = (r, x, y) => { let c = false; for (let i = 0, j = r.length - 1; i < r.length; j = i++) { const a = r[i], b = r[j]; if (a[1] > y !== b[1] > y && x < (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]) + a[0]) c = !c; } return c; };
const labels = names.map(([kind, name, r, ys, xs]) => {
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), few = r.length > 400 ? r.filter((_, i) => i % Math.ceil(r.length / 400) === 0) : r; let best = null;
  for (let i = 1; i < 24; i++) for (let j = 1; j < 24; j++) { const x = x0 + (x1 - x0) * i / 24, y = y0 + (y1 - y0) * j / 24; if (!inside(r, x, y)) continue; let d = Infinity; for (const q of few) { const v = flat(q, [x, y]); d = Math.min(d, Math.hypot(v[0], v[1] * 2.6)); } if (!best || d > best[2]) best = [x, y, d]; }
  return best && best[2] > 3 && [kind, name, +best[1].toFixed(3), +best[0].toFixed(3), Math.round(best[2] * 1.7)];
}).filter(Boolean);

const list = (a) => '[\n' + a.map((v) => JSON.stringify(v)).join(',\n') + ']';
fs.writeFileSync(path.join(__dirname, '../js/map-data.js'), `/* Made by tools/make-map.js. Do not edit by hand. Made with Natural Earth (public domain). */
(typeof window !== 'undefined' ? window : globalThis).HO.MAP = { cities: ${JSON.stringify(HO.CITIES.map((c) => c.id))}, q: ${Q},
arcs: ${list(arcs)},
lands: ${list(lands)},
lakes: ${list(lakes)},
rivers: ${list(rivers)},
states: ${list(states)},
labels: ${list(labels)} };
`);
const f = fs.readFileSync(path.join(__dirname, '../js/map-data.js')); console.log(`${points} points, ${lands.length} countries, ${lakes.length} lakes, ${rivers.length} rivers, ${labels.length} names, ${Math.round(f.length / 1024)} KB (${Math.round(require('zlib').gzipSync(f).length / 1024)} KB sent)`);
