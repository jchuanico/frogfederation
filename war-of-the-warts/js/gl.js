/* War of the Warts: the picture maker (WebGL 2, no libraries). The programs it runs are in shaders.js.
 * Every frame: begin(view), draw(...) for solid things, glow(...) for energy, spark lists for particles, then end().
 *  FX 3  everything: two sets of shadows, mirror images on wet streets, shade in corners, light shafts, glow
 *  FX 2  the same with fewer steps          FX 1  shadows, glow and colour, for phones
 *  FX 0  one plain pass straight to the screen, for computers without a graphics chip */
'use strict';
(function (WW) {
  const { V, M, clamp } = WW, STRIDE = 32, INST = 20, MAX_LIGHTS = 16;

  function noise(gl, n = 64) { // soft noise in 3D that repeats, with its slope in red, green, blue
    const rnd = WW.rng(11), val = new Float32Array(n * n * n), at = (x, y, z) => (x & (n - 1)) + n * ((y & (n - 1)) + n * (z & (n - 1)));
    for (const [f, amp] of [[4, 0.3], [8, 0.34], [16, 0.24], [32, 0.12]]) { const g = new Float32Array(f * f * f).map(() => rnd()), s = f / n, m = f - 1, sm = (t) => t * t * (3 - 2 * t);
      for (let z = 0; z < n; z++) { const Z = z * s, k = Z | 0, w = sm(Z - k); for (let y = 0; y < n; y++) { const Y = y * s, j = Y | 0, v = sm(Y - j); for (let x = 0; x < n; x++) { const X = x * s, i = X | 0, u = sm(X - i), q = (a, b, c) => g[((i + a) & m) + f * (((j + b) & m) + f * ((k + c) & m))]; const a = q(0, 0, 0) + (q(1, 0, 0) - q(0, 0, 0)) * u, b = q(0, 1, 0) + (q(1, 1, 0) - q(0, 1, 0)) * u, c = q(0, 0, 1) + (q(1, 0, 1) - q(0, 0, 1)) * u, d = q(0, 1, 1) + (q(1, 1, 1) - q(0, 1, 1)) * u, e = a + (b - a) * v, h = c + (d - c) * v; val[at(x, y, z)] += (e + (h - e) * w) * amp; } } } }
    const out = new Uint8Array(n * n * n * 4), S = 9; for (let z = 0, i = 0; z < n; z++) for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const c = (d) => clamp(128 + d * S * 127, 0, 255); out[i++] = c(val[at(x - 1, y, z)] - val[at(x + 1, y, z)]); out[i++] = c(val[at(x, y - 1, z)] - val[at(x, y + 1, z)]); out[i++] = c(val[at(x, y, z - 1)] - val[at(x, y, z + 1)]); out[i++] = clamp((val[at(x, y, z)] - 0.5) * 1.75 + 0.5) * 255; }
    const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_3D, t); gl.texImage3D(gl.TEXTURE_3D, 0, gl.RGBA8, n, n, n, 0, gl.RGBA, gl.UNSIGNED_BYTE, out); gl.generateMipmap(gl.TEXTURE_3D); gl.texParameteri(gl.TEXTURE_3D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_3D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); return t;
  }

  function create(canvas, opts = {}) {
    const gl = canvas.getContext('webgl2', { antialias: false, alpha: false, depth: true, powerPreference: 'high-performance', failIfMajorPerformanceCaveat: false }); if (!gl) return null;
    const S = WW.Shaders, floats = !!gl.getExtension('EXT_color_buffer_float'); gl.getExtension('OES_texture_float_linear');
    const info = gl.getExtension('WEBGL_debug_renderer_info'), card = info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : '', slowGpu = /swiftshader|llvmpipe|software|basic render/i.test(card), phone = /Mali|Adreno|PowerVR|Apple GPU/i.test(card) && matchMedia('(pointer: coarse)').matches;
    const G = { gl, card, slowGpu, floats, fx: !floats || (slowGpu && !opts.full) ? 0 : opts.full ? 3 : phone ? 1 : 3, stats: { draws: 0, tris: 0 }, time: 0 };
    const progs = {}, size = { [gl.FLOAT]: (l, v) => gl.uniform1f(l, v), [gl.INT]: (l, v) => gl.uniform1i(l, v), [gl.FLOAT_VEC2]: (l, v) => gl.uniform2fv(l, v), [gl.FLOAT_VEC3]: (l, v) => gl.uniform3fv(l, v), [gl.FLOAT_VEC4]: (l, v) => gl.uniform4fv(l, v), [gl.FLOAT_MAT4]: (l, v) => gl.uniformMatrix4fv(l, false, v) };
    const program = (name, vs, fs) => {
      if (progs[name]) return progs[name]; const p = gl.createProgram(), made = [];
      for (const [type, src] of [[gl.VERTEX_SHADER, vs()], [gl.FRAGMENT_SHADER, fs()]]) { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); gl.attachShader(p, s); made.push([s, src]); }
      gl.linkProgram(p);
      if (gl.isContextLost()) return { p, u: {} }; // the chip gave up in the middle of a frame: nothing draws now, and the page is about to say so
      if (!gl.getProgramParameter(p, gl.LINK_STATUS)) { for (const [s, src] of made) { const log = gl.getShaderInfoLog(s); if (log) { const ln = +(/0:(\d+)/.exec(log) || [])[1]; throw new Error(`${name}: ${log}\n${src.split('\n').slice(Math.max(0, ln - 2), ln + 1).join('\n').slice(0, 1500)}`); } } throw new Error(name + ': ' + gl.getProgramInfoLog(p)); }
      const u = {}; for (let i = 0, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i < n; i++) { const a = gl.getActiveUniform(p, i), key = a.name.replace(/\[0\]$/, ''); u[key] = { l: gl.getUniformLocation(p, a.name), set: size[a.type] || size[gl.INT] }; } return (progs[name] = { p, u });
    };
    let on = null; const set = (o) => { for (const k in o) { const u = on.u[k]; if (u) u.set(u.l, o[k]); } }, use = (p, ...o) => { if (on !== p) { on = p; gl.useProgram(p.p); } for (const q of o) set(q); return p; };
    const bind = (unit, tex, target = gl.TEXTURE_2D) => { gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(target, tex); };
    const noiseTex = noise(gl), none = gl.createVertexArray();

    /* ---------------- meshes, drawn many at a time ---------------- */
    const meshes = new Set();
    /** From lists of numbers (see sculpt.js and build.js) to something that can be drawn. */
    function mesh(d) {
      const n = d.pos.length / 3, buf = new ArrayBuffer(n * STRIDE), f = new Float32Array(buf), b8 = new Int8Array(buf), u8 = new Uint8Array(buf), q = (x) => clamp(Math.round(x * 255), 0, 255); let r = 0; const lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9];
      for (let i = 0; i < n; i++) { const o = i * STRIDE; for (let a = 0; a < 3; a++) { const v = d.pos[i * 3 + a]; f[i * 8 + a] = v; lo[a] = Math.min(lo[a], v); hi[a] = Math.max(hi[a], v); b8[o + 12 + a] = Math.round(clamp(d.nor[i * 3 + a], -1, 1) * 127); } r = Math.max(r, Math.hypot(d.pos[i * 3], d.pos[i * 3 + 1], d.pos[i * 3 + 2])); for (let a = 0; a < 4; a++) { u8[o + 16 + a] = q(d.col[i * 4 + a]); u8[o + 20 + a] = a ? q(d.mat[i * 4 + a]) : d.mat[i * 4]; if (d.bone) { u8[o + 24 + a] = d.bone[i * 4 + a]; u8[o + 28 + a] = d.wei[i * 4 + a]; } } }
      const m = { n: d.idx.length, r, lo, hi, skinned: !!d.bone, inst: new Float32Array(INST * 16), count: 0, cast: 0 }; m.vao = gl.createVertexArray(); gl.bindVertexArray(m.vao); m.vb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, m.vb); gl.bufferData(gl.ARRAY_BUFFER, buf, gl.STATIC_DRAW);
      const attr = (l, c, type, norm, off) => { gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, c, type, norm, STRIDE, off); }; attr(0, 3, gl.FLOAT, false, 0); attr(1, 4, gl.BYTE, true, 12); attr(2, 4, gl.UNSIGNED_BYTE, true, 16); attr(3, 4, gl.UNSIGNED_BYTE, true, 20);
      if (m.skinned) { gl.enableVertexAttribArray(4); gl.vertexAttribIPointer(4, 4, gl.UNSIGNED_BYTE, STRIDE, 24); attr(5, 4, gl.UNSIGNED_BYTE, true, 28); }
      m.ib = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, m.ib); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, n > 65535 ? new Uint32Array(d.idx) : new Uint16Array(d.idx), gl.STATIC_DRAW); m.type = n > 65535 ? gl.UNSIGNED_INT : gl.UNSIGNED_SHORT;
      m.xb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, m.xb); for (let i = 0; i < 5; i++) { gl.enableVertexAttribArray(6 + i); gl.vertexAttribPointer(6 + i, 4, gl.FLOAT, false, INST * 4, i * 16); gl.vertexAttribDivisor(6 + i, 1); } gl.bindVertexArray(null); meshes.add(m); return m;
    }
    const free = (m) => { gl.deleteBuffer(m.vb); gl.deleteBuffer(m.ib); gl.deleteBuffer(m.xb); gl.deleteVertexArray(m.vao); meshes.delete(m); };

    /* joints of all creatures in one table */
    const BW = 256, BH = 48, bones = new Float32Array(BW * BH * 4), boneTex = gl.createTexture(); let boneN = 0; bind(1, boneTex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA32F, BW, BH, 0, gl.RGBA, gl.FLOAT, null); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);

    /* ---------------- pictures to draw into ---------------- */
    let W = 0, H = 0, T = null; const targets = [];
    const tex = (w, h, fmt, filter = gl.LINEAR) => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texStorage2D(gl.TEXTURE_2D, 1, fmt, w, h); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, filter], [gl.TEXTURE_MAG_FILTER, filter], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v); targets.push(() => gl.deleteTexture(t)); return Object.assign(t, { w, h }); };
    const fbo = (cols, depth) => { const f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f); cols.forEach((c, i) => gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0 + i, gl.TEXTURE_2D, c, 0)); if (depth) gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, depth, 0); gl.drawBuffers(cols.map((c, i) => gl.COLOR_ATTACHMENT0 + i)); targets.push(() => gl.deleteFramebuffer(f)); return Object.assign(f, { w: (cols[0] || depth).w, h: (cols[0] || depth).h, t: cols[0] }); };
    let madeFor = '';
    function resize() {
      const key = [canvas.width, canvas.height, G.fx].join(); if (key === madeFor) return; madeFor = key; W = canvas.width; H = canvas.height; targets.splice(0).forEach((f) => f()); T = null; if (G.fx < 1) return;
      const HDR = gl.R11F_G11F_B10F, hw = Math.max(1, W >> 1), hh = Math.max(1, H >> 1), depth = tex(W, H, gl.DEPTH_COMPONENT24, gl.NEAREST), color = tex(W, H, HDR), normal = tex(W, H, gl.RGBA8, gl.NEAREST), color2 = tex(W, H, HDR), ldr = tex(W, H, gl.RGBA8);
      T = { depth, color, normal, color2, scene: fbo([color, normal], depth), joined: fbo([color2]), over: fbo([color]), ldr: fbo([ldr]), bloom: [] };
      if (G.fx > 1) { const f = gl.RGBA16F; T.a = tex(hw, hh, f); T.b = tex(hw, hh, f); T.a2 = tex(hw, hh, f); T.b2 = tex(hw, hh, f); T.air = fbo([T.a, T.b]); T.air2 = fbo([T.a2, T.b2]); }
      for (let i = 0, w = hw, h = hh; i < (G.fx > 1 ? 6 : 5) && w > 3 && h > 3; i++, w >>= 1, h >>= 1) T.bloom.push(fbo([tex(w, h, HDR)]));
      const sz = G.fx > 2 ? 2048 : G.fx > 1 ? 1536 : 1024, n = G.fx > 1 ? 2 : 1, sh = tex(sz * n, sz, gl.DEPTH_COMPONENT24); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE); T.shadow = fbo([], sh); T.shadowTex = sh; T.sz = sz; T.sets = n; gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    }

    /* ---------------- one frame ---------------- */
    let view = null, lights = [], P = null; const glows = new Set(), sparks = { data: new Float32Array(16 * 4096), n: 0 };
    const sparkVao = gl.createVertexArray(), sparkBuf = gl.createBuffer(); gl.bindVertexArray(sparkVao); gl.bindBuffer(gl.ARRAY_BUFFER, sparkBuf); gl.bufferData(gl.ARRAY_BUFFER, sparks.data.byteLength, gl.DYNAMIC_DRAW); for (let i = 0; i < 4; i++) { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, 4, gl.FLOAT, false, 64, i * 16); gl.vertexAttribDivisor(i, 1); } gl.bindVertexArray(null);
    /** view: {cam: place of the eye, fov: height of the view as a slope, look: the light and air of a place, time, exposure, split, zoom, hurt} */
    function begin(v) {
      resize(); view = v; for (const m of meshes) { m.count = 0; m.extra = 0; } glows.clear(); lights = []; boneN = 0; sparks.n = 0; G.time = v.time; const c = v.cam, ty = v.fov, tx = ty * W / H, n = 0.25, f = v.far || 900;
      const R = [c[0], c[4], c[8]], U = [c[1], c[5], c[9]], F = [c[2], c[6], c[10]], E = [c[3], c[7], c[11]], a = (f + n) / (f - n), b = -2 * f * n / (f - n), row = (d, s) => [d[0] * s, d[1] * s, d[2] * s, -V.dot(d, E) * s], X = row(R, 1 / tx), Y = row(U, 1 / ty), Z = row(F, 1);
      P = { R, U, F, E, tx, ty, near: n, far: f, vp: new Float32Array([X[0], Y[0], Z[0] * a, Z[0], X[1], Y[1], Z[1] * a, Z[1], X[2], Y[2], Z[2] * a, Z[2], X[3], Y[3], Z[3] * a + b, Z[3]]), sx: Math.hypot(1, tx), sy: Math.hypot(1, ty) };
    }
    /** Is a ball in the picture? Shadows can fall into it from behind, so things near the eye always count. */
    const seen = (x, y, z, r) => { const a = x - P.E[0], b = y - P.E[1], c = z - P.E[2], d = a * P.F[0] + b * P.F[1] + c * P.F[2]; if (d < -r || d > P.far + r) return false; const u = Math.abs(a * P.R[0] + b * P.R[1] + c * P.R[2]), v = Math.abs(a * P.U[0] + b * P.U[1] + c * P.U[2]); return u - d * P.tx < r * P.sx && v - d * P.ty < r * P.sy; };
    function draw(m, at, tint = WHITE, fx = PLAINFX, glow = false) {
      if (m.count * INST >= m.inst.length) { const b = new Float32Array(m.inst.length * 2); b.set(m.inst); m.inst = b; } const o = m.count++ * INST, d = m.inst; for (let i = 0; i < 12; i++) d[o + i] = at[i]; for (let i = 0; i < 4; i++) { d[o + 12 + i] = tint[i]; d[o + 16 + i] = fx[i]; } if (glow) glows.add(m); return o;
    }
    /** A creature: joints is a list of 12 numbers each, from the resting pose to the pose now. */
    function drawBent(m, at, joints, tint, flash = 0, melt = 0, detail = 1) { const base = boneN; if (base + joints.length / 4 > BW * BH) return; bones.set(joints, base * 4); boneN += joints.length / 4; draw(m, at, tint, [base, flash, melt, detail]); }
    const light = (x, y, z, r, c, k = 1) => { lights.push([x, y, z, r, c[0] * k, c[1] * k, c[2] * k]); };
    /** One particle: place, size, colour (over 1 glows), solidness, kind, turn, seed, softness, stretch. */
    function spark(x, y, z, s, r, g, b, a, kind, rot = 0, seed = 0, soft = 0.6, vx = 0, vy = 0, vz = 0, flat = 0) { if (sparks.n >= 4096) return; const o = sparks.n++ * 16, d = sparks.data; d[o] = x; d[o + 1] = y; d[o + 2] = z; d[o + 3] = s; d[o + 4] = r; d[o + 5] = g; d[o + 6] = b; d[o + 7] = a; d[o + 8] = kind; d[o + 9] = rot; d[o + 10] = seed; d[o + 11] = soft; d[o + 12] = vx; d[o + 13] = vy; d[o + 14] = vz; d[o + 15] = flat; }

    const quad = () => { gl.bindVertexArray(none); gl.drawArrays(gl.TRIANGLES, 0, 3); G.stats.draws++; };
    const to = (f, w = f ? f.w : W, h = f ? f.h : H) => { gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.viewport(0, 0, w, h); };
    const batch = (m) => { if (!m.count) return; gl.bindVertexArray(m.vao); if (!m.sent) { gl.bindBuffer(gl.ARRAY_BUFFER, m.xb); gl.bufferData(gl.ARRAY_BUFFER, m.inst.subarray(0, m.count * INST), gl.DYNAMIC_DRAW); m.sent = true; } gl.drawElementsInstanced(gl.TRIANGLES, m.n, m.type, 0, m.count); G.stats.draws++; G.stats.tris += m.n / 3 * m.count; };
    const solid = (names, skipFlat) => { for (const skin of [false, true]) { let started = false; for (const m of meshes) { if (!m.count || glows.has(m) || m.skinned !== skin || (skipFlat && m.flat)) continue; if (!started) { names(skin); started = true; } batch(m); } } };

    function shadowSets(L) { // two boxes of light: close by, and further away
      const z = V.mul(L.sunDir, -1), x = V.norm(V.cross(Math.abs(z[1]) > 0.98 ? [1, 0, 0] : [0, 1, 0], z)), y = V.cross(z, x), rows = [], mats = [];
      const F = V.norm([P.F[0], P.F[1] * 0.3, P.F[2]]); for (const [r, ahead] of T.sets > 1 ? [[L.shadow ? L.shadow[0] : 16, 0.75], [L.shadow ? L.shadow[1] : 75, 0.8]] : [[L.shadow ? L.shadow[0] * 2.4 : 36, 0.8]]) {
        const c = V.mad(P.E, F, r * ahead), px = 2 * r / T.sz, u = Math.round(V.dot(c, x) / px) * px, v = Math.round(V.dot(c, y) / px) * px, w = V.dot(c, z), k = 0.5 / r, far = r * 2 + 120, q = 1 / (far + r * 2);
        rows.push(...x.map((e) => e * k), 0.5 - u * k, ...y.map((e) => e * k), 0.5 - v * k, ...z.map((e) => e * q), (far - w) * q); mats.push(new Float32Array([x[0] * k * 2, y[0] * k * 2, z[0] * q * 2, 0, x[1] * k * 2, y[1] * k * 2, z[1] * q * 2, 0, x[2] * k * 2, y[2] * k * 2, z[2] * q * 2, 0, -u * k * 2, -v * k * 2, (far - w) * q * 2 - 1, 1]));
      }
      while (rows.length < 24) rows.push(0); return { rows: new Float32Array(rows), mats };
    }

    function end() {
      const L = view.look, fx = G.fx; G.stats.draws = 0; G.stats.tris = 0; for (const m of meshes) m.sent = false;
      const lit = lights.filter((l) => seen(l[0], l[1], l[2], l[3])).map((l) => [l, V.dist(l, P.E) / (l[4] + l[5] + l[6] + 0.1) / l[3]]).sort((a, b) => a[1] - b[1]).slice(0, fx > 1 ? MAX_LIGHTS : 8).map((q) => q[0]), lp = new Float32Array(64), lc = new Float32Array(48); lit.forEach((l, i) => { lp.set([l[0], l[1], l[2], 1 / (l[3] * l[3])], i * 4); lc.set([l[4], l[5], l[6]], i * 3); });
      const common = { uEye: P.E, uRight: P.R, uUp: P.U, uFwd: P.F, uTan: [P.tx, P.ty], uNF: [P.near, P.far], uTime: view.time % 4096, uSunDir: L.sunDir, uSun: L.sun, uZenith: L.zenith, uHorizon: L.horizon, uGround: L.ground, uFog: L.fog, uAir: L.air, uVP: P.vp, uN: 0, uBones: 1, uShadow: 2, uDepth: 3, uColor: 4, uNormal: 5, uA: 6, uB: 7, uLN: lit.length, uRim: L.rim || [0, 0, 0], uFill: L.fill || [0.5, 0.55, 0.6] };
      const lamps = (n) => ({ uLP: lp.subarray(0, n * 4), uLC: lc.subarray(0, n * 3) }), sky = { uSky: L.sky, uCloud: L.cloud, uOrb: L.orb };
      if (boneN) { bind(1, boneTex); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, BW, Math.ceil(boneN / BW), gl.RGBA, gl.FLOAT, bones); } bind(1, boneTex); bind(0, noiseTex, gl.TEXTURE_3D); gl.frontFace(gl.CW); gl.enable(gl.CULL_FACE); gl.enable(gl.DEPTH_TEST); gl.depthMask(true); gl.disable(gl.BLEND); gl.depthFunc(gl.LEQUAL);
      let sh = null;
      if (fx > 0) {
        sh = shadowSets(L); gl.bindFramebuffer(gl.FRAMEBUFFER, T.shadow); gl.viewport(0, 0, T.shadow.w, T.shadow.h); gl.clear(gl.DEPTH_BUFFER_BIT); gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(1.6, 3); gl.colorMask(false, false, false, false);
        for (let c = 0; c < T.sets; c++) { gl.viewport(c * T.sz, 0, T.sz, T.sz); solid((k) => use(program(k ? 'sh1' : 'sh0', () => S.VERT(k, true), () => S.SHADOW), common, { uVP: sh.mats[c] }), true); }
        gl.disable(gl.POLYGON_OFFSET_FILL); gl.colorMask(true, true, true, true);
      }
      const plain = fx < 1; to(plain ? null : T.scene); gl.clearColor(0, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); if (!plain) bind(2, T.shadowTex);
      const lim = fx > 1 ? 16 : 8; solid((k) => use(program(`lit${fx}${k}`, () => S.VERT(k), () => (plain ? S.PLAIN : (fx < 2 ? S.LIT({ shadow: 1, lights: 8 }).replace('#define SH', '#define FOG\n#define SH') : S.LIT({ shadow: 2, lights: 16 })))), common, lamps(lim), sh ? { uS: sh.rows } : {}));
      gl.disable(gl.CULL_FACE); gl.depthMask(false); use(program('sky' + plain, () => S.QUAD, () => S.SKY(plain)), common, sky); quad();
      let color = T && T.over;
      if (fx > 1) {
        gl.disable(gl.DEPTH_TEST); bind(3, T.depth); bind(4, T.color); bind(5, T.normal); to(T.air); const o = fx > 2 ? { ao: 10, steps: 26, grow: 1.16, shaft: 12 } : { ao: 6, steps: 14, grow: 1.32, shaft: 6 }; use(program('air' + fx, () => S.QUAD, () => S.AIR(o)), common, lamps(16), { uS: sh.rows, uShaft: L.shaft || 0 }); quad();
        bind(6, T.a); bind(7, T.b); to(T.air2); use(program('smooth', () => S.QUAD, () => S.SMOOTH), common); quad(); bind(6, T.a2); bind(7, T.b2); to(T.joined); use(program('join', () => S.QUAD, () => S.JOIN), common); quad(); color = T.joined;
      } else if (!plain) { gl.disable(gl.DEPTH_TEST); bind(3, T.depth); }
      /* light and dust, over the finished solid picture */
      if (!plain) to(color); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); if (plain) gl.enable(gl.DEPTH_TEST);
      if (glows.size) { use(program('glow' + plain, () => S.VERT(false), () => S.GLOW(plain)), common); for (const m of glows) batch(m); }
      if (sparks.n) { const n = sparks.n, d = sparks.data; use(program('spark' + plain, () => S.PV, () => S.PF(plain)), common); gl.bindVertexArray(sparkVao); gl.bindBuffer(gl.ARRAY_BUFFER, sparkBuf); gl.bufferSubData(gl.ARRAY_BUFFER, 0, d, 0, n * 16); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, n); G.stats.draws++; }
      gl.disable(gl.BLEND); gl.disable(gl.DEPTH_TEST); if (plain) { gl.depthMask(true); return; }
      const B = T.bloom; let src = color.t; for (let i = 0; i < B.length; i++) { bind(4, src); to(B[i]); use(program('down', () => S.QUAD, () => S.DOWN), { uT: 4, uFirst: i ? 0 : 1 }); quad(); src = B[i].t; }
      gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); for (let i = B.length - 1; i > 0; i--) { bind(4, B[i].t); to(B[i - 1]); use(program('up', () => S.QUAD, () => S.UP), { uT: 4, uAmt: 0.82 }); quad(); } gl.disable(gl.BLEND);
      bind(4, color.t); bind(5, B[0].t); to(T.ldr); use(program('tone', () => S.QUAD, () => S.TONE), { uColor: 4, uBloom: 5, uLook: [(L.exposure || 1) * (view.exposure ?? 1), L.glow ?? 0.16, view.split || 0.004, view.zoom || 0], uGrade: L.grade || [1, 1, 1, 0], uHurt: view.hurt || [0, 0, 0], uTime: view.time }); quad();
      bind(4, T.ldr.t); to(null); use(program('last', () => S.QUAD, () => S.LAST), { uT: 4, uTime: view.time % 60 }); quad(); gl.depthMask(true);
    }
    const WHITE = [1, 1, 1, 1], PLAINFX = [0, 0, 0, 1];
    /** Where something in the world is on the picture: 0 to 1 across and down, and how far ahead. */
    const place = (p) => { const r = V.sub(p, P.E), z = V.dot(r, P.F); return [V.dot(r, P.R) / (z * P.tx) * 0.5 + 0.5, 0.5 - V.dot(r, P.U) / (z * P.ty) * 0.5, z]; };
    Object.defineProperties(G, { view: { get: () => P }, sparkCount: { get: () => sparks.n } }); // live values: Object.assign would copy them once
    return Object.assign(G, { mesh, free, begin, draw, drawBent, light, spark, end, seen, place, lost: () => gl.isContextLost() });
  }
  WW.GL = { create };
})(globalThis.WW);
