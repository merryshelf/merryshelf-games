import { OathbondDetector } from './OathbondDetector.js';
import { OathbondDirector } from './OathbondDirector.js';

/** Attach the Oathbond system (detection + execution) to a CombatSim. */
export function attachOathbonds(sim, opts = {}) {
  const director = new OathbondDirector(sim);
  const detector = new OathbondDetector(sim, opts);
  return { director, detector };
}

export { OathbondDetector, OathbondDirector };
export { BOND_RULES, bondTethers, linkedBonds } from './rules.js';
