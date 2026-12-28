/**
 * EventBus — synchronous publish/subscribe.
 *
 *   const off = bus.on('damage', fn, { priority: 10 });
 *   bus.once('battle:end', fn);
 *   bus.emit('damage', payload);   // returns payload (handy for cancellable "intent" objects)
 *   bus.on('*', (payload, type) => log(type, payload));   // wildcard (logging / replays)
 *
 * Listeners run in descending priority on a snapshot, so (un)subscribing inside a
 * handler is safe. Two kinds of bus exist at runtime: the long-lived app bus (UI,
 * game state) and one short-lived simulation bus per battle.
 */
export class EventBus {
  constructor(name = 'bus') {
    this.name = name;
    this._map = new Map();
  }

  on(type, fn, { priority = 0, once = false } = {}) {
    const list = this._map.get(type) || [];
    list.push({ fn, priority, once, dead: false });
    list.sort((a, b) => b.priority - a.priority); // stable sort keeps insertion order per priority
    this._map.set(type, list);
    return () => this.off(type, fn);
  }

  once(type, fn, opts = {}) {
    return this.on(type, fn, { ...opts, once: true });
  }

  off(type, fn) {
    const list = this._map.get(type);
    if (!list) return;
    const i = list.findIndex((l) => l.fn === fn && !l.dead);
    if (i >= 0) {
      list[i].dead = true;
      list.splice(i, 1);
    }
  }

  emit(type, payload) {
    const list = this._map.get(type);
    if (list && list.length) {
      for (const l of list.slice()) {
        if (l.dead) continue;
        if (l.once) this.off(type, l.fn);
        l.fn(payload, type);
      }
    }
    if (type !== '*') {
      const wild = this._map.get('*');
      if (wild && wild.length) for (const l of wild.slice()) if (!l.dead) l.fn(payload, type);
    }
    return payload;
  }

  clear() {
    for (const list of this._map.values()) for (const l of list) l.dead = true;
    this._map.clear();
  }
}
