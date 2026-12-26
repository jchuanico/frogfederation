/* War of the Warts: the programs that run on the graphics chip. gl.js puts them together.
 * FX 0 is one plain pass. From FX 1 the scene is drawn with real light values, then finished in steps. */
'use strict';
(function (WW) {
  const HEAD = `#version 300 es
precision highp float; precision highp int; precision highp sampler3D; precision highp sampler2DShadow;
`;
  const COMMON = `
uniform vec3 uEye, uRight, uUp, uFwd; uniform vec2 uTan, uNF; uniform float uTime;
uniform vec3 uSunDir, uSun, uZenith, uHorizon, uGround, uFog; uniform vec4 uAir; // fog per metre, fog floor height, how fast it thins with height, wetness
uniform sampler3D uN;
vec4 nz(vec3 p){ vec4 t = texture(uN, p); return vec4(t.xyz * 2. - 1., t.w); }
float h11(float p){ p = fract(p * .1031); p *= p + 33.33; return fract(p * (p + p)); }
float h21(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
vec3 h32(vec2 p){ vec3 q = fract(vec3(p.xyx) * vec3(.1031, .1030, .0973)); q += dot(q, q.yxz + 33.33); return fract((q.xxy + q.yzz) * q.zyx); }
vec3 air(vec3 d){ // sky without clouds: also used for reflections
  float y = d.y; vec3 c = y > 0. ? mix(uHorizon, uZenith, 1. - pow(1. - min(y, 1.), 2.6)) : mix(uHorizon * .7, uGround, 1. - exp(y * 7.));
  float s = max(dot(d, uSunDir), 0.); return c + uSun * (.05 * pow(s, 6.) + .12 * pow(s, 60.)); }
float fogAt(vec3 p, float dist){ float h = max(0., (p.y + uEye.y) * .5 - uAir.y); return 1. - exp(-dist * uAir.x * exp(-h * uAir.z)); }
`;
  /* vertices of solid things: aBone and aWei bend creatures at their joints */
  const VERT = (skin, shadow) => `${HEAD}
layout(location=0) in vec3 aPos; layout(location=1) in vec4 aNor; layout(location=2) in vec4 aCol; layout(location=3) in vec4 aMat;
${skin ? 'layout(location=4) in uvec4 aBone; layout(location=5) in vec4 aWei; uniform highp sampler2D uBones;' : ''}
layout(location=6) in vec4 i0; layout(location=7) in vec4 i1; layout(location=8) in vec4 i2; layout(location=9) in vec4 iTint; layout(location=10) in vec4 iFx;
uniform mat4 uVP;
${shadow ? '' : 'out vec3 vW, vN, vO; flat out vec4 vTint, vFx; out vec4 vCol, vMat; flat out float vId;'}
${skin ? `vec4 row(int b, int r){ int k = int(iFx.x) + b * 3 + r; return texelFetch(uBones, ivec2(k & 255, k >> 8), 0); }` : ''}
void main(){
  vec4 p = vec4(aPos, 1.); vec3 n = aNor.xyz;
  ${skin ? `vec4 a = vec4(0.), b = vec4(0.), c = vec4(0.); for (int i = 0; i < 4; i++) { float w = aWei[i]; if (w <= 0.) continue; int j = int(aBone[i]); a += row(j, 0) * w; b += row(j, 1) * w; c += row(j, 2) * w; }
  p = vec4(dot(a, p), dot(b, p), dot(c, p), 1.); n = vec3(dot(a.xyz, n), dot(b.xyz, n), dot(c.xyz, n));` : ''}
  vec3 w = vec3(dot(i0, p), dot(i1, p), dot(i2, p));
  ${shadow ? '' : `vW = w; vec3 sq = vec3(dot(vec3(i0.x, i1.x, i2.x), vec3(i0.x, i1.x, i2.x)), dot(vec3(i0.y, i1.y, i2.y), vec3(i0.y, i1.y, i2.y)), dot(vec3(i0.z, i1.z, i2.z), vec3(i0.z, i1.z, i2.z))); n /= max(sq, 1e-6);
  vN = vec3(dot(i0.xyz, n), dot(i1.xyz, n), dot(i2.xyz, n)); vO = aPos * sqrt(sq); vCol = aCol; vMat = vec4(aMat.x * 255., aMat.yzw); vTint = iTint; vFx = iFx; vId = fract(i0.w * .137 + i2.w * .317 + iFx.w);`}
  gl_Position = uVP * vec4(w, 1.);
}`;

  /* what every material looks like */
  const SURFACE = `
in vec3 vW, vN, vO; flat in vec4 vTint, vFx; in vec4 vCol, vMat; flat in float vId;
struct Surf { vec3 a, n, e; float r, m, ao, wet, soft; };
/** A wall with windows; behind the glass there are rooms with real depth. */
void wall(inout Surf s, vec3 V, bool glassy){
  vec3 N = s.n; if (abs(N.y) > .6) { s.a *= .5 + .3 * nz(vW * .11).w; s.r = .8; return; }
  vec3 T = normalize(vec3(N.z, 0., -N.x)); float u = dot(vW, T), v = vW.y - uAir.y; bool shop = v < 4.2 && !glassy;
  vec2 size = glassy ? vec2(1.7, 3.4) : shop ? vec2(4.4, 4.2) : vec2(2.7, 3.5), q = vec2(u, shop ? v : v - (glassy ? 0. : 4.2)) / size, id = floor(q), f = fract(q);
  vec2 lo = glassy ? vec2(.035, .05) : shop ? vec2(.07, .1) : vec2(.24, .2), hi = glassy ? vec2(.965, .95) : shop ? vec2(.93, .74) : vec2(.76, .82), e = fwidth(q) * .7 + .004;
  vec2 g = smoothstep(lo - e, lo + e, f) * (1. - smoothstep(hi - e, hi + e, f)); float win = g.x * g.y * smoothstep(40., 1.5, max(fwidth(q).x, fwidth(q).y) * 60.);
  vec4 grime = nz(vW * vec3(.13, .05, .13)); vec2 br = vec2(u / .42 + step(.5, fract(v / .32)) * .5, v / .16); float mortar = glassy ? 0. : (1. - smoothstep(.0, .09, min(fract(br.x), fract(br.y)))) * smoothstep(.5, .1, fwidth(br.y));
  s.a *= (.62 + .6 * grime.w) * (1. - .4 * mortar) * (.86 + .28 * h21(floor(br)) * step(fwidth(br.y), .6)); s.r = .78 - .4 * uAir.w * grime.w; float sill = (1. - smoothstep(0., .03, abs(f.y - lo.y + .03))) * g.x; s.a = mix(s.a, vec3(.45), sill * .5);
  vec2 rim = min(f - lo, hi - f); s.ao *= mix(1., .55 + .45 * smoothstep(-.12, .0, -min(rim.x, rim.y)), 1. - win);
  if (win > .001) {
    vec3 rnd = h32(id + floor(vId * 97.)); float on = step(shop ? .45 : glassy ? .52 : .62, rnd.x);
    vec3 d = vec3(dot(-V, T), -V.y, dot(V, N)); d.z = max(d.z, .05); vec3 room = vec3(size, 3.8), o = vec3(f * size, 0.); // look into the room
    vec3 far3 = (step(0., d) * room - o) / (d + sign(d) * 1e-4); float k = min(min(far3.x, far3.y), far3.z); vec3 h = o + d * k; float depth = h.z / room.z;
    vec3 inside = mix(vec3(.55, .42, .3), h32(id + 7.).xyz, .35) * (h.y > room.y - .05 ? 1.7 : h.y < .05 ? .35 : .8); inside *= .55 + .45 * step(.2, abs(fract(h.x * .9 + rnd.y * 3.) - .5)) ; inside *= 1. - .55 * depth;
    vec3 lamp = mix(vec3(1., .72, .4), vec3(.7, .85, 1.), step(.72, rnd.y)); if (shop) lamp = mix(lamp, h32(id + 3.) * 1.4, .5);
    vec2 wf = (f - lo) / (hi - lo); float bar = 0.; if (!glassy) { vec2 bw = fwidth(wf) * .8 + (shop ? vec2(.012, .014) : vec2(.03, .022)); vec2 bx = abs(shop ? vec2(fract(wf.x * 3. + .5) - .5, wf.y - .78) / vec2(3., 1.) : wf - vec2(.5, .52)); bar = 1. - smoothstep(0., 1., min(bx.x / bw.x, bx.y / bw.y) - .4); }
    float drape = glassy || shop ? 0. : smoothstep(.0, .03, .13 + .12 * rnd.y - min(wf.x, 1. - wf.x)); inside = mix(inside, h32(id + 11.) * (.35 + .25 * sin(wf.x * 90.)), drape * .8); inside *= .45 + .75 * smoothstep(1.1, .1, length((h.xy / room.xy - vec2(.5, .85)) * vec2(1., 1.3)));
    float blind = step(f.y, mix(hi.y, lo.y, step(.6, rnd.z) * rnd.y)); vec3 em = inside * lamp * on * blind * (shop ? 2.2 : 1.25) * (.4 + rnd.z) * vTint.a;
    win *= 1. - bar * .92; s.a = mix(s.a, vec3(.02, .03, .04), win); s.r = mix(s.r, .07, win); s.m = mix(s.m, .0, win); s.e += em * win; s.wet = max(s.wet, win * .55); s.n = normalize(mix(s.n, normalize(N + T * (h11(id.x + id.y * 7.3) - .5) * .03), win));
  }
}
Surf surface(vec3 V){
  Surf s; s.n = normalize(vN); s.a = vCol.rgb * vTint.rgb; s.a *= s.a; s.r = vMat.y; s.m = vMat.z; s.ao = vMat.w; s.wet = 0.; s.soft = 0.; int id = int(vMat.x + .5); s.e = s.a * vCol.a * vTint.a * 9.;
  float k = vFx.w; vec3 gN = s.n;
  if (id == 1 || id == 10) { // slimy skin
    vec4 a = nz(vO * .32 * k + vId), b = nz(vO * 1.15 * k), c = nz(vO * 3.6 * k); float bump = id == 10 ? 1.1 : .75;
    s.n = normalize(s.n + (a.xyz * .28 + b.xyz * .42 + c.xyz * .30) * bump); float spot = smoothstep(.56, .66, a.w * .6 + b.w * .4);
    s.a *= (.55 + .85 * b.w) * mix(vec3(1.), vec3(.42, .5, .45), spot * .75); s.r = clamp(s.r * (.55 + .9 * c.w), .12, .9); s.ao *= .55 + .55 * smoothstep(.25, .6, b.w); s.wet = .35; s.soft = 1.;
    float vein = 1. - abs(b.w * 2. - 1.); s.e *= .35 + 1.3 * smoothstep(.6, 1., vein) + .5 * a.w; if (id == 10) { s.e += s.a * vec3(1.6, .5, .3) * smoothstep(.9, 1., vein) * .35; s.a *= 1.1; }
  } else if (id == 12) { // shell
    vec4 a = nz(vO * .5 * k), b = nz(vO * 2.6 * k); s.n = normalize(s.n + a.xyz * .16 + b.xyz * .12); float f = 1. - max(dot(s.n, V), 0.); s.a = mix(s.a, s.a.zxy * 1.5 + .04, f * .7) * (.7 + .5 * a.w); s.r = .2 + .3 * b.w; s.m = .45; s.wet = .3; s.soft = .3;
  } else if (id == 2) { // plates of metal
    vec3 q = vO * 1.1, f = abs(fract(q) - .5), w = fwidth(q) * 1.2 + .012; vec3 an = abs(gN); float l = 0.; if (an.x < .7) l = max(l, 1. - smoothstep(0., w.x, .5 - f.x)); if (an.y < .7) l = max(l, 1. - smoothstep(0., w.y, .5 - f.y)); if (an.z < .7) l = max(l, 1. - smoothstep(0., w.z, .5 - f.z)); l *= .8;
    vec4 a = nz(vO * vec3(.35, 1.4, .35)), b = nz(vO * 2.3); s.a *= (.7 + .5 * a.w) * (1. - .55 * l); s.r = clamp(s.r * (.7 + .7 * b.w), .12, 1.); s.ao *= 1. - .5 * l; s.n = normalize(s.n + b.xyz * .05); s.wet = .3 * uAir.w;
  } else if (id == 3) { // street, with puddles
    vec4 a = nz(vW * .045), b = nz(vW * 1.7), c = nz(vW * .31); float pud = smoothstep(.52, .6, a.w * .72 + c.w * .28 + uAir.w * .1 - .04) * step(.01, uAir.w); s.a *= (.65 + .6 * b.w) * (.8 + .4 * c.w); s.r = mix(.82, .42, uAir.w) + .15 * b.w;
    vec3 rip = vec3(0.); if (uAir.w > .5) { vec2 p = vW.xz * 1.6, ip = floor(p); float t = uTime * 1.5 + h21(ip) * 7.; vec2 o = h32(ip + floor(t)).xy * .6 + .2; float d = length(fract(p) - o), w = fract(t); rip.xz = (fract(p) - o) / max(d, .01) * sin((d - w * .5) * 40.) * exp(-abs(d - w * .5) * 22.) * (1. - w) * .16; }
    s.n = normalize(mix(s.n + b.xyz * .22, gN + rip + nz(vec3(vW.xz * .3, uTime * .05)).xzy * .012, pud)); s.a *= mix(1., .35, pud); s.r = mix(s.r, .035, pud); s.wet = mix(uAir.w * .55, 1., pud);
  } else if (id == 4) { s.e = vec3(0.); wall(s, V, vCol.a > .5); }
  else if (id == 5) { s.a *= .25; s.r = .05; s.wet = .8; }
  else if (id == 6) { vec4 a = nz(vW * .09), b = nz(vW * .55), c = nz(vW * 2.3); s.n = normalize(s.n + a.xyz * .25 + b.xyz * .3 + c.xyz * .16); s.a *= (.5 + .5 * a.w + .5 * b.w) * (.8 + .4 * c.w); s.r = .85 - .45 * uAir.w * b.w; s.ao *= .6 + .5 * b.w; s.wet = .25 * uAir.w; }
  else if (id == 7) { vec4 a = nz(vW * .8), b = nz(vW * 2.7); s.n = normalize(s.n + a.xyz * .7 + b.xyz * .6); s.a *= .35 + 1.1 * a.w * b.w * 1.9; s.ao *= .4 + .8 * b.w; s.r = .7; s.soft = .8; }
  else if (id == 8) { float t = uTime; vec4 a = nz(vec3(vW.xz * .021 + t * .006, t * .013)), b = nz(vec3(vW.xz * .083 - t * .012, t * .03)), c = nz(vec3(vW.xz * .33 + t * .02, t * .06)); float far = 1. / (1. + length(vW - uEye) * .012);
    s.n = normalize(vec3((a.x * .5 + b.x * .45 + c.x * .3 * far) * .5, 1., (a.y * .5 + b.y * .45 + c.y * .3 * far) * .5)); float foam = smoothstep(.62, .8, a.w * .35 + b.w * .4 + c.w * .25 + vCol.a * .5); s.a = mix(s.a, vec3(.55, .62, .66), foam); s.r = mix(.05, .6, foam); s.e = vec3(0.); s.wet = 1. - foam; }
  else if (id == 9) { float t = uTime * .16; vec4 a = nz(vW * .13 + vec3(0., -t, 0.)), b = nz(vW * .5 + vec3(t, 0., t) + a.xyz * .2); float v = smoothstep(.42, .75, a.w * .5 + b.w * .5); s.n = normalize(s.n + a.xyz * .4 + b.xyz * .4); s.e *= .25 + 1.8 * v * v; s.a *= .4; s.r = .12; s.wet = .5; }
  else if (id == 13) { vec4 a = nz(vW * .03), b = nz(vW * .4), c = nz(vW * vec3(3., 1., 3.)); s.a *= (.5 + .5 * b.w + .55 * c.w) * mix(vec3(1.), vec3(1.25, .95, .6), smoothstep(.45, .7, a.w)); s.n = normalize(s.n + b.xyz * .3 + c.xyz * .4); s.r = .9 - .3 * uAir.w; s.soft = .4; s.wet = .15 * uAir.w; }
  else if (id == 14) { float t = uTime; vec3 q = vec3(vO.x * .13, vW.y * .018 + t * .42, vO.z * .13); vec4 a = nz(q), b = nz(q * vec3(4.1, 2.3, 4.1)), c = nz(q * vec3(11., 4., 11.)); float w = a.w * .4 + b.w * .35 + c.w * .25; s.a = mix(s.a, vec3(.78, .86, .9), smoothstep(.36, .62, w + vCol.a)); s.n = normalize(s.n + b.xyz * .5 + c.xyz * .4); s.r = .5; s.e = s.a * .03; s.soft = 1.; }
  else if (id == 15) { s.e *= .75 + .25 * sin(vO.y * 60.); s.e *= .85 + .15 * step(.05, h11(floor(uTime * 12.) + vId)); }
  else if (id == 11) { vec3 l = vec3(vMat.w, vMat.yz) * 2. - 1.; vec2 p = l.xy; float d = length(p), iris = smoothstep(.74, .70, d) * step(0., l.z), slit = smoothstep(.10, .06, abs(p.x) / (.16 + .84 * sqrt(max(0., 1. - p.y * p.y * 2.6)))) * step(abs(p.y), .62);
    float an = atan(p.y, p.x), ray = .25 + 1.1 * nz(vec3(cos(an) * 1.3, sin(an) * 1.3, d * .35 + vId)).w; vec3 c = s.a; s.a = mix(c * .12 + vec3(.03), c * ray, iris) * (1. - slit * iris); s.e = c * ray * iris * (1. - slit) * vCol.a * vTint.a * 2.6 * (.35 + 1.5 * smoothstep(.72, .1, d) * ray); s.e *= 1. - .5 * smoothstep(.55, .72, d); s.r = .06; s.m = 0.; s.ao = 1.; s.wet = .5; }
  else { vec4 b = nz(vO * .9); s.a *= .85 + .3 * b.w; s.r = clamp(s.r + (b.w - .5) * .2, .05, 1.); s.wet = .2 * uAir.w; }
  if (vFx.y > 0.) s.e += (vec3(.5) + s.a * 3.) * vFx.y;
  return s;
}
/** Falling apart: holes that eat through, with a bright edge. */
void dissolve(inout Surf s){ if (vFx.z <= 0.) return; float n = nz(vO * .55 * vFx.w + vId).w * .6 + nz(vO * 1.9 * vFx.w).w * .4, d = n - (.18 + vFx.z * .66); if (d < 0.) discard; s.e += (s.a * 2. + vTint.rgb * vec3(.3, 1., .25)) * smoothstep(.08, 0., d) * 14.; }
`;

  const LIT = (o) => `${HEAD}${COMMON}${SURFACE}
#define SH ${o.shadow}
#define NL ${o.lights}
uniform vec4 uLP[NL]; uniform vec3 uLC[NL]; uniform int uLN; uniform vec3 uRim; uniform vec3 uFill;
uniform vec4 uS[6]; uniform sampler2DShadow uShadow;
layout(location=0) out vec4 o0; layout(location=1) out vec4 o1;
float tap(vec3 q){ return texture(uShadow, q); }
float shade(vec3 p, vec3 n, float dist){
#if SH > 0
  for (int c = 0; c < SH; c++) { float w = float(c + 1); vec4 P = vec4(p + n * (.03 + .09 * float(c)) * 1.6, 1.); vec3 q = vec3(dot(uS[c * 3], P), dot(uS[c * 3 + 1], P), dot(uS[c * 3 + 2], P)); vec2 e = abs(q.xy - .5); if (max(e.x, e.y) > .485 || q.z > .995) continue;
    vec2 t = 1. / vec2(textureSize(uShadow, 0)); vec2 uv = vec2((q.x + float(c)) / float(SH), q.y); float z = q.z - .0009; float a = h21(gl_FragCoord.xy) * 6.283; vec2 r = vec2(cos(a), sin(a)) * 1.5;
    float s = tap(vec3(uv, z)) + tap(vec3(uv + r * t, z)) + tap(vec3(uv - r * t, z)) + tap(vec3(uv + vec2(-r.y, r.x) * t, z)) + tap(vec3(uv + vec2(r.y, -r.x) * t, z)); return s * .2; }
#endif
  return 1.; }
vec3 F(vec3 f0, float c){ return f0 + (1. - f0) * pow(1. - c, 5.); }
vec3 glint(Surf s, vec3 V, vec3 L, vec3 f0){ vec3 H = normalize(V + L); float a = max(s.r * s.r, .002), nh = max(dot(s.n, H), 0.), d = nh * nh * (a * a - 1.) + 1., nl = max(dot(s.n, L), 0.), nv = max(dot(s.n, V), .05), k = a * .5 + .03; return F(f0, max(dot(H, V), 0.)) * a * a / (3.1416 * d * d) / ((nl * (1. - k) + k) * (nv * (1. - k) + k) * 4.); }
void main(){
  vec3 to = uEye - vW; float dist = length(to); vec3 V = to / dist; Surf s = surface(V); dissolve(s); float nv = max(dot(s.n, V), 0.); vec3 f0 = mix(vec3(.04), s.a, s.m), dif = s.a * (1. - s.m);
  float nl = dot(s.n, uSunDir), sh = nl > -.4 ? shade(vW, normalize(vN), dist) : 0.; vec3 c = vec3(0.);
  vec3 sun = uSun * sh; c += sun * (dif * (max(nl, 0.) + s.soft * .22 * max(0., nl * .5 + .5)) * .32 + min(glint(s, V, uSunDir, f0), 14.) * max(nl, 0.));
  c += s.soft * dif * uSun * sh * pow(max(dot(V, -uSunDir), 0.), 4.) * .35; // light through thin skin
  for (int i = 0; i < uLN && i < NL; i++) { vec3 L = uLP[i].xyz - vW; float d2 = dot(L, L), q = d2 * uLP[i].w; if (q > 1.) continue; float fall = (1. - q) * (1. - q) / (d2 + .6); L *= inversesqrt(d2 + 1e-4); float n = dot(s.n, L), w = max(n, 0.) + s.soft * .18; if (w > 0.) c += uLC[i] * fall * (dif * w * .32 + min(glint(s, V, L, f0), 10.) * max(n, 0.)); }
  vec3 R = reflect(-V, s.n), amb = mix(uGround, mix(uHorizon, uZenith, .5), s.n.y * .5 + .5) * 1.15 + .012; c += dif * amb * s.ao;
  vec3 env = mix(air(normalize(R + vec3(0., .02, 0.))), amb, clamp(s.r * 1.3, 0., 1.)); vec3 fr = f0 + (max(vec3(1. - s.r), f0) - f0) * pow(1. - nv, 5.); c += env * fr * mix(1., s.ao, .8);
  c += uRim * pow(1. - nv, 3.) * s.soft * s.ao * (.5 + .5 * s.n.y + .3) * (.35 + dif * 3.); c += dif * uFill * (.35 + .65 * nv) * s.soft * s.ao * (.6 + .4 * s.n.y); c += s.e;
#ifdef FOG
  float f = fogAt(vW, dist); c = mix(c, uFog + uSun * .03 * pow(max(dot(-V, uSunDir), 0.), 5.), f);
#endif
  o0 = vec4(min(c, vec3(60.)), 1.); vec3 n = s.n; n /= abs(n.x) + abs(n.y) + abs(n.z); vec2 e = n.y >= 0. ? n.xz : (1. - abs(n.zx)) * vec2(n.x >= 0. ? 1. : -1., n.z >= 0. ? 1. : -1.); o1 = vec4(e * .5 + .5, s.r, s.wet * max(fr.g, .04));
}`;

  /* the plain picture: one light, no steps after it */
  const PLAIN = `${HEAD}${COMMON}
in vec3 vW, vN, vO; flat in vec4 vTint, vFx; in vec4 vCol, vMat; flat in float vId; uniform vec4 uLP[8]; uniform vec3 uLC[8]; uniform int uLN; uniform vec3 uRim; uniform vec3 uFill; out vec4 o0;
void main(){ vec3 to = uEye - vW, N = normalize(vN); float dist = length(to); vec3 V = to / dist; vec3 a = vCol.rgb * vTint.rgb; a *= a; int id = int(vMat.x + .5); float ao = vMat.w, g = 1.; vec3 e = id == 4 || id == 8 || id == 14 ? vec3(0.) : a * vCol.a * vTint.a * 7.;
  if (id == 4 && abs(N.y) < .6) { vec3 T = normalize(vec3(N.z, 0., -N.x)); bool gl = vCol.a > .5; vec2 q = vec2(dot(vW, T), vW.y - uAir.y) / (gl ? vec2(1.7, 3.4) : vec2(2.7, 3.5)), f = abs(fract(q) - .5), i = floor(q); float w = step(max(f.x, f.y), gl ? .45 : .28); float on = step(.6, h21(i + floor(vId * 97.))); a = mix(a, vec3(.02, .03, .04), w); e += w * on * vec3(1., .72, .4) * .55 * vTint.a; }
  else if (id == 11) { vec2 p = vec2(vMat.w, vMat.y) * 2. - 1.; float z = vMat.z * 2. - 1.; float ir = step(length(p), .72) * step(0., z), sl = step(abs(p.x), .12) * step(abs(p.y), .6); e = a * ir * (1. - sl) * 3.; a *= .1; ao = 1.; }
  else if (id == 1 || id == 10 || id == 12) { float n = nz(vO * vFx.w * .8).w; a *= .5 + n; N = normalize(N + nz(vO * vFx.w).xyz * .4); }
  else if (id == 14) { a = mix(a, vec3(.75, .85, .9), smoothstep(.4, .6, nz(vec3(vO.x * .3, vW.y * .03 + uTime * .5, vO.z * .3)).w)); }
  else if (id == 8 || id == 3) { a += air(reflect(-V, N)) * .35 * pow(1. - max(dot(N, V), 0.), 3.); } else if (id != 15) a *= .75 + .5 * nz(vW * .4).w;
  if (vFx.z > 0.) { float d = nz(vO * .55 * vFx.w + vId).w - (.2 + vFx.z * .6); if (d < 0.) discard; e += step(d, .05) * vec3(.6, 3., .5); }
  vec3 c = a * (uSun * max(dot(N, uSunDir), 0.) * .32 + (mix(uGround, mix(uHorizon, uZenith, .5), N.y * .5 + .5) * 1.3 + .03) * ao); vec3 H = normalize(V + uSunDir); c += uSun * pow(max(dot(N, H), 0.), 40.) * (1. - vMat.y) * .12;
  for (int i = 0; i < uLN && i < 8; i++) { vec3 L = uLP[i].xyz - vW; float d2 = dot(L, L), q = d2 * uLP[i].w; if (q > 1.) continue; c += uLC[i] * a * max(dot(N, L * inversesqrt(d2)), 0.) * (1. - q) * (1. - q) / (d2 + .6) * .4; }
  if (id == 1 || id == 10 || id == 12) c += uRim * pow(1. - max(dot(N, V), 0.), 3.) * .4 + a * uFill * .7;
  c += e + vFx.y * .5; c = mix(c, uFog, fogAt(vW, dist)); c *= .9; c = c * (2.51 * c + .03) / (c * (2.43 * c + .59) + .14); o0 = vec4(pow(clamp(c, 0., 1.), vec3(1. / 2.2)), 1.); }`;

  const QUAD = `${HEAD}out vec2 vU; void main(){ vec2 p = vec2(gl_VertexID & 1, gl_VertexID >> 1) * 2.; vU = p; gl_Position = vec4(p * 2. - 1., 1., 1.); }`;
  /* sky: stars, clouds lit from below by the city and from above by the sun or moon, and whatever hangs up there */
  const SKY = (plain) => `${HEAD}${COMMON}in vec2 vU; uniform vec3 uSky; uniform vec4 uCloud; uniform vec2 uOrb; layout(location=0) out vec4 o0; ${plain ? '' : 'layout(location=1) out vec4 o1;'}
void main(){ vec2 q = vU * 2. - 1.; vec3 d = normalize(uFwd + uRight * q.x * uTan.x + uUp * q.y * uTan.y); vec3 c = air(d); float s = dot(d, uSunDir);
  if (d.y > -.02 && uSky.x > 0.) { vec2 p = d.xz / (d.y + .35) * 90., i = floor(p); vec3 r = h32(i); float st = smoothstep(.12, 0., length(fract(p) - .3 - r.xy * .4)) * step(.90, r.z); c += st * uSky.x * (r.z - .88) * 9. * mix(vec3(1., .8, .6), vec3(.7, .85, 1.), r.x) * smoothstep(0., .2, d.y); }
  c += uSun * uOrb.x * smoothstep(uOrb.y, uOrb.y + .0006, s) * (.8 + .4 * nz(d * 9.).w); // sun or moon
  if (d.y > .0) { vec2 p = d.xz / (d.y + .12); vec3 w = vec3(p * .055 + uTime * vec2(.0011, .0006), uTime * .0012); float a = nz(w).w * .55 + nz(w * 2.7 + 3.).w * .28 + ${plain ? '.09' : 'nz(w * 7.1).w * .17'}; float k = smoothstep(uCloud.w, uCloud.w + .22, a) * smoothstep(0., .1, d.y); float lit = ${plain ? '.5' : 'clamp((a - nz(w * 2.7 + 3. + uSunDir.xzy * .03).w * .28 - nz(w + uSunDir.xzy * .012).w * .55 - .06) * 5., 0., 1.)'};
    vec3 cc = uCloud.rgb * (.35 + 1.1 * (1. - a)) + uSun * (.06 * lit + .3 * lit * pow(max(s, 0.), 8.)) + uHorizon * .4 * (1. - d.y); float fl = uSky.y * pow(nz(w * 1.7 + 9.).w, 3.); cc += vec3(.5, .9, .55) * fl * 3.; c = mix(c, cc, k * .92); }
  c = mix(c, uFog, uSky.z * exp(-max(d.y, 0.) * 9.));
  ${plain ? 'c *= .9; c = c * (2.51 * c + .03) / (c * (2.43 * c + .59) + .14); c = pow(clamp(c, 0., 1.), vec3(1. / 2.2));' : 'o1 = vec4(.5, .5, 1., 0.);'} o0 = vec4(c, 1.); }`;

  const DEPTH = `uniform highp sampler2D uDepth; float lin(vec2 u){ float d = texture(uDepth, u).x; return 2. * uNF.x * uNF.y / (uNF.y + uNF.x - (2. * d - 1.) * (uNF.y - uNF.x)); }
vec3 ray(vec2 u){ vec2 q = u * 2. - 1.; return uFwd + uRight * q.x * uTan.x + uUp * q.y * uTan.y; }
`;
  /* half size: mirror images on wet things, shade in corners, and light hanging in the air */
  const AIR = (o) => `${HEAD}${COMMON}${DEPTH}in vec2 vU; uniform sampler2D uColor, uNormal; uniform vec4 uS[6]; uniform sampler2DShadow uShadow; uniform vec4 uLP[16]; uniform vec3 uLC[16]; uniform int uLN; uniform float uShaft;
layout(location=0) out vec4 o0; layout(location=1) out vec4 o1;
vec3 oct(vec2 e){ e = e * 2. - 1.; vec3 n = vec3(e.x, 1. - abs(e.x) - abs(e.y), e.y); if (n.y < 0.) n.xz = (1. - abs(n.zx)) * vec2(n.x >= 0. ? 1. : -1., n.z >= 0. ? 1. : -1.); return normalize(n); }
vec3 toScr(vec3 p){ vec3 r = p - uEye; float z = dot(r, uFwd); return vec3(vec2(dot(r, uRight), dot(r, uUp)) / (z * uTan) * .5 + .5, z); }
void main(){ float z = lin(vU); vec3 rd = ray(vU), P = uEye + rd * z; vec4 g = texture(uNormal, vU); float len = length(rd), dist = z * len; vec3 D = rd / len; float dith = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715))));
  vec3 N = oct(g.xy); float ao = 1.; vec3 mir = vec3(0.); bool sky = z > uNF.y * .97;
  if (!sky) {
    float rad = clamp(.55 / z, .004, .12), occ = 0.; for (int i = 0; i < ${o.ao}; i++) { float a = (float(i) + dith) * 2.39996, r = sqrt((float(i) + .5) / float(${o.ao})) * rad; vec2 u = vU + vec2(cos(a), sin(a) * uTan.x / uTan.y) * r; vec3 q = uEye + ray(u) * lin(u) - P; float l2 = dot(q, q); occ += max(0., dot(q, N) - .02 * z * .1) / (l2 + .08) * step(l2, 2.2); } ao = clamp(1. - occ * ${(1.5 / o.ao).toFixed(4)}, .15, 1.);
    if (g.w > .012 && g.z < .5) { vec3 R = normalize(reflect(D, N)); float t = .25 + .02 * z, s = t * (.6 + .8 * dith), hit = 0.; vec2 hu = vec2(0.); for (int i = 0; i < ${o.steps}; i++) { vec3 q = P + N * .03 + R * s; vec3 u = toScr(q); if (u.z < .1 || u.x < 0. || u.x > 1. || u.y < 0. || u.y > 1.) break; float zz = lin(u.xy), dz = u.z - zz; if (dz > 0. && dz < t * 1.6 + .25) { hit = 1.; hu = u.xy; float back = t * .5; for (int j = 0; j < 4; j++) { s -= sign(dz) * back; back *= .5; u = toScr(P + N * .03 + R * s); dz = u.z - lin(u.xy); hu = u.xy; } break; } t *= ${o.grow}; s += t; }
      if (hit > 0.) { vec2 e = smoothstep(vec2(0.), vec2(.1), hu) * smoothstep(vec2(1.), vec2(.9), hu); mir = min(texture(uColor, hu).rgb, vec3(9.)) * min(g.w * 1.6, 1.) * e.x * e.y * (1. - g.z * 1.8); } } }
  vec3 sc = vec3(0.); float far = min(dist, 220.);
  for (int i = 0; i < uLN && i < 16; i++) { vec3 q = uEye - uLP[i].xyz; float b = dot(q, D), c = dot(q, q) - b * b, h = sqrt(max(c, .05)), a = (atan((far + b) / h) - atan(b / h)) / h; sc += uLC[i] * a * .0032 * smoothstep(1., .0, c * uLP[i].w); } sc /= 1. + .8 * max(sc.r, max(sc.g, sc.b));
#if ${o.shaft} > 0
  float L = min(dist, 70.), sum = 0.; for (int i = 0; i < ${o.shaft}; i++) { vec4 p = vec4(uEye + D * L * (float(i) + dith) / float(${o.shaft}), 1.); float v = 1.; vec3 q = vec3(dot(uS[3], p), dot(uS[4], p), dot(uS[5], p)); if (all(lessThan(abs(q - .5), vec3(.49)))) v = texture(uShadow, vec3((q.x + 1.) * .5, q.y, q.z - .001)); sum += v * exp(-max(0., p.y - uAir.y) * uAir.z); }
  float ph = .12 + .9 * pow(max(dot(D, uSunDir), 0.), 7.); sc += uSun * sum / float(${o.shaft}) * L * uShaft * ph;
#endif
  o0 = vec4(mir, ao); o1 = vec4(sc, sky ? 0. : fogAt(P, dist)); }`;
  const SMOOTH = `${HEAD}${COMMON}${DEPTH}in vec2 vU; uniform sampler2D uA, uB; layout(location=0) out vec4 o0; layout(location=1) out vec4 o1;
void main(){ vec2 t = 1. / vec2(textureSize(uA, 0)); float z = lin(vU), w = 0.; vec4 a = vec4(0.), b = vec4(0.); for (int y = -2; y < 2; y++) for (int x = -2; x < 2; x++) { vec2 u = vU + (vec2(x, y) + .5) * t; float k = 1. / (.02 + abs(lin(u) - z) / z * 8.); a += texture(uA, u) * k; b += texture(uB, u) * k; w += k; } o0 = a / w; o1 = b / w; }`;
  const JOIN = `${HEAD}${COMMON}${DEPTH}in vec2 vU; uniform sampler2D uColor, uA, uB; out vec4 o0;
void main(){ vec4 a = texture(uA, vU), b = texture(uB, vU); vec3 c = texture(uColor, vU).rgb, D = normalize(ray(vU)); c = c * a.a + a.rgb; vec3 fog = uFog + uSun * .03 * pow(max(dot(D, uSunDir), 0.), 5.); c = mix(c, fog, b.a) + b.rgb; o0 = vec4(min(c, vec3(60.)), 1.); }`;

  /* sparks, smoke, slime, rain: flat pictures that turn to the camera */
  const PV = `${HEAD}${COMMON}layout(location=0) in vec4 aA; layout(location=1) in vec4 aB; layout(location=2) in vec4 aC; layout(location=3) in vec4 aD; uniform mat4 uVP; out vec2 vP; flat out vec4 vB, vC; out float vZ; out vec4 vClip; out vec3 vW;
void main(){ vec2 q = vec2(gl_VertexID & 1, gl_VertexID >> 1) * 2. - 1.; vP = q; vB = aB; vC = aC; vec3 c = aA.xyz, w; float l = length(aD.xyz);
  if (l > 1e-4) { vec3 v = aD.xyz / l, s = normalize(cross(v, c - uEye)); w = c + v * q.y * (aA.w + l) + s * q.x * aA.w; }
  else if (aD.w > .5) { vec2 r = vec2(cos(aC.y), sin(aC.y)); w = c + vec3(q.x * r.x - q.y * r.y, 0., q.x * r.y + q.y * r.x) * aA.w; }
  else { vec2 r = vec2(cos(aC.y), sin(aC.y)); vec2 p = vec2(q.x * r.x - q.y * r.y, q.x * r.y + q.y * r.x) * aA.w; w = c + uRight * p.x + uUp * p.y; }
  vW = w; vZ = dot(w - uEye, uFwd); gl_Position = uVP * vec4(w, 1.); vClip = gl_Position; }`;
  const PF = (plain) => `${HEAD}${COMMON}${plain ? '' : DEPTH}in vec2 vP; flat in vec4 vB, vC; in float vZ; in vec4 vClip; in vec3 vW; out vec4 o0;
void main(){ float d = length(vP), soft = 1.; int k = int(vC.x + .5); ${plain ? '' : 'float z = lin(vClip.xy / vClip.w * .5 + .5); if (vZ > z + .02 && k != 4) discard; soft = clamp((z - vZ) / max(vC.w, .02), 0., 1.);'} soft *= clamp((vZ - .35) * 1.5, 0., 1.); vec3 c = vB.rgb; float a = 0., add = 0.;
  if (k == 0) { add = pow(max(0., 1. - d), 2.2); } // glow
  else if (k == 1) { float w = max(0., 1. - abs(vP.x)), e = max(0., 1. - abs(vP.y)); add = w * w * sqrt(e) * 1.4; } // streak
  else if (k == 2) { float n = nz(vec3(vP * .13 + vC.z * 7., vC.z * 3. + uTime * .02)).w * .6 + nz(vec3(vP * .37 - vC.z * 5., uTime * .03)).w * .4; a = smoothstep(1., .25, d + (n - .5) * 1.3) * vB.a; vec3 L = air(vec3(0., 1., 0.)) * .8 + uSun * .06 + uFog * .4; c = c * L * (.55 + .9 * n - vP.y * -.15); add = 0.; } // smoke
  else if (k == 3) { float z2 = 1. - d * d; if (z2 < 0.) discard; vec3 n = vec3(vP, sqrt(z2)); a = 1. * vB.a; float hl = pow(max(dot(n, normalize(vec3(-.4, .7, .6))), 0.), 24.); c = c * (.25 + .5 * n.y + .55 * pow(1. - n.z, 1.5)) + hl * .9; } // slime drop
  else if (k == 4) { float r = abs(d - .84); add = smoothstep(.16, 0., r) * (.6 + .4 * nz(vec3(vP * .4, vC.z)).w); } // ring
  else if (k == 5) { float an = atan(vP.y, vP.x), n = nz(vec3(cos(an) * .4, sin(an) * .4, vC.z * 9.)).w; add = pow(max(0., 1. - d / (.35 + .75 * n)), 1.6) * 2.4; } // muzzle flash
  else if (k == 6) { add = max(0., 1. - abs(vP.x)) * .35 * (1. - abs(vP.y)); } // rain
  else if (k == 7) { float n = nz(vec3(vP * .16 + vC.z * 7., vC.z * 5. - uTime * .35)).w * .62 + nz(vec3(vP * .45 + vC.z, uTime * .5)).w * .38, f = smoothstep(1., .1, d + (n - .5) * 1.5 + vC.z * 0.) * vB.a; c = mix(c * vec3(1., .22, .06), c * vec3(1.3, 1.1, .8), f * f) * f * 1.6; add = 1.; a = f * .35; o0 = vec4(c * soft, a * soft); return; } // fire
  else { float n = nz(vec3(vP * .2 + vC.z * 3., uTime * .06)).w; a = smoothstep(1., .0, d) * vB.a * (.5 + n); c *= air(vec3(0., .7, 0.)) + uSun * .07 + .01; } // mist
  o0 = vec4(c * (a + add * vB.a) * soft, a * soft); ${plain ? 'o0.rgb = min(o0.rgb, vec3(1.6)); o0.rgb = o0.rgb / (o0.rgb + .35) * 1.2;' : ''} }`;
  /* energy: shields, beams, orbs. Only light, drawn after the solid things */
  const GLOW = (plain) => `${HEAD}${COMMON}${plain ? '' : DEPTH}in vec3 vW, vN, vO; flat in vec4 vTint, vFx; in vec4 vCol, vMat; flat in float vId; out vec4 o0;
void main(){ vec3 V = normalize(uEye - vW), N = normalize(vN); float nv = abs(dot(N, V)), zz = dot(vW - uEye, uFwd), soft = 1.; ${plain ? '' : 'float z = lin(gl_FragCoord.xy / vec2(textureSize(uDepth, 0))); if (zz > z) discard; soft = clamp((z - zz) * 2., 0., 1.);'} int k = int(vFx.x + .5); vec3 c = vTint.rgb; float e;
  if (k == 0) { vec2 p = vO.xy * 2.4 + vO.z; vec2 h = vec2(1., 1.732), a = mod(p, h) - h * .5, b = mod(p - h * .5, h) - h * .5, g = dot(a, a) < dot(b, b) ? a : b; g = abs(g); float x = .5 - max(dot(g, normalize(h)), g.x); e = pow(1. - nv, 2.4) * 1.6 + smoothstep(.07, .0, x) * (.25 + vFx.y * 3.) * (.4 + .6 * nz(vO * .3 + uTime * .1).w) + .04 + vFx.y * .4; e *= mix(1., soft + 1., .4); } // shield
  else if (k == 1) { float f = nz(vec3(vO.xy * .6, vO.z * .12 - uTime * 2.2)).w; e = pow(nv, 1.5) * (1.4 + 1.6 * f); c = mix(c, vec3(1.), pow(nv, 5.) * .8) * soft; } // beam
  else if (k == 2) { float f = nz(vO * .9 + uTime * .7).w; e = .7 + 2.4 * pow(nv, 2.) * (.4 + f) + pow(1. - nv, 2.) * 1.2; c = mix(c, vec3(1.), pow(nv, 4.) * .65); } // orb
  else { e = (.25 + .75 * pow(1. - nv, 2.)) * (.6 + .8 * nz(vO * .5 + vec3(0., -uTime * .5, 0.)).w) * soft; } // haze
  o0 = vec4(c * e * vTint.a${plain ? ' * .4' : ''}, 0.); }`;

  const DOWN = `${HEAD}in vec2 vU; uniform sampler2D uT; uniform float uFirst; out vec4 o0; vec3 g(vec2 o){ vec3 c = min(texture(uT, vU + o / vec2(textureSize(uT, 0))).rgb, vec3(24.)); if (uFirst > 0.) { float l = max(c.r, max(c.g, c.b)); c *= smoothstep(.55, 1.8, l) / (1. + l * .04); } return c; }
void main(){ o0 = vec4(g(vec2(0.)) * .25 + (g(vec2(-1.)) + g(vec2(1.)) + g(vec2(-1., 1.)) + g(vec2(1., -1.))) * .125 + (g(vec2(-2., 0.)) + g(vec2(2., 0.)) + g(vec2(0., 2.)) + g(vec2(0., -2.))) * .0625, 1.); }`;
  const UP = `${HEAD}in vec2 vU; uniform sampler2D uT; uniform float uAmt; out vec4 o0; void main(){ vec2 t = 1. / vec2(textureSize(uT, 0)); vec3 c = texture(uT, vU).rgb * .25; for (int i = 0; i < 4; i++) { float s = i < 2 ? 1. : -1.; c += texture(uT, vU + t * vec2(s, (i & 1) == 0 ? 1. : -1.)).rgb * .1175; c += texture(uT, vU + t * ((i & 1) == 0 ? vec2(s * 1.4, 0.) : vec2(0., s * 1.4))).rgb * .07; } o0 = vec4(c * uAmt, 1.); }`;
  /* the last look: glow, colour, blur at the edge of the eye when time slows or something hits */
  const TONE = `${HEAD}in vec2 vU; uniform sampler2D uColor, uBloom; uniform vec4 uLook; uniform vec4 uGrade; uniform vec3 uHurt; uniform float uTime; out vec4 o0; // uLook: exposure, glow, colour split, zoom blur
void main(){ vec2 q = vU - .5; float r2 = dot(q, q); vec3 c; if (uLook.w > .001) { c = vec3(0.); float j = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))); for (int i = 0; i < 10; i++) c += min(texture(uColor, vU - q * uLook.w * r2 * (float(i) + j) * .07).rgb, vec3(12.)); c /= 10.; } else c = texture(uColor, vU).rgb;
  if (uLook.z > .0005 && uLook.w <= .001) { vec2 o = q * uLook.z * (.3 + r2 * 1.6); c.r = texture(uColor, vU + o).r; c.b = texture(uColor, vU - o).b; }
  vec3 b = texture(uBloom, vU).rgb; c += b * uLook.y; c *= uLook.x; c *= 1. - r2 * .75; c += uHurt * smoothstep(.12, .5, r2);
  c = mat3(.59719, .07600, .02840, .35458, .90834, .13383, .04823, .01566, .83777) * c; vec3 a = c * (c + .0245786) - .000090537, d = c * (.983729 * c + .4329510) + .238081; c = mat3(1.60475, -.10208, -.00327, -.53108, 1.10813, -.07276, -.07367, -.00605, 1.07602) * (a / d);
  c = pow(clamp(c, 0., 1.), vec3(1. / 2.2)); float l = dot(c, vec3(.3, .59, .11)); c = mix(vec3(l), c, 1.12); c = mix(c, c * mix(uGrade.rgb, vec3(1.), l) * 1.06, uGrade.a); o0 = vec4(c, dot(c, vec3(.299, .587, .114))); }`;
  const LAST = `${HEAD}in vec2 vU; uniform sampler2D uT; uniform float uTime; out vec4 o0; // smooths stair-steps on edges, then a little film grain
void main(){ vec2 t = 1. / vec2(textureSize(uT, 0)); vec4 m = texture(uT, vU); float a = texture(uT, vU + t * vec2(-.5)).a, b = texture(uT, vU + t * vec2(.5, -.5)).a, c = texture(uT, vU + t * vec2(-.5, .5)).a, d = texture(uT, vU + t * vec2(.5)).a, lo = min(m.a, min(min(a, b), min(c, d))), hi = max(m.a, max(max(a, b), max(c, d))); vec3 o = m.rgb;
  if (hi - lo > max(.035, hi * .1)) { vec2 g = vec2(-((a + b) - (c + d)), (a + c) - (b + d)); float k = max((a + b + c + d) * .03, .0078), q = 1. / (min(abs(g.x), abs(g.y)) + k); g = clamp(g * q, -8., 8.) * t; vec3 x = .5 * (texture(uT, vU + g * (1. / 3. - .5)).rgb + texture(uT, vU + g * (2. / 3. - .5)).rgb), y = x * .5 + .25 * (texture(uT, vU - g * .5).rgb + texture(uT, vU + g * .5).rgb); float l = dot(y, vec3(.299, .587, .114)); o = l < lo || l > hi ? x : y; }
  float n = fract(sin(dot(gl_FragCoord.xy + fract(uTime) * 61., vec2(12.9898, 78.233))) * 43758.5453) - .5; o0 = vec4(o + n * .022, 1.); }`;
  const SHADOW = `${HEAD}void main(){}`;
  WW.Shaders = { VERT, LIT, PLAIN, QUAD, SKY, AIR, SMOOTH, JOIN, PV, PF, GLOW, DOWN, UP, TONE, LAST, SHADOW };
})(globalThis.WW);
