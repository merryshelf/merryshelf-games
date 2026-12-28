import { FACTIONS } from '../data/heroes.js';
import { drawFigure, drawPortrait, figureTop, hexA } from './HeroArt.js';

/**
 * Canvas-generated placeholder art (Phase 1). Produces sprite sheets with exactly
 * the layout a Blender render would have, so the rest of the engine cannot tell
 * the difference. The characters themselves are drawn by HeroArt.js.
 */
const TAU = Math.PI * 2;
/** Figures are drawn 1.18x their figure-space size inside a 256 px frame. */
const FIG = 1.18;

/** Height in frame pixels, above the feet, where the HP bar should sit. */
export function barHeightPx(def) {
  return figureTop(def) * FIG + 16;
}

/** One sprite frame: optional glow and flash ring, the figure, and a weapon smear. */
function drawFrame(ctx, def, pose, opts) {
  const fac = FACTIONS[def.faction] || FACTIONS.umbral;
  const top = figureTop(def) * FIG;
  ctx.save();
  ctx.translate(opts.ax, opts.ay);
  if (opts.mirror) ctx.scale(-1, 1);
  ctx.globalAlpha = pose.alpha ?? 1;
  if (pose.glow) {
    const cy = -top * 0.5;
    const g = ctx.createRadialGradient(0, cy, 4, 0, cy, top * 0.72);
    g.addColorStop(0, `rgba(255,255,255,${0.5 * pose.glow})`);
    g.addColorStop(0.35, hexA(fac.color, 0.42 * pose.glow));
    g.addColorStop(1, hexA(fac.color, 0));
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, cy, top * 0.72, 0, TAU);
    ctx.fill();
  }
  if (pose.flashRing) {
    ctx.strokeStyle = hexA('#ffffff', 0.8 * pose.flashRing);
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(0, -2, 46 + 30 * (1 - pose.flashRing), 13 + 9 * (1 - pose.flashRing), 0, 0, TAU);
    ctx.stroke();
  }
  ctx.save();
  ctx.scale(FIG, FIG);
  drawFigure(ctx, def, pose);
  ctx.restore();
  if (pose.smear) {
    ctx.strokeStyle = `rgba(255,255,255,${0.85 * pose.smear})`;
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(14, -top * 0.62, top * 0.42, -1.2, 0.6);
    ctx.stroke();
  }
  ctx.restore();
}

/** Pose for animation `name`, frame i of n. */
function poseFor(name, i, n, def) {
  const t = n > 1 ? i / n : 0;
  const ranged = def.stats.range > 1;
  switch (name) {
    case 'idle':
      return { dy: Math.sin(t * TAU) * 1.5, sy: 1 + Math.sin(t * TAU) * 0.015, swing: Math.sin(t * TAU) * 0.05, headBob: Math.sin(t * TAU + 0.6) * 1.2 };
    case 'walk':
      return { step: t * TAU, dy: -Math.abs(Math.sin(t * TAU)) * 6, rot: Math.sin(t * TAU) * 0.05, swing: Math.sin(t * TAU) * 0.22 };
    case 'attack': {
      // 0-3 wind up, 4 strike, 5-7 recover
      if (i < 4) {
        const k = i / 3;
        return { rot: -0.1 * k, dx: -4 * k, swing: ranged ? -0.1 * k : -1.0 * k, sx: 1 - 0.03 * k, draw: ranged ? k : 0 };
      }
      if (i === 4) return { rot: ranged ? 0.04 : 0.16, dx: ranged ? 3 : 10, swing: ranged ? 0.1 : 1.4, smear: ranged ? 0 : 1, flashRing: ranged ? 0.6 : 0 };
      const k = (i - 4) / 3;
      return { rot: 0.16 * (1 - k), dx: (ranged ? 3 : 10) * (1 - k), swing: (ranged ? 0.1 : 1.2) * (1 - k), smear: i === 5 && !ranged ? 0.4 : 0 };
    }
    case 'skill': {
      const k = Math.sin(Math.min(1, i / 6) * Math.PI * 0.5);
      if (i < 6) return { dy: -10 * k, glow: k * 0.8, swing: -0.6 * k, sy: 1 + 0.04 * k };
      if (i === 6) return { dy: -12, glow: 1.2, swing: 1.0, flashRing: 1, smear: 0.6 };
      const r = (i - 6) / (n - 6);
      return { dy: -12 * (1 - r), glow: 1.0 * (1 - r), swing: 1.0 * (1 - r), flashRing: Math.max(0, 0.7 - r) };
    }
    case 'death': {
      const k = Math.min(1, i / (n - 3));
      return { rot: 1.35 * k * k, dx: 22 * k, dy: 8 * k, alpha: 1 - 0.75 * k, sy: 1 - 0.1 * k };
    }
    case 'combo_skyfall_heave': {
      if (i < 6) {
        const k = i / 5;
        return { dy: 8 * k, sy: 1 - 0.12 * k, sx: 1 + 0.08 * k, rot: -0.12 * k, swing: -1.6 * k, glow: 0.3 * k };
      }
      const k = (i - 6) / (n - 7 || 1);
      return { dy: -12 * (1 - k), sy: 1.1 - 0.1 * k, rot: 0.2 * (1 - k), swing: 1.8 * (1 - k * 0.6), smear: i === 6 ? 1 : 0, flashRing: i === 6 ? 1 : 0, glow: 0.5 * (1 - k) };
    }
    case 'combo_skyfall_aim':
      return { rot: -0.35 + Math.sin(t * TAU) * 0.05, swing: -0.5, glow: 0.4 + (i === 4 ? 0.6 : 0), flashRing: i === 4 ? 0.8 : 0 };
    case 'combo_starfall_channel':
      return { dy: -14 + Math.sin(t * TAU) * 4, glow: 0.7 + 0.3 * Math.sin(t * TAU * 2), swing: -0.9, flashRing: i === 6 ? 1 : 0 };
    default:
      return {};
  }
}

export class PlaceholderFactory {
  /**
   * Build a sprite sheet canvas for `def` with the given (normalised) animation layout.
   * Returns { canvas, cols, rows }.
   */
  static sheet(def, layout, { mirror = false, res = 1 } = {}) {
    const { frameWidth: fw, frameHeight: fh, anchor, animations } = layout;
    const rows = Math.max(...Object.values(animations).map((a) => a.row)) + 1;
    const cols = Math.max(...Object.values(animations).map((a) => a.frames));
    const canvas = document.createElement('canvas');
    // res < 1 draws the same layout at lower resolution (placeholders do not need full-size frames)
    canvas.width = Math.round(cols * fw * res);
    canvas.height = Math.round(rows * fh * res);
    const ctx = canvas.getContext('2d');
    ctx.scale(res, res);
    for (const [name, a] of Object.entries(animations)) {
      for (let i = 0; i < a.frames; i++) {
        ctx.save();
        ctx.beginPath();
        ctx.rect(i * fw, a.row * fh, fw, fh);
        ctx.clip();
        drawFrame(ctx, def, poseFor(name, i, a.frames, def), { ax: i * fw + (mirror ? fw - anchor[0] : anchor[0]), ay: a.row * fh + anchor[1], mirror });
        ctx.restore();
      }
    }
    return { canvas, cols, rows, res };
  }

  /** Square portrait used by the shop, trait panel and Oathbond banner. */
  static portrait(def, size = 128) {
    const c = document.createElement('canvas');
    c.width = c.height = size;
    drawPortrait(c.getContext('2d'), def, size);
    return c;
  }

  /** Small procedural textures for VFX: glow, spark, ring, smoke, arrow, star, rune, shadow. */
  static vfx(name, size = 128) {
    const c = document.createElement('canvas');
    c.width = c.height = size;
    const ctx = c.getContext('2d');
    const m = size / 2;
    switch (name) {
      case 'glow': {
        const g = ctx.createRadialGradient(m, m, 0, m, m, m);
        g.addColorStop(0, 'rgba(255,255,255,1)');
        g.addColorStop(0.25, 'rgba(255,255,255,0.6)');
        g.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, size, size);
        break;
      }
      case 'spark': {
        const g = ctx.createRadialGradient(m, m, 0, m, m, m * 0.5);
        g.addColorStop(0, 'rgba(255,255,255,1)');
        g.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, size, size);
        ctx.fillStyle = 'rgba(255,255,255,0.9)';
        for (const [w, h] of [
          [m * 0.08, m],
          [m, m * 0.08],
        ]) {
          ctx.beginPath();
          ctx.ellipse(m, m, w, h, 0, 0, TAU);
          ctx.fill();
        }
        break;
      }
      case 'smoke': {
        for (let i = 0; i < 14; i++) {
          const a = (i / 14) * TAU;
          const r = m * (0.25 + 0.15 * Math.sin(i * 2.3));
          const x = m + Math.cos(a) * m * 0.28;
          const y = m + Math.sin(a) * m * 0.28;
          const g = ctx.createRadialGradient(x, y, 0, x, y, r);
          g.addColorStop(0, 'rgba(255,255,255,0.25)');
          g.addColorStop(1, 'rgba(255,255,255,0)');
          ctx.fillStyle = g;
          ctx.fillRect(0, 0, size, size);
        }
        break;
      }
      case 'ring': {
        ctx.strokeStyle = 'rgba(255,255,255,1)';
        ctx.lineWidth = size * 0.06;
        ctx.shadowColor = 'white';
        ctx.shadowBlur = size * 0.08;
        ctx.beginPath();
        ctx.arc(m, m, m * 0.82, 0, TAU);
        ctx.stroke();
        break;
      }
      case 'rune': {
        ctx.strokeStyle = 'rgba(255,255,255,1)';
        ctx.lineWidth = size * 0.025;
        ctx.beginPath();
        ctx.arc(m, m, m * 0.9, 0, TAU);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(m, m, m * 0.7, 0, TAU);
        ctx.stroke();
        for (let i = 0; i < 6; i++) {
          const a = (i / 6) * TAU;
          ctx.beginPath();
          ctx.moveTo(m + Math.cos(a) * m * 0.7, m + Math.sin(a) * m * 0.7);
          ctx.lineTo(m + Math.cos(a + 2.1) * m * 0.7, m + Math.sin(a + 2.1) * m * 0.7);
          ctx.stroke();
        }
        ctx.font = `${Math.round(size * 0.1)}px serif`;
        ctx.fillStyle = 'white';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        const glyphs = 'ᚠᚢᚦᚨᚱᚲᚷᚹᚺᚾᛁᛃ';
        for (let i = 0; i < 12; i++) {
          const a = (i / 12) * TAU;
          ctx.fillText(glyphs[i], m + Math.cos(a) * m * 0.8, m + Math.sin(a) * m * 0.8);
        }
        break;
      }
      case 'star': {
        ctx.translate(m, m);
        const g = ctx.createRadialGradient(0, 0, 0, 0, 0, m);
        g.addColorStop(0, 'rgba(255,255,255,1)');
        g.addColorStop(0.2, 'rgba(255,255,255,0.5)');
        g.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = g;
        ctx.fillRect(-m, -m, size, size);
        ctx.fillStyle = 'white';
        for (let i = 0; i < 4; i++) {
          ctx.rotate(Math.PI / 2);
          ctx.beginPath();
          ctx.moveTo(0, -m * 0.95);
          ctx.lineTo(m * 0.07, 0);
          ctx.lineTo(-m * 0.07, 0);
          ctx.fill();
        }
        break;
      }
      case 'arrow': {
        // horizontal arrow pointing +x
        ctx.strokeStyle = 'rgba(255,255,255,0.95)';
        ctx.lineWidth = size * 0.05;
        ctx.beginPath();
        ctx.moveTo(size * 0.1, m);
        ctx.lineTo(size * 0.82, m);
        ctx.stroke();
        ctx.fillStyle = 'white';
        ctx.beginPath();
        ctx.moveTo(size * 0.98, m);
        ctx.lineTo(size * 0.78, m - size * 0.09);
        ctx.lineTo(size * 0.78, m + size * 0.09);
        ctx.fill();
        ctx.fillRect(size * 0.08, m - size * 0.07, size * 0.1, size * 0.04);
        ctx.fillRect(size * 0.08, m + size * 0.03, size * 0.1, size * 0.04);
        break;
      }
      case 'shadow': {
        const g = ctx.createRadialGradient(m, m, 0, m, m, m);
        g.addColorStop(0, 'rgba(0,0,0,0.55)');
        g.addColorStop(0.6, 'rgba(0,0,0,0.3)');
        g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, size, size);
        break;
      }
      case 'hex': {
        ctx.strokeStyle = 'white';
        ctx.lineWidth = size * 0.05;
        ctx.shadowColor = 'white';
        ctx.shadowBlur = size * 0.06;
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
          const a = (i / 6) * TAU + Math.PI / 6;
          const x = m + Math.cos(a) * m * 0.86;
          const y = m + Math.sin(a) * m * 0.86;
          if (i) ctx.lineTo(x, y);
          else ctx.moveTo(x, y);
        }
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = 'rgba(255,255,255,0.18)';
        ctx.fill();
        break;
      }
      default:
        ctx.fillStyle = 'white';
        ctx.fillRect(0, 0, size, size);
    }
    return c;
  }
}
