import * as THREE from 'three';
import { SPRITE_ENV } from './SpriteMaterial.js';
import { buildProceduralBoard, addBoardLights } from './ProceduralBoard.js';

/**
 * The battlefield. The game ships four Blender plates (one per act, manifest
 * terrain.fields); each is two pictures on a plane parallel to the camera's image
 * plane, through the origin: `base` (sun and sky) and `glow` (everything that emits
 * light). Both projections are orthographic along the same axis, so every 3D point
 * lands on the pixel it occupies in the render.
 *
 * The plate shader keeps the picture alive: torches, lava, runes and the Shard Rift
 * flicker, cloud shadows drift across, mist creeps in from the edges, and impact lights
 * from spells really light the painted ground. Flames and weather are drawn on top.
 *
 * Without plates the built-in procedural board (or a .glb scene) is used instead.
 */
const MAX_LIGHTS = 6;

const NOISE = /* glsl */ `
  float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
  float vnoise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
  }
  float fbm(vec2 p) { return vnoise(p) * 0.55 + vnoise(p * 2.1 + 7.3) * 0.3 + vnoise(p * 4.3 + 1.7) * 0.15; }`;

const PLATE_VERT = /* glsl */ `
  varying vec2 vUv;
  varying vec2 vPos;
  void main() {
    vUv = uv;
    vPos = position.xy;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }`;

const PLATE_FRAG = /* glsl */ `
  uniform sampler2D base;
  uniform sampler2D glow;
  uniform vec2 size;
  uniform float time;
  uniform float flow;
  uniform vec3 fog;
  uniform float fogAmount;
  uniform float clouds;
  uniform float dim;
  uniform vec3 dimColor;
  uniform float surge;
  uniform vec4 lightPos[${MAX_LIGHTS}];
  uniform vec3 lightCol[${MAX_LIGHTS}];
  varying vec2 vUv;
  varying vec2 vPos;
  ${NOISE}
  void main() {
    vec3 c = texture2D(base, vUv).rgb;
    vec3 raw = c;
    if (clouds > 0.0) {
      float n = fbm(vPos * vec2(0.14, 0.19) + vec2(time * 0.045, time * 0.014));
      c *= 1.0 - clouds * 1.5 * smoothstep(0.42, 0.66, n);
    }
    c = mix(c, c * dimColor, dim);

    // everything that glows: slow swells travelling over the field plus a quick flicker
    vec3 g = texture2D(glow, vUv).rgb;
    float swell = vnoise(vPos * 0.55 + vec2(time * flow, -time * flow * 0.6));
    float quick = vnoise(vPos * 0.8 + vec2(time * 3.1, time * 2.3));
    c += g * (0.72 + 0.5 * swell + 0.16 * (quick - 0.5)) * (1.0 + surge);

    // impact lights: pools of light on the painted ground (squashed by the camera pitch)
    for (int i = 0; i < ${MAX_LIGHTS}; i++) {
      float k = lightPos[i].w;
      if (k <= 0.0) continue;
      vec2 d = (vPos - lightPos[i].xy) / vec2(1.0, 0.74);
      float f = max(0.0, 1.0 - dot(d, d) / (lightPos[i].z * lightPos[i].z));
      c += (raw * 2.6 + 0.035) * lightCol[i] * k * f * f;
    }

    // mist: thicker toward the far side and the flanks
    float m = fbm(vPos * vec2(0.17, 0.3) + vec2(time * 0.06, -time * 0.018));
    float far = smoothstep(4.6, 11.0, vPos.y) * 0.9 + smoothstep(8.2, 14.0, abs(vPos.x)) * 0.75;
    c = mix(c, fog, clamp(far * fogAmount * (0.35 + 1.25 * m), 0.0, 0.85));

    // the picture dissolves into a darker fog before it ends, so the panels sit on calm ground
    vec2 e = size * 0.5 - abs(vPos);
    float edge = 1.0 - smoothstep(0.15, 3.0 + 1.2 * m, min(e.x, e.y * 1.15));
    c = mix(c, fog * 0.45, edge);

    c = mix(c, 0.7 + 0.3 * (1.0 - exp(-(c - 0.7) / 0.3)), step(0.7, c));
    gl_FragColor = vec4(c, 1.0);
    #include <colorspace_fragment>
  }`;

const FLAME_KINDS = {
  fire: { hot: 0xfff0b0, mid: 0xff8a1e, out: 0xc22a06, gain: 1.25 },
  wisp: { hot: 0xeafff0, mid: 0x4fe8b4, out: 0x0b7a6a, gain: 0.95 },
  soul: { hot: 0xf0fbff, mid: 0x58c4ff, out: 0x2a49c8, gain: 1.05 },
};

const FLAME_FRAG = /* glsl */ `
  uniform float time;
  uniform float seed;
  uniform float gain;
  uniform vec3 hot, mid, outer;
  varying vec2 vUv;
  ${NOISE}
  void main() {
    vec2 q = vec2((vUv.x - 0.5) * 2.0, vUv.y);
    float n = fbm(vec2(q.x * 1.5 + seed, q.y * 1.9 - time * 1.9 + seed * 3.0));
    float n2 = vnoise(vec2(q.x * 3.2 + seed * 2.0, q.y * 3.4 - time * 3.4));
    q.x += (n - 0.5) * 1.25 * q.y;
    float w = mix(0.52, 0.03, pow(q.y, 0.85)) * (0.8 + 0.45 * n2);
    float body = 1.0 - smoothstep(w * 0.25, w, abs(q.x));
    float top = 1.0 - smoothstep(0.30 + 0.55 * n, 0.62 + 0.55 * n, q.y);
    float f = body * top * smoothstep(0.0, 0.10, vUv.y);
    vec3 col = mix(outer, mid, smoothstep(0.05, 0.55, f));
    col = mix(col, hot, smoothstep(0.55, 1.0, f * (1.25 - q.y * 0.9)));
    gl_FragColor = vec4(col * f * gain, f);
    #include <colorspace_fragment>
  }`;

/** Weather and dust, moved entirely on the GPU. Distances in metres of the camera plane. */
const MOTES = {
  pollen: { n: 70, color: 0xfff0b8, size: [0.05, 0.13], vel: [0.22, 0.07], sway: 0.5, alpha: 0.75, twinkle: 0.7, additive: true },
  firefly: { n: 46, color: 0xc8ff9a, size: [0.1, 0.24], vel: [0.06, 0.03], sway: 1.1, alpha: 0.95, twinkle: 1.0, additive: true },
  spore: { n: 60, color: 0x7ff0d8, size: [0.05, 0.12], vel: [0.1, 0.14], sway: 0.6, alpha: 0.6, twinkle: 0.6, additive: true },
  ember: { n: 80, color: 0xff9a3a, size: [0.05, 0.13], vel: [0.25, 0.85], sway: 0.5, alpha: 0.95, twinkle: 0.6, additive: true },
  ash: { n: 60, color: 0x9a8a88, size: [0.05, 0.1], vel: [0.3, -0.2], sway: 0.6, alpha: 0.45, twinkle: 0.2, additive: false },
  snow: { n: 190, color: 0xf0f6ff, size: [0.05, 0.15], vel: [-0.75, -1.15], sway: 0.45, alpha: 0.8, twinkle: 0.0, additive: false },
  shardmote: { n: 40, color: 0x8fdcff, size: [0.08, 0.2], vel: [0.05, 0.3], sway: 0.6, alpha: 0.8, twinkle: 0.9, additive: true },
};

export class TerrainView {
  constructor(renderer, layout, assets) {
    this.r = renderer;
    this.layout = layout;
    this.assets = assets;
    this.group = new THREE.Group();
    this.group.name = 'terrain';
    renderer.scene.add(this.group);
    this.animated = [];
    this.time = 0;
    this.field = null;
    this.dim = 0;
    this.dimTarget = 0;
    this.surge = 0;
    this._white = new THREE.Color(1, 1, 1);
  }

  /** Builds the first battlefield (or the fallback board). */
  async build(field = 'act1') {
    const t = await this.assets.loadTerrain();
    this.type = t.type;
    if (t.type === 'plates') await this.setField(field);
    else {
      addBoardLights(this.r);
      if (t.type === 'glb') {
        t.gltf.scene.traverse((o) => {
          if (o.isMesh) o.receiveShadow = o.castShadow = true;
        });
        this.group.add(t.gltf.scene);
      } else buildProceduralBoard(this);
    }
    return this;
  }

  /** Swap to another act's battlefield; resolves when its pictures are on screen. */
  async setField(id) {
    if (this.type !== 'plates' || this.field === id) return;
    this._want = id;
    const f = await this.assets.loadField(id);
    if (!f || this._want !== id) return;
    const old = this.plate;
    this.field = id;
    this.plateMeta = f.meta;
    this._retarget();
    if (this.onField) this.onField(this);
    for (const o of this.group.children.slice()) {
      this.group.remove(o);
      o.traverse((x) => {
        if (x.geometry) x.geometry.dispose();
        if (x.material) x.material.dispose();
      });
    }
    this.animated = [];
    this._plate(f);
    this._flames(f.meta.fires || []);
    for (const s of f.meta.smokes || []) this._smoke(s);
    const low = this.r.lowPower ? 0.5 : 1;
    for (const [kind, amount] of f.meta.motes || []) this._motes(kind, amount * low);
    if (old) {
      // free the graphics memory of the last battlefield (about 30 MB); it re-uploads if shown again
      old.base.value.dispose();
      old.glow.value.dispose();
    }
    SPRITE_ENV.ambient.value.setRGB(...f.meta.tint);
    this.baseAmbient = f.meta.tint;
    // outside the picture there is only fog
    this.r.renderer.setClearColor(new THREE.Color(f.meta.fog).multiplyScalar(0.45), 1);
    document.documentElement.style.setProperty('--field-fog', f.meta.fog);
  }

  _plate(f) {
    const [w, h] = f.meta.size;
    const lin = (hex) => new THREE.Color(hex);
    const u = {
      base: { value: f.base },
      glow: { value: f.glow },
      size: { value: new THREE.Vector2(w, h) },
      time: { value: 0 },
      flow: { value: this.field === 'act3' ? 0.42 : 0.22 },
      fog: { value: lin(f.meta.fog) },
      fogAmount: { value: f.meta.fogAmount },
      clouds: { value: f.meta.clouds },
      dim: { value: 0 },
      dimColor: { value: lin(f.meta.shade).lerp(this._white, 0.2) },
      surge: { value: 0 },
      lightPos: { value: Array.from({ length: MAX_LIGHTS }, () => new THREE.Vector4(0, 0, 1, 0)) },
      lightCol: { value: Array.from({ length: MAX_LIGHTS }, () => new THREE.Color(0, 0, 0)) },
    };
    const mat = new THREE.ShaderMaterial({ uniforms: u, vertexShader: PLATE_VERT, fragmentShader: PLATE_FRAG, depthWrite: false, depthTest: false });
    const plane = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
    plane.quaternion.copy(this.r.camera.quaternion);
    plane.renderOrder = -100;
    plane.frustumCulled = false;
    this.group.add(plane);
    this.plate = u;
  }

  _flames(list) {
    list.forEach(([x, y, z, size, kind], i) => {
      const k = FLAME_KINDS[kind] || FLAME_KINDS.fire;
      const u = {
        time: { value: 0 }, seed: { value: i * 3.17 + 1 }, gain: { value: k.gain },
        hot: { value: new THREE.Color(k.hot) }, mid: { value: new THREE.Color(k.mid) }, outer: { value: new THREE.Color(k.out) },
      };
      const geo = new THREE.PlaneGeometry(1, 1);
      geo.translate(0, 0.5, 0);
      const m = new THREE.Mesh(geo, new THREE.ShaderMaterial({
        uniforms: u, vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
        fragmentShader: FLAME_FRAG, transparent: true, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending,
      }));
      m.position.set(x, y - 0.05, z);
      m.scale.set(size * 1.25, size * 1.7, 1);
      m.quaternion.copy(this.r.camera.quaternion);
      m.renderOrder = 1000 + Math.round((z + 30) * 20); // sorted with the units
      this.group.add(m);
      // rising sparks above the bowl
      this.animated.push((t) => (u.time.value = t));
    });
  }

  _smoke([x, y, z, size]) {
    const n = 12;
    const geo = new THREE.BufferGeometry();
    const seed = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) seed.set([i / n, Math.random(), Math.random()], i * 3);
    geo.setAttribute('position', new THREE.BufferAttribute(seed, 3));
    const u = { time: { value: 0 }, px: { value: 50 }, map: { value: this.assets.vfxTexture('smoke') }, size: { value: size } };
    const mat = new THREE.ShaderMaterial({
      uniforms: u,
      vertexShader: /* glsl */ `
        uniform float time, px, size;
        varying float a;
        void main() {
          float k = fract(time * 0.11 + position.x);
          vec3 p = vec3((position.y - 0.5) * 0.5 + k * k * 1.6 * (0.6 + position.z), k * 3.6, 0.0) * size;
          a = smoothstep(0.0, 0.15, k) * (1.0 - k) * 0.34;
          gl_PointSize = (0.7 + 2.0 * k) * size * px;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
        }`,
      fragmentShader: `uniform sampler2D map; varying float a; void main(){ vec4 t = texture2D(map, gl_PointCoord); gl_FragColor = vec4(vec3(0.05, 0.04, 0.05), t.a * a); }`,
      transparent: true, depthTest: false, depthWrite: false,
    });
    const pts = new THREE.Points(geo, mat);
    pts.position.set(x, y, z);
    pts.quaternion.copy(this.r.camera.quaternion);
    pts.frustumCulled = false;
    pts.renderOrder = -50;
    this.group.add(pts);
    this.animated.push((t) => {
      u.time.value = t;
      u.px.value = this.r.pxPerUnit * this.r.renderer.getPixelRatio();
    });
  }

  _motes(kind, amount) {
    const k = MOTES[kind];
    if (!k) return;
    const n = Math.max(4, Math.round(k.n * amount));
    const box = [15, 10.5];
    const pos = new Float32Array(n * 3);
    const seed = new Float32Array(n * 4);
    for (let i = 0; i < n; i++) {
      pos.set([(Math.random() * 2 - 1) * box[0], (Math.random() * 2 - 1) * box[1], 0], i * 3);
      seed.set([Math.random(), Math.random(), Math.random(), Math.random()], i * 4);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('seed', new THREE.BufferAttribute(seed, 4));
    const u = {
      time: { value: 0 }, px: { value: 50 }, box: { value: new THREE.Vector2(...box) }, vel: { value: new THREE.Vector2(...k.vel) },
      sway: { value: k.sway }, sz: { value: new THREE.Vector2(...k.size) }, alpha: { value: k.alpha }, twinkle: { value: k.twinkle }, color: { value: new THREE.Color(k.color) },
    };
    const mat = new THREE.ShaderMaterial({
      uniforms: u,
      vertexShader: /* glsl */ `
        attribute vec4 seed;
        uniform float time, px, sway, twinkle, alpha;
        uniform vec2 box, vel, sz;
        varying float a;
        void main() {
          vec2 p = position.xy + vel * time * (0.6 + 0.8 * seed.x);
          p += sway * vec2(sin(time * (0.3 + 0.6 * seed.y) + seed.z * 6.28), cos(time * (0.25 + 0.5 * seed.w) + seed.x * 6.28));
          p = mod(p + box, 2.0 * box) - box;
          a = alpha * mix(1.0, pow(0.5 + 0.5 * sin(time * (0.7 + 1.9 * seed.w) + seed.z * 6.28), 1.6), twinkle);
          a *= smoothstep(0.0, 1.5, box.x - abs(p.x));
          gl_PointSize = max(1.5, mix(sz.x, sz.y, seed.y) * 2.2 * px);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 0.0, 1.0);
        }`,
      fragmentShader: /* glsl */ `
        uniform vec3 color;
        varying float a;
        void main() {
          float d = length(gl_PointCoord - 0.5) * 2.0;
          float s = pow(max(0.0, 1.0 - d), 2.0);
          gl_FragColor = vec4(color, a * s);
          #include <colorspace_fragment>
        }`,
      transparent: true, depthTest: false, depthWrite: false, blending: k.additive ? THREE.AdditiveBlending : THREE.NormalBlending,
    });
    const pts = new THREE.Points(geo, mat);
    pts.quaternion.copy(this.r.camera.quaternion);
    pts.frustumCulled = false;
    pts.renderOrder = 61500;
    this.group.add(pts);
    this.animated.push((t) => {
      u.time.value = t;
      u.px.value = this.r.pxPerUnit * this.r.renderer.getPixelRatio();
    });
  }

  /** Darken the field so an Oathbond or a boss moment owns the screen; call with 0 to release. */
  setDim(k) {
    this.dimWant = k;
    this._retarget();
  }

  /** Bright boards (snow, sunlit stone) step back during a battle so spells and bars stand out. */
  setCombat(on) {
    this.combat = on;
    this._retarget();
  }

  _retarget() {
    const lum = this.plateMeta?.lum ?? 0.1;
    const base = this.combat ? Math.min(0.5, Math.max(0.12, (lum - 0.06) * 2.4)) : 0;
    this.dimTarget = Math.max(base, this.dimWant || 0);
  }

  /** How strong a glow on the ground may be, and how much of the ground it covers (GlowBlend.js). */
  get glow() {
    const lum = this.plateMeta?.lum ?? 0.1;
    return { gain: Math.min(1, Math.max(0.7, 0.13 / lum)), cover: Math.min(0.85, Math.max(0.35, 0.25 + lum * 3.2)) };
  }

  /** A pulse through everything that glows (battle start, boss phase, victory). */
  pulse(k = 1) {
    this.surge = Math.max(this.surge, k);
  }

  update(dt) {
    this.time += dt;
    for (const f of this.animated) f(this.time);
    const p = this.plate;
    if (!p) return;
    this.dim += (this.dimTarget - this.dim) * Math.min(1, dt * 5);
    this.surge *= Math.exp(-dt * 2.2);
    p.time.value = this.time;
    p.dim.value = this.dim;
    p.surge.value = this.surge;
    const L = this.r.dynLights;
    for (let i = 0; i < MAX_LIGHTS; i++) {
      const l = L[i];
      const v = p.lightPos.value[i];
      if (!l || l.now <= 0) {
        v.w = 0;
        continue;
      }
      v.set(l.sx, l.sy, l.distance, l.now);
      p.lightCol.value[i].copy(l.color);
    }
  }
}
