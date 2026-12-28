import { OATHBONDS } from '../data/oathbonds.js';
import { RULES } from '../data/rules.js';
import { BOND_RULES, linkedBonds } from './rules.js';

/**
 * Listens to the simulation bus and decides WHEN an Oathbond fires. It never
 * executes one: it only marks the cancellable `skill:willCast` intent with
 * `replacedBy` and a context, which the skill system hands to the Director.
 */
export class OathbondDetector {
  constructor(sim, { phase = RULES.phase } = {}) {
    this.sim = sim;
    this.cooldownUntil = new Map();
    this.linked = {
      A: linkedBonds(sim.units.filter((u) => u.team === 'A'), phase).map((b) => b.id),
      B: linkedBonds(sim.units.filter((u) => u.team === 'B'), phase).map((b) => b.id),
    };
    this._off = [
      sim.bus.on('skill:willCast', (intent) => this.onWillCast(intent), { priority: 100 }),
      sim.bus.on('status:add', (evt) => this.onStatusAdd(evt)),
      sim.bus.on('battle:start', () => {
        for (const team of ['A', 'B']) {
          for (const id of this.linked[team]) {
            sim.bus.emit('oathbond:linked', { bond: OATHBONDS[id], team });
            if (BOND_RULES[id].onBattleStart) BOND_RULES[id].onBattleStart(sim, team, OATHBONDS[id]);
          }
        }
      }),
    ];
  }

  onWillCast(intent) {
    if (intent.replacedBy) return;
    const caster = intent.caster;
    for (const id of this.linked[caster.team]) {
      const bond = OATHBONDS[id];
      if (bond.initiator !== caster.heroId) continue;
      const cdKey = `${caster.team}:${id}`;
      if ((this.cooldownUntil.get(cdKey) || 0) > this.sim.time) continue;
      const ctx = BOND_RULES[id].canTrigger(this.sim, caster, bond);
      if (!ctx) continue;
      intent.replacedBy = id;
      intent.context = ctx;
      if (bond.cooldown) this.cooldownUntil.set(cdKey, this.sim.time + bond.cooldown * this.sim.shards.bondCooldown(caster.team));
      return;
    }
  }

  onStatusAdd(evt) {
    const team = evt.status.source ? evt.status.source.team : null;
    if (!team) return;
    for (const id of this.linked[team]) {
      const rule = BOND_RULES[id];
      if (rule.onStatusAdd) rule.onStatusAdd(this.sim, evt, OATHBONDS[id]);
    }
  }

  dispose() {
    for (const off of this._off) off();
  }
}
