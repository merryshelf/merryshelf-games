import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { clone as cloneSkinned } from 'three/addons/utils/SkeletonUtils.js';
import { heroDef } from '../data/heroes.js';
import { PlaceholderFactory, barHeightPx } from './PlaceholderFactory.js';
import { drawVfxTexture } from '../render/VfxTextures.js';
import { DEFAULT_FRAME, STANDARD_ANIMATIONS, COMBO_ROWS } from './layout.js';

/** Placeholder sprite sheets are drawn at this fraction of the frame size to save memory. */
const PLACEHOLDER_RES = 0.6;
/** Placeholder figures are drawn a little larger than a Blender render would be, to read well on phones. */
const PLACEHOLDER_SCALE = 1.18;

export const DEFAULT_PROJECTION = {
  cameraPitchDeg: 45, // Blender camera rotation X (degrees from straight down)
  pixelsPerUnit: 128,
  hexRadius: 1.0,
  hexOrientation: 'pointy',
  board: { cols: 7, rows: 8 },
};

/**
 * AssetLoader — the single seam between Blender output and the engine.
 *
 * Reads assets/manifest.json and returns normalised assets:
 *   loadUnit(id)  -> { type: 'sprite', texture, frameWidth, frameHeight, anchor, scale, cols, rows,
 *                      animations, comboCues, sockets, hpBarHeight, facing, views }
 *                 |  { type: 'glb', gltf, scale, clips, animations, comboCues, hpBarHeight, instantiate() }
 *   portrait(id)  -> HTMLCanvasElement | HTMLImageElement
 *   loadTerrain() -> { type: 'plates' } | { type: 'glb', gltf } | { type: 'procedural' }
 *   loadField(id) -> { base, glow, meta } one battlefield: two plates and its light, fog and weather settings
 *   vfxTexture(name) -> THREE.Texture (manifest file or generated)
 *
 * Sprite heroes have up to three views: front (towards the camera), side and back; mirrored they
 * cover the six directions of the hex board. The front view loads with the hero; want() fetches the
 * others for the heroes about to fight and pump() hands them to the GPU one per frame, so a battle
 * never stalls on them. Until a view is there, the hero is drawn from the front.
 *
 * Anything missing or failing falls back to Canvas placeholders, so a broken
 * export never blocks the game; a warning is logged instead.
 */
export class AssetLoader {
  constructor({ manifestUrl = 'assets/manifest.json', baseUrl = '' } = {}) {
    this.manifestUrl = manifestUrl;
    this.baseUrl = baseUrl;
    this.manifest = { version: 1, units: {} };
    this.projection = { ...DEFAULT_PROJECTION };
    this.units = new Map();
    this.portraits = new Map();
    this.vfx = new Map();
    this.fields = new Map();
    this.warnings = [];
    this.lite = false; // phones: smaller atlases of the same layout (set before loading)
    this.keepViews = 22; // side and back views kept on the GPU (those of the coming battle always stay)
    this._queue = []; // views to fetch
    this._fetching = 0;
    this._upload = []; // views fetched, waiting for the GPU
    this._live = []; // views on the GPU, least recently wanted first
    this._now = new Set(); // views the coming battle needs
    this.textureLoader = new THREE.TextureLoader();
    this.gltfLoader = new GLTFLoader();
  }

  async init() {
    try {
      const res = await fetch(this.baseUrl + this.manifestUrl, { cache: 'no-cache' });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      this.manifest = await res.json();
    } catch (e) {
      this.warn(`Manifest not loaded (${e.message}); using built-in placeholders.`);
    }
    this.manifest.units = this.manifest.units || {};
    this.projection = { ...DEFAULT_PROJECTION, ...(this.manifest.projection || {}) };
    this.projection.board = { ...DEFAULT_PROJECTION.board, ...(this.projection.board || {}) };
    return this;
  }

  warn(msg) {
    this.warnings.push(msg);
    console.warn('[AssetLoader]', msg);
  }

  url(src) {
    return this.baseUrl + src;
  }

  /** Manifest entry merged with defaults and the standard layout (+ combo rows). */
  unitEntry(id) {
    const raw = this.manifest.units[id] || { type: 'placeholder' };
    const d = { ...DEFAULT_FRAME, ...(this.manifest.defaults || {}) };
    const combo = COMBO_ROWS[id] || {};
    const defaultsAnims = { ...STANDARD_ANIMATIONS, ...(combo.animations || {}) };
    const animations = {};
    const source = raw.type === 'glb' ? { ...(raw.animations || {}) } : { ...defaultsAnims, ...(raw.animations || {}) };
    for (const [name, a] of Object.entries(source)) {
      const base = defaultsAnims[name] || {};
      animations[name] = { fps: d.fps, loop: false, holdLast: false, events: {}, ...base, ...a, events: { ...(base.events || {}), ...(a.events || {}) } };
      // trimmed atlas: one [x, y, w, h, ox, oy] per frame (atlas rect, then its offset inside the logical frame)
      if (raw.frames && raw.frames[name]) {
        animations[name].rects = raw.frames[name];
        animations[name].frames = raw.frames[name].length;
      } else if (raw.frames && !(raw.animations && raw.animations[name])) delete animations[name]; // not in this atlas
    }
    if (raw.type === 'glb') {
      for (const [name, a] of Object.entries(defaultsAnims)) if (!animations[name]) animations[name] = { fps: 30, loop: !!a.loop, holdLast: !!a.holdLast, events: {} };
    }
    return {
      type: raw.type || 'placeholder',
      src: raw.src,
      lite: raw.lite,
      size: raw.size, // logical atlas size: the rects are given in it, whatever the size of the file
      frames: raw.frames || {},
      views: raw.views || {},
      frameWidth: raw.frameWidth || d.frameWidth,
      frameHeight: raw.frameHeight || d.frameHeight,
      anchor: raw.anchor || d.anchor,
      scale: raw.scale ?? 1,
      facing: raw.facing || d.facing,
      hpBarHeight: raw.hpBarHeight,
      sockets: raw.sockets || {},
      clips: raw.clips || {},
      shadowSrc: raw.shadowSrc,
      portrait: raw.portrait,
      animations,
      comboCues: { ...(combo.comboCues || {}), ...(raw.comboCues || {}) },
    };
  }

  async preload(ids) {
    await Promise.all(ids.map((id) => this.loadUnit(id)));
  }

  /** Synchronous access after preload(). */
  unit(id) {
    return this.units.get(id) || null;
  }

  async loadUnit(id) {
    if (this.units.has(id)) return this.units.get(id);
    const entry = this.unitEntry(id);
    let asset = null;
    try {
      if (entry.type === 'spritesheet' && entry.src) asset = await this._loadSheet(id, entry);
      else if (entry.type === 'glb' && entry.src) asset = await this._loadGlb(id, entry);
    } catch (e) {
      this.warn(`Unit "${id}" failed to load (${e.message || e}); using placeholder.`);
      asset = null;
    }
    if (!asset) asset = this._placeholder(id, entry);
    this.units.set(id, asset);
    return asset;
  }

  _prepTexture(texture) {
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.magFilter = THREE.LinearFilter;
    texture.minFilter = THREE.LinearMipmapLinearFilter;
    texture.generateMipmaps = true;
    texture.anisotropy = 4;
    return texture;
  }

  /** The heroes about to be on screen, most urgent first: fetch their side and back views. */
  want(ids) {
    const seen = new Set();
    const next = [];
    this._now.clear();
    for (const id of ids) {
      const asset = this.units.get(id);
      if (!asset || !asset.viewSrc || seen.has(id)) continue;
      seen.add(id);
      for (const name of Object.keys(asset.viewSrc)) {
        const v = asset.viewSrc[name];
        v.wanted = true;
        this._now.add(v);
        if (v.state === 'live') {
          this._live.push(this._live.splice(this._live.indexOf(v), 1)[0]);
        } else if (v.state === 'fetched') {
          v.state = 'upload';
          this._upload.push(v);
        } else if (v.state === 'idle') next.push(v);
      }
    }
    this._queue = next.concat(this._queue.filter((v) => !next.includes(v)));
    this._fetchNext();
  }

  _fetchNext() {
    while (this._fetching < 3 && this._queue.length) {
      const v = this._queue.shift();
      if (v.state !== 'idle') continue;
      v.state = 'fetching';
      this._fetching++;
      this.textureLoader
        .loadAsync(this.url(v.src))
        .then((t) => {
          v.view.texture = this._prepTexture(t);
          v.state = v.wanted ? 'upload' : 'fetched';
          if (v.wanted) this._upload.push(v);
        })
        .catch((e) => {
          v.state = 'failed'; // the front view stands in
          this.warn(`${v.src} failed to load (${e.message || e}).`);
        })
        .finally(() => {
          this._fetching--;
          this._fetchNext();
        });
    }
  }

  /** Once per frame: decode and upload at most one waiting view. */
  pump(webgl) {
    const v = this._upload.shift();
    if (!v) return;
    webgl.initTexture(v.view.texture);
    v.asset.views[v.name] = v.view;
    v.state = 'live';
    this._live.push(v);
    // long runs meet the whole roster: free the views nobody asked for lately (the picture stays in memory)
    while (this._live.length > this.keepViews && !this._now.has(this._live[0])) {
      const old = this._live.shift();
      delete old.asset.views[old.name];
      old.view.texture.dispose();
      old.state = 'fetched';
      old.wanted = false;
    }
  }

  /** True when every hero in `ids` has the views it will ever get. */
  viewsReady(ids) {
    return ids.every((id) => {
      const a = this.units.get(id);
      return !a || !a.viewSrc || Object.values(a.viewSrc).every((v) => v.state === 'live' || v.state === 'failed');
    });
  }

  _finishSprite(entry, texture, image) {
    this._prepTexture(texture);
    const cols = Math.round(image.width / entry.frameWidth);
    const rows = Math.round(image.height / entry.frameHeight);
    const ppu = this.projection.pixelsPerUnit;
    const hpBarHeight = entry.hpBarHeight ?? ((entry.anchor[1] - 34) / ppu) * entry.scale;
    const [width, height] = entry.size || [image.width, image.height];
    return {
      type: 'sprite',
      texture,
      image,
      width,
      height,
      views: { front: { texture, width, height, frames: entry.frames || {}, sockets: entry.sockets || {} } },
      cols,
      rows,
      frameWidth: entry.frameWidth,
      frameHeight: entry.frameHeight,
      anchor: entry.anchor,
      scale: entry.scale,
      facing: entry.facing,
      hpBarHeight,
      sockets: entry.sockets,
      animations: entry.animations,
      comboCues: entry.comboCues,
      pixelsPerUnit: ppu,
    };
  }

  async _loadSheet(id, entry) {
    const pick = (e) => (this.lite && e.lite) || e.src;
    const texture = await this.textureLoader.loadAsync(this.url(pick(entry)));
    const asset = this._finishSprite(entry, texture, texture.image);
    asset.viewSrc = {};
    for (const [name, v] of Object.entries(entry.views)) {
      asset.viewSrc[name] = { asset, name, src: pick(v), state: 'idle', wanted: false, view: { texture: null, width: v.size[0], height: v.size[1], frames: v.frames, sockets: v.sockets || {} } };
    }
    for (const [name, a] of Object.entries(entry.animations)) {
      if (a.rects) continue;
      if (a.row >= asset.rows) this.warn(`${id}.${name}: row ${a.row} is outside the ${asset.rows}-row sheet.`);
      if (a.frames > asset.cols) this.warn(`${id}.${name}: ${a.frames} frames but the sheet has ${asset.cols} columns.`);
    }
    if (!entry.animations.attack?.events?.hit) this.warn(`${id}: attack has no "hit" event frame.`);
    return asset;
  }

  async _loadGlb(id, entry) {
    const gltf = await this.gltfLoader.loadAsync(this.url(entry.src));
    const ppu = this.projection.pixelsPerUnit;
    return {
      type: 'glb',
      gltf,
      scale: entry.scale,
      clips: entry.clips,
      animations: entry.animations,
      comboCues: entry.comboCues,
      hpBarHeight: entry.hpBarHeight ?? (entry.anchor[1] - 34) / ppu,
      instantiate: () => cloneSkinned(gltf.scene),
    };
  }

  _placeholder(id, entry) {
    const def = heroDef(id);
    const layout = { ...entry, animations: entry.type === 'glb' ? this.unitEntry('__default__').animations : entry.animations };
    const res = PLACEHOLDER_RES;
    const sheet = PlaceholderFactory.sheet(def, layout, { res });
    const texture = new THREE.CanvasTexture(sheet.canvas);
    const scale = (def.scale || 1) * (entry.scale || 1) * PLACEHOLDER_SCALE;
    const hpBarHeight = (barHeightPx(def) / this.projection.pixelsPerUnit) * scale;
    const asset = this._finishSprite({ ...layout, scale, hpBarHeight }, texture, sheet.canvas);
    // the sheet is drawn at reduced resolution: keep frame maths in layout pixels
    asset.views.front.width = asset.width = sheet.canvas.width / res;
    asset.views.front.height = asset.height = sheet.canvas.height / res;
    asset.cols = sheet.cols;
    asset.rows = sheet.rows;
    asset.placeholder = true;
    return asset;
  }

  portrait(id) {
    if (this.portraits.has(id)) return this.portraits.get(id);
    const entry = this.manifest.units[id];
    let p;
    if (entry && entry.portrait) {
      p = new Image();
      p.src = this.url(entry.portrait);
    } else p = PlaceholderFactory.portrait(heroDef(id), 128);
    this.portraits.set(id, p);
    return p;
  }

  portraitURL(id) {
    const p = this.portrait(id);
    return p instanceof HTMLCanvasElement ? p.toDataURL() : p.src;
  }

  async loadTerrain() {
    const t = this.manifest.terrain || { type: 'procedural' };
    try {
      if (t.type === 'plates' && t.fields) {
        await this.loadField(Object.keys(t.fields)[0]);
        return { type: 'plates' };
      }
      if (t.type === 'glb' && t.src) {
        const gltf = await this.gltfLoader.loadAsync(this.url(t.src));
        return { type: 'glb', gltf };
      }
    } catch (e) {
      this.warn(`Terrain failed to load (${e.message || e}); using the procedural board.`);
    }
    return { type: 'procedural' };
  }

  /** One battlefield of a plate terrain (cached; the next act is fetched ahead of time). */
  loadField(id) {
    const f = this.manifest.terrain && this.manifest.terrain.fields && this.manifest.terrain.fields[id];
    if (!f) return Promise.resolve(null);
    if (!this.fields.has(id)) {
      const load = (src) =>
        this.textureLoader.loadAsync(this.url(src)).then((t) => {
          t.colorSpace = THREE.SRGBColorSpace;
          t.minFilter = THREE.LinearMipmapLinearFilter;
          t.anisotropy = 4;
          return t;
        });
      const job = Promise.all([load(f.base), load(f.glow)]).then(([base, glow]) => ({ base, glow, meta: f }));
      job.catch(() => this.fields.delete(id));
      this.fields.set(id, job);
    }
    return this.fields.get(id);
  }

  vfxTexture(name) {
    if (this.vfx.has(name)) return this.vfx.get(name);
    const entry = this.manifest.vfx && this.manifest.vfx.textures && this.manifest.vfx.textures[name];
    let tex;
    if (entry && entry.src) {
      tex = this.textureLoader.load(this.url(entry.src), undefined, undefined, () => this.warn(`VFX texture ${name} failed to load.`));
    } else {
      const hi = drawVfxTexture(name, 256);
      tex = new THREE.CanvasTexture(hi || PlaceholderFactory.vfx(name, 128));
    }
    tex.colorSpace = THREE.SRGBColorSpace;
    this.vfx.set(name, tex);
    return tex;
  }
}
