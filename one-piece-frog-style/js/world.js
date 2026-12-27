/* One Piece Frog Style — the places in 3D, behind the drawn fighters.
 * Drawn by the War of the Warts engine (../war-of-the-warts/js/gl.js and friends) on a canvas of its own, which is then
 * painted onto the game's picture. The camera is set up so that everything in the plane of the fight (z = 0) lands on
 * exactly the same pixels as the 2D camera: x right, y up, z away from the viewer, metres.
 *   OP.World.use('harbour')     start getting a place ready (places.js has them); .ready is true when it is
 *   OP.World.draw(ctx, cam, m)  paint it; false when there is nothing to paint yet (then stage.js draws its flat ship)
 * It only looks at the match and never changes it. */
'use strict';
(function (OP) {
  const { W, H, clamp } = OP;
  const WW = typeof globalThis !== 'undefined' ? globalThis.WW : null;
  const FOCAL = 1059;            // pixels: how strong the perspective is
  const OVER = 1.06;             // painted a little larger than the screen, so the picture can be tilted
  const World = OP.World = { ok: !!(WW && WW.GL), id: null, want: null, ready: false, place: null, canvas: null, gfx: null, light: null, still: false };
  let store = {}, token = 0, fx = null, time = 0, last = 0, detail = null, jolts = [], bolt = 0, props = [];

  function init() {
    if (World.gfx || !World.ok) return World.ok;
    try {
      const c = document.createElement('canvas'); c.width = 640; c.height = 360;
      World.gfx = WW.GL.create(c); if (!World.gfx) throw new Error('no WebGL');
      if (OP.store.get('fx', null) != null) World.gfx.fx = Math.min(World.gfx.fx, OP.store.get('fx', 3));
      World.canvas = c; fx = World.fx = new WW.Fx(); fx.max = World.gfx.fx > 1 ? 1100 : 420;
      detail = new WW.Detail(World.gfx.fx);
      c.addEventListener('webglcontextlost', (e) => { e.preventDefault(); World.ok = false; World.ready = false; });
    } catch (e) { World.ok = false; }
    return World.ok;
  }

  /** Builds a place piece by piece, so that the menus keep moving. */
  World.use = async function (id) {
    if (!OP.Places || !OP.Places[id]) id = 'merry';
    if (World.want === id) return World.loading;
    World.want = id; const mine = ++token;
    if (!init()) return null;
    return (World.loading = (async () => {
      const P = OP.Places[id], pieces = [], made = {};
      const pause = () => new Promise((r) => setTimeout(r));
      for (const [name, f] of Object.entries(P.models())) {
        if (!store[id + name]) { store[id + name] = World.gfx.mesh(f()); await pause(); }
        made[name] = store[id + name]; if (mine !== token) return;
      }
      P.put((name, o) => pieces.push(Object.assign({ mesh: made[name], name, x: 0, y: 0, z: 0, s: 1, yaw: 0, tint: [1, 1, 1, 1] }, o)), WW.rng(5));
      const old = World.id; World.id = id; World.place = P; World.pieces = pieces; props = pieces.filter((p) => p.hop); World.light = P.light; World.ready = true; jolts = []; fx.clear();
      if (old && old !== id) for (const k of Object.keys(store)) if (k.startsWith(old) && !k.startsWith(id)) { World.gfx.free(store[k]); delete store[k]; }
      for (let i = 0; i < 40 && P.air; i++) { P.air(fx, 1 / 12, WORLD(0.1)); fx.step(1 / 12); }
    })().catch((e) => { World.ok = false; World.ready = false; console.warn('One Piece Frog Style: the 3D places are off (' + (e && e.message) + ')'); }));
  };
  const WORLD = (dt) => ({ time, dt, x: World.cx || 0, y: World.cy || 0, few: World.gfx.fx > 1 ? 1 : 0.5, storm: bolt });

  /** Something heavy hit the deck at x: what stands nearby hops, lamps swing. */
  World.jolt = (x, k) => { for (const p of props) { const d = Math.abs(p.x - x); if (d < 5) p.hv = (p.hv || 0) + clamp(k * 2.6 * (1 - d / 5) * (0.7 + Math.random() * 0.6), 0, 3.4); } World.swing = clamp((World.swing || 0) + k * 0.5, 0, 1.4); };
  World.flash = (k) => { bolt = Math.max(bolt, k); };

  /** The time between frames in ms: takes detail away when the machine cannot keep up. */
  World.frameTime = (ms) => { if (!detail || !World.ready || World.still) return; if (detail.frame(ms)) { World.gfx.fx = detail.fx; fx.max = detail.fx > 1 ? 1100 : 420; if (detail.fx < 2) OP.store.set('fx', detail.fx); } };

  World.draw = function (ctx, cam, m, scale) {
    if (!World.ready || !World.gfx || World.gfx.lost()) return false;
    World.painted = true;
    const G = World.gfx, P = World.place, now = performance.now(), dt = World.still ? 1 / 60 : clamp((now - (last || now)) / 1000, 0, 0.05); last = now; time += dt;
    const q = (detail ? detail.quality : 1) * (G.fx < 1 ? 0.6 : clamp(scale || 1, 0.6, G.fx > 2 ? 1.4 : 1.1)), w = Math.round(W * q / 8) * 8, h = Math.round(w * 9 / 16);
    if (World.canvas.width !== w || World.canvas.height !== h) { World.canvas.width = w; World.canvas.height = h; }
    // the eye: straight in front, or swung around the fighters for the big moments
    const d = FOCAL / cam.zoom, ex = cam.x - cam.sx / cam.zoom, ey = (cam.gy - H / 2 + cam.sy) / cam.zoom + cam.y, yaw = cam.yaw || 0, f = [Math.sin(yaw), 0, Math.cos(yaw)];
    World.cx = ex; World.cy = ey;
    bolt = Math.max(0, bolt - dt * 3.2); World.swing = (World.swing || 0) * Math.exp(-0.9 * dt);
    const at = WORLD(dt); at.G = G; at.fx = fx; at.swing = World.swing; at.m = m;
    let look = P.look; if (bolt > 0) { const k = bolt; look = Object.assign({}, look, { zenith: look.zenith.map((v, i) => v + k * [0.5, 0.6, 0.9][i]), horizon: look.horizon.map((v, i) => v + k * [0.7, 0.8, 1.1][i]), ground: look.ground.map((v) => v + k * 0.25), cloud: [look.cloud[0] + k, look.cloud[1] + k * 1.1, look.cloud[2] + k * 1.4, look.cloud[3]] }); }
    G.begin({ cam: WW.M.make(ex - f[0] * d, ey, -f[2] * d, yaw), fov: (H / 2) * OVER / FOCAL, look, time, far: 1400, exposure: 1 });
    if (P.air) P.air(fx, dt, at);
    fx.step(dt);
    const rock = P.rock ? P.rock(time) : null; // the ship leans and heaves: everything that is not the ship moves the other way
    const R = rock ? WW.M.mul(WW.M.make(0, rock[1], 0), WW.M.make(0, 0, 0, 0, 0, rock[0])) : null;
    for (const p of World.pieces) {
      if (p.hop) { if (p.hv || p.hy) { p.hv = (p.hv || 0) - 24 * dt; p.hy = (p.hy || 0) + p.hv * dt; if (p.hy <= 0) { p.hy = 0; p.hv = p.hv < -1.4 ? -p.hv * 0.3 : 0; } } }
      let a; if (p.move) { a = p.move(p, time, at); if (!a) continue; } else a = WW.M.make(p.x, p.y + (p.hy || 0), p.z, p.yaw, p.pitch || 0, (p.roll || 0) + (p.hang ? Math.sin(time * 1.7 + p.x) * (0.05 + at.swing * 0.3) : 0) + (p.hy ? Math.sin(p.hy * 20) * 0.05 : 0), p.s, p.sy || p.s, p.sz || p.s);
      if (p.sea && R) a = WW.M.mul(R, a);
      G.draw(p.mesh, a, p.tint, p.fx);
    }
    if (P.lamps) for (const l of P.lamps) { const k = 0.9 + 0.1 * Math.sin(time * 9 + l[0] * 5) * Math.sin(time * 5.3 + l[0]); G.light(l[0], l[1], l[2], l[3], l[4], k * (l[5] || 1)); }
    if (m && m.light) { const l = m.light, k = (1 - l.t / l.dur) * l.k, c = l.col.split(',').map((v) => v / 255); G.light(l.x, l.y, -0.6, 7, [c[0] ** 2 * 26, c[1] ** 2 * 26, c[2] ** 2 * 26], k); } // a blow lights up the place too
    fx.draw(G); G.end();
    ctx.save();
    if (cam.roll) { ctx.translate(W / 2 + cam.sx, cam.gy + cam.sy); ctx.rotate(cam.roll * Math.PI / 180); ctx.translate(-W / 2 - cam.sx, -cam.gy - cam.sy); }
    ctx.imageSmoothingEnabled = true; ctx.drawImage(World.canvas, -W * (OVER - 1) / 2, -H * (OVER - 1) / 2, W * OVER, H * OVER);
    if (P.over) P.over(ctx, World.spot, time, at);
    ctx.restore();
    return true;
  };
  /** Where a point of the world is on the screen, and how many pixels a metre is there; null when it is behind the eye. */
  World.spot = (x, y, z) => { const p = World.gfx.place([x, y, z]); if (p[2] < 0.4) return null; return [W / 2 + (p[0] - 0.5) * W * OVER, H / 2 + (p[1] - 0.5) * H * OVER, FOCAL / p[2]]; };
})(window.OP);
