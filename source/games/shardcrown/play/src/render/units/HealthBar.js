import * as THREE from 'three';

const W = 1.06;
const PAD = 0.05;
const QUAD_W = W + PAD * 2;
const QUAD_H = 0.46;
let _geo = null;

/**
 * Camera-aligned HP / shield / mana bar with star pips, drawn by one shader on one
 * quad (a crowded fight has twenty of them). Everything is laid out in metres.
 */
export class HealthBar {
  constructor(team, star) {
    this.group = new THREE.Group();
    this.material = new THREE.ShaderMaterial({
      uniforms: {
        hp: { value: 1 },
        lag: { value: 1 },
        shield: { value: 0 },
        mana: { value: 0 },
        hasMana: { value: 1 },
        ticks: { value: 4 },
        star: { value: star },
        time: { value: 0 },
        hpA: { value: new THREE.Color(team === 'A' ? 0x2fae5e : 0xc22f33) },
        hpB: { value: new THREE.Color(team === 'A' ? 0x86f0a4 : 0xff8a72) },
      },
      vertexShader: `varying vec2 p; void main(){ p = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: /* glsl */ `
        uniform float hp, lag, shield, mana, hasMana, ticks, star, time;
        uniform vec3 hpA, hpB;
        varying vec2 p;
        const float W = ${W.toFixed(3)};
        float box(vec2 q, vec2 b, float r) { vec2 d = abs(q) - b + r; return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0) - r; }
        void main() {
          float px = fwidth(p.y);
          vec4 col = vec4(0.0);
          float hM = hasMana > 0.5 ? 0.112 : 0.078;
          float cy = hasMana > 0.5 ? -0.018 : 0.0;
          // frame
          float f = box(p - vec2(0.0, cy), vec2(W * 0.5 + 0.035, hM), 0.035);
          col = mix(col, vec4(0.012, 0.010, 0.022, 0.92), 1.0 - smoothstep(0.0, px, f));
          float x = (p.x + W * 0.5) / W;
          // health
          if (x > 0.0 && x < 1.0 && abs(p.y - 0.022) < 0.056) {
            float v = (p.y - 0.022) / 0.056;
            vec3 h = mix(hpA, hpB, smoothstep(-0.9, 1.0, v));
            h += 0.22 * smoothstep(0.35, 0.75, v);
            vec3 c = vec3(0.045, 0.040, 0.060);
            if (x < lag) c = vec3(0.95, 0.90, 0.78);
            if (x < hp) c = h;
            else if (x < hp + shield) c = vec3(0.80, 0.88, 1.0) * (0.72 + 0.28 * v);
            float tx = fract(x * ticks);
            float major = step(mod(floor(x * ticks + 0.5), 4.0), 0.5);
            float tw = px * 0.7 / W * ticks;
            float tk = 1.0 - smoothstep(tw * 0.5, tw, min(tx, 1.0 - tx));
            c *= 1.0 - tk * (major > 0.5 ? 0.75 : 0.38) * step(ticks, 40.0);
            col = vec4(c, 1.0);
          }
          // mana
          if (hasMana > 0.5 && x > 0.0 && x < 1.0 && abs(p.y + 0.078) < 0.026) {
            vec3 c = vec3(0.030, 0.045, 0.105);
            if (x < mana) c = mana >= 0.999 ? mix(vec3(0.35, 0.72, 1.0), vec3(1.0), 0.35 + 0.35 * sin(time * 9.0)) : mix(vec3(0.05, 0.28, 0.85), vec3(0.22, 0.62, 1.0), x);
            col = vec4(c, 1.0);
          }
          // star pips
          if (star > 0.5) {
            float i = clamp(floor(p.x / 0.15 + star * 0.5), 0.0, star - 1.0);
            vec2 q = p - vec2((i - (star - 1.0) * 0.5) * 0.15, 0.155);
            float d = (abs(q.x) + abs(q.y)) - 0.066;
            vec3 sc = star > 2.5 ? vec3(1.0, 0.62, 0.10) : star > 1.5 ? vec3(0.72, 0.80, 0.92) : vec3(0.62, 0.36, 0.14);
            sc *= 0.8 + 0.6 * smoothstep(-0.05, 0.05, q.y);
            vec4 s = vec4(sc, 1.0);
            col = mix(col, vec4(0.012, 0.010, 0.022, 0.92), 1.0 - smoothstep(0.022, 0.022 + px, d));
            col = mix(col, s, 1.0 - smoothstep(0.0, px, d));
          }
          if (col.a < 0.01) discard;
          gl_FragColor = col;
          #include <colorspace_fragment>
        }`,
      transparent: true,
      depthTest: false,
      depthWrite: false,
    });
    if (!_geo) _geo = new THREE.PlaneGeometry(QUAD_W, QUAD_H);
    this.mesh = new THREE.Mesh(_geo, this.material);
    this.mesh.userData.sharedGeometry = true;
    this.group.add(this.mesh);
    this.lag = 1;
  }

  setStar(star) {
    this.material.uniforms.star.value = star;
  }

  update(dt, { hp, maxHp, shield, mana, manaMax }) {
    const u = this.material.uniforms;
    const total = Math.max(maxHp, hp + shield);
    const f = Math.max(0, hp / total);
    this.lag = this.lag > f ? Math.max(f, this.lag - dt * 0.9) : f;
    u.hp.value = f;
    u.lag.value = this.lag;
    u.shield.value = Math.max(0, shield / total);
    u.ticks.value = total / 250;
    u.hasMana.value = manaMax > 0 ? 1 : 0;
    u.mana.value = manaMax > 0 ? Math.min(1, mana / manaMax) : 0;
    u.time.value += dt;
  }

  setRenderOrder(base) {
    this.mesh.renderOrder = base;
  }
}
