// Number 52: a whale with an open-top bus on its back, and all the presents it can wear.
import { T, U, V, LOD, Kit, kit, model, toy, MAT, curve, clamp, lerp, damp, smooth, noise, lin, TAU, starShape, roundShape, mixc } from './kit.js';

/* ---------- the shape of a whale ---------- */
const S0 = .33, head = s => Math.sqrt(Math.max(0, 1 - Math.pow(1 - s / S0, 2)));
const wide = curve([[S0, 3.75], [.45, 3.55], [.58, 2.95], [.7, 2.1], [.8, 1.32], [.88, .8], [.95, .5], [1, .38]]);
const top = curve([[S0, 2.75], [.45, 2.7], [.58, 2.5], [.7, 1.95], [.8, 1.2], [.88, .74], [.95, .46], [1, .34]]);
const low = curve([[S0, 3.05], [.45, 2.7], [.58, 2.05], [.7, 1.42], [.8, .98], [.88, .64], [.95, .42], [1, .32]]);
const mid = curve([[0, -.3], [.15, -.12], [S0, 0], [.58, .1], [.7, .38], [.8, .78], [.9, 1.25], [1, 1.6]]);
const R = (f, s) => s < S0 ? f(S0) * Math.pow(head(s), .94) : f(s);
export function skin(s, a, out = 0) {                       // a point on the whale: s from nose to tail, a around it (0 = right side, up a quarter = top)
  const c = Math.cos(a), k = Math.sin(a), e = .92, w = R(wide, s) + out, h = (k > 0 ? R(top, s) : R(low, s)) + out;
  return [w * Math.sign(c) * Math.pow(Math.abs(c), e), mid(s) + h * Math.sign(k) * Math.pow(Math.abs(k), e), 8 - 16.5 * s + (s < .02 ? out : 0)];
}
export const sAt = z => (8 - z) / 16.5;

const bodyGeo = () => {
  const k = new Kit(), rows = 58;
  k.grid(60, rows, (u, v) => { const s = v < .36 ? S0 * (1 - Math.cos(v / .36 * Math.PI / 2)) : S0 + (v - .36) / .64 * (1 - S0); return skin(s, u * TAU); }, { w: 1, ao: 0, c: '#fff' });
  // fins. The red of the tint says how pale the underside is; the shader picks the real colours
  const pale = (x, y, z, n) => n.y < -.25 ? '#fff' : '#000';
  for (const sd of [-1, 1]) {
    k.grid(18, 22, (u, v) => { const a = u * TAU, ch = (1.12 + .28 * Math.sin(v * 2.4)) * Math.sqrt(Math.max(0, 1 - Math.pow(v, 5))) * lerp(.62, 1, smooth(0, .4, v)), th = lerp(.42, .13, v) * Math.sqrt(Math.max(0, 1 - v ** 6)); return [sd * (2.75 + v * 4.9), -1.55 - v * .55 + Math.sin(a) * th * -sd, 1.9 - v * v * 2.6 + Math.cos(a) * ch]; }, { w: .4, ao: 0, c: pale, sway: x => clamp((Math.abs(x) - 3.1) / 4.6, .0001, 1) });
  }
  const FL = v => { const q = Math.abs(v); return [lerp(-7.7, -10.15, Math.pow(q, 1.25)), -9.05 - 1.75 * Math.sin(Math.min(1, q * 1.02) * 2.35)]; };  // leading and trailing edge of the tail
  k.grid(16, 44, (u, v) => { const x = v * 2 - 1, a = u * TAU, [l, t] = FL(x), c = (l + t) / 2, h = Math.max(.001, (l - t) / 2), th = lerp(.36, .1, Math.abs(x)) * Math.sqrt(Math.max(0, 1 - x ** 8)); return [x * 4.1, 1.6 + .75 * x * x + Math.sin(a) * th, c + Math.cos(a) * h]; }, { w: .4, ao: 0, c: pale, sway: 0 });
  k.grid(14, 12, (u, v) => { const a = u * TAU, h = v * 1.15; return [Math.cos(a) * lerp(.24, .05, v), 1.72 + h, -5.35 - v * v * .85 + Math.sin(a) * lerp(.95, .22, Math.pow(v, .8)) * (v > .97 ? .3 : 1)]; }, { w: .4, ao: 0, c: '#000' });
  return k.geo();
};
let BODY;

/* ---------- painted signs ---------- */
export function decal(w, h, px, draw, lit = 0) {
  if (LOD.k === 2) { const o = new T.Object3D(); o.userData.redraw = () => {}; return o; }
  const c = document.createElement('canvas'); c.width = px; c.height = Math.round(px * h / w); const g = c.getContext('2d'); draw(g, c.width, c.height);
  const t = new T.CanvasTexture(c); t.anisotropy = 4; t.colorSpace = T.SRGBColorSpace;
  const m = new T.ShaderMaterial({ transparent: true, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, uniforms: { t: { value: t }, lit: { value: lit }, uSun: U.uSun, uAmbTop: U.uAmbTop, uAmbLow: U.uAmbLow, uSunDir: U.uSunDir, uGlow: U.uGlow }, vertexShader: 'varying vec2 u; varying vec3 n; void main(){ u = uv; n = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: /* glsl */`
    uniform sampler2D t; uniform float lit, uGlow; uniform vec3 uSun, uAmbTop, uAmbLow, uSunDir; varying vec2 u; varying vec3 n; void main(){ vec4 c = texture2D(t, u); if (c.a < .02) discard; vec3 l = mix(uAmbLow, uAmbTop, normalize(n).y * .5 + .5) + uSun * clamp((dot(normalize(n), uSunDir) + .28) / 1.28, 0., 1.); gl_FragColor = vec4(c.rgb * (l + lit * (.35 + uGlow * .9)), c.a);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }` });
  const o = new T.Mesh(new T.PlaneGeometry(w, h), m); o.userData = { redraw(f) { g.clearRect(0, 0, c.width, c.height); f(g, c.width, c.height); t.needsUpdate = true; } }; return o;
}
const font = (w, px) => `${w} ${px}px Fredoka, ui-rounded, system-ui, sans-serif`;
const word = (txt, fill, line, k = .74) => (g, w, h) => { g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.font = font(700, h * k); if (line) { g.strokeStyle = line; g.lineWidth = h * .16; g.strokeText(txt, w / 2, h * .54, w * .95); } g.fillStyle = fill; g.fillText(txt, w / 2, h * .54, w * .95); };

/* ---------- the bus on its back ---------- */
const FLOOR = 3.52;
export const SEATS = []; for (let r = 0; r < 5; r++) for (const x of [-1, 1]) SEATS.push([x * 1.02, FLOOR + .1, 2.35 - r * 1.3]);
const BULBS = ['#ff5a4f', '#ffd23f', '#4fd37a', '#4fb0ff', '#ff8ad0'];
function busGeo(paint, trim, seat) {
  return kit(k => {
    k.box(4.7, 1.75, 7.9, { p: [0, 2.62, -.3], b: .42, c: [mixc(paint, '#c96a00', .28), paint], gloss: .22 });
    k.box(4.86, .3, 8.06, { p: [0, 3.36, -.3], b: .15, c: trim, gloss: .2 }); k.box(4.8, .16, 7.98, { p: [0, 2.32, -.3], b: .08, c: '#f2604c', gloss: .2 });
    k.box(4.2, .1, 7.4, { p: [0, FLOOR, -.3], b: .04, c: '#c98d5a' }); for (let i = 0; i < 9; i++) k.box(4.1, .04, .68, { p: [0, FLOOR + .06, 3 - i * .82], b: .02, c: i % 2 ? '#d49c68' : '#dda878' });
    for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { const z = 2.45 - i * 1.82; k.ring(.34, .09, { p: [s * 2.35, 2.86, z], r: [0, Math.PI / 2, 0], c: trim, gloss: .4 }); k.ball(.33, { p: [s * 2.3, 2.86, z], s: [.24, 1, 1], c: '#ffe9a8', glow: 1, gloss: .7 }); }
    for (const [x, y, z] of SEATS) { k.box(1.5, .34, .92, { p: [x, y + .1, z], b: .16, c: [mixc(seat, '#5a1330', .25), seat] }); k.box(1.5, 1.02, .28, { p: [x, y + .55, z - .56], r: [-.14, 0, 0], b: .14, c: [mixc(seat, '#5a1330', .2), seat] }); k.box(1.24, .12, .06, { p: [x, y + 1.0, z - .77], r: [-.14, 0, 0], b: .03, c: trim }); }
    const rail = { c: '#fff1cf', gloss: .5 };                                            // rails, poles and lamps
    for (const s of [-1, 1]) { k.pipe([[s * 2.22, 4.32, 3.3], [s * 2.22, 4.3, .8], [s * 2.22, 4.3, -1.6], [s * 2.22, 4.32, -3.95]], .075, { ...rail, sides: 7 }); for (const z of [2.0, .35, -1.3, -2.8]) k.can(.06, .06, .9, { p: [s * 2.22, 3.88, z], ...rail, sides: 8 });
      for (const z of [3.42, -4.02]) { k.can(.1, .12, 3.1, { p: [s * 2.12, 5.0, z], c: ['#e8553f', '#ff7f5f'], gloss: .4, sides: 10 }); k.ball(.2, { p: [s * 2.12, 6.62, z], c: '#ffd23f', gloss: .7, d: 1 }); } }
    k.pipe([[-2.12, 4.3, -3.98], [0, 4.34, -4.1], [2.12, 4.3, -3.98]], .07, { ...rail, sides: 7 });
    k.box(3.0, 1.12, .3, { p: [0, 4.92, -4.12], b: .14, c: '#1c2350' }); k.box(3.0, .92, .3, { p: [0, 4.5, 3.52], b: .14, c: '#1c2350' }); for (const x of [-1.1, 1.1]) { k.can(.07, .07, 1.2, { p: [x, 4.0, -4.1], ...rail, sides: 8 }); k.can(.07, .07, .8, { p: [x, 3.8, 3.52], ...rail, sides: 8 }); }
    for (const x of [-1.72, 1.72]) { k.ball(.27, { p: [x, 2.92, -4.24], s: [1, 1, .5], c: '#ff4030', glow: 1.35, gloss: .6, d: 1 }); k.ring(.29, .07, { p: [x, 2.92, -4.24], c: trim, gloss: .4, seg: 20 }); k.ball(.3, { p: [x, 2.95, 3.66], s: [1, 1, .55], c: '#fff0b0', glow: 1.25, gloss: .7, d: 1 }); k.ring(.32, .07, { p: [x, 2.95, 3.66], c: trim, gloss: .4, seg: 20 }); }
    k.can(.05, .05, .5, { p: [2.12, 5.7, 3.7], r: [Math.PI / 2, 0, 0], c: '#e8553f', sides: 8 }); k.turn([[.02, .3], [.12, .3], [.17, .16], [.2, 0], [.29, -.1], [.27, -.12], [.02, -.1]], { p: [2.12, 5.38, 3.9], s: 1.15, c: '#ffc23a', gloss: .8 }); k.ball(.07, { p: [2.12, 5.24, 3.9], c: '#c9821c', d: 0 });
  });
}
function lights() {                                                                       // a string of bulbs along each side
  return kit(k => { for (const s of [-1, 1]) { const at = t => [s * 2.12, 6.45 - Math.sin(t * Math.PI) * .8, lerp(3.42, -4.02, t)]; const p = []; for (let i = 0; i <= 16; i++) p.push(at(Math.min(.9999, i / 16))); k.pipe(p, .03, { c: '#27306b', sides: 5, seg: 32 }); for (let i = 1; i < 12; i++) { const [x, y, z] = at(i / 12); k.ball(.15, { p: [x, y - .2, z], s: [1, 1.25, 1], c: BULBS[(i + (s > 0 ? 2 : 0)) % 5], glow: 1.15, gloss: .7, d: 1 }); k.can(.07, .07, .1, { p: [x, y - .03, z], c: '#27306b', sides: 6 }); } } });
}

/* ---------- presents from the passengers, to wear ---------- */
const flower = (k, p, r, s, c, mid = '#ffc62e') => k.at(p, r, s, () => { for (let i = 0; i < 7; i++) { const a = i / 7 * TAU; k.ball(.2, { p: [Math.cos(a) * .27, .02, Math.sin(a) * .27], s: [1, .4, .72], r: [0, -a, 0], c, d: 0 }); } k.ball(.17, { p: [0, .07, 0], s: [1, .6, 1], c: mid, d: 0 }); });
const HAT = [0, 2.02, 5.95], EYE = [3.0, .66, 4.95];
export const GIFTS = [
  { id: 'scarf', name: 'stripy scarf', at: [0, 1.0, -6.1], make: k => { const n = 16; for (let i = 0; i < n; i++) { const a = i / n * TAU; k.box(.52, .5, .92, { p: [Math.cos(a) * 1.18, Math.sin(a) * 1.02 + .1, 0], r: [0, 0, a + Math.PI / 2], b: .2, c: i % 2 ? '#fff4d8' : '#f2604c' }); } for (const [x, r, l] of [[.5, .25, 5], [-.15, -.3, 4]]) for (let i = 0; i < l; i++) k.box(.62, .46, .22, { p: [x + Math.sin(r) * i * .42 + .5, -1.15 - i * .42, .2 + i * .02], r: [0, 0, r], b: .1, c: i % 2 ? '#fff4d8' : '#f2604c', sway: i * .03 }); } },
  { id: 'daisies', name: 'daisy chain', at: [0, 0, 3.9], make: k => { const s = sAt(3.9), n = 12; const P = []; for (let i = 0; i < n; i++) { const a = lerp(.12, Math.PI - .12, i / (n - 1)), [x, y] = skin(s, a, .1); P.push([x, y, 0]); } k.pipe(P, .09, { c: '#5fae4d', sides: 6 }); P.forEach(([x, y], i) => flower(k, [x * 1.02, y + .06, 0], [0, 0, -Math.atan2(x, y + 1.2)], 1.65, i % 3 ? '#fffaf0' : '#ffd1dc')); } },
  { id: 'orange', name: 'orange', at: HAT, slot: 'hat', make: k => { k.ball(.78, { p: [0, .72, 0], s: [1, .92, 1], c: ['#f28a1c', '#ffa733'], gloss: .28, d: 3 }); k.can(.05, .07, .16, { p: [0, 1.46, 0], c: '#7a5a2c', sides: 6 }); k.ball(.36, { p: [.3, 1.52, 0], s: [1, .16, .5], r: [0, 0, .3], c: '#5fae4d', d: 1 }); } },
  { id: 'cheese', name: 'cheese lantern', at: [0, 2.35, 5.3], make: k => { k.pipe([[0, -.1, -.1], [0, 1.6, .5], [0, 2.75, 2.2], [0, 2.7, 3.9]], t => lerp(.14, .06, t), { c: '#c98d5a', sides: 8 }); k.can(.02, .02, .7, { p: [0, 2.35, 3.95], c: '#fff1cf', sides: 5 }); const s = new T.Shape(); s.absarc(0, 0, .92, .62, TAU - .62, false); s.absarc(.62, 0, .56, TAU - 1.25, 1.25, true); k.slab(s, .62, { p: [0, 1.2, 3.95], r: [0, Math.PI / 2, 0], c: '#ffd447', glow: 1.45, seg: 20, b: .16, ao: 0 }); for (const [z, y, r] of [[.55, .3, .17], [.42, -.42, .13], [.72, -.08, .1]]) for (const x of [-.28, .28]) k.ball(r, { p: [x, 1.2 + y, 3.95 + z], s: [.4, 1, 1], c: '#e8a51c', glow: 1.1, d: 0 }); } },
  { id: 'glasses', name: 'reading glasses', at: [0, 0, 0], make: k => { const c = '#b5402f', gloss = .6; for (const s of [-1, 1]) { k.ring(1.08, .13, { p: [s * 3.42, .68, 5.18], r: [0, s * 1.08, 0], c, gloss, seg: 36 }); k.pipe([[s * 3.86, .86, 4.2], [s * 3.95, 1.0, 3.2], [s * 3.78, 1.1, 2.2]], .1, { c, gloss, sides: 7 }); } const P = []; for (let i = 0; i <= 14; i++) { const a = lerp(.5, Math.PI - .5, i / 14); P.push(skin(sAt(6.1 + Math.sin(a) * .35), a, .12)); } k.pipe(P, .11, { c, gloss, sides: 7 }); } },
  { id: 'rainhat', name: 'rain hat', at: HAT, slot: 'hat', make: k => { k.turn([[0, 1.75], [.5, 1.68], [.95, 1.36], [1.18, .8], [1.24, .34], [1.3, .3], [1.75, .06], [2.0, -.3], [1.94, -.34], [1.62, -.06], [1.2, .14], [0, .2]], { r: [-.1, 0, 0], c: ['#f0ae12', '#ffd23f'], gloss: .5 }); k.ring(1.25, .09, { p: [0, .38, .02], r: [Math.PI / 2 - .1, 0, 0], c: '#e8553f' }); } },
  { id: 'bobble', name: 'bobble hat', at: HAT, slot: 'hat', make: k => { k.grid(40, 16, (u, v) => { const a = u * TAU, r = 1.42 * Math.sqrt(Math.max(0, 1 - v ** 2.2)) * (1 + .035 * Math.cos(a * 14)); return [Math.cos(a) * r, .1 + v * 1.9, Math.sin(a) * r]; }, { c: (x, y) => { const b = Math.floor(y * 2.1); return ['#8a4fc9', '#ff8ad0', '#8a4fc9', '#ffd8ec', '#8a4fc9'][b % 5]; }, inside: false }); for (let i = 0; i < 18; i++) { const a = i / 18 * TAU; k.box(.5, .62, .3, { p: [Math.cos(a) * 1.42, .18, Math.sin(a) * 1.42], r: [0, -a + Math.PI / 2, 0], b: .14, c: '#ffd8ec' }); } k.blob(.62, .22, 5, { p: [0, 2.3, 0], c: '#fff4fa', d: 3 }); } },
  { id: 'flags', name: 'winner’s flags', at: [0, 0, -4.02], deck: 1, make: k => { for (const s of [-1, 1]) for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) k.box(.02 + .36, .34, .05, { p: [s * 2.12 + .2 + i * .34, 8.1 - j * .32, -.0], b: .02, n: 1, c: (i + j) % 2 ? '#1c2350' : '#ffffff', sway: i * .045 }); for (const s of [-1, 1]) k.can(.05, .05, 2, { p: [s * 2.12, 7.5, 0], c: '#ffd23f', sides: 7, gloss: .4 }); } },
  { id: 'balloons', name: 'balloons', at: [-2.1, 6.2, -4.0], deck: 1, make: k => { const C = ['#ff5a4f', '#ffd23f', '#4fb0ff', '#4fd37a', '#ff8ad0', '#a07cf0']; [[-1.6, 3.1, -.3], [-.5, 2.6, -.1], [-2.7, 2.3, -.4], [-1.3, 2.0, -1.2], [-1.9, 1.7, .7], [-.6, 1.5, .5]].forEach(([x, y, z], i) => { k.ball(.72, { p: [x, y, z], s: [1, 1.16, 1], c: C[i], gloss: .75, sway: .22 }); k.cone(.14, .2, { p: [x, y - .96, z], c: C[i], sides: 8, sway: .2 }); k.pipe([[x, y - .93, z], [x * .4, y * .5, z * .4], [0, 0, 0]], .018, { c: '#fff4d2', sides: 4, sway: (a, b) => b / 18 }); }); } },
  { id: 'duckring', name: 'duck ring', at: [0, .72, -4.95], make: k => { k.ring(1.62, .52, { s: [1.05, .95, 1], c: ['#f7b51a', '#ffd94a'], gloss: .55, seg: 44, sides: 16 }); k.ball(.66, { p: [0, 2.28, .15], c: '#ffd94a', gloss: .55 }); k.ball(.3, { p: [0, 2.16, .78], s: [1.2, .5, 1], c: '#ff7f2a', gloss: .4, d: 1 }); for (const s of [-1, 1]) k.ball(.1, { p: [s * .34, 2.46, .62], c: '#1c2350', gloss: 1, d: 0 }); } },
  { id: 'santa', name: 'Santa hat', at: HAT, slot: 'hat', xmas: 1, make: k => { k.pipe([[0, .1, 0], [0, 1.3, -.1], [.2, 2.2, -.5], [.9, 2.5, -1.1], [1.6, 1.9, -1.4]], t => lerp(1.32, .2, Math.pow(t, .8)), { c: ['#c01f2e', '#e8343f'], sides: 18, seg: 24 }); for (let i = 0; i < 14; i++) { const a = i / 14 * TAU; k.ball(.42, { p: [Math.cos(a) * 1.28, .16, Math.sin(a) * 1.28], c: '#ffffff', d: 1 }); } k.ball(.42, { p: [1.72, 1.7, -1.42], c: '#ffffff', d: 1 }); } },
];

/* ---------- the whale itself ---------- */
const _e = new T.Euler(), _m = new T.Matrix4(), _v = V();
export class Whale {
  constructor(o = {}) {
    this.g = new T.Group(); BODY = BODY || bodyGeo(); this.mat = toy({ whale: true, fuzz: .8, ...o }); this.u = this.mat.uniforms;
    this.body = new T.Mesh(BODY, this.mat); this.body.castShadow = this.body.receiveShadow = true; this.body.frustumCulled = false; this.g.add(this.body);
    // its shadow has to swim too
    const S = this.u.uSwim, F = this.u.uFlap; const d = new T.MeshDepthMaterial({ depthPacking: T.RGBADepthPacking }); d.onBeforeCompile = s => { s.uniforms.uSwim = S; s.uniforms.uFlap = F; s.vertexShader = 'uniform vec4 uSwim; uniform vec2 uFlap; attribute vec4 aux;\n' + s.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
      { float w = aux.z, f = w > 0. ? sin(uFlap.x - w * 1.1) * uFlap.y : 0.; transformed.y += f * w * w * 2.6; float t = (8. - position.z) / 16.5, z0 = position.z - 1.; transformed.y += uSwim.y * t * t * sin(uSwim.x - t * 2.7) * 1.5 + uSwim.w * z0 * z0 * .02; transformed.x += uSwim.z * z0 * z0 * .02; }`); }; this.body.customDepthMaterial = d;
    this.parts = []; const back = o.back || '#4a93e6', lidc = o.back2 || '#2c43a6';
    // eyes
    this.eyes = [-1, 1].map(s => {
      const g = new T.Group(); g.add(model(k => { k.ball(.72, { c: '#11163a', gloss: 1, d: 3, ao: 0 }); k.ball(.2, { p: [.14, .28, .6], c: '#fff', glow: 1.5, d: 1, ao: 0 }); k.ball(.1, { p: [-.24, -.16, .66], c: '#fff', glow: 1.3, d: 0, ao: 0 }); k.ring(.73, .11, { p: [0, 0, .02], c: mixc(back, '#ffffff', .22), seg: 32 }); }, MAT.toy, false));
      const lid = model(k => k.dome(.81, { c: mixc(lidc, back, .35), arc: .5, ao: 0 }), MAT.toy, false), lid2 = model(k => k.dome(.795, { c: mixc(back, '#ffffff', .1), arc: .5, ao: 0 }), MAT.toy, false); g.add(lid, lid2); g.rotation.order = 'YXZ'; g.rotation.y = s * 1.08; this.fix(g, [s * EYE[0], EYE[1], EYE[2]]); return { g, lid, lid2 };
    });
    this.fix(model(k => { for (const x of [-.26, .26]) { k.ring(.24, .1, { p: [x, 0, 0], r: [Math.PI / 2, 0, 0], s: [1, 1.5, 1], c: mixc(lidc, '#ffffff', .22), seg: 20, sides: 8 }); k.ball(.22, { p: [x, -.02, 0], s: [1, .3, 1.5], c: '#151b45', d: 1 }); } }), [0, 2.5, 4.85]);
    // the bus
    const deck = this.deck = new T.Group(); deck.add(busGeo(o.paint || '#ffc62e', '#fff4d8', o.seat || '#f2604c').mesh(MAT.toy)); this.bulbs = lights().mesh(toy({ sway: false }), false); deck.add(this.bulbs); this.fix(deck, [0, 0, -.3], [0, 0, .3]);
    const num = o.num || '52';
    for (const s of [-1, 1]) { const d = decal(3.7, .62, 512, word($t('WHALE BUS'), '#1c2350', null, .8)); d.position.set(s * 2.37, 2.78, -.3); d.rotation.y = s * Math.PI / 2; d.visible = false; deck.add(d); }
    this.sign = decal(2.86, .98, 512, word(num, '#ffe08a'), 1); this.sign.position.set(0, 4.92, -4.29); this.sign.rotation.y = Math.PI; deck.add(this.sign);
    this.front = decal(2.86, .78, 512, word(num, '#ffe08a'), 1); this.front.position.set(0, 4.5, 3.69); deck.add(this.front); this.num = num;
    this.gifts = GIFTS.map(q => { const m = kit(q.make).mesh(MAT.toy); m.visible = false; if (q.deck) { m.position.set(q.at[0], q.at[1], q.at[2]); deck.add(m); } else this.fix(m, q.at); return m; });
    this.swim = .7; this.phase = 0; this.flap = 0; this.turn = 0; this.lift = 0; this.blink = 2; this.lidT = .12; this.lid = .12; this.happy = 0; this.mouth = 0; this.sing = 0; this.pop = GIFTS.map(() => 1);
  }
  fix(o, at, off = [0, 0, 0]) { this.g.add(o); o.userData.base = o.rotation.y; this.parts.push({ o, at: V(...at), off: V(...off) }); return o; }
  // where a point of the still whale has swum to, and how it is tilted there
  bend(p, out) {
    const S = this.u.uSwim.value, t = (8 - p.z) / 16.5, a = S.y, ph = S.x - t * 2.7, z0 = p.z - 1, k = Math.sin(ph);
    out.y = p.y + a * (t * t * k * 1.5 + .12 * (1 - t) * (1 - t) * Math.sin(ph + 2.4)) + S.w * z0 * z0 * .02; out.x = p.x + S.z * z0 * z0 * .02; out.z = p.z;
    out.pitch = -Math.atan(-(a * (2 * t * k * 1.5 - t * t * Math.cos(ph) * 4.05)) / 16.5 + S.w * z0 * .04); out.yaw = Math.atan(S.z * z0 * .04); return out;
  }
  place(o, at, off) { const b = this.bend(at, _b); o.position.set(b.x, b.y, b.z); o.rotation.x = (o.userData.rx || 0) + b.pitch; o.rotation.y = (o.userData.base || 0) + b.yaw; if (off) { _v.copy(off).applyEuler(o.rotation); o.position.add(_v); } }
  wear(i, on, now) { const q = GIFTS[i]; if (on && q.slot) GIFTS.forEach((x, j) => { if (x.slot === q.slot) this.gifts[j].visible = false; }); this.gifts[i].visible = !!on; if (on && !now) this.pop[i] = 0; }
  worn(i) { return this.gifts[i].visible; }
  update(dt, speed = 1) {
    this.phase += dt * lerp(1.5, 4.2, clamp(speed)); this.flap += dt * lerp(1.2, 2.6, clamp(speed)); const u = this.u, S = u.uSwim.value; S.set(this.phase, this.swim, this.turn, this.lift); u.uFlap.value.set(this.flap, lerp(.42, .8, clamp(speed)));
    this.blink -= dt; let shut = this.lidT; if (this.blink < 0) { shut = 1; if (this.blink < -.13) this.blink = 1.6 + Math.random() * 4; } if (this.happy > 0) { this.happy -= dt; shut = 1; } this.lid = damp(this.lid, shut, 26, dt);
    for (const e of this.eyes) { e.lid.rotation.x = lerp(-1.35, .06, this.lid); e.lid2.rotation.x = Math.PI + lerp(1.42, .06, this.lid * .9 + .02); }
    u.uMouth.value = this.mouth; u.uFreckle.value = damp(u.uFreckle.value, .25 + this.sing * .9, 5, dt); u.uBlush.value = damp(u.uBlush.value, this.happy > 0 ? .95 : .6, 6, dt);
    for (const p of this.parts) this.place(p.o, p.at, p.off);
    this.gifts.forEach((m, i) => { if (this.pop[i] < 1) { this.pop[i] = Math.min(1, this.pop[i] + dt * 1.7); const t = this.pop[i], s = 1 + 2.4 * Math.pow(t - 1, 3) + 1.4 * Math.pow(t - 1, 2); m.scale.setScalar(Math.max(.01, s)); } });
  }
}
const _b = { x: 0, y: 0, z: 0, pitch: 0, yaw: 0 };
