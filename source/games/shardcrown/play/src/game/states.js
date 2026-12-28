import { trialMods } from '../data/trials.js';
import { Records } from './Settings.js';
import { RULES } from '../data/rules.js';
import { CombatSim } from '../sim/CombatSim.js';
import { attachOathbonds } from '../oathbond/index.js';
import { enemyArmy } from './EnemyArmy.js';
import { hashString } from '../core/Rng.js';
import { Rng } from '../core/Rng.js';
import { actOf, stageOf } from '../data/acts.js';
import { DRAFTS, draftShards } from '../data/shards.js';

/**
 * Round state machine:  Prep -> Combat -> Result -> (Draft) -> Prep | GameOver
 * A Crown Shard draft opens after the rounds listed in data/shards.js. The last boss must
 * be beaten: losing to him costs health and he waits for you to try again.
 * Each state receives the Game as its context.
 */
/**
 * Title: the front end (key art, menu) over a living board. Both demo armies stand
 * ready behind the menu; nothing can be dragged.
 */
export const TitleState = {
  enter(g) {
    g.ui.setPhase('title');
    g.terrain.setCombat(false);
    g.frontEnd.showTitle();
    g.overlay.setTethers([]);
    g.overlay.showDropTargets(null);
    g.clock.reset();
    const L = g.layout;
    // every visit to the title shows another battlefield
    const acts = ['act1', 'act2', 'act3', 'act4'];
    if (g.terrain.field && g._titleSeen) g.terrain.setField(acts[(acts.indexOf(g.terrain.field) + 1) % acts.length]);
    g._titleSeen = true;
    const lineup = [['brannoc', 2, 3, 3], ['grokka', 1, 4, 3], ['oldbark', 2, 2, 3], ['lysa', 2, 3, 2], ['dagna', 1, 4, 2], ['kael', 1, 2, 1], ['maelis', 2, 3, 1], ['vexmora', 1, 4, 1], ['thrain', 2, 1, 3], ['mossfang', 1, 5, 2]];
    let uid = 0;
    const board = lineup.map(([heroId, star, col, row]) => ({ card: { uid: `title:${uid++}`, heroId, star }, hex: L.fromOffset(col, row) }));
    const fake = { boardEntries: () => board, bench: [] };
    const foes = enemyArmy(9, new Rng(hashString('title')), L).units;
    g.prepView._popIn = false;
    g.prepView.clear();
    g.prepView.sync(fake, foes);
    g.prepView._popIn = true;
  },
  update(g, dt) {
    g.prepView.update(dt);
    g.vfx.update(dt);
  },
  exit(g) {
    g.frontEnd.hideTitle();
    g.prepView.clear();
  },
};

export const PrepState = {
  enter(g, params = {}) {
    const p = g.player;
    g.terrain.setCombat(false);
    if (params.fresh) g.prepView.clear();
    if (!params.demo) g.setAct(actOf(p.round), { banner: stageOf(p.round) === 1 && !p.retry });
    if (p.round > 1 && !params.fresh) {
      const { income, interest, streak } = p.startRoundIncome();
      const parts = [interest && $t('{0} interest', interest), streak && $t('{0} streak', streak)].filter(Boolean);
      g.ui.toast(parts.length ? $t('+{0} gold (incl. {1})', income, parts.join(', ')) : $t('+{0} gold', income), 'gold');
    }
    if (!params.keepShop) g.shop.roll(p.level);
    g.enemy = enemyArmy(p.round, new Rng(hashString(`${g.seed}:enemy:${p.round}`)), g.layout);
    g.clock.reset();
    g.prepView.sync(p, g.enemy.units);
    g.refreshTethers();
    g.ui.setPhase('prep');
    p.changed('round');
    g.prepTime = 0;
    if (g.enemy.boss && !p.retry) g.bus.emit('boss:near', { boss: g.enemy.boss });
  },
  update(g, dt) {
    g.prepTime += dt;
    g.prepView.update(dt);
    g.vfx.update(dt);
  },
  exit(g) {
    g.input.cancelDrag();
  },
};

/** Pick one of three Crown Shards. The offer is part of the save, so reloading cannot reroll it. */
export const DraftState = {
  enter(g, params = {}) {
    const p = g.player;
    g.terrain.setCombat(false);
    if (params.fresh) g.prepView.clear();
    if (!p.draft) return g.fsm.go('prep', params);
    g.setAct(actOf(p.draft.round));
    g.clock.reset();
    g.prepView.sync(p, []);
    g.overlay.setTethers([]);
    g.overlay.showDropTargets(null);
    g.ui.setPhase('draft');
    g.ui.run.openDraft(p.draft);
    g.bus.emit('draft:open', { draft: p.draft });
    g.saveRun();
  },
  /** Called by the draft screen. */
  pick(g, id) {
    const p = g.player;
    if (!p.draft || !p.draft.ids.includes(id)) return;
    p.draft = null;
    p.addShard(id);
    g.fsm.go('prep');
  },
  reroll(g) {
    const p = g.player;
    const d = p.draft;
    if (!d || d.rerolled || p.gold < RULES.draftReroll) return false;
    p.gold -= RULES.draftReroll;
    d.rerolled = true;
    const rng = new Rng(hashString(`${g.seed}:draft:${d.round}:again`));
    d.ids = draftShards(d.round, [...p.shards, ...d.ids], rng, trialMods(p.trial).draft);
    g.saveRun();
    p.changed('draft');
    return true;
  },
  update(g, dt) {
    g.prepView.update(dt);
    g.vfx.update(dt);
  },
  exit(g) {
    g.ui.run.closeDraft();
  },
};

export const CombatState = {
  enter(g) {
    const p = g.player;
    p.autoFill();
    p.lastBoard = p.armyForBattle();
    g.prepView.clear();
    g.overlay.setTethers([]);
    g.overlay.showDropTargets(null);
    const sim = new CombatSim({
      layout: g.layout,
      armies: { A: p.armyForBattle(), B: g.enemy.units },
      seed: hashString(`${g.seed}:battle:${p.round}${p.retry ? `:${p.retry}` : ''}`),
      shards: { A: p.shards },
      act: actOf(p.round).id,
      trial: p.trial,
    });
    attachOathbonds(sim, { phase: RULES.phase });
    g.sim = sim;
    g.battleView.attach(sim);
    if (g.audioDirector) g.audioDirector.attach(sim);
    sim.start();
    g.clock.reset();
    this.phase = 'intro';
    this.t = 0;
    const boss = g.enemy.boss;
    this.introTime = boss ? 2.6 : 0.7;
    g.terrain.pulse(boss ? 1.6 : 0.8);
    g.terrain.setCombat(true);
    g.ui.setPhase('combat');
    g.ui.combatStarted(sim);
    if (boss) {
      g.ui.run.bossIntro(boss);
      g.bus.emit('boss:intro', { boss });
      const v = g.battleView.views.get(sim.units.find((u) => u.boss)?.id);
      if (v) v.play('skill');
    }
  },
  update(g, dt) {
    const sim = g.sim;
    this.t += dt;
    if (this.phase === 'intro') {
      g.battleView.update(dt, 0);
      g.vfx.update(dt);
      if (this.t > this.introTime) this.phase = 'fight';
      return;
    }
    if (this.phase === 'fight') {
      const { steps } = g.clock.advance(dt);
      for (let i = 0; i < steps && !sim.ended; i++) sim.tick();
      const vdt = g.clock.visualDt;
      g.battleView.update(vdt, g.clock.acc / g.clock.step);
      g.vfx.update(vdt);
      g.ui.combatTick(sim);
      if (sim.ended) {
        this.phase = 'outro';
        this.t = 0;
        g.clock.slow = null;
        g.terrain.setDim(0);
        if (sim.result.winner === 'A') g.terrain.pulse(1.5);
      }
      return;
    }
    // outro: the last blow in slow motion, then let the deaths, the cheers and the VFX finish
    const k = this.t < 0.55 ? 0.22 : Math.min(1, 0.22 + (this.t - 0.55) * 3);
    g.battleView.update(dt * k, 0);
    g.vfx.update(dt * k);
    if (this.t > 2.3) g.fsm.go('result', { result: sim.result });
  },
};

export const ResultState = {
  enter(g, { result }) {
    const p = g.player;
    const won = result.winner === 'A';
    const survivors = result.survivors.B.length;
    const damage = won ? 0 : RULES.playerDamage(survivors, p.round);
    p.applyResult(won, damage);
    const mine = result.units.filter((u) => u.team === 'A' && !u.isSummon);
    const mvp = mine.slice().sort((a, b) => b.dmgDealt - a.dmgDealt)[0] || null;
    const bonds = g.sim.oathbonds ? g.sim.oathbonds.history.filter((h) => h.team === 'A').map((h) => h.bondId) : [];
    p.history.push({ round: p.round, won, damage, enemy: g.enemy.name, bonds });
    this.t = 0;
    this.done = false;
    g.ui.setPhase('result');
    g.ui.combatTick(g.sim, true); // final damage numbers
    const draw = result.winner === 'draw' || result.winner === 'timeout';
    const last = p.round >= RULES.maxRounds;
    g.ui.showResult({
      won, draw, damage, survivors, mvp, mine, round: p.round, time: result.time, bonds, enemy: g.enemy.name, boss: g.enemy.boss,
      draft: p.hp > 0 && !!DRAFTS[p.round] && !last,
      again: last && !won && p.hp > 0,
    });
    g.bus.emit('battle:result', { won, draw, damage });
    p.changed('result');
  },
  update(g, dt) {
    this.t += dt;
    g.battleView.update(dt, 0);
    g.vfx.update(dt);
    if (!this.done && (this.t > 5 || g.ui.resultDismissed)) {
      this.done = true;
      g.ui.hideResult();
      g.battleView.detach();
      if (g.audioDirector) g.audioDirector.detach();
      g.sim = null;
      const p = g.player;
      if (g.demo) {
        // the showcase moves on to the next Oathbond board
        g.fsm.go('prep', { fresh: true, demo: true });
        g.loadDemo();
        return;
      }
      const last = p.round >= RULES.maxRounds;
      const won = p.history[p.history.length - 1].won;
      if (p.hp <= 0) g.fsm.go('gameover', { victory: false });
      else if (last && won) g.fsm.go('gameover', { victory: true });
      else if (last) {
        p.retry = (p.retry || 0) + 1; // the King does not leave his throne
        g.fsm.go('prep');
      } else {
        const offer = draftShards(p.round, p.shards, new Rng(hashString(`${g.seed}:draft:${p.round}`)), trialMods(p.trial).draft);
        p.draft = offer && offer.length ? { round: p.round, ids: offer, rerolled: false } : null;
        p.round++;
        g.fsm.go(p.draft ? 'draft' : 'prep');
      }
    }
  },
};

export const GameOverState = {
  enter(g, { victory }) {
    const news = Records.finish(g.player, victory);
    g.bus.emit('game:over', { victory });
    g.ui.setPhase('gameover');
    g.ui.showGameOver({ victory, player: g.player, news });
  },
  update(g, dt) {
    g.vfx.update(dt);
  },
  exit(g) {
    g.ui.hideGameOver();
  },
};
