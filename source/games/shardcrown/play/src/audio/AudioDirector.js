import { heroDef } from '../data/heroes.js';

/**
 * Maps game events to sounds. Listens on the app bus (shop, drag, states, Oathbonds) and on
 * each battle's simulation bus (attacks, hits, skills, deaths, VFX cues), so neither the
 * simulation nor the UI needs to know audio exists.
 */

// weapon -> how it swings and what it sounds like when it lands
const WEAPON = {
  axe: { swing: 'swing_light', hit: 'hit_blade' },
  greataxe: { swing: 'swing_heavy', hit: 'hit_blade', heavy: true },
  sword: { swing: 'swing_light', hit: 'hit_blade' },
  pike: { swing: 'swing_light', hit: 'hit_blade' },
  daggers: { swing: 'swing_light', hit: 'hit_blade' },
  scythe: { swing: 'swing_heavy', hit: 'hit_blade', ranged: 'shadow_bolt' },
  hammer: { swing: 'swing_heavy', hit: 'hit_blunt', ranged: 'ember_bolt' },
  branch: { swing: 'swing_heavy', hit: 'hit_claw', heavy: true },
  claws: { swing: 'swing_light', hit: 'hit_claw' },
  bow: { hit: 'arrow_hit' },
  longbow: { hit: 'arrow_hit' },
  orb: { hit: 'magic_hit' },
  staff: { hit: 'sk_arcane_hit' },
  greatsword: { swing: 'swing_heavy', hit: 'hit_blade', heavy: true },
  fists: { swing: 'swing_heavy', hit: 'hit_blunt', heavy: true },
  anvil: { swing: 'swing_heavy', hit: 'hit_blunt', heavy: true },
  wyrm: { swing: 'swing_heavy', hit: 'hit_claw', heavy: true, ranged: 'magic_cast' },
  kingsword: { swing: 'swing_heavy', hit: 'hit_blade', heavy: true },
};
const BLUNT_SKILL = new Set(['grokka', 'brannoc', 'thrain', 'morvane', 'cinderheart', 'tamsin']);
const PROJECTILE_SOUND = {
  arrow: 'bow_release', thorn: 'bow_release', arcane: 'arcane_bolt', shadowbolt: 'shadow_bolt', ember: 'ember_bolt',
  bolt: 'shadow_bolt', spore: 'magic_cast',
};
// simulation cue -> sound; `lead` is the part of the clip that plays before the moment of impact
const CUES = {
  hearthquake: { id: 'sk_hearthquake' }, thornvolley: { id: 'sk_thornvolley' }, bloodrage: { id: 'sk_bloodrage' }, cleave: { id: 'sk_cleave' },
  wardRune: { id: 'sk_wardrune' }, 'wardRune.burst': { id: 'sk_rune_burst' }, 'rune.burst': { id: 'sk_rune_burst' },
  holdTheLine: { id: 'sk_hold' }, raiseHusk: { id: 'sk_raise' }, 'husk.rise': { id: 'husk_rise' }, consecration: { id: 'sk_consecrate' },
  pounce: { id: 'sk_pounce' }, 'shade.leap': { id: 'sk_pounce', volume: 0.7 }, charge: { id: 'sk_charge' }, 'charge.hit': { id: 'sk_charge_hit' },
  magmaCore: { id: 'sk_magma' }, sporeGale: { id: 'sk_spore' }, 'mossfang.bark': { id: 'sk_bark' },
  'verdict.leap': { id: 'sk_verdict_leap' }, 'verdict.slam': { id: 'sk_verdict_slam' }, sunder: { id: 'st_sunder' },
  // Skyfall Barrage, Starfall Sigil
  'skyfall.launch': { id: 'sky_launch' }, 'skyfall.apex': { id: 'sky_apex' }, 'starfall.arm': { id: 'star_arm' }, 'starfall.levitate': { id: 'star_levitate' },
  'starfall.star': { id: 'star_fall', lead: 0.85, volume: 0.8 }, 'starfall.impact': { id: 'star_impact' }, 'starfall.jump': { id: 'magic_hit', volume: 0.8 },
  'starfall.collapse': { id: 'star_collapse', lead: 1.15 },
  // Hollow Requiem, Sunroot Sanctuary, Anvil of the Deep
  'requiem.gather': { id: 'rq_gather' }, 'requiem.implode': { id: 'rq_implode' }, 'requiem.wave': { id: 'rq_wave' }, 'requiem.tithe': { id: 'rq_tithe' },
  'sanctuary.channel': { id: 'sa_channel' }, 'sanctuary.grow': { id: 'sa_grow' }, 'sanctuary.pulse': { id: 'sa_pulse' },
  'anvil.leap': { id: 'sk_verdict_leap', volume: 0.8 }, 'anvil.strike': { id: 'an_strike', lead: 0 }, 'anvil.titan': { id: 'an_titan' }, 'titan.punch': { id: 'an_punch' },
  // bosses
  'boss.telegraph': { id: 'bo_warn' }, 'boss.quake': { id: 'bo_quake' }, 'boss.blight': { id: 'bo_blight' }, 'boss.meteor': { id: 'bo_meteor', lead: 0.45 },
  'boss.heat': { id: 'bo_heat' }, 'boss.phase': { id: 'bo_phase' }, 'king.sweep': { id: 'kg_sweep' }, 'king.nova': { id: 'kg_nova' },
  // Crown Shards
  'shard.chill': { id: 'sh_chill' }, 'shard.winter': { id: 'sh_winter' }, 'shard.champion': { id: 'sh_champion' }, 'shard.star': { id: 'sh_star', lead: 0.4 },
  'shard.storm': { id: 'sh_storm' }, 'shard.phoenix': { id: 'sh_phoenix' }, 'shard.hunger': { id: 'sh_hunger' },
};
const ARMORED = new Set(['brannoc', 'grokka', 'tamsin', 'isolde', 'morvane', 'thrain', 'hollowking']);

export class AudioDirector {
  constructor(game, audio) {
    this.g = game;
    this.audio = audio;
    this.simOffs = [];
    this.siphon = new Map();
    this.armedBonds = 0;
    const bus = game.bus;
    const play = (id, o) => audio.play(id, o);

    // ---------------------------------------------------------------- shop and board
    bus.on('player:bought', (e) => {
      play('ui_buy');
      if (e.merged) play('ui_star', { delay: 0.18 });
    });
    bus.on('player:merged', () => play('ui_star', { delay: 0.12 }));
    bus.on('player:sold', () => play('ui_sell'));
    bus.on('player:levelUp', () => play('ui_levelup', { delay: 0.05 }));
    bus.on('player:changed', ({ reason }) => {
      if (reason === 'reroll') play('ui_reroll');
      else if (reason === 'xp') play('ui_xp');
      else if (reason === 'move') play('ui_place');
    });
    bus.on('drag:start', () => play('ui_pickup'));
    bus.on('ui:toast', ({ kind }) => {
      if (kind === 'bad') play('ui_error');
    });
    bus.on('tethers:changed', ({ tethers }) => {
      const armed = tethers.filter((t) => t.armed).length;
      if (armed > this.armedBonds && this.g.fsm && this.g.fsm.is('prep')) play('ui_bond', { delay: 0.15 });
      this.armedBonds = armed;
    });

    // ---------------------------------------------------------------- flow and music
    bus.on('state:enter', ({ name }) => this.onState(name));
    bus.on('act:enter', ({ act }) => {
      play('ui_act', { delay: 0.15 });
      audio.duck(0.4, 2.2, 1.2);
      audio.ambience(`amb_${act.field}`);
    });
    bus.on('boss:near', () => play('ui_seal', { delay: 0.5 }));
    bus.on('boss:intro', () => {
      play('boss_intro');
      audio.duck(0.2, 2.6, 1.2);
    });
    bus.on('draft:open', () => play('ui_draft'));
    bus.on('draft:pick', () => play('ui_shard'));
    bus.on('battle:result', ({ won, draw }) => {
      audio.duck(0.25, 1.8, 1.5);
      play(won ? 'round_win' : draw ? 'round_loss' : 'round_loss');
    });
    bus.on('game:over', ({ victory }) => {
      audio.music(null, { fade: 0.6 });
      play(victory ? 'victory' : 'defeat', { delay: 0.3 });
    });

    // generic click for every button; a soft tick when the mouse finds one
    document.addEventListener('click', (e) => {
      const b = e.target.closest && e.target.closest('button, .btn, [data-sfx]');
      if (!b) return;
      const id = b.dataset.sfx || 'ui_click';
      if (id !== 'none') play(id);
    }, true);
    document.addEventListener('pointerover', (e) => {
      if (e.pointerType !== 'mouse') return;
      const b = e.target.closest && e.target.closest('button, .btn, .shop-card');
      if (b && b !== this._hovered) play('ui_hover', { volume: 0.7 });
      this._hovered = b;
    });
  }

  onState(name) {
    const a = this.audio;
    const field = `amb_${this.g.terrain?.field || 'act1'}`;
    if (name === 'prep' || name === 'draft') {
      a.music('music_prep');
      a.ambience(field);
    } else if (name === 'combat') {
      const boss = this.g.enemy?.boss;
      if (!boss) {
        a.play('battle_start');
        a.duck(0.3, 1.2, 1.0);
      }
      a.music(boss ? 'music_boss' : 'music_battle', { fade: 0.8 });
      a.ambience(field);
    } else if (name === 'title') {
      a.music('music_title', { fade: 1.0 });
      a.ambience(null);
    }
  }

  // ---------------------------------------------------------------- battles
  attach(sim) {
    this.detach();
    const b = sim.bus;
    const on = (t, fn) => this.simOffs.push(b.on(t, fn));
    const a = this.audio;
    const pan = (u) => this.panOf(u);

    on('unit:attack', (e) => {
      const w = this.weapon(e.unit);
      // the loudest moment of the whoosh falls just before the blow lands, with the weapon's trail
      const lead = w.swing === 'swing_heavy' ? 0.23 : 0.13;
      if (w.swing && !e.ranged) a.play(w.swing, { delay: Math.max(0, e.windup - lead), pan: pan(e.unit), volume: 0.8 });
    });
    on('projectile:launch', (e) => {
      const id = PROJECTILE_SOUND[e.kind];
      if (!id) return;
      // skill volleys come in bursts: keep them a notch quieter than basic shots
      a.play(id, { pan: pan(e.source), volume: e.kind === 'thorn' || e.kind === 'arcane' ? 0.6 : 0.7 });
    });
    on('damage', (e) => this.onDamage(e));
    on('heal', (e) => {
      if (e.silent || e.amount < 60) return;
      a.play('heal', { pan: pan(e.target), volume: 0.7 });
    });
    on('shield', (e) => a.play('shield_up', { pan: pan(e.target), volume: 0.8 }));
    on('shield:end', (e) => {
      if (e.broken) a.play('shield_break', { pan: pan(e.target) });
    });
    on('status:add', (e) => {
      if (e.status.id === 'stun') a.play('stun', { pan: pan(e.unit), volume: 0.7 });
      else if (e.status.id === 'frozen') a.play('st_frozen', { pan: pan(e.unit) });
    });
    on('unit:death', (e) => a.play('death', { pan: pan(e.unit), volume: e.unit.isSummon ? 0.6 : 1 }));
    on('skill:cast', (e) => {
      const id = e.unit.heroId;
      if (id === 'brannoc') a.play('sk_hearthquake_charge', { pan: pan(e.unit) });
      else if (id === 'maelis') a.play('sk_arcane_barrage', { pan: pan(e.unit), volume: 0.9 });
    });
    on('oathbond:trigger', () => {
      a.play('ob_trigger');
      a.duck(0.3, 2.2, 1.5);
    });
    on('cue', (c) => this.onCue(c));
    on('battle:end', () => {
      for (const v of this.siphon.values()) v && v.stop(0.3);
      this.siphon.clear();
      // the last blow: a deep hit under the slow motion, then the room opens up again
      a.play('sk_charge_hit', { rate: 0.8, volume: 0.8 });
      a.slowmo(true, 0.08);
      setTimeout(() => a.slowmo(false, 0.5), 600);
    });
  }

  detach() {
    for (const off of this.simOffs) off();
    this.simOffs = [];
    for (const v of this.siphon.values()) v && v.stop(0.2);
    this.siphon.clear();
  }

  weapon(unit) {
    const def = heroDef(unit.heroId) || {};
    if (unit.heroId === 'husk') return WEAPON.claws;
    return WEAPON[def.weapon] || WEAPON.axe;
  }

  /** Screen-space stereo position of a unit, kept modest so it never feels lopsided. */
  panOf(unit) {
    if (!unit) return 0;
    const v = this.g.battleView && this.g.battleView.views.get(unit.id);
    if (!v) return 0;
    const r = this.g.renderer;
    const s = r.worldToScreen(v.root.position);
    return Math.max(-0.6, Math.min(0.6, ((s.x / r.width) * 2 - 1) * 0.7));
  }

  onDamage(e) {
    const a = this.audio;
    const src = e.source;
    const p = this.panOf(e.target);
    if (e.origin === 'attack' && src) {
      const w = this.weapon(src);
      let id = w.hit;
      if (src.range > 1 && w.ranged) id = 'magic_hit';
      a.play(id, { pan: p, volume: 0.85 });
      if (ARMORED.has(e.target.heroId) && (id === 'hit_blade' || id === 'hit_blunt') && Math.random() < 0.5) a.play('hit_armor', { pan: p, volume: 0.5 });
      if (e.crit) a.play('crit', { pan: p });
      return;
    }
    if (e.origin === 'skill' && src) {
      const h = src.heroId;
      if (h === 'lysa') a.play('sk_thorn_hit', { pan: p });
      else if (h === 'kael') a.play('sk_mark_hit', { pan: p });
      else if (h === 'maelis') a.play('sk_arcane_hit', { pan: p });
      else if (BLUNT_SKILL.has(h)) a.play('hit_blunt', { pan: p, volume: 0.7 });
      else if (h === 'ilyra' || h === 'hollowking') a.play('hit_blade', { pan: p });
      else if (h === 'vexmora') {
        /* the siphon loop carries it */
      } else a.play('magic_hit', { pan: p, volume: 0.7 });
      if (e.crit) a.play('crit', { pan: p });
    }
  }

  onCue(c) {
    const a = this.audio;
    const p = c.unit ? this.panOf(c.unit) : 0;
    const simple = CUES[c.name];
    if (simple) {
      a.play(simple.id, { pan: p, volume: simple.volume ?? 1, delay: Math.max(0, (c.lead || 0) - (simple.lead || 0)) });
      return;
    }
    switch (c.name) {
      case 'huntersMark.shot': a.play('sk_huntersmark', { pan: p, offset: 0.45 }); break;
      case 'graspingRoots': a.play('sk_roots', { pan: p }); a.play('sk_regrowth', { pan: p, delay: 0.35, volume: 0.8 }); break;
      case 'siphon.start': {
        const v = a.play('sk_siphon', { pan: p, pitch: 0.02 });
        this.siphon.set(c.unit.id, v);
        break;
      }
      case 'siphon.end': {
        const v = this.siphon.get(c.unit.id);
        if (v) v.stop(0.25);
        this.siphon.delete(c.unit.id);
        a.play('sk_siphon_end', { pan: p });
        break;
      }
      case 'skyfall.wave': a.play('sky_rain', { delay: Math.max(0, (c.lead || 0) - 0.62), volume: 0.8 + 0.1 * (c.wave || 0) }); break;
      case 'skyfall.land': a.play('sky_land', { delay: c.duration ? c.duration * 0.9 : 0 }); break;
      // engine cues
      case 'time:slow':
        a.slowmo(true);
        clearTimeout(this._slowT);
        this._slowT = setTimeout(() => a.slowmo(false), Math.max(300, (c.duration || 1) * 1000));
        break;
      default:
        break;
    }
  }
}
