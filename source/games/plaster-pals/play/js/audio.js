/* Plaster Pals: sound. Everything is synthesised; nothing is loaded. */
let AC = null, master, fxBus, musicBus, verb, noiseBuf, bristleBuf, crumbBuf;
const snd = { on: true, music: true };
function aud() {                       // only ever called from a tap or key press
  if (AC) { if (AC.state === 'suspended' && !document.hidden) AC.resume().catch(() => { }); return; }
  try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return; }
  const sr = AC.sampleRate, buf = (sec, f, ch = 1) => { const b = AC.createBuffer(ch, sr * sec | 0, sr); for (let c = 0; c < ch; c++) f(b.getChannelData(c), c); return b; };
  const squeeze = AC.createDynamicsCompressor(); squeeze.threshold.value = -14; squeeze.ratio.value = 4; squeeze.connect(AC.destination);
  master = AC.createGain(); master.gain.value = .8; master.connect(squeeze); fxBus = AC.createGain(); fxBus.connect(master); musicBus = AC.createGain(); musicBus.gain.value = snd.music ? 1 : 0; musicBus.connect(master);
  noiseBuf = buf(2, d => { for (let i = 0; i < d.length; i++) d[i] = rnd() * 2 - 1; });
  /* bristles: airy noise with a fine papery crackle in it */
  bristleBuf = buf(2, d => { const k = Math.exp(-1 / (sr * .0015)); let e = 0; for (let i = 0; i < d.length; i++) { if (rnd() < 280 / sr) e = .35 + rnd() * .7; e *= k; d[i] = (rnd() * 2 - 1) * (.3 + e); } });
  /* crumbs: sparse dry ticks, for plaster falling apart */
  crumbBuf = buf(2, d => { const k = Math.exp(-1 / (sr * .004)); let e = 0, y = 0; for (let i = 0; i < d.length; i++) { if (rnd() < 90 / sr) e = rnd() * rnd(); e *= k; y += .35 * ((rnd() * 2 - 1) * e - y); d[i] = y * 2.2; } });
  /* a small wooden room */
  verb = AC.createConvolver(); verb.buffer = buf(1.9, d => { let y = 0; for (let i = 0; i < d.length; i++) { const t = i / sr, a = Math.exp(-t * 3.4) * Math.min(1, t * 90); y += (.55 - .2 * Math.min(1, t)) * ((rnd() * 2 - 1) - y); d[i] = y * a; } }, 2);
  const wet = AC.createGain(); wet.gain.value = .5; verb.connect(wet); wet.connect(master); musicTick();
}
const ready = () => AC && snd.on && AC.state !== 'closed';
document.addEventListener('visibilitychange', () => { if (!AC) return; if (document.hidden) AC.suspend().catch(() => { }); else AC.resume().catch(() => { }); });

function tone(f, t, dur, vol, type = 'sine', dest = fxBus, att = .01, f2) { const o = AC.createOscillator(), g = AC.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + dur * .6); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + att); g.gain.exponentialRampToValueAtTime(.0001, t + dur); o.connect(g); g.connect(dest); o.start(t); o.stop(t + dur + .05); return g; }
function hiss(t, dur, vol, type, f0, f1, q = 1, src = noiseBuf, att = .002) { const s = AC.createBufferSource(), f = AC.createBiquadFilter(), g = AC.createGain(); s.buffer = src; s.loop = true; f.type = type; f.Q.value = q; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + dur); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(vol, t + att); g.gain.exponentialRampToValueAtTime(.0001, t + dur); s.connect(f); f.connect(g); g.connect(fxBus); s.start(t, rnd() * 1.5); s.stop(t + dur + .05); return g; }
const send = (g, amt) => { const s = AC.createGain(); s.gain.value = amt; g.connect(s); s.connect(verb); };

const sfx = {
  /* mallet on chisel, then plaster giving way; big (0..1) is how much of it comes off */
  crack(big = .5) {
    if (!ready()) return; const t = AC.currentTime, p = .94 + rnd() * .12;
    send(tone(1180 * p, t, .05, .09, 'sine'), .3); send(tone(300 * p, t, .09, .34, 'triangle', fxBus, .002, 190), .35);      // wood on steel
    hiss(t + .004, .05, .5, 'highpass', 2600, 5200, .7); send(hiss(t + .008, .2 + .12 * big, .42 + .25 * big, 'lowpass', 1900, 220), .4); tone(92 * p, t + .004, .22 + .1 * big, .3 + .2 * big, 'sine', fxBus, .004, 52);
    hiss(t + .07, .5 + .6 * big, .55 * (.4 + big), 'bandpass', 2300, 1300, .5, crumbBuf, .04);
  },
  tick() { if (!ready()) return; const t = AC.currentTime; tone(210 + rnd() * 60, t, .05, .12, 'triangle'); hiss(t, .06, .14, 'bandpass', 2400, 1400, .8); },
  land(v) { if (!ready()) return; const t = AC.currentTime, k = cl(v, .1, 1); if (t - (sfx.lt || 0) < .035) return; sfx.lt = t; tone(150 + rnd() * 90, t, .07, .13 * k, 'triangle', fxBus, .003, 90); hiss(t, .07, .12 * k, 'bandpass', 1500 + rnd() * 900, 700, .9); },
  open() { if (!ready()) return; const t = AC.currentTime; hiss(t, .28, .2, 'bandpass', 700, 2400, .8, bristleBuf, .05); hiss(t + .30, .1, .22, 'lowpass', 900, 300, .7); for (let i = 0; i < 4; i++) { hiss(t + .66 + i * .05, .09, .2, 'lowpass', 700, 220, .7); tone(120 - i * 6, t + .66 + i * .05, .08, .1, 'triangle'); } },
  /* a dry brush stroke: airy bristle noise that follows the brush's speed (louder and a little brighter mid-stroke, quiet
     where it turns). n strokes over dur seconds, matching the brush's motion sin(n*PI*u)*(1-.35*u) */
  stroke(dur, amp = 1, n = 3) {
    if (!ready()) return; const t = AC.currentTime + .005, N = 128, g = new Float32Array(N), fq = new Float32Array(N), x = u => Math.sin(n * PI * u) * (1 - .35 * u);
    for (let i = 0; i < N; i++) { const u = i / (N - 1), v = Math.min(1, Math.abs(x(Math.min(1, u + .004)) - x(Math.max(0, u - .004))) / (.008 * n * PI)), e = Math.min(1, u * 8, (1 - u) * 7) * (.25 + .75 * v); g[i] = .21 * amp * e; fq[i] = 2400 + 1800 * v; }
    const src = AC.createBufferSource(), hp = AC.createBiquadFilter(), bp = AC.createBiquadFilter(), soft = AC.createBiquadFilter(), ga = AC.createGain();
    src.buffer = bristleBuf; src.loop = true; hp.type = 'highpass'; hp.frequency.value = 1000; hp.Q.value = .5; bp.type = 'bandpass'; bp.Q.value = .55; soft.type = 'lowpass'; soft.frequency.value = 6500; soft.Q.value = .5;
    bp.frequency.setValueCurveAtTime(fq, t, dur); ga.gain.setValueCurveAtTime(g, t, dur); src.connect(hp); hp.connect(bp); bp.connect(soft); soft.connect(ga); ga.connect(fxBus); src.start(t, rnd() * .8); src.stop(t + dur + .05);
  },
  /* the bristles touching down: a faint dry whisper */
  dab() {
    if (!ready()) return; const t = AC.currentTime, s = AC.createBufferSource(), f = AC.createBiquadFilter(), g = AC.createGain(); s.buffer = bristleBuf; f.type = 'bandpass'; f.frequency.value = 3200; f.Q.value = .7;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.06, t + .02); g.gain.exponentialRampToValueAtTime(.0001, t + .08); s.connect(f); f.connect(g); g.connect(fxBus); s.start(t, rnd() * .8); s.stop(t + .1);
  },
  sponge() { if (!ready()) return; hiss(AC.currentTime, .12, .26, 'bandpass', 900, 500, .8, bristleBuf, .025); },
  stamp() { if (!ready()) return; const t = AC.currentTime; tone(170, t, .08, .16, 'triangle', fxBus, .004, 110); hiss(t, .06, .12, 'lowpass', 1200, 400); hiss(t + .13, .05, .035, 'bandpass', 1700, 2600, 1.5, bristleBuf, .02); },
  blow() { if (!ready()) return; const t = AC.currentTime; hiss(t, 1.1, .3, 'bandpass', 420, 900, .7, noiseBuf, .22); hiss(t + .1, .9, .09, 'bandpass', 2600, 1500, .6, noiseBuf, .25); },
  click() { if (!ready()) return; const t = AC.currentTime; tone(620, t, .04, .035, 'sine'); hiss(t, .02, .03, 'highpass', 3000, 4000); },
  chime(n = 6) { if (!ready()) return; const t = AC.currentTime; [523.3, 659.3, 784, 1046.5, 1318.5, 1568].slice(0, n).forEach((f, i) => { const g = tone(f, t + i * .1, 1.7, .085, 'sine', fxBus, .006); send(g, .7); send(tone(f * 2.005, t + i * .1, .6, .02, 'sine', fxBus, .004), .7); }); },
  happy() { if (!ready()) return; const t = AC.currentTime; [[784, 0], [987.8, .09], [1174.7, .18]].forEach(([f, d]) => send(tone(f, t + d, .5, .07, 'triangle', fxBus, .01, f * 1.01), .5)); }
};

/* a tool being dragged: one continuous sound whose loudness and brightness follow how fast it moves */
const DRAG = { brush: [2400, 1800, .22, 1000], sponge: [900, 500, .17, 300], eraser: [1300, 700, .16, 500], dust: [1500, 1300, .26, 500] };
let dragS = null;
function dragSound(kind, speed) {        // speed 0..1; call as the tool moves
  if (!ready()) return; const t = AC.currentTime, [f0, f1, amp, low] = DRAG[kind];
  if (!dragS) {
    const src = AC.createBufferSource(), hp = AC.createBiquadFilter(), bp = AC.createBiquadFilter(), soft = AC.createBiquadFilter(), g = AC.createGain(); src.buffer = bristleBuf; src.loop = true; hp.type = 'highpass'; hp.frequency.value = low; hp.Q.value = .5; bp.type = 'bandpass'; bp.Q.value = .55; bp.frequency.value = f0; soft.type = 'lowpass'; soft.frequency.value = 6500; g.gain.value = 0;
    src.connect(hp); hp.connect(bp); bp.connect(soft); soft.connect(g); g.connect(fxBus); src.start(t, rnd()); dragS = { src, bp, g };
  }
  const v = cl(speed, 0, 1); dragS.g.gain.setTargetAtTime(amp * (v < .02 ? 0 : .22 + .78 * v), t, .035); dragS.bp.frequency.setTargetAtTime(f0 + f1 * v, t, .05);
}
function dragStop() { if (!dragS) return; const t = AC.currentTime, s = dragS; dragS = null; s.g.gain.cancelScheduledValues(t); s.g.gain.setTargetAtTime(0, t, .04); s.src.stop(t + .3); }

/* ---------- music: a slow, never-repeating tune over four chords; thumb piano by day, softer and lower in the evening ---------- */
const CHORDS = [[0, 4, 7, 11, 14], [9, 12, 16, 19, 23], [5, 9, 12, 16, 19], [7, 11, 14, 17, 21]], SCALE = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24];
const mus = { next: 0, bar: 0, beat: 0, last: 5, timer: 0 };
const hz = n => 261.63 * Math.pow(2, n / 12);
function pluck(f, t, v) { const a = tone(f, t, 2.2, v, 'sine', musicBus, .004), b = tone(f * 3.0, t, .35, v * .16, 'sine', musicBus, .002), c = tone(f * 5.4, t, .09, v * .10, 'sine', musicBus, .001); [a, b, c].forEach(g => sendM(g, .55)); }
const sendM = (g, amt) => { const s = AC.createGain(); s.gain.value = amt * (snd.music ? 1 : 0); g.connect(s); s.connect(verb); };
function pad(f, t, d, v) { const o = AC.createOscillator(), o2 = AC.createOscillator(), l = AC.createBiquadFilter(), g = AC.createGain(); o.type = 'triangle'; o2.type = 'sine'; o.frequency.value = f; o2.frequency.value = f * 1.004; l.type = 'lowpass'; l.frequency.value = 900; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + d * .35); g.gain.linearRampToValueAtTime(0, t + d); o.connect(l); o2.connect(l); l.connect(g); g.connect(musicBus); sendM(g, .4); o.start(t); o2.start(t); o.stop(t + d + .1); o2.stop(t + d + .1); }
function musicTick() {
  clearTimeout(mus.timer); mus.timer = setTimeout(musicTick, 260); if (!AC || AC.state !== 'running' || !snd.music) { mus.next = 0; return; }
  const night = typeof room !== 'undefined' && room.goal > .5, step = night ? .52 : .40, t0 = AC.currentTime; if (mus.next < t0) mus.next = t0 + .1;
  while (mus.next < t0 + .7) {
    const t = mus.next, C = CHORDS[mus.bar % 4], low = night ? -12 : 0;
    if (mus.beat === 0) { C.slice(0, 4).forEach((n, i) => pad(hz(n - 12 + (i > 2 ? 0 : 0)), t, step * 8.6, .013)); tone(hz(C[0] - 24), t, 2.4, .05, 'sine', musicBus, .03); }
    const busy = night ? .34 : .5, on = mus.beat % 2 === 0;
    if (rnd() < (on ? busy + .18 : busy * .55)) {          // walk around the scale in small steps, resting on chord notes when the beat is strong
      let i = cl(mus.last + (rnd() * 5 | 0) - 2, 0, SCALE.length - 1); if (on) { const want = C.map(n => (n + 24) % 12); for (let k = 0; k < 3 && !want.includes(SCALE[i] % 12); k++) i = cl(i + (rnd() < .5 ? -1 : 1), 0, SCALE.length - 1); }
      mus.last = i; pluck(hz(SCALE[i] + low + (night ? 0 : 0)), t + rnd() * .014, (night ? .042 : .05) * (on ? 1 : .7));
    }
    mus.next += step; if (++mus.beat === 8) { mus.beat = 0; mus.bar++; }
  }
}
function setMusic(on) { snd.music = on; if (AC) musicBus.gain.setTargetAtTime(on ? 1 : 0, AC.currentTime, .12); }
