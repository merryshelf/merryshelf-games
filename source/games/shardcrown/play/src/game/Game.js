import { Color } from 'three';
import { EventBus } from '../core/EventBus.js';
import { StateMachine } from '../core/StateMachine.js';
import { GameClock } from '../core/GameClock.js';
import { Rng, hashString } from '../core/Rng.js';
import { HexLayout } from '../hex/HexLayout.js';
import { RULES } from '../data/rules.js';
import { SHARDS } from '../data/shards.js';
import { phaseHeroes } from '../data/heroes.js';
import { AssetLoader } from '../assets/AssetLoader.js';
import { Renderer } from '../render/Renderer.js';
import { CameraRig } from '../render/CameraRig.js';
import { TerrainView } from '../render/TerrainView.js';
import { BoardOverlay } from '../render/BoardOverlay.js';
import { VfxSystem } from '../render/VfxSystem.js';
import { VFX_TEXTURE_NAMES } from '../render/VfxTextures.js';
import { keepShaders } from '../render/ShaderKeep.js';
import { FloatingText } from '../render/FloatingText.js';
import { PrepView } from '../render/PrepView.js';
import { BattleView } from '../render/BattleView.js';
import { ScreenFx } from '../ui/ScreenFx.js';
import { UI } from '../ui/UI.js';
import { AudioManager } from '../audio/AudioManager.js';
import { AudioDirector } from '../audio/AudioDirector.js';
import { DragController } from '../input/DragController.js';
import { bondTethers } from '../oathbond/rules.js';
import { Player, newCard } from './Player.js';
import { enemyArmy } from './EnemyArmy.js';
import { Shop } from './Shop.js';
import { ACTS, stageOf } from '../data/acts.js';
import { TitleState, PrepState, DraftState, CombatState, ResultState, GameOverState } from './states.js';
import { Settings, RunSave, Records } from './Settings.js';
import { FrontEnd } from '../ui/FrontEnd.js';

const DEMOS = [
  {
    name: 'Skyfall Barrage and Starfall Sigil', act: 1, round: 4, foe: 9, bench: 'vexmora', shards: ['whetstone'],
    team: [['brannoc', 2, 3, 3], ['grokka', 1, 4, 3], ['oldbark', 1, 2, 3], ['lysa', 2, 3, 2], ['dagna', 1, 4, 2], ['kael', 1, 2, 1], ['maelis', 1, 3, 0]],
  },
  {
    name: 'Hollow Requiem and the Molten Titan', act: 3, round: 13, foe: 14, bench: 'tamsin', shards: ['kindled', 'storm', 'champion'],
    team: [['thrain', 1, 3, 3], ['cinderheart', 2, 4, 3], ['dagna', 2, 4, 2], ['morvane', 1, 2, 3], ['morrow', 2, 2, 1], ['vexmora', 2, 3, 0], ['tamsin', 2, 1, 3]],
  },
  {
    name: 'Sunroot Sanctuary against the Hollow King', act: 4, round: 20, foe: 20, bench: 'lysa', shards: ['runeglass', 'phoenix', 'falling', 'banner'],
    team: [['isolde', 2, 3, 3], ['oldbark', 3, 2, 3], ['mossfang', 2, 3, 1], ['ilyra', 2, 5, 2], ['maelis', 2, 2, 0], ['kael', 2, 4, 0], ['thrain', 2, 4, 3], ['brannoc', 3, 1, 3]],
  },
];

/** Composition root: builds every subsystem and runs the frame loop. */
export class Game {
  constructor({ container, seed = null, manifestUrl = 'assets/manifest.json' }) {
    this.container = container;
    this.seed = seed ?? Math.floor(Math.random() * 1e9);
    this.manifestUrl = manifestUrl;
    this.bus = new EventBus('app');
  }

  async boot(onProgress = () => {}) {
    onProgress($t('Reading the asset manifest'), 0.05);
    this.settings = new Settings();
    this.audio = new AudioManager();
    const audioReady = this.audio.init();
    this.assets = await new AssetLoader({ manifestUrl: this.manifestUrl }).init();
    const proj = this.assets.projection;
    this.layout = new HexLayout({ radius: proj.hexRadius, cols: proj.board.cols, rows: proj.board.rows });
    this.renderer = new Renderer(this.container, proj);
    this.clock = new GameClock(1 / RULES.tickRate);
    this.rig = new CameraRig(this.renderer);

    onProgress($t('Raising the Warhex'), 0.25);
    this.terrain = await new TerrainView(this.renderer, this.layout, this.assets).build();
    this.overlay = new BoardOverlay(this.renderer, this.layout);
    this.vfx = new VfxSystem(this.renderer, this.assets);
    this.terrain.onField = ({ glow }) => this.vfx.setGlow(glow.gain, glow.cover);
    this.terrain.onField(this.terrain);
    this.floating = new FloatingText(this.container, this.renderer);
    this.screenFx = new ScreenFx(this.container, this.assets);

    onProgress($t('Painting the heroes'), 0.45);
    const ids = [...phaseHeroes(RULES.phase).map((d) => d.id), 'husk', 'hollowking'];
    // device pixels per metre of board: below ~80 the phone atlases are already sharper than the screen
    const ratio = this.settings.lowQuality(this) ? 1.25 : 2;
    this.assets.lite = Math.min(window.innerWidth / 13, window.innerHeight / 10) * Math.min(window.devicePixelRatio || 1, ratio) <= 80;
    let loaded = 0;
    await Promise.all(ids.map((id) => this.assets.loadUnit(id).then(() => onProgress($t('Painting the heroes'), 0.45 + (0.45 * ++loaded) / ids.length))));

    const ctx = {
      renderer: this.renderer,
      assets: this.assets,
      layout: this.layout,
      vfx: this.vfx,
      rig: this.rig,
      clock: this.clock,
      floating: this.floating,
      screenFx: this.screenFx,
      appBus: this.bus,
    };
    this.ctx = ctx;
    this.prepView = new PrepView(ctx);
    this.battleView = new BattleView(ctx);

    this.rng = new Rng(this.seed);
    this.shop = new Shop(this.rng.fork(1));
    this.player = new Player(this.bus, this.layout, this.shop);

    this.ui = new UI(this);
    this.input = new DragController(this);
    this.audioDirector = new AudioDirector(this, this.audio);
    audioReady.then(() => this.audio.preloadAll());
    this.frontEnd = new FrontEnd(this);
    this.settings.apply(this);
    // autosave: every change during preparation (purchases, moves) and every new round
    this.bus.on('player:changed', () => {
      if (!this.fsm || !this.fsm.is('prep') || this.demo) return;
      clearTimeout(this._saveT);
      this._saveT = setTimeout(() => this.saveRun(), 400);
    });
    this.bus.on('game:over', () => RunSave.clear());

    this.renderer.onResize = (r) => {
      this.vfx.setPxPerUnit(r.pxPerUnit);
      // HP bars and pips grow on small boards so they stay readable on phones
      ctx.barScale = Math.min(1.55, Math.max(1, 46 / r.pxPerUnit));
    };
    this._fitCamera();
    const relayout = () => this.renderer.setInsets(this.ui.insets());
    this.ui.onInsets = relayout;
    relayout();
    // phones report the final size a moment after an orientation change
    window.addEventListener('resize', () => {
      relayout();
      clearTimeout(this._relayoutTimer);
      this._relayoutTimer = setTimeout(relayout, 300);
    });

    this.bus.on('player:changed', () => {
      if (this.fsm && this.fsm.is('prep')) {
        this.prepView.sync(this.player, this.enemy ? this.enemy.units : []);
        this.refreshTethers();
      }
    });

    this.fsm = new StateMachine(this, this.bus);
    this.fsm.add('title', TitleState).add('prep', PrepState).add('draft', DraftState).add('combat', CombatState).add('result', ResultState).add('gameover', GameOverState);

    this._shaders = keepShaders(this.renderer, this.assets);
    // names are effect textures still to be drawn, the rest are atlases still to be uploaded
    this._warm = [...VFX_TEXTURE_NAMES];
    if (!this.renderer.lowPower) this._warm.push(...[...this.assets.units.values()].map((a) => a && a.texture).filter(Boolean));
    this._last = performance.now();
    this.running = true;
    const frame = (now) => {
      if (!this.running) return;
      const dt = Math.min(0.1, (now - this._last) / 1000);
      this._last = now;
      this.tick(dt);
      requestAnimationFrame(frame);
    };
    this.fsm.go('title');
    requestAnimationFrame(frame);
    onProgress(null, 1);
    return this;
  }

  _fitCamera() {
    const L = this.layout;
    const pts = [];
    for (const h of L.all()) {
      const w = L.toWorld(h);
      pts.push({ x: w.x - 1, y: 0, z: w.z }, { x: w.x + 1, y: 0, z: w.z }, { x: w.x, y: 0, z: w.z - 1 });
    }
    const top = L.toWorld(L.fromOffset(3, L.rows - 1));
    pts.push({ x: top.x, y: 2.35, z: top.z }); // enemy back-row heads and bars
    const b0 = L.benchWorld(0);
    const b7 = L.benchWorld(7);
    pts.push({ x: b0.x - 0.7, y: 0, z: b0.z + 0.7 }, { x: b7.x + 0.7, y: 0, z: b7.z + 0.7 });
    this.renderer.setContentBounds(pts);
  }

  refreshTethers() {
    const units = this.player.boardEntries().map(({ card, hex }) => ({ heroId: card.heroId, star: card.star, hex, team: 'A' }));
    const tethers = bondTethers(units, RULES.phase).map((t) => ({
      a: this.layout.toWorld(t.a.hex),
      b: this.layout.toWorld(t.b.hex),
      armed: t.armed,
      color: new Color(t.bond.colors[1]).lerp(new Color(0xffffff), 0.25).getHex(),
      bond: t.bond,
      reason: t.reason,
    }));
    this.overlay.setTethers(tethers);
    this.tethers = tethers;
    this.bus.emit('tethers:changed', { tethers });
  }

  /**
   * Move the run to an act's battlefield. The board changes behind a short curtain and,
   * when an act opens, its name comes up. The next act's picture is fetched ahead of time.
   */
  setAct(act, { banner = false } = {}) {
    const t = this.terrain;
    const reveal = () => {
      this.ui.run.curtain(false);
      if (banner) {
        this.ui.run.actBanner(act);
        this.bus.emit('act:enter', { act });
      }
    };
    if (t.type === 'plates' && t.field !== act.field) {
      this.ui.run.curtain(true);
      const ready = this.assets.loadField(act.field);
      setTimeout(() => ready.then(() => t.setField(act.field)).then(reveal, reveal), 380);
    } else reveal();
    const next = ACTS[act.id];
    if (next && stageOf(this.player.round) >= 3) setTimeout(() => this.assets.loadField(next.field).then((f) => f && !this.renderer.lowPower && this._warm.push(f.base, f.glow)), 1500);
  }

  /**
   * Textures reach the graphics card one at a time between fights, so a hero's first appearance or
   * a new battlefield does not cause a stutter. Phones upload atlases on first use to save memory.
   */
  _warmUp(dt) {
    if (!this._warm.length || !(this.fsm.is('title') || this.fsm.is('prep'))) return;
    this._warmT = (this._warmT || 0) + dt;
    if (this._warmT < (typeof this._warm[0] === 'string' ? 0.07 : 0.25)) return;
    this._warmT = 0;
    const next = this._warm.shift();
    this.renderer.renderer.initTexture(typeof next === 'string' ? this.assets.vfxTexture(next) : next);
  }

  /**
   * Ready-made boards that show the Oathbonds off, one after the other: the two starters,
   * Requiem with the Molten Titan, then the Sanctuary against the Hollow King himself.
   */
  loadDemo(n = this.demoIndex ?? 0) {
    const p = this.player;
    const L = this.layout;
    const demo = DEMOS[n % DEMOS.length];
    this.demoIndex = (n + 1) % DEMOS.length;
    p.reset();
    p.level = demo.team.length;
    p.gold = 30;
    p.shards = demo.shards.slice();
    p.round = demo.round;
    for (const [heroId, star, col, row] of demo.team) p.board.set(L.key(L.fromOffset(col, row)), newCard(heroId, star));
    p.bench[0] = newCard(demo.bench, 1);
    this.demo = true;
    this.shop.roll(p.level);
    this.enemy = enemyArmy(demo.foe, new Rng(hashString(`${this.seed}:demo`)), L);
    this.setAct(ACTS[demo.act - 1]);
    this.prepView.clear();
    p.changed('demo');
    this.ui.toast($t('{0}. Press Fight!', $t(demo.name)), 'bond');
  }

  // ------------------------------------------------------------------ front-end flow

  /** Leave whatever is running (a fight included) without touching the run state. */
  _leaveBattle() {
    if (this.sim) {
      this.battleView.detach();
      if (this.audioDirector) this.audioDirector.detach();
      this.sim = null;
    }
    this.ui.hideResult();
    this.ui.hideGameOver();
  }

  /** Start a run; `trial` is the Crown Trial picked on the title screen. */
  newRun(trial = Records.get().chosen) {
    this.trial = trial;
    this._leaveBattle();
    this.demo = false;
    this.restart();
  }

  startDemo() {
    this._leaveBattle();
    if (!this.fsm.is('prep')) {
      this.seed = Math.floor(Math.random() * 1e9);
      this.rng = new Rng(this.seed);
      this.shop = new Shop(this.rng.fork(1));
      this.player.shop = this.shop;
      this.player.reset();
      this.fsm.go('prep', { fresh: true, demo: true });
    }
    this.loadDemo();
  }

  saveRun() {
    if (this.demo || !this.player || this.player.hp <= 0) return;
    RunSave.save(this.serialize());
  }

  toTitle() {
    if (this.fsm.is('prep') || this.fsm.is('draft')) this.saveRun();
    this._leaveBattle();
    this.fsm.go('title');
  }

  /** Plain-JSON run state (prep-phase view: a fight in progress restarts its round). */
  serialize() {
    const p = this.player;
    if (!p) return {};
    const card = (c) => (c ? { heroId: c.heroId, star: c.star } : null);
    return {
      v: 1,
      seed: this.seed,
      player: {
        hp: p.hp, gold: p.gold, level: p.level, xp: p.xp, round: p.round, streak: p.streak, history: p.history,
        shards: p.shards.slice(), draft: p.draft, retry: p.retry, trial: p.trial,
        bench: p.bench.map(card),
        board: p.boardEntries().map(({ card: c, hex }) => ({ ...card(c), q: hex.q, r: hex.r })),
      },
      shop: { offers: this.shop.offers.slice(), pool: Array.from(this.shop.pool.entries()) },
    };
  }

  restore(d) {
    if (!d || d.v !== 1 || !d.player) return false;
    try {
      this.seed = d.seed;
      this.rng = new Rng(this.seed);
      this.shop = new Shop(this.rng.fork(1));
      this.shop.pool = new Map(d.shop.pool);
      this.shop.offers = d.shop.offers.slice();
      const p = this.player;
      p.shop = this.shop;
      p.reset();
      Object.assign(p, { hp: d.player.hp, gold: d.player.gold, level: d.player.level, xp: d.player.xp, round: d.player.round, streak: d.player.streak, history: d.player.history || [] });
      // saves from before Crown Shards simply have none
      p.shards = (d.player.shards || []).filter((id) => SHARDS[id]);
      p.draft = d.player.draft && d.player.draft.ids.every((id) => SHARDS[id]) ? d.player.draft : null;
      p.retry = d.player.retry || 0;
      p.trial = this.trial = d.player.trial || 0;
      p.bench = d.player.bench.map((c) => (c ? newCard(c.heroId, c.star) : null));
      for (const c of d.player.board) p.board.set(this.layout.key({ q: c.q, r: c.r }), newCard(c.heroId, c.star));
      this.prepView.clear();
      this.demo = false;
      this._leaveBattle();
      this.fsm.go(p.hp <= 0 ? 'gameover' : p.draft ? 'draft' : 'prep', { fresh: true, keepShop: true, victory: false });
      return true;
    } catch (e) {
      console.warn('Could not restore the saved run', e);
      this.restart();
      return false;
    }
  }

  restart() {
    this.demo = false;
    RunSave.clear();
    this.seed = Math.floor(Math.random() * 1e9);
    this.rng = new Rng(this.seed);
    this.shop = new Shop(this.rng.fork(1));
    this.player.shop = this.shop;
    this.player.reset(Math.min(this.trial || 0, Records.get().trial));
    this.prepView.clear();
    this.fsm.go('prep', { fresh: true });
  }

  tick(dt) {
    this.fsm.update(dt);
    this.assets.pump(this.renderer.renderer);
    this._warmUp(dt);
    this.terrain.update(dt);
    this.overlay.update(dt);
    this.floating.update(dt);
    this.screenFx.update(dt);
    this.rig.update(dt);
    this.ui.update(dt);
    this.renderer.render();
  }
}
