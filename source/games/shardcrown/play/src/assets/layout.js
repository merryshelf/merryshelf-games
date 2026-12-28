/**
 * Default sprite-sheet layout shared by Canvas placeholders and the manifest
 * defaults. Blender renders should follow it (one row per animation), but any
 * entry in assets/manifest.json can override rows, frame counts, fps and events.
 * The Blender heroes do: 11-frame attacks and 14-frame skills with a `wind` frame (the full
 * wind-up, held until the strike), plus a `hurt` row.
 */
export const DEFAULT_FRAME = { frameWidth: 256, frameHeight: 256, anchor: [128, 224], fps: 12, facing: 'right' };

export const STANDARD_ANIMATIONS = {
  idle: { row: 0, frames: 8, fps: 10, loop: true },
  walk: { row: 1, frames: 8, fps: 12, loop: true },
  attack: { row: 2, frames: 8, fps: 12, events: { hit: 4 } },
  skill: { row: 3, frames: 12, fps: 12, events: { cast: 6 } },
  death: { row: 4, frames: 10, fps: 12, holdLast: true },
};

/** Extra rows for Oathbond animations, plus which cue drives them (reserved combo fields). */
export const COMBO_ROWS = {
  brannoc: {
    animations: { combo_skyfall_heave: { row: 5, frames: 10, fps: 12, events: { grab: 2, release: 6 } } },
    comboCues: { 'skyfall.heave': { anim: 'combo_skyfall_heave', syncEvent: 'release', vfxFrames: { dust_burst: 6 } } },
  },
  lysa: {
    animations: { combo_skyfall_aim: { row: 5, frames: 8, fps: 12, loop: true, events: { loose: 4 } } },
    comboCues: {
      'skyfall.launch': { anim: 'combo_skyfall_aim' },
      'skyfall.wave': { anim: 'combo_skyfall_aim', syncEvent: 'loose' },
    },
  },
  maelis: {
    animations: { combo_starfall_channel: { row: 5, frames: 12, fps: 12, loop: true, events: { call: 6 } } },
    comboCues: { 'starfall.levitate': { anim: 'combo_starfall_channel' } },
  },
};

/** Animation fallback chain used when a sheet lacks an animation. */
export function fallbackAnim(name, anims) {
  if (anims[name]) return name;
  if (name.startsWith('combo_')) return anims.skill ? 'skill' : fallbackAnim('skill', anims);
  const chain = { skill: 'attack', attack: 'idle', walk: 'idle', death: 'idle', hurt: 'idle' };
  return chain[name] && anims[chain[name]] ? chain[name] : chain[name] ? fallbackAnim(chain[name], anims) : 'idle';
}
