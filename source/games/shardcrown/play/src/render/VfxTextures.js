/**
 * Procedural effect textures for the hero skills (Canvas 2D, drawn once at 256 px).
 * White-on-transparent unless noted, so one texture serves every tint.
 *
 *   shock       soft shockwave ring with a bright leading edge
 *   spikes      white star of a hit
 *   cut         lens-shaped blade mark
 *   crack       branching ground cracks (Brannoc's Hearthquake)
 *   sigil_sun   Kael's hunter sigil: sun rays round a reticle
 *   sigil_arcane Maelis' star circle with a glyph band
 *   sigil_nature Oldbark's ring of vines and leaves
 *   sigil_void  Vexmora's jagged eye circle
 *   sigil_forge Dagna's forge rune: hexagon, anvil runes, rivets
 *   slash       crescent swing trail
 *   claw        three raking claw marks
 *   hexshield   honeycomb bubble with a bright rim (Ward-Rune shield)
 *   flame       single flame tongue (aura particles)
 *   leaf        leaf (alpha particle, coloured)
 *   rock        rock chunk (alpha particle, coloured)
 *   skull       ghostly skull wisp
 *   root        a root tendril bursting from the ground (coloured, with ink)
 *   pillar      vertical light column profile
 *   mote        tiny soft dot with a cross glint
 *
 * The second wave (moon, holy, grave and frost sigils, telegraphs, tree, ice) is in SigilTextures.js.
 */
import { SIGILS } from './SigilTextures.js';

const TAU = Math.PI * 2;

function canvas(size) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  return [c, c.getContext('2d')];
}

function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function glowStroke(ctx, width, blur, alpha = 1) {
  ctx.lineWidth = width;
  ctx.shadowColor = `rgba(255,255,255,${alpha})`;
  ctx.shadowBlur = blur;
  ctx.strokeStyle = `rgba(255,255,255,${alpha})`;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
}

const DRAW = {
  ...SIGILS,
  shock(ctx, S) {
    const m = S / 2;
    const g = ctx.createRadialGradient(m, m, m * 0.35, m, m, m);
    g.addColorStop(0, 'rgba(255,255,255,0)');
    g.addColorStop(0.55, 'rgba(255,255,255,0.08)');
    g.addColorStop(0.8, 'rgba(255,255,255,0.35)');
    g.addColorStop(0.9, 'rgba(255,255,255,1)');
    g.addColorStop(0.95, 'rgba(255,255,255,0.4)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, S, S);
  },
  /** Star of a hit: uneven rays round a white core. */
  spikes(ctx, S) {
    const m = S / 2;
    const r = rng(29);
    ctx.fillStyle = 'white';
    ctx.shadowColor = 'white';
    ctx.shadowBlur = S * 0.02;
    const n = 11;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * TAU + (r() - 0.5) * 0.35;
      const l = S * (i % 2 ? 0.2 + r() * 0.1 : 0.34 + r() * 0.13);
      const w = 0.09 + r() * 0.05;
      const g = ctx.createLinearGradient(m, m, m + Math.cos(a) * l, m + Math.sin(a) * l);
      g.addColorStop(0, 'rgba(255,255,255,1)');
      g.addColorStop(0.6, 'rgba(255,255,255,0.9)');
      g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(m + Math.cos(a - w * 2.4) * S * 0.09, m + Math.sin(a - w * 2.4) * S * 0.09);
      ctx.lineTo(m + Math.cos(a) * l, m + Math.sin(a) * l);
      ctx.lineTo(m + Math.cos(a + w * 2.4) * S * 0.09, m + Math.sin(a + w * 2.4) * S * 0.09);
      ctx.fill();
    }
    const g = ctx.createRadialGradient(m, m, 0, m, m, S * 0.2);
    g.addColorStop(0, 'rgba(255,255,255,1)');
    g.addColorStop(0.45, 'rgba(255,255,255,0.85)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.shadowBlur = 0;
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, S, S);
  },
  /** A blade's path: a lens of light, sharp at both ends (stretched to length when used). */
  cut(ctx, S) {
    const m = S / 2;
    const lens = (h, a) => {
      ctx.fillStyle = `rgba(255,255,255,${a})`;
      ctx.beginPath();
      ctx.moveTo(0, m);
      ctx.quadraticCurveTo(m, m - h * 2, S, m);
      ctx.quadraticCurveTo(m, m + h * 2, 0, m);
      ctx.fill();
    };
    for (let i = 0; i < 7; i++) lens(S * (0.24 - i * 0.03), 0.1 + i * 0.05);
    lens(S * 0.07, 1);
  },
  crack(ctx, S) {
    const m = S / 2;
    const r = rng(17);
    const branch = (x, y, a, len, w, depth) => {
      ctx.beginPath();
      ctx.moveTo(x, y);
      let cx = x;
      let cy = y;
      const steps = 6;
      for (let i = 0; i < steps; i++) {
        a += (r() - 0.5) * 0.7;
        cx += Math.cos(a) * (len / steps);
        cy += Math.sin(a) * (len / steps);
        ctx.lineTo(cx, cy);
      }
      glowStroke(ctx, w, w * 3);
      ctx.stroke();
      if (depth > 0) {
        const n = 1 + Math.floor(r() * 2);
        for (let k = 0; k < n; k++) branch(cx, cy, a + (r() - 0.5) * 1.6, len * 0.55, w * 0.65, depth - 1);
      }
    };
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * TAU + r() * 0.4;
      branch(m + Math.cos(a) * S * 0.05, m + Math.sin(a) * S * 0.05, a, S * (0.22 + r() * 0.12), S * 0.018, 2);
    }
    const g = ctx.createRadialGradient(m, m, 0, m, m, S * 0.16);
    g.addColorStop(0, 'rgba(255,255,255,0.9)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.shadowBlur = 0;
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, S, S);
  },
  sigil_sun(ctx, S) {
    const m = S / 2;
    glowStroke(ctx, S * 0.012, S * 0.02);
    for (const rr of [0.46, 0.4]) {
      ctx.beginPath();
      ctx.arc(m, m, S * rr, 0, TAU);
      ctx.stroke();
    }
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * TAU;
      const l = i % 2 ? 0.06 : 0.11;
      ctx.beginPath();
      ctx.moveTo(m + Math.cos(a) * S * 0.28, m + Math.sin(a) * S * 0.28);
      ctx.lineTo(m + Math.cos(a) * S * (0.28 + l), m + Math.sin(a) * S * (0.28 + l));
      ctx.stroke();
    }
    ctx.lineWidth = S * 0.018;
    ctx.beginPath();
    ctx.arc(m, m, S * 0.16, 0, TAU);
    ctx.stroke();
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * TAU + Math.PI / 4;
      ctx.beginPath();
      ctx.moveTo(m + Math.cos(a) * S * 0.07, m + Math.sin(a) * S * 0.07);
      ctx.lineTo(m + Math.cos(a) * S * 0.24, m + Math.sin(a) * S * 0.24);
      ctx.stroke();
    }
    ctx.fillStyle = 'white';
    ctx.beginPath();
    ctx.arc(m, m, S * 0.025, 0, TAU);
    ctx.fill();
  },
  sigil_arcane(ctx, S) {
    const m = S / 2;
    glowStroke(ctx, S * 0.01, S * 0.02);
    for (const rr of [0.47, 0.43, 0.3]) {
      ctx.beginPath();
      ctx.arc(m, m, S * rr, 0, TAU);
      ctx.stroke();
    }
    // two interlocked triangles and a seven-point star
    const poly = (n, rr, rot, step = 1) => {
      ctx.beginPath();
      for (let i = 0; i <= n; i++) {
        const a = ((i * step) / n) * TAU + rot;
        const x = m + Math.cos(a) * S * rr;
        const y = m + Math.sin(a) * S * rr;
        if (i) ctx.lineTo(x, y);
        else ctx.moveTo(x, y);
      }
      ctx.stroke();
    };
    poly(7, 0.3, -Math.PI / 2, 3);
    poly(3, 0.43, -Math.PI / 2);
    poly(3, 0.43, Math.PI / 2);
    ctx.font = `${Math.round(S * 0.045)}px serif`;
    ctx.fillStyle = 'white';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const glyphs = '✦☽✧☉✶☾✷⚝✦☽✧☉✶☾✷⚝';
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * TAU;
      ctx.save();
      ctx.translate(m + Math.cos(a) * S * 0.45, m + Math.sin(a) * S * 0.45);
      ctx.rotate(a + Math.PI / 2);
      ctx.fillText(glyphs[i], 0, 0);
      ctx.restore();
    }
  },
  sigil_nature(ctx, S) {
    const m = S / 2;
    glowStroke(ctx, S * 0.014, S * 0.015);
    // two braided vines around the circle
    for (const ph of [0, Math.PI]) {
      ctx.beginPath();
      for (let i = 0; i <= 200; i++) {
        const a = (i / 200) * TAU;
        const rr = S * (0.4 + 0.025 * Math.sin(a * 9 + ph));
        const x = m + Math.cos(a) * rr;
        const y = m + Math.sin(a) * rr;
        if (i) ctx.lineTo(x, y);
        else ctx.moveTo(x, y);
      }
      ctx.stroke();
    }
    ctx.shadowBlur = S * 0.01;
    ctx.fillStyle = 'white';
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * TAU;
      ctx.save();
      ctx.translate(m + Math.cos(a) * S * 0.4, m + Math.sin(a) * S * 0.4);
      ctx.rotate(a + (i % 2 ? 0.6 : -0.6));
      ctx.beginPath();
      ctx.ellipse(S * 0.04, 0, S * 0.045, S * 0.018, 0, 0, TAU);
      ctx.fill();
      ctx.restore();
    }
    ctx.lineWidth = S * 0.008;
    ctx.beginPath();
    ctx.arc(m, m, S * 0.28, 0, TAU);
    ctx.stroke();
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * TAU;
      ctx.beginPath();
      ctx.moveTo(m, m);
      ctx.quadraticCurveTo(m + Math.cos(a + 0.5) * S * 0.18, m + Math.sin(a + 0.5) * S * 0.18, m + Math.cos(a) * S * 0.28, m + Math.sin(a) * S * 0.28);
      ctx.stroke();
    }
  },
  sigil_void(ctx, S) {
    const m = S / 2;
    const r = rng(5);
    glowStroke(ctx, S * 0.012, S * 0.02);
    ctx.beginPath();
    for (let i = 0; i <= 48; i++) {
      const a = (i / 48) * TAU;
      const rr = S * (i % 2 ? 0.42 : 0.47 + r() * 0.02);
      const x = m + Math.cos(a) * rr;
      const y = m + Math.sin(a) * rr;
      if (i) ctx.lineTo(x, y);
      else ctx.moveTo(x, y);
    }
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(m, m, S * 0.34, 0, TAU);
    ctx.stroke();
    // eye
    ctx.beginPath();
    ctx.moveTo(m - S * 0.22, m);
    ctx.quadraticCurveTo(m, m - S * 0.16, m + S * 0.22, m);
    ctx.quadraticCurveTo(m, m + S * 0.16, m - S * 0.22, m);
    ctx.stroke();
    ctx.fillStyle = 'white';
    ctx.beginPath();
    ctx.ellipse(m, m, S * 0.03, S * 0.07, 0, 0, TAU);
    ctx.fill();
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * TAU + 0.2;
      ctx.beginPath();
      ctx.moveTo(m + Math.cos(a) * S * 0.34, m + Math.sin(a) * S * 0.34);
      ctx.lineTo(m + Math.cos(a + 0.12) * S * 0.25, m + Math.sin(a + 0.12) * S * 0.25);
      ctx.stroke();
    }
  },
  sigil_forge(ctx, S) {
    const m = S / 2;
    glowStroke(ctx, S * 0.014, S * 0.02);
    const hex = (rr, rot) => {
      ctx.beginPath();
      for (let i = 0; i <= 6; i++) {
        const a = (i / 6) * TAU + rot;
        const x = m + Math.cos(a) * S * rr;
        const y = m + Math.sin(a) * S * rr;
        if (i) ctx.lineTo(x, y);
        else ctx.moveTo(x, y);
      }
      ctx.stroke();
    };
    hex(0.46, Math.PI / 6);
    hex(0.4, Math.PI / 6);
    ctx.beginPath();
    ctx.arc(m, m, S * 0.25, 0, TAU);
    ctx.stroke();
    ctx.font = `bold ${Math.round(S * 0.07)}px serif`;
    ctx.fillStyle = 'white';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const runes = 'ᚦᛟᚱᚷᛞᛉ';
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * TAU;
      ctx.fillText(runes[i], m + Math.cos(a) * S * 0.33, m + Math.sin(a) * S * 0.33);
      ctx.beginPath();
      ctx.arc(m + Math.cos(a + Math.PI / 6) * S * 0.43, m + Math.sin(a + Math.PI / 6) * S * 0.43, S * 0.012, 0, TAU);
      ctx.fill();
    }
    ctx.font = `bold ${Math.round(S * 0.2)}px serif`;
    ctx.fillText('ᛒ', m, m + S * 0.01);
  },
  slash(ctx, S) {
    const m = S / 2;
    // crescent: outer arc minus offset inner arc, brightest at the leading tip
    ctx.save();
    const g = ctx.createLinearGradient(0, S, S, 0);
    g.addColorStop(0, 'rgba(255,255,255,0)');
    g.addColorStop(0.55, 'rgba(255,255,255,0.6)');
    g.addColorStop(1, 'rgba(255,255,255,1)');
    ctx.fillStyle = g;
    ctx.shadowColor = 'white';
    ctx.shadowBlur = S * 0.04;
    ctx.beginPath();
    ctx.arc(m, m, S * 0.44, Math.PI * 0.85, Math.PI * 2.05);
    ctx.arc(m + S * 0.03, m + S * 0.08, S * 0.36, Math.PI * 2.05, Math.PI * 0.85, true);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  },
  claw(ctx, S) {
    glowStroke(ctx, S * 0.03, S * 0.03);
    for (let i = 0; i < 3; i++) {
      const o = (i - 1) * S * 0.16;
      const g = ctx.createLinearGradient(S * 0.2, S * 0.2, S * 0.8, S * 0.8);
      g.addColorStop(0, 'rgba(255,255,255,0)');
      g.addColorStop(0.5, 'rgba(255,255,255,1)');
      g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.strokeStyle = g;
      ctx.beginPath();
      ctx.moveTo(S * 0.18 + o, S * 0.22 - o * 0.3);
      ctx.quadraticCurveTo(S * 0.5 + o * 1.2, S * 0.45, S * 0.82 + o, S * 0.78 - o * 0.3);
      ctx.stroke();
    }
  },
  hexshield(ctx, S) {
    const m = S / 2;
    ctx.save();
    ctx.beginPath();
    ctx.arc(m, m, S * 0.47, 0, TAU);
    ctx.clip();
    const g = ctx.createRadialGradient(m, m, S * 0.1, m, m, S * 0.47);
    g.addColorStop(0, 'rgba(255,255,255,0.05)');
    g.addColorStop(0.75, 'rgba(255,255,255,0.18)');
    g.addColorStop(1, 'rgba(255,255,255,0.75)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, S, S);
    // honeycomb, fading toward the centre
    const R = S * 0.06;
    const w = Math.sqrt(3) * R;
    ctx.lineWidth = S * 0.006;
    for (let row = -9; row <= 9; row++) {
      for (let col = -9; col <= 9; col++) {
        const cx = m + col * w + (row % 2 ? w / 2 : 0);
        const cy = m + row * R * 1.5;
        const d = Math.hypot(cx - m, cy - m) / (S * 0.47);
        if (d > 1.05) continue;
        ctx.strokeStyle = `rgba(255,255,255,${(0.15 + 0.6 * d * d).toFixed(3)})`;
        ctx.beginPath();
        for (let i = 0; i <= 6; i++) {
          const a = (i / 6) * TAU + Math.PI / 6;
          const x = cx + Math.cos(a) * R * 0.92;
          const y = cy + Math.sin(a) * R * 0.92;
          if (i) ctx.lineTo(x, y);
          else ctx.moveTo(x, y);
        }
        ctx.stroke();
      }
    }
    ctx.restore();
    glowStroke(ctx, S * 0.014, S * 0.03);
    ctx.beginPath();
    ctx.arc(m, m, S * 0.465, 0, TAU);
    ctx.stroke();
    // specular glint
    const s = ctx.createRadialGradient(m - S * 0.16, m - S * 0.2, 0, m - S * 0.16, m - S * 0.2, S * 0.14);
    s.addColorStop(0, 'rgba(255,255,255,0.7)');
    s.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.shadowBlur = 0;
    ctx.fillStyle = s;
    ctx.fillRect(0, 0, S, S);
  },
  flame(ctx, S) {
    const m = S / 2;
    const g = ctx.createRadialGradient(m, S * 0.68, 0, m, S * 0.6, S * 0.42);
    g.addColorStop(0, 'rgba(255,255,255,1)');
    g.addColorStop(0.35, 'rgba(255,255,255,0.65)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(m, S * 0.04);
    ctx.bezierCurveTo(m + S * 0.12, S * 0.3, m + S * 0.34, S * 0.5, m + S * 0.26, S * 0.74);
    ctx.bezierCurveTo(m + S * 0.2, S * 0.94, m - S * 0.2, S * 0.94, m - S * 0.26, S * 0.74);
    ctx.bezierCurveTo(m - S * 0.34, S * 0.5, m - S * 0.06, S * 0.36, m, S * 0.04);
    ctx.fill();
  },
  leaf(ctx, S) {
    const m = S / 2;
    ctx.translate(m, m);
    ctx.rotate(-0.6);
    const g = ctx.createLinearGradient(-S * 0.4, 0, S * 0.4, 0);
    g.addColorStop(0, 'rgb(150,150,150)');
    g.addColorStop(1, 'rgb(255,255,255)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(-S * 0.42, 0);
    ctx.quadraticCurveTo(0, -S * 0.3, S * 0.42, 0);
    ctx.quadraticCurveTo(0, S * 0.3, -S * 0.42, 0);
    ctx.fill();
    ctx.strokeStyle = 'rgba(40,40,40,0.55)';
    ctx.lineWidth = S * 0.02;
    ctx.beginPath();
    ctx.moveTo(-S * 0.42, 0);
    ctx.lineTo(S * 0.38, 0);
    ctx.stroke();
  },
  rock(ctx, S) {
    const m = S / 2;
    const r = rng(9);
    ctx.beginPath();
    for (let i = 0; i < 7; i++) {
      const a = (i / 7) * TAU;
      const rr = S * (0.3 + r() * 0.12);
      const x = m + Math.cos(a) * rr;
      const y = m + Math.sin(a) * rr;
      if (i) ctx.lineTo(x, y);
      else ctx.moveTo(x, y);
    }
    ctx.closePath();
    const g = ctx.createLinearGradient(0, 0, S, S);
    g.addColorStop(0, 'rgb(255,255,255)');
    g.addColorStop(1, 'rgb(110,110,110)');
    ctx.fillStyle = g;
    ctx.fill();
    ctx.strokeStyle = 'rgba(20,16,20,0.9)';
    ctx.lineWidth = S * 0.04;
    ctx.stroke();
  },
  skull(ctx, S) {
    const m = S / 2;
    const g = ctx.createRadialGradient(m, m * 0.9, 0, m, m, S * 0.48);
    g.addColorStop(0, 'rgba(255,255,255,0.55)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, S, S);
    ctx.fillStyle = 'rgba(255,255,255,0.95)';
    ctx.beginPath();
    ctx.arc(m, m * 0.88, S * 0.2, Math.PI * 0.95, Math.PI * 2.05);
    ctx.lineTo(m + S * 0.12, m * 1.22);
    ctx.lineTo(m - S * 0.12, m * 1.22);
    ctx.closePath();
    ctx.fill();
    ctx.globalCompositeOperation = 'destination-out';
    for (const s of [-1, 1]) {
      ctx.beginPath();
      ctx.ellipse(m + s * S * 0.075, m * 0.92, S * 0.05, S * 0.06, 0, 0, TAU);
      ctx.fill();
    }
    ctx.beginPath();
    ctx.moveTo(m, m * 1.02);
    ctx.lineTo(m - S * 0.025, m * 1.1);
    ctx.lineTo(m + S * 0.025, m * 1.1);
    ctx.fill();
    ctx.globalCompositeOperation = 'source-over';
  },
  root(ctx, S) {
    // a curling root/vine tendril rising from the bottom centre; brown-green, inked
    const r = rng(3);
    const path = () => {
      ctx.beginPath();
      ctx.moveTo(S * 0.5, S * 0.98);
      ctx.bezierCurveTo(S * 0.36, S * 0.7, S * 0.66, S * 0.45, S * 0.48, S * 0.16);
      ctx.quadraticCurveTo(S * 0.42, S * 0.04, S * 0.56, S * 0.06);
    };
    ctx.lineCap = 'round';
    path();
    ctx.strokeStyle = 'rgba(18,12,10,1)';
    ctx.lineWidth = S * 0.13;
    ctx.stroke();
    path();
    const g = ctx.createLinearGradient(0, S, 0, 0);
    g.addColorStop(0, '#5b3b22');
    g.addColorStop(0.6, '#7c5a2c');
    g.addColorStop(1, '#8fcf5a');
    ctx.strokeStyle = g;
    ctx.lineWidth = S * 0.085;
    ctx.stroke();
    // thorns
    ctx.fillStyle = '#d9c99a';
    ctx.strokeStyle = 'rgba(18,12,10,1)';
    ctx.lineWidth = S * 0.012;
    for (let i = 0; i < 6; i++) {
      const y = S * (0.2 + i * 0.12);
      const x = S * (0.5 + Math.sin(i * 1.7) * 0.08);
      const s = i % 2 ? 1 : -1;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + s * S * (0.1 + r() * 0.04), y - S * 0.05);
      ctx.lineTo(x, y + S * 0.03);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
    // a couple of leaves
    ctx.fillStyle = '#7fd35a';
    for (const [x, y, a] of [[0.6, 0.38, 0.5], [0.4, 0.58, -2.6]]) {
      ctx.save();
      ctx.translate(S * x, S * y);
      ctx.rotate(a);
      ctx.beginPath();
      ctx.ellipse(S * 0.07, 0, S * 0.08, S * 0.035, 0, 0, TAU);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
  },
  pillar(ctx, S) {
    const g = ctx.createLinearGradient(0, 0, S, 0);
    g.addColorStop(0, 'rgba(255,255,255,0)');
    g.addColorStop(0.3, 'rgba(255,255,255,0.35)');
    g.addColorStop(0.5, 'rgba(255,255,255,1)');
    g.addColorStop(0.7, 'rgba(255,255,255,0.35)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, S, S);
    ctx.globalCompositeOperation = 'destination-in';
    const v = ctx.createLinearGradient(0, 0, 0, S);
    v.addColorStop(0, 'rgba(255,255,255,0)');
    v.addColorStop(0.35, 'rgba(255,255,255,0.8)');
    v.addColorStop(0.9, 'rgba(255,255,255,1)');
    v.addColorStop(1, 'rgba(255,255,255,0.4)');
    ctx.fillStyle = v;
    ctx.fillRect(0, 0, S, S);
    ctx.globalCompositeOperation = 'source-over';
  },
  mote(ctx, S) {
    const m = S / 2;
    const g = ctx.createRadialGradient(m, m, 0, m, m, m);
    g.addColorStop(0, 'rgba(255,255,255,1)');
    g.addColorStop(0.15, 'rgba(255,255,255,0.8)');
    g.addColorStop(0.4, 'rgba(255,255,255,0.15)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, S, S);
    ctx.fillStyle = 'rgba(255,255,255,0.8)';
    ctx.fillRect(m - S * 0.01, S * 0.15, S * 0.02, S * 0.7);
    ctx.fillRect(S * 0.15, m - S * 0.01, S * 0.7, S * 0.02);
  },
};

export const VFX_TEXTURE_NAMES = Object.keys(DRAW);

/** Canvas for a named effect texture, or null if the name is not one of these. */
export function drawVfxTexture(name, size = 256) {
  const fn = DRAW[name];
  if (!fn) return null;
  const [c, ctx] = canvas(size);
  fn(ctx, size);
  return c;
}
