/**
 * Fixed-step clock. The simulation always advances in steps of exactly `step`
 * seconds; slow-motion, hitstop and the 1x/2x speed toggle only change how many
 * steps run per real second. Outcomes are therefore identical at any playback speed.
 *
 *   const { steps } = clock.advance(realDt);  // run sim.tick() `steps` times
 *   clock.visualDt                            // dt for animations/VFX this frame (0 during hitstop)
 */
export class GameClock {
  constructor(step = 1 / 30) {
    this.step = step;
    this.acc = 0;
    this.speed = 1; // user speed toggle
    this.slow = null; // { factor, remaining (sim seconds) }
    this.hitstop = 0; // real seconds
    this.visualDt = 0;
    this.paused = false;
  }

  slowMo(factor, simSeconds) {
    if (!this.slow || factor <= this.slow.factor) this.slow = { factor, remaining: simSeconds };
    else this.slow.remaining = Math.max(this.slow.remaining, simSeconds);
  }

  hitstopFor(seconds) {
    this.hitstop = Math.max(this.hitstop, seconds);
  }

  get scale() {
    return this.speed * (this.slow ? this.slow.factor : 1);
  }

  reset() {
    this.acc = 0;
    this.slow = null;
    this.hitstop = 0;
  }

  advance(realDt) {
    realDt = Math.min(Math.max(realDt, 0), 0.1);
    if (this.paused) {
      this.visualDt = 0;
      return { steps: 0 };
    }
    if (this.hitstop > 0) {
      this.hitstop -= realDt;
      this.visualDt = 0;
      return { steps: 0 };
    }
    const simDt = realDt * this.scale;
    this.visualDt = simDt;
    if (this.slow) {
      this.slow.remaining -= simDt;
      if (this.slow.remaining <= 0) this.slow = null;
    }
    this.acc += simDt;
    let steps = Math.floor(this.acc / this.step);
    this.acc -= steps * this.step;
    if (steps > 8) steps = 8; // avoid spiral of death after a stall
    return { steps };
  }
}
