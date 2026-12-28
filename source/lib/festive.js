/* Merryshelf: the Christmas switch, shared by every game.
   MODE: 'auto' = on in December (by the player's own clock), 'on' = always, 'off' = never.
   A player can overrule it with the button on the home page, or with ?xmas=on, ?xmas=off or ?xmas=auto in the address. */
(function () {
  'use strict';
  var MODE = 'auto', GAMES = ['little-light', 'plaster-pals', 'shardcrown', 'tiny-wonder', 'island-snake', 'whale-bus'], KEY = 'merry-festive', FOUND = 'merry-secrets';
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function put(k, v) { try { if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { } }
  var q = /[?&]xmas=(on|off|auto)\b/.exec(location.search); if (q) put(KEY, q[1] === 'auto' ? null : q[1]);
  var december = new Date().getMonth() === 11, said = get(KEY) || (q && q[1] !== 'auto' ? q[1] : null);
  function list() { return (get(FOUND) || '').split(',').filter(function (g, i, a) { return GAMES.indexOf(g) >= 0 && a.indexOf(g) === i; }); }
  var F = window.Festive = {
    on: said ? said === 'on' : MODE === 'on' || (MODE === 'auto' && december),
    season: MODE === 'on' || (MODE === 'auto' && december),
    games: GAMES, list: list, calm: !!(window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches),
    set: function (on) { F.on = on; put(KEY, on === F.season ? null : on ? 'on' : 'off'); document.documentElement.classList.toggle('xmas', on); },
    /* a secret was found: remember it and, unless quiet, say so. Returns true the first time */
    found: function (game, text, quiet) { var l = list(), first = l.indexOf(game) < 0; if (first) { l.push(game); put(FOUND, l.join(',')); } if (!quiet) F.say(text, !first ? '' : window.$t ? $t('Christmas secret {0} of {1}', l.length, GAMES.length) : 'Christmas secret ' + l.length + ' of ' + GAMES.length); return first; },
    say: function (text, small) {
      var b = document.getElementById('xmas-say'); if (!b) {
        b = document.createElement('div'); b.id = 'xmas-say'; b.setAttribute('role', 'status');
        b.style.cssText = 'position:fixed;left:50%;top:calc(env(safe-area-inset-top,0px) + 74px);transform:translate(-50%,-14px);z-index:99999;width:max-content;max-width:min(420px,calc(100vw - 40px));padding:11px 22px 12px;border-radius:20px;background:#fff4d2;color:#1c2350;font:600 17px/1.35 Fredoka,ui-rounded,system-ui,sans-serif;text-align:center;box-shadow:0 10px 30px rgba(10,14,44,.35);opacity:0;transition:opacity .3s,transform .3s;pointer-events:none';
        document.body.appendChild(b);
      }
      if (F.top) b.style.top = F.top() + 'px';
      b.textContent = ''; b.appendChild(document.createTextNode(text)); if (small) { var s = document.createElement('div'); s.textContent = small; s.style.cssText = 'font-weight:500;font-size:14px;color:#a3202c'; b.appendChild(s); }
      clearTimeout(F._t); setTimeout(function () { b.style.opacity = 1; b.style.transform = 'translate(-50%,0)'; }, 30); F._t = setTimeout(function () { b.style.opacity = 0; b.style.transform = 'translate(-50%,-14px)'; }, 4600);
    },
    /* run something festive; if it ever breaks, the game carries on without it */
    safe: function (f) { return function () { if (!f) return; try { return f.apply(this, arguments); } catch (e) { f = null; if (window.console) console.warn('Christmas extra switched off:', e && e.message); } }; },
    HAT: '<svg viewBox="0 0 100 80" aria-hidden="true"><path d="M16 62C20 30 38 8 62 10c18 2 26 16 28 34l-9 2C78 36 73 31 67 31c6 9 9 20 10 31z" fill="#d3212f"/><path d="M62 10c-9 8-12 25-10 52H34C35 34 44 14 62 10z" fill="#b01624" opacity=".45"/><rect x="8" y="57" width="78" height="19" rx="9.5" fill="#fff"/><circle cx="87" cy="47" r="10" fill="#fff"/></svg>'
  };
  document.documentElement.classList.toggle('xmas', F.on);
})();
