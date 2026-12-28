/**
 * Player settings outside audio (AudioManager keeps its own volumes): graphics
 * quality, camera shake, damage numbers, screen flashes, default combat speed.
 * Stored in localStorage; apply() pushes them into the running systems.
 */
import { MAX_TRIAL } from '../data/trials.js';

const KEY = 'shardcrown.settings';

export const DEFAULT_SETTINGS = {
  quality: 'auto', // auto | high | low
  shake: true,
  numbers: true,
  flashes: true, // false = reduced flashes (photosensitivity)
};

export class Settings {
  constructor() {
    this.values = { ...DEFAULT_SETTINGS, ...this._read() };
  }

  _read() {
    try {
      return JSON.parse(localStorage.getItem(KEY) || '{}');
    } catch {
      return {};
    }
  }

  get(k) {
    return this.values[k];
  }

  set(k, v, game) {
    this.values[k] = v;
    try {
      localStorage.setItem(KEY, JSON.stringify(this.values));
    } catch {
      /* private mode: settings last for this visit */
    }
    if (game) this.apply(game);
  }

  /** Low quality: 1x pixel ratio, hard shadows, fewer particles and impact lights. */
  lowQuality(game) {
    const q = this.values.quality;
    return q === 'low' || (q === 'auto' && game.renderer.lowPower);
  }

  apply(game) {
    const low = this.lowQuality(game);
    const r = game.renderer;
    const ratio = low ? Math.min(window.devicePixelRatio || 1, 1.25) : Math.min(window.devicePixelRatio || 1, 2);
    if (r.renderer.getPixelRatio() !== ratio) {
      r.renderer.setPixelRatio(ratio);
      r.resize();
    }
    if (game.vfx) {
      game.vfx.quality = low ? 0.6 : 1;
      game.vfx.setPxPerUnit(r.pxPerUnit);
    }
    if (game.rig) game.rig.enabled = !!this.values.shake;
    if (game.floating) game.floating.enabled = !!this.values.numbers;
    if (game.screenFx) game.screenFx.flashScale = this.values.flashes ? 1 : 0.3;
  }
}

/** Saved run (resumed from the title screen's Continue). Written at the start of every prep phase. */
const RUN_KEY = 'shardcrown.run';

export const RunSave = {
  load() {
    try {
      const d = JSON.parse(localStorage.getItem(RUN_KEY) || 'null');
      return d && d.v === 1 && d.player ? d : null;
    } catch {
      return null;
    }
  },
  save(data) {
    try {
      localStorage.setItem(RUN_KEY, JSON.stringify({ ...data, savedAt: Date.now() }));
    } catch {
      /* storage full or blocked */
    }
  },
  clear() {
    try {
      localStorage.removeItem(RUN_KEY);
    } catch {
      /* ignore */
    }
  },
};

/** What lasts between runs: how many were played and won, the furthest round, and the Crown Trials unlocked. */
const REC_KEY = 'shardcrown.records';
const NO_RECORDS = { runs: 0, wins: 0, best: 0, trial: 0, chosen: 0 };

export const Records = {
  get() {
    try {
      return { ...NO_RECORDS, ...JSON.parse(localStorage.getItem(REC_KEY) || '{}') };
    } catch {
      return { ...NO_RECORDS };
    }
  },
  set(patch) {
    const r = { ...this.get(), ...patch };
    try {
      localStorage.setItem(REC_KEY, JSON.stringify(r));
    } catch {
      /* private mode: records last for this visit only */
    }
    return r;
  },
  /** Book a finished run. Returns what is new: { best, unlocked } (unlocked = trial number or 0). */
  finish(player, victory) {
    const r = this.get();
    const top = victory && player.trial >= r.trial && r.trial < MAX_TRIAL;
    const trial = top ? player.trial + 1 : r.trial;
    this.set({ runs: r.runs + 1, wins: r.wins + (victory ? 1 : 0), best: Math.max(r.best, player.round), trial, chosen: top ? trial : r.chosen });
    return { best: player.round > r.best && r.runs > 0, unlocked: top ? trial : 0 };
  },
};
