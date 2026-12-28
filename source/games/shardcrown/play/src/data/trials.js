/**
 * Crown Trials: harder runs, unlocked one at a time by beating the Hollow King. Rules add up,
 * so Trial III also carries the rules of I and II. Plain data; `trialMods` folds them together.
 */
export const TRIALS = [
  { numeral: '', name: 'The March', text: 'The road to the Hollow Throne, as the songs tell it.', mods: {} },
  { numeral: 'I', name: 'Hard Winter', text: 'Enemies have 10% more health.', mods: { hp: 0.1 } },
  { numeral: 'II', name: 'Sharper Teeth', text: 'Enemies have 8% more attack damage.', mods: { ad: 0.08 } },
  { numeral: 'III', name: 'Royal Guard', text: 'Bosses begin with a shield worth 20% of their health.', mods: { bossShield: 0.2 } },
  { numeral: 'IV', name: 'Old Wounds', text: 'You begin the run with 80 health.', mods: { startHp: -20 } },
  { numeral: 'V', name: 'The Last Oath', text: 'Crown Shard drafts offer two shards instead of three, and enemies gain another 8% health.', mods: { draft: -1, hp: 0.08 } },
];

$t.data(TRIALS, ['name', 'text']);

export const MAX_TRIAL = TRIALS.length - 1;

const BASE = { hp: 1, ad: 1, bossShield: 0, startHp: 0, draft: 3 };

/** All rules of a trial and the ones before it, as one object. */
export function trialMods(n = 0) {
  const out = { ...BASE };
  for (const t of TRIALS.slice(0, Math.min(MAX_TRIAL, Math.max(0, n)) + 1)) for (const [k, v] of Object.entries(t.mods)) out[k] += v;
  return out;
}
