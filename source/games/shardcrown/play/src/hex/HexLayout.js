import { offsetToAxial, axialToOffset, round, key } from './Hex.js';

/**
 * Board layout: axial <-> world conversion for a cols x rows odd-r rectangle,
 * centred on the world origin (where the Blender camera's optical axis points).
 *
 * Three.js world: X right, Y up, Z toward the camera. Row 0 is nearest the camera
 * (the player's back line); rows 0..3 belong to the player, rows 4..7 to the enemy.
 *
 *   x = sqrt(3) * R * (q + r/2) - x0
 *   z = z0 - 1.5 * R * r
 */
export class HexLayout {
  constructor({ radius = 1, cols = 7, rows = 8 } = {}) {
    this.R = radius;
    this.cols = cols;
    this.rows = rows;
    this.w = Math.sqrt(3) * radius; // flat-to-flat width
    this.x0 = (this.w * (cols - 1 + 0.5)) / 2;
    this.z0 = (1.5 * radius * (rows - 1)) / 2;
    this.playerRows = rows / 2; // rows [0, playerRows) belong to team A
    this._all = [];
    for (let row = 0; row < rows; row++) for (let col = 0; col < cols; col++) this._all.push(offsetToAxial(col, row));
  }

  toWorld(h) {
    return { x: this.w * (h.q + h.r / 2) - this.x0, z: this.z0 - 1.5 * this.R * h.r };
  }

  fromWorld(x, z) {
    const r = (this.z0 - z) / (1.5 * this.R);
    const q = (x + this.x0) / this.w - r / 2;
    return round(q, r);
  }

  inBounds(h) {
    const { col, row } = axialToOffset(h);
    return col >= 0 && col < this.cols && row >= 0 && row < this.rows;
  }

  all() {
    return this._all;
  }

  row(h) {
    return h.r;
  }

  col(h) {
    return axialToOffset(h).col;
  }

  /** 'A' (player, near camera) or 'B' (enemy). */
  sideOf(h) {
    return h.r < this.playerRows ? 'A' : 'B';
  }

  /** Mirror a hex to the opposite half (used to deploy enemy formations authored from their own view). */
  mirror(h) {
    const { col, row } = axialToOffset(h);
    return offsetToAxial(this.cols - 1 - col, this.rows - 1 - row);
  }

  fromOffset(col, row) {
    return offsetToAxial(col, row);
  }

  key(h) {
    return key(h);
  }

  /** Bench slot i (0..size-1): a row of pads in front of the player's back line. */
  benchWorld(i, size = 8) {
    const spacing = 1.58;
    return { x: (i - (size - 1) / 2) * spacing, z: this.z0 + 2.15 * this.R };
  }

  /** Index of the bench slot nearest to world (x, z), or -1 if farther than `maxDist`. */
  benchSlotAt(x, z, size = 8, maxDist = 0.85) {
    let best = -1;
    let bd = maxDist;
    for (let i = 0; i < size; i++) {
      const p = this.benchWorld(i, size);
      const d = Math.hypot(p.x - x, p.z - z);
      if (d < bd) {
        bd = d;
        best = i;
      }
    }
    return best;
  }
}
