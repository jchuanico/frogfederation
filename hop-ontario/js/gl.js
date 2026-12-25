/* Hop Ontario: a small WebGL2 renderer that makes the stages look like hand-built models. No libraries.
 *  - Materials: brick, asphalt, grass, wood, glass, snow, ice... each with its own pattern and shine.
 *  - Light: sun with soft shadows, sky light, reflections of the sky, glowing windows, a lighthouse beam.
 *  - Water: moving waves that show what is under them, mirror what is above, and foam against boats and docks.
 *  - Finish (`fx`): contact shadows, glow around bright things, a gentle miniature-model blur, film-like colour.
 *  - One instanced pass for paper confetti, spray, snow and lamp glows.
 * fx 2 is everything, 1 leaves out contact shadows and water mirrors, 0 draws straight to the screen with
 * the PLAIN shaders, for slow computers (about a fifth of the work). Meshes come from build.js. World units are cells. x is east, y up, rows go north along -z. */
'use strict';
(function (HO) {
  const { Build, KIND, MAT, sub, dot, cross, norm } = HO.Mesh;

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

  /* ---------------- pattern textures, painted once at the start ---------------- */
  /** Smooth noise that repeats every `size` pixels. */
  function noise(size, cells, seed) {
    const r = HO.rng(seed), g = new Float32Array(cells * cells).map(() => r.next()), o = new Float32Array(size * size), k = cells / size;
    for (let y = 0; y < size; y++) { const v = y * k, j = Math.floor(v), t = v - j, b = t * t * (3 - 2 * t), J = (j + 1) % cells; for (let x = 0; x < size; x++) { const u = x * k, i = Math.floor(u), s = u - i, a = s * s * (3 - 2 * s), I = (i + 1) % cells; const p = g[j * cells + i], q = g[j * cells + I], m = g[J * cells + i], n = g[J * cells + I]; o[y * size + x] = p + (q - p) * a + (m + (n - m) * a - p - (q - p) * a) * b; } }
    return o;
  }
  const layers = (size, list) => { const o = new Float32Array(size * size); let sum = 0; for (const [cells, w, seed] of list) { const n = noise(size, cells, seed); sum += w; for (let i = 0; i < o.length; i++) o[i] += n[i] * w; } for (let i = 0; i < o.length; i++) o[i] /= sum; return o; };
  /** r: big soft patches, g: fine grain, b: leafy clumps, a: long streaks (wood, scratches) */
  function grainTexture(S = 256) {
    const a = layers(S, [[4, 1, 1], [8, 0.6, 2], [16, 0.35, 3], [32, 0.2, 4]]), b = layers(S, [[128, 1, 5], [64, 0.5, 6], [256, 0.8, 7]]), c = layers(S, [[24, 1, 8], [48, 0.7, 9], [96, 0.3, 10]]), d = new Float32Array(S * S), r = HO.rng(11), col = [128, 64, 32].map((n) => { const v = Array.from({ length: n }, () => r.next()); return (x) => { const u = x / S * n, i = Math.floor(u), t = u - i; return v[i] + (v[(i + 1) % n] - v[i]) * t; }; }), wob = noise(S, 4, 12);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const q = (y + wob[y * S + x] * 14) % S; d[y * S + x] = (col[0](q) * 0.5 + col[1](q) * 0.3 + col[2](q) * 0.2) * 0.85 + b[y * S + x] * 0.15; }
    const o = new Uint8Array(S * S * 4), full = (v) => { let lo = 1, hi = 0; for (const q of v) { if (q < lo) lo = q; if (q > hi) hi = q; } return (q) => (q - lo) / (hi - lo) * 255; }, F = [a, b, c, d].map(full); for (let i = 0; i < S * S; i++) { o[i * 4] = F[0](a[i]); o[i * 4 + 1] = F[1](b[i]); o[i * 4 + 2] = F[2](c[i]); o[i * 4 + 3] = F[3](d[i]); } return o;
  }
  /** Slopes (r, g) and height (b) of a patch of rippled water. */
  function waveTexture(S = 256) {
    const h = layers(S, [[6, 1, 21], [11, 0.75, 22], [21, 0.42, 23], [43, 0.18, 24]]).map((v) => 1 - Math.abs(v * 2 - 1) * 0.9), o = new Uint8Array(S * S * 4), at = (x, y) => h[((y + S) % S) * S + ((x + S) % S)];
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const i = (y * S + x) * 4; o[i] = HO.clamp(128 + (at(x + 1, y) - at(x - 1, y)) * 900, 0, 255); o[i + 1] = HO.clamp(128 + (at(x, y + 1) - at(x, y - 1)) * 900, 0, 255); o[i + 2] = HO.clamp(h[y * S + x] * 255, 0, 255); o[i + 3] = 255; } return o;
  }

  /* ---------------- shaders ---------------- */
  const TONE = `
uniform float uExp; // keeps bright colours bright without burning them to white, then a little film contrast
vec3 tone(vec3 c){ c*=uExp; float x=min(c.r,min(c.g,c.b)); c-=x<.08?x-6.25*x*x:.04; float p=max(c.r,max(c.g,c.b)); if(p>.72){ float d=.28, q=1.-d*d/(p+d-.72); c*=q/p; c=mix(vec3(q),c,1./(.18*(p-q)+1.)); }
 c=clamp(c,0.,1.);
#ifdef PLAIN
 vec3 r=sqrt(c); c=mix(r,sqrt(r),.17); // near enough, and much quicker
#else
 c=pow(c,vec3(1./2.2));
#endif
 c=mix(c,c*c*(3.-2.*c),.32); return mix(vec3(dot(c,vec3(.3,.59,.11))),c,1.06); }`;
  const COMMON = `
uniform vec3 uCam, uSun, uSunCol, uSky, uGround, uFog, uTopC, uHorC; uniform vec4 uFogR; uniform float uT, uGlow, uDirect;
uniform vec4 uLamp; uniform vec3 uLampCol; uniform vec4 uBeam; uniform vec4 uBeamP; uniform highp sampler2DShadow uShadow; uniform float uShadowOn;
uniform sampler2D uGrain, uWave;
${TONE}
vec3 fin(vec3 c){ return uDirect>.5?tone(c):c; }
vec3 lin(vec3 c){return c*c*(c*.305+.682)+c*.0125;}
float ign(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); }
float shade(vec4 q){ if(uShadowOn<.5) return 1.; vec3 s=q.xyz*.5+.5; if(s.x<.01||s.y<.01||s.x>.99||s.y>.99||s.z>1.) return 1.;
#ifdef PLAIN
 return texture(uShadow,vec3(s.xy,s.z-.0011)); }
#else
 float o=0., a=ign(gl_FragCoord.xy)*6.283; float e=1./2048.; // a spiral of taps, turned a little for each pixel
 for(int i=0;i<10;i++){ float r=sqrt((float(i)+.5)/10.)*2.6, t=a+float(i)*2.39996; o+=texture(uShadow,vec3(s.xy+vec2(cos(t),sin(t))*r*e,s.z-.0011)); } return smoothstep(.04,.96,o*.1); }
#endif
vec3 extra(vec3 w, vec3 n){ vec3 l=uLamp.xyz-w; float d=length(l); vec3 o=uLampCol*uLamp.w*max(dot(n,l/d)*.5+.5,0.)/(1.+d*d*.35);
 if(uBeam.w>0.){ vec2 v=w.xz-uBeam.xz; float r=length(v); float a=dot(v/r,uBeamP.xy); o+=vec3(1.,.93,.72)*uBeam.w*smoothstep(uBeamP.z,1.,a)*exp(-r*.03);} return o; }
vec3 env(vec3 d, float r){ vec3 s=mix(uHorC,uTopC,smoothstep(0.,.55+r,d.y))*1.25; return mix(uGround*.55,s,smoothstep(-.12-r*.6,.1+r*.6,d.y)); }
vec3 fog(vec3 c, vec3 w){ float d=distance(w,uCam); float f=smoothstep(uFogR.x,uFogR.y,d)*uFogR.z; return mix(c,uFog*1.35,f); }`;
  const VS = `#version 300 es
precision highp float; layout(location=0) in vec3 aP; layout(location=1) in vec3 aN; layout(location=2) in vec4 aC;
uniform mat4 uVP,uLVP,uM; uniform float uTime; out vec3 vW, vL, vN, vLN; flat out vec4 vC; out vec4 vS;
void main(){ vec4 w=uM*vec4(aP,1.); if(((int(aC.a*255.+.5)>>5)&3)==1&&aC.a<.45) w.xz+=vec2(sin(uTime*1.3+w.x*.7+w.z*.5),cos(uTime*1.1+w.x*.5))*.045*max(aP.y-.3,0.);
 vW=w.xyz; vL=aP; vLN=aN; vN=mat3(uM)*aN; vC=aC; vS=uLVP*(w+vec4(normalize(vN)*.03,0.)); gl_Position=uVP*w; }`;
  const FS = `#version 300 es
precision highp float; in vec3 vW, vL, vN, vLN; flat in vec4 vC; in vec4 vS; out vec4 o; uniform vec4 uTint; uniform float uBase;
${COMMON}
vec3 bump(vec3 N, float h){ vec3 dx=dFdx(vW),dy=dFdy(vW),a=cross(dy,N),b=cross(N,dx); float d=dot(dx,a); vec3 g=sign(d)*(dFdx(h)*a+dFdy(h)*b); return normalize(abs(d)*N-g); }
// thin lines every "size", soft when far away. x: how much line, y: number of the tile
float line(float v, float w){ float f=abs(fract(v)-.5), a=fwidth(v)+1e-4; return smoothstep(.5-w-a,.5-w+a,f)*clamp(1.5-a*3.,0.,1.); }
float hs(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
#ifdef PLAIN
void main(){ // for weak computers: the same colours and light, one look at the pattern, no bumps and hardly any shine
 int code=int(vC.a*255.+.5), mat=code&31, kind=code>>5; vec3 N=normalize(vN), L=abs(vLN); bool top=L.y>.62; vec3 b=lin(vC.rgb); if(kind==4) b*=lin(uTint.rgb);
 if(kind==3){ o=vec4(fin(fog(b*(1.5+uGlow*1.6),vW)),1.); return; }
 vec4 g=texture(uGrain,(top?vL.xz:L.x>L.z?vL.zy:vL.xy)*(mat==4||mat==16?vec2(.3,1.6):vec2(.8))); vec3 emit=vec3(0.);
 if(mat==2) b*=mix(vec3(.62,.64,.58),vec3(1.14,1.02,.86),g.r*.4+g.b*.6); else if(mat==10) b*=mix(vec3(.55,.65,.6),vec3(1.24,1.2,1.05),g.b); else if(mat==4||mat==16) b*=.74+.46*g.a; else b*=.86+.2*g.r+.08*g.g;
 if(mat==6){ if(kind==2){ emit=b*uGlow*1.4; b=mix(vec3(.05,.11,.17),b,.05+.12*min(uGlow,1.)); } else b=b*.55+uSky*.06; } else if(kind==2) emit=b*uGlow;
 float nl=max(dot(N,uSun),0.), ao=mix(.62,1.,smoothstep(-.1,.8,vW.y-uBase+max(N.y,0.)*2.)); vec3 c=b*(mix(uGround,uSky,N.y*.5+.5)*ao+uSunCol*nl*shade(vS)+extra(vW,N))+emit+uSky*.02;
 if(mat==13||mat==5||mat==6||mat==9){ float s=max(dot(reflect(normalize(vW-uCam),N),uSun),0.); s*=s; s*=s; s*=s; c+=uSunCol*s*s*.3+uSky*.05; }
 c=mix(c,vec3(1.),uTint.a); o=vec4(fin(fog(c,vW)),1.); }
#else
void main(){
 int code=int(vC.a*255.+.5), mat=code&31, kind=code>>5; vec3 N=normalize(vN), L=abs(normalize(vLN)), V=normalize(uCam-vW); bool top=L.y>.62;
 vec2 uv=top?vL.xz:L.x>L.z?vL.zy:vL.xy; vec3 b=lin(vC.rgb); if(kind==4) b*=lin(uTint.rgb);
 float rough=.75, spec=.04, metal=0., wrap=0., back=0., clear=0.; vec3 emit=vec3(0.);
 vec4 big=texture(uGrain,uv*.11), mid=texture(uGrain,uv*.45), fine=texture(uGrain,uv*1.9);
 if(mat==1){ b*=(.78+.36*mid.r)*(.72+.56*fine.g); rough=.82; spec=.05; N=bump(N,fine.g*.012); } // asphalt
 else if(mat==2){ float bl=texture(uGrain,uv*vec2(2.6,1.1)).g; b*=mix(vec3(.68,.68,.62),vec3(1.14,1.0,.86),big.r*.55+mid.b*.45)*(.7+.6*bl); rough=.95; spec=.02; wrap=.25; N=bump(N,bl*.05+mid.b*.05); } // grass
 else if(mat==3&&!top){ vec2 q=uv/vec2(.27,.105); float row=floor(q.y); q.x+=mod(row,2.)*.5; float m=max(line(q.x,.045),line(q.y,.09)); b*=.8+.42*hs(vec2(floor(q.x),row)); b*=.86+.28*mid.r; b=mix(b,vec3(.55,.5,.44),m*.62); rough=.88; N=bump(N,-m*.012); } // brick
 else if(mat==4||mat==16){ vec2 q=mat==16?uv.yx:uv; float s=texture(uGrain,q*vec2(.22,1.15)).a, k=texture(uGrain,q*vec2(.9,3.1)).a; b*=(.66+.56*s)*(.84+.32*k); rough=.62; spec=.045; N=bump(N,s*.009*clamp(1.25-length(fwidth(uv))*26.,.12,1.)); } // wood
 else if(mat==5){ metal=.85; rough=.34; b*=.85+.3*fine.a; } // metal
 else if(mat==6){ rough=.07; spec=.09; clear=1.; if(kind==2){ emit=b*uGlow*1.5*(.75+.5*mid.r); b=mix(vec3(.035,.085,.14),b,.05+.12*min(uGlow,1.)); spec=.2; } else b*=.55; } // glass
 else if(mat==7){ b*=(.8+.3*mid.r)*(.88+.24*fine.g); rough=.86; if(!top){ vec2 q=uv/vec2(.62,.3); float row=floor(q.y); q.x+=mod(row,2.)*.5; float m=max(line(q.x,.02),line(q.y,.035)); b*=(.93+.14*hs(vec2(floor(q.x),row)))*(1.-m*.32); N=bump(N,-m*.008); } N=bump(N,fine.g*.006); } // stone
 else if(mat==8){ b*=.93+.1*mid.r; rough=.6; spec=.05; wrap=.35; back=.12; N=bump(N,big.r*.12+mid.r*.05+fine.g*.005); float s=texture(uGrain,uv*4.3).g; emit=vec3(1.)*pow(max(s-.72,0.)*3.4,3.)*step(.965,hs(floor(uv*22.)))*max(dot(N,uSun),0.)*2.; } // snow
 else if(mat==9){ float c=texture(uGrain,uv*vec2(.55,1.6)).a*texture(uGrain,uv.yx*vec2(.4,1.3)+.3).a; b=mix(b*.72,b*1.12,big.r*.6+mid.r*.4); b+=smoothstep(.5,.72,c)*.28; rough=.13; spec=.06; clear=.8; N=bump(N,c*.004+mid.r*.012); } // ice
 else if(mat==10){ float c=texture(uGrain,uv*.62).b, d=fine.b; b*=mix(vec3(.5,.6,.55),vec3(1.28,1.24,1.05),c*.6+d*.4); rough=.85; spec=.03; wrap=.3; back=.35; N=bump(N,c*.09+d*.025); } // leaves
 else if(mat==11||mat==19){ if(mat==11){ vec2 q=vec2(L.x>L.z?vL.z:vL.x,vL.y*1.25+(top?0.:0.))/vec2(.24,.15); float row=floor(q.y); q.x+=mod(row,2.)*.5; b*=(.78+.4*hs(vec2(floor(q.x),row)))*(1.-max(line(q.x,.04),line(q.y,.08))*.45); rough=.7; } else { float w=L.x>L.z?vL.z:vL.x; float m=line(w/.34,.05); b*=(.78+.4*mid.r)*(1.-.22*m); rough=.55; spec=.05; N=bump(N,m*.012); } } // shingles, old copper
 else if(mat==12&&top){ vec2 q=uv+.5; float m=max(line(q.x,.018),line(q.y,.018)); b*=(.92+.16*hs(floor(q)))*(.86+.2*mid.r)*(.93+.14*fine.g); b*=1.-m*.4; rough=.78; N=bump(N,-m*.008); } // paving
 else if(mat==13){ rough=.36; spec=.045; clear=1.; b*=.97+.06*mid.r; } // car paint
 else if(mat==14){ float f=texture(uGrain,uv*1.1).g; b*=(.93+.1*mid.r)*(.93+.14*f); rough=.62; spec=.05; wrap=.12; back=.06; N=bump(N,f*.006); } // origami paper
 else if(mat==15&&top){ vec2 q=uv+.5; float v=texture(uGrain,uv*.33+mid.r*.12).a; float m=max(line(q.x,.01),line(q.y,.01)); b*=(mod(floor(q.x)+floor(q.y),2.)<.5?.86:1.04)*(.84+.24*v)*(1.-m*.25); rough=.1; spec=.05; clear=.7; } // marble
 else if(mat==17){ b*=.93+.14*fine.g; rough=.9; back=.25; wrap=.15; } // awnings
 else if(mat==18){ b*=(.88+.2*mid.r)*(.86+.28*fine.g); rough=.95; N=bump(N,mid.b*.03+fine.g*.006); } // sand
 else { b*=(.93+.12*mid.r)*(.96+.08*fine.g); }
 if(kind==3){ o=vec4(fin(fog(lin(vC.rgb)*(1.5+uGlow*1.6),vW)),1.); return; }
 if(kind==2&&mat!=6) emit+=lin(vC.rgb)*uGlow;
 float nl=dot(N,uSun), nv=max(dot(N,V),0.02), sh=shade(vS), day=max((nl+wrap)/(1.+wrap),0.);
 float ao=mix(uDirect>.5?.58:.74,1.,smoothstep(-.1,.8,vW.y-uBase+max(N.y,0.)*2.));
 vec3 hemi=mix(uGround,uSky,N.y*.5+.5)*ao+max(-N.y*.3+.1,0.)*uSunCol*.06;
 vec3 c=b*(1.-metal)*(hemi+uSunCol*day*sh+uSunCol*max(-nl,0.)*back*sh+extra(vW,N));
 vec3 f0=mix(vec3(spec),b,metal), R=reflect(-V,N), H=normalize(uSun+V); float a2=rough*rough; a2*=a2; float nh=max(dot(N,H),0.), dn=nh*nh*(a2-1.)+1.;
 float D=a2/(3.1416*dn*dn), F=pow(1.-max(dot(H,V),0.),5.);
 c+=uSunCol*max(nl,0.)*sh*(f0+(1.-f0)*F)*min(D*.25/max(mix(nv*max(nl,.05),1.,rough*.5),.05),7.);
 float fr=pow(1.-nv,5.); c+=env(R,rough)*(f0+(1.-f0)*fr*(1.-rough*.85))*mix(1.,ao,.6)*(metal>.5?1.15:1.)*mix(.4,1.,sh);
 if(clear>0.){ float D2=.0012/(3.1416*pow(nh*nh*(.0012-1.)+1.,2.)); c+=clear*(env(R,.02)*(.035+.6*fr)+uSunCol*sh*max(nl,0.)*min(D2*.02,3.)); }
 c+=emit; c=mix(c,vec3(1.),uTint.a); o=vec4(fin(fog(c,vW)),1.); }
#endif
`;
  const VS_SH = `#version 300 es
precision highp float; layout(location=0) in vec3 aP; uniform mat4 uLVP,uM; void main(){ gl_Position=uLVP*uM*vec4(aP,1.); }`;
  const FS_SH = `#version 300 es
precision mediump float; void main(){}`;
  const VS_W = `#version 300 es
precision highp float; layout(location=0) in vec3 aP; layout(location=1) in vec4 aF; uniform mat4 uVP,uLVP; out vec3 vW; out vec4 vF; out vec4 vS;
void main(){ vW=aP; vF=aF; vS=uLVP*vec4(aP,1.); gl_Position=uVP*vec4(aP,1.); }`;
  const DEPTH = `
uniform highp sampler2D uDepth; uniform vec2 uNF;
float eyeZ(vec2 uv){ float z=texture(uDepth,uv).r*2.-1.; return 2.*uNF.x*uNF.y/(uNF.y+uNF.x-z*(uNF.y-uNF.x)); }`;
  const FS_W = `#version 300 es
precision highp float; in vec3 vW; in vec4 vF; in vec4 vS; out vec4 o; uniform vec3 uDeep,uShallow; uniform mat4 uVP; uniform sampler2D uScene; uniform float uMirror; uniform vec2 uPx;
${COMMON}${DEPTH}
#ifdef PLAIN
void main(){ vec2 p=vec2(vW.x-vF.x*uT*.95,vW.z); vec3 w=texture(uWave,vW.zx*.19+vec2(-uT*.017,uT*.013)).rgb, q=texture(uWave,p*vec2(.12,.5)+vec2(uT*.01)).rgb; vec3 n=normalize(vec3((.5-w.r)*.6+(.5-q.r)*.3,1.,(.5-w.g)*.6+(.5-q.g)*.3)); float h=w.b*.6+q.b*.4, sh=shade(vS), near=min(vF.y,vF.z);
 vec3 light=uSky*.75+uSunCol*max(uSun.y,.1)*(.3+.7*sh)*.55, V=normalize(uCam-vW); vec3 c=mix(uShallow,uDeep,smoothstep(0.,1.2,near))*light; c+=uShallow*light*h*h*h*.5*sh; float f=1.-max(dot(n,V),0.); c=mix(c,uTopC*1.1,.03+.6*f*f*f);
 float lap=near-.1-.05*sin(vW.x*2.3+uT*1.7)-.05*h, foam=max((1.-smoothstep(0.,.05,lap))*smoothstep(.3,.6,w.b),smoothstep(.86,.97,q.b)*min(abs(vF.x),2.)*.05); float s=max(dot(reflect(-V,n),uSun),0.); s*=s; s*=s; s*=s; s*=s; s*=s; c+=uSunCol*s*.7*sh;
 c=mix(c,uSky*.75+uSunCol*.62*(.35+.65*sh)+extra(vW,n),clamp(foam,0.,1.)*.86); c+=extra(vW,n)*uShallow*light*.6; o=vec4(fin(fog(c,vW)),1.); }
#else
vec4 four(vec2 u){ vec2 d=uPx*1.5; return vec4(eyeZ(u+vec2(d.x,0.)),eyeZ(u-vec2(d.x,0.)),eyeZ(u+vec2(0.,d.y)),eyeZ(u-vec2(0.,d.y))); }
float far4(vec2 u){ vec4 q=four(u); return max(max(q.x,q.y),max(q.z,q.w)); } float near4(vec2 u){ vec4 q=four(u); return min(min(q.x,q.y),min(q.z,q.w)); }
void main(){ vec2 p=vec2(vW.x-vF.x*uT*.95,vW.z);
 vec3 w1=texture(uWave,vW.xz*.085+vec2(uT*.006,uT*.011)).rgb, w2=texture(uWave,vW.zx*.19+vec2(-uT*.017,uT*.013)).rgb, w3=texture(uWave,p*.55+vec2(uT*.03,-uT*.021)).rgb;
 vec2 g=(w1.rg-.5)*.95+(w2.rg-.5)*.7+(w3.rg-.5)*.42; vec3 n=normalize(vec3(-g.x*.62,1.,-g.y*.62)), V=normalize(uCam-vW); float hgt=w1.b*.5+w2.b*.3+w3.b*.2;
 float sh=shade(vS), nv=max(dot(n,V),.02), fr=.03+.97*pow(1.-nv,5.), near=min(vF.y,vF.z), dist=distance(vW,uCam);
 vec3 light=uSky*.75+uSunCol*max(uSun.y,.1)*(.3+.7*sh)*.55; vec3 deep=uDeep*light, shal=uShallow*light;
 float thick=smoothstep(0.,1.5,near)*1.4; vec3 col; float foam;
 vec3 R=reflect(-V,n); R.y=abs(R.y); vec3 mir=env(R,.03);
 if(uMirror>.5){ vec2 uv=gl_FragCoord.xy*uPx; float zw=1./gl_FragCoord.w; float z0=eyeZ(uv); if(z0<zw){ z0=far4(uv); if(z0<zw) z0=zw+1.; } float gap=(z0-zw)*V.y; // how much water is above whatever is behind it. On the rim of a boat the depth is the boat's, so look beside it
  vec2 off=n.xz*.022*clamp(gap*2.,0.,1.); float z1=near4(uv+off); bool by=z1<zw||abs(z1-z0)>.25; vec2 ru=by?uv:uv+off; float g2=max((min(by?z0:z1,zw+9.)-zw)*V.y,0.); // next to something solid, look straight down instead
  vec3 under=texture(uScene,ru).rgb; float a=1.-exp(-g2*2.1); col=mix(under*mix(vec3(1.),uShallow*2.6,.55),mix(shal,deep,smoothstep(.2,1.5,g2+thick*.35)),a);
  foam=1.-smoothstep(.02,.075+.05*sin(uT*1.6+vW.x*2.)*w3.b+hgt*.09,gap);
  vec4 q; float st=.22; vec3 pos=vW; for(int i=0;i<13;i++){ pos+=R*st; st*=1.24; q=uVP*vec4(pos,1.); vec2 s=q.xy/q.w*.5+.5; if(s.x<0.||s.y<0.||s.x>1.||s.y>1.) break; float d=eyeZ(s); if(d<q.w-.02&&d>q.w-st*1.7-.3){ vec2 e=min(s,1.-s); mir=mix(mir,texture(uScene,s).rgb,smoothstep(0.,.08,min(e.x,e.y))); break; } }
 } else { col=mix(shal,deep,smoothstep(0.,1.2,near)); foam=1.-smoothstep(.05,.13,near-.04*hgt); }
 col+=shal*pow(hgt,3.)*.5*sh; col=mix(col,mir,fr*.92+.02);
 vec3 h=normalize(uSun+V); float nh=max(dot(n,h),0.); col+=uSunCol*sh*(pow(nh,220.)*3.2+pow(nh,28.)*.09);
 float lap=near-.1-.05*sin(vW.x*2.3+uT*1.7)-.05*hgt; foam=max(foam*.95,1.-smoothstep(0.,.05,lap)); foam=max(foam,(1.-smoothstep(.0,.03,abs(lap-.13-.05*sin(uT*.8+vW.x*.7))))*.4*w3.b);
 foam*=smoothstep(.28,.62,w2.b*.5+w3.b*.65+foam*.25); foam=max(foam,smoothstep(.86,.97,texture(uWave,p*vec2(.05,.42)).b)*smoothstep(.55,.9,w2.b)*min(abs(vF.x),2.)*.06);
 col=mix(col,(uSky*.75+uSunCol*.62*(.35+.65*sh)+extra(vW,n)),clamp(foam,0.,1.)*.86); col+=extra(vW,n)*shal*.6; o=vec4(fin(fog(col,vW)),1.); }
#endif
`;
  const VS_SKY = `#version 300 es
precision highp float; out vec2 vP; void main(){ vP=vec2((gl_VertexID<<1)&2,gl_VertexID&2)*2.-1.; gl_Position=vec4(vP,.9999,1.); }`;
  const FS_SKY = `#version 300 es
precision highp float; in vec2 vP; out vec4 o; uniform mat4 uIVP; uniform vec3 uTop,uHor; uniform float uStars; ${COMMON}
float hs(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
void main(){ vec4 a=uIVP*vec4(vP,1.,1.); vec3 d=normalize(a.xyz/a.w-uCam); float y=d.y; vec3 c=mix(uHor,uTop,smoothstep(-.02,.42,y))*1.35; float s=max(dot(d,uSun),0.);
 
#ifndef PLAIN
 vec2 q=d.xz/(max(y,.0)+.12); float m=texture(uGrain,q*.028+uT*.0006).r*.62+texture(uGrain,q*.09-uT*.0009).r*.3+texture(uGrain,q*.31).b*.08; float k=smoothstep(.5,.78,m)*smoothstep(.02,.2,y); // thin high clouds
 c=mix(c,(uHor*.55+uSky*.35+uSunCol*(.16+.3*pow(s,6.)))*1.15,k*.62);
#else
 float k=0.;
#endif
 c+=uSunCol*(smoothstep(.9985,.9992,s)*4.+pow(s,60.)*.22+pow(s,8.)*.05);
 if(uStars>0.){ float az=atan(d.x,-d.z); vec2 u=vec2(az*60.,y*90.); vec2 g=floor(u); float r=hs(g); if(r>.985&&y>0.){ float l=length(fract(u)-.5); c+=uStars*(1.-k)*smoothstep(.26,0.,l)*(.6+.4*sin(uT*2.+r*900.))*1.6; } }
 o=vec4(fin(c),1.); }`;
  const VS_P = `#version 300 es
precision highp float; layout(location=0) in vec2 aQ; layout(location=1) in vec4 aPS; layout(location=2) in vec4 aCol; layout(location=3) in vec4 aX; uniform mat4 uVP; uniform vec3 uR,uU; out vec2 vQ; out vec4 vCol; flat out float vK;
void main(){ float c=cos(aX.x),s=sin(aX.x); vec2 q=mat2(c,s,-s,c)*(aQ*vec2(1.,aX.z)); vec3 w=aPS.xyz; if(aX.y>2.5) w+=vec3(q.x,0.,q.y)*aPS.w; else w+=(uR*q.x+uU*q.y)*aPS.w; vQ=aQ; vCol=aCol; vK=aX.y; gl_Position=uVP*vec4(w,1.); }`;
  const FS_P = `#version 300 es
precision highp float; in vec2 vQ; in vec4 vCol; flat in float vK; out vec4 o; uniform float uDirect; // colour is premultiplied; alpha 0 adds light
void main(){ float r=length(vQ); float a=1.; if(vK<.5){ if(vQ.x+vQ.y>.2) discard; } else if(vK<1.5||vK>2.5){ a=smoothstep(1.,.0,r); a*=a; } else { a=1.-smoothstep(.8,1.,r); if(a<=0.) discard; }
 vec4 c=vCol; if(uDirect<.5){ if(c.a>.001){ vec3 q=c.rgb/c.a; c.rgb=q*q*1.35*c.a; } else c.rgb=c.rgb*(c.rgb+.35)*1.5; } o=c*a; }`;
  const VS_T = `#version 300 es
precision highp float; layout(location=0) in vec3 aP; layout(location=1) in vec2 aUV; layout(location=2) in vec4 aN; uniform mat4 uVP,uLVP; out vec2 vUV; out vec3 vW; out vec4 vN; out vec4 vS;
void main(){ vUV=aUV; vW=aP; vN=aN; vS=uLVP*vec4(aP+aN.xyz*.03,1.); gl_Position=uVP*vec4(aP,1.); }`;
  const FS_T = `#version 300 es
precision highp float; in vec2 vUV; in vec3 vW; in vec4 vN; in vec4 vS; out vec4 o; uniform sampler2D uTex; ${COMMON}
void main(){ vec4 t=texture(uTex,vUV); if(t.a<.4) discard; vec3 b=lin(t.rgb/max(t.a,.01)); vec3 n=vN.xyz; vec3 c=b*(mix(uGround,uSky,n.y*.5+.5)+uSunCol*max(dot(n,uSun),0.)*shade(vS)+extra(vW,n))+b*uGlow*vN.w*1.3; o=vec4(fin(fog(c,vW)),1.); }`;
  // finishing passes: they all fill the screen
  const FS_AO = `#version 300 es
precision highp float; in vec2 vP; out vec4 o; uniform vec2 uTan, uPx; ${DEPTH}
vec3 at(vec2 uv){ float z=eyeZ(uv); return vec3((uv*2.-1.)*uTan*z,-z); }
// starts from the middle of a dot: on the border between two, rounding drew a faint line across the picture
void main(){ vec2 uv=(floor((vP*.5+.5)/uPx-.25)+.5)*uPx; vec3 P=at(uv); if(-P.z>90.){ o=vec4(1.); return; } vec3 r=at(uv+vec2(uPx.x,0.))-P, l=P-at(uv-vec2(uPx.x,0.)), u=at(uv+vec2(0.,uPx.y))-P, d=P-at(uv-vec2(0.,uPx.y));
 vec3 n=normalize(cross(abs(r.z)<abs(l.z)?r:l,abs(u.z)<abs(d.z)?u:d)); float a=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.283, s=0., R=.75;
 vec2 k=R/(uTan*-P.z)*.5; for(int i=0;i<12;i++){ float f=(float(i)+.5)/12., t=a+float(i)*2.39996; vec3 q=at(uv+vec2(cos(t),sin(t))*k*f)-P; float v=dot(q,q), c=dot(q,n)-.012*-P.z*.1; float w=max(R*R-v,0.); s+=w*w*w*max(c,0.)/(v+.02); }
 o=vec4(clamp(1.-s*5./(12.*pow(R,6.))*.62,0.,1.)); }`;
  const FS_BLUR = `#version 300 es
precision highp float; in vec2 vP; out vec4 o; uniform sampler2D uTex; uniform vec2 uPx; ${DEPTH}
void main(){ vec2 uv=vP*.5+.5; float z=eyeZ(uv), s=0., w=0.; for(int i=0;i<16;i++){ vec2 q=uv+(vec2(float(i&3),float(i>>2))-1.5)*uPx; float k=max(0.,1.-abs(eyeZ(q)-z)*1.6)+.001; s+=texture(uTex,q).r*k; w+=k; } o=vec4(s/w); }`;
  const FS_DOWN = `#version 300 es
precision highp float; in vec2 vP; out vec4 o; uniform sampler2D uTex; uniform vec2 uPx;
void main(){ vec2 u=vP*.5+.5; vec3 c=texture(uTex,u).rgb*.25; for(int i=0;i<4;i++){ vec2 d=vec2(float(i&1)*2.-1.,float(i>>1)*2.-1.); c+=texture(uTex,u+d*uPx).rgb*.125+texture(uTex,u+d*uPx*2.).rgb*.0625; } o=vec4(min(c,vec3(12.)),1.); }`;
  const FS_UP = `#version 300 es
precision highp float; in vec2 vP; out vec4 o; uniform sampler2D uTex; uniform vec2 uPx; uniform float uK;
void main(){ vec2 u=vP*.5+.5; vec3 c=texture(uTex,u).rgb*.25; for(int i=0;i<4;i++){ vec2 d=vec2(float(i&1)*2.-1.,float(i>>1)*2.-1.); c+=texture(uTex,u+d*uPx).rgb*.0625+texture(uTex,u+(i<2?vec2(d.x,0.):vec2(0.,d.x))*uPx).rgb*.125; } o=vec4(c*uK,1.); }`;
  const FS_END = `#version 300 es
precision highp float; in vec2 vP; out vec4 o; uniform sampler2D uScene, uAO, uGlowT, uSoft; uniform vec4 uFocus; uniform float uUseAO, uBloom, uT; ${DEPTH}${TONE}
void main(){ vec2 uv=vP*.5+.5; vec3 c=texture(uScene,uv).rgb; float z=eyeZ(uv); if(uUseAO>.5){ float a=texture(uAO,uv).r; a=mix(a,1.,smoothstep(50.,90.,z)); c*=mix(vec3(a),vec3(1.),vec3(.0,.03,.07)*(1.-a))*1.; }
 float k=clamp((abs(z-uFocus.x)-uFocus.y)*uFocus.z,0.,1.); k*=k*(3.-2.*k); if(k>.001) c=mix(c,texture(uSoft,uv).rgb,k*uFocus.w); // the miniature look: sharp near the frog, soft far off
 vec3 g=texture(uGlowT,uv).rgb; c+=max(g-.0,0.)*uBloom; vec2 v=vP; c*=1.-.16*smoothstep(.5,1.9,dot(v,v));
 c=tone(c); o=vec4(c+(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)/255.,1.); }`;

  /* ---------------- renderer ---------------- */
  const EXP = 0.62;
  /** opt.full: start with the full picture even without a graphics chip (for tests and pictures). */
  function create(canvas, opt = {}) {
    const gl = canvas.getContext('webgl2', { antialias: true, alpha: false, powerPreference: 'high-performance' });
    if (!gl) return null;
    const half = gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float'), who = gl.getExtension('WEBGL_debug_renderer_info');
    const slowGpu = !opt.full && /swiftshader|llvmpipe|software|basic render/i.test(who ? gl.getParameter(who.UNMASKED_RENDERER_WEBGL) : ''); // no graphics chip: start simple
    const compile = (vs, fs) => {
      const p = gl.createProgram();
      for (const [t, src] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) { const s = gl.createShader(t); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error('shader: ' + gl.getShaderInfoLog(s)); gl.attachShader(p, s); }
      gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS) && !gl.isContextLost()) throw new Error('link: ' + gl.getProgramInfoLog(p));
      const u = {}, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS) || 0;
      for (let i = 0; i < n; i++) { const a = gl.getActiveUniform(p, i); u[a.name] = gl.getUniformLocation(p, a.name); }
      return { p, u };
    };
    const SHADERS = { main: [VS, FS], shadow: [VS_SH, FS_SH], water: [VS_W, FS_W], sky: [VS_SKY, FS_SKY], part: [VS_P, FS_P], text: [VS_T, FS_T] }, built = {};
    const plain = () => gfx.fx === 0, P = {}; // made when first needed, so a weak computer never builds the big ones
    for (const k in SHADERS) Object.defineProperty(P, k, { get: () => { const two = k !== 'shadow' && k !== 'part' && plain(), id = k + two; return built[id] || (built[id] = compile(SHADERS[k][0], two ? SHADERS[k][1].replace('es\n', 'es\n#define PLAIN\n') : SHADERS[k][1])); } });
    const picture = (unit, S, data, fmt = gl.RGBA) => { const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, S, S, 0, fmt, gl.UNSIGNED_BYTE, data); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); const an = gl.getExtension('EXT_texture_filter_anisotropic'); if (an && !slowGpu) gl.texParameterf(gl.TEXTURE_2D, an.TEXTURE_MAX_ANISOTROPY_EXT, 4); gl.activeTexture(gl.TEXTURE0); return t; };
    picture(2, 256, grainTexture()); picture(3, 256, waveTexture());

    /* the finishing passes need pictures that can hold very bright light */
    let post = null, rt = null;
    const samples = half ? Math.min(4, gl.getParameter(gl.MAX_SAMPLES)) : 0;
    const target = (w, h, fmt, filter = gl.LINEAR) => { const t = gl.createTexture(), f = gl.createFramebuffer(); gl.activeTexture(gl.TEXTURE7); gl.bindTexture(gl.TEXTURE_2D, t); gl.texStorage2D(gl.TEXTURE_2D, 1, fmt, w, h); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, filter], [gl.TEXTURE_MAG_FILTER, filter], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v); gl.bindFramebuffer(gl.FRAMEBUFFER, f); if (fmt !== gl.DEPTH_COMPONENT24) gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); gl.activeTexture(gl.TEXTURE0); return { t, f, w, h }; };
    const drop = () => { if (!rt) return; for (const q of [rt.scene, rt.depth, rt.ao, rt.ao2, ...rt.mips, ...rt.ups]) { gl.deleteTexture(q.t); gl.deleteFramebuffer(q.f); } gl.deleteRenderbuffer(rt.rc); gl.deleteRenderbuffer(rt.rd); gl.deleteFramebuffer(rt.ms); rt = null; };
    function targets(W, H) {
      if (rt && rt.W === W && rt.H === H) return true; drop();
      const F = gl.RGBA16F, w2 = Math.max(1, W >> 1), h2 = Math.max(1, H >> 1); rt = { W, H, scene: target(W, H, F), depth: target(W, H, gl.DEPTH_COMPONENT24, gl.NEAREST), ao: target(w2, h2, gl.R8), ao2: target(w2, h2, gl.R8), mips: [], ups: [] };
      for (let i = 0, w = w2, h = h2; i < 5; i++) { rt.mips.push(target(w, h, F)); rt.ups.push(target(w, h, F)); w = Math.max(1, w >> 1); h = Math.max(1, h >> 1); }
      rt.rc = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, rt.rc); gl.renderbufferStorageMultisample(gl.RENDERBUFFER, samples, F, W, H); rt.rd = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, rt.rd); gl.renderbufferStorageMultisample(gl.RENDERBUFFER, samples, gl.DEPTH_COMPONENT24, W, H);
      rt.ms = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, rt.ms); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.RENDERBUFFER, rt.rc); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, rt.rd); let ok = gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE;
      gl.bindFramebuffer(gl.FRAMEBUFFER, rt.scene.f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, rt.depth.t, 0); ok = ok && gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE; gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      if (!ok) drop(); return ok;
    }
    const resolve = () => { gl.bindFramebuffer(gl.READ_FRAMEBUFFER, rt.ms); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, rt.scene.f); gl.blitFramebuffer(0, 0, rt.W, rt.H, 0, 0, rt.W, rt.H, gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT, gl.NEAREST); };
    const NEAR = 0.5, FAR = 260;
    const bind = (unit, t) => { gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t); gl.activeTexture(gl.TEXTURE0); };
    /** Run one full-screen pass into `to` (or the screen). */
    function pass(q, to, set) { gl.bindFramebuffer(gl.FRAMEBUFFER, to ? to.f : null); gl.viewport(0, 0, to ? to.w : canvas.width, to ? to.h : canvas.height); gl.useProgram(q.p); gl.uniform1i(q.u.uDepth || null, 5); gl.uniform2f(q.u.uNF || null, NEAR, FAR); set(q.u); gl.bindVertexArray(emptyVao); gl.drawArrays(gl.TRIANGLES, 0, 3); }
    function finish(cam, env, t) {
      post = post || { ao: compile(VS_SKY, FS_AO), blur: compile(VS_SKY, FS_BLUR), down: compile(VS_SKY, FS_DOWN), up: compile(VS_SKY, FS_UP), end: compile(VS_SKY, FS_END) };
      gl.disable(gl.DEPTH_TEST); gl.disable(gl.CULL_FACE); gl.disable(gl.BLEND); gl.depthMask(false); bind(5, rt.depth.t);
      const { W, H, mips, ups } = rt, tan = Math.tan(cam.fovy / 2), useAO = gfx.fx > 1;
      if (useAO) { pass(post.ao, rt.ao, (u) => { gl.uniform2f(u.uTan, tan * W / H, tan); gl.uniform2f(u.uPx, 1 / W, 1 / H); }); bind(6, rt.ao.t); pass(post.blur, rt.ao2, (u) => { gl.uniform1i(u.uTex, 6); gl.uniform2f(u.uPx, 2 / W, 2 / H); }); }
      let from = rt.scene, fw = W, fh = H; for (const m of mips) { bind(6, from.t); pass(post.down, m, (u) => { gl.uniform1i(u.uTex, 6); gl.uniform2f(u.uPx, 1 / fw, 1 / fh); }); from = m; fw = m.w; fh = m.h; }
      let low = mips[mips.length - 1]; for (let i = mips.length - 2; i >= 0; i--) { const m = mips[i], o = ups[i]; bind(6, m.t); pass(post.up, o, (u) => { gl.uniform1i(u.uTex, 6); gl.uniform1f(u.uK, 0.42); gl.uniform2f(u.uPx, 1 / m.w, 1 / m.h); }); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); bind(6, low.t); pass(post.up, o, (u) => { gl.uniform1i(u.uTex, 6); gl.uniform1f(u.uK, 0.58); gl.uniform2f(u.uPx, 1 / low.w, 1 / low.h); }); gl.disable(gl.BLEND); low = o; }
      const f = Math.hypot(cam.eye[0] - cam.at[0], cam.eye[1] - cam.at[1], cam.eye[2] - cam.at[2]); bind(4, rt.scene.t); bind(6, low.t); bind(7, mips[0].t); bind(1, useAO ? rt.ao2.t : null);
      pass(post.end, null, (u) => { gl.uniform1i(u.uScene, 4); gl.uniform1i(u.uGlowT, 6); gl.uniform1i(u.uSoft, 7); gl.uniform1i(u.uAO, 1); gl.uniform1f(u.uUseAO, useAO ? 1 : 0); gl.uniform1f(u.uBloom, env.bloom === undefined ? 0.07 : env.bloom); gl.uniform1f(u.uExp, env.exp || EXP); gl.uniform4f(u.uFocus, f, f * 0.24, 1 / (f * 0.5), cam.soft === undefined ? 0.85 : cam.soft); });
      gl.enable(gl.DEPTH_TEST); gl.depthMask(true);
    }

    const SM = 2048, depth = gl.createTexture(), fbo = gl.createFramebuffer();
    gl.bindTexture(gl.TEXTURE_2D, depth); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.DEPTH_COMPONENT24, SM, SM);
    for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE], [gl.TEXTURE_COMPARE_FUNC, gl.LEQUAL], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
    gl.bindFramebuffer(gl.FRAMEBUFFER, fbo); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, depth, 0); gl.drawBuffers([gl.NONE]); gl.readBuffer(gl.NONE); gl.bindFramebuffer(gl.FRAMEBUFFER, null);

    const buffer = (data, loc, size, type = gl.FLOAT, nrm = false) => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, size, type, nrm, 0, 0); return b; };
    /** Upload a Build. */
    function mesh(b) {
      const vao = gl.createVertexArray(); gl.bindVertexArray(vao);
      const bufs = [buffer(b.p.done(), 0, 3), buffer(b.n.done(), 1, 4, gl.BYTE, true), buffer(b.c.done(), 2, 4, gl.UNSIGNED_BYTE, true)];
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
    /** signs: [{text, x,y,z, w,h, yaw, bg, fg, font, glow, round, flat, rim}]: words painted on a canvas, then put in the world.
     *  flat: lying on the ground, like the names on a map, with x and z in the middle. rim: a coloured edge around the letters. */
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
        if (s.rim) { x.strokeStyle = s.rim; x.lineWidth = fs * 0.26; x.lineJoin = 'round'; lines.forEach((l, j) => x.strokeText(l, w / 2, h * (j + 0.53) / lines.length)); }
        lines.forEach((l, j) => x.fillText(l, w / 2, h * (j + 0.53) / lines.length)); x.restore();
        const u0 = (cx + 2) / S, v0 = (cy + 2) / S, u1 = (cx + 2 + w) / S, v1 = (cy + 2 + h) / S, a = s.yaw || 0, C = Math.cos(a), Q = Math.sin(a), hw = s.w / 2;
        const L = [s.x - C * hw, s.z + Q * hw], R = [s.x + C * hw, s.z - Q * hw], q = [[L, s.y, u0, v1], [R, s.y, u1, v1], [R, s.y + s.h, u1, v0], [L, s.y + s.h, u0, v0]];
        if (s.flat) { [[-hw, 0.5], [hw, 0.5], [hw, -0.5], [-hw, -0.5]].forEach((o, j) => { q[j][0] = [s.x + o[0], s.z + o[1] * s.h]; q[j][1] = s.y; }); for (const j of [0, 1, 2, 0, 2, 3]) { p.push(q[j][0][0], q[j][1], q[j][0][1]); uv.push(q[j][2], q[j][3]); n.push(0, 1, 0, s.glow || 0); } return; }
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
      gl, mesh, free, waterMesh, signMesh, stats, slowGpu, shadows: !slowGpu,
      fx: !half ? 0 : slowGpu ? 0 : 2, best: half ? 2 : 0,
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
        const W = canvas.width, H = canvas.height, vp = M4.mul(M4.persp(cam.fovy, W / H, NEAR, FAR), M4.look(cam.eye, cam.at));
        if (gfx.fx > 0 && !targets(W, H)) { gfx.fx = gfx.best = 0; } if (gfx.fx === 0) drop();
        const big = gfx.fx > 0;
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
        gl.bindFramebuffer(gl.FRAMEBUFFER, big ? rt.ms : null); gl.bindTexture(gl.TEXTURE_2D, depth); gl.viewport(0, 0, W, H); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
        const common = (q) => {
          const u = q.u; gl.useProgram(q.p); gl.uniformMatrix4fv(u.uVP || null, false, vp); gl.uniformMatrix4fv(u.uLVP || null, false, lvp);
          gl.uniform3fv(u.uCam || null, cam.eye); gl.uniform3fv(u.uSun || null, env.sun); gl.uniform3fv(u.uSunCol || null, env.sunCol); gl.uniform3fv(u.uSky || null, env.amb); gl.uniform3fv(u.uGround || null, env.gnd);
          gl.uniform3fv(u.uFog || null, env.hor); gl.uniform4f(u.uFogR || null, env.fog[0] * (cam.far || 1), env.fog[1] * (cam.far || 1), env.fog[2], 0); gl.uniform1f(u.uT || null, t); gl.uniform1f(u.uGlow || null, env.glow);
          gl.uniform4fv(u.uLamp || null, scene.lamp || [0, 0, 0, 0]); gl.uniform3fv(u.uLampCol || null, env.lampCol || [1, 0.8, 0.5]);
          const b = scene.beam; gl.uniform4f(u.uBeam || null, b ? b.x : 0, 0, b ? b.z : 0, b ? b.s : 0); gl.uniform4f(u.uBeamP || null, b ? Math.sin(b.a) : 0, b ? Math.cos(b.a) : 1, 0.985, 0);
          gl.uniform3fv(u.uTopC || null, env.top); gl.uniform3fv(u.uHorC || null, env.hor); gl.uniform1f(u.uDirect || null, big ? 0 : 1); gl.uniform1f(u.uExp || null, env.exp || EXP); gl.uniform1i(u.uGrain || null, 2); gl.uniform1i(u.uWave || null, 3);
          gl.uniform1i(u.uShadow || null, 0); gl.uniform1f(u.uShadowOn || null, gfx.shadows ? 1 : 0);
        };
        const M = P.main, u = M.u; common(M); gl.uniform1f(u.uTime || null, t); list.sort((a, b) => (a.M === IDENT) - (b.M === IDENT)); // the ground last: what stands on it hides much of it
        for (const d of list) { gl.uniformMatrix4fv(u.uM, false, d.M); gl.uniform4fv(u.uTint, d.t); gl.uniform1f(u.uBase, d.base); gl.bindVertexArray(d.m.vao); gl.drawArrays(gl.TRIANGLES, 0, d.m.n); stats.draws++; stats.tris += d.m.n / 3; }
        gl.disable(gl.CULL_FACE);
        if (scene.signs) { common(P.text); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, scene.signs.tex); gl.activeTexture(gl.TEXTURE0); gl.uniform1i(P.text.u.uTex, 1); gl.bindVertexArray(scene.signs.vao); gl.drawArrays(gl.TRIANGLES, 0, scene.signs.n); }
        common(P.sky); gl.depthFunc(gl.LEQUAL); gl.uniformMatrix4fv(P.sky.u.uIVP, false, M4.inv(vp)); gl.uniform3fv(P.sky.u.uTop, env.top); gl.uniform3fv(P.sky.u.uHor, env.hor); gl.uniform1f(P.sky.u.uStars, env.stars || 0); gl.bindVertexArray(emptyVao); gl.drawArrays(gl.TRIANGLES, 0, 3);
        if (scene.water) {
          const mirror = gfx.fx > 1; if (mirror) { resolve(); gl.bindFramebuffer(gl.FRAMEBUFFER, rt.ms); bind(4, rt.scene.t); bind(5, rt.depth.t); }
          common(P.water); const u = P.water.u; gl.uniform3fv(u.uDeep, env.deep); gl.uniform3fv(u.uShallow, env.shallow); gl.uniform1f(u.uMirror, mirror ? 1 : 0); gl.uniform1i(u.uScene, 4); gl.uniform1i(u.uDepth, 5); gl.uniform2f(u.uNF, NEAR, FAR); gl.uniform2f(u.uPx, 1 / W, 1 / H);
          gl.bindVertexArray(scene.water.vao); gl.drawArrays(gl.TRIANGLES, 0, scene.water.n);
        }
        if (pn) {
          const v = M4.look(cam.eye, cam.at); gl.useProgram(P.part.p); gl.uniform1f(P.part.u.uDirect, big ? 0 : 1); gl.uniformMatrix4fv(P.part.u.uVP, false, vp); gl.uniform3f(P.part.u.uR, v[0], v[4], v[8]); gl.uniform3f(P.part.u.uU, v[1], v[5], v[9]);
          gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false);
          gl.bindVertexArray(pvao); gl.bindBuffer(gl.ARRAY_BUFFER, pbuf); gl.bufferSubData(gl.ARRAY_BUFFER, 0, pd.subarray(0, pn * 12)); gl.drawArraysInstanced(gl.TRIANGLES, 0, 6, pn); gl.depthMask(true); gl.disable(gl.BLEND);
        }
        if (big) { resolve(); finish(cam, env, t); }
        gl.bindVertexArray(null); list = []; pn = 0; gfx.vp = vp;
      },
      /** World point to 0..1 screen position (y down), or null if behind. */
      project(x, y, z) { const m = gfx.vp; if (!m) return null; const w = m[3] * x + m[7] * y + m[11] * z + m[15]; if (w <= 0) return null; return [(m[0] * x + m[4] * y + m[8] * z + m[12]) / w * 0.5 + 0.5, 0.5 - (m[1] * x + m[5] * y + m[9] * z + m[13]) / w * 0.5]; },
    };
    return gfx;
  }
  HO.GL = { create, Build, KIND, MAT, M4, norm };
})(window.HO);
