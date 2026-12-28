/**
 * Minimal finite state machine. A state is a plain object:
 *   { enter(ctx, params, prev), update(ctx, dt), exit(ctx, next) }
 * Transitions requested while another transition is running are queued, so a
 * state may call fsm.go() from inside enter() safely.
 */
export class StateMachine {
  constructor(ctx, bus = null) {
    this.ctx = ctx;
    this.bus = bus;
    this.states = new Map();
    this.current = null;
    this.name = null;
    this._busy = false;
    this._queue = [];
  }

  add(name, state) {
    this.states.set(name, state);
    state.fsm = this;
    return this;
  }

  go(name, params) {
    if (!this.states.has(name)) throw new Error(`Unknown state "${name}"`);
    if (this._busy) {
      this._queue.push([name, params]);
      return;
    }
    this._busy = true;
    const prev = this.name;
    if (this.current && this.current.exit) this.current.exit(this.ctx, name);
    this.name = name;
    this.current = this.states.get(name);
    if (this.current.enter) this.current.enter(this.ctx, params, prev);
    if (this.bus) this.bus.emit('state:enter', { name, prev });
    this._busy = false;
    if (this._queue.length) {
      const [n, p] = this._queue.shift();
      this.go(n, p);
    }
  }

  is(name) {
    return this.name === name;
  }

  update(dt) {
    if (this.current && this.current.update) this.current.update(this.ctx, dt);
  }
}
