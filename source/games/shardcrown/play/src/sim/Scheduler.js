/**
 * Coroutine scheduler running on simulation time. A task is a generator that
 * yields the number of seconds to wait (0 / undefined = next tick):
 *
 *   sim.run(function* () { sim.cue('windup'); yield 0.4; sim.dealDamage(...); });
 *
 * The code before the first `yield` runs synchronously inside run(). Waits carry
 * their overshoot, so timings never drift with the tick rate.
 */
export class Scheduler {
  constructor() {
    this.tasks = [];
  }

  run(gen, { owner = null, kind = 'task', onDone = null } = {}) {
    const task = { gen, wait: 0, done: false, owner, kind, onDone };
    this._step(task);
    if (!task.done) this.tasks.push(task);
    return task;
  }

  after(delay, fn, opts) {
    return this.run(
      (function* () {
        yield delay;
        fn();
      })(),
      opts,
    );
  }

  cancel(task) {
    if (!task || task.done) return;
    task.done = true;
    // a task can end itself (its own damage kills its owner): let it reach its next yield first
    if (task.running) {
      task.cancelled = true;
      return;
    }
    if (task.gen.return) task.gen.return();
    if (task.onDone) task.onDone(true);
  }

  cancelOwner(owner, kind = null) {
    for (const t of this.tasks) if (t.owner === owner && (!kind || t.kind === kind)) this.cancel(t);
  }

  _step(task) {
    while (!task.done && task.wait <= 1e-9) {
      task.running = true;
      const r = task.gen.next();
      task.running = false;
      if (task.cancelled) {
        if (!r.done && task.gen.return) task.gen.return();
        if (task.onDone) task.onDone(true);
        break;
      }
      if (r.done) {
        task.done = true;
        if (task.onDone) task.onDone(false);
        break;
      }
      const v = typeof r.value === 'number' ? r.value : 0;
      if (v <= 0) {
        task.wait = 1e-6; // resume next tick
        break;
      }
      task.wait += v;
    }
  }

  update(dt) {
    if (!this.tasks.length) return;
    for (const task of this.tasks.slice()) {
      if (task.done) continue;
      task.wait -= dt;
      if (task.wait <= 1e-9) {
        if (task.wait > 0) task.wait = 0;
        this._step(task);
      }
    }
    this.tasks = this.tasks.filter((t) => !t.done);
  }
}
