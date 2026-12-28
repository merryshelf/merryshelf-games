/**
 * Web Audio engine for Shardcrown.
 *
 *   master ─ compressor ─ destination
 *     ├─ music  (loops + stingers; ducks under big moments)
 *     ├─ amb    (ambience bed)
 *     ├─ sfx ─ slow-motion low-pass   (combat, skills, Oathbonds)
 *     └─ ui
 *
 * Sounds are listed in assets/audio/audio.json (written by tools/audio/build.py): each id has
 * variants, a bus, a volume and a polyphony limit. play() picks a variant (never the same one
 * twice in a row), jitters pitch a little, pans by screen position and drops a repeat of the
 * same id inside 25 ms, so a volley of 20 hits never turns into one loud blob.
 *
 * Music loops are played as overlapping passes: each pass starts exactly one loop length after
 * the previous one and rings out through its own tail, so the seam keeps its reverb and stays
 * gapless whatever priming the MP3 decoder adds. The start of the body is found from its first
 * struck note.
 *
 * Browsers start audio suspended: unlock() runs on the first tap or key press.
 */
const STORE_KEY = 'shardcrown.audio';
const DEFAULTS = { master: 0.85, music: 0.55, sfx: 0.9, ui: 0.75, amb: 0.5, muted: false };

export class AudioManager {
  constructor({ manifestUrl = 'assets/audio/audio.json', base = '' } = {}) {
    this.manifestUrl = manifestUrl;
    this.base = base;
    this.settings = { ...DEFAULTS, ...this._loadSettings() };
    this.buffers = new Map(); // file -> AudioBuffer (decoded)
    this.offsets = new Map(); // file -> seconds of decoder priming to skip
    this.pending = new Map(); // file -> Promise
    this.lastVariant = new Map();
    this.lastPlay = new Map();
    this.voices = new Map(); // id -> [{ src, gain, t }]
    this.loops = new Map(); // music/ambience id -> loop state
    this.musicId = null;
    this.ambId = null;
    this.enabled = typeof window !== 'undefined' && !!(window.AudioContext || window.webkitAudioContext);
    this.unlocked = false;
    this.meta = { sounds: {}, music: {}, ambience: {} };
    if (!this.enabled) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    try {
      this.ctx = new AC({ latencyHint: 'interactive' });
    } catch (e) {
      this.ctx = new AC();
    }
    const c = this.ctx;
    this.out = c.createDynamicsCompressor();
    this.out.threshold.value = -10;
    this.out.knee.value = 8;
    this.out.ratio.value = 4;
    this.out.attack.value = 0.004;
    this.out.release.value = 0.2;
    this.out.connect(c.destination);
    this.master = c.createGain();
    this.master.connect(this.out);
    this.bus = {};
    for (const name of ['music', 'amb', 'sfx', 'ui']) {
      const g = c.createGain();
      g.connect(this.master);
      this.bus[name] = g;
    }
    // slow motion: the combat bus dips into a low-pass
    this.slowFilter = c.createBiquadFilter();
    this.slowFilter.type = 'lowpass';
    this.slowFilter.frequency.value = 20000;
    this.slowFilter.Q.value = 0.5;
    this.slowFilter.connect(this.bus.sfx);
    this.sfxIn = this.slowFilter;
    this.duckGain = c.createGain();
    this.duckGain.connect(this.bus.music);
    this.applySettings();
    this._installUnlock();
    document.addEventListener('visibilitychange', () => {
      if (!this.ctx) return;
      if (document.hidden) this.ctx.suspend().catch(() => {});
      else if (this.unlocked) this.ctx.resume().catch(() => {});
    });
  }

  // ------------------------------------------------------------------ settings
  _loadSettings() {
    try {
      return JSON.parse(localStorage.getItem(STORE_KEY) || '{}');
    } catch (e) {
      return {};
    }
  }

  set(key, value) {
    this.settings[key] = value;
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(this.settings));
    } catch (e) {
      /* private mode */
    }
    this.applySettings();
  }

  applySettings() {
    if (!this.ctx) return;
    const s = this.settings;
    const t = this.ctx.currentTime;
    const curve = (v) => v * v; // perceptual-ish slider
    this.master.gain.setTargetAtTime(s.muted ? 0 : curve(s.master), t, 0.03);
    this.bus.music.gain.setTargetAtTime(curve(s.music), t, 0.05);
    this.bus.amb.gain.setTargetAtTime(curve(s.amb ?? s.music), t, 0.05);
    this.bus.sfx.gain.setTargetAtTime(curve(s.sfx), t, 0.03);
    this.bus.ui.gain.setTargetAtTime(curve(s.ui ?? s.sfx), t, 0.03);
  }

  // ------------------------------------------------------------------ loading
  init() {
    if (!this._ready) this._ready = this._init();
    return this._ready;
  }

  async _init() {
    if (!this.enabled) return this;
    try {
      const res = await fetch(this.manifestUrl);
      if (!res.ok) throw new Error(`${res.status}`);
      this.meta = await res.json();
    } catch (e) {
      console.warn('[audio] no sound manifest:', e.message || e);
      this.enabled = false;
    }
    return this;
  }

  /** Decode everything in the background: UI first, then combat, then music. */
  preloadAll(order = ['ui', 'sfx', 'music']) {
    if (!this.enabled) return Promise.resolve();
    const files = [];
    for (const bus of order) {
      for (const s of Object.values(this.meta.sounds)) if (s.bus === bus) files.push(...s.files);
    }
    const run = async () => {
      // a few at a time keeps the main thread responsive on phones
      const queue = files.slice();
      const worker = async () => {
        while (queue.length) await this._load(queue.shift()).catch(() => null);
      };
      await Promise.all([worker(), worker(), worker()]);
    };
    return run();
  }

  _url(file) {
    return this.base + file;
  }

  _load(file) {
    if (this.buffers.has(file)) return Promise.resolve(this.buffers.get(file));
    if (this.pending.has(file)) return this.pending.get(file);
    const p = fetch(this._url(file))
      .then((r) => {
        if (!r.ok) throw new Error(`${file}: ${r.status}`);
        return r.arrayBuffer();
      })
      .then((data) => new Promise((resolve, reject) => {
        // callback form for older Safari, promise form elsewhere
        const ret = this.ctx.decodeAudioData(data, resolve, reject);
        if (ret && ret.then) ret.then(resolve, reject);
      }))
      .then((buf) => {
        this.buffers.set(file, buf);
        this.offsets.set(file, this._onset(buf, 0.0008, 0.25));
        this.pending.delete(file);
        return buf;
      })
      .catch((e) => {
        this.pending.delete(file);
        console.warn('[audio]', e.message || e);
        throw e;
      });
    this.pending.set(file, p);
    return p;
  }

  /** Seconds to the first sample above `thresh` (skips MP3 priming), searched within `limit` s. */
  _onset(buf, thresh, limit) {
    const n = Math.min(buf.length, Math.floor(limit * buf.sampleRate));
    let first = n;
    for (let ch = 0; ch < buf.numberOfChannels; ch++) {
      const d = buf.getChannelData(ch);
      for (let i = 0; i < Math.min(first, n); i++) {
        if (Math.abs(d[i]) > thresh) {
          first = i;
          break;
        }
      }
    }
    if (first >= n) return 0;
    return Math.max(0, first / buf.sampleRate - 0.002);
  }

  // ------------------------------------------------------------------ unlock
  _installUnlock() {
    const unlock = () => {
      this.unlock();
      if (this.unlocked) for (const ev of ['pointerdown', 'touchend', 'keydown', 'mousedown']) window.removeEventListener(ev, unlock, true);
    };
    for (const ev of ['pointerdown', 'touchend', 'keydown', 'mousedown']) window.addEventListener(ev, unlock, true);
  }

  unlock() {
    if (!this.ctx || this.unlocked) return;
    const c = this.ctx;
    // iOS: a silent buffer started inside the gesture opens the output
    try {
      const b = c.createBuffer(1, 1, 22050);
      const s = c.createBufferSource();
      s.buffer = b;
      s.connect(c.destination);
      s.start(0);
    } catch (e) {
      /* ignore */
    }
    const p = c.resume ? c.resume() : null;
    const done = () => {
      if (c.state === 'running') {
        this.unlocked = true;
        if (this.onUnlock) this.onUnlock();
      }
    };
    if (p && p.then) p.then(done, () => {});
    else done();
  }

  get running() {
    return !!this.ctx && this.ctx.state === 'running';
  }

  // ------------------------------------------------------------------ one-shots
  /**
   * Play a sound id. opts: volume, rate (playback rate), pitch (random +- fraction, default 0.04),
   * pan (-1..1), delay (s), when (absolute ctx time). Returns a handle with stop(fade).
   */
  play(id, opts = {}) {
    if (!this.enabled || !this.ctx) return null;
    const s = this.meta.sounds[id];
    if (!s || !s.files.length) return null;
    const c = this.ctx;
    const now = c.currentTime;
    const last = this.lastPlay.get(id) || -1;
    if (!opts.force && now - last < 0.025) return null;
    this.lastPlay.set(id, now);
    // variant: random, but not the one we just played
    let k = Math.floor(Math.random() * s.files.length);
    if (s.files.length > 1 && k === this.lastVariant.get(id)) k = (k + 1) % s.files.length;
    this.lastVariant.set(id, k);
    const file = s.files[k];
    const buf = this.buffers.get(file);
    if (!buf) {
      this._load(file).catch(() => {}); // next time
      return null;
    }
    // polyphony: steal the oldest voice of this id
    const list = (this.voices.get(id) || []).filter((v) => !v.ended);
    while (list.length >= (s.max || 4)) {
      const old = list.shift();
      old.stop(0.04);
    }
    const src = c.createBufferSource();
    src.buffer = buf;
    const pitch = opts.pitch ?? 0.04;
    const rate = (opts.rate ?? 1) * (1 + (Math.random() * 2 - 1) * pitch) * (s.bus === 'sfx' ? this.timeRate || 1 : 1);
    src.playbackRate.value = rate;
    const g = c.createGain();
    g.gain.value = (s.volume ?? 1) * (opts.volume ?? 1);
    let node = g;
    if (opts.pan && c.createStereoPanner) {
      const p = c.createStereoPanner();
      p.pan.value = Math.max(-1, Math.min(1, opts.pan));
      g.connect(p);
      node = p;
    }
    node.connect(s.bus === 'ui' ? this.bus.ui : s.bus === 'music' ? this.duckGain : this.sfxIn);
    src.connect(g);
    const when = opts.when ?? now + Math.max(0, opts.delay || 0);
    const offset = Math.max(0, (this.offsets.get(file) || 0) + (opts.offset || 0));
    src.start(when, Math.min(offset, buf.duration - 0.01));
    const voice = {
      src,
      gain: g,
      ended: false,
      stop: (fade = 0.06) => {
        if (voice.ended) return;
        const t = c.currentTime;
        g.gain.cancelScheduledValues(t);
        g.gain.setValueAtTime(g.gain.value, t);
        g.gain.linearRampToValueAtTime(0, t + fade);
        try {
          src.stop(t + fade + 0.01);
        } catch (e) {
          /* already stopped */
        }
        voice.ended = true;
      },
    };
    src.onended = () => {
      voice.ended = true;
      g.disconnect();
    };
    list.push(voice);
    this.voices.set(id, list);
    return voice;
  }

  /** Is the sound decoded (so a play() would be heard)? */
  ready(id) {
    const s = this.meta.sounds[id];
    return !!s && s.files.some((f) => this.buffers.has(f));
  }

  // ------------------------------------------------------------------ music
  /** Cross-fade to a music loop (null for silence). */
  async music(id, { fade = 1.6 } = {}) {
    if (!this.enabled || this.musicId === id) return;
    const prev = this.musicId;
    this.musicId = id;
    if (prev) this._stopLoop(prev, fade);
    if (!id) return;
    await this.init();
    const m = this.meta.music[id];
    if (!m) return;
    const buf = await this._load(m.file).catch(() => null);
    if (!buf || this.musicId !== id) return;
    // body start: the first struck note after the lead-in
    const onset = this._onset(buf, 0.02, 0.6);
    this._startLoop(id, buf, { body: onset || m.lead, length: m.length, volume: m.volume ?? 1, fade, out: this.duckGain });
  }

  async ambience(id, { fade = 2.5 } = {}) {
    if (!this.enabled || this.ambId === id) return;
    const prev = this.ambId;
    this.ambId = id;
    if (prev) this._stopLoop(prev, fade);
    if (!id) return;
    await this.init();
    const a = this.meta.ambience[id];
    if (!a) return;
    const buf = await this._load(a.file).catch(() => null);
    if (!buf || this.ambId !== id) return;
    const prime = this.offsets.get(a.file) || 0;
    this._startLoop(id, buf, { body: a.lead + Math.min(prime, 0.06), length: a.length, volume: a.volume ?? 1, fade, out: this.bus.amb });
  }

  _startLoop(id, buf, { body, length, volume, fade, out }) {
    const c = this.ctx;
    const g = c.createGain();
    g.gain.setValueAtTime(0, c.currentTime);
    g.gain.linearRampToValueAtTime(volume, c.currentTime + fade);
    g.connect(out);
    const st = { id, buf, body, length, gain: g, sources: [], next: c.currentTime + 0.05, timer: null, stopped: false };
    const schedule = () => {
      if (st.stopped) return;
      while (st.next < c.currentTime + 1.5) {
        const s = c.createBufferSource();
        s.buffer = buf;
        s.connect(g);
        s.start(st.next, body);
        s.onended = () => {
          st.sources = st.sources.filter((x) => x !== s);
        };
        st.sources.push(s);
        st.next += length;
      }
    };
    schedule();
    st.timer = setInterval(schedule, 400);
    this.loops.set(id, st);
  }

  _stopLoop(id, fade) {
    const st = this.loops.get(id);
    if (!st) return;
    this.loops.delete(id);
    st.stopped = true;
    clearInterval(st.timer);
    const c = this.ctx;
    const t = c.currentTime;
    st.gain.gain.cancelScheduledValues(t);
    st.gain.gain.setValueAtTime(st.gain.gain.value, t);
    st.gain.gain.linearRampToValueAtTime(0, t + fade);
    for (const s of st.sources) {
      try {
        s.stop(t + fade + 0.05);
      } catch (e) {
        /* not started yet */
      }
    }
    setTimeout(() => st.gain.disconnect(), (fade + 0.2) * 1000);
  }

  /** Dip the music (Oathbond banners, stingers). */
  duck(amount = 0.35, hold = 1.5, release = 1.2) {
    if (!this.ctx) return;
    const g = this.duckGain.gain;
    const t = this.ctx.currentTime;
    g.cancelScheduledValues(t);
    g.setValueAtTime(g.value, t);
    g.linearRampToValueAtTime(amount, t + 0.12);
    g.setValueAtTime(amount, t + 0.12 + hold);
    g.linearRampToValueAtTime(1, t + 0.12 + hold + release);
  }

  /** Slow motion: combat sounds drop in pitch a touch and lose their top end. */
  slowmo(on, dur = 0.25) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    this.timeRate = on ? 0.88 : 1;
    this.slowFilter.frequency.cancelScheduledValues(t);
    this.slowFilter.frequency.setValueAtTime(this.slowFilter.frequency.value, t);
    this.slowFilter.frequency.exponentialRampToValueAtTime(on ? 2400 : 20000, t + dur);
  }
}
