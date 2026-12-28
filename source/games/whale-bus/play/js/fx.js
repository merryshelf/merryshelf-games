// Things that sparkle: the glow over the whole picture, puffs, water, notes, star trails, rainbows and snow.
import { T, U, V, kit, toy, starShape, clamp, lerp, damp, rng, TAU, easeOutBack } from './kit.js';

/* ---------- glow and final colour ---------- */
const quadV = 'varying vec2 u; void main(){ u = uv; gl_Position = vec4(position.xy, 0., 1.); }';
export class Post {
  constructor(renderer, quality) {
    this.r = renderer; this.ok = true; const opt = { type: T.HalfFloatType, minFilter: T.LinearFilter, magFilter: T.LinearFilter, depthBuffer: false };
    this.scene = new T.WebGLRenderTarget(4, 4, { ...opt, depthBuffer: true, samples: quality > 0 ? 4 : 2 }); this.mips = [0, 1, 2, 3].map(() => new T.WebGLRenderTarget(4, 4, opt)); this.up = [0, 1, 2].map(() => new T.WebGLRenderTarget(4, 4, opt));
    const M = (f, u) => new T.ShaderMaterial({ vertexShader: quadV, fragmentShader: f, uniforms: u, depthTest: false, depthWrite: false, toneMapped: false });
    this.down = M(/* glsl */`varying vec2 u; uniform sampler2D t; uniform vec2 px; uniform float first; vec3 s(vec2 o){ vec3 c = texture2D(t, u + o * px).rgb; if (first > .5) { c = min(c, vec3(6.)); float l = max(c.r, max(c.g, c.b)); c *= smoothstep(1., 2.2, l); } return c; }
      void main(){ gl_FragColor = vec4((s(vec2(0.)) * 4. + s(vec2(-1.)) + s(vec2(1.)) + s(vec2(1., -1.)) + s(vec2(-1., 1.))) / 8., 1.); }`, { t: { value: null }, px: { value: new T.Vector2() }, first: { value: 0 } });
    this.blur = M(/* glsl */`varying vec2 u; uniform sampler2D t, b; uniform vec2 px; uniform float k; vec3 s(float x, float y){ return texture2D(t, u + vec2(x, y) * px).rgb; }
      void main(){ vec3 c = (s(-2., 0.) + s(2., 0.) + s(0., 2.) + s(0., -2.) + 2. * (s(-1., 1.) + s(1., 1.) + s(1., -1.) + s(-1., -1.))) / 12.; gl_FragColor = vec4(c * k + texture2D(b, u).rgb, 1.); }`, { t: { value: null }, b: { value: null }, px: { value: new T.Vector2() }, k: { value: .9 } });
    this.last = M(/* glsl */`varying vec2 u; uniform sampler2D t, b; uniform float bloom, dark, uTime, warm; uniform vec2 px;
      vec3 tone(vec3 c){ float x = min(c.r, min(c.g, c.b)), o = x < .08 ? x - 6.25 * x * x : .04; c -= o; float p = max(c.r, max(c.g, c.b)); if (p < .74) return c; float d = .26, n = 1. - d * d / (p + d - .74); c *= n / p; return mix(c, vec3(n), 1. - 1. / (.14 * (p - n) + 1.)); }
      void main(){ vec3 c = texture2D(t, u).rgb + texture2D(b, u).rgb * bloom; c = tone(max(c, 0.)); float l = dot(c, vec3(.2126, .7152, .0722)); c = mix(vec3(l), c, 1.12);
        vec2 q = u - .5; c *= 1. - dot(q, q) * .34; c = mix(c, vec3(.03, .04, .12), dark);
        c = mix(c * 12.92, 1.055 * pow(max(c, 1e-5), vec3(1. / 2.4)) - .055, step(.0031308, c)); c += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233)) + uTime) * 43758.5453) - .5) / 255.; gl_FragColor = vec4(c, 1.); }`, { t: { value: null }, b: { value: null }, bloom: { value: .55 }, dark: { value: 0 }, uTime: U.uTime, warm: { value: 0 }, px: { value: new T.Vector2() } });
    this.quad = new T.Mesh(new T.PlaneGeometry(2, 2), this.last); this.quad.frustumCulled = false; this.qs = new T.Scene(); this.qs.add(this.quad); this.cam = new T.Camera();
  }
  size(w, h) { this.scene.setSize(w, h); this.mips.forEach((m, i) => m.setSize(Math.max(2, w >> i + 2), Math.max(2, h >> i + 2))); this.up.forEach((m, i) => m.setSize(Math.max(2, w >> i + 2), Math.max(2, h >> i + 2))); }
  pass(m, to) { this.quad.material = m; this.r.setRenderTarget(to); this.r.render(this.qs, this.cam); }
  render(scene, camera) {
    const r = this.r; r.setRenderTarget(this.scene); r.render(scene, camera);
    let src = this.scene; this.mips.forEach((m, i) => { const u = this.down.uniforms; u.t.value = src.texture; u.px.value.set(1 / src.width, 1 / src.height); u.first.value = i ? 0 : 1; this.pass(this.down, m); src = m; });
    let low = this.mips[3]; for (let i = 2; i >= 0; i--) { const u = this.blur.uniforms; u.t.value = low.texture; u.b.value = this.mips[i].texture; u.px.value.set(.5 / low.width, .5 / low.height); this.pass(this.blur, this.up[i]); low = this.up[i]; }
    const u = this.last.uniforms; u.t.value = this.scene.texture; u.b.value = this.up[0].texture; this.pass(this.last, null);
  }
}

/* ---------- little pictures: puffs, notes, hearts… all drawn here ---------- */
export const PIC = { puff: 0, star: 1, note: 2, notes: 3, heart: 4, drop: 5, spark: 6, flake: 7, ring: 8, paper: 9, bubble: 10, petal: 11, streak: 12, soft: 13, zed: 14, bang: 15 };
function atlas() {
  const S = 128, c = document.createElement('canvas'); c.width = c.height = S * 4; const g = c.getContext('2d'); g.lineCap = g.lineJoin = 'round';
  const cell = (i, f) => { g.save(); g.translate((i % 4 + .5) * S, (Math.floor(i / 4) + .5) * S); g.fillStyle = g.strokeStyle = '#fff'; f(); g.restore(); };
  const glow = (r, stops) => { const a = g.createRadialGradient(0, 0, 0, 0, 0, r); stops.forEach(([p, o]) => a.addColorStop(p, `rgba(255,255,255,${o})`)); g.fillStyle = a; g.beginPath(); g.arc(0, 0, r, 0, TAU); g.fill(); };
  cell(0, () => { for (const [x, y, r] of [[0, 4, 34], [-22, 8, 24], [23, 9, 23], [-9, -17, 25], [13, -13, 24]]) { g.save(); g.translate(x, y); glow(r * 1.2, [[0, .95], [.55, .8], [1, 0]]); g.restore(); } });
  cell(1, () => { g.beginPath(); for (let i = 0; i < 10; i++) { const a = i / 10 * TAU - Math.PI / 2, r = i % 2 ? 24 : 46; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); } g.closePath(); g.lineWidth = 12; g.fill(); g.stroke(); });
  cell(2, () => { g.beginPath(); g.ellipse(-12, 32, 19, 14, -.35, 0, TAU); g.fill(); g.lineWidth = 9; g.beginPath(); g.moveTo(4, 30); g.lineTo(4, -42); g.quadraticCurveTo(12, -20, 30, -12); g.stroke(); });
  cell(3, () => { for (const x of [-26, 24]) { g.beginPath(); g.ellipse(x - 6, 32, 17, 13, -.35, 0, TAU); g.fill(); g.lineWidth = 9; g.beginPath(); g.moveTo(x + 8, 30); g.lineTo(x + 8, -34); g.stroke(); } g.lineWidth = 15; g.beginPath(); g.moveTo(-18, -30); g.lineTo(32, -38); g.stroke(); });
  cell(4, () => { g.beginPath(); g.moveTo(0, 42); g.bezierCurveTo(-70, -6, -44, -56, 0, -22); g.bezierCurveTo(44, -56, 70, -6, 0, 42); g.fill(); });
  cell(5, () => { g.beginPath(); g.moveTo(0, -44); g.bezierCurveTo(12, -18, 30, 0, 30, 18); g.arc(0, 18, 30, 0, Math.PI); g.bezierCurveTo(-30, 0, -12, -18, 0, -44); g.globalAlpha = .9; g.fill(); });
  cell(6, () => { g.beginPath(); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU, r = i % 2 ? 9 : 54; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); } g.closePath(); g.fill(); glow(30, [[0, .9], [1, 0]]); });
  cell(7, () => { g.lineWidth = 7; for (let i = 0; i < 6; i++) { g.save(); g.rotate(i / 6 * TAU); g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -46); g.moveTo(-13, -40); g.lineTo(0, -26); g.lineTo(13, -40); g.stroke(); g.restore(); } });
  cell(8, () => { g.lineWidth = 9; g.beginPath(); g.arc(0, 0, 46, 0, TAU); g.stroke(); });
  cell(9, () => { g.beginPath(); g.roundRect ? g.roundRect(-34, -20, 68, 40, 8) : g.rect(-34, -20, 68, 40); g.fill(); });
  cell(10, () => { g.globalAlpha = .28; g.beginPath(); g.arc(0, 0, 48, 0, TAU); g.fill(); g.globalAlpha = .95; g.lineWidth = 5; g.stroke(); g.lineWidth = 9; g.beginPath(); g.arc(0, 0, 33, 3.5, 4.5); g.stroke(); });
  cell(11, () => { g.beginPath(); g.moveTo(0, 44); g.bezierCurveTo(-42, 10, -30, -44, 0, -40); g.bezierCurveTo(30, -44, 42, 10, 0, 44); g.fill(); });
  cell(12, () => { const a = g.createLinearGradient(-60, 0, 60, 0); a.addColorStop(0, 'rgba(255,255,255,0)'); a.addColorStop(1, '#fff'); g.fillStyle = a; g.beginPath(); g.moveTo(-60, 0); g.quadraticCurveTo(40, -9, 58, 0); g.quadraticCurveTo(40, 9, -60, 0); g.fill(); });
  cell(13, () => glow(62, [[0, 1], [.25, .55], [1, 0]]));
  cell(14, () => { g.lineWidth = 15; g.beginPath(); g.moveTo(-24, -28); g.lineTo(24, -28); g.lineTo(-24, 28); g.lineTo(24, 28); g.stroke(); });
  cell(15, () => { g.lineWidth = 18; g.beginPath(); g.moveTo(0, -40); g.lineTo(0, 12); g.stroke(); g.beginPath(); g.arc(0, 40, 11, 0, TAU); g.fill(); });
  const t = new T.CanvasTexture(c); t.colorSpace = T.NoColorSpace; t.generateMipmaps = true; t.minFilter = T.LinearMipmapLinearFilter; return t;
}
export class Sparks {
  constructor(max) {
    this.max = max; this.list = []; const q = new T.PlaneGeometry(1, 1), g = this.g = new T.InstancedBufferGeometry(); g.index = q.index; g.setAttribute('position', q.attributes.position); g.setAttribute('uv', q.attributes.uv);
    const A = (n, k) => { const a = new T.InstancedBufferAttribute(new Float32Array(max * k), k); a.setUsage(T.DynamicDrawUsage); g.setAttribute(n, a); return a; }; this.a = A('iA', 4); this.b = A('iB', 4); this.c = A('iC', 4);
    this.mesh = new T.Mesh(g, new T.ShaderMaterial({ uniforms: { t: { value: atlas() }, uSun: U.uSun, uAmbTop: U.uAmbTop }, transparent: true, depthWrite: false, blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneMinusSrcAlphaFactor, vertexShader: /* glsl */`
      attribute vec4 iA, iB, iC; varying vec2 u; varying vec4 c; varying float add; // iA: place + size, iB: turn, picture, shine, squash
      void main(){ float s = sin(iB.x), k = cos(iB.x); vec2 p = position.xy * vec2(1., iB.w) * iA.w; p = vec2(p.x * k - p.y * s, p.x * s + p.y * k); vec4 m = viewMatrix * vec4(iA.xyz, 1.); m.xy += p; gl_Position = projectionMatrix * m; float i = floor(iB.y + .5); u = (vec2(mod(i, 4.), 3. - floor(i / 4.)) + uv) / 4.; c = iC; add = iB.z; }`, fragmentShader: /* glsl */`
      uniform sampler2D t; varying vec2 u; varying vec4 c; varying float add; uniform vec3 uSun, uAmbTop;
      void main(){ float a = texture2D(t, u).a * c.a; if (a < .004) discard; vec3 l = add > 0. ? vec3(1. + add) : (uSun * .55 + uAmbTop * .8); gl_FragColor = vec4(c.rgb * l * a, a * (1. - clamp(add, 0., 1.) * .8));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }` })); this.mesh.frustumCulled = false; this.mesh.renderOrder = 20; g.instanceCount = 0; this._c = new T.Color();
  }
  // p place, v speed, life seconds, size, grow (size change), pic, c colour, a strength, shine (light of its own), g gravity, drag, spin, hold (how much of life before fading)
  add(o) { if (this.list.length >= this.max) this.list.shift(); const c = this._c.set(o.c || '#fff'); this.list.push({ x: o.p.x, y: o.p.y, z: o.p.z, vx: o.v ? o.v.x : 0, vy: o.v ? o.v.y : 0, vz: o.v ? o.v.z : 0, t: -(o.wait || 0), life: o.life || 1, size: o.size || 1, grow: o.grow || 0, pic: PIC[o.pic || 'soft'], r: c.r, gg: c.g, b: c.b, a: o.a ?? 1, shine: o.shine || 0, g: o.g || 0, drag: o.drag || 0, turn: o.turn || 0, spin: o.spin || 0, hold: o.hold ?? .4, sq: o.sq || 1, sway: o.sway || 0, seed: Math.random() * 9, pop: o.pop }); }
  burst(n, p, f) { for (let i = 0; i < n; i++) { const o = f(i, i / n); if (o) this.add({ p, ...o }); } }
  update(dt) {
    const L = this.list; let n = 0;
    for (let i = 0; i < L.length; i++) {
      const s = L[i]; s.t += dt; if (s.t >= s.life) continue; L[n++] = s; if (s.t < 0) continue;
      s.vy -= s.g * dt; const k = Math.exp(-s.drag * dt); s.vx *= k; s.vy *= k; s.vz *= k; s.x += (s.vx + Math.sin(s.t * 3 + s.seed) * s.sway) * dt; s.y += s.vy * dt; s.z += (s.vz + Math.cos(s.t * 2.6 + s.seed) * s.sway) * dt; s.size += s.grow * dt; s.turn += s.spin * dt;
    }
    L.length = n; let j = 0; const A = this.a.array, B = this.b.array, C = this.c.array;
    for (let i = 0; i < n; i++) { const s = L[i]; if (s.t < 0) continue; const q = s.t / s.life, fade = q < s.hold ? 1 : 1 - (q - s.hold) / (1 - s.hold), size = s.size * (s.pop ? easeOutBack(clamp(s.t * 5)) : Math.min(1, s.t * 14)), e = j * 4; A[e] = s.x; A[e + 1] = s.y; A[e + 2] = s.z; A[e + 3] = Math.max(0, size); B[e] = s.turn; B[e + 1] = s.pic; B[e + 2] = s.shine; B[e + 3] = s.sq; C[e] = s.r; C[e + 1] = s.gg; C[e + 2] = s.b; C[e + 3] = s.a * fade; j++; }
    this.g.instanceCount = j; for (const a of [this.a, this.b, this.c]) { a.clearUpdateRanges(); a.addUpdateRange(0, j * 4); a.needsUpdate = true; }
  }
}

/* ---------- the trail of stars that shows the way ---------- */
const _m = new T.Matrix4(), _q = new T.Quaternion(), _e = new T.Euler(), _s = V(), _p = V();
export class Trail {
  constructor(max = 48) {
    this.max = max; const g = kit(k => k.slab(starShape(1, .56, 5, .34), .5, { c: ['#ffb21e', '#ffe06b'], glow: 1.5, gloss: .35, ao: 0 })).geo(); this.mesh = new T.InstancedMesh(g, toy({ sway: false, fuzz: 1.2 }), max); this.mesh.frustumCulled = false; this.mesh.castShadow = false; this.mesh.instanceMatrix.setUsage(T.DynamicDrawUsage); this.stars = []; this.mesh.count = 0;
  }
  // a gentle curve from a (heading along d) to b
  lay(a, d, b, first = 16, clear = p => p) {
    this.stars = this.stars.filter(s => s.got); const D = a.distanceTo(b); if (D < first + 14) return; const c1 = a.clone().addScaledVector(d, Math.min(60, D * .42)), c2 = b.clone().lerp(a, .3); c2.y = lerp(b.y, a.y, .25) + 4 * Math.sin(D);
    const n = Math.min(this.max - 4, Math.floor((D - first - 12) / 8.5)); for (let i = 0; i < n; i++) { const t = (first + i * 8.5) / D, u = 1 - t, p = V().addScaledVector(a, u * u * u).addScaledVector(c1, 3 * u * u * t).addScaledVector(c2, 3 * u * t * t).addScaledVector(b, t * t * t); p.y = Math.max(p.y, 7); clear(p); this.stars.push({ p, k: 0, wait: i * .045, seed: i * .7, i }); }
    this.end = b.clone();
  }
  clear() { for (const s of this.stars) if (!s.got) s.out = true; }
  // the lowest distance from p to any star still hanging, to know when the player has wandered off
  near(p) { let m = 1e9; for (const s of this.stars) if (!s.got && !s.out) m = Math.min(m, s.p.distanceTo(p)); return m; }
  update(dt, whale, reach, onGet, fwd) {
    const t = U.uTime.value; let n = 0; const keep = [];
    for (const s of this.stars) {
      s.wait -= dt; if (s.wait > 0) { keep.push(s); continue; }
      if (s.out) { s.k -= dt * 3; if (s.k <= 0) continue; } else if (s.got) { s.got += dt; const q = s.got / .34; if (q >= 1) continue; _p.copy(whale).setY(whale.y + 2.4); s.p.lerp(_p, 1 - Math.exp(-dt * 13)); s.k = 1.25 * (1 - q * q); } else { s.k = Math.min(1, s.k + dt * 3.2); if (s.p.distanceTo(whale) < reach) { s.got = 1e-3; onGet(s); for (const q of this.stars) if (q.i < s.i && !q.got) q.out = true; } else if (s.k > .9 && fwd && (s.p.x - whale.x) * fwd.x + (s.p.y - whale.y) * fwd.y + (s.p.z - whale.z) * fwd.z < -9) s.out = true; }
      keep.push(s); if (n < this.max) { const k = 1.42 * (s.got ? s.k : easeOutBack(clamp(s.k))); _m.compose(_p.copy(s.p).setY(s.p.y + 1.6 + Math.sin(t * 2 + s.seed) * .35), _q.setFromEuler(_e.set(.12, t * 1.7 + s.seed, 0)), _s.setScalar(Math.max(.001, k))); this.mesh.setMatrixAt(n++, _m); }
    }
    this.stars = keep; this.mesh.count = n; this.mesh.instanceMatrix.needsUpdate = true;
  }
}

/* ---------- rainbows ---------- */
export function rainbow(R = 10, w = 2.6) {
  const g = new T.RingGeometry(R - w, R, 72, 1, 0, Math.PI), m = new T.ShaderMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, uniforms: { k: { value: 1 }, R: { value: R }, w: { value: w }, uSun: U.uSun }, vertexShader: 'varying vec2 p; void main(){ p = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: /* glsl */`
    varying vec2 p; uniform float k, R, w; uniform vec3 uSun; vec3 h(float x) { vec3 c = mix(vec3(.55, .25, .95), vec3(.15, .5, 1.), smoothstep(0., .2, x)); c = mix(c, vec3(.2, .85, .45), smoothstep(.2, .42, x)); c = mix(c, vec3(1., .86, .2), smoothstep(.42, .62, x)); c = mix(c, vec3(1., .5, .15), smoothstep(.62, .8, x)); return mix(c, vec3(1., .22, .3), smoothstep(.8, .98, x)); }
    void main(){ float r = (length(p) - (R - w)) / w, a = atan(p.y, p.x) / 3.14159; float e = smoothstep(0., .16, r) * smoothstep(1., .84, r) * smoothstep(0., .22, a) * smoothstep(1., .78, a); gl_FragColor = vec4(h(r) * 1.15, e * k * .62);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }` }); const o = new T.Mesh(g, m); o.renderOrder = 12; o.userData.k = m.uniforms.k; return o;
}

/* ---------- a rainbow that streams out behind ---------- */
export class Ribbon {
  constructor(n = 56, w = 1.5) {
    this.n = n; this.w = w; this.L = []; this.k = 0; this.t = 0; const g = new T.BufferGeometry(), I = [], uv = new Float32Array(n * 4); for (let i = 0; i < n; i++) { uv.set([i / (n - 1), 0, i / (n - 1), 1], i * 4); if (i < n - 1) { const a = i * 2; I.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } }
    this.a = new T.BufferAttribute(new Float32Array(n * 6), 3); this.a.setUsage(T.DynamicDrawUsage); g.setAttribute('position', this.a); g.setAttribute('uv', new T.BufferAttribute(uv, 2)); g.setIndex(I); this.u = { k: { value: 0 }, q: { value: 1 }, uTime: U.uTime };
    this.mesh = new T.Mesh(g, new T.ShaderMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, uniforms: this.u, vertexShader: 'varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: /* glsl */`
      varying vec2 u; uniform float k, q, uTime; vec3 h(float x) { vec3 c = mix(vec3(.6, .3, 1.), vec3(.2, .6, 1.), smoothstep(0., .2, x)); c = mix(c, vec3(.25, .95, .5), smoothstep(.2, .42, x)); c = mix(c, vec3(1., .9, .25), smoothstep(.42, .62, x)); c = mix(c, vec3(1., .55, .2), smoothstep(.62, .8, x)); return mix(c, vec3(1., .28, .4), smoothstep(.8, .98, x)); }
      void main(){ float e = smoothstep(0., .08, u.y) * smoothstep(1., .92, u.y) * smoothstep(1., .35, u.x / q) * smoothstep(0., .03, u.x); gl_FragColor = vec4(h(u.y) * (1.15 + .15 * sin(u.x * 30. - uTime * 9.)), e * k * .85);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }` })); this.mesh.frustumCulled = false; this.mesh.renderOrder = 13; this.mesh.visible = false;
  }
  // p: where the ribbon leaves the whale, side: which way is sideways
  update(dt, p, side, on) {
    this.k = damp(this.k, on ? 1 : 0, on ? 6 : 1.4, dt); this.u.k.value = this.k; this.mesh.visible = this.k > .02; if (!this.mesh.visible) { this.L.length = 0; return; }
    this.t += dt; if (this.t > .035 || !this.L.length) { this.t = 0; this.L.unshift({ x: p.x, y: p.y, z: p.z, a: side.x, b: side.y, c: side.z }); if (this.L.length > this.n) this.L.pop(); this.u.q.value = Math.max(.03, (this.L.length - 1) / (this.n - 1)); } const A = this.a.array, L = this.L, w = this.w;
    for (let i = 0; i < this.n; i++) { const s = i === 0 ? { x: p.x, y: p.y, z: p.z, a: side.x, b: side.y, c: side.z } : L[Math.min(i, L.length - 1)], q = w * (1 + i / this.n * .8), y = s.y + Math.sin(i * .35 - U.uTime.value * 5) * .35 * i / this.n, e = i * 6; A[e] = s.x - s.a * q; A[e + 1] = y - s.b * q; A[e + 2] = s.z - s.c * q; A[e + 3] = s.x + s.a * q; A[e + 4] = y + s.b * q; A[e + 5] = s.z + s.c * q; } this.a.needsUpdate = true;
  }
}

/* ---------- snow, only at Christmas ---------- */
export function snow(n) {
  const R = rng(24), P = new Float32Array(n * 3), S = new Float32Array(n), g = new T.BufferGeometry(); for (let i = 0; i < n; i++) { P[i * 3] = R(); P[i * 3 + 1] = R(); P[i * 3 + 2] = R(); S[i] = R(); } g.setAttribute('position', new T.BufferAttribute(P, 3)); g.setAttribute('s', new T.BufferAttribute(S, 1));
  const u = { k: { value: 1 }, px: { value: 1 }, uTime: U.uTime, uLit: U.uCloudLit }; const m = new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: u, vertexShader: /* glsl */`
    attribute float s; uniform float uTime, px; varying float a; void main(){ vec3 B = vec3(90., 60., 90.), p = position * B; p.y -= uTime * (2.2 + s * 2.); p.x += sin(uTime * .6 + s * 40.) * 1.6 + uTime * .8; p.z += cos(uTime * .5 + s * 60.) * 1.6; p = mod(p - cameraPosition, B) - B * .5 + cameraPosition; vec4 m = viewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * m; gl_PointSize = px * (.16 + s * .2) / -m.z; a = smoothstep(45., 20., -m.z) * smoothstep(1.5, 6., -m.z); }`, fragmentShader: 'varying float a; uniform float k; uniform vec3 uLit; void main(){ float r = length(gl_PointCoord - .5); gl_FragColor = vec4(uLit * 1.1, smoothstep(.5, .15, r) * a * k * .9); }' });
  const o = new T.Points(g, m); o.frustumCulled = false; o.renderOrder = 15; o.userData = u; return o;
}
