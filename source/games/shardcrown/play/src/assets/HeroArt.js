import { FACTIONS, COST_COLORS } from '../data/heroes.js';

/**
 * Canvas character art for Phase 1 placeholders: small, outlined "miniature" heroes
 * with a per-hero look (build, skin, hair, headgear, outfit, weapon). Drawn in
 * figure space: feet centred at (0, 0), +x is the facing direction, -y is up,
 * 1 unit = 1 layout pixel of a 256 x 256 frame (128 px per metre).
 *
 * The same drawing feeds sprite-sheet frames and shop portraits, so a hero looks
 * the same everywhere. Blender renders replace all of this through the manifest.
 */
const TAU = Math.PI * 2;
export const OUTLINE = '#1a1220';

export function shade(hex, amt) {
  const n = parseInt(hex.slice(1), 16);
  const f = (c) => Math.max(0, Math.min(255, Math.round(amt >= 0 ? c + (255 - c) * amt : c * (1 + amt))));
  return `rgb(${f((n >> 16) & 255)},${f((n >> 8) & 255)},${f(n & 255)})`;
}

export function hexA(hex, a) {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
}

const BUILDS = {
  normal: { legH: 22, legW: 10, hip: 8, torsoW: 44, torsoH: 40, headR: 27, neck: 3 },
  stout: { legH: 14, legW: 12, hip: 10, torsoW: 54, torsoH: 36, headR: 28, neck: 0 },
  slim: { legH: 27, legW: 8, hip: 7, torsoW: 36, torsoH: 40, headR: 26, neck: 3 },
  brute: { legH: 22, legW: 13, hip: 11, torsoW: 62, torsoH: 46, headR: 25, neck: 0 },
  robe: { legH: 0, legW: 0, hip: 0, torsoW: 48, torsoH: 66, headR: 27, neck: 2, robe: true },
  hunched: { legH: 18, legW: 9, hip: 7, torsoW: 40, torsoH: 34, headR: 24, neck: 0, hunch: 0.32 },
  treant: { legH: 18, legW: 16, hip: 12, torsoW: 64, torsoH: 70, headR: 0, neck: 0, treant: true },
};

/** Per-hero looks. Heroes without an entry get one built from faction and class. */
const LOOKS = {
  brannoc: {
    build: 'stout', skin: '#eab58f', hair: '#c4582b', beard: 'full', brows: true, nose: true,
    head: 'hornhelm', helm: '#a7b0bb', tunic: '#c8662d', trim: '#8c96a3', belt: '#5a3a22', boots: '#4a3022', pads: '#a7b0bb',
  },
  lysa: {
    build: 'slim', skin: '#f3d2b3', hair: '#f1d17a', hairStyle: 'long', ears: 'elf', head: 'circlet', band: '#86d96f',
    tunic: '#3d9a56', trim: '#e2cf92', belt: '#6a4a2c', boots: '#4b3a26', cape: '#23603a', quiver: true,
  },
  kael: {
    build: 'normal', skin: '#d6a07c', hair: '#3e2a20', head: 'hood', hood: '#2d548f', scarf: '#9a3a2e',
    tunic: '#d4a23e', trim: '#2d548f', belt: '#5e3e26', boots: '#3a2c22', cape: '#24467a', quiver: true,
  },
  grokka: {
    build: 'brute', skin: '#86a86b', hair: '#2a1c2c', hairStyle: 'mohawk', tusks: true, brows: true, bareChest: true,
    sash: '#8a55d6', tunic: '#86a86b', trim: '#5b3a85', belt: '#5b3a85', boots: '#3b2b2b', pads: '#4a4256', spikes: true,
  },
  oldbark: { build: 'treant', bark: '#7a5537', leaves: '#57c46f', glowEyes: '#d8ff8a', moss: '#8acb5c' },
  dagna: {
    build: 'stout', skin: '#efc3a0', hair: '#e2722f', hairStyle: 'braids', head: 'runeband', band: '#ffb347', glowBand: true,
    tunic: '#b8562a', apron: '#6b4328', trim: '#e0b04a', belt: '#4a2e1c', boots: '#3d2a1e',
  },
  vexmora: {
    build: 'robe', skin: '#c7b5e6', hair: '#22152f', hairStyle: 'long', head: 'horns', horn: '#2e2140', glowEyes: '#f0d2ff',
    tunic: '#5b2d91', trim: '#c48bff', belt: '#2a1640', orb: '#c48bff', slimRobe: true,
  },
  maelis: {
    build: 'robe', skin: '#ecc8a8', hair: '#e9e9f0', beard: 'long', brows: true, head: 'wizhat', hat: '#7e869b', band: '#e0b04a',
    tunic: '#8a92a8', trim: '#e0b04a', belt: '#5a4a2a', crystal: '#9fd2ff',
  },
  husk: {
    build: 'hunched', skin: '#a3ad8c', hair: '#3a3446', hairStyle: 'bald', stitches: true, glowEyes: '#c6ff9a', tunic: '#4b3e57', trim: '#6b5a7a',
    belt: '#3a2f44', boots: '#3a3446', rags: true,
  },
};

const CLASS_HEAD = { vanguard: 'helm', ranger: 'hood', arcanist: 'wizhat', berserker: 'none', mystic: 'hood', shade: 'hood' };

export function lookFor(def) {
  const base = LOOKS[def.id];
  if (base) return base;
  const f = FACTIONS[def.faction] || FACTIONS.umbral;
  const cls = def.classes[0] || 'vanguard';
  const head = CLASS_HEAD[cls] || 'none';
  return {
    build: def.scale > 1.15 ? 'brute' : 'normal', skin: '#e0b08a', hair: '#3a2a20', head, helm: '#a7b0bb', hood: f.dark, hat: f.dark, band: f.color,
    tunic: f.color, trim: shade(f.color, -0.45), belt: '#4a3022', boots: '#3a2a20', cape: f.dark, quiver: cls === 'ranger',
  };
}

/** Pixel height of the figure above its feet (for HP bar placement). */
export function figureTop(def) {
  const L = lookFor(def);
  const B = BUILDS[L.build] || BUILDS.normal;
  if (B.treant) return 158;
  const headCy = B.legH + B.torsoH + B.neck + B.headR * 0.8;
  const extra = L.head === 'wizhat' ? 40 : L.head === 'hornhelm' || L.head === 'horns' ? 14 : L.hairStyle === 'mohawk' ? 12 : L.head === 'hood' ? 6 : 2;
  return Math.round(headCy + B.headR + extra);
}

// ------------------------------------------------------------------ drawing helpers

function grad(ctx, c, x0, y0, x1, y1, hi = 0.22, lo = -0.32) {
  const g = ctx.createLinearGradient(x0, y0, x1, y1);
  g.addColorStop(0, shade(c, hi));
  g.addColorStop(1, shade(c, lo));
  return g;
}

function paint(ctx, fill, stroke = true) {
  ctx.fillStyle = fill;
  ctx.fill();
  if (stroke) ctx.stroke();
}

function rrect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function ellipse(ctx, x, y, rx, ry, rot = 0) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rot, 0, TAU);
}

// ------------------------------------------------------------------ weapons (hand space: grip at origin, weapon points to -y)

function drawWeapon(ctx, weapon, L, t = 0) {
  const wood = '#7a5232';
  const steel = '#cfd6df';
  ctx.save();
  switch (weapon) {
    case 'axe':
    case 'greataxe': {
      const k = weapon === 'greataxe' ? 1.35 : 1;
      rrect(ctx, -3, -44 * k, 6, 54 * k, 3);
      paint(ctx, grad(ctx, wood, -3, 0, 3, 0));
      for (const side of weapon === 'greataxe' ? [1, -1] : [1]) {
        ctx.beginPath();
        ctx.moveTo(2 * side, -42 * k);
        ctx.quadraticCurveTo(28 * side * k, -50 * k, 26 * side * k, -22 * k);
        ctx.quadraticCurveTo(14 * side * k, -27 * k, 2 * side, -24 * k);
        ctx.closePath();
        paint(ctx, grad(ctx, steel, 0, -50 * k, 20 * side, -20 * k, 0.4, -0.35));
      }
      break;
    }
    case 'bow':
    case 'longbow': {
      const h = weapon === 'longbow' ? 50 : 40;
      ctx.lineWidth = 6.5;
      ctx.strokeStyle = OUTLINE;
      ctx.beginPath();
      ctx.moveTo(-4, -h);
      ctx.quadraticCurveTo(18, 0, -4, h);
      ctx.stroke();
      ctx.lineWidth = 3.5;
      ctx.strokeStyle = weapon === 'longbow' ? '#c79a4a' : '#9b6b3a';
      ctx.stroke();
      ctx.lineWidth = 1.3;
      ctx.strokeStyle = '#f4ecd8';
      ctx.beginPath();
      ctx.moveTo(-4, -h);
      ctx.lineTo(-4 - t * 10, 0);
      ctx.lineTo(-4, h);
      ctx.stroke();
      break;
    }
    case 'staff': {
      rrect(ctx, -3, -78, 6, 96, 3);
      paint(ctx, grad(ctx, '#8a6a44', -3, 0, 3, 0));
      ctx.beginPath();
      ctx.moveTo(-9, -78);
      ctx.quadraticCurveTo(0, -70, 9, -78);
      ctx.quadraticCurveTo(10, -92, 0, -96);
      ctx.quadraticCurveTo(-10, -92, -9, -78);
      paint(ctx, '#c9a24a');
      const c = L.crystal || '#9fd2ff';
      const g = ctx.createRadialGradient(0, -86, 1, 0, -86, 22);
      g.addColorStop(0, 'rgba(255,255,255,0.95)');
      g.addColorStop(0.3, hexA(c, 0.6));
      g.addColorStop(1, hexA(c, 0));
      ctx.fillStyle = g;
      ctx.fillRect(-24, -110, 48, 48);
      ellipse(ctx, 0, -86, 6, 9);
      paint(ctx, grad(ctx, c, -6, -95, 6, -77, 0.6, -0.1));
      break;
    }
    case 'orb': {
      const c = L.orb || '#c48bff';
      const g = ctx.createRadialGradient(0, -24, 2, 0, -24, 26);
      g.addColorStop(0, 'rgba(255,255,255,0.9)');
      g.addColorStop(0.35, hexA(c, 0.55));
      g.addColorStop(1, hexA(c, 0));
      ctx.fillStyle = g;
      ctx.fillRect(-28, -52, 56, 56);
      ellipse(ctx, 0, -24, 10, 10);
      paint(ctx, grad(ctx, c, -8, -34, 8, -14, 0.55, -0.35));
      ctx.fillStyle = 'rgba(255,255,255,0.8)';
      ellipse(ctx, -3, -28, 3, 2);
      ctx.fill();
      break;
    }
    case 'hammer':
    case 'anvil': {
      rrect(ctx, -3, -40, 6, 50, 3);
      paint(ctx, grad(ctx, wood, -3, 0, 3, 0));
      rrect(ctx, -15, -52, 30, 18, 4);
      paint(ctx, grad(ctx, '#9aa3ad', -15, -52, 15, -34, 0.35, -0.35));
      if (L.glowBand) {
        ctx.fillStyle = '#ffcf6a';
        ctx.fillRect(-2, -48, 4, 10);
        ctx.fillRect(-7, -45, 14, 3);
      }
      break;
    }
    case 'branch':
      break; // the treant's arm is the weapon
    case 'claws':
      ctx.lineWidth = 2.5;
      ctx.strokeStyle = '#e6e0cf';
      for (const a of [-0.5, 0, 0.5]) {
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(Math.sin(a) * 6 + 4, -7, Math.sin(a) * 10 + 7, -12);
        ctx.stroke();
      }
      break;
    case 'sword':
    case 'greatsword': {
      const len = weapon === 'greatsword' ? 64 : 48;
      ctx.beginPath();
      ctx.moveTo(-4, -6);
      ctx.lineTo(-4, -len);
      ctx.lineTo(0, -len - 8);
      ctx.lineTo(4, -len);
      ctx.lineTo(4, -6);
      ctx.closePath();
      paint(ctx, grad(ctx, steel, -4, 0, 4, 0, 0.5, -0.3));
      rrect(ctx, -11, -8, 22, 5, 2);
      paint(ctx, '#c9a24a');
      rrect(ctx, -2.5, -3, 5, 12, 2);
      paint(ctx, '#5a3a22');
      break;
    }
    case 'daggers':
      for (const [x, r] of [[0, 0.2], [-8, -0.3]]) {
        ctx.save();
        ctx.translate(x, 0);
        ctx.rotate(r);
        ctx.beginPath();
        ctx.moveTo(-3, -4);
        ctx.lineTo(0, -26);
        ctx.lineTo(3, -4);
        ctx.closePath();
        paint(ctx, steel);
        ctx.restore();
      }
      break;
    case 'pike':
    case 'scythe': {
      rrect(ctx, -2.5, -84, 5, 104, 2);
      paint(ctx, grad(ctx, wood, -3, 0, 3, 0));
      ctx.beginPath();
      if (weapon === 'pike') {
        ctx.moveTo(-6, -84);
        ctx.lineTo(0, -104);
        ctx.lineTo(6, -84);
      } else {
        ctx.moveTo(0, -84);
        ctx.quadraticCurveTo(-32, -88, -38, -62);
        ctx.quadraticCurveTo(-22, -76, 0, -74);
      }
      ctx.closePath();
      paint(ctx, steel);
      break;
    }
    default:
      ellipse(ctx, 0, 0, 7, 7);
      paint(ctx, L.skin || '#e0b08a');
  }
  ctx.restore();
}

// ------------------------------------------------------------------ head

function drawHead(ctx, L, B, cx, cy) {
  const R = B.headR;
  const skin = L.skin;
  // long hair behind the head
  if (L.hairStyle === 'long') {
    ctx.beginPath();
    ctx.moveTo(cx - R * 0.95, cy - R * 0.2);
    ctx.quadraticCurveTo(cx - R * 1.25, cy + R * 1.1, cx - R * 0.2, cy + R * 1.35);
    ctx.lineTo(cx + R * 0.35, cy + R * 0.6);
    ctx.lineTo(cx + R * 0.6, cy - R * 0.4);
    ctx.closePath();
    paint(ctx, grad(ctx, L.hair, cx - R, cy - R, cx + R, cy + R));
  }
  if (L.hairStyle === 'braids') {
    for (const dx of [-0.85, 0.55]) {
      rrect(ctx, cx + R * dx - 5, cy + R * 0.2, 10, R * 1.05, 5);
      paint(ctx, grad(ctx, L.hair, cx + R * dx - 5, 0, cx + R * dx + 5, 0));
    }
  }
  // horns (behind the head)
  if (L.head === 'horns') {
    for (const s of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(cx + s * R * 0.35, cy - R * 0.75);
      ctx.quadraticCurveTo(cx + s * R * 1.25, cy - R * 1.25, cx + s * R * 1.0, cy - R * 1.65);
      ctx.quadraticCurveTo(cx + s * R * 0.95, cy - R * 1.1, cx + s * R * 0.65, cy - R * 0.55);
      ctx.closePath();
      paint(ctx, grad(ctx, L.horn, cx, cy - R * 1.6, cx + s * R, cy - R * 0.6, 0.35, -0.3));
    }
  }
  // ear (the far ear shows behind on the left)
  if (L.ears === 'elf') {
    ctx.beginPath();
    ctx.moveTo(cx - R * 0.75, cy - R * 0.05);
    ctx.lineTo(cx - R * 1.45, cy - R * 0.55);
    ctx.lineTo(cx - R * 0.7, cy + R * 0.35);
    ctx.closePath();
    paint(ctx, shade(skin, -0.08));
  }
  // face
  ellipse(ctx, cx, cy, R, R * 0.96);
  paint(ctx, grad(ctx, skin, cx - R * 0.6, cy - R, cx + R * 0.7, cy + R, 0.16, -0.22));
  // cheek blush
  ctx.fillStyle = 'rgba(230,90,80,0.22)';
  ellipse(ctx, cx + R * 0.55, cy + R * 0.28, R * 0.18, R * 0.11);
  ctx.fill();

  // beard
  if (L.beard) {
    const long = L.beard === 'long';
    ctx.beginPath();
    ctx.moveTo(cx - R * 0.6, cy + R * 0.05);
    ctx.quadraticCurveTo(cx - R * 0.85, cy + R * (long ? 1.9 : 1.35), cx + R * 0.15, cy + R * (long ? 2.05 : 1.45));
    ctx.quadraticCurveTo(cx + R * 1.0, cy + R * (long ? 1.7 : 1.15), cx + R * 0.95, cy + R * 0.15);
    ctx.quadraticCurveTo(cx + R * 0.45, cy + R * 0.55, cx - R * 0.6, cy + R * 0.05);
    paint(ctx, grad(ctx, L.hair, cx - R, cy, cx + R, cy + R * 1.8, 0.25, -0.3));
    // mouth gap
    ctx.fillStyle = shade(L.hair, -0.5);
    ellipse(ctx, cx + R * 0.5, cy + R * 0.48, R * 0.16, R * 0.06);
    ctx.fill();
  }

  // eyes
  const ey = cy - R * 0.02;
  const eyes = [cx + R * 0.18, cx + R * 0.66];
  for (const ex of eyes) {
    if (L.glowEyes) {
      ctx.fillStyle = hexA(L.glowEyes, 0.45);
      ellipse(ctx, ex, ey, R * 0.2, R * 0.17);
      ctx.fill();
      ctx.fillStyle = L.glowEyes;
      ellipse(ctx, ex, ey, R * 0.11, R * 0.08);
      ctx.fill();
    } else {
      ctx.fillStyle = OUTLINE;
      ellipse(ctx, ex, ey, R * 0.1, R * 0.15);
      ctx.fill();
      ctx.fillStyle = '#fff';
      ellipse(ctx, ex + R * 0.03, ey - R * 0.06, R * 0.04, R * 0.05);
      ctx.fill();
    }
  }
  if (L.brows) {
    ctx.lineWidth = 3;
    ctx.strokeStyle = shade(L.hair, -0.35);
    ctx.beginPath();
    ctx.moveTo(eyes[0] - R * 0.14, ey - R * 0.3);
    ctx.lineTo(eyes[0] + R * 0.12, ey - R * 0.2);
    ctx.moveTo(eyes[1] - R * 0.12, ey - R * 0.2);
    ctx.lineTo(eyes[1] + R * 0.14, ey - R * 0.3);
    ctx.stroke();
    ctx.lineWidth = 3;
    ctx.strokeStyle = OUTLINE;
  }
  if (L.nose) {
    ellipse(ctx, cx + R * 0.55, cy + R * 0.2, R * 0.17, R * 0.14);
    paint(ctx, shade(skin, -0.06));
  }
  if (L.tusks) {
    for (const tx of [cx + R * 0.25, cx + R * 0.7]) {
      ctx.beginPath();
      ctx.moveTo(tx - 3, cy + R * 0.5);
      ctx.lineTo(tx, cy + R * 0.2);
      ctx.lineTo(tx + 3, cy + R * 0.5);
      ctx.closePath();
      paint(ctx, '#f1ead2');
    }
  }
  if (!L.beard && !L.tusks && !L.scarf) {
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx + R * 0.45, cy + R * 0.38, R * 0.12, 0.2, Math.PI - 0.2);
    ctx.stroke();
    ctx.lineWidth = 3;
  }
  if (L.scarf) {
    ctx.beginPath();
    ctx.moveTo(cx - R * 0.7, cy + R * 0.25);
    ctx.quadraticCurveTo(cx + R * 0.2, cy + R * 0.45, cx + R * 1.0, cy + R * 0.25);
    ctx.lineTo(cx + R * 0.85, cy + R * 0.85);
    ctx.quadraticCurveTo(cx, cy + R * 1.05, cx - R * 0.75, cy + R * 0.8);
    ctx.closePath();
    paint(ctx, grad(ctx, L.scarf, cx - R, cy, cx + R, cy + R));
  }

  // hair on top
  if (L.hairStyle === 'mohawk') {
    ctx.beginPath();
    ctx.moveTo(cx - R * 0.55, cy - R * 0.7);
    for (let i = 0; i <= 4; i++) {
      const a = -2.4 + (i / 4) * 1.6;
      ctx.lineTo(cx + Math.cos(a) * R * 1.45, cy + Math.sin(a) * R * 1.45);
      ctx.lineTo(cx + Math.cos(a + 0.2) * R * 0.95, cy + Math.sin(a + 0.2) * R * 0.95);
    }
    ctx.closePath();
    paint(ctx, grad(ctx, L.hair, cx, cy - R * 1.5, cx, cy - R * 0.6, 0.3, -0.2));
  } else if (L.hairStyle === 'ragged') {
    ctx.beginPath();
    ctx.moveTo(cx - R, cy);
    for (let i = 0; i <= 6; i++) {
      const a = Math.PI + (i / 6) * Math.PI;
      const rr = i % 2 ? R * 1.12 : R * 0.9;
      ctx.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr);
    }
    ctx.closePath();
    paint(ctx, grad(ctx, L.hair, cx, cy - R, cx, cy));
  } else if (L.hairStyle === 'bald') {
    if (L.stitches) {
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(cx - R * 0.7, cy - R * 0.62);
      ctx.quadraticCurveTo(cx, cy - R * 0.95, cx + R * 0.45, cy - R * 0.75);
      for (let i = 0; i < 4; i++) {
        const x = cx - R * 0.55 + i * R * 0.3;
        const y = cy - R * 0.78 - Math.sin((i / 3) * Math.PI) * R * 0.08;
        ctx.moveTo(x - 2, y - 5);
        ctx.lineTo(x + 2, y + 5);
      }
      ctx.stroke();
      ctx.lineWidth = 3;
    }
  } else if (L.head !== 'hood' && L.head !== 'hornhelm' && L.head !== 'wizhat' && L.head !== 'helm') {
    // fringe
    ctx.beginPath();
    ctx.moveTo(cx - R * 1.0, cy + R * 0.05);
    ctx.quadraticCurveTo(cx - R * 1.05, cy - R * 1.15, cx + R * 0.1, cy - R * 1.02);
    ctx.quadraticCurveTo(cx + R * 0.95, cy - R * 0.95, cx + R * 1.0, cy - R * 0.25);
    ctx.quadraticCurveTo(cx + R * 0.55, cy - R * 0.55, cx + R * 0.15, cy - R * 0.38);
    ctx.quadraticCurveTo(cx - R * 0.35, cy - R * 0.6, cx - R * 0.55, cy - R * 0.2);
    ctx.quadraticCurveTo(cx - R * 0.7, cy - R * 0.05, cx - R * 1.0, cy + R * 0.05);
    paint(ctx, grad(ctx, L.hair, cx - R, cy - R, cx + R, cy, 0.3, -0.25));
  }

  // headgear
  switch (L.head) {
    case 'hornhelm':
    case 'helm': {
      for (const s of L.head === 'hornhelm' ? [-1, 1] : []) {
        ctx.beginPath();
        ctx.moveTo(cx + s * R * 0.7, cy - R * 0.55);
        ctx.quadraticCurveTo(cx + s * R * 1.55, cy - R * 0.75, cx + s * R * 1.45, cy - R * 1.5);
        ctx.quadraticCurveTo(cx + s * R * 1.2, cy - R * 0.95, cx + s * R * 0.75, cy - R * 0.95);
        ctx.closePath();
        paint(ctx, grad(ctx, '#efe6cf', cx, cy - R * 1.5, cx + s * R, cy - R * 0.6, 0.3, -0.3));
      }
      ctx.beginPath();
      ctx.moveTo(cx - R * 1.04, cy - R * 0.12);
      ctx.quadraticCurveTo(cx - R * 1.05, cy - R * 1.22, cx, cy - R * 1.2);
      ctx.quadraticCurveTo(cx + R * 1.05, cy - R * 1.22, cx + R * 1.04, cy - R * 0.12);
      ctx.closePath();
      paint(ctx, grad(ctx, L.helm, cx - R, cy - R * 1.2, cx + R, cy, 0.45, -0.35));
      rrect(ctx, cx - R * 1.08, cy - R * 0.28, R * 2.16, R * 0.3, 3);
      paint(ctx, grad(ctx, '#c9a24a', 0, cy - R * 0.3, 0, cy, 0.3, -0.3));
      rrect(ctx, cx + R * 0.32, cy - R * 0.22, R * 0.16, R * 0.62, 2);
      paint(ctx, shade(L.helm, -0.15));
      break;
    }
    case 'hood': {
      ctx.beginPath();
      ctx.moveTo(cx - R * 1.15, cy + R * 0.75);
      ctx.quadraticCurveTo(cx - R * 1.35, cy - R * 1.2, cx - R * 0.1, cy - R * 1.32);
      ctx.quadraticCurveTo(cx + R * 0.95, cy - R * 1.25, cx + R * 1.12, cy - R * 0.2);
      ctx.quadraticCurveTo(cx + R * 0.7, cy - R * 0.75, cx + R * 0.05, cy - R * 0.7);
      ctx.quadraticCurveTo(cx - R * 0.55, cy - R * 0.5, cx - R * 0.62, cy + R * 0.4);
      ctx.closePath();
      paint(ctx, grad(ctx, L.hood, cx - R, cy - R, cx + R, cy + R, 0.25, -0.35));
      break;
    }
    case 'wizhat': {
      ctx.beginPath();
      ctx.ellipse(cx, cy - R * 0.72, R * 1.45, R * 0.34, -0.08, 0, TAU);
      paint(ctx, grad(ctx, L.hat, cx - R, cy - R, cx + R, cy - R * 0.4, 0.2, -0.35));
      ctx.beginPath();
      ctx.moveTo(cx - R * 0.82, cy - R * 0.82);
      ctx.quadraticCurveTo(cx - R * 0.4, cy - R * 1.9, cx - R * 0.55, cy - R * 2.65);
      ctx.quadraticCurveTo(cx + R * 0.3, cy - R * 2.1, cx + R * 0.82, cy - R * 0.86);
      ctx.closePath();
      paint(ctx, grad(ctx, L.hat, cx - R, cy - R * 2.5, cx + R, cy - R, 0.25, -0.35));
      ctx.beginPath();
      ctx.moveTo(cx - R * 0.8, cy - R * 0.9);
      ctx.quadraticCurveTo(cx, cy - R * 1.12, cx + R * 0.8, cy - R * 0.92);
      ctx.lineTo(cx + R * 0.74, cy - R * 1.12);
      ctx.quadraticCurveTo(cx, cy - R * 1.32, cx - R * 0.74, cy - R * 1.1);
      ctx.closePath();
      paint(ctx, L.band);
      break;
    }
    case 'circlet':
    case 'runeband': {
      ctx.lineWidth = 5;
      ctx.strokeStyle = OUTLINE;
      ctx.beginPath();
      ctx.ellipse(cx, cy - R * 0.45, R * 0.98, R * 0.3, 0, Math.PI * 1.02, Math.PI * 1.98);
      ctx.stroke();
      ctx.lineWidth = 3;
      ctx.strokeStyle = L.band;
      ctx.stroke();
      ctx.strokeStyle = OUTLINE;
      if (L.head === 'runeband') {
        const g = ctx.createRadialGradient(cx + R * 0.35, cy - R * 0.72, 0, cx + R * 0.35, cy - R * 0.72, R * 0.5);
        g.addColorStop(0, 'rgba(255,230,160,0.9)');
        g.addColorStop(1, 'rgba(255,180,70,0)');
        ctx.fillStyle = g;
        ctx.fillRect(cx - R, cy - R * 1.3, R * 2, R);
      }
      ellipse(ctx, cx + R * 0.35, cy - R * 0.72, R * 0.13, R * 0.13);
      paint(ctx, L.head === 'runeband' ? '#fff2c4' : '#c8ffa0');
      break;
    }
    default:
  }
}

// ------------------------------------------------------------------ treant

function drawTreant(ctx, L, pose) {
  const bark = L.bark;
  // legs (roots)
  for (const [x, ph] of [[-14, 0], [14, Math.PI]]) {
    const lift = pose.step ? Math.max(0, Math.sin(pose.step + ph)) * 6 : 0;
    ctx.beginPath();
    ctx.moveTo(x - 10, -20 - lift);
    ctx.lineTo(x - 13, -lift);
    ctx.lineTo(x + 13, -lift);
    ctx.lineTo(x + 9, -20 - lift);
    ctx.closePath();
    paint(ctx, grad(ctx, bark, x - 12, 0, x + 12, 0, 0.1, -0.4));
  }
  // back arm branch
  ctx.save();
  ctx.translate(-26, -72);
  ctx.rotate(0.5 - (pose.swing || 0) * 0.3);
  rrect(ctx, -6, 0, 12, 44, 6);
  paint(ctx, grad(ctx, bark, -6, 0, 6, 0, 0, -0.45));
  ctx.restore();
  // trunk
  ctx.beginPath();
  ctx.moveTo(-26, -16);
  ctx.quadraticCurveTo(-36, -70, -24, -118);
  ctx.quadraticCurveTo(0, -132, 26, -118);
  ctx.quadraticCurveTo(36, -70, 26, -16);
  ctx.closePath();
  paint(ctx, grad(ctx, bark, -30, -120, 30, -10, 0.2, -0.38));
  // bark grain
  ctx.lineWidth = 2;
  ctx.strokeStyle = shade(bark, -0.45);
  for (const x of [-16, -4, 10]) {
    ctx.beginPath();
    ctx.moveTo(x, -24);
    ctx.quadraticCurveTo(x - 4, -55, x + 2, -86);
    ctx.stroke();
  }
  ctx.lineWidth = 3;
  ctx.strokeStyle = OUTLINE;
  // moss patches
  ctx.fillStyle = L.moss;
  ellipse(ctx, -18, -38, 8, 5);
  ctx.fill();
  ellipse(ctx, 16, -60, 6, 4);
  ctx.fill();
  // face hollow + eyes
  ellipse(ctx, 6, -94, 22, 12);
  paint(ctx, shade(bark, -0.55), false);
  for (const ex of [-4, 16]) {
    ctx.fillStyle = hexA(L.glowEyes, 0.4);
    ellipse(ctx, ex, -95, 7, 6);
    ctx.fill();
    ctx.fillStyle = L.glowEyes;
    ellipse(ctx, ex, -95, 3.5, 3);
    ctx.fill();
  }
  // leafy crown
  const blobs = [[-22, -126, 20], [0, -142, 24], [24, -128, 20], [-10, -120, 16], [14, -116, 16]];
  for (const [x, y, r] of blobs) {
    ellipse(ctx, x, y, r, r * 0.86);
    paint(ctx, grad(ctx, L.leaves, x - r, y - r, x + r, y + r, 0.25, -0.35));
  }
  ctx.fillStyle = '#ff8fb5';
  for (const [x, y] of [[-6, -146], [20, -134], [-26, -128]]) {
    ellipse(ctx, x, y, 3, 3);
    ctx.fill();
  }
  // front arm branch (weapon)
  ctx.save();
  ctx.translate(26, -78);
  ctx.rotate(-0.7 + (pose.swing || 0));
  ctx.beginPath();
  ctx.moveTo(-7, 0);
  ctx.lineTo(-6, 50);
  ctx.lineTo(-14, 64);
  ctx.lineTo(-2, 58);
  ctx.lineTo(2, 68);
  ctx.lineTo(6, 54);
  ctx.lineTo(8, 0);
  ctx.closePath();
  paint(ctx, grad(ctx, bark, -8, 0, 8, 0, 0.2, -0.4));
  ellipse(ctx, 10, 18, 8, 6);
  paint(ctx, L.leaves);
  ctx.restore();
}

// ------------------------------------------------------------------ figure

/**
 * Draw a hero in figure space. pose: { dx, dy, rot, sx, sy, swing, step, draw, alpha }.
 */
export function drawFigure(ctx, def, pose = {}) {
  const L = lookFor(def);
  const B = BUILDS[L.build] || BUILDS.normal;
  ctx.save();
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  ctx.lineWidth = 3;
  ctx.strokeStyle = OUTLINE;
  ctx.translate(pose.dx || 0, pose.dy || 0);
  ctx.rotate(pose.rot || 0);
  ctx.scale(pose.sx || 1, pose.sy || 1);
  if (B.treant) {
    drawTreant(ctx, L, pose);
    ctx.restore();
    return;
  }
  const legH = B.legH;
  const shoulderY = -(legH + B.torsoH);
  const hunch = B.hunch || 0;
  const headCx = hunch * 30;
  const headCy = shoulderY - B.neck - B.headR * 0.8 + hunch * 14;
  const tw = B.torsoW;

  // cape
  if (L.cape) {
    const sway = Math.sin((pose.step || 0) + 1) * 4;
    ctx.beginPath();
    ctx.moveTo(-tw * 0.42, shoulderY + 4);
    ctx.quadraticCurveTo(-tw * 0.75 - sway, shoulderY + B.torsoH * 0.6, -tw * 0.6 - sway * 1.5, -4);
    ctx.lineTo(tw * 0.05, -legH * 0.6);
    ctx.lineTo(tw * 0.2, shoulderY + 6);
    ctx.closePath();
    paint(ctx, grad(ctx, L.cape, -tw, shoulderY, tw * 0.2, 0, 0.1, -0.45));
  }
  // quiver
  if (L.quiver) {
    ctx.save();
    ctx.translate(-tw * 0.42, shoulderY + 12);
    ctx.rotate(-0.45);
    rrect(ctx, -6, -14, 12, 34, 4);
    paint(ctx, grad(ctx, '#7a4f2e', -6, 0, 6, 0));
    ctx.fillStyle = '#f1ead2';
    for (const x of [-3, 1, 4]) {
      ctx.beginPath();
      ctx.moveTo(x, -14);
      ctx.lineTo(x - 2, -22);
      ctx.lineTo(x + 2, -22);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }
  // back arm
  ctx.save();
  ctx.translate(-tw * 0.32 + headCx * 0.3, shoulderY + 8);
  ctx.rotate(0.35 - (pose.swing || 0) * 0.25);
  rrect(ctx, -6, -2, 12, 26, 6);
  paint(ctx, shade(L.bareChest ? L.skin : L.tunic, -0.3));
  ctx.restore();

  // legs
  if (!B.robe) {
    for (const [side, ph] of [[-1, 0], [1, Math.PI]]) {
      const lift = pose.step != null ? Math.max(0, Math.sin(pose.step + ph)) * 7 : 0;
      const fwd = pose.step != null ? Math.cos(pose.step + ph) * 4 : 0;
      const x = side * B.hip + fwd;
      rrect(ctx, x - B.legW / 2, -legH - 4 - lift, B.legW, legH + 2, B.legW * 0.4);
      paint(ctx, shade(L.belt || '#4a3022', -0.1));
      // boot
      ctx.beginPath();
      ctx.moveTo(x - B.legW / 2 - 1, -legH * 0.42 - lift);
      ctx.lineTo(x - B.legW / 2 - 1, -lift);
      ctx.lineTo(x + B.legW / 2 + 6, -lift);
      ctx.quadraticCurveTo(x + B.legW / 2 + 6, -legH * 0.35 - lift, x + B.legW / 2, -legH * 0.42 - lift);
      ctx.closePath();
      paint(ctx, grad(ctx, L.boots || '#3a2a20', x - 6, -legH, x + 6, 0, 0.2, -0.3));
    }
  }

  // torso / robe
  ctx.save();
  ctx.translate(0, -legH);
  ctx.rotate(hunch * 0.5);
  ctx.translate(0, legH);
  ctx.beginPath();
  if (B.robe) {
    const bw = tw * (L.slimRobe ? 0.62 : 0.74);
    ctx.moveTo(-tw * 0.42, shoulderY + 6);
    ctx.quadraticCurveTo(-tw * 0.48, shoulderY - 2, -tw * 0.2, shoulderY - 2);
    ctx.lineTo(tw * 0.2, shoulderY - 2);
    ctx.quadraticCurveTo(tw * 0.48, shoulderY - 2, tw * 0.42, shoulderY + 6);
    ctx.lineTo(bw, -2);
    ctx.quadraticCurveTo(0, 4, -bw, -2);
    ctx.closePath();
    paint(ctx, grad(ctx, L.tunic, -tw * 0.6, shoulderY, tw * 0.6, 0, 0.2, -0.35));
    // hem + centre trim
    ctx.beginPath();
    ctx.moveTo(-bw + 2, -6);
    ctx.quadraticCurveTo(0, 0, bw - 2, -6);
    ctx.lineWidth = 5;
    ctx.strokeStyle = L.trim;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(4, shoulderY + 4);
    ctx.lineTo(6, -4);
    ctx.stroke();
    ctx.lineWidth = 3;
    ctx.strokeStyle = OUTLINE;
    // sleeve hint and belt
    rrect(ctx, -tw * 0.42, shoulderY + B.torsoH * 0.34, tw * 0.84, 7, 3);
    paint(ctx, L.belt);
  } else {
    const top = shoulderY;
    const bot = -legH + 2;
    ctx.moveTo(-tw * 0.5, top + 10);
    ctx.quadraticCurveTo(-tw * 0.5, top - 2, -tw * 0.25, top - 2);
    ctx.lineTo(tw * 0.25, top - 2);
    ctx.quadraticCurveTo(tw * 0.5, top - 2, tw * 0.5, top + 10);
    ctx.lineTo(tw * 0.44, bot);
    ctx.lineTo(-tw * 0.44, bot);
    ctx.closePath();
    paint(ctx, grad(ctx, L.tunic, -tw * 0.5, top, tw * 0.5, bot, 0.2, -0.32));
    if (L.bareChest) {
      // pecs + a faction sash
      ctx.lineWidth = 2;
      ctx.strokeStyle = shade(L.skin, -0.35);
      ctx.beginPath();
      ctx.moveTo(-tw * 0.05, top + 10);
      ctx.quadraticCurveTo(-tw * 0.2, top + 20, -tw * 0.32, top + 12);
      ctx.moveTo(tw * 0.08, top + 10);
      ctx.quadraticCurveTo(tw * 0.22, top + 20, tw * 0.34, top + 12);
      ctx.stroke();
      ctx.lineWidth = 3;
      ctx.strokeStyle = OUTLINE;
      ctx.beginPath();
      ctx.moveTo(-tw * 0.48, top + 2);
      ctx.lineTo(-tw * 0.32, top - 2);
      ctx.lineTo(tw * 0.46, bot - 4);
      ctx.lineTo(tw * 0.3, bot);
      ctx.closePath();
      paint(ctx, grad(ctx, L.sash, 0, top, 0, bot, 0.2, -0.3));
    } else {
      // collar trim and a centre stripe
      ctx.beginPath();
      ctx.moveTo(-tw * 0.2, top - 1);
      ctx.lineTo(0, top + 10);
      ctx.lineTo(tw * 0.2, top - 1);
      ctx.lineWidth = 4;
      ctx.strokeStyle = L.trim;
      ctx.stroke();
      ctx.lineWidth = 3;
      ctx.strokeStyle = OUTLINE;
    }
    if (L.apron) {
      ctx.beginPath();
      ctx.moveTo(-tw * 0.28, top + 12);
      ctx.lineTo(tw * 0.32, top + 12);
      ctx.lineTo(tw * 0.38, bot + 10);
      ctx.lineTo(-tw * 0.34, bot + 10);
      ctx.closePath();
      paint(ctx, grad(ctx, L.apron, 0, top, 0, bot, 0.15, -0.3));
    }
    if (L.rags) {
      ctx.beginPath();
      ctx.moveTo(-tw * 0.44, bot - 2);
      for (let i = 0; i <= 6; i++) ctx.lineTo(-tw * 0.44 + (i / 6) * tw * 0.88, bot + (i % 2 ? 10 : 2));
      ctx.lineTo(tw * 0.44, bot - 2);
      ctx.closePath();
      paint(ctx, shade(L.tunic, -0.2));
    }
    // belt
    rrect(ctx, -tw * 0.47, bot - 9, tw * 0.94, 9, 3);
    paint(ctx, L.belt);
    rrect(ctx, tw * 0.05, bot - 10, 9, 11, 2);
    paint(ctx, '#d9b45a');
  }
  // shoulder pads
  if (L.pads) {
    for (const s of [-1, 1]) {
      ellipse(ctx, s * tw * 0.44, shoulderY + 6, tw * 0.2, tw * 0.13);
      paint(ctx, grad(ctx, L.pads, s * tw * 0.3, shoulderY - 4, s * tw * 0.6, shoulderY + 14, 0.4, -0.35));
      if (L.spikes) {
        ctx.beginPath();
        ctx.moveTo(s * tw * 0.36, shoulderY);
        ctx.lineTo(s * tw * 0.5, shoulderY - 16);
        ctx.lineTo(s * tw * 0.52, shoulderY + 1);
        ctx.closePath();
        paint(ctx, '#e8e2d0');
      }
    }
  }
  ctx.restore();

  // head
  ctx.save();
  ctx.translate(0, pose.headBob || 0);
  drawHead(ctx, L, B, headCx, headCy);
  ctx.restore();

  // front arm + weapon
  const ranged = def.weapon === 'bow' || def.weapon === 'longbow';
  const caster = def.weapon === 'staff' || def.weapon === 'orb';
  const armBase = ranged ? -1.35 : caster ? -0.55 : -0.5;
  const armLen = B.legH > 20 ? 26 : 22;
  ctx.save();
  ctx.translate(tw * 0.34 + headCx * 0.4, shoulderY + 9);
  ctx.rotate(armBase + (pose.swing || 0));
  rrect(ctx, -6, -4, 12, armLen + 6, 6);
  paint(ctx, grad(ctx, L.bareChest ? L.skin : L.tunic, -6, 0, 6, 0, 0.15, -0.3));
  ctx.translate(0, armLen);
  ctx.rotate(-armBase);
  if (def.weapon !== 'claws') drawWeapon(ctx, def.weapon, L, pose.draw || 0);
  ellipse(ctx, 0, 0, 6.5, 6.5);
  paint(ctx, grad(ctx, L.skin, -6, -6, 6, 6));
  if (def.weapon === 'claws') drawWeapon(ctx, def.weapon, L);
  ctx.restore();

  ctx.restore();
}

/** Bust portrait: the same figure, zoomed on head and shoulders, on a faction backdrop. */
export function drawPortrait(ctx, def, size) {
  const f = FACTIONS[def.faction] || FACTIONS.umbral;
  const g = ctx.createRadialGradient(size * 0.45, size * 0.35, size * 0.1, size * 0.5, size * 0.5, size * 0.8);
  g.addColorStop(0, shade(f.color, 0.15));
  g.addColorStop(0.55, shade(f.color, -0.35));
  g.addColorStop(1, f.dark);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  // soft rays
  ctx.save();
  ctx.globalAlpha = 0.1;
  ctx.fillStyle = '#fff';
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * TAU;
    ctx.beginPath();
    ctx.moveTo(size * 0.5, size * 0.35);
    ctx.lineTo(size * 0.5 + Math.cos(a) * size, size * 0.35 + Math.sin(a) * size);
    ctx.lineTo(size * 0.5 + Math.cos(a + 0.22) * size, size * 0.35 + Math.sin(a + 0.22) * size);
    ctx.fill();
  }
  ctx.restore();
  const top = figureTop(def);
  const k = (size / 128) * (def.summon ? 1.25 : 1.05) * Math.min(1.25, 150 / top);
  ctx.save();
  // put the head near the upper third, crop the legs
  ctx.translate(size * 0.48, size * 0.12 + top * k);
  ctx.scale(k, k);
  drawFigure(ctx, def, { swing: 0.15 });
  ctx.restore();
  // vignette and cost frame
  const v = ctx.createLinearGradient(0, size * 0.6, 0, size);
  v.addColorStop(0, 'rgba(0,0,0,0)');
  v.addColorStop(1, 'rgba(0,0,0,0.45)');
  ctx.fillStyle = v;
  ctx.fillRect(0, 0, size, size);
  const lw = Math.max(3, size * 0.045);
  ctx.strokeStyle = COST_COLORS[def.cost] || '#888';
  ctx.lineWidth = lw;
  ctx.strokeRect(lw / 2, lw / 2, size - lw, size - lw);
}
