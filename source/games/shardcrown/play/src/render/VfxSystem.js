import * as THREE from 'three';
import { COVER, GLOW_OUT, glowBlend, glowMaterial } from './GlowBlend.js';

/**
 * Lightweight VFX toolkit, all driven by visual time (frozen during hitstop,
 * slowed during slow-motion):
 *   - two GPU point-particle pools (additive and alpha)
 *   - transient meshes: ground rings, hex flashes, rune decals, camera-plane flares
 *   - beams / chain lightning ribbons in the camera plane
 *   - projectile visuals that home on unit views
 */
const MAX_PARTICLES = 3000;

function makeParticleMaterial(texture, additive) {
  return new THREE.ShaderMaterial({
    uniforms: { map: { value: texture }, pxPerUnit: { value: 50 }, gain: { value: 1 }, cover: COVER },
    vertexShader: /* glsl */ `
      attribute float size;
      attribute float alpha;
      attribute float angle;
      attribute vec3 pcolor;
      uniform float pxPerUnit;
      varying float vAlpha;
      varying float vAngle;
      varying vec3 vColor;
      void main() {
        vAlpha = alpha;
        vAngle = angle;
        vColor = pcolor;
        gl_PointSize = size * pxPerUnit;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,
    fragmentShader: /* glsl */ `
      uniform sampler2D map;
      uniform float gain;
      uniform float cover;
      varying float vAlpha;
      varying float vAngle;
      varying vec3 vColor;
      void main() {
        vec2 pc = gl_PointCoord - 0.5;
        float c = cos(vAngle), s = sin(vAngle);
        pc = vec2(c * pc.x - s * pc.y, s * pc.x + c * pc.y) + 0.5;
        vec4 t = texture2D(map, pc);
        gl_FragColor = vec4(vColor * t.rgb, t.a * vAlpha * gain);
        #include <colorspace_fragment>
        ${additive ? GLOW_OUT : ''}
      }`,
    transparent: true,
    depthTest: false,
    depthWrite: false,
    ...(additive ? glowBlend : { blending: THREE.NormalBlending }),
  });
}

class ParticlePool {
  constructor(scene, texture, additive, renderOrder) {
    this.n = MAX_PARTICLES;
    this.geo = new THREE.BufferGeometry();
    this.pos = new Float32Array(this.n * 3);
    this.col = new Float32Array(this.n * 3);
    this.size = new Float32Array(this.n);
    this.alpha = new Float32Array(this.n);
    this.angle = new Float32Array(this.n);
    this.geo.setAttribute('position', new THREE.BufferAttribute(this.pos, 3).setUsage(THREE.DynamicDrawUsage));
    this.geo.setAttribute('angle', new THREE.BufferAttribute(this.angle, 1).setUsage(THREE.DynamicDrawUsage));
    this.geo.setAttribute('pcolor', new THREE.BufferAttribute(this.col, 3).setUsage(THREE.DynamicDrawUsage));
    this.geo.setAttribute('size', new THREE.BufferAttribute(this.size, 1).setUsage(THREE.DynamicDrawUsage));
    this.geo.setAttribute('alpha', new THREE.BufferAttribute(this.alpha, 1).setUsage(THREE.DynamicDrawUsage));
    this.material = makeParticleMaterial(texture, additive);
    this.points = new THREE.Points(this.geo, this.material);
    this.points.frustumCulled = false;
    this.points.renderOrder = renderOrder;
    scene.add(this.points);
    this.parts = [];
  }

  emit(p) {
    if (this.parts.length >= this.n) this.parts.shift();
    this.parts.push(p);
  }

  update(dt) {
    const keep = [];
    for (const p of this.parts) {
      p.age += dt;
      if (p.age >= p.life) continue;
      p.vy -= p.gravity * dt;
      if (p.spin) p.rot += p.spin * dt;
      if (p.orbit) {
        // circle a (moving) centre: used by motes that swirl round a hero
        p.oa += p.orbit * dt;
        const c = p.center;
        p.x = c.x + Math.cos(p.oa) * p.or;
        p.z = c.z + Math.sin(p.oa) * p.or * 0.6;
        p.y += p.vy * dt;
        keep.push(p);
        continue;
      }
      const drag = Math.exp(-p.drag * dt);
      p.vx *= drag;
      p.vy *= drag;
      p.vz *= drag;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.z += p.vz * dt;
      if (p.floor && p.y < 0.02) {
        p.y = 0.02;
        p.vy *= -0.3;
      }
      keep.push(p);
    }
    this.parts = keep;
    const n = keep.length;
    for (let i = 0; i < n; i++) {
      const p = keep[i];
      const k = p.age / p.life;
      this.pos[i * 3] = p.x;
      this.pos[i * 3 + 1] = p.y;
      this.pos[i * 3 + 2] = p.z;
      this.col[i * 3] = p.r;
      this.col[i * 3 + 1] = p.g;
      this.col[i * 3 + 2] = p.b;
      this.size[i] = p.size0 + (p.size1 - p.size0) * k;
      this.angle[i] = p.rot || 0;
      const fadeIn = p.fadeIn ? Math.min(1, p.age / p.fadeIn) : 1;
      this.alpha[i] = p.alpha * fadeIn * (1 - k) ** p.fadePow;
    }
    this.geo.setDrawRange(0, n);
    for (const a of ['position', 'pcolor', 'size', 'alpha', 'angle']) this.geo.attributes[a].needsUpdate = true;
  }
}

export class VfxSystem {
  constructor(renderer, assets) {
    this.r = renderer;
    this.assets = assets;
    this.scene = renderer.scene;
    this.add = new ParticlePool(this.scene, assets.vfxTexture('glow'), true, 60000);
    this.sparks = new ParticlePool(this.scene, assets.vfxTexture('spark'), true, 60001);
    this.smoke = new ParticlePool(this.scene, assets.vfxTexture('smoke'), false, 59000);
    this.leaf = new ParticlePool(this.scene, assets.vfxTexture('leaf'), false, 59500);
    this.rock = new ParticlePool(this.scene, assets.vfxTexture('rock'), false, 59600);
    this.flame = new ParticlePool(this.scene, assets.vfxTexture('flame'), true, 60002);
    this.mote = new ParticlePool(this.scene, assets.vfxTexture('mote'), true, 60003);
    this.skull = new ParticlePool(this.scene, assets.vfxTexture('skull'), true, 60004);
    this.pools = [this.smoke, this.leaf, this.rock, this.add, this.sparks, this.flame, this.mote, this.skull];
    // impact lights: a fixed pool the battlefield plate and the sprites sample (Renderer.dynLights)
    this.lights = [];
    for (let i = 0; i < (renderer.lowPower ? 3 : 6); i++) {
      this.lights.push({ pos: new THREE.Vector3(), color: new THREE.Color(), sx: 0, sy: 0, distance: 5, now: 0, age: 0, life: 0, peak: 0 });
    }
    renderer.dynLights = this.lights;
    this.quality = renderer.lowPower ? 0.6 : 1; // fewer particles on phones and small screens
    this.glowGain = 1; // light laid on the ground
    this.spriteGain = 1; // light standing above it
    this.effects = [];
    this.projectiles = new Map();
    this._c = new THREE.Color();
    this._tmp = new THREE.Vector3();
  }

  /** Glows follow the brightness of the ground (TerrainView.glow, GlowBlend.js). */
  setGlow(gain, cover) {
    COVER.value = cover;
    this.glowGain = gain;
    this.spriteGain = Math.sqrt(gain);
    for (const p of [this.add, this.sparks, this.flame, this.mote, this.skull]) p.material.uniforms.gain.value = this.spriteGain;
  }

  setPxPerUnit(px) {
    const v = px * this.r.renderer.getPixelRatio();
    for (const p of this.pools) p.material.uniforms.pxPerUnit.value = v;
  }

  // ---------------------------------------------------------------- particles

  particle(pool, x, y, z, o = {}) {
    this._c.set(o.color ?? 0xffffff);
    pool.emit({
      x, y, z,
      vx: o.vx || 0, vy: o.vy || 0, vz: o.vz || 0,
      gravity: o.gravity || 0, drag: o.drag ?? 1.5,
      life: o.life || 0.6, age: 0,
      size0: o.size ?? 0.4, size1: o.size1 ?? (o.size ?? 0.4) * 0.3,
      r: this._c.r, g: this._c.g, b: this._c.b,
      alpha: o.alpha ?? 1, fadePow: o.fadePow ?? 1, fadeIn: o.fadeIn || 0, floor: !!o.floor,
      rot: o.rot ?? (o.spin ? Math.random() * 6.283 : 0), spin: o.spin || 0,
      orbit: o.orbit || 0, center: o.center || null, oa: o.oa || 0, or: o.or || 0,
    });
  }

  burst(pos, { count = 16, color = 0xffffff, speed = 3, up = 1.5, size = 0.35, life = 0.5, gravity = 4, pool = 'sparks', spread = 1, drag = 2 } = {}) {
    const P = this[pool];
    const n = Math.max(1, Math.round(count * this.quality));
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2;
      const s = speed * (0.4 + Math.random() * 0.6);
      this.particle(P, pos.x, pos.y, pos.z, {
        vx: Math.cos(a) * s * spread, vz: Math.sin(a) * s * spread * 0.7, vy: up * (0.5 + Math.random()),
        color, size: size * (0.6 + Math.random() * 0.8), life: life * (0.6 + Math.random() * 0.6), gravity, drag,
      });
    }
  }

  glowAt(pos, { color = 0xffffff, size = 1.4, life = 0.35 } = {}) {
    this.particle(this.add, pos.x, pos.y, pos.z, { color, size, size1: size * 1.4, life, drag: 0 });
  }

  dust(pos, { count = 14, color = 0xc8b89a, radius = 0.7, size = 0.9, life = 0.9 } = {}) {
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2 + Math.random() * 0.4;
      this.particle(this.smoke, pos.x + Math.cos(a) * radius * 0.4, 0.15, pos.z + Math.sin(a) * radius * 0.4, {
        vx: Math.cos(a) * 2.2, vz: Math.sin(a) * 1.6, vy: 0.4 + Math.random() * 0.4, drag: 3,
        color, size: size * (0.7 + Math.random() * 0.5), size1: size * 1.8, life: life * (0.7 + Math.random() * 0.5), alpha: 0.55,
      });
    }
  }

  // ---------------------------------------------------------------- meshes

  _track(obj, life, update) {
    this.scene.add(obj);
    this.effects.push({ obj, life, age: 0, update });
    return obj;
  }

  ring(pos, { color = 0xffffff, from = 0.2, to = 2, life = 0.5, opacity = 0.9, texture = 'ring', ease = 2, y = 0.06, spin = 0 } = {}) {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(2, 2),
      glowMaterial({ map: this.assets.vfxTexture(texture), color }),
    );
    m.rotation.x = -Math.PI / 2;
    m.position.set(pos.x, y, pos.z);
    m.renderOrder = 900;
    return this._track(m, life, (k) => {
      const e = 1 - (1 - k) ** ease;
      const s = from + (to - from) * e;
      m.scale.set(s, s, 1);
      m.material.opacity = opacity * (1 - k);
      if (spin) m.rotation.z += spin * 0.016;
    });
  }

  /** Flat glowing hex decals on board hexes (telegraphs, impacts). */
  hexFlash(worldPositions, { color = 0xffffff, life = 0.6, opacity = 0.8, fadeIn = 0.1 } = {}) {
    const group = new THREE.Group();
    const mat = glowMaterial({ map: this.assets.vfxTexture('hex'), color });
    for (const p of worldPositions) {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(2.05, 2.05), mat);
      m.rotation.x = -Math.PI / 2;
      m.rotation.z = Math.PI / 6;
      m.position.set(p.x, 0.05, p.z);
      m.renderOrder = 880;
      group.add(m);
    }
    return this._track(group, life, (k, age) => {
      const fi = fadeIn ? Math.min(1, age / fadeIn) : 1;
      mat.opacity = opacity * fi * (1 - k) ** 0.7 * this.glowGain;
    });
  }

  /** Camera-facing flare (sprite) at a world point. */
  flare(pos, { color = 0xffffff, size = 2, life = 0.3, texture = 'star', grow = 1.3, rotate = 0 } = {}) {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(1, 1),
      glowMaterial({ map: this.assets.vfxTexture(texture), color }),
    );
    m.position.copy(pos);
    m.quaternion.copy(this.r.camera.quaternion);
    m.renderOrder = 61000;
    const base = this.r.camera.quaternion.clone();
    return this._track(m, life, (k) => {
      const s = size * (1 + (grow - 1) * k);
      m.scale.set(s, s, 1);
      m.material.opacity = 1 - k;
      if (rotate) m.quaternion.copy(base).multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), rotate * k));
    });
  }

  /** Ribbon between two moving points, in the camera plane. jag > 0 = lightning. */
  beam(getFrom, getTo, { color = 0xffffff, width = 0.12, life = 0.3, jag = 0, segments = 10, opacity = 1, flicker = false } = {}) {
    const n = segments + 1;
    const geo = new THREE.BufferGeometry();
    const pos = new Float32Array(n * 2 * 3);
    const uv = new Float32Array(n * 2 * 2);
    const idx = [];
    for (let i = 0; i < n; i++) {
      uv.set([i / segments, 0, i / segments, 1], i * 4);
      if (i < segments) idx.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
    }
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    geo.setIndex(idx);
    const mat = glowMaterial({ map: this.assets.vfxTexture('glow'), color, side: THREE.DoubleSide });
    // use a vertical soft profile across the ribbon
    mat.map = this._beamTexture();
    const mesh = new THREE.Mesh(geo, mat);
    mesh.frustumCulled = false;
    mesh.renderOrder = 60500;
    const r = this.r;
    const a = new THREE.Vector3();
    const b = new THREE.Vector3();
    const offsets = new Float32Array(n);
    let reroll = 0;
    return this._track(mesh, life, (k, age, dt) => {
      getFrom(a);
      getTo(b);
      reroll -= dt;
      if (jag && reroll <= 0) {
        reroll = 0.05;
        for (let i = 1; i < n - 1; i++) offsets[i] = (Math.random() - 0.5) * jag;
      }
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const dz = b.z - a.z;
      // perpendicular in the camera plane
      const sx = dx * r.right.x + dy * r.right.y + dz * r.right.z;
      const sy = dx * r.up.x + dy * r.up.y + dz * r.up.z;
      const len = Math.hypot(sx, sy) || 1;
      const px = -sy / len;
      const py = sx / len;
      const perp = new THREE.Vector3().addScaledVector(r.right, px).addScaledVector(r.up, py);
      for (let i = 0; i < n; i++) {
        const t = i / segments;
        const off = offsets[i] || 0;
        const cx = a.x + dx * t + perp.x * off;
        const cy = a.y + dy * t + perp.y * off;
        const cz = a.z + dz * t + perp.z * off;
        const w = width * (flicker ? 0.7 + Math.random() * 0.6 : 1);
        pos.set([cx + perp.x * w, cy + perp.y * w, cz + perp.z * w, cx - perp.x * w, cy - perp.y * w, cz - perp.z * w], i * 6);
      }
      geo.attributes.position.needsUpdate = true;
      mat.opacity = opacity * (k < 0.7 ? 1 : 1 - (k - 0.7) / 0.3);
    });
  }

  _beamTexture() {
    if (this._beamTex) return this._beamTex;
    const c = document.createElement('canvas');
    c.width = 4;
    c.height = 64;
    const ctx = c.getContext('2d');
    const g = ctx.createLinearGradient(0, 0, 0, 64);
    g.addColorStop(0, 'rgba(255,255,255,0)');
    g.addColorStop(0.42, 'rgba(255,255,255,0.75)');
    g.addColorStop(0.5, 'rgba(255,255,255,1)');
    g.addColorStop(0.58, 'rgba(255,255,255,0.75)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 4, 64);
    this._beamTex = new THREE.CanvasTexture(c);
    this._beamTex.colorSpace = THREE.SRGBColorSpace;
    return this._beamTex;
  }

  /** Camera-plane quad oriented along a screen direction (arrows, streaks). */
  _streak(texture, color, length, width) {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(length, width),
      glowMaterial({ map: this.assets.vfxTexture(texture), color }),
    );
    m.renderOrder = 60800;
    return m;
  }

  orientStreak(mesh, vel) {
    const r = this.r;
    const sx = vel.x * r.right.x + vel.y * r.right.y + vel.z * r.right.z;
    const sy = vel.x * r.up.x + vel.y * r.up.y + vel.z * r.up.z;
    mesh.quaternion.copy(r.camera.quaternion);
    mesh.rotateZ(Math.atan2(sy, sx));
  }

  /**
   * Projectile visual. getFrom/getTo return world positions (they may move: homing).
   * kinds: arrow, thorn, markshot, arcane, shadowbolt, ember, bolt, star, lysa (unit thrown)
   */
  projectile(id, kind, getFrom, getTo, flight, { arc = null, onArrive = null, bend = null } = {}) {
    const styles = {
      arrow: { color: 0xfff0d0, trail: 0xffd98a, len: 0.95, w: 0.2, arc: 0.6, tex: 'arrow', tail: 0.25 },
      thorn: {
        color: 0xb8ffb0, trail: 0x6fe07a, len: 1.05, w: 0.24, arc: 0.4, tex: 'arrow', tail: 0.27, extraEvery: 0.05,
        extra: (q) => this.particle(this.leaf, q.x, q.y, q.z, { vy: -0.4, color: 0x7fd35a, size: 0.22, size1: 0.12, life: 0.5, spin: 8, drag: 1, gravity: 1.5 }),
      },
      markshot: {
        color: 0xffe08a, trail: 0xffb84a, len: 1.6, w: 0.3, arc: 0.05, tex: 'arrow', tail: 0.34, extraEvery: 0.012,
        extra: (q) => this.particle(this.mote, q.x, q.y, q.z, { color: 0xffd36b, size: 0.4, size1: 0.05, life: 0.45, drag: 0, alpha: 0.9 }),
      },
      arcane: {
        color: 0xc8b8ff, trail: 0x8f7bff, tail: 0.32, len: 0.55, w: 0.55, arc: 0.3, tex: 'glow', bend: 1.1, extraEvery: 0.03,
        extra: (q) => this.particle(this.mote, q.x, q.y, q.z, { vx: (Math.random() - 0.5) * 0.6, vy: (Math.random() - 0.5) * 0.6, color: 0xe4dcff, size: 0.28, size1: 0.02, life: 0.4, drag: 1 }),
      },
      shadowbolt: {
        color: 0xb06cff, trail: 0x8a3fe0, tail: 0.36, len: 0.55, w: 0.55, arc: 0.3, tex: 'glow', extraEvery: 0.07,
        extra: (q) => this.particle(this.smoke, q.x, q.y, q.z, { vy: 0.3, color: 0x3a1858, size: 0.4, size1: 0.8, life: 0.5, alpha: 0.6 }),
      },
      ember: {
        color: 0xffa04a, trail: 0xff6a2a, tail: 0.34, len: 0.5, w: 0.5, arc: 0.5, tex: 'glow', extraEvery: 0.03,
        extra: (q) => this.particle(this.flame, q.x, q.y, q.z, { vy: 0.8, color: 0xff8a3a, size: 0.32, size1: 0.05, life: 0.35, drag: 1 }),
      },
      bolt: {
        color: 0x9affc4, trail: 0x3fd68a, tail: 0.3, len: 0.45, w: 0.45, arc: 0.3, tex: 'glow', extraEvery: 0.08,
        extra: (q) => this.particle(this.skull, q.x, q.y, q.z, { vy: 0.4, color: 0x7dffb0, size: 0.3, size1: 0.12, life: 0.4 }),
      },
      spore: {
        color: 0xd8ff8a, trail: 0x7fd650, tail: 0.36, len: 0.65, w: 0.65, arc: 0.7, tex: 'glow', extraEvery: 0.04,
        extra: (q) => this.particle(this.leaf, q.x, q.y, q.z, { vx: (Math.random() - 0.5) * 1.4, vy: -0.2, color: 0x8fd64a, size: 0.26, size1: 0.1, life: 0.55, spin: 7, drag: 1 }),
      },
    };
    styles.snowball = { color: 0xffffff, trail: 0xc8dcff, tail: 0.13, len: 0.62, w: 0.62, arc: 0.9, tex: 'glow', extraEvery: 0, extra: (q) => { this.particle(this.smoke, q.x, q.y, q.z, { color: 0xffffff, size: 0.5, size1: 0.3, life: 0.14, drag: 0, alpha: 1 }); if (Math.random() < 0.25) this.particle(this.smoke, q.x, q.y, q.z, { vy: -0.4, color: 0xffffff, size: 0.16, size1: 0.04, life: 0.45, alpha: 0.8 }); } };
    const st = styles[kind] || styles.arrow;
    const mesh = this._streak(st.tex, st.color, st.len, st.w);
    const from = new THREE.Vector3();
    const to = new THREE.Vector3();
    const prev = new THREE.Vector3();
    const vel = new THREE.Vector3();
    const arcH = arc ?? st.arc;
    let first = true;
    const pr = { mesh, done: false };
    this.projectiles.set(id, pr);
    const isOrb = st.tex === 'glow';
    // curved flight (arcane missiles): a quadratic bezier bowed sideways in the camera plane
    const bendAmt = bend ?? st.bend ?? 0;
    const side = Math.random() < 0.5 ? -1 : 1;
    const ctrl = new THREE.Vector3();
    const r = this.r;
    let trailT = 0;
    this._track(mesh, flight, (k, age, dt) => {
      getFrom(from);
      getTo(to);
      const p = mesh.position;
      if (!first) prev.copy(p);
      if (bendAmt) {
        ctrl.lerpVectors(from, to, 0.5).addScaledVector(r.up, bendAmt * 0.8).addScaledVector(r.right, side * bendAmt * (0.4 + Math.abs(to.x - from.x) * 0.05));
        const u = 1 - k;
        p.set(u * u * from.x + 2 * u * k * ctrl.x + k * k * to.x, u * u * from.y + 2 * u * k * ctrl.y + k * k * to.y, u * u * from.z + 2 * u * k * ctrl.z + k * k * to.z);
      } else {
        p.lerpVectors(from, to, k);
        p.y += 4 * arcH * k * (1 - k);
      }
      trailT += dt || 0.016;
      if (st.extra && trailT > st.extraEvery) {
        trailT = 0;
        st.extra(p);
      }
      if (first) {
        prev.copy(p);
        first = false;
      }
      vel.subVectors(p, prev);
      if (vel.lengthSq() > 1e-8) this.orientStreak(mesh, vel);
      if (isOrb) {
        mesh.scale.setScalar(1 + Math.sin(age * 40) * 0.1);
        this.particle(this.add, p.x, p.y, p.z, { color: st.trail, size: 0.35, size1: 0.05, life: 0.3, drag: 0 });
      } else if (Math.random() < 0.6) this.particle(this.add, p.x, p.y, p.z, { color: st.trail, size: 0.18, size1: 0.02, life: 0.22, drag: 0, alpha: 0.7 });
    });
    const eff = this.effects[this.effects.length - 1];
    eff.onEnd = () => {
      this.projectiles.delete(id);
      if (onArrive) onArrive(mesh.position.clone());
    };
    this._tail(mesh, st.trail, st.tail, flight); // after the shot itself: it reads this frame's position
    return pr;
  }

  /** The comet tail of a shot: a ribbon through where `mesh` was during the last `span` seconds. */
  _tail(mesh, color, width, flight, span = 0.15) {
    const N = 10;
    const geo = new THREE.BufferGeometry();
    const pos = new Float32Array(N * 6);
    const uv = new Float32Array(N * 4);
    const idx = [];
    for (let i = 0; i < N; i++) {
      uv.set([i / N, 0, i / N, 1], i * 4);
      if (i < N - 1) idx.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
    }
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    geo.setIndex(idx);
    const ribbon = new THREE.Mesh(geo, glowMaterial({ map: this._beamTexture(), color, side: THREE.DoubleSide }));
    ribbon.frustumCulled = false;
    ribbon.renderOrder = mesh.renderOrder - 1;
    const past = []; // newest first: { x, y, z, t }
    const at = (t, out) => {
      for (let i = 1; i < past.length; i++) {
        if (past[i].t <= t) {
          const a = past[i - 1];
          const b = past[i];
          const u = (t - b.t) / Math.max(1e-5, a.t - b.t);
          return out.set(b.x + (a.x - b.x) * u, b.y + (a.y - b.y) * u, b.z + (a.z - b.z) * u);
        }
      }
      return out.copy(past[past.length - 1]);
    };
    const p = new THREE.Vector3();
    const q = new THREE.Vector3();
    const side = new THREE.Vector3();
    this._track(ribbon, flight + span, (k, age) => {
      const m = mesh.position;
      if (age <= flight || !past.length) past.unshift({ x: m.x, y: m.y, z: m.z, t: age });
      while (past.length > 2 && past[past.length - 2].t < age - span) past.pop();
      for (let i = 0; i < N; i++) {
        const f = i / (N - 1);
        at(age - span * f, p);
        at(age - span * f - 0.012, q);
        side.subVectors(p, q);
        const dx = side.dot(this.r.right);
        const dy = side.dot(this.r.up);
        const l = Math.hypot(dx, dy) || 1;
        const w = (width / 2) * (1 - f) ** 0.8;
        side.copy(this.r.right).multiplyScalar((-dy / l) * w).addScaledVector(this.r.up, (dx / l) * w);
        pos.set([p.x + side.x, p.y + side.y, p.z + side.z, p.x - side.x, p.y - side.y, p.z - side.z], i * 6);
      }
      geo.attributes.position.needsUpdate = true;
      ribbon.material.opacity = 0.85 * this.spriteGain;
    });
  }

  // ---------------------------------------------------------------- richer primitives (hero skills)

  /** A pooled light: it lights the painted ground and every hero near an impact, then fades. */
  light(pos, { color = 0xffaa55, intensity = 14, distance = 6, life = 0.5 } = {}) {
    let L = this.lights.find((x) => x.life <= 0);
    if (!L) L = this.lights.reduce((a, b) => (a.age / a.life > b.age / b.life ? a : b));
    L.color.set(color);
    L.distance = distance;
    L.pos.set(pos.x, 0, pos.z);
    const c = this.r.camSpace(L.pos);
    L.sx = c.x;
    L.sy = c.y;
    L.age = 0;
    L.life = life;
    L.peak = Math.min(1.5, intensity / 15); // callers think in lamp strength: 15 is a solid spell
    L.now = 0;
  }

  _mat(texture, color, additive) {
    const map = this.assets.vfxTexture(texture);
    if (additive) return glowMaterial({ map, color });
    return new THREE.MeshBasicMaterial({ map, color, transparent: true, depthWrite: false, depthTest: false, toneMapped: false });
  }

  _fade(age, life, fadeIn, fadeOut, obj = null) {
    const a = fadeIn > 0 ? Math.min(1, age / fadeIn) : 1;
    const b = fadeOut > 0 ? 1 - Math.min(1, Math.max(0, age - (life - fadeOut)) / fadeOut) : 1;
    const kill = obj && obj.userData.kill;
    const c = kill ? Math.max(0, 1 - (age - kill.at) / kill.dur) : 1;
    return a * b * c;
  }

  /** End a long-lived effect early (status removed, channel broken), fading over `fade` s. */
  end(obj, fade = 0.3) {
    const e = this.effects.find((x) => x.obj === obj);
    if (!e) return;
    if (e.age + fade < e.life) {
      e.life = e.age + fade;
      obj.userData.kill = { at: e.age, dur: Math.max(0.01, fade) };
    }
  }

  /** Ground decal (sigils, cracks, glows): fades in, holds, fades out; may spin, grow and follow a unit. */
  decal(pos, { texture = 'ring', color = 0xffffff, size = 2, size1 = null, life = 1, fadeIn = 0.1, fadeOut = 0.4, opacity = 1, spin = 0, rot = 0, y = 0.05, additive = true, follow = null, ease = 2, order = 890, grow = null } = {}) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), this._mat(texture, color, additive));
    m.rotation.x = -Math.PI / 2;
    m.rotation.z = rot;
    m.position.set(pos.x, y, pos.z);
    m.renderOrder = order;
    const s1 = size1 ?? size;
    const tmp = new THREE.Vector3();
    this._track(m, life, (k, age, dt) => {
      if (follow) {
        follow(tmp);
        m.position.x = tmp.x;
        m.position.z = tmp.z;
      }
      const g = grow ? Math.min(1, age / grow) : k;
      const s = size + (s1 - size) * (1 - (1 - g) ** ease);
      m.scale.set(s, s, 1);
      m.material.opacity = opacity * this._fade(age, life, fadeIn, fadeOut, m) * (additive ? this.glowGain : 1);
      if (spin) m.rotation.z += spin * (dt || 0.016);
    });
    return m;
  }

  /** Camera-facing sprite; `at` is a Vector3 or a function(out) that follows a moving point. */
  sprite(at, { texture = 'glow', color = 0xffffff, size = 1, size1 = null, life = 0.5, fadeIn = 0.05, fadeOut = 0.25, opacity = 1, spin = 0, rot = 0, additive = true, pulse = 0, order = 61000, offset = null, stretchY = 1, grow = null } = {}) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), this._mat(texture, color, additive));
    m.quaternion.copy(this.r.camera.quaternion);
    m.renderOrder = order;
    const base = this.r.camera.quaternion.clone();
    const zAxis = new THREE.Vector3(0, 0, 1);
    const q = new THREE.Quaternion();
    const s1 = size1 ?? size;
    const tmp = new THREE.Vector3();
    let angle = rot;
    const place = () => {
      if (typeof at === 'function') at(tmp);
      else tmp.copy(at);
      if (offset) tmp.add(offset);
      m.position.copy(tmp);
    };
    place();
    this._track(m, life, (k, age, dt) => {
      place();
      const g = grow ? Math.min(1, age / grow) : k;
      let s = size + (s1 - size) * (1 - (1 - g) ** 2);
      if (pulse) s *= 1 + Math.sin(age * pulse) * 0.06;
      m.scale.set(s, s * stretchY, 1);
      m.material.opacity = opacity * this._fade(age, life, fadeIn, fadeOut, m) * (additive ? this.spriteGain : 1);
      if (spin || angle) {
        angle += spin * (dt || 0.016);
        m.quaternion.copy(base).multiply(q.setFromAxisAngle(zAxis, angle));
      }
    });
    return m;
  }

  /** Expanding shockwave on the ground. */
  shockwave(pos, { color = 0xffffff, radius = 3, life = 0.45, opacity = 1, from = 0.3 } = {}) {
    return this.decal(pos, { texture: 'shock', color, size: from, size1: radius * 2, life, fadeIn: 0, fadeOut: life * 0.75, opacity, ease: 3, y: 0.07 });
  }

  /** Vertical column of light standing on the ground, facing the camera. */
  pillar(pos, { color = 0xffffff, height = 4, width = 1.2, width1 = null, life = 0.8, fadeIn = 0.08, fadeOut = 0.5, opacity = 1 } = {}) {
    const geo = new THREE.PlaneGeometry(1, 1);
    geo.translate(0, 0.5, 0);
    const m = new THREE.Mesh(geo, this._mat('pillar', color, true));
    const right = this.r.right.clone();
    const up = new THREE.Vector3(0, 1, 0);
    const normal = new THREE.Vector3().crossVectors(right, up).normalize();
    m.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(right, up, normal));
    if (normal.dot(this.r.camera.position.clone().sub(pos)) < 0) m.quaternion.multiply(new THREE.Quaternion().setFromAxisAngle(up, Math.PI));
    m.position.set(pos.x, 0.02, pos.z);
    m.renderOrder = 60900;
    const w1 = width1 ?? width * 0.3;
    this._track(m, life, (k, age) => {
      const w = width + (w1 - width) * k;
      m.scale.set(w, height * (0.85 + 0.15 * Math.min(1, age / 0.15)), 1);
      m.material.opacity = opacity * this._fade(age, life, fadeIn, fadeOut) * this.spriteGain;
    });
    return m;
  }

  /** Crescent swing trail in the camera plane (melee hits). facing -1 mirrors it. */
  slash(pos, { color = 0xffffff, size = 1.7, life = 0.22, angle = 0.4, sweep = 1.3, facing = 1, opacity = 1, texture = 'slash' } = {}) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), this._mat(texture, color, true));
    m.position.copy(pos);
    m.renderOrder = 61050;
    const base = this.r.camera.quaternion.clone();
    const q = new THREE.Quaternion();
    const z = new THREE.Vector3(0, 0, 1);
    this._track(m, life, (k) => {
      const a = facing * (angle - sweep * 0.5 + sweep * (1 - (1 - k) ** 2));
      m.quaternion.copy(base).multiply(q.setFromAxisAngle(z, -a));
      const s = size * (0.85 + 0.25 * k);
      m.scale.set(s * facing, s, 1);
      m.material.opacity = opacity * (k < 0.25 ? 1 : 1 - (k - 0.25) / 0.75);
    });
    return m;
  }

  /** Calls fn(dt, age, k) every frame for `life` seconds (auras, channels, trails). */
  emitter(life, fn) {
    const g = new THREE.Group();
    this._track(g, life, (k, age, dt) => fn(dt || 0.016, age, k));
    return g;
  }

  /** Particles rising from a ring on the ground (heals, auras, summons). */
  rise(center, { pool = 'mote', count = 12, radius = 0.6, color = 0xffffff, speed = 1.6, size = 0.3, life = 0.9, y = 0.1, spin = 0 } = {}) {
    const P = this[pool];
    for (let i = 0; i < count * this.quality; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = radius * Math.sqrt(Math.random());
      this.particle(P, center.x + Math.cos(a) * r, y + Math.random() * 0.3, center.z + Math.sin(a) * r * 0.7, {
        vy: speed * (0.6 + Math.random() * 0.8), drag: 0.6, color, size: size * (0.7 + Math.random() * 0.6), size1: size * 0.3,
        life: life * (0.7 + Math.random() * 0.6), spin, fadeIn: 0.08,
      });
    }
  }

  /** Chunks thrown out of the ground that bounce (rocks, earth, wood). */
  debris(center, { count = 10, color = 0x8a7766, speed = 3.5, up = 4, size = 0.28, life = 1.0, pool = 'rock' } = {}) {
    const P = this[pool];
    for (let i = 0; i < count * this.quality; i++) {
      const a = Math.random() * Math.PI * 2;
      const s = speed * (0.4 + Math.random() * 0.6);
      this.particle(P, center.x, 0.15, center.z, {
        vx: Math.cos(a) * s, vz: Math.sin(a) * s * 0.7, vy: up * (0.6 + Math.random() * 0.6), gravity: 14, drag: 0.4,
        color, size: size * (0.6 + Math.random() * 0.8), size1: size * 0.6, life: life * (0.7 + Math.random() * 0.5),
        spin: (Math.random() - 0.5) * 12, floor: true, fadePow: 3,
      });
    }
  }

  /** Motes converging on a point (charge-up). */
  converge(at, { count = 16, radius = 1.6, color = 0xffffff, life = 0.5, size = 0.25, pool = 'mote' } = {}) {
    const P = this[pool];
    for (let i = 0; i < count * this.quality; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = radius * (0.6 + Math.random() * 0.4);
      const sx = at.x + Math.cos(a) * r;
      const sy = at.y + (Math.random() - 0.3) * r * 0.8;
      const sz = at.z + Math.sin(a) * r * 0.6;
      const l = life * (0.7 + Math.random() * 0.3);
      this.particle(P, sx, sy, sz, { vx: (at.x - sx) / l, vy: (at.y - sy) / l, vz: (at.z - sz) / l, drag: 0, color, size: size * 0.5, size1: size * 1.3, life: l, fadeIn: l * 0.3, fadePow: 0.3 });
    }
  }

  update(dt) {
    for (const p of this.pools) p.update(dt);
    for (const L of this.lights) {
      if (L.life <= 0) continue;
      L.age += dt;
      const k = Math.min(1, L.age / L.life);
      L.now = L.peak * (k < 0.12 ? k / 0.12 : (1 - k) ** 1.5);
      if (k >= 1) {
        L.life = 0;
        L.now = 0;
      }
    }
    const keep = [];
    for (const e of this.effects) {
      e.age += dt;
      const k = Math.min(1, e.age / e.life);
      if (e.update) e.update(k, e.age, dt);
      if (e.age >= e.life) {
        this.scene.remove(e.obj);
        e.obj.traverse((o) => {
          if (o.geometry && !o.userData.sharedGeometry) o.geometry.dispose();
          if (o.material && o.material.dispose && !o.material.map?.isCanvasTexture) o.material.dispose();
        });
        if (e.onEnd) e.onEnd();
      } else keep.push(e);
    }
    this.effects = keep;
  }

  clear() {
    for (const e of this.effects) this.scene.remove(e.obj);
    this.effects = [];
    for (const p of this.pools) p.parts = [];
    for (const L of this.lights) L.life = L.now = 0;
    this.projectiles.clear();
  }
}
