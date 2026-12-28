import * as THREE from 'three';
import { key } from '../hex/Hex.js';

/**
 * Board overlays: drop-target highlights, hover hex, calibration grid (G key) and
 * Oathbond tethers between partners during prep (gold = armed, red dashed = too far).
 */
function hexShape(R) {
  const s = new THREE.Shape();
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const x = R * Math.sin(a);
    const z = R * Math.cos(a);
    if (i) s.lineTo(x, z);
    else s.moveTo(x, z);
  }
  s.closePath();
  return s;
}

const tetherMaterial = () =>
  new THREE.ShaderMaterial({
    uniforms: { color: { value: new THREE.Color(0xffd36b) }, time: { value: 0 }, dashed: { value: 0 }, len: { value: 4 } },
    vertexShader: /* glsl */ `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
    fragmentShader: /* glsl */ `
      uniform vec3 color; uniform float time; uniform float dashed; uniform float len; varying vec2 vUv;
      void main(){
        float edge = 1.0 - abs(vUv.y - 0.5) * 2.0;
        float a = smoothstep(0.0, 0.6, edge);
        float flow = fract(vUv.x * len * 1.5 - time * 1.2);
        float dash = dashed > 0.5 ? step(0.5, fract(vUv.x * len * 2.0 - time * 0.4)) : 0.75 + 0.25 * smoothstep(0.0, 0.2, flow) * smoothstep(0.6, 0.2, flow);
        gl_FragColor = vec4(color, a * dash * 0.95);
        #include <colorspace_fragment>
      }`,
    transparent: true,
    depthTest: false,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });

export class BoardOverlay {
  constructor(renderer, layout) {
    this.r = renderer;
    this.layout = layout;
    this.group = new THREE.Group();
    renderer.scene.add(this.group);
    this.time = 0;

    const geo = new THREE.ShapeGeometry(hexShape(layout.R * 0.94));
    geo.rotateX(-Math.PI / 2);
    this.tiles = new Map();
    for (const h of layout.all()) {
      const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthWrite: false, depthTest: false, toneMapped: false }));
      const w = layout.toWorld(h);
      m.position.set(w.x, 0.04, w.z);
      m.renderOrder = 850;
      m.visible = false;
      this.group.add(m);
      this.tiles.set(key(h), { mesh: m, hex: h });
    }
    const padGeo = new THREE.CircleGeometry(0.66, 32);
    padGeo.rotateX(-Math.PI / 2);
    this.bench = [];
    for (let i = 0; i < 8; i++) {
      const m = new THREE.Mesh(padGeo, new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthWrite: false, depthTest: false, toneMapped: false }));
      const w = layout.benchWorld(i);
      m.position.set(w.x, 0.0, w.z);
      m.renderOrder = 850;
      m.visible = false;
      this.group.add(m);
      this.bench.push(m);
    }

    // calibration grid
    const pts = [];
    for (const h of layout.all()) {
      const w = layout.toWorld(h);
      for (let i = 0; i < 6; i++) {
        const a0 = (i / 6) * Math.PI * 2;
        const a1 = ((i + 1) / 6) * Math.PI * 2;
        // exactly on the ground plane (y = 0) so it matches a Blender plate pixel for pixel
        pts.push(w.x + layout.R * Math.sin(a0), 0, w.z + layout.R * Math.cos(a0));
        pts.push(w.x + layout.R * Math.sin(a1), 0, w.z + layout.R * Math.cos(a1));
      }
      pts.push(w.x - 0.1, 0, w.z, w.x + 0.1, 0, w.z, w.x, 0, w.z - 0.1, w.x, 0, w.z + 0.1);
    }
    const gg = new THREE.BufferGeometry();
    gg.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
    this.grid = new THREE.LineSegments(gg, new THREE.LineBasicMaterial({ color: 0x7fffd4, transparent: true, opacity: 0.85, depthTest: false }));
    this.grid.renderOrder = 870;
    this.grid.visible = false;
    this.group.add(this.grid);

    this.tethers = [];
    this.dropMode = null;
    this.hover = null;
  }

  toggleGrid() {
    this.grid.visible = !this.grid.visible;
    return this.grid.visible;
  }

  /** mode: null | { boardSide: 'A', bench: true } */
  showDropTargets(mode) {
    this.dropMode = mode;
    for (const t of this.tiles.values()) t.mesh.visible = !!mode && this.layout.sideOf(t.hex) === 'A';
    for (const m of this.bench) m.visible = !!mode;
  }

  /** target: { type: 'hex', hex } | { type: 'bench', index } | null */
  setHover(target, valid = true) {
    this.hover = target ? { ...target, valid } : null;
  }

  update(dt) {
    this.time += dt;
    const pulse = 0.5 + 0.5 * Math.sin(this.time * 5);
    for (const t of this.tiles.values()) {
      if (!t.mesh.visible) continue;
      const isHover = this.hover && this.hover.type === 'hex' && this.hover.hex.q === t.hex.q && this.hover.hex.r === t.hex.r;
      t.mesh.material.color.setHex(isHover ? (this.hover.valid ? 0xffe08a : 0xff5a5a) : 0x9fd8ff);
      t.mesh.material.opacity = isHover ? 0.45 + 0.15 * pulse : 0.13 + 0.05 * pulse;
    }
    this.bench.forEach((m, i) => {
      if (!m.visible) return;
      const isHover = this.hover && this.hover.type === 'bench' && this.hover.index === i;
      m.material.color.setHex(isHover ? (this.hover.valid ? 0xffe08a : 0xff5a5a) : 0x9fd8ff);
      m.material.opacity = isHover ? 0.45 + 0.15 * pulse : 0.13 + 0.05 * pulse;
    });
    for (const t of this.tethers) t.material.uniforms.time.value = this.time;
  }

  /** tethers: [{ a: {x,z}, b: {x,z}, armed, color }] */
  setTethers(list) {
    for (const t of this.tethers) {
      this.group.remove(t);
      t.traverse((o) => {
        if (o.geometry && o.geometry !== this._ringGeo) o.geometry.dispose();
        if (o.material) o.material.dispose();
      });
    }
    this.tethers = [];
    for (const t of list) this.tethers.push(this._makeTether(t));
  }

  _makeTether({ a, b, armed, color }) {
    const r = this.r;
    // chest height to chest height, drawn above the standees (below HP bars) so it is never hidden
    const A = new THREE.Vector3(a.x, 0.85, a.z);
    const B = new THREE.Vector3(b.x, 0.85, b.z);
    const dist = A.distanceTo(B);
    const M = A.clone().lerp(B, 0.5);
    M.y += 0.7 + dist * 0.2;
    const curve = new THREE.QuadraticBezierCurve3(A, M, B);
    const n = 32;
    const pos = new Float32Array((n + 1) * 6);
    const uv = new Float32Array((n + 1) * 4);
    const idx = [];
    const w = 0.07;
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      const p = curve.getPoint(t);
      const d = curve.getTangent(t);
      const sx = d.dot(r.right);
      const sy = d.dot(r.up);
      const l = Math.hypot(sx, sy) || 1;
      const perp = new THREE.Vector3().addScaledVector(r.right, -sy / l).addScaledVector(r.up, sx / l);
      pos.set([p.x + perp.x * w, p.y + perp.y * w, p.z + perp.z * w, p.x - perp.x * w, p.y - perp.y * w, p.z - perp.z * w], i * 6);
      uv.set([t, 0, t, 1], i * 4);
      if (i < n) idx.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    geo.setIndex(idx);
    const mat = tetherMaterial();
    mat.uniforms.color.value.set(armed ? color || 0xffd36b : 0xff5a5a);
    mat.uniforms.dashed.value = armed ? 0 : 1;
    mat.uniforms.len.value = dist;
    const mesh = new THREE.Mesh(geo, mat);
    mesh.renderOrder = 19500;
    mesh.frustumCulled = false;
    // ground rings under both partners
    if (!this._ringGeo) {
      this._ringGeo = new THREE.RingGeometry(0.62, 0.8, 48);
      this._ringGeo.rotateX(-Math.PI / 2);
    }
    for (const p of [a, b]) {
      const ring = new THREE.Mesh(
        this._ringGeo,
        new THREE.MeshBasicMaterial({ color: armed ? color || 0xffd36b : 0xff5a5a, transparent: true, opacity: armed ? 0.55 : 0.35, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false }),
      );
      ring.position.set(p.x, 0.05, p.z).sub(mesh.position);
      ring.renderOrder = 880;
      mesh.add(ring);
    }
    this.group.add(mesh);
    return mesh;
  }
}
