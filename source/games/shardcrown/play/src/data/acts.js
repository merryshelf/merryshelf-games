/** Run structure: four acts of five rounds, each on its own battlefield and closed by a boss. */
export const ACT_LENGTH = 5;

export const ACTS = [
  { id: 1, numeral: 'I', name: 'The Dawn Shrine', color: '#f2b84b', field: 'act1',
    text: 'The first Shard fell in the meadows of the Dawnmarch. The raiders got there before you.' },
  { id: 2, numeral: 'II', name: 'Heart of the Elderglade', color: '#5fe0a8', field: 'act2',
    text: 'Under the great roots something has been drinking from the second Shard.' },
  { id: 3, numeral: 'III', name: 'The Emberhold', color: '#ff8a3a', field: 'act3',
    text: 'The dwarves sealed this forge with the third Shard still burning inside.' },
  { id: 4, numeral: 'IV', name: 'The Hollow Throne', color: '#7ccfff', field: 'act4',
    text: 'The last Shard sits in the crown of a king who died three hundred winters ago.' },
];

$t.data(ACTS, ['name', 'text']);

export const actOf = (round) => ACTS[Math.min(ACTS.length - 1, Math.floor((round - 1) / ACT_LENGTH))];
export const stageOf = (round) => ((round - 1) % ACT_LENGTH) + 1;

/**
 * Act bosses. `heroId` picks the model and base stats; `escort` fights beside them.
 * Behaviour is in sim/bosses.js, keyed by `script`.
 */
export const BOSSES = {
  1: { heroId: 'grokka', script: 'shardeater', breaks: [0.5], star: 2, name: 'Grokka the Shard-Eater', title: 'Warlord of the Raiders', hp: 3.1, ad: 1.15, size: 1.45, tint: 0xffc4b0, color: '#ff5a3c',
    line: 'He swallowed a Shard whole. It is still hungry.',
    moves: 'Stamps the ground where your heroes stand closest together: 150 damage and a 0.9 s stun. Below half health he attacks and stamps faster.',
    escort: [['tamsin', 1], ['morrow', 1], ['lysa', 1]] },
  2: { heroId: 'oldbark', script: 'rotwood', breaks: [0.5], star: 2, name: 'The Rotwood', title: 'Oldest of the Blighted', hp: 4.0, ad: 1.7, size: 1.45, tint: 0xc9a8ff, color: '#a56bff',
    line: 'The forest remembers every axe. So does he.',
    moves: 'Roots erupt under two heroes for 170 damage, hold them, poison them and leave a Husk beside each. Below half health it takes three heroes, gains a shield and heals for a while.',
    escort: [['ilyra', 1], ['morrow', 2], ['vexmora', 1], ['lysa', 2]] },
  3: { heroId: 'cinderheart', script: 'unbound', breaks: [0.5], star: 2, name: 'The Unbound Forge', title: 'Engine Without a Master', hp: 3.8, ad: 1.7, size: 1.4, tint: 0xffb890, color: '#ff7a1c',
    line: 'Nobody lit it. Nobody can put it out.',
    moves: 'Drops slag on four heroes: 330 damage to each, 140 to heroes beside them. Below half health it drops five and burns everyone within 2 hexes.',
    escort: [['thrain', 1], ['brannoc', 2], ['dagna', 2], ['kael', 2]] },
  4: { heroId: 'hollowking', script: 'hollowking', breaks: [0.6, 0.28], star: 1, name: 'The Hollow King', title: 'Last Bearer of the Shardcrown', hp: 1, ad: 1, size: 1.0, tint: 0xffffff, color: '#6ad8ff',
    line: 'Kneel, or be added to the snow.',
    moves: 'Freezes the two fullest ranks for 300 damage, then calls frozen Husks. At 60% and 28% health his crown wakes: a frost wave hits your whole army and he grows faster.',
    escort: [['morvane', 2], ['vexmora', 2], ['morrow', 2], ['isolde', 1], ['ilyra', 2]] },
};
$t.data(Object.values(BOSSES), ['name', 'title', 'line', 'moves']);
