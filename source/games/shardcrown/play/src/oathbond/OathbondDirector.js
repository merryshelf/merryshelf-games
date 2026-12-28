import { OATHBONDS } from '../data/oathbonds.js';
import { SCRIPTS } from './scripts/index.js';

/**
 * EXECUTES Oathbonds. Each bond is a generator script run on the simulation's
 * scheduler (sim time, deterministic). Scripts change state through the sim API and
 * publish `cue` events for the render layer; they never touch rendering directly.
 */
export class OathbondDirector {
  constructor(sim) {
    this.sim = sim;
    this.active = [];
    this.history = [];
    sim.oathbonds = this;
  }

  start(bondId, initiator, intent) {
    const sim = this.sim;
    const bond = OATHBONDS[bondId];
    const script = SCRIPTS[bondId];
    if (!bond || !script) return false;
    const ctx = { bond, initiator, team: initiator.team, ...(intent.context || {}) };
    const members = [initiator, ctx.partner, ...(ctx.extra || [])].filter(Boolean);
    const record = { bondId, team: initiator.team, time: sim.time, initiator };
    this.history.push(record);
    sim.bus.emit('oathbond:trigger', { bond, team: initiator.team, initiator, members, context: ctx });
    const task = sim.run(script(sim, ctx), {
      owner: initiator,
      kind: 'oathbond',
      onDone: (cancelled) => {
        this.active = this.active.filter((t) => t !== task);
        sim.bus.emit('oathbond:end', { bond, team: initiator.team, cancelled });
      },
    });
    if (!task.done) this.active.push(task);
    return true;
  }
}
