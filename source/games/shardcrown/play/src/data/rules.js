/** Game rules & economy constants (data only). */
export const RULES = {
  phase: 2,
  tickRate: 30,
  startGold: 8,
  startLevel: 2,
  startHp: 100,
  maxRounds: 20,
  benchSize: 8,
  shopSize: 5,
  rerollCost: 2,
  draftReroll: 4, // one fresh Crown Shard offer per draft
  xpCost: 4,
  xpPerBuy: 4,
  xpPerRound: 2,
  maxLevel: 9,
  // XP needed to go from level L to L+1 (index = L)
  xpToNext: [0, 2, 2, 6, 10, 18, 30, 44, 60, 0],
  baseIncome: 5,
  maxInterest: 5,
  winBonus: 1,
  // shop odds per level, index = cost - 1
  shopOdds: {
    1: [75, 25, 0, 0, 0],
    2: [70, 30, 0, 0, 0],
    3: [55, 35, 10, 0, 0],
    4: [45, 37, 15, 3, 0],
    5: [35, 40, 20, 5, 0],
    6: [25, 36, 28, 10, 1],
    7: [18, 30, 31, 17, 4],
    8: [12, 24, 32, 23, 9],
    9: [8, 17, 28, 29, 18],
  },
  poolSize: { 1: 22, 2: 18, 3: 14, 4: 10, 5: 8 },
  combatTimeout: 45,
  overtimeAt: 30, // damage amplification starts
  // a boss leaves deeper wounds, but one lost battle never ends a healthy run
  playerDamage: (survivors, round) => 2 + 2 * Math.min(8, survivors) + Math.floor(round / 2) + (round % 5 === 0 ? 5 : 0),
};
