import * as THREE from 'three';

/**
 * Three.js renderer with the orthographic camera from the alignment spec.
 * The camera always looks at the world origin with Blender rotation X = cameraPitchDeg,
 * so a pre-rendered terrain plate lines up pixel for pixel. fit() picks the frustum so
 * the board fills the screen area left free by the HTML UI.
 */
export class Renderer {
  constructor(container, projection) {
    this.container = container;
    this.projection = projection;
    // phones and tablets: smaller shadow map, no soft shadows, fewer point lights (see TerrainView)
    this.lowPower = window.matchMedia('(pointer: coarse)').matches || Math.min(window.innerWidth, window.innerHeight) < 500;
    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.NoToneMapping;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = this.lowPower ? THREE.PCFShadowMap : THREE.PCFSoftShadowMap;
    this.renderer.setClearColor(0x0b0a10, 1);
    container.appendChild(this.renderer.domElement);
    this.canvas = this.renderer.domElement;

    this.scene = new THREE.Scene();
    const tilt = THREE.MathUtils.degToRad(projection.cameraPitchDeg);
    this.tilt = tilt;
    this.camDistance = 40;
    this.camera = new THREE.OrthographicCamera(-10, 10, 6, -6, 0.1, 200);
    this.basePosition = new THREE.Vector3(0, this.camDistance * Math.cos(tilt), this.camDistance * Math.sin(tilt));
    this.camera.position.copy(this.basePosition);
    this.camera.lookAt(0, 0, 0);
    this.camera.updateMatrixWorld();
    // camera basis in world space
    this.right = new THREE.Vector3(1, 0, 0);
    this.up = new THREE.Vector3(0, Math.sin(tilt), -Math.cos(tilt));
    this.forward = new THREE.Vector3(0, -Math.cos(tilt), -Math.sin(tilt));

    this.bounds = null;
    this.insets = { top: 70, right: 24, bottom: 190, left: 250 };
    this.pxPerUnit = 50;
    this.dynLights = []; // impact lights (VfxSystem), read by the battlefield plate and the unit sprites
    this._raycaster = new THREE.Raycaster();
    this._ndc = new THREE.Vector2();
    this._ground = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
    this._v = new THREE.Vector3();
    window.addEventListener('resize', () => this.resize());
  }

  /** Camera-space coordinates (metres) of a world point: x along screen right, y along screen up. */
  camSpace(p) {
    return { x: p.x * this.right.x + p.y * this.right.y + p.z * this.right.z, y: p.x * this.up.x + p.y * this.up.y + p.z * this.up.z };
  }

  setContentBounds(points) {
    let minX = Infinity;
    let maxX = -Infinity;
    let minY = Infinity;
    let maxY = -Infinity;
    for (const p of points) {
      const c = this.camSpace(p);
      minX = Math.min(minX, c.x);
      maxX = Math.max(maxX, c.x);
      minY = Math.min(minY, c.y);
      maxY = Math.max(maxY, c.y);
    }
    this.bounds = { minX, maxX, minY, maxY };
    this.resize();
  }

  setInsets(insets) {
    this.insets = { ...this.insets, ...insets };
    this.resize();
  }

  resize() {
    const W = this.container.clientWidth || window.innerWidth;
    const H = this.container.clientHeight || window.innerHeight;
    this.renderer.setSize(W, H, false);
    this.canvas.style.width = `${W}px`;
    this.canvas.style.height = `${H}px`;
    this.width = W;
    this.height = H;
    if (!this.bounds) return;
    const ins = this.insets;
    const availW = Math.max(100, W - ins.left - ins.right);
    const availH = Math.max(100, H - ins.top - ins.bottom);
    const b = this.bounds;
    const s = Math.min(availW / (b.maxX - b.minX), availH / (b.maxY - b.minY));
    this.pxPerUnit = s;
    const cx = (b.minX + b.maxX) / 2;
    const cy = (b.minY + b.maxY) / 2;
    const pX = ins.left + availW / 2;
    const pY = ins.top + availH / 2;
    const L = cx - pX / s;
    const T = cy + pY / s;
    this.camera.left = L;
    this.camera.right = L + W / s;
    this.camera.top = T;
    this.camera.bottom = T - H / s;
    this.camera.updateProjectionMatrix();
    if (this.onResize) this.onResize(this);
  }

  /** World -> CSS pixel coordinates relative to the canvas. */
  worldToScreen(p) {
    this._v.set(p.x, p.y, p.z).project(this.camera);
    return { x: (this._v.x * 0.5 + 0.5) * this.width, y: (-this._v.y * 0.5 + 0.5) * this.height };
  }

  /** CSS pixel -> point on the ground plane (y = 0). */
  screenToGround(x, y) {
    this._ndc.set((x / this.width) * 2 - 1, -(y / this.height) * 2 + 1);
    this._raycaster.setFromCamera(this._ndc, this.camera);
    const out = new THREE.Vector3();
    return this._raycaster.ray.intersectPlane(this._ground, out) ? out : null;
  }

  render() {
    this.renderer.render(this.scene, this.camera);
  }
}
