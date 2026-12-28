/* Tiny Wonder Toy Shop at Christmas. The shop calls shake() when the snow globe is shaken.
   Always: a hat for Miss Owl, a string of lights along the top of the screen, and Jingle Bells in the music box.
   Secret: shake the snow globe three times and it snows in the whole shop. */
window.FestiveToys = window.Festive && Festive.on ? (function () {
  var css = document.createElement('style'), shakes = 0, last = 0, cv = null, until = 0;
  css.textContent = '#owl::before{content:"";position:absolute;left:50%;top:-34%;width:74%;aspect-ratio:5/4;transform:translateX(-46%) rotate(-8deg);background:url("data:image/svg+xml,' + encodeURIComponent(Festive.HAT.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"')).replace(/'/g, '%27') + '") center/contain no-repeat;pointer-events:none}' +
    '#xl{position:fixed;left:0;right:0;top:0;height:30px;pointer-events:none;opacity:0;transition:opacity .5s;overflow:hidden}body[data-mode=walk].awake #xl{opacity:1}#xl svg{position:absolute;left:0;top:-4px;width:100%;height:100%}' +
    '#xs{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;transition:opacity 1.6s}' + (Festive.calm ? '' : '#xl g{animation:xl 1.8s ease-in-out infinite}#xl g+g{animation-delay:-.6s}#xl g+g+g{animation-delay:-1.2s}@keyframes xl{50%{opacity:.45}}');
  document.head.appendChild(css);
  var l = document.createElement('div'); l.id = 'xl'; l.setAttribute('aria-hidden', 'true');
  function draw() { var w = innerWidth, n = Math.max(3, Math.round(w / 170)), s = w / n, p = 'M0 4', g = ['', '', ''], C = ['#ff5f5f', '#ffd23f', '#57c96a', '#4aa8ff', '#ff9ec4'], k = 0; for (var i = 0; i < n; i++) { p += ' Q' + (i + .5) * s + ' 34 ' + (i + 1) * s + ' 4'; for (var j = 1; j < 5; j++) { var u = j / 5, x = (i + u) * s, y = 4 + 60 * u * (1 - u); g[k % 3] += '<ellipse cx="' + x.toFixed(1) + '" cy="' + (y + 6).toFixed(1) + '" rx="4.2" ry="6" fill="' + C[k++ % 5] + '"/>'; } } l.innerHTML = '<svg viewBox="0 0 ' + w + ' 30" preserveAspectRatio="none"><path d="' + p + '" fill="none" stroke="#1f5b46" stroke-width="2.5"/><g>' + g.join('</g><g>') + '</g></svg>'; }
  draw(); addEventListener('resize', draw); document.body.appendChild(l);
  function snow() {
    until = performance.now() + 14000; if (cv) return; cv = document.createElement('canvas'); cv.id = 'xs'; cv.setAttribute('aria-hidden', 'true'); document.body.appendChild(cv);
    var c = cv.getContext('2d'), n = Festive.calm ? 40 : 130, P = [], t0 = performance.now(), i; for (i = 0; i < n; i++) P.push([Math.random(), -Math.random() * 1.1, .1 + Math.random() * .16, 2 + Math.random() * 4.5, Math.random() * 6.28]);
    (function f(t) {
      if (!cv) return; var w = innerWidth, h = innerHeight, dt = Math.min(.05, (t - t0) / 1000), left = until - t; t0 = t; if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; } else c.clearRect(0, 0, w, h); c.fillStyle = '#fff'; cv.style.opacity = left < 1700 ? 0 : .92; if (left < 0) { cv.remove(); cv = null; return; }
      for (var q = 0; q < n; q++) { var p = P[q]; p[1] += p[2] * dt; if (p[1] > 1.03) { p[1] = -.03; p[0] = Math.random(); } c.beginPath(); c.arc(p[0] * w + Math.sin(t / 1100 + p[4]) * 16, p[1] * h, p[3], 0, 7); c.fill(); } requestAnimationFrame(f);
    })(t0);
  }
  Festive.top = function () { var w = document.getElementById('word').getBoundingClientRect(); return w.height ? w.bottom + 12 : 84; };
  return { shake: Festive.safe(function (sing) { var t = performance.now(); shakes = t - last < 30000 ? shakes + 1 : 1; last = t; if (shakes < 3) return; shakes = 0; snow(); setTimeout(sing, 900); Festive.found('tiny-wonder', 'It’s snowing in the toy shop!'); }) };
})() : null;
