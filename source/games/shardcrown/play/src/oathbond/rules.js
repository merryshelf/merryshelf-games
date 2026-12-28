import { distance } from '../hex/Hex.js';
import { OATHBONDS, requiredMembers } from '../data/oathbonds.js';

/**
 * Oathbond DETECTION rules — pure predicates over unit-like objects
 * ({ heroId, hex, team, alive?, star? }). The prep screen and the simulation call
 * the same functions, so the tethers shown during prep always match what fires in combat.
 *
 * Each rule may implement:
 *   pairs(units)                       -> [{ a, b, armed, reason }] for tethers
 *   canTrigger(sim, caster, bond)      -> context object or null (intercepts caster's cast)
 *   onStatusAdd(sim, evt, bond)        -> arming side effects (e.g. Starfall's Sigil)
 *   onBattleStart(sim, team, bond)     -> once, when the battle opens with the bond linked
 */
function nearestOf(units, from, heroId) {
  let best = null;
  let bd = Infinity;
  for (const u of units) {
    if (u.heroId !== heroId || u === from || u.alive === false || !u.hex) continue;
    const d = distance(u.hex, from.hex);
    if (d < bd || (d === bd && best && u.star > best.star)) {
      best = u;
      bd = d;
    }
  }
  return best ? { unit: best, dist: bd } : null;
}

function rangedPairs(units, bond, from, to, name) {
  const out = [];
  for (const a of units.filter((u) => u.heroId === from && u.hex)) {
    const n = nearestOf(units, a, to);
    if (!n) continue;
    const armed = n.dist <= bond.maxDistance;
    out.push({ bond, a, b: n.unit, armed, reason: armed ? $t('In range') : $t('{0} is {1} hexes away (max {2})', $t(name), n.dist, bond.maxDistance) });
  }
  return out;
}

function partnerInRange(sim, caster, heroId, max) {
  return sim
    .alliesOf(caster.team)
    .filter((u) => u.heroId === heroId && !u.performing && !u.airborne && distance(u.hex, caster.hex) <= max)
    .sort((x, y) => distance(x.hex, caster.hex) - distance(y.hex, caster.hex) || y.star - x.star)[0] || null;
}

export const BOND_RULES = {
  skyfall: {
    pairs(units) {
      const bond = OATHBONDS.skyfall;
      const out = [];
      for (const b of units.filter((u) => u.heroId === 'brannoc' && u.hex)) {
        const n = nearestOf(units, b, 'lysa');
        if (!n) continue;
        const armed = n.dist <= bond.maxDistance;
        out.push({ bond, a: b, b: n.unit, armed, reason: armed ? $t('In range') : $t('{0} is {1} hexes away (max {2})', $t('Lysa'), n.dist, bond.maxDistance) });
      }
      return out;
    },
    canTrigger(sim, caster, bond) {
      if (caster.heroId !== 'brannoc') return null;
      const candidates = sim
        .alliesOf(caster.team)
        .filter((u) => u.heroId === 'lysa' && !u.performing && !u.airborne && !sim.isCC(u) && distance(u.hex, caster.hex) <= bond.maxDistance)
        .sort((x, y) => distance(x.hex, caster.hex) - distance(y.hex, caster.hex) || y.star - x.star);
      if (!candidates.length || !sim.enemiesOf(caster.team).length) return null;
      return { partner: candidates[0] };
    },
  },

  starfall: {
    pairs(units) {
      const bond = OATHBONDS.starfall;
      const out = [];
      for (const k of units.filter((u) => u.heroId === 'kael' && u.hex)) {
        const n = nearestOf(units, k, 'maelis');
        if (n) out.push({ bond, a: k, b: n.unit, armed: true, reason: $t('No range limit') });
      }
      return out;
    },
    onStatusAdd(sim, evt, bond) {
      const { unit: host, status } = evt;
      if (status.id !== 'mark' || !status.source || status.source.heroId !== 'kael') return;
      const kael = status.source;
      const maelis = sim.alliesOf(kael.team).filter((u) => u.heroId === 'maelis').sort((a, b) => b.star - a.star)[0];
      if (!maelis || !host.alive) return;
      sim.addStatus(host, 'sigil', bond.sigilDuration, { source: kael, data: { team: kael.team, bond: bond.id } });
      sim.gainMana(maelis, bond.armMana);
      sim.bus.emit('oathbond:armed', { bond, team: kael.team, members: [kael, maelis], host });
      sim.cue('starfall.arm', { host, kael, maelis });
    },
    canTrigger(sim, caster) {
      if (caster.heroId !== 'maelis') return null;
      const hosts = sim.enemiesOf(caster.team).filter((e) => {
        const s = e.statuses.get('sigil');
        return s && s.data.team === caster.team;
      });
      if (!hosts.length) return null;
      const host = hosts[0];
      return { host, partner: host.statuses.get('sigil').source };
    },
  },

  requiem: {
    pairs(units) {
      const bond = OATHBONDS.requiem;
      const out = [];
      for (const v of units.filter((u) => u.heroId === 'vexmora' && u.hex)) {
        const n = nearestOf(units, v, 'morrow');
        if (n) out.push({ bond, a: v, b: n.unit, armed: true, reason: $t('Fires with 2 Husks on the board') });
        const m = nearestOf(units, v, 'morvane');
        if (n && m) out.push({ bond, a: v, b: m.unit, armed: true, reason: $t('Morvane amplifies the wave') });
      }
      return out;
    },
    /** The pact is already signed: one Husk stands beside Morrow when the horn sounds. */
    onBattleStart(sim, team) {
      const morrow = sim.alliesOf(team).find((u) => u.heroId === 'morrow');
      if (!morrow) return;
      sim.after(0.2, () => {
        const h = morrow.alive && sim.spawn('husk', team, morrow.hex, { hpOverride: morrow.def.skill.values.huskHp[morrow.star - 1], source: 'requiem' });
        if (h) sim.cue('husk.rise', { unit: h, from: morrow });
      });
    },
    canTrigger(sim, caster, bond) {
      const allies = sim.alliesOf(caster.team);
      const husks = allies.filter((u) => u.heroId === 'husk' && !u.performing).slice(0, bond.values.maxHusks);
      if (husks.length < bond.minHusks || !sim.enemiesOf(caster.team).length) return null;
      const morvane = allies.find((u) => u.heroId === 'morvane') || null;
      return { husks, partner: allies.find((u) => u.heroId === 'morrow') || null, extra: morvane ? [morvane] : [], amplified: !!morvane };
    },
  },

  sanctuary: {
    pairs(units) {
      return rangedPairs(units, OATHBONDS.sanctuary, 'isolde', 'oldbark', 'Oldbark');
    },
    canTrigger(sim, caster, bond) {
      const partner = partnerInRange(sim, caster, 'oldbark', bond.maxDistance);
      return partner ? { partner } : null;
    },
  },

  anvil: {
    pairs(units) {
      const out = rangedPairs(units, OATHBONDS.anvil, 'thrain', 'cinderheart', 'Cinderheart');
      for (const t of out.filter((p) => p.armed)) {
        const d = nearestOf(units, t.b, 'dagna');
        if (d) out.push({ bond: t.bond, a: t.b, b: d.unit, armed: true, reason: $t('Dagna wards the Titan') });
      }
      return out;
    },
    canTrigger(sim, caster, bond) {
      const partner = partnerInRange(sim, caster, 'cinderheart', bond.maxDistance);
      if (!partner || partner.statuses.has('titan')) return null;
      const dagna = sim.alliesOf(caster.team).find((u) => u.heroId === 'dagna') || null;
      return { partner, extra: dagna ? [dagna] : [], dagna };
    },
  },
};

/** Bonds whose required members are all present in `units` (by hero id). */
export function linkedBonds(units, phase = 1) {
  const ids = new Set(units.map((u) => u.heroId));
  return Object.values(OATHBONDS).filter((b) => b.phase <= phase && BOND_RULES[b.id] && requiredMembers(b).every((h) => ids.has(h)));
}

/** All tethers for a board (used by the prep overlay and the trait panel). */
export function bondTethers(units, phase = 1) {
  const out = [];
  for (const bond of linkedBonds(units, phase)) out.push(...BOND_RULES[bond.id].pairs(units));
  return out;
}
