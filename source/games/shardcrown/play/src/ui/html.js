/** Small helpers shared by the HTML screens. */
export const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
export const stars = (n) => '★'.repeat(n);
export const el = (tag, cls, html) => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (html != null) e.innerHTML = html;
  return e;
};

/** A Crown Shard: rendered gem with its emblem engraved on top. */
export const gem = (s, cls = '') => `<span class="gem tier-${s.tier} ${cls}" style="--hue:${s.hue}">
  <img src="assets/ui/shards/${s.id}.webp" alt="" draggable="false" onerror="this.remove()">
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="${s.icon}"/></svg></span>`;

export const SKULL_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2C6.8 2 3 5.7 3 10.4c0 3 1.5 5 3.6 6.3V20c0 .8.6 1.4 1.4 1.4h1.4V19h1.4v2.4h2.4V19h1.4v2.4H16c.8 0 1.4-.6 1.4-1.4v-3.3c2.1-1.3 3.6-3.3 3.6-6.3C21 5.7 17.2 2 12 2ZM8.4 13.2a2.2 2.2 0 1 1 0-4.4 2.2 2.2 0 0 1 0 4.4Zm7.2 0a2.2 2.2 0 1 1 0-4.4 2.2 2.2 0 0 1 0 4.4ZM12 16.4l-1.2-2.2h2.4L12 16.4Z"/></svg>';
