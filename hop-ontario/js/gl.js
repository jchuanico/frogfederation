/* Hop Ontario: a small WebGL2 renderer for paper-craft worlds. No libraries.
 *  - Build: makes flat-shaded meshes out of boxes, hulls and blobs, like folded paper.
 *  - Gfx: sun with soft shadows, sky light, fog, faceted water, signs with text, glowing windows,
 *    a lighthouse beam, and one instanced pass for paper confetti, spray, snow and lamp glows.
 * World units are cells. x is east, y is up, and rows go north along -z. */
'use strict';
(function (HO) {
  /* ---------------- little matrices (column major) ---------------- */
  const M4 = {
    mul(a, b, o = new Float32Array(16)) { for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) o[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3]; return o; },
    persp(fovy, asp, n, f) { const t = 1 / Math.tan(fovy / 2); return new Float32Array([t / asp, 0, 0, 0, 0, t, 0, 0, 0, 0, (f + n) / (n - f), -1, 0, 0, 2 * f * n / (n - f), 0]); },
    ortho(s, n, f) { return new Float32Array([1 / s, 0, 0, 0, 0, 1 / s, 0, 0, 0, 0, 2 / (n - f), 0, 0, 0, (f + n) / (n - f), 1]); },
    look(e, t, up = [0, 1, 0]) {
      const z = norm(sub(e, t)), x = norm(cross(up, z)), y = cross(z, x);
      return new Float32Array([x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -dot(x, e), -dot(y, e), -dot(z, e), 1]);
    },
    model(x, y, z, yaw, sx, sy, sz, pitch, roll) {
      const cy = Math.cos(yaw), sn = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch), cr = Math.cos(roll), sr = Math.sin(roll);
      return new Float32Array([ // yaw * pitch(x) * roll(z) * scale
        (cy * cr + sn * sp * sr) * sx, cp * sr * sx, (-sn * cr + cy * sp * sr) * sx, 0,
        (-cy * sr + sn * sp * cr) * sy, cp * cr * sy, (sn * sr + cy * sp * cr) * sy, 0,
        sn * cp * sz, -sp * sz, cy * cp * sz, 0, x, y, z, 1]);
    },
    inv(m) { // general inverse, used once a frame for the sky
      const o = new Float32Array(16), a = m, b = [];
      b[0] = a[0] * a[5] - a[1] * a[4]; b[1] = a[0] * a[6] - a[2] * a[4]; b[2] = a[0] * a[7] - a[3] * a[4]; b[3] = a[1] * a[6] - a[2] * a[5]; b[4] = a[1] * a[7] - a[3] * a[5]; b[5] = a[2] * a[7] - a[3] * a[6];
      b[6] = a[8] * a[13] - a[9] * a[12]; b[7] = a[8] * a[14] - a[10] * a[12]; b[8] = a[8] * a[15] - a[11] * a[12]; b[9] = a[9] * a[14] - a[10] * a[13]; b[10] = a[9] * a[15] - a[11] * a[13]; b[11] = a[10] * a[15] - a[11] * a[14];
      const d = 1 / (b[0] * b[11] - b[1] * b[10] + b[2] * b[9] + b[3] * b[8] - b[4] * b[7] + b[5] * b[6]);
      o[0] = (a[5] * b[11] - a[6] * b[10] + a[7] * b[9]) * d; o[1] = (a[2] * b[10] - a[1] * b[11] - a[3] * b[9]) * d; o[2] = (a[13] * b[5] - a[14] * b[4] + a[15] * b[3]) * d; o[3] = (a[10] * b[4] - a[9] * b[5] - a[11] * b[3]) * d;
      o[4] = (a[6] * b[8] - a[4] * b[11] - a[7] * b[7]) * d; o[5] = (a[0] * b[11] - a[2] * b[8] + a[3] * b[7]) * d; o[6] = (a[14] * b[2] - a[12] * b[5] - a[15] * b[1]) * d; o[7] = (a[8] * b[5] - a[10] * b[2] + a[11] * b[1]) * d;
      o[8] = (a[4] * b[10] - a[5] * b[8] + a[7] * b[6]) * d; o[9] = (a[1] * b[8] - a[0] * b[10] - a[3] * b[6]) * d; o[10] = (a[12] * b[4] - a[13] * b[2] + a[15] * b[0]) * d; o[11] = (a[9] * b[2] - a[8] * b[4] - a[11] * b[0]) * d;
      o[12] = (a[5] * b[7] - a[4] * b[9] - a[6] * b[6]) * d; o[13] = (a[0] * b[9] - a[1] * b[7] + a[2] * b[6]) * d; o[14] = (a[13] * b[1] - a[12] * b[3] - a[14] * b[0]) * d; o[15] = (a[8] * b[3] - a[9] * b[1] + a[10] * b[0]) * d;
      return o;
    },
  };
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const norm = (a) => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
  const rgb = (h) => (Array.isArray(h) ? h : [(h >> 16) & 255, (h >> 8) & 255, h & 255]);

  /* ---------------- mesh builder ---------------- */
  // surface kinds, kept in the colour's alpha
  const KIND = { flat: 0, sway: 60, glow: 130, neon: 190, paint: 255 };
  const ICO = (() => {
    const t = 1.618, v = [[-1, t, 0], [1, t, 0], [-1, -t, 0], [1, -t, 0], [0, -1, t], [0, 1, t], [0, -1, -t], [0, 1, -t], [t, 0, -1], [t, 0, 1], [-t, 0, -1], [-t, 0, 1]].map(norm);
    const f = [[0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11], [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8], [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9], [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1]];
    return { v, f };
  })();
  class Build {
    constructor(seed = 1) { this.p = []; this.n = []; this.c = []; this.m = [[1, 0, 0, 0, 0, 1, 0, 0]]; this.r = HO.rng(seed); this.jit = 0.05; }
    /** Everything built inside fn is moved, turned (yaw) and scaled. */
    at(x, y, z, yaw, s, fn) {
      if (typeof yaw === 'function') { fn = yaw; yaw = 0; s = 1; } else if (typeof s === 'function') { fn = s; s = 1; }
      const [c0, s0, x0, y0, z0, k0] = this.m[this.m.length - 1], c = Math.cos(yaw), sn = Math.sin(yaw);
      this.m.push([c0 * c - s0 * sn, s0 * c + c0 * sn, x0 + k0 * (c0 * x + s0 * z), y0 + k0 * y, z0 + k0 * (-s0 * x + c0 * z), k0 * s]);
      fn(this); this.m.pop(); return this;
    }
    pt(a) { const [c, s, x, y, z, k] = this.m[this.m.length - 1]; return [x + k * (c * a[0] + s * a[2]), y + k * a[1], z + k * (-s * a[0] + c * a[2])]; }
    /** One paper facet. It is turned to face away from `inside` when given. */
    tri(a, b, c, col, kind = 0, inside) {
      let A = this.pt(a), B = this.pt(b), C = this.pt(c), n = norm(cross(sub(B, A), sub(C, A)));
      if (inside) { const I = this.pt(inside); if (dot(n, sub(A, I)) < 0) { const t = B; B = C; C = t; n = [-n[0], -n[1], -n[2]]; } }
      const j = 1 + (this.r.next() - 0.5) * 2 * this.jit, q = rgb(col);
      for (const v of [A, B, C]) { this.p.push(v[0], v[1], v[2]); this.n.push(n[0], n[1], n[2]); this.c.push(Math.min(255, q[0] * j), Math.min(255, q[1] * j), Math.min(255, q[2] * j), kind); }
      return this;
    }
    quad(a, b, c, d, col, kind, inside) { return this.tri(a, b, c, col, kind, inside).tri(a, c, d, col, kind, inside); }
    /** Box standing on y. o: {top:[sx,sz] taper, kind, topCol, dx (lean of the top)} */
    box(x, y, z, w, h, d, col, o = {}) {
      const a = w / 2, b = d / 2, [tx, tz] = o.top || [1, 1], X = o.dx || 0, Y = y + h, k = o.kind || 0, i = [x + X / 2, y + h / 2, z];
      const v = [[x - a, y, z - b], [x + a, y, z - b], [x + a, y, z + b], [x - a, y, z + b], [x + X - a * tx, Y, z - b * tz], [x + X + a * tx, Y, z - b * tz], [x + X + a * tx, Y, z + b * tz], [x + X - a * tx, Y, z + b * tz]];
      this.quad(v[4], v[5], v[6], v[7], o.topCol || col, k, i); this.quad(v[3], v[2], v[6], v[7], col, k, i); this.quad(v[0], v[1], v[5], v[4], col, k, i);
      this.quad(v[0], v[3], v[7], v[4], col, k, i); this.quad(v[1], v[2], v[6], v[5], col, k, i);
      if (o.under) this.quad(v[0], v[1], v[2], v[3], col, k, i);
      return this;
    }
    cyl(x, y, z, r0, r1, h, n, col, o = {}) {
      const i = [x, y + h / 2, z], k = o.kind || 0, off = o.rot || 0;
      for (let s = 0; s < n; s++) {
        const a = off + s / n * Math.PI * 2, b = off + (s + 1) / n * Math.PI * 2;
        const p = [x + Math.cos(a) * r0, y, z + Math.sin(a) * r0], q = [x + Math.cos(b) * r0, y, z + Math.sin(b) * r0], P = [x + Math.cos(a) * r1, y + h, z + Math.sin(a) * r1], Q = [x + Math.cos(b) * r1, y + h, z + Math.sin(b) * r1];
        if (r1 > 0.001) { this.quad(p, q, Q, P, col, k, i); this.tri([x, y + h, z], P, Q, o.topCol || col, k, i); } else this.tri(p, q, P, col, k, i);
      }
      return this;
    }
    /** Cylinder lying along x (dir 'x') or z. */
    log(x, y, z, r, len, n, col, end, axis = 'x', kind = 0) {
      const P = (a, l) => (axis === 'x' ? [x + l, y + Math.sin(a) * r, z + Math.cos(a) * r] : [x + Math.cos(a) * r, y + Math.sin(a) * r, z + l]), i = [x, y, z], h = len / 2;
      for (let s = 0; s < n; s++) {
        const a = (s + 0.5) / n * Math.PI * 2, b = (s + 1.5) / n * Math.PI * 2;
        this.quad(P(a, -h), P(b, -h), P(b, h), P(a, h), col, kind, i);
        for (const e of [-h, h]) this.tri(axis === 'x' ? [x + e, y, z] : [x, y, z + e], P(a, e), P(b, e), end || col, kind, i);
      }
      return this;
    }
    /** Gable roof. The ridge runs along x, or along z with axis 'z'. */
    gable(x, y, z, w, h, d, col, axis = 'x', end) {
      const a = w / 2, b = d / 2, i = [x, y + h * 0.3, z], e = end || col;
      if (axis === 'x') { const l = [x - a, y + h, z], r = [x + a, y + h, z]; this.quad([x - a, y, z + b], [x + a, y, z + b], r, l, col, 0, i); this.quad([x - a, y, z - b], [x + a, y, z - b], r, l, col, 0, i); this.tri([x - a, y, z - b], [x - a, y, z + b], l, e, 0, i); this.tri([x + a, y, z - b], [x + a, y, z + b], r, e, 0, i); }
      else { const l = [x, y + h, z - b], r = [x, y + h, z + b]; this.quad([x - a, y, z - b], [x - a, y, z + b], r, l, col, 0, i); this.quad([x + a, y, z - b], [x + a, y, z + b], r, l, col, 0, i); this.tri([x - a, y, z + b], [x + a, y, z + b], r, e, 0, i); this.tri([x - a, y, z - b], [x + a, y, z - b], l, e, 0, i); }
      return this;
    }
    /** Crumpled paper ball: trees, rocks, bushes, clouds. */
    blob(x, y, z, rx, ry, rz, col, o = {}) {
      const w = o.rough === undefined ? 0.18 : o.rough, v = ICO.v.map((p) => { const k = 1 + (this.r.next() - 0.5) * 2 * w; return [x + p[0] * rx * k, y + p[1] * ry * k, z + p[2] * rz * k]; });
      for (const f of ICO.f) this.tri(v[f[0]], v[f[1]], v[f[2]], col, o.kind || 0, [x, y, z]);
      return this;
    }
    /** Convex shell around some points: how the frogs are folded. */
    hull(pts, col, kind = 0, shade) {
      const n = pts.length, mid = [0, 1, 2].map((k) => pts.reduce((s, p) => s + p[k], 0) / n);
      const q = pts.map((p, i) => [p[0] + ((i * 37) % 11) * 1e-4, p[1] + ((i * 53) % 13) * 1e-4, p[2] + ((i * 71) % 7) * 1e-4]);
      for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) for (let c = b + 1; c < n; c++) {
        const m = cross(sub(q[b], q[a]), sub(q[c], q[a])); let s = 0, ok = true;
        for (let d = 0; d < n && ok; d++) if (d !== a && d !== b && d !== c) { const t = dot(m, sub(q[d], q[a])); if (s === 0) s = Math.sign(t); else if (t * s < 0) ok = false; }
        if (ok) { let cc = col; if (shade) { const nn = norm(m), y = Math.abs(nn[1]) * (dot(nn, sub(q[a], mid)) * nn[1] > 0 ? 1 : -1); cc = shade(y, [(q[a][0] + q[b][0] + q[c][0]) / 3, (q[a][1] + q[b][1] + q[c][1]) / 3, (q[a][2] + q[b][2] + q[c][2]) / 3]); } this.tri(q[a], q[b], q[c], cc, kind, mid); }
      }
      return this;
    }
  }

  /* ---------------- shaders ---------------- */
  const COMMON = `
uniform vec3 uCam, uSun, uSunCol, uSky, uGround, uFog; uniform vec4 uFogR; uniform float uT, uGlow;
uniform vec4 uLamp; uniform vec3 uLampCol; uniform vec4 uBeam; uniform vec4 uBeamP; uniform highp sampler2DShadow uShadow; uniform float uShadowOn;
vec3 lin(vec3 c){return c*c*(c*.305+.682)+c*.0125;}
vec3 tone(vec3 c){c*=.62; c=c*(2.2*c+.12)/(c*(2.05*c+.62)+.13); c=max(vec3(0.),mix(vec3(dot(c,vec3(.3,.59,.11))),c,1.14)); return pow(clamp(c,0.,1.),vec3(1./2.2));}
float shade(vec4 q){ if(uShadowOn<.5) return 1.; vec3 s=q.xyz*.5+.5; if(s.x<.01||s.y<.01||s.x>.99||s.y>.99||s.z>1.) return 1.; float o=0.; float e=1./2048.;
 for(int i=0;i<4;i++){ vec2 d=vec2(float(i&1)*2.-1.,float(i>>1)*2.-1.)*e*.8; o+=texture(uShadow,vec3(s.xy+d,s.z-.0012)); } return o*.25; }
vec3 extra(vec3 w, vec3 n){ vec3 l=uLamp.xyz-w; float d=length(l); vec3 o=uLampCol*uLamp.w*max(dot(n,l/d)*.5+.5,0.)/(1.+d*d*.35);
 if(uBeam.w>0.){ vec2 v=w.xz-uBeam.xz; float r=length(v); float a=dot(v/r,uBeamP.xy); o+=vec3(1.,.93,.72)*uBeam.w*smoothstep(uBeamP.z,1.,a)*exp(-r*.03);} return o; }
vec3 fog(vec3 c, vec3 w){ float d=distance(w,uCam); float f=smoothstep(uFogR.x,uFogR.y,d)*uFogR.z; return mix(c,uFog*1.5,f); }`;
  const VS = `#version 300 es
precision highp float; layout(location=0) in vec3 aP; layout(location=1) in vec3 aN; layout(location=2) in vec4 aC;
uniform mat4 uVP,uLVP,uM; uniform float uTime,uBase; out vec3 vW; flat out vec3 vN; flat out vec4 vC; out vec4 vS;
void main(){ vec4 w=uM*vec4(aP,1.); if(aC.a>.15&&aC.a<.35) w.xz+=vec2(sin(uTime*1.3+w.x*.7+w.z*.5),cos(uTime*1.1+w.x*.5))*.045*max(aP.y-.3,0.);
 vW=w.xyz; vN=normalize(mat3(uM)*aN); vC=aC; vS=uLVP*(w+vec4(vN*.03,0.)); gl_Position=uVP*w; }`;
  const FS = `#version 300 es
precision highp float; in vec3 vW; flat in vec3 vN; flat in vec4 vC; in vec4 vS; out vec4 o; uniform vec4 uTint; uniform float uBase;
${COMMON}
void main(){ vec3 n=normalize(vN); vec3 b=lin(vC.rgb); if(vC.a>.9) b*=lin(uTint.rgb);
 float nl=max(dot(n,uSun),0.); float ao=mix(.62,1.,smoothstep(-.1,.75,vW.y-uBase+max(n.y,0.)*2.));
 vec3 c=b*(mix(uGround,uSky,n.y*.5+.5)*ao+uSunCol*nl*shade(vS)+extra(vW,n));
 vec3 h=normalize(uSun+normalize(uCam-vW)); c+=uSunCol*pow(max(dot(n,h),0.),24.)*.05*nl;
 if(vC.a>.45&&vC.a<.6) c+=lin(vC.rgb)*uGlow; if(vC.a>.7&&vC.a<.8) c=lin(vC.rgb)*(1.2+uGlow*.8);
 c=mix(c,vec3(1.),uTint.a); o=vec4(tone(fog(c,vW)),1.); }`;
  const VS_SH = `#version 300 es
precision highp float; layout(location=0) in vec3 aP; uniform mat4 uLVP,uM; void main(){ gl_Position=uLVP*uM*vec4(aP,1.); }`;
  const FS_SH = `#version 300 es
precision mediump float; void main(){}`;
  const VS_W = `#version 300 es
precision highp float; layout(location=0) in vec3 aP; layout(location=1) in vec4 aF; uniform mat4 uVP,uLVP; out vec3 vW; out vec4 vF; out vec4 vS;
void main(){ vW=aP; vF=aF; vS=uLVP*vec4(aP,1.); gl_Position=uVP*vec4(aP,1.); }`;
  const FS_W = `#version 300 es
precision highp float; in vec3 vW; in vec4 vF; in vec4 vS; out vec4 o; uniform vec3 uDeep,uShallow; uniform float uIce;
${COMMON}
float hs(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
float ht(vec2 g){ float a=hs(g)*6.283; return sin(a+uT*(1.1+hs(g+7.)*.9)); }
void main(){ vec2 p=vec2(vW.x-vF.x*uT,vW.z)*1.15; // folded-paper water: a triangle grid whose corners bob
 vec2 q=vec2(p.x-p.y*.5,p.y); vec2 g=floor(q), f=fract(q); vec2 a,b,c; if(f.x+f.y<1.){a=g;b=g+vec2(1,0);c=g+vec2(0,1);} else {a=g+vec2(1,1);b=g+vec2(0,1);c=g+vec2(1,0);}
 vec3 A=vec3(a.x+a.y*.5,ht(a)*.17,a.y),B=vec3(b.x+b.y*.5,ht(b)*.17,b.y),C=vec3(c.x+c.y*.5,ht(c)*.17,c.y); vec3 n=normalize(cross(B-A,C-A)); if(n.y<0.) n=-n;
 vec3 v=normalize(uCam-vW); float sh=shade(vS); float fr=pow(1.-max(dot(n,v),0.),3.);
 float near=min(vF.y,vF.z); vec3 base=mix(uShallow,uDeep,smoothstep(0.,1.1,near));
 vec3 col=base*(uSky*.8+uSunCol*max(dot(n,uSun),0.)*(.35+.65*sh)+extra(vW,n)); col=mix(col,uSky*1.05,fr*.45);
 vec3 h=normalize(uSun+v); col+=uSunCol*pow(max(dot(n,h),0.),60.)*.9*sh;
 float w=.09+.05*sin(vW.x*2.3+uT*1.7)+.03*sin(vW.x*5.1-uT*2.3); float foam=1.-smoothstep(w,w+.05,near); foam=max(foam,(1.-smoothstep(.015,.03,abs(near-w-.13-.05*sin(uT+vW.x))))*.5);
 float st=step(.965,hs(floor(vec2((vW.x-vF.x*uT*1.0)*.9,vW.z*5.)))); foam=max(foam,st*.35*step(.05,abs(vF.x)));
 col=mix(col,(uSky+uSunCol*.6*sh)*.95,foam*.85); o=vec4(tone(fog(col,vW)),1.); }`;
  const VS_SKY = `#version 300 es
precision highp float; out vec2 vP; void main(){ vP=vec2((gl_VertexID<<1)&2,gl_VertexID&2)*2.-1.; gl_Position=vec4(vP,.9999,1.); }`;
  const FS_SKY = `#version 300 es
precision highp float; in vec2 vP; out vec4 o; uniform mat4 uIVP; uniform vec3 uTop,uHor; uniform float uStars; ${COMMON}
float hs(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
void main(){ vec4 a=uIVP*vec4(vP,1.,1.); vec3 d=normalize(a.xyz/a.w-uCam); float y=d.y; vec3 c=mix(uHor,uTop,smoothstep(-.02,.34,y))*1.5;
 float az=atan(d.x,-d.z); vec2 g=vec2(az*9.,y*16.); vec2 q=vec2(g.x-g.y*.5,g.y),i=floor(q),f=fract(q); c*=1.+(hs(i+(f.x+f.y<1.?0.:9.))-.5)*.05; // faint folds
 float s=max(dot(d,uSun),0.); c+=uSunCol*(smoothstep(.9985,.999,s)*.9+pow(s,40.)*.12);
 if(uStars>0.){ vec2 u=vec2(az*60.,y*90.); vec2 k=floor(u); float r=hs(k); if(r>.985&&y>0.){ float m=length(fract(u)-.5); c+=uStars*smoothstep(.28,0.,m)*(.6+.4*sin(uT*2.+r*900.)); } }
 o=vec4(tone(c),1.); }`;
  const VS_P = `#version 300 es
precision highp float; layout(location=0) in vec2 aQ; layout(location=1) in vec4 aPS; layout(location=2) in vec4 aCol; layout(location=3) in vec4 aX; uniform mat4 uVP; uniform vec3 uR,uU; out vec2 vQ; out vec4 vCol; flat out float vK;
void main(){ float c=cos(aX.x),s=sin(aX.x); vec2 q=mat2(c,s,-s,c)*(aQ*vec2(1.,aX.z)); vec3 w=aPS.xyz; if(aX.y>2.5) w+=vec3(q.x,0.,q.y)*aPS.w; else w+=(uR*q.x+uU*q.y)*aPS.w; vQ=aQ; vCol=aCol; vK=aX.y; gl_Position=uVP*vec4(w,1.); }`;
  const FS_P = `#version 300 es
precision highp float; in vec2 vQ; in vec4 vCol; flat in float vK; out vec4 o; // colour is premultiplied; alpha 0 adds light
void main(){ float r=length(vQ); float a=1.; if(vK<.5){ if(vQ.x+vQ.y>.2) discard; } else if(vK<1.5||vK>2.5){ a=smoothstep(1.,.0,r); a*=a; } else { if(r>1.) discard; } o=vCol*a; }`;
  const VS_T = `#version 300 es
precision highp float; layout(location=0) in vec3 aP; layout(location=1) in vec2 aUV; layout(location=2) in vec4 aN; uniform mat4 uVP,uLVP; out vec2 vUV; out vec3 vW; out vec4 vN; out vec4 vS;
void main(){ vUV=aUV; vW=aP; vN=aN; vS=uLVP*vec4(aP+aN.xyz*.03,1.); gl_Position=uVP*vec4(aP,1.); }`;
  const FS_T = `#version 300 es
precision highp float; in vec2 vUV; in vec3 vW; in vec4 vN; in vec4 vS; out vec4 o; uniform sampler2D uTex; ${COMMON}
void main(){ vec4 t=texture(uTex,vUV); if(t.a<.4) discard; vec3 b=lin(t.rgb/max(t.a,.01)); vec3 n=vN.xyz; vec3 c=b*(mix(uGround,uSky,n.y*.5+.5)+uSunCol*max(dot(n,uSun),0.)*shade(vS)+extra(vW,n))+b*uGlow*vN.w; o=vec4(tone(fog(c,vW)),1.); }`;

  /* ---------------- renderer ---------------- */
  function create(canvas) {
    const gl = canvas.getContext('webgl2', { antialias: true, alpha: false, powerPreference: 'high-performance' });
    if (!gl) return null;
    const compile = (vs, fs) => {
      const p = gl.createProgram();
      for (const [t, src] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) { const s = gl.createShader(t); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error('shader: ' + gl.getShaderInfoLog(s)); gl.attachShader(p, s); }
      gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS) && !gl.isContextLost()) throw new Error('link: ' + gl.getProgramInfoLog(p));
      const u = {}, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS) || 0;
      for (let i = 0; i < n; i++) { const a = gl.getActiveUniform(p, i); u[a.name] = gl.getUniformLocation(p, a.name); }
      return { p, u };
    };
    const P = { main: compile(VS, FS), shadow: compile(VS_SH, FS_SH), water: compile(VS_W, FS_W), sky: compile(VS_SKY, FS_SKY), part: compile(VS_P, FS_P), text: compile(VS_T, FS_T) };

    const SM = 2048, depth = gl.createTexture(), fbo = gl.createFramebuffer();
    gl.bindTexture(gl.TEXTURE_2D, depth); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.DEPTH_COMPONENT24, SM, SM);
    for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE], [gl.TEXTURE_COMPARE_FUNC, gl.LEQUAL], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
    gl.bindFramebuffer(gl.FRAMEBUFFER, fbo); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, depth, 0); gl.drawBuffers([gl.NONE]); gl.readBuffer(gl.NONE); gl.bindFramebuffer(gl.FRAMEBUFFER, null);

    const buffer = (data, loc, size, type = gl.FLOAT, nrm = false) => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, size, type, nrm, 0, 0); return b; };
    /** Upload a Build. */
    function mesh(b) {
      const vao = gl.createVertexArray(); gl.bindVertexArray(vao);
      const bufs = [buffer(new Float32Array(b.p), 0, 3), buffer(new Float32Array(b.n), 1, 3), buffer(new Uint8Array(b.c), 2, 4, gl.UNSIGNED_BYTE, true)];
      gl.bindVertexArray(null); return { vao, n: b.p.length / 3, bufs };
    }
    function free(m) { if (!m) return; for (const b of m.bufs) gl.deleteBuffer(b); gl.deleteVertexArray(m.vao); if (m.tex) gl.deleteTexture(m.tex); }
    /** strips: [{z0, z1, y, flow, open0, open1}] water rows; z0 is the south edge. open = more water that side. */
    function waterMesh(strips) {
      const p = [], f = [];
      for (const s of strips) {
        const X = s.x || 60, S = s.open0 ? 9 : 0, N = s.open1 ? 9 : 0, d = s.z0 - s.z1;
        const v = (x, z, a, b) => { p.push(x, s.y, z); f.push(s.flow, a, b, 0); };
        const q = [[-X, s.z0, S, N + d], [X, s.z0, S, N + d], [X, s.z1, S + d, N], [-X, s.z1, S + d, N]];
        for (const i of [0, 1, 2, 0, 2, 3]) v(...q[i]);
      }
      const vao = gl.createVertexArray(); gl.bindVertexArray(vao); const bufs = [buffer(new Float32Array(p), 0, 3), buffer(new Float32Array(f), 1, 4)]; gl.bindVertexArray(null);
      return { vao, n: p.length / 3, bufs };
    }
    /** signs: [{text, x,y,z, w,h, yaw, bg, fg, font, glow, round}]: words painted on a canvas, then put in the world. */
    function signMesh(signs) {
      if (!signs.length) return null;
      const c = document.createElement('canvas'), S = 1024, rows = signs.length > 8 ? 16 : 8, H = S / rows; c.width = c.height = S; const x = c.getContext('2d');
      const p = [], uv = [], n = [];
      signs.slice(0, rows * 2).forEach((s, i) => {
        const cx = (i % 2) * S / 2, cy = Math.floor(i / 2) * H, W = S / 2, k = Math.min((W - 4) / s.w, (H - 4) / s.h), w = s.w * k, h = s.h * k;
        x.save(); x.translate(cx + 2, cy + 2); x.beginPath(); if (s.round && x.roundRect) x.roundRect(0, 0, w, h, h * 0.16); else x.rect(0, 0, w, h); x.clip();
        if (s.bg) { x.fillStyle = s.bg; x.fillRect(0, 0, w, h); if (s.border) { x.strokeStyle = s.fg; x.lineWidth = h * 0.05; x.beginPath(); if (x.roundRect) x.roundRect(h * 0.05, h * 0.05, w - h * 0.1, h * 0.9, h * 0.12); else x.rect(h * 0.05, h * 0.05, w - h * 0.1, h * 0.9); x.stroke(); } }
        const lines = s.text.split('\n'); x.fillStyle = s.fg || '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle'; let fs = h / lines.length * 0.72;
        const font = (q) => { x.font = `${s.font || '800'} ${q}px "Lilita One", Nunito, "Arial Rounded MT Bold", Arial, sans-serif`; }; font(fs);
        const wide = Math.max(...lines.map((l) => x.measureText(l).width)); if (wide > w * 0.88) { fs *= w * 0.88 / wide; font(fs); }
        lines.forEach((l, j) => x.fillText(l, w / 2, h * (j + 0.53) / lines.length)); x.restore();
        const u0 = (cx + 2) / S, v0 = (cy + 2) / S, u1 = (cx + 2 + w) / S, v1 = (cy + 2 + h) / S, a = s.yaw || 0, C = Math.cos(a), Q = Math.sin(a), hw = s.w / 2;
        const L = [s.x - C * hw, s.z + Q * hw], R = [s.x + C * hw, s.z - Q * hw], q = [[L, s.y, u0, v1], [R, s.y, u1, v1], [R, s.y + s.h, u1, v0], [L, s.y + s.h, u0, v0]];
        for (const j of [0, 1, 2, 0, 2, 3]) { p.push(q[j][0][0], q[j][1], q[j][0][1]); uv.push(q[j][2], q[j][3]); n.push(Q, 0, C, s.glow || 0); }
      });
      const vao = gl.createVertexArray(); gl.bindVertexArray(vao); const bufs = [buffer(new Float32Array(p), 0, 3), buffer(new Float32Array(uv), 1, 2), buffer(new Float32Array(n), 2, 4)]; gl.bindVertexArray(null);
      const tex = gl.createTexture(); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, tex); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
      gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.activeTexture(gl.TEXTURE0);
      return { vao, n: p.length / 3, bufs, tex };
    }

    // particles: x y z size | r g b a (premultiplied) | rotation shape stretch 0
    const MAXP = 1600, pd = new Float32Array(MAXP * 12), pvao = gl.createVertexArray(), pbuf = gl.createBuffer(); let pn = 0;
    gl.bindVertexArray(pvao); buffer(new Float32Array([-1, -1, 1, -1, 1, 1, -1, -1, 1, 1, -1, 1]), 0, 2);
    gl.bindBuffer(gl.ARRAY_BUFFER, pbuf); gl.bufferData(gl.ARRAY_BUFFER, pd.byteLength, gl.DYNAMIC_DRAW);
    for (let i = 0; i < 3; i++) { gl.enableVertexAttribArray(i + 1); gl.vertexAttribPointer(i + 1, 4, gl.FLOAT, false, 48, i * 16); gl.vertexAttribDivisor(i + 1, 1); }
    gl.bindVertexArray(null);
    const emptyVao = gl.createVertexArray();

    let list = [];
    const IDENT = M4.model(0, 0, 0, 0, 1, 1, 1, 0, 0), NOTINT = [1, 1, 1, 0];
    const stats = { draws: 0, tris: 0 };
    const gfx = {
      gl, mesh, free, waterMesh, signMesh, stats, shadows: true,
      /** Queue a mesh for this frame. o: {yaw, s, sx, sy, sz, pitch, roll, tint:[r,g,b], flash, shadow:false, base} */
      draw(m, x, y, z, o = {}) {
        const s = o.s === undefined ? 1 : o.s, t = o.tint;
        list.push({ m, M: M4.model(x, y, z, o.yaw || 0, s * (o.sx || 1), s * (o.sy || 1), s * (o.sz || 1), o.pitch || 0, o.roll || 0), t: t || o.flash ? [t ? t[0] : 1, t ? t[1] : 1, t ? t[2] : 1, o.flash || 0] : NOTINT, sh: o.shadow !== false, base: o.base || 0 });
      },
      fixed(m, base = 0, shadow = true) { list.push({ m, M: IDENT, t: NOTINT, sh: shadow, base }); },
      /** shape 0 paper triangle, 1 soft glow, 2 disc, 3 soft glow lying on the ground. alpha 0 adds light. */
      particle(x, y, z, size, r, g, b, a, rot = 0, shape = 0, stretch = 1) { if (pn >= MAXP) return; pd.set([x, y, z, size, r, g, b, a, rot, shape, stretch, 0], pn++ * 12); },
      /** cam {eye, at, fovy}; env from sky presets; scene {water, signs} */
      render(cam, env, scene, t) {
        const W = canvas.width, H = canvas.height, vp = M4.mul(M4.persp(cam.fovy, W / H, 0.5, 260), M4.look(cam.eye, cam.at));
        const S = cam.shadow || 24, sd = env.sun, c = cam.at, le = [c[0] + sd[0] * 60, c[1] + sd[1] * 60, c[2] + sd[2] * 60];
        let lvp = M4.mul(M4.ortho(S, 5, 130), M4.look(le, c)); // snap to whole texels so shadows do not shimmer
        const ox = lvp[12] * SM / 2, oy = lvp[13] * SM / 2; lvp[12] += (Math.round(ox) - ox) * 2 / SM; lvp[13] += (Math.round(oy) - oy) * 2 / SM;
        stats.draws = 0; stats.tris = 0;
        gl.enable(gl.DEPTH_TEST); gl.enable(gl.CULL_FACE); gl.disable(gl.BLEND); gl.depthMask(true); gl.activeTexture(gl.TEXTURE0);
        if (gfx.shadows) {
          gl.bindTexture(gl.TEXTURE_2D, null); gl.bindFramebuffer(gl.FRAMEBUFFER, fbo); gl.viewport(0, 0, SM, SM); gl.clear(gl.DEPTH_BUFFER_BIT); gl.useProgram(P.shadow.p); gl.uniformMatrix4fv(P.shadow.u.uLVP, false, lvp);
          gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(2, 4);
          for (const d of list) if (d.sh) { gl.uniformMatrix4fv(P.shadow.u.uM, false, d.M); gl.bindVertexArray(d.m.vao); gl.drawArrays(gl.TRIANGLES, 0, d.m.n); }
          gl.disable(gl.POLYGON_OFFSET_FILL); gl.bindFramebuffer(gl.FRAMEBUFFER, null);
        }
        gl.bindTexture(gl.TEXTURE_2D, depth); gl.viewport(0, 0, W, H); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
        const common = (q) => {
          const u = q.u; gl.useProgram(q.p); gl.uniformMatrix4fv(u.uVP || null, false, vp); gl.uniformMatrix4fv(u.uLVP || null, false, lvp);
          gl.uniform3fv(u.uCam || null, cam.eye); gl.uniform3fv(u.uSun || null, env.sun); gl.uniform3fv(u.uSunCol || null, env.sunCol); gl.uniform3fv(u.uSky || null, env.amb); gl.uniform3fv(u.uGround || null, env.gnd);
          gl.uniform3fv(u.uFog || null, env.hor); gl.uniform4f(u.uFogR || null, env.fog[0] * (cam.far || 1), env.fog[1] * (cam.far || 1), env.fog[2], 0); gl.uniform1f(u.uT || null, t); gl.uniform1f(u.uGlow || null, env.glow);
          gl.uniform4fv(u.uLamp || null, scene.lamp || [0, 0, 0, 0]); gl.uniform3fv(u.uLampCol || null, env.lampCol || [1, 0.8, 0.5]);
          const b = scene.beam; gl.uniform4f(u.uBeam || null, b ? b.x : 0, 0, b ? b.z : 0, b ? b.s : 0); gl.uniform4f(u.uBeamP || null, b ? Math.sin(b.a) : 0, b ? Math.cos(b.a) : 1, 0.985, 0);
          gl.uniform1i(u.uShadow || null, 0); gl.uniform1f(u.uShadowOn || null, gfx.shadows ? 1 : 0);
        };
        common(P.main); gl.uniform1f(P.main.u.uTime, t);
        for (const d of list) { gl.uniformMatrix4fv(P.main.u.uM, false, d.M); gl.uniform4fv(P.main.u.uTint, d.t); gl.uniform1f(P.main.u.uBase, d.base); gl.bindVertexArray(d.m.vao); gl.drawArrays(gl.TRIANGLES, 0, d.m.n); stats.draws++; stats.tris += d.m.n / 3; }
        gl.disable(gl.CULL_FACE);
        if (scene.water) { common(P.water); gl.uniform3fv(P.water.u.uDeep, env.deep); gl.uniform3fv(P.water.u.uShallow, env.shallow); gl.bindVertexArray(scene.water.vao); gl.drawArrays(gl.TRIANGLES, 0, scene.water.n); }
        if (scene.signs) { common(P.text); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, scene.signs.tex); gl.activeTexture(gl.TEXTURE0); gl.uniform1i(P.text.u.uTex, 1); gl.bindVertexArray(scene.signs.vao); gl.drawArrays(gl.TRIANGLES, 0, scene.signs.n); }
        common(P.sky); gl.depthFunc(gl.LEQUAL); gl.uniformMatrix4fv(P.sky.u.uIVP, false, M4.inv(vp)); gl.uniform3fv(P.sky.u.uTop, env.top); gl.uniform3fv(P.sky.u.uHor, env.hor); gl.uniform1f(P.sky.u.uStars, env.stars || 0); gl.bindVertexArray(emptyVao); gl.drawArrays(gl.TRIANGLES, 0, 3);
        if (pn) {
          const v = M4.look(cam.eye, cam.at); gl.useProgram(P.part.p); gl.uniformMatrix4fv(P.part.u.uVP, false, vp); gl.uniform3f(P.part.u.uR, v[0], v[4], v[8]); gl.uniform3f(P.part.u.uU, v[1], v[5], v[9]);
          gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false);
          gl.bindVertexArray(pvao); gl.bindBuffer(gl.ARRAY_BUFFER, pbuf); gl.bufferSubData(gl.ARRAY_BUFFER, 0, pd.subarray(0, pn * 12)); gl.drawArraysInstanced(gl.TRIANGLES, 0, 6, pn); gl.depthMask(true); gl.disable(gl.BLEND);
        }
        gl.bindVertexArray(null); list = []; pn = 0; gfx.vp = vp;
      },
      /** World point to 0..1 screen position (y down), or null if behind. */
      project(x, y, z) { const m = gfx.vp; if (!m) return null; const w = m[3] * x + m[7] * y + m[11] * z + m[15]; if (w <= 0) return null; return [(m[0] * x + m[4] * y + m[8] * z + m[12]) / w * 0.5 + 0.5, 0.5 - (m[1] * x + m[5] * y + m[9] * z + m[13]) / w * 0.5]; },
    };
    return gfx;
  }
  HO.GL = { create, Build, KIND, M4, norm };
})(window.HO);
