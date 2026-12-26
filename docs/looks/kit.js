const { V, M, MAT } = WW, Q = new URLSearchParams(location.search), num = (k, d) => (Q.has(k) ? +Q.get(k) : d);
const canvas = document.getElementById('c'); canvas.width = innerWidth * devicePixelRatio; canvas.height = innerHeight * devicePixelRatio; canvas.style.width = innerWidth + 'px'; canvas.style.height = innerHeight + 'px';
const gfx = WW.GL.create(canvas, { full: true }); gfx.fx = num('fx', 3); const items = [];
const put = (d, m = M.make(0, 0, 0), tint, fx) => { const q = { m: gfx.mesh(d), at: m, tint, fx }; items.push(q); return q; };
const clay = (fn, size) => { const s = new WW.Sculpt(['root']); s.bone = () => 0; s.side = () => 0; fn(s); const d = s.mesh(size); delete d.bone; delete d.wei; return d; };
const hex = (h, g = 0) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).concat(g);
/** fire-ball of sparks */
function boom(r, x, y, z, k) { const S = (...q) => gfx.spark(...q); for (let i = 0; i < 16; i++) { const a = r() * 3.14, d = k * (.5 + .8 * r()); S(x + Math.cos(a) * d, y + .4 + Math.sin(a) * d * 1.1, z + 1, k * (.5 + .4 * r()), .16, .13, .11, .55, 2, r() * 6, r(), .9); } for (let i = 0; i < 15; i++) { const a = r() * 6.28, d = Math.sqrt(r()) * k * .62; S(x + Math.cos(a) * d, y + .7 + Math.sin(a) * d * .8, z - r(), k * (.36 + .34 * r()), 3.6, 1.35, .3, .8, 7, r() * 6, r(), .9); } S(x, y + .4, z - 1, k * .55, 3, 1.9, .8, .5, 0, 0, 0, .8); for (let i = 0; i < 34; i++) { const a = .1 + r() * 2.94, d = k * (.9 + 1.5 * r()), l = .16 + r() * .3; S(x + Math.cos(a) * d, y + Math.sin(a) * d, z - 1.2, .03 + r() * .03, 7, 3.2, .8, 1, 1, 0, r(), .2, Math.cos(a) * l, Math.sin(a) * l, 0); } for (let i = 0; i < 30; i++) { const a = .2 + r() * 2.7, d = k * (.8 + 1.3 * r()); S(x + Math.cos(a) * d, y + Math.sin(a) * d * 1.1, z - 1.4 * r(), .05 + .13 * r() ** 2, .16, .09, .05, 1, 3, r() * 6, r(), .1); } gfx.light(x, y + 1.4, z - 2.4, k * 4.5, [1, .5, .18], 42); }
function show(cam, look, extra) { const t = num('t', 3); gfx.begin({ cam: cam.m, fov: cam.fov, look, time: t, far: 1400 }); for (const q of items) gfx.draw(q.m, q.at, q.tint, q.fx); if (extra) extra(t); gfx.end(); gfx.gl.finish(); document.title = 'ready'; }
/** eye, target and lens (degrees up and down) */
const aimAt = (e, p, deg) => { const d = V.norm(V.sub(p, e)); return { m: M.make(...e, Math.atan2(d[0], d[2]), Math.asin(d[1])), fov: Math.tan(deg * Math.PI / 360) }; };
addEventListener('error', () => { document.title = 'ready'; });

/** A friendly round eye: white ball, dark pupil, a glint. */
const toon = (s, p, d, r, iris = [.12, .08, .06, 0]) => { d = V.norm(d); s.eye(0, ...p, r, { c: [1, 1, .97, 0], m: 0, rough: .12, look: d, n: 18 }); s.eye(0, ...V.mad(p, d, r * .5), r * .58, { c: iris, m: 0, rough: .05, look: d, n: 16 }); s.eye(0, ...V.add(V.mad(p, d, r * .98), [-.12 * r, .24 * r, -.1 * r]), r * .15, { c: [1, 1, 1, .35], m: 0, rough: .1, look: d, n: 8 }); };
