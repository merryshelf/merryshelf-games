// The modelling kit. Everything you see in Whale Bus is built from these few soft shapes:
// there are no model files and no pictures to download.
import * as T from '../lib/three.module.min.js';
export { T };

/* ---------- small helpers ---------- */
export const TAU = Math.PI * 2;
export const clamp = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x;
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (a, b, x) => { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); };
export const damp = (a, b, k, dt) => lerp(a, b, 1 - Math.exp(-k * dt));
export const wrapAngle = a => { a = (a + Math.PI) % TAU; if (a < 0) a += TAU; return a - Math.PI; };
export const easeOutBack = t => 1 + 2.4 * Math.pow(t - 1, 3) + 1.4 * Math.pow(t - 1, 2);
export const easeOutElastic = t => t <= 0 ? 0 : t >= 1 ? 1 : Math.pow(2, -9 * t) * Math.sin((t * 8 - .75) * TAU / 3) + 1;
export const easeInOut = t => t * t * (3 - 2 * t);
export function rng(seed) { let s = seed | 0; return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
export const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z);
export const lin = c => new T.Color(c); // three keeps colours linear once parsed

// smooth value noise in 3D, for hills, rocks and wobbly edges
const H = (x, y, z) => { let h = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(z, 2147483647 ^ 0x5bd1e995); h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967296; };
export function noise(x, y = 0, z = 0) {
  const X = Math.floor(x), Y = Math.floor(y), Z = Math.floor(z); let a = x - X, b = y - Y, c = z - Z;
  a = a * a * (3 - 2 * a); b = b * b * (3 - 2 * b); c = c * c * (3 - 2 * c);
  const L = (k) => lerp(lerp(H(X, Y, Z + k), H(X + 1, Y, Z + k), a), lerp(H(X, Y + 1, Z + k), H(X + 1, Y + 1, Z + k), a), b);
  return lerp(L(0), L(1), c) * 2 - 1;
}
// a smooth curve through [x, y] points
export function curve(pts) {
  return x => {
    let i = 0; while (i < pts.length - 2 && x > pts[i + 1][0]) i++;
    const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
    const w = p2[0] - p1[0], t = clamp((x - p1[0]) / w), m1 = i ? (p2[1] - p0[1]) / (p2[0] - p0[0]) * w : (p2[1] - p1[1]), m2 = i < pts.length - 2 ? (p3[1] - p1[1]) / (p3[0] - p1[0]) * w : (p2[1] - p1[1]);
    const a = t * t, b = a * t; return (2 * b - 3 * a + 1) * p1[1] + (b - 2 * a + t) * m1 + (3 * a - 2 * b) * p2[1] + (b - a) * m2;
  };
}

/* ---------- light and colour shared by everything ---------- */
const val = v => ({ value: v });
export const U = {
  uTime: val(0), uSunDir: val(V(.4, .6, .5).normalize()), uSun: val(lin('#fff')), uAmbTop: val(lin('#88f')), uAmbLow: val(lin('#fcc')),
  uTop: val(lin('#48f')), uMid: val(lin('#8cf')), uHor: val(lin('#fff')), uHalo: val(lin('#ffb')), uRim: val(lin('#fff')),
  uCloudLit: val(lin('#fff')), uCloudDim: val(lin('#99c')), uFog: val(.00135), uGlow: val(0), uSnow: val(0), uStars: val(0), uAurora: val(0),
  uWhale: val(new T.Vector4(0, 30, 0, 1)), uPuff: val(null), uGlory: val(0), uSing: val(0),
};

export const SKY = /* glsl */`
uniform vec3 uTop, uMid, uHor, uHalo, uSunDir;
vec3 skyColor(vec3 d) {
  float y = d.y;
  vec3 c = mix(uHor, uMid, smoothstep(-.02, .22, y));
  c = mix(c, uTop, smoothstep(.07, .66, y));
  float s = max(dot(d, uSunDir), 0.);
  return c + uHalo * (pow(s, 6.) * .22 + pow(s, 40.) * .35);
}`;

const vert = /* glsl */`
#include <common>
#include <shadowmap_pars_vertex>
attribute vec3 tint; attribute vec4 aux;
varying vec3 vN, vW, vTint; varying vec4 vAux;
uniform float uTime;
#ifdef WHALE
uniform vec4 uSwim; uniform vec2 uFlap; uniform float uMouth; varying vec3 vP;
#endif
void main() {
  vTint = tint * tint * (tint * .305306 + .682171) + tint * .0125228; vAux = aux;
  #ifdef USE_INSTANCING_COLOR
  vTint *= instanceColor;
  #endif
  vec3 objectNormal = normal, transformed = position;
  #ifdef WHALE
  vP = position;
  float side = sign(position.x), w = aux.z;                       // fins: aux.z says how far out along the fin we are
  float f = w > 0. ? sin(uFlap.x - w * 1.1) * uFlap.y : 0.;
  transformed.y -= uMouth * .55 * smoothstep(3., 7.6, position.z) * smoothstep(-.35, -1.2, position.y) * step(.5, aux.w); transformed.y += f * w * w * 2.6; transformed.x -= side * abs(f) * w * w * .5;
  float t = (8. - position.z) / 16.5, a = uSwim.y, ph = uSwim.x - t * 2.7, z0 = position.z - 1.;
  float dy = a * (t * t * sin(ph) * 1.5 + .12 * (1. - t) * (1. - t) * sin(ph + 2.4)) + uSwim.w * z0 * z0 * .02;
  float dx = uSwim.z * z0 * z0 * .02;
  float sy = -(a * (2. * t * sin(ph) * 1.5 - t * t * cos(ph) * 4.05)) / 16.5 + uSwim.w * z0 * .04, sx = uSwim.z * z0 * .04;
  transformed.y += dy; transformed.x += dx;
  objectNormal = normalize(vec3(objectNormal.xy, objectNormal.z - sx * objectNormal.x - sy * objectNormal.y));
  #elif defined(SWAY)
  float sw = aux.z;
  if (sw > 0.) { vec3 o = (modelMatrix * vec4(position, 1.)).xyz; transformed.x += sin(uTime * 1.6 + o.x * .35 + o.z * .5) * sw; transformed.z += cos(uTime * 1.3 + o.z * .4 + o.x * .2) * sw * .7; transformed.y += sin(uTime * 2.1 + o.x * .6) * sw * .25; }
  #endif
  vec3 transformedNormal = objectNormal;
  vec4 worldPosition = vec4(transformed, 1.);
  #ifdef USE_INSTANCING
  mat3 im = mat3(instanceMatrix); transformedNormal /= vec3(dot(im[0], im[0]), dot(im[1], im[1]), dot(im[2], im[2])); transformedNormal = im * transformedNormal;
  worldPosition = instanceMatrix * worldPosition;
  #endif
  transformedNormal = normalMatrix * transformedNormal;
  worldPosition = modelMatrix * worldPosition; vW = worldPosition.xyz;
  vN = inverseTransformDirection(transformedNormal, viewMatrix);
  gl_Position = projectionMatrix * viewMatrix * worldPosition;
  #include <shadowmap_vertex>
}`;

const frag = /* glsl */`
#include <common>
#include <packing>
#include <bsdfs>
#include <lights_pars_begin>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
varying vec3 vN, vW, vTint; varying vec4 vAux;
uniform vec3 uSun, uAmbTop, uAmbLow, uRim, uCloudLit, uCloudDim; uniform float uFog, uGlow, uSnow, uTime, uSing, uFuzz, uFlash, uOpacity;
uniform sampler2D uPuff;
${SKY}
#ifdef WHALE
varying vec3 vP; uniform vec3 uBack, uBack2, uBelly, uCheek, uSpot; uniform float uFreckle, uBlush, uMouth;
float h21(vec2 p) { p = fract(p * vec2(123.34, 345.45)); p += dot(p, p + 34.345); return fract(p.x * p.y); }
#endif
void main() {
  vec3 N = normalize(vN), E = normalize(cameraPosition - vW); vec3 base = vTint; float glow = vAux.x, gloss = vAux.y;
  #ifdef DOUBLE_SIDED
  if (!gl_FrontFacing) N = -N;
  #endif
  #ifdef WHALE
  if (vAux.w > .5) {                                              // the body is painted here so its lines stay crisp up close
    float z = vP.z, y = vP.y, ax = abs(vP.x);
    float seam = -.44 + .36 * smoothstep(3.2, .8, z) * smoothstep(-7., 1., z) - .3 * smoothstep(-1., -7., z) + .05 * sin(z * 2.1);   // where the back meets the belly
    float mouth = -.86 + .62 * smoothstep(5.6, 2.7, z) + .07 * sin((z - 3.) * 1.1);
    float line = z > 2.7 ? mouth : seam; float edge = fwidth(y) * 1.2 + .012;
    float belly = smoothstep(line + edge, line - edge, y);
    vec3 back = mix(uBack, uBack2, smoothstep(-1.2, 2.6, y));
    float groove = belly * smoothstep(-2.5, .2, z) * smoothstep(7.6, 6., z);
    float ang = atan(y + .2, ax) * 6.4; float gr = abs(fract(ang) - .5) * 2.; gr = smoothstep(.0, .34, gr);
    vec3 under = uBelly * mix(1., mix(.72, 1., gr), groove * .75);
    base = mix(back, under, belly);
    float open = uMouth * 1.25 * smoothstep(2.75, 6.2, z), inside = smoothstep(edge, -edge, y - mouth) * smoothstep(-edge, edge, y - (mouth - open)) * step(.01, uMouth);   // open mouth, with a tongue
    base = mix(base, mix(vec3(.24, .02, .06), vec3(.95, .28, .32), smoothstep(mouth - open * .45, mouth - open * .72, y)), inside);
    float lip = max(smoothstep(.1, .045, abs(y - mouth)), smoothstep(.08, .035, abs(y - mouth + open)) * step(.01, uMouth)) * smoothstep(2.5, 2.75, z);                    // smile
    base = mix(base, uBack2 * .3, lip * .92);
    float ck = smoothstep(.95, .1, length(vec2((z - 2.0) * .86, (y - .1) * 1.15))); base = mix(base, uCheek, ck * uBlush);                       // cheeks
    vec2 g = vec2(z * 1.05, atan(y - .1, ax) * 2.7), id = floor(g); vec2 q = fract(g) - .5; float r1 = h21(id), r2 = h21(id + 7.7);
    q += (vec2(r1, r2) - .5) * .56; float rad = mix(.07, .17, r2) * step(.3, r1);
    float fk = smoothstep(rad, rad - .045, length(q)) * smoothstep(line + .45, line + 1.1, y) * smoothstep(5.4, 3.4, z + (r1 - .5));                 // freckles, which light up like stars at night
    base = mix(base, uSpot, fk * .85); glow = fk * uFreckle * (.75 + .25 * sin(uTime * 2. + r1 * 40.)); gloss = .22;
    N = normalize(N - vec3(0., (1. - gr) * groove * .18, 0.));
  } else base = mix(mix(uBack, uBack2, .62), uBelly, vTint.r);
  #endif
  #ifdef SNOWY
  if (uSnow > 0.) { float n = texture2D(uPuff, vW.xz * .045).r; float s = smoothstep(.42, .72, N.y + (n - .5) * .55) * uSnow * vAux.w; base = mix(base, vec3(.93, .97, 1.), s); gloss *= 1. - s; }
  #endif
  float nl = dot(N, uSunDir), sh = getShadowMask();
  float dif = clamp((nl + .28) / 1.28, 0., 1.); dif *= mix(1., sh, smoothstep(-.1, .16, nl));
  float up = N.y * .5 + .5;
  vec3 light = mix(uAmbLow, uAmbTop, up * up * (3. - 2. * up)) + uSun * dif;
  vec3 c = base * light;
  float fr = pow(1. - max(dot(N, E), 0.), 3.);
  c += uRim * (base * .6 + .12) * fr * uFuzz * (.35 + .65 * up);
  if (gloss > 0.) {
    vec3 h = normalize(uSunDir + E), R = reflect(-E, N);
    float sp = pow(max(dot(N, h), 0.), mix(18., 220., gloss)) * gloss * 1.6 * mix(.25, 1., sh);
    c = mix(c, skyColor(normalize(vec3(R.x, abs(R.y) * .9 + .08, R.z))), gloss * (.05 + .55 * fr)); c += uSun * sp;
  }
  c += base * min(glow, 1.) * uGlow * 1.9 + base * max(glow - 1., 0.) * 1.4;  // lamps: glow up to 1 wakes at night, above 1 is always lit
  c = mix(c, vec3(1.), uFlash);
  vec3 d = vW - cameraPosition; float dist = length(d); d /= dist;
  float f = 1. - exp(-pow(dist * uFog, 1.7)); d.y = max(d.y, .0);
  float low = smoothstep(9., -3., vW.y) * .8;
  c = mix(c, mix(uCloudDim, uCloudLit, .62), low); c = mix(c, skyColor(normalize(d)), f);
  gl_FragColor = vec4(c, uOpacity);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

// One material for everything solid. Options: whale (swims and is painted), sway (leaves, flags), snowy (wears snow at Christmas)
export function toy(o = {}) {
  const own = { uFuzz: val(o.fuzz ?? .55), uFlash: val(0), uOpacity: val(o.opacity ?? 1) };
  if (o.whale) Object.assign(own, { uSwim: val(new T.Vector4()), uFlap: val(new T.Vector2(0, .5)), uBack: val(lin(o.back || '#4a93e6')), uBack2: val(lin(o.back2 || '#2c43a6')), uBelly: val(lin(o.belly || '#fff0dc')), uCheek: val(lin(o.cheek || '#ff8f9c')), uSpot: val(lin(o.spot || '#d8ecff')), uFreckle: val(.2), uBlush: val(.6), uMouth: val(0) });
  const m = new T.ShaderMaterial({
    vertexShader: vert, fragmentShader: frag, lights: true, side: o.double ? T.DoubleSide : T.FrontSide, transparent: o.opacity !== undefined && o.opacity < 1,
    uniforms: Object.assign(T.UniformsUtils.clone(T.UniformsLib.lights), U, own),
    defines: Object.assign({}, o.whale && { WHALE: 1 }, o.sway !== false && !o.whale && { SWAY: 1 }, o.snowy && { SNOWY: 1 }),
  });
  if (o.depthWrite === false) m.depthWrite = false;
  return m;
}
export const MAT = { toy: toy(), isle: toy({ snowy: true }), glass: toy({ opacity: .26, fuzz: 2.2, depthWrite: false }), leaf: toy({ double: true, snowy: true }) };

/* ---------- the kit ---------- */
// how finely to build things. 0: everything, 1: for phones, 2: for things far away
export const LOD = { k: 0 }; const L3 = (a, b, c) => [a, b, c][LOD.k], few = (n, lo, a, b) => Math.min(n, Math.max(lo, Math.round(n * L3(1, a, b)))), wide = M => Math.hypot(M.elements[0], M.elements[1], M.elements[2]);
const store = new Map(), keep = (k, f) => { k = LOD.k + k; let g = store.get(k); if (!g) store.set(k, g = f()); return g; };
const SPH = [[6, 4], [9, 6], [14, 10], [22, 15], [36, 24], [56, 36]], fine = (d, r) => SPH[Math.max(0, d + 1 - (LOD.k === 2 && r > 2.5 ? 1 : LOD.k))];
const _m = new T.Matrix4(), _q = new T.Quaternion(), _e = new T.Euler(), _p = V(), _s = V(), _v = V(), _w = V(), _n = V(), _nm = new T.Matrix3(), _c = new T.Color(), _d = new T.Color();
const rgb = c => { const k = new T.Color(c); k.convertLinearToSRGB(); return k; };          // tints are stored as plain sRGB bytes
const tone = new Map(), col = c => { if (c.isColor) return c; let k = tone.get(c); if (!k) tone.set(c, k = rgb(c)); return k; };
export const mixc = (a, b, t) => new T.Color().copy(col(a)).lerp(col(b), t);

export class Kit {
  constructor() { this.P = []; this.N = []; this.C = []; this.A = []; this.I = []; this.M = new T.Matrix4(); this.def = {}; }
  get count() { return this.P.length / 3; }
  // draw everything in fn moved by p, turned by r and scaled by s
  at(p, r, s, fn) {
    const old = this.M.clone(); r = r || [0, 0, 0]; const k = s === undefined ? 1 : s;
    this.M.multiply(_m.compose(_p.set(...p), _q.setFromEuler(_e.set(...r)), Array.isArray(k) ? _s.set(...k) : _s.set(k, k, k)).clone());
    fn(this); this.M.copy(old); return this;
  }
  // c: one colour, [bottom, top], or a function of the point (x, y, z in the shape's own space, normal)
  put(geo, o = {}) {
    o = { ...this.def, ...o }; const r = o.r || [0, 0, 0], k = o.s === undefined ? 1 : o.s, p = o.p || [0, 0, 0];
    _m.compose(_p.set(...p), _q.setFromEuler(_e.set(...r)), Array.isArray(k) ? _s.set(...k) : _s.set(k, k, k)); const M = _m.clone().premultiply(this.M); _nm.getNormalMatrix(M);
    const flip = M.determinant() < 0, at = geo.attributes, n = at.position.count, b0 = this.count; if (!geo.boundingBox) geo.computeBoundingBox();
    const lo = geo.boundingBox.min.y, hi = geo.boundingBox.max.y, sp = Math.max(1e-6, hi - lo), ao = o.ao ?? .1, c = o.c ?? '#ffffff';
    const fn = typeof c === 'function', two = Array.isArray(c), c0 = fn ? null : col(two ? c[0] : c), c1 = two ? col(c[1]) : c0;
    const glow = o.glow || 0, gloss = o.gloss || 0, sway = o.sway || 0, w = o.w ?? 1, sf = typeof sway === 'function';
    for (let i = 0; i < n; i++) {
      _v.fromBufferAttribute(at.position, i); _n.fromBufferAttribute(at.normal, i); const h = (_v.y - lo) / sp;
      if (fn) { const q = c(_v.x, _v.y, _v.z, _n); _c.copy(col(q)); } else _c.copy(c0).lerp(c1, h);
      const sh = 1 - ao * (1 - h) * (1 - h); const sw = sf ? sway(_v.x, _v.y, _v.z) : sway;
      _w.copy(_v).applyMatrix4(M); _n.applyMatrix3(_nm).normalize(); if (flip) _n.multiplyScalar(1);
      this.P.push(_w.x, _w.y, _w.z); this.N.push(_n.x, _n.y, _n.z); this.C.push(_c.r * sh * 255, _c.g * sh * 255, _c.b * sh * 255); this.A.push(glow, gloss, sw, w);
    }
    const ix = geo.index; const cnt = ix ? ix.count : n;
    for (let i = 0; i < cnt; i += 3) { const a = b0 + (ix ? ix.getX(i) : i), b = b0 + (ix ? ix.getX(i + 1) : i + 1), d = b0 + (ix ? ix.getX(i + 2) : i + 2); flip ? this.I.push(a, d, b) : this.I.push(a, b, d); }
    return this;
  }
  ball(r, o = {}) { const z = r * wide(this.M); if (LOD.k === 2 && z < .14) return this; const d = fine(o.d ?? 2, z), g = keep('s' + d, () => new T.SphereGeometry(1, d[0], d[1])); const s = o.s === undefined ? 1 : o.s; return this.put(g, { ...o, s: Array.isArray(s) ? s.map(x => x * r) : s * r }); }
  dome(r, o = {}) { const g = keep('dome' + (o.arc || .5), () => new T.SphereGeometry(1, L3(28, 20, 12), L3(14, 10, 6), 0, TAU, 0, Math.PI * (o.arc || .5))); const s = o.s === undefined ? 1 : o.s; return this.put(g, { ...o, s: Array.isArray(s) ? s.map(x => x * r) : s * r }); }
  box(w, h, d, o = {}) {
    const b = Math.min(o.b ?? Math.min(w, h, d) * .22, w / 2, h / 2, d / 2), n = LOD.k === 2 ? 0 : Math.max(1, (o.n || 3) - LOD.k);
    return this.put(keep(`b${w},${h},${d},${b},${n}`, () => { if (!n) return new T.BoxGeometry(w, h, d);
      const g = new T.BoxGeometry(1, 1, 1, n * 2 + 1, n * 2 + 1, n * 2 + 1), P = g.attributes.position, N = g.attributes.normal, H = [w / 2, h / 2, d / 2];
      for (let i = 0; i < P.count; i++) {                                     // squeeze the grid lines into the rounded corners
        const v = [P.getX(i), P.getY(i), P.getZ(i)].map((x, k) => { const q = Math.round((x + .5) * (n * 2 + 1)), side = q <= n ? -1 : 1, t = q <= n ? q / n : (q - n - 1) / n; const a = (side < 0 ? 1 - t : t) * Math.PI / 4; return [side, a, H[k]]; });
        const dir = v.map(([s, a]) => s * Math.tan(a)), m = Math.max(...dir.map(Math.abs)), L = Math.hypot(...dir) || 1; const nn = dir.map(x => x / L);
        if (m < 1e-6) { nn[0] = N.getX(i); nn[1] = N.getY(i); nn[2] = N.getZ(i); }
        P.setXYZ(i, ...v.map(([s, , h2], k) => s * (h2 - b) + nn[k] * b)); N.setXYZ(i, ...nn);
      }
      g.computeBoundingBox(); return g;
    }), o);
  }
  // a turned shape from [radius, height] pairs; repeat a point to keep a sharp edge
  turn(prof, o = {}) { const sides = few(o.sides || 28, 5, .72, .45); return this.put(keep('t' + sides + JSON.stringify(prof) + (o.arc || ''), () => { const g = new T.LatheGeometry(prof.map(p => new T.Vector2(Math.max(p[0], 1e-4), p[1])), sides, 0, o.arc || TAU); return g; }), o); }
  can(r1, r2, h, o = {}) { // r1 at the top, r2 at the bottom, with soft edges
    const b = Math.min(o.b ?? .12 * Math.min(r1 || r2, r2 || r1, h), h / 2), P = [[0, -h / 2]], q = L3(4, 2, 1);
    if (r2 > 0) for (let i = 0; i <= q; i++) { const a = i / q * Math.PI / 2; P.push([r2 - b + Math.sin(a) * b, -h / 2 + b - Math.cos(a) * b]); }
    if (r1 > 0) for (let i = 0; i <= q; i++) { const a = i / q * Math.PI / 2; P.push([r1 - b + Math.cos(a) * b, h / 2 - b + Math.sin(a) * b]); }
    P.push([0, h / 2]); return this.turn(P, o);
  }
  cone(r, h, o = {}) { const t = o.tip ?? r * .16, P = [[0, 0], [r * .92, 0], [r, h * .02 + .01], [r * .985, h * .05 + .02]], q = L3(5, 3, 2); for (let i = 0; i <= q; i++) { const a = i / q * Math.PI / 2; P.push([t * Math.cos(a), h - t + t * Math.sin(a)]); } return this.turn(P, o); }
  pill(r, h, o = {}) { const n = L3(5, 3, 2), P = []; for (let i = 0; i <= n; i++) { const a = i / n * Math.PI / 2; P.push([r * Math.sin(a), -h / 2 - r * Math.cos(a)]); } for (let i = 0; i <= n; i++) { const a = i / n * Math.PI / 2; P.push([r * Math.cos(a), h / 2 + r * Math.sin(a)]); } return this.turn(P, { sides: 16, ...o }); }
  ring(R, r, o = {}) { const n = few(o.sides || 10, 4, .7, .5), m = few(o.seg || 32, 8, .75, .45); return this.put(keep(`r${R},${r},${o.arc || 0},${m},${n}`, () => new T.TorusGeometry(R, r, n, m, o.arc || TAU)), o); }
  // a tube through points; rad is a number or a function of 0..1
  pipe(pts, rad, o = {}) {
    const cv = new T.CatmullRomCurve3(pts.map(p => V(...p)), !!o.closed, 'centripetal'), seg = few(o.seg || Math.max(6, pts.length * 5), pts.length - 1, .75, .5), sd = few(o.sides || 9, 4, .8, .5), fr = cv.computeFrenetFrames(seg, !!o.closed), R = typeof rad === 'function' ? rad : () => rad;
    const rows = [], row = (c, i, r) => { const a = []; for (let j = 0; j < sd; j++) { const t = j / sd * TAU, x = Math.cos(t), y = Math.sin(t); a.push([c.x + (fr.normals[i].x * x + fr.binormals[i].x * y) * r, c.y + (fr.normals[i].y * x + fr.binormals[i].y * y) * r, c.z + (fr.normals[i].z * x + fr.binormals[i].z * y) * r]); } rows.push(a); };
    const cap = !o.closed && o.cap !== false, q = L3(4, 2, 1);
    if (cap) for (let k = 0; k < q; k++) { const a = k / q * Math.PI / 2, r = R(0); row(cv.getPointAt(0).addScaledVector(fr.tangents[0], -r * Math.cos(a)), 0, Math.max(r * Math.sin(a), 1e-3)); }
    for (let i = 0; i <= seg; i++) row(cv.getPointAt(Math.min(1, i / seg)), i, R(i / seg));
    if (cap) for (let k = q - 1; k >= 0; k--) { const a = k / q * Math.PI / 2, r = R(1); row(cv.getPointAt(1).addScaledVector(fr.tangents[seg], r * Math.cos(a)), seg, Math.max(r * Math.sin(a), 1e-3)); }
    return this.grid(sd, rows.length - 1, (u, v, i, j) => rows[j][i], { ...o, inside: true, raw: true });
  }
  // any surface: fn(u, v) gives a point; u wraps around unless open
  grid(nu, nv, fn, o = {}) {
    if (LOD.k === 2 && !o.raw) { nu = few(nu, 12, 1, .6); nv = few(nv, 4, 1, .6); }
    const g = new T.BufferGeometry(), P = [], I = [], W = o.open ? nu + 1 : nu;
    for (let j = 0; j <= nv; j++) for (let i = 0; i < W; i++) P.push(...fn(i / nu, j / nv, i, j));
    for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * W + i, b = j * W + (i + 1) % W, c = a + W, d = b + W; o.inside ? I.push(a, b, c, b, d, c) : I.push(a, c, b, b, c, d); }
    g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return this.put(g, o);
  }
  // a flat outline given some thickness and a soft edge: stars, hearts, flags, leaves
  slab(shape, h, o = {}) { const b = o.b ?? h * .4, g = new T.ExtrudeGeometry(shape, { depth: Math.max(.001, h - 2 * b), bevelEnabled: b > 0, bevelThickness: b, bevelSize: b, bevelOffset: -b, bevelSegments: L3(3, 2, 1), curveSegments: few(o.seg || 10, 2, .6, .3) }); g.translate(0, 0, -(h - 2 * b) / 2); return this.put(g, o); }
  // a lumpy ball
  blob(r, amp, freq, o = {}) { const d = fine(o.d ?? 3, r * wide(this.M)), g = new T.SphereGeometry(1, d[0], d[1]), P = g.attributes.position, sd = o.seed || 0; for (let i = 0; i < P.count; i++) { _v.fromBufferAttribute(P, i); const k = 1 + amp * noise(_v.x * freq + sd, _v.y * freq + sd * 1.7, _v.z * freq - sd); P.setXYZ(i, _v.x * k, _v.y * k, _v.z * k); } g.computeVertexNormals(); weld(g); const s = o.s === undefined ? 1 : o.s; return this.put(g, { ...o, s: Array.isArray(s) ? s.map(x => x * r) : s * r }); }
  geo() {
    const g = new T.BufferGeometry(), n = this.count;
    g.setAttribute('position', new T.Float32BufferAttribute(this.P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(this.N, 3));
    g.setAttribute('tint', new T.BufferAttribute(new Uint8ClampedArray(this.C), 3, true)); g.setAttribute('aux', new T.Float32BufferAttribute(this.A, 4));
    g.setIndex(n > 65535 ? new T.Uint32BufferAttribute(this.I, 1) : new T.Uint16BufferAttribute(this.I, 1)); g.computeBoundingSphere(); return g;
  }
  mesh(mat = MAT.toy, shadow = true) { const m = new T.Mesh(this.geo(), mat); m.castShadow = shadow; m.receiveShadow = true; return m; }
}
// three's sphere has a seam and split poles; average the normals there so lumpy balls look seamless
function weld(g) { const P = g.attributes.position, N = g.attributes.normal, map = new Map(); for (let i = 0; i < P.count; i++) { const k = P.getX(i).toFixed(4) + P.getY(i).toFixed(4) + P.getZ(i).toFixed(4); (map.get(k) || map.set(k, []).get(k)).push(i); } for (const a of map.values()) if (a.length > 1) { _n.set(0, 0, 0); a.forEach(i => _n.add(_v.fromBufferAttribute(N, i))); _n.normalize(); a.forEach(i => N.setXYZ(i, _n.x, _n.y, _n.z)); } }

export const kit = fn => { const k = new Kit(); fn(k); return k; };
export const model = (fn, mat, shadow) => kit(fn).mesh(mat, shadow);

/* ---------- outlines ---------- */
export function starShape(R = 1, r = .52, n = 5, soft = .3) {
  const p = []; for (let i = 0; i < n * 2; i++) { const a = i / (n * 2) * TAU + Math.PI / 2, q = i % 2 ? r : R; p.push([Math.cos(a) * q, Math.sin(a) * q]); }
  return roundShape(p, soft);
}
// round every corner of a polygon
export function roundShape(p, soft = .3) {
  const s = new T.Shape(), n = p.length; for (let i = 0; i < n; i++) { const a = p[(i + n - 1) % n], b = p[i], c = p[(i + 1) % n], u = [lerp(b[0], a[0], soft), lerp(b[1], a[1], soft)], v = [lerp(b[0], c[0], soft), lerp(b[1], c[1], soft)]; i ? s.lineTo(...u) : s.moveTo(...u); s.quadraticCurveTo(b[0], b[1], v[0], v[1]); } s.closePath(); return s;
}
export function heartShape(k = 1) { const s = new T.Shape(); s.moveTo(0, -.9 * k); s.bezierCurveTo(-.35 * k, -.55 * k, -1.05 * k, -.15 * k, -1.02 * k, .38 * k); s.bezierCurveTo(-.98 * k, .95 * k, -.25 * k, 1.02 * k, 0, .45 * k); s.bezierCurveTo(.25 * k, 1.02 * k, .98 * k, .95 * k, 1.02 * k, .38 * k); s.bezierCurveTo(1.05 * k, -.15 * k, .35 * k, -.55 * k, 0, -.9 * k); return s; }
