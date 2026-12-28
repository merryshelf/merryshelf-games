import { Game } from './game/Game.js';
import { CROWN_SVG } from './ui/FrontEnd.js';
import { TIPS } from './data/lore.js';

/**
 * Entry point. URL options:
 *   ?seed=123      fixed run seed (shop, enemies and battles become reproducible)
 *   ?demo / #demo  start with the showcase: three ready-made armies, one after the other
 *   ?manifest=url  load a different asset manifest
 */
const params = new URLSearchParams(location.search);
const loading = document.getElementById('loading');
const msg = loading.querySelector('.load-msg');
const bar = loading.querySelector('.load-bar i');
loading.querySelector('.load-crown').innerHTML = CROWN_SVG;
loading.querySelector('.load-tip').textContent = $t(TIPS[Math.floor(Math.random() * TIPS.length)]);

function fail(err) {
  console.error(err);
  msg.textContent = $t('Could not start: {0}. Serve the folder over HTTP (npm start) and use a WebGL browser.', err.message);
  loading.classList.add('error');
}

const hot = window.claude && window.claude.hot;
let game = null;

/** Boot; `saved` is run state handed back after the page was reloaded by a new version. */
function start(saved = {}) {
  game = new Game({
    container: document.getElementById('app'),
    seed: params.has('seed') ? Number(params.get('seed')) : null,
    manifestUrl: params.get('manifest') || 'assets/manifest.json',
  });
  window.shardcrown = game; // handy from the dev console
  game
    .boot((text, frac) => {
      if (text) msg.textContent = text;
      if (frac != null && bar) bar.style.width = `${Math.round(frac * 100)}%`;
    })
    .then(() => {
      if (saved && saved.player) game.restore(saved);
      else if (params.has('demo') || location.hash === '#demo') game.startDemo();
      loading.classList.add('done');
      setTimeout(() => loading.remove(), 600);
    })
    .catch(fail);
}

if (hot && hot.snapshot) hot.snapshot(() => (game && game.player ? game.serialize() : {}));
if (hot && hot.ready) hot.ready(start);
else {
  if (window.Festive && window.Festive.on) await import('./festive.js').catch((e) => console.warn(e)); // Christmas looks
  start((hot && hot.data) || {});
}
