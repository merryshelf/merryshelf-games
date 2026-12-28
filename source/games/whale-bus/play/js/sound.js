// All the sound in Whale Bus is made here, out of arithmetic. There are no recordings.
// Every passenger is an instrument, and they all know the same song: the more friends on board, the bigger the band.
const TAU = Math.PI * 2, clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), lerp = (a, b, t) => a + (b - a) * t, ease = x => { x = clamp(x); return x * x * (3 - 2 * x); };
const hz = m => 440 * Math.pow(2, (m - 69) / 12);

/* ---------- making instruments ---------- */
const RATE = 32000;
// a voice: a stack of harmonics whose colour (formants) and pitch can change as it goes
function voice(o) {
  const N = Math.floor(o.dur * RATE), y = new Float32Array(N), f0 = hz(o.at), n = Math.min(o.n || 16, Math.floor(RATE * .45 / f0 / 1.2)), A = new Float32Array(n + 1), D = o.detune || [0], P = D.map((_, i) => i * 1.7), tilt = o.tilt ?? 1;
  for (let i = 0; i < N; i++) {
    const t = i / RATE; if (i % 48 === 0) { const f = o.form ? o.form(t) : null, b = o.bright ? o.bright(t) : 1; for (let h = 1; h <= n; h++) { let a = o.amps ? (o.amps[h - 1] || 0) : Math.pow(h, -tilt); if (f) { let s = .04; for (const [F, B, G] of f) s += G * Math.exp(-Math.pow((h * f0 * (o.formShift || 1) - F) / B, 2)); a *= s; } A[h] = a * Math.pow(b, h - 1); } }
    const w = TAU * f0 * (o.bend ? o.bend(t) : 1) * (1 + (o.vib || 0) * Math.sin(TAU * (o.vibRate || 5) * t) * ease((t - (o.vibIn ?? .15)) * 4)) / RATE; let v = 0;
    for (let d = 0; d < D.length; d++) { P[d] += w * (1 + D[d]); const c = 2 * Math.cos(P[d]); let s0 = 0, s1 = Math.sin(P[d]); v += A[1] * s1; for (let h = 2; h <= n; h++) { const s = c * s1 - s0; s0 = s1; s1 = s; v += A[h] * s; } }
    y[i] = (v + (o.noise ? (Math.random() * 2 - 1) * o.noise : 0)) * o.env(t);
  }
  return y;
}
// struck things: a few pure tones that die away at different speeds
const struck = (at, dur, parts, click = 0) => { const N = Math.floor(dur * RATE), y = new Float32Array(N), f = hz(at); for (let i = 0; i < N; i++) { const t = i / RATE; let v = 0; for (const [r, a, d] of parts) if (f * r < RATE * .46) v += Math.sin(TAU * f * r * t) * a * Math.exp(-d * t); y[i] = v * Math.min(1, t * 700) + (click ? (Math.random() * 2 - 1) * click * Math.exp(-t * 300) : 0); } return y; };
// wind and water: noise through a filter that moves
const hiss = (dur, lo, hi, env) => { const N = Math.floor(dur * RATE), y = new Float32Array(N); let a = 0, b = 0, c = 0; for (let i = 0; i < N; i++) { const t = i / RATE, k = t / dur, x = Math.random() * 2 - 1, fh = 1 - Math.exp(-TAU * hi(k) / RATE), fl = 1 - Math.exp(-TAU * lo(k) / RATE); a += (x - a) * fh; b += (a - b) * fh; c += (b - c) * fl; y[i] = (b - c) * env(t, k); } return y; };
const hold = (a, r, d) => t => ease(t / a) * ease((d - t) / r);
const RECIPES = {
  kal: [72, () => struck(72, 1.7, [[1, 1, 3.2], [2, .28, 6], [5.92, .16, 24], [.5, .22, 40]], .12)],
  pad: [60, null],
  tuba: [48, () => voice({ at: 48, dur: .8, n: 12, tilt: 1.05, bright: t => .5 + .42 * Math.exp(-t * 5), bend: t => 1 - .03 * Math.exp(-t * 45), env: t => ease(t / .022) * Math.exp(-t * 2.2) * ease((.8 - t) / .16) })],
  horn: [70, () => voice({ at: 70, dur: .34, n: 18, tilt: .35, form: () => [[1250, 620, 1], [620, 300, .5], [2500, 500, .25]], bright: t => lerp(.72, .93, ease(t / .05)), bend: t => 1 - .055 * Math.exp(-t * 38), env: t => ease(t / .014) * (.55 + .45 * Math.exp(-t * 9)) * ease((.34 - t) / .11) })],
  hum: [58, () => voice({ at: 58, dur: 2.7, n: 9, tilt: 1.35, form: () => [[260, 190, 1], [950, 240, .1]], vib: .007, vibRate: 4.6, vibIn: .5, detune: [0, .0035], bend: t => 1 - .02 * Math.exp(-t * 14), env: hold(.22, .5, 2.7) })],
  squeak: [84, () => voice({ at: 84, dur: .3, n: 4, amps: [1, .12, .16, .03], bend: t => 1 - .2 * Math.exp(-t * 75), env: t => ease(t / .006) * Math.exp(-t * 13) })],
  hoot: [74, () => voice({ at: 74, dur: 1.7, n: 4, amps: [1, .1, .07, .02], noise: .035, vib: .009, vibRate: 4.8, vibIn: .35, bend: t => 1 - .07 * Math.exp(-t * 26), env: hold(.07, .35, 1.7) })],
  croak: [50, () => voice({ at: 50, dur: .27, n: 26, tilt: .3, form: t => t < .1 ? [[520, 200, 1], [1500, 350, .3]] : [[900, 260, 1], [1900, 400, .45]], bend: t => t < .1 ? .944 : 1, env: t => (t < .085 ? ease(t / .01) * ease((.085 - t) / .02) * .8 : t < .105 ? 0 : ease((t - .105) / .01) * ease((.27 - t) / .08)) * (.55 + .45 * Math.sin(TAU * hz(50) / 3 * t)) })],
  meow: [69, () => voice({ at: 69, dur: 1.1, n: 16, tilt: .75, form: t => { const k = clamp(t / .75), q = Math.sin(Math.min(1, k * 1.25) * Math.PI); return [[430 + 560 * q, 260, 1], [1750 - 500 * k, 380, .5 * (1 - k * .6)]]; }, vib: .008, vibRate: 5.2, vibIn: .3, bend: t => 1 - .06 * Math.exp(-t * 20), env: hold(.045, .4, 1.1) })],
  ding: [89, () => struck(89, 2.8, [[1, 1, 1.5], [2.74, .35, 2.6], [5.35, .16, 5], [1.003, .5, 1.6]], .05)],
  bone: [55, () => voice({ at: 55, dur: 1.5, n: 20, tilt: .55, form: t => [[480 + 420 * ease(t / .5), 420, 1], [1500, 500, .3 * ease(t / .5)]], vib: .008, vibIn: .6, bend: t => 1 - .2 * Math.pow(1 - ease(t / .3), 2), env: t => ease(t / .09) * (.6 + .4 * ease(t / .6)) * ease((1.5 - t) / .3) })],
  quack: [65, () => voice({ at: 65, dur: .17, n: 22, tilt: .18, form: () => [[1150, 260, 1], [2350, 420, .55], [600, 200, .25]], bend: t => 1.05 - t * .6, env: t => ease(t / .008) * ease((.17 - t) / .07) })],
  jingle: [96, () => struck(96, .3, [[1, .5, 18], [1.34, .6, 20], [1.73, .5, 22], [2.21, .4, 26], [.81, .3, 16]], .25)],
  call: [65, () => voice({ at: 65, dur: 2.4, n: 6, amps: [1, .34, .2, .08, .04, .02], detune: [0, .0024], vib: .012, vibRate: 4.1, vibIn: .5, env: hold(.09, .9, 2.4) })],
  bell: [88, () => struck(88, 1.1, [[1, 1, 6], [2.02, .5, 8], [2.98, .4, 10], [4.3, .25, 16], [.5, .25, 7]], .2)],
  glass: [91, () => struck(91, .9, [[1, 1, 6], [2, .3, 9], [3.01, .16, 14]], 0)],
  pop: [72, () => voice({ at: 72, dur: .12, n: 2, amps: [1, .2], bend: t => .55 + t * 9, env: t => ease(t / .004) * Math.exp(-t * 32) })],
  boing: [60, () => voice({ at: 60, dur: .34, n: 4, amps: [1, .3, .12, .04], bend: t => .72 + t * 2.1 + .05 * Math.sin(TAU * 21 * t), env: t => ease(t / .008) * Math.exp(-t * 8) })],
  thump: [40, () => voice({ at: 40, dur: .22, n: 3, amps: [1, .5, .2], bend: t => 1 + 1.3 * Math.exp(-t * 34), env: t => ease(t / .003) * Math.exp(-t * 17) })],
  spout: [60, () => { const y = hiss(1.7, k => 260 + 500 * k, k => 1500 + 4200 * Math.sin(Math.min(1, k * 2.4) * Math.PI / 2) * (1 - k * .6), (t, k) => ease(t / .03) * Math.pow(1 - k, 1.5)); return y; }],
  splash: [60, () => hiss(1.2, k => 160, k => 3800 * Math.pow(1 - k, 1.6) + 300, (t, k) => ease(t / .012) * Math.pow(1 - k, 2))],
  whoosh: [60, () => hiss(.8, k => 180, k => 700 + 2200 * Math.sin(k * Math.PI), (t, k) => Math.sin(k * Math.PI) ** 2)],
  wind: [60, () => { const y = hiss(4, () => 90, () => 620, () => 1), n = y.length, f = Math.floor(n * .12), z = new Float32Array(n - f); for (let i = 0; i < z.length; i++) z[i] = i < f ? y[i] * Math.sqrt(i / f) + y[n - f + i] * Math.sqrt(1 - i / f) : y[i]; return z; }],
};

/* ---------- the song: eight bars round and round, over a bass line that walks downstairs ---------- */
export const BPM = 100, EIGHTH = 60 / BPM / 2;
const BASS = [53, 52, 50, 48, 46, 45, 46, 48], FIFTH = [60, 55, 57, 52, 53, 48, 53, 55], STEP = [55, 53, 52, 50, 48, 48, 50, 52], CHORD = [[65, 69, 72], [64, 67, 72], [62, 65, 69], [60, 64, 69], [62, 65, 70], [60, 65, 69], [62, 65, 70], [60, 64, 67]];
// [bar, eighth, length in eighths, note]
const TUNE = [[0, 0, 1, 65], [0, 1, 1, 69], [0, 2, 2, 72], [0, 4, 2, 74], [0, 6, 2, 72], [1, 0, 1, 67], [1, 1, 1, 72], [1, 2, 2, 76], [1, 4, 2, 74], [1, 6, 2, 72], [2, 0, 1, 69], [2, 1, 1, 74], [2, 2, 2, 77], [2, 4, 1, 76], [2, 5, 1, 74], [2, 6, 2, 69], [3, 0, 3, 72], [3, 3, 1, 69], [3, 4, 4, 69],
  [4, 0, 1, 70], [4, 1, 1, 74], [4, 2, 2, 77], [4, 4, 2, 79], [4, 6, 2, 77], [5, 0, 2, 77], [5, 2, 2, 72], [5, 4, 2, 69], [5, 6, 2, 72], [6, 0, 2, 74], [6, 2, 1, 70], [6, 3, 1, 72], [6, 4, 2, 74], [6, 6, 2, 77], [7, 0, 2, 76], [7, 2, 1, 74], [7, 3, 1, 72], [7, 4, 4, 67]];
const tuneAt = (bar, s) => TUNE.filter(n => n[0] === bar && n[1] === s);
const HIGH = [81, 79, 77, 76, 74, 72, 74, 76], HIGH2 = [77, 0, 74, 0, 77, 0, 70, 0], HUMS = [[57, 60], [55, 60], [57, 62], [57, 64], [58, 62], [57, 60], [58, 65], [55, 64]];
// who plays what. p(note, length, loudness, extra) plays; bar 0–7, s 0–7 (eighths), lap counts times round
const PARTS = {
  pip: { ins: 'horn', vol: .34, pan: .3, say: [70, 77], f(p, bar, s, lap) { const c = CHORD[bar]; if (s === 3 || s === 4) p(c[2], .6, .8); if (s === 5) p(c[bar % 2 ? 2 : 1] + (bar % 4 === 3 ? 12 : 0), .7, 1); if (bar % 4 === 3 && s > 5) p(c[s - 6] + 12, .6, .8); } },
  barnaby: { ins: 'tuba', vol: .38, pan: -.1, say: [46, 55], f(p, bar, s) { const r = BASS[bar]; if (s === 0) p(r, 2.4, 1); if (s === 3) p(r, .8, .6); if (s === 4) p(FIFTH[bar], 1.8, .85); if (s === 6) p(r, .9, .7); if (s === 7) p(STEP[bar], .8, .6); } },
  yuzu: { ins: 'hum', vol: .18, pan: -.35, say: [53, 58], f(p, bar, s) { if (s === 0) HUMS[bar].forEach((n, i) => p(n, 7.6, .8 - i * .15)); } },
  crumb: { ins: 'squeak', vol: .2, pan: .5, say: [84, 93], f(p, bar, s, lap) { const c = CHORD[bar], q = [0, 1, 2, 3, 4, 3, 2, 1][s], n = q > 2 ? c[q - 3] + 12 : c[q]; p(n + 12, .8, s % 2 ? .65 : .95); if (bar % 2 && s === 7) p(c[2] + 24, .5, .6, { late: .5 }); } },
  plume: { ins: 'hoot', vol: .145, pan: -.5, say: [67, 74], f(p, bar, s) { if (s === 0) p(HIGH[bar], bar % 2 ? 6 : 4, 1); if (s === 4 && HIGH2[bar]) p(HIGH2[bar], 3.4, .85); } },
  puddle: { ins: 'croak', vol: .62, pan: .2, say: [47, 55], f(p, bar, s) { const r = BASS[bar]; if (s === 3) p(r, 1, .85); if (s === 7) p(FIFTH[bar], 1, 1); if (bar % 4 === 2 && s === 5) p(FIFTH[bar], 1, .7); } },
  mochi: { ins: 'meow', vol: .2, pan: -.2, say: [67, 76], f(p, bar, s) { for (const [, , l, n] of tuneAt(bar, s)) p(n, l * .96, .95, { from: s ? -1.5 : -3 }); } },
  zip: { ins: 'ding', vol: .36, pan: .6, say: [77, 84], f(p, bar, s) { if (s === 0 && bar % 4 === 0) p(bar ? 86 : 89, 9, 1, { late: .28 }); } },
  peanut: { ins: 'bone', vol: .42, pan: -.45, say: [50, 58], f(p, bar, s) { if (bar % 4 === 1 && s === 0) p(BASS[bar] + 12, 5, .6); if (bar % 4 === 3 && s === 2) p(bar === 3 ? 57 : 55, 3, .8); if (bar % 4 === 3 && s === 5) p(bar === 3 ? 60 : 60, 3, 1); } },
  dot: { ins: 'quack', vol: .33, pan: .4, say: [68, 77], f(p, bar, s) { const c = CHORD[bar]; if (s === 1 || s === 2) p(c[2], .6, s === 1 ? .8 : 1); if (s === 5) p(c[1], .6, .9); if (bar % 4 === 3 && s === 7) p(c[2] + 5, .6, 1); } },
  santa: { ins: 'jingle', vol: .34, pan: .1, say: [50, 57], talk: 'tuba', f(p, bar, s) { p(96, 1, s % 2 ? .4 : 1); if (s === 6) p(96, 1, .6, { late: .5 }); } },
  pink: { ins: 'call', vol: .24, pan: -.3, say: [65, 72], f(p, bar, s) { if (s === 0) p(HIGH[bar] - 12, 7, .8); } },
};

/* ---------- the band ---------- */
export class Sound {
  constructor() { this.ready = false; this.muted = false; this.bufs = {}; this.parts = {}; this.step = 0; this.next = 0; this.combo = 0; this.lastStar = 0; this.energy = 1; this.on = false; this.tuneOn = 1; }
  // instruments are made a few at a time while the game loads
  async make(pause = () => new Promise(r => setTimeout(r))) {
    for (const [k, [base, f]] of Object.entries(RECIPES)) { if (f) this.bufs[k] = { base, data: [norm(f())] }; else { const L = [], mk = d => voice({ at: 60, dur: 3.6, n: 7, tilt: 1.75, detune: d, env: hold(.7, 1.1, 3.6) }); L.push(norm(mk([0, .0042, -.0036])), norm(mk([.0008, .005, -.0044]))); this.bufs[k] = { base, data: L }; } await pause(); }
  }
  // browsers only let a page make sound after a tap, so this is called from one
  start(Ctx = window.AudioContext || window.webkitAudioContext, given) {
    if (this.ctx || !Ctx && !given) { this.wake(); return; }
    const c = this.ctx = given || new Ctx({ latencyHint: 'interactive' });
    for (const b of Object.values(this.bufs)) { b.buf = c.createBuffer(b.data.length, b.data[0].length, RATE); b.data.forEach((d, i) => b.buf.copyToChannel(d, i)); }
    const G = (v, to) => { const g = c.createGain(); g.gain.value = v; if (to) g.connect(to); return g; };
    const lim = c.createDynamicsCompressor(); lim.threshold.value = -9; lim.knee.value = 8; lim.ratio.value = 9; lim.attack.value = .004; lim.release.value = .18; const end = this.end = G(this.muted ? 0 : 1, c.destination); lim.connect(end); this.master = G(.82, lim);
    this.music = G(.0001, this.master); this.fx = G(.9, this.master); this.voices = G(.85, this.master);
    const n = Math.floor(c.sampleRate * 2.1), ir = c.createBuffer(2, n, c.sampleRate); for (let ch = 0; ch < 2; ch++) { const d = ir.getChannelData(ch); let lp = 0; for (let i = 0; i < n; i++) { const t = i / n, x = (Math.random() * 2 - 1) * Math.pow(1 - t, 2.6) * Math.min(1, i / 300); lp += (x - lp) * lerp(.75, .16, t); d[i] = lp; } }
    const rev = c.createConvolver(); rev.buffer = ir; this.wet = G(.5, null); this.wet.connect(rev); rev.connect(G(.9, this.master)); G2(this.music, this.wet, .24, c); G2(this.fx, this.wet, .16, c); G2(this.voices, this.wet, .16, c); this.far = G(1, this.fx); G2(this.far, this.wet, 1.2, c);
    for (const [id, p] of Object.entries(PARTS)) { const g = G(0, null); let out = g; if (c.createStereoPanner) { const q = c.createStereoPanner(); q.pan.value = p.pan; g.connect(q); out = q; } out.connect(this.music); this.parts[id] = { ...p, g, level: 0, want: 0 }; }
    this.kal = G(.21, this.music); this.pad = G(.135, this.music); this.wind = G(0, this.master); const w = c.createBufferSource(); w.buffer = this.bufs.wind.buf; w.loop = true; this.windF = c.createBiquadFilter(); this.windF.type = 'lowpass'; this.windF.frequency.value = 600; w.connect(this.windF); this.windF.connect(this.wind); w.start(); this.ready = true; this.wake();
  }
  wake() { const c = this.ctx; if (c && c.state !== 'running' && c.resume && !document.hidden) c.resume().catch(() => {}); }
  sleep() { const c = this.ctx; if (c && c.state === 'running' && c.suspend) c.suspend().catch(() => {}); }
  mute(m) { this.muted = m; if (this.end) this.end.gain.setTargetAtTime(m ? 0 : 1, this.ctx.currentTime, .03); }
  play(name, note, when = 0, o = {}) {
    if (!this.ready) return; const c = this.ctx, b = this.bufs[name], t = Math.max(c.currentTime, when || c.currentTime), s = c.createBufferSource(), g = c.createGain(), r = Math.pow(2, ((note ?? b.base) - b.base) / 12); s.buffer = b.buf;
    if (o.from) { s.playbackRate.setValueAtTime(r * Math.pow(2, o.from / 12), t); s.playbackRate.exponentialRampToValueAtTime(r, t + (o.glide || .07)); } else s.playbackRate.setValueAtTime(r, t);
    if (o.to) s.playbackRate.exponentialRampToValueAtTime(r * Math.pow(2, o.to / 12), t + (o.dur || .4)); const v = o.vol ?? 1; g.gain.setValueAtTime(v, t); if (o.dur) { g.gain.setTargetAtTime(0, t + o.dur, o.rel || .035); }
    s.connect(g); g.connect(o.out || this.fx); s.start(t); if (o.dur) s.stop(t + o.dur + (o.rel || .035) * 7); s.onended = () => { g.disconnect(); }; return s;
  }
  begin() { if (!this.ready || this.on) return; this.on = true; this.step = 0; this.next = this.ctx.currentTime + .12; this.music.gain.cancelScheduledValues(0); this.music.gain.setTargetAtTime(.9, this.ctx.currentTime, .9); }
  level(v, sec = .8) { if (this.ready) this.music.gain.setTargetAtTime(Math.max(.0001, v * .9), this.ctx.currentTime, sec); }
  // how loudly a passenger plays: 1 on board, less when heard from their island as you fly by
  set(id, v) { const p = this.parts[id]; if (!p || Math.abs(p.want - v) < .015) return; p.want = v; p.g.gain.setTargetAtTime(v * p.vol, this.ctx.currentTime, v > p.level ? .35 : .7); p.level = v; }
  // call often: books notes a little ahead of time so the music never stumbles
  tick(ahead = .22) {
    if (!this.ready || !this.on) return; const c = this.ctx; if (c.state !== 'running' && !c.startRendering) return; if (this.next < c.currentTime - .3) { const k = Math.ceil((c.currentTime - this.next) / EIGHTH); this.step += k; this.next += k * EIGHTH; }
    while (this.next < c.currentTime + ahead) { this.bar(this.step, this.next); this.step++; this.next += EIGHTH; }
  }
  get beat() { return this.on && this.ready ? this.step + (this.ctx.currentTime - this.next) / EIGHTH : performance.now() / 1000 / EIGHTH; }  // in eighths, for things that dance
  bar(step, t) {
    const s = step % 8, bar = Math.floor(step / 8) % 8, lap = Math.floor(step / 64), c = CHORD[bar];
    if (s === 0) c.forEach((n, i) => this.play('pad', n - (i === 2 ? 12 : 0), t, { vol: .5, out: this.pad })); 
    if (this.tuneOn && lap % 2 === 1) for (const [, , l, n] of tuneAt(bar, s)) this.play('kal', n + 12, t, { vol: .72, out: this.kal }); if (s % 2 === 0 || bar % 2) { const q = [0, 2, 1, 2, 0, 2, 1, 2][s]; if (s !== 1 && s !== 5) this.play('kal', c[q], t, { vol: s ? .3 : .5, out: this.kal }); }
    for (const [id, p] of Object.entries(this.parts)) { if (p.want < .02) continue; p.f((n, len, v, x = {}) => { p.sung = p.sung || []; p.sung.push([t + (x.late || 0) * EIGHTH, len * EIGHTH]); this.play(p.ins, n, t + (x.late || 0) * EIGHTH + (Math.random() - .5) * .006, { dur: len * EIGHTH, vol: v, out: p.g, from: x.from, rel: .05 }); }, bar, s, lap); }
    if (this.onStep) this.onStep(step, bar, s);
  }
  // is this friend singing right now?
  singing(id) { const p = this.parts[id], q = p && p.sung; if (!q || !q.length || !this.on) return 0; const n = this.ctx.currentTime; while (q.length && n > q[0][0] + Math.max(.12, q[0][1])) q.shift(); return q.length && n >= q[0][0] ? 1 : 0; }
  /* ---------- things that happen ---------- */
  get now() { return this.ready ? this.ctx.currentTime : 0; }
  star() { const n = this.now; this.combo = n - this.lastStar < 2.6 ? this.combo + 1 : 0; this.lastStar = n; const S = [65, 67, 69, 72, 74, 77, 79, 81, 84, 86, 89], k = this.combo % 20, i = k > 10 ? 20 - k : k; this.play('glass', S[i] + 12, 0, { vol: .3 }); this.play('kal', S[i] + 12, 0, { vol: .3 }); }
  spout(big) { this.play('spout', big ? 57 : 60, 0, { vol: big ? .8 : .55 }); this.play('call', 72, 0, { vol: .28, from: -7, glide: .16, dur: big ? .8 : .34, rel: .12 }); this.play('thump', 45, 0, { vol: .5 }); if (big) [77, 81, 84, 89].forEach((n, i) => this.play('kal', n, this.now + .08 + i * .09, { vol: .45 })); }
  splash(v = 1) { this.play('splash', 60, 0, { vol: .5 * v }); } whoosh(v = 1) { this.play('whoosh', 60, 0, { vol: .5 * v }); }
  bell() { this.play('bell', 88, 0, { vol: .3 }); this.play('bell', 88, this.now + .17, { vol: .3 }); }
  hop(n = 60) { this.play('boing', n, 0, { vol: .26 }); } pop(n = 72, w = 0) { this.play('pop', n, w && this.now + w, { vol: .3 }); } thump(v = .5) { this.play('thump', 42, 0, { vol: v }); }
  // friends talk with the same sound they sing with
  talk(id, text) { const p = this.parts[id]; if (!p || !this.ready) return; const n = clamp(Math.round(text.length / 5.5), 3, 11), S = [0, 2, 4, 7, 9, 12], q = p.talk || p.ins; let k = 2, t = this.now + .04; for (let i = 0; i < n; i++) { k = clamp(k + Math.round((Math.random() - .45) * 3), 0, 5); const base = lerp(p.say[0], p.say[1], k / 5), note = 65 + Math.round((base - 65) / 12) * 0 + nearest(base, S), len = .075 + Math.random() * .05; this.play(q, note, t, { dur: i === n - 1 ? .2 : len, vol: p.vol * 1.35, out: this.voices, from: i === n - 1 ? -2 : 0, rel: .03 }); t += len + .035 + (Math.random() < .2 ? .06 : 0); } }
  cheer(ids = []) { if (!this.ready) return; const t = this.now; ids.forEach((id, i) => { const p = this.parts[id]; if (p) [0, 4, 7, 12].forEach((d, j) => this.play(p.talk || p.ins, nearest(p.say[0], [0, 4, 7]) + 65 + d, t + i * .07 + j * .085, { dur: j === 3 ? .34 : .08, vol: p.vol * 1.1, out: this.voices, rel: .06 })); }); [77, 81, 84, 89, 93].forEach((n, i) => this.play('glass', n, t + i * .07, { vol: .22 })); }
  fanfare() { if (!this.ready) return; const t = this.now; [[0, 65], [.12, 69], [.24, 72], [.42, 77]].forEach(([d, n], i) => { this.play('horn', n, t + d, { vol: .24, dur: i === 3 ? .3 : .1 }); this.play('kal', n + 12, t + d, { vol: .4 }); }); this.play('tuba', 53, t, { vol: .5 }); this.play('tuba', 53, t + .42, { vol: .5 }); }
  // the whale's own call: one long note at a time
  sing(note, len = .8, vol = .5, far = 0, from = -3) { this.play('call', note, 0, { vol, dur: len, rel: .28, from, glide: .16, out: far ? this.far : this.fx }); }
  air(speed, dt) { if (!this.ready) return; const v = clamp(speed); this.wind.gain.setTargetAtTime(.012 + v * v * .13, this.ctx.currentTime, .3); this.windF.frequency.setTargetAtTime(380 + v * 1500, this.ctx.currentTime, .3); }
}
const nearest = (m, S) => { let b = 0, d = 99; for (let o = -4; o <= 4; o++) for (const s of S) { const q = Math.abs(65 + o * 12 + s - m); if (q < d) { d = q; b = o * 12 + s; } } return b; };
function G2(from, to, v, c) { const g = c.createGain(); g.gain.value = v; from.connect(g); g.connect(to); }
function norm(y) { let m = 0; for (const v of y) m = Math.max(m, Math.abs(v)); const k = .9 / (m || 1); for (let i = 0; i < y.length; i++) y[i] *= k; return y; }
export const PART_IDS = Object.keys(PARTS);
