/* Merryshelf: languages, shared by the games.
   $t('Play') gives the text in the player's language, or the English when there is no translation.
   The words live in /lib/i18n/<game>.<language>.js and are only fetched when they are needed.
   A page that is itself in one language says so with data-lang. Otherwise the order is: ?lang= in the address, the language picked on the site, the browser's languages, English. */
(function () {
  'use strict';
  var HTML = { en: 'en', zh: 'zh-Hans', 'zh-hant': 'zh-Hant', ja: 'ja', ko: 'ko', es: 'es', fr: 'fr', de: 'de', it: 'it', pt: 'pt-BR', ru: 'ru', tr: 'tr', vi: 'vi', id: 'id', th: 'th', hi: 'hi' }, KEY = 'merryshelf-lang', D = {}, miss = {}, me = document.currentScript, root = document.documentElement;
  function code(s) {
    s = String(s || '').toLowerCase().replace(/_/g, '-');
    if (HTML[s]) return s;
    if (/^zh\b/.test(s)) return /hant|-(tw|hk|mo)\b/.test(s) ? 'zh-hant' : 'zh';
    s = s.split('-')[0]; return HTML[s] ? s : null;
  }
  function pick() {
    var q = /[?&]lang=([\w-]+)/.exec(location.search), l = q && code(q[1]), i, L;
    if (l) return l;
    try { if (l = code(localStorage.getItem(KEY))) return l; } catch (e) { }
    for (L = navigator.languages || [navigator.language], i = 0; i < L.length; i++) if (l = code(L[i])) return l;
    return 'en';
  }
  var lang = me && code(me.dataset.lang) || pick(), W = /^(SCRIPT|STYLE|TEXTAREA|SVG|CANVAS|NOSCRIPT)$/i;
  function fill(s, a) { return a.length < 2 ? s : s.replace(/\{(\d)\}/g, function (m, i) { return +i + 1 < a.length ? a[+i + 1] : m; }); }
  function T(s) { var r = s; if (lang !== 'en' && typeof s === 'string') { r = D[s]; if (r === undefined) { r = s; if (/[A-Za-z]/.test(s)) miss[s] = 1; } } return fill(r, arguments); }
  T.lang = lang; T.cjk = /^(zh|ja|ko)/.test(lang); T.miss = miss; T.code = code;
  T.has = function (s) { return D[s] !== undefined; };
  T.add = function (o) { for (var k in o) D[k] = o[k]; };
  /* the same page of the site, in this language */
  T.href = function (path) { return (lang === 'en' ? '' : '/' + lang) + path; };
  /* how long a text takes to read, counted in English letters */
  T.len = function (s) { return s.length + (s.match(/[\u3040-\u30ff\u3400-\u9fff\uac00-\ud7af]/g) || []).length * 1.3; };
  /* some fields of an object, or of every object in a list, in place */
  T.data = function (o, keys) { if (lang !== 'en') (Array.isArray(o) ? o : [o]).forEach(function (x) { keys.forEach(function (k) { if (typeof x[k] === 'string') x[k] = T(x[k]); }); }); return o; };
  /* a small font with just the characters this game needs. It joins the game's own font family, so the styles need no change.
     The weight has to be written just as the family's own @font-face has it, or the browser picks one of the two instead of both */
  T.font = function (family, weight, url, range, style) { try { var f = new FontFace(family, 'url(' + url + ')', { weight: weight, display: 'swap', unicodeRange: range, style: style || 'normal' }); document.fonts.add(f); f.load().catch(function () { }); } catch (e) { } };
  /* everything written in the page itself. data-t marks an element whose text has tags in it */
  T.page = function (top) {
    if (lang === 'en') return;
    function set(v) { return T(v.replace(/\s+/g, ' ').trim()); }
    var at = ['aria-label', 'title', 'alt', 'placeholder', 'data-tip', 'aria-valuetext'];
    function walk(e) {
      if (e.nodeType === 3) { var v = e.nodeValue; if (/[A-Za-z]/.test(v)) e.nodeValue = /^\s*/.exec(v)[0] + set(v) + /\s*$/.exec(v)[0]; return; }
      if (e.nodeType !== 1 || e.hasAttribute('data-en')) return;
      at.forEach(function (a) { var v = e.getAttribute(a); if (v && /[A-Za-z]/.test(v)) e.setAttribute(a, set(v)); });
      if (W.test(e.nodeName)) return;
      if (e.hasAttribute('data-t')) { e.innerHTML = set(e.innerHTML); return; }
      for (var c = e.firstChild, n; c; c = n) { n = c.nextSibling; walk(c); }
    }
    if (!top) { document.title = T(document.title); document.querySelectorAll('a[data-home]').forEach(function (a) { a.setAttribute('href', T.href(a.getAttribute('href'))); }); }
    walk(top || document.body);
  };
  root.lang = HTML[lang]; root.classList.toggle('cjk', T.cjk);
  if (lang === 'ko' || lang === 'ja') { var c = document.createElement('style'); c.textContent = lang === 'ko' ? 'body{word-break:keep-all;overflow-wrap:break-word}' : 'body{word-break:auto-phrase;line-break:strict;overflow-wrap:break-word}'; document.head.insertBefore(c, document.head.firstChild); }
  window.$t = T;
  if (lang !== 'en' && me && me.dataset.game) document.write('<script src="/lib/i18n/' + me.dataset.game + '.' + lang + '.js?' + (me.dataset.v || '') + '"><\/script>');
})();
