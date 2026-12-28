/**
 * More procedural effect textures (Canvas 2D, white on transparent unless noted): the
 * sigils and shapes of the second wave of heroes, the new Oathbonds, bosses and shards.
 *
 *   sigil_moon   Ilyra: moon phases round a crescent
 *   sigil_holy   Isolde: a sunburst cut by a blade
 *   sigil_grave  Morrow: a coffin ring with finger bones
 *   sigil_frost  the Hollow King and frost shards: a snowflake seal
 *   warn         boss telegraph: a hex that fills from the rim
 *   teambase     the ring under every hero's feet
 *   tree         Sunroot Sanctuary's tree of light
 *   ice          ice spike (coloured, alpha blend), stands on its base
 *   gust         wind cone, blowing toward +x from the left edge
 *   warhammer    ghost of Thrain's hammer, head down
 *   crown        crown emblem (champion, boss)
 *   wings        burning wings (Phoenix Ember)
 */
const TAU = Math.PI * 2;

const glow = (ctx, w, b, a = 1) => {
  ctx.lineWidth = w;
  ctx.shadowColor = 'white';
  ctx.shadowBlur = b;
  ctx.strokeStyle = `rgba(255,255,255,${a})`;
  ctx.fillStyle = `rgba(255,255,255,${a})`;
  ctx.lineCap = ctx.lineJoin = 'round';
};
const ring = (ctx, m, r) => {
  ctx.beginPath();
  ctx.arc(m, m, r, 0, TAU);
  ctx.stroke();
};
const path = (ctx, pts, close = false) => {
  ctx.beginPath();
  pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  if (close) ctx.closePath();
};
const rng = (s) => () => ((s = (s * 16807) % 2147483647) / 2147483647);
/** Pointy-top hex like the board's, radius r. */
const hexPts = (m, r) => Array.from({ length: 6 }, (_, i) => [m + Math.sin((i / 6) * TAU) * r, m + Math.cos((i / 6) * TAU) * r]);

export const SIGILS = {
  sigil_moon(ctx, S) {
    const m = S / 2;
    glow(ctx, S * 0.01, S * 0.025);
    ring(ctx, m, S * 0.46);
    ring(ctx, m, S * 0.34);
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * TAU - Math.PI / 2;
      const x = m + Math.cos(a) * S * 0.4;
      const y = m + Math.sin(a) * S * 0.4;
      const r = S * 0.036;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, TAU);
      ctx.fill();
      // the shadow eats the moon a little more at each step
      ctx.globalCompositeOperation = 'destination-out';
      ctx.shadowBlur = 0;
      const k = Math.abs(i - 4) / 4;
      ctx.beginPath();
      ctx.arc(x + (i < 4 ? 1 : -1) * r * 2 * k, y, r * 0.98, 0, TAU);
      if (k < 1) ctx.fill();
      ctx.globalCompositeOperation = 'source-over';
      glow(ctx, S * 0.01, S * 0.025);
    }
    ctx.beginPath();
    ctx.arc(m, m, S * 0.23, 0.6, TAU - 0.6);
    ctx.arc(m + S * 0.11, m, S * 0.17, TAU - 0.95, 0.95, true);
    ctx.closePath();
    ctx.fill();
  },

  sigil_holy(ctx, S) {
    const m = S / 2;
    glow(ctx, S * 0.012, S * 0.02);
    ring(ctx, m, S * 0.47);
    ring(ctx, m, S * 0.435);
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * TAU;
      const long = i % 2 === 0;
      const r1 = S * (long ? 0.42 : 0.35);
      const w = long ? 0.07 : 0.05;
      path(ctx, [[m + Math.cos(a - w) * S * 0.24, m + Math.sin(a - w) * S * 0.24], [m + Math.cos(a) * r1, m + Math.sin(a) * r1], [m + Math.cos(a + w) * S * 0.24, m + Math.sin(a + w) * S * 0.24]], true);
      if (long) ctx.fill();
      else ctx.stroke();
    }
    ring(ctx, m, S * 0.22);
    path(ctx, [[m, m - S * 0.19], [m + S * 0.025, m + S * 0.06], [m, m + S * 0.1], [m - S * 0.025, m + S * 0.06]], true);
    ctx.fill();
    ctx.fillRect(m - S * 0.07, m + S * 0.06, S * 0.14, S * 0.018);
    ctx.fillRect(m - S * 0.01, m + S * 0.07, S * 0.02, S * 0.09);
  },

  sigil_grave(ctx, S) {
    const m = S / 2;
    const r = rng(23);
    glow(ctx, S * 0.013, S * 0.022);
    ctx.setLineDash([S * 0.05, S * 0.025]);
    ring(ctx, m, S * 0.45);
    ctx.setLineDash([]);
    ring(ctx, m, S * 0.3);
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * TAU + (r() - 0.5) * 0.1;
      const p = (rr) => [m + Math.cos(a) * S * rr, m + Math.sin(a) * S * rr];
      path(ctx, [p(0.325), p(0.405)]);
      ctx.stroke();
      for (const rr of [0.325, 0.405]) {
        ctx.beginPath();
        ctx.arc(...p(rr), S * 0.011, 0, TAU);
        ctx.fill();
      }
    }
    path(ctx, [[-0.07, -0.22], [0.07, -0.22], [0.12, -0.1], [0.06, 0.22], [-0.06, 0.22], [-0.12, -0.1]].map(([x, y]) => [m + x * S, m + y * S]), true);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(m, m - S * 0.06, S * 0.05, 0, TAU);
    ctx.fill();
    ctx.fillRect(m - S * 0.028, m - S * 0.03, S * 0.056, S * 0.05);
  },

  sigil_frost(ctx, S) {
    const m = S / 2;
    glow(ctx, S * 0.012, S * 0.025);
    ring(ctx, m, S * 0.46);
    path(ctx, hexPts(m, S * 0.42), true);
    ctx.stroke();
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * TAU;
      ctx.save();
      ctx.translate(m, m);
      ctx.rotate(a);
      path(ctx, [[0, 0], [S * 0.39, 0]]);
      ctx.stroke();
      for (const [x, l] of [[0.14, 0.07], [0.23, 0.1], [0.32, 0.055]]) {
        path(ctx, [[S * (x + l * 0.7), -S * l], [S * x, 0], [S * (x + l * 0.7), S * l]]);
        ctx.stroke();
      }
      ctx.restore();
    }
    path(ctx, hexPts(m, S * 0.07), true);
    ctx.fill();
  },

  warn(ctx, S) {
    const m = S / 2;
    const R = S * 0.47;
    ctx.save();
    path(ctx, hexPts(m, R), true);
    ctx.clip();
    const g = ctx.createRadialGradient(m, m, R * 0.35, m, m, R);
    g.addColorStop(0, 'rgba(255,255,255,0.10)');
    g.addColorStop(0.7, 'rgba(255,255,255,0.30)');
    g.addColorStop(1, 'rgba(255,255,255,0.75)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, S, S);
    ctx.strokeStyle = 'rgba(255,255,255,0.22)';
    ctx.lineWidth = S * 0.028;
    for (let x = -S; x < S * 2; x += S * 0.105) {
      ctx.beginPath();
      ctx.moveTo(x, S);
      ctx.lineTo(x + S, 0);
      ctx.stroke();
    }
    ctx.restore();
    glow(ctx, S * 0.022, S * 0.03);
    path(ctx, hexPts(m, R * 0.95), true);
    ctx.stroke();
  },

  teambase(ctx, S) {
    const m = S / 2;
    const g = ctx.createRadialGradient(m, m, 0, m, m, S * 0.42);
    g.addColorStop(0, 'rgba(255,255,255,0.10)');
    g.addColorStop(0.7, 'rgba(255,255,255,0.20)');
    g.addColorStop(1, 'rgba(255,255,255,0.42)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(m, m, S * 0.42, 0, TAU);
    ctx.fill();
    ctx.lineCap = 'butt';
    ctx.strokeStyle = 'rgba(0,0,0,0.55)';
    ctx.lineWidth = S * 0.062;
    ring(ctx, m, S * 0.425);
    ctx.strokeStyle = 'white';
    ctx.lineWidth = S * 0.036;
    for (let i = 0; i < 4; i++) {
      ctx.beginPath();
      ctx.arc(m, m, S * 0.425, (i / 4) * TAU + 0.13, ((i + 1) / 4) * TAU - 0.13);
      ctx.stroke();
      const a = (i / 4) * TAU;
      ctx.save();
      ctx.translate(m + Math.cos(a) * S * 0.425, m + Math.sin(a) * S * 0.425);
      ctx.rotate(a);
      path(ctx, [[-S * 0.035, 0], [0, -S * 0.03], [S * 0.045, 0], [0, S * 0.03]], true);
      ctx.fillStyle = 'white';
      ctx.fill();
      ctx.restore();
    }
  },

  tree(ctx, S) {
    const r = rng(41);
    glow(ctx, 1, S * 0.03);
    const leaves = [];
    const grow = (x, y, a, len, w, d) => {
      const x1 = x + Math.cos(a) * len;
      const y1 = y + Math.sin(a) * len;
      ctx.lineWidth = w;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x + Math.cos(a + 0.25) * len * 0.5, y + Math.sin(a + 0.25) * len * 0.5, x1, y1);
      ctx.stroke();
      if (d === 0) return leaves.push([x1, y1]);
      const n = d > 3 ? 3 : 2;
      for (let i = 0; i < n; i++) grow(x1, y1, a + ((i + 0.5) / n - 0.5) * 1.5 + (r() - 0.5) * 0.3, len * (0.66 + r() * 0.16), w * 0.62, d - 1);
      if (d < 3) leaves.push([x1, y1]);
    };
    grow(S * 0.5, S * 0.97, -Math.PI / 2, S * 0.24, S * 0.05, 5);
    for (const k of [-1, 1]) {
      ctx.lineWidth = S * 0.022;
      ctx.beginPath();
      ctx.moveTo(S * 0.5, S * 0.86);
      ctx.quadraticCurveTo(S * (0.5 + 0.05 * k), S * 0.96, S * (0.5 + 0.2 * k), S * 0.975);
      ctx.stroke();
    }
    ctx.shadowBlur = S * 0.02;
    for (const [x, y] of leaves) {
      ctx.globalAlpha = 0.35 + r() * 0.5;
      ctx.beginPath();
      ctx.ellipse(x + (r() - 0.5) * S * 0.03, y, S * (0.012 + r() * 0.012), S * 0.008, r() * 3, 0, TAU);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    const g = ctx.createRadialGradient(S * 0.5, S * 0.4, 0, S * 0.5, S * 0.4, S * 0.42);
    g.addColorStop(0, 'rgba(255,255,255,0.35)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.shadowBlur = 0;
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, S, S * 0.85);
  },

  // coloured, drawn with alpha: a cluster of three crystals standing on the bottom edge
  ice(ctx, S) {
    const spike = (x, w, h, lean) => {
      const base = S * 0.96;
      const tip = [S * (x + lean), S * (0.96 - h)];
      const L = [S * (x - w), base];
      const M = [S * (x + w * 0.15), base];
      const R = [S * (x + w), base];
      const shoulderL = [S * (x - w * 0.95 + lean * 0.5), S * (0.96 - h * 0.55)];
      const shoulderM = [S * (x + w * 0.2 + lean * 0.5), S * (0.96 - h * 0.6)];
      const shoulderR = [S * (x + w * 0.9 + lean * 0.5), S * (0.96 - h * 0.5)];
      const face = (pts, c0, c1) => {
        const g = ctx.createLinearGradient(0, tip[1], 0, base);
        g.addColorStop(0, c0);
        g.addColorStop(1, c1);
        path(ctx, pts, true);
        ctx.fillStyle = g;
        ctx.fill();
      };
      face([L, shoulderL, tip, shoulderM, M], 'rgba(245,253,255,0.98)', 'rgba(120,196,240,0.86)');
      face([M, shoulderM, tip, shoulderR, R], 'rgba(170,226,255,0.95)', 'rgba(44,96,180,0.86)');
      ctx.strokeStyle = 'rgba(255,255,255,0.9)';
      ctx.lineWidth = S * 0.007;
      path(ctx, [shoulderL, tip, shoulderM, M]);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(12,28,70,0.75)';
      ctx.lineWidth = S * 0.012;
      path(ctx, [L, shoulderL, tip, shoulderR, R]);
      ctx.stroke();
    };
    spike(0.24, 0.09, 0.45, -0.1);
    spike(0.77, 0.085, 0.4, 0.1);
    spike(0.5, 0.13, 0.86, 0.02);
  },

  gust(ctx, S) {
    const r = rng(9);
    const y0 = S / 2;
    ctx.save();
    path(ctx, [[0, y0], [S, S * 0.02], [S, S * 0.98]], true);
    ctx.clip();
    const g = ctx.createLinearGradient(0, 0, S, 0);
    g.addColorStop(0, 'rgba(255,255,255,0.55)');
    g.addColorStop(0.7, 'rgba(255,255,255,0.18)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, S, S);
    for (let i = 0; i < 34; i++) {
      const a = (r() - 0.5) * 0.86;
      const s = S * (0.1 + r() * 0.5);
      const l = S * (0.15 + r() * 0.3);
      glow(ctx, S * (0.004 + r() * 0.01), S * 0.012, 0.3 + r() * 0.55);
      ctx.beginPath();
      ctx.moveTo(s * Math.cos(a), y0 + s * Math.sin(a));
      ctx.quadraticCurveTo((s + l * 0.5) * Math.cos(a + 0.05), y0 + (s + l * 0.5) * Math.sin(a + 0.05), (s + l) * Math.cos(a), y0 + (s + l) * Math.sin(a));
      ctx.stroke();
    }
    ctx.restore();
    ctx.globalCompositeOperation = 'destination-in';
    const e = ctx.createLinearGradient(0, 0, S, 0);
    e.addColorStop(0, 'rgba(255,255,255,0.2)');
    e.addColorStop(0.15, 'rgba(255,255,255,1)');
    e.addColorStop(0.75, 'rgba(255,255,255,0.8)');
    e.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = e;
    ctx.fillRect(0, 0, S, S);
    ctx.globalCompositeOperation = 'source-over';
  },

  warhammer(ctx, S) {
    glow(ctx, S * 0.012, S * 0.04, 0.95);
    const g = ctx.createLinearGradient(0, 0, 0, S);
    g.addColorStop(0, 'rgba(255,255,255,0)');
    g.addColorStop(0.5, 'rgba(255,255,255,0.7)');
    g.addColorStop(1, 'rgba(255,255,255,0.95)');
    ctx.fillStyle = g;
    ctx.fillRect(S * 0.475, S * 0.04, S * 0.05, S * 0.62);
    path(ctx, [[0.24, 0.62], [0.76, 0.62], [0.8, 0.68], [0.8, 0.88], [0.74, 0.95], [0.26, 0.95], [0.2, 0.88], [0.2, 0.68]].map(([x, y]) => [x * S, y * S]), true);
    ctx.fill();
    ctx.stroke();
    ctx.globalCompositeOperation = 'destination-out';
    ctx.shadowBlur = 0;
    ctx.strokeStyle = 'rgba(0,0,0,0.7)';
    ctx.lineWidth = S * 0.02;
    path(ctx, [[0.5, 0.68], [0.5, 0.9]].map(([x, y]) => [x * S, y * S]));
    ctx.stroke();
    path(ctx, [[0.42, 0.7], [0.5, 0.78], [0.58, 0.7]].map(([x, y]) => [x * S, y * S]));
    ctx.stroke();
    ctx.globalCompositeOperation = 'source-over';
  },

  crown(ctx, S) {
    glow(ctx, S * 0.02, S * 0.05);
    path(ctx, [[0.16, 0.72], [0.1, 0.34], [0.3, 0.52], [0.36, 0.22], [0.46, 0.46], [0.5, 0.12], [0.54, 0.46], [0.64, 0.22], [0.7, 0.52], [0.9, 0.34], [0.84, 0.72]].map(([x, y]) => [x * S, y * S]), true);
    ctx.globalAlpha = 0.5;
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.stroke();
    ctx.fillRect(S * 0.16, S * 0.76, S * 0.68, S * 0.05);
  },

  wings(ctx, S) {
    const m = S / 2;
    glow(ctx, S * 0.006, S * 0.03, 0.9);
    for (const k of [-1, 1]) {
      for (let i = 0; i < 9; i++) {
        const a = -Math.PI / 2 + k * (0.35 + i * 0.17);
        const l = S * (0.46 - i * 0.026);
        const x0 = m + k * S * 0.03;
        const y0 = S * (0.62 + i * 0.008);
        const x1 = x0 + Math.cos(a) * l;
        const y1 = y0 + Math.sin(a) * l;
        ctx.globalAlpha = 0.75 - i * 0.05;
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.quadraticCurveTo((x0 + x1) / 2 - Math.sin(a) * S * 0.05 * k, (y0 + y1) / 2 + Math.cos(a) * S * 0.05 * k - S * 0.05, x1, y1);
        ctx.quadraticCurveTo((x0 + x1) / 2 + Math.sin(a) * S * 0.04 * k, (y0 + y1) / 2 + S * 0.02, x0, y0);
        ctx.fill();
      }
    }
    ctx.globalAlpha = 1;
  },
};
