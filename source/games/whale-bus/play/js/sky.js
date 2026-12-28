// The sky: colours for five times of day, a sea of cotton clouds, and the clouds that float above it.
import { T, U, V, SKY, lin, lerp, clamp, rng, smooth, TAU } from './kit.js';

/* ---------- the times of day ---------- */
const deg = Math.PI / 180;
const time = (top, mid, hor, halo, haloK, sun, sunK, at, atK, al, alK, lit, dim, rim, elev, azim, glow, stars) => ({ uTop: lin(top), uMid: lin(mid), uHor: lin(hor), uHalo: lin(halo).multiplyScalar(haloK), uSun: lin(sun).multiplyScalar(sunK), uAmbTop: lin(at).multiplyScalar(atK), uAmbLow: lin(al).multiplyScalar(alK), uCloudLit: lin(lit), uCloudDim: lin(dim), uRim: lin(rim), elev, azim, glow, stars });
export const TIMES = [
  /* morning */ time('#3fa2ea', '#9fdcf3', '#ffe0c0', '#ffcf85', .62, '#ffe2b4', 1.16, '#9fc4f6', .74, '#ffc4c4', .5, '#fff4e4', '#c79fdc', '#fff0d6', 30, 42, 0, 0),
  /* day     */ time('#1279dc', '#5fc2f6', '#d3f3f6', '#fff2cc', .4, '#fff1d2', 1.24, '#9cc4fb', .8, '#cfd2f6', .56, '#ffffff', '#8caeee', '#ffffff', 50, 75, 0, 0),
  /* gold    */ time('#4a68e0', '#ff9fae', '#ffd3a6', '#ffb27c', .62, '#ffcfa8', 1.24, '#aaa8fa', .92, '#ffb4b4', .55, '#ffeadb', '#ba8ae2', '#ffe4cc', 17, 118, .45, .05),
  /* dusk    */ time('#23256f', '#77469f', '#ff8c78', '#ff7a5c', .8, '#ffa088', .96, '#7f7ce0', .92, '#c0669c', .62, '#f2a3b0', '#563f92', '#ffa6a0', 9, 140, .9, .5),
  /* night   */ time('#0f0c3c', '#2a2780', '#6a59c4', '#9a86f5', .3, '#c9c0ff', .76, '#7b76e0', .95, '#5b50b8', .76, '#a99cf0', '#352a84', '#d2c6ff', 46, 200, 1, 1),
];
const keysOf = Object.keys(TIMES[0]).filter(k => k[0] === 'u');
export const sky = { t: 0, target: 0, speed: .12, az: 215, to: 215 }; // az: which way the light comes from, in degrees. It follows the story around, so there is always sun on the island ahead
export function setTime(t) {
  sky.t = t; const i = clamp(Math.floor(t), 0, 3), f = clamp(t - i), a = TIMES[i], b = TIMES[i + 1];
  for (const k of keysOf) U[k].value.copy(a[k]).lerp(b[k], f);
  // the sun sinks in the west; for the night the light comes back up as the moon, so dip it while the sky is darkest
  let el = lerp(a.elev, b.elev, f), k = 1; const az = sky.az; if (i === 3) k = Math.abs(f * 2 - 1);
  if (i === 3) { el = f < .5 ? lerp(9, 3, f * 2) : lerp(20, 46, f * 2 - 1); }
  U.uSunDir.value.set(Math.cos(el * deg) * Math.sin(az * deg), Math.sin(el * deg), Math.cos(el * deg) * Math.cos(az * deg)); U.uSun.value.multiplyScalar(k);
  U.uGlow.value = lerp(a.glow, b.glow, f); U.uStars.value = lerp(a.stars, b.stars, f); U.uGlory.value = smooth(1.9, 1.2, t);
}

/* ---------- a texture of puffs, painted once by the graphics card ---------- */
export function bakePuffs(renderer) {
  const rt = new T.WebGLRenderTarget(512, 512, { wrapS: T.RepeatWrapping, wrapT: T.RepeatWrapping, generateMipmaps: true, minFilter: T.LinearMipmapLinearFilter, magFilter: T.LinearFilter, depthBuffer: false, anisotropy: 4 });
  const m = new T.ShaderMaterial({ depthTest: false, depthWrite: false, vertexShader: 'varying vec2 u; void main(){ u = uv; gl_Position = vec4(position.xy, 0., 1.); }', fragmentShader: /* glsl */`
    varying vec2 u;
    vec3 h3(vec2 p) { vec3 q = vec3(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)), dot(p, vec2(419.2, 371.9))); return fract(sin(q) * 43758.5453); }
    float smax(float a, float b, float k) { float h = max(k - abs(a - b), 0.) / k; return max(a, b) + h * h * k * .25; }
    float puffs(vec2 p, float n, float s) { p *= n; vec2 i = floor(p), f = fract(p); float h = 0.;
      for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 g = vec2(x, y); vec3 r = h3(mod(i + g, n) + s); vec2 d = g + .5 + (r.xy - .5) * .8 - f; float R = .62 + .42 * r.z, q = 1. - dot(d, d) / (R * R); h = smax(h, q > 0. ? sqrt(q) * R : 0., .16); }
      return h; }
    float H(vec2 p) { return puffs(p, 5., 3.) * .64 + puffs(p, 11., 17.) * .26 + puffs(p, 24., 41.) * .10; }
    void main() { float e = 1.2 / 512., h = H(u); vec2 g = vec2(H(u + vec2(e, 0.)) - H(u - vec2(e, 0.)), H(u + vec2(0., e)) - H(u - vec2(0., e))) / (2. * e); gl_FragColor = vec4(h, clamp(g / 26. + .5, 0., 1.), puffs(u, 27., 41.)); }` });
  const s = new T.Scene(), q = new T.Mesh(new T.PlaneGeometry(2, 2), m); q.frustumCulled = false; s.add(q);
  const old = renderer.getRenderTarget(); renderer.setRenderTarget(rt); renderer.render(s, new T.Camera()); renderer.setRenderTarget(old); m.dispose(); q.geometry.dispose();
  U.uPuff.value = rt.texture;
}

/* ---------- the dome ---------- */
function dome() {
  const m = new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, uniforms: U, vertexShader: 'varying vec3 d; void main(){ d = position; vec4 p = projectionMatrix * mat4(mat3(modelViewMatrix)) * vec4(position, 1.); gl_Position = p.xyww; }', fragmentShader: /* glsl */`
    varying vec3 d; uniform vec3 uCloudLit, uCloudDim, uSun; uniform float uTime, uStars, uAurora, uSing, uGlow; uniform sampler2D uPuff; ${SKY}
    float h13(vec3 p) { p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
    void main() {
      vec3 n = normalize(d), c = skyColor(n); float y = max(n.y, 0.);
      float s = dot(n, uSunDir); c += uSun * (smoothstep(.9986, .9991, s) * 1.6 + pow(max(s, 0.), 380.) * .7) * (1. - uStars);
      // far feathery clouds
      vec2 q = n.xz / (y + .16); float a = texture2D(uPuff, q * vec2(.055, .02) + uTime * .0006).r, b = texture2D(uPuff, q.yx * vec2(.022, .06) + .4 - uTime * .0004).r;
      float w = smoothstep(.6, 1.02, a * .62 + b * .55) * smoothstep(.02, .2, y) * (1. - smoothstep(.5, .95, y)); c = mix(c, uCloudLit, w * .42 * (1. - uStars * .7));
      if (uStars > .01) {
        for (int i = 0; i < 2; i++) { float k = i == 0 ? 70. : 128.; vec3 p = n * k, id = floor(p), f = fract(p) - .5; float r = h13(id + float(i) * 19.); if (r > .972) { float tw = .6 + .4 * sin(uTime * (1. + r * 3.) + r * 900.); c += mix(vec3(1., .9, .7), vec3(.75, .87, 1.), fract(r * 77.)) * smoothstep(.3, .0, length(f)) * tw * uStars * smoothstep(.0, .25, n.y) * (i == 0 ? 1.5 : .7); } }
        float az = atan(n.x, n.z); vec2 ci = n.xz / max(length(n.xz), .001);  // northern lights, which sway with the song
        for (int i = 0; i < 3; i++) { float fi = float(i), t = uTime * (.05 + .015 * fi) + fi * 2.1; float line = .25 + fi * .085 + .09 * sin(az * 2. + t * 3.) + .05 * sin(az * 5. - t * 5.) + uSing * .03 * sin(az * 9. + uTime * 3.);
          float cur = smoothstep(line - .015, line + .02, y) * exp(-(y - line) * (5.2 - uSing * 1.6)); float ray = .55 + .45 * texture2D(uPuff, ci * (.42 + fi * .1) + t * .1).r + .25 * sin(az * 46. + sin(az * 13. + t * 8.) * 2.);
          c += mix(vec3(.16, 1., .62), vec3(.62, .3, 1.), smoothstep(line, line + .28, y) + fi * .12) * cur * ray * uAurora * (.34 + .3 * uSing); }
      }
      gl_FragColor = vec4(c, 1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }` });
  const o = new T.Mesh(new T.SphereGeometry(1, 48, 32), m); o.frustumCulled = false; o.renderOrder = -10; return o;
}

/* ---------- cotton ---------- */
const COTTON = /* glsl */`
uniform vec3 uSun, uCloudLit, uCloudDim, uRim; uniform float uTime, uFog, uGlory, uStars; uniform sampler2D uPuff; uniform vec4 uWhale; ${SKY}
vec3 cotton(vec3 N, vec3 W, float deep, float sh, float edge, float haze) {
  vec3 d = W - cameraPosition; float L = length(d); d /= L; float nl = dot(N, uSunDir), e = uSunDir.y;
  float lit = smoothstep(e * .55 - .62, e * .4 + .62, nl) * mix(.35, 1., deep); lit *= mix(.5, 1., sh);
  vec3 c = mix(uCloudDim, uCloudLit, lit) * mix(.8, .93, lit);
  float s = max(dot(d, uSunDir), 0.), rim = 1. - max(dot(N, -d), 0.); c += uHalo * pow(s, 5.) * .34 * (.3 + rim); c = mix(c, uCloudLit * .95, pow(rim, 3.) * edge);
  float f = 1. - exp(-pow(L * uFog * haze, 1.7)); return mix(c, skyColor(normalize(vec3(d.x, max(d.y, .0), d.z))), f);
}`;

export function makeSea(quality) {
  const n = quality > 1 ? 104 : 78, c = quality > 1 ? 3.2 : 4.2, K = Math.round(n * .62), X = []; let x = 0, w = c;
  for (let i = 0; i <= n; i++) { X.push(x); if (i >= K) w *= quality > 1 ? 1.1 : 1.13; x += w; }
  const at = i => i < 0 ? -X[-i] : X[i], S = n * 2 + 1, P = new Float32Array(S * S * 3), I = [];
  for (let j = 0, k = 0; j < S; j++) for (let i = 0; i < S; i++) { P[k++] = at(i - n); P[k++] = 0; P[k++] = at(j - n); }
  for (let j = 0; j < S - 1; j++) for (let i = 0; i < S - 1; i++) { const a = j * S + i; I.push(a, a + S, a + 1, a + 1, a + S, a + S + 1); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(P, 3)); g.setIndex(new T.Uint32BufferAttribute(I, 1));
  const wake = []; for (let i = 0; i < 8; i++) wake.push(new T.Vector4(0, 0, 0, 1));
  const m = new T.ShaderMaterial({ lights: true, uniforms: Object.assign(T.UniformsUtils.clone(T.UniformsLib.lights), U, { uWake: { value: wake } }), vertexShader: /* glsl */`
    #include <common>
    #include <shadowmap_pars_vertex>
    uniform sampler2D uPuff; uniform float uTime; uniform vec4 uWhale, uWake[8]; varying vec3 vW; varying float vH, vFoam;
    void main() {
      vec3 w = (modelMatrix * vec4(position, 1.)).xyz; float far = length(w.xz - cameraPosition.xz), k = smoothstep(460., 130., far);
      float h = texture2D(uPuff, w.xz / 150. + uTime * .00035).r, b = texture2D(uPuff, w.xz / 640. + .37).r; vH = h;
      float y = (h - .62) * 15. * k + (b - .5) * 12. * k; vFoam = 0.;
      vec2 q = w.xz - uWhale.xz; float d2 = dot(q, q), under = smoothstep(5., -4., uWhale.y), skim = exp(-pow((uWhale.y - 3.) / 4.5, 2.)) * uWhale.w;
      y += under * uWhale.w * 5. * exp(-d2 / 80.) - (1. - under) * skim * 4.2 * exp(-d2 / 50.) + skim * 1.1 * sin(sqrt(d2) * .55 - uTime * 7.) * exp(-d2 / 700.); vFoam = skim * exp(-d2 / 160.);
      for (int i = 0; i < 8; i++) { vec2 e = w.xz - uWake[i].xy; float r = dot(e, e); y -= uWake[i].z * 2.6 * exp(-r / uWake[i].w); vFoam += uWake[i].z * .35 * exp(-r / (uWake[i].w * 2.2)); }
      w.y += y; vW = w; vec4 worldPosition = vec4(w, 1.); vec3 transformedNormal = normalMatrix * vec3(0., 1., 0.);
      gl_Position = projectionMatrix * viewMatrix * worldPosition;
      #include <shadowmap_vertex>
    }`, fragmentShader: /* glsl */`
    #include <common>
    #include <packing>
    #include <bsdfs>
    #include <lights_pars_begin>
    #include <shadowmap_pars_fragment>
    #include <shadowmask_pars_fragment>
    varying vec3 vW; varying float vH, vFoam; ${COTTON}
    void main() {
      vec2 p = vW.xz; vec4 a = texture2D(uPuff, p / 150. + uTime * .00035), b = texture2D(uPuff, p.yx / 47. + .21 - uTime * .0005), e = texture2D(uPuff, p / 640. + .37);
      vec2 g = (a.gb - .5) * 26. * (15. / 150.) + (b.bg - .5) * 26. * (1.9 / 47.) + (e.gb - .5) * 26. * (12. / 640.);
      float L = length(vW - cameraPosition); g *= mix(1., .55, smoothstep(120., 600., L)); vec3 N = normalize(vec3(-g.x, 1., -g.y));
      vec3 c = cotton(N, vW, smoothstep(.34, .74, a.r + (b.r - .6) * .35), getShadowMask(), .25, 1.35); c = mix(c, uCloudLit * .98, clamp(vFoam, 0., 1.) * .45);
      // a "glory": the rainbow ring that really does appear around your own shadow on the clouds
      if (uGlory > .01) { vec2 o = uWhale.xz - uSunDir.xz / max(uSunDir.y, .12) * uWhale.y; float r = length(p - o) / (9. + uWhale.y * .16); if (r < 3.) { vec3 bow = clamp(vec3(1. - abs(r * 2. - 3.6), 1. - abs(r * 2. - 3.05), 1. - abs(r * 2. - 2.5)), 0., 1.); c += bow * uGlory * .16 * smoothstep(120., 30., uWhale.y) * smoothstep(4., 14., uWhale.y); } }
      gl_FragColor = vec4(c, 1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }` });
  const o = new T.Mesh(g, m); o.frustumCulled = false; o.receiveShadow = true; o.renderOrder = -5; o.userData = { cell: c, wake }; return o;
}

// a cloud is a pile of cotton balls: big ones, smaller ones on those, and little ones on top
function cloudGeo(seed, seg, tall) {
  const R = rng(seed), B = [], on = (b, r, lo) => { const a = R() * TAU, y = lo + R() * (1 - lo), q = Math.sqrt(Math.max(0, 1 - y * y)); return [b[0] + Math.cos(a) * q * b[3] * .82, b[1] + y * b[3] * .82, b[2] + Math.sin(a) * q * b[3] * .82, b[3] * r]; };
  const n = tall ? 6 : 5; for (let i = 0; i < n; i++) { const t = i / (n - 1) * 2 - 1, r = (tall ? .3 : .26) + .22 * (1 - t * t) * (.7 + R() * .6); B.push([t * .92, r * .35, (R() - .5) * .4, r]); }
  if (tall) for (let i = 0; i < 5; i++) { const t = (R() - .5) * .9; B.push([t, .42 + R() * .55 * (1 - Math.abs(t)), (R() - .5) * .34, .27 + R() * .12]); }
  const big = B.slice(); for (let i = 0; i < (tall ? 34 : 15); i++) B.push(on(big[Math.floor(R() * big.length)], .46 + R() * .2, -.1));
  const mid = B.slice(big.length); for (let i = 0; i < (tall ? 40 : 12); i++) B.push(on(mid[Math.floor(R() * mid.length)], .5 + R() * .16, .05));
  const u = new T.SphereGeometry(1, seg, Math.round(seg * .62)), up = u.attributes.position, P = [], N = [], A = [], I = [], v = V(), w = V(), core = V();
  for (const [x, y, z, r] of B) {
    const b0 = P.length / 3, sunk = [], hid = (a, b, d) => { const m = v.fromBufferAttribute(up, a).add(w.fromBufferAttribute(up, b)); if (d !== undefined) m.add(w.fromBufferAttribute(up, d)); m.normalize(); const X = x + m.x * r, Y = y + m.y * r, Z = z + m.z * r; return B.some(q => (q[0] !== x || q[1] !== y || q[3] !== r) && Math.hypot(X - q[0], Y - q[1], Z - q[2]) < q[3] * .955); };
    for (let i = 0; i < up.count; i++) {
      v.fromBufferAttribute(up, i); w.set(x + v.x * r, y + v.y * r, z + v.z * r); if (w.y < 0) w.y *= .42; let gap = 9; for (const q of B) if (q[0] !== x || q[1] !== y || q[3] !== r) gap = Math.min(gap, Math.hypot(w.x - q[0], (w.y < 0 ? w.y / .42 : w.y) - q[1], w.z - q[2]) - q[3]);
      core.set(w.x * .55, w.y - .12, w.z).normalize(); v.lerp(core, .6).normalize(); P.push(w.x, w.y, w.z); N.push(v.x, v.y, v.z); A.push(smooth(-.05, r * .7, gap)); sunk.push(gap < -.02);
    }
    for (let i = 0; i < u.index.count; i += 3) { const a = u.index.getX(i), b = u.index.getX(i + 1), c = u.index.getX(i + 2); if (!(sunk[a] && sunk[b] && sunk[c] && hid(a, b) && hid(b, c) && hid(a, c) && hid(a, b, c))) I.push(b0 + a, b0 + b, b0 + c); }
  }
  const o = new T.BufferGeometry(); o.setAttribute('position', new T.Float32BufferAttribute(P, 3)); o.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); o.setAttribute('ao', new T.Float32BufferAttribute(A, 1)); o.setIndex(I); return o;
}

export function makeClouds(quality, keepOut) {
  const R = rng(52), list = [], group = new T.Group();
  const mat = new T.ShaderMaterial({ uniforms: U, alphaToCoverage: true, vertexShader: /* glsl */`
    attribute float ao; varying vec3 vW, vN; varying float vS, vA; void main() { vA = ao; mat3 im = mat3(instanceMatrix); vec3 n = normal / vec3(dot(im[0], im[0]), dot(im[1], im[1]), dot(im[2], im[2])); vN = normalize(mat3(modelMatrix) * (im * n)); vS = length(im[1]); vec4 w = modelMatrix * instanceMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`, fragmentShader: /* glsl */`
    varying vec3 vW, vN; varying float vS, vA; ${COTTON}
    void main() {
      vec3 N = normalize(vN), a = N * N; float s = .9 / vS; vec3 p = vW * s;
      vec4 x = texture2D(uPuff, p.zy), y = texture2D(uPuff, p.xz), z = texture2D(uPuff, p.xy);
      vec3 g = (vec3(0., x.b, x.g) - vec3(0., .5, .5)) * a.x + (vec3(y.g, 0., y.b) - vec3(.5, 0., .5)) * a.y + (vec3(z.g, z.b, 0.) - vec3(.5, .5, 0.)) * a.z;
      vec3 n = normalize(N - (g - N * dot(g, N)) * .7); float r = x.r * a.x + y.r * a.y + z.r * a.z;
      float L = length(vW - cameraPosition), face = dot(N, normalize(cameraPosition - vW));
      vec3 c = cotton(n, vW, mix(.45, 1., vA) * (.8 + .2 * r), 1., .12, .85);
      gl_FragColor = vec4(c, smoothstep(-.05, .28, face + (r - .5) * .2) * smoothstep(10., 40., L));
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }` });
  const free = (x, y, z, r) => keepOut.every(k => Math.hypot(k.x - x, (k.y - y) * .8, k.z - z) > k.r + r * 1.25);
  const add = (x, y, z, s, sy = 1, far = 0) => list.push({ x, y, z, s, sy, far, a: R() * TAU });
  for (let i = 0, t = 0; i < 40 && t < 900; t++) { const a = R() * TAU, r = 40 + Math.sqrt(R()) * 330, s = 7 + R() * 10, y = 16 + R() * 92, x = Math.sin(a) * r, z = Math.cos(a) * r; if (free(x, y, z, s)) { add(x, y, z, s, .8 + R() * .3); i++; } }
  for (let i = 0; i < 34; i++) { const a = i / 34 * TAU + R() * .16, r = 440 + R() * 230, s = 46 + R() * 62; add(Math.sin(a) * r, s * .1 + R() * 10, Math.cos(a) * r, s, .9 + R() * .55, 1); }
  for (let i = 0, t = 0; i < 22 && t < 400; t++) { const a = R() * TAU, r = 90 + R() * 300, s = 15 + R() * 17, x = Math.sin(a) * r, z = Math.cos(a) * r; if (free(x, 5, z, s * .8)) { add(x, s * .06, z, s, .7 + R() * .4); i++; } }
  const M = new T.Matrix4(), q = new T.Quaternion(), up = V(0, 1, 0), hi = quality > 1;
  for (let far = 0; far < 2; far++) for (let k = 0; k < 3; k++) {
    const mine = list.filter(c => c.far === far).filter((_, i) => i % 3 === k), im = new T.InstancedMesh(cloudGeo(11 + k * 7 + far * 100, far ? (hi ? 13 : 10) : (hi ? 14 : 10), far), mat, mine.length);
    im.userData.L = mine.map(c => ({ m: M.compose(V(c.x, c.y, c.z), q.setFromAxisAngle(up, far ? Math.atan2(c.x, c.z) + (c.a % .8) - .4 : c.a), V(c.s, c.s * c.sy, c.s)).clone(), b: new T.Sphere(V(c.x, c.y + c.s * c.sy * .35, c.z), c.s * (far ? 1.75 : 1.6)) })); im.userData.L.forEach((o, i) => im.setMatrixAt(i, o.m)); im.instanceMatrix.setUsage(T.DynamicDrawUsage); im.frustumCulled = false; group.add(im);
  }
  group.userData.list = list; group.userData.see = f => { for (const im of group.children) { let n = 0; for (const o of im.userData.L) if (f.intersectsSphere(o.b)) im.setMatrixAt(n++, o.m); im.count = n; im.instanceMatrix.needsUpdate = true; } }; return group;
}

export function makeSky(scene, renderer, quality, keepOut) {
  bakePuffs(renderer); const d = dome(), sea = makeSea(quality), clouds = makeClouds(quality, keepOut); scene.add(d, sea, clouds);
  const light = new T.DirectionalLight(0xffffff, 1); light.castShadow = true; const s = light.shadow; s.mapSize.set(quality > 1 ? 2048 : 1024, quality > 1 ? 2048 : 1024); s.bias = -.0006; s.normalBias = .12; s.radius = 3; const S = 46; Object.assign(s.camera, { left: -S, right: S, top: S, bottom: -S, near: 1, far: 330 }); scene.add(light, light.target);
  const a = V(), b = V(), f = V(), up = V(0, 1, 0); let wt = 0, wi = 0;
  const see = new T.Frustum(), pv = new T.Matrix4();
  return {
    dome: d, sea, clouds, light, see,
    update(dt, cam, focus, whale) {
      see.setFromProjectionMatrix(pv.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse)); clouds.userData.see(see);
      const da = ((sky.to - sky.az) % 360 + 540) % 360 - 180; if (Math.abs(da) > .01) sky.az += clamp(da, -11 * dt, 11 * dt); if (sky.t !== sky.target || Math.abs(da) > .01) setTime(sky.t + clamp(sky.target - sky.t, -sky.speed * dt, sky.speed * dt));
      const c = sea.userData.cell; sea.position.set(Math.round(cam.position.x / c) * c, 0, Math.round(cam.position.z / c) * c);
      const D = U.uSunDir.value, tx = S * 2 / s.mapSize.x; a.crossVectors(up, D).normalize(); b.crossVectors(D, a); f.copy(focus);           // move the shadow box in whole pixels so shadows stay still
      const u = f.dot(a), v = f.dot(b); f.addScaledVector(a, Math.round(u / tx) * tx - u).addScaledVector(b, Math.round(v / tx) * tx - v); light.target.position.copy(f); light.position.copy(f).addScaledVector(D, 170);
      if (whale) { const w = sea.userData.wake; for (const q of w) { q.z = Math.max(0, q.z - dt * .42); q.w += dt * 34; } wt -= dt; if (wt <= 0) { wt = .22; const k = Math.exp(-Math.pow((whale.y - 1) / 5, 2)); wi = (wi + 1) % 8; w[wi].set(whale.x, whale.z, k, 34); } }
    },
  };
}
