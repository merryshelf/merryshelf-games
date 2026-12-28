/* Plaster Pals at Christmas. Loaded after world.js, before the game itself.
   Always: gift-wrapped kits, Christmas names on the dice, snowflakes when a pal is finished (the colors and stamps are in ui.js and paint.js).
   Secret: give a pal a reindeer's name and its nose lights up. */
if (window.Festive && Festive.on) (function () {
  const flake = (() => {
    const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'); x.translate(32, 32); x.strokeStyle = '#fff'; x.lineWidth = 4; x.lineCap = 'round';
    for (let i = 0; i < 6; i++) { x.rotate(PI / 3); x.beginPath(); x.moveTo(0, 0); x.lineTo(0, -27); x.moveTo(0, -14); x.lineTo(7, -21); x.moveTo(0, -14); x.lineTo(-7, -21); x.stroke(); } return new THREE.CanvasTexture(c);
  })();
  /* wrapping paper */
  function flakeOn(x, cx, cy, s, rot) { x.save(); x.translate(cx, cy); x.rotate(rot); x.lineCap = 'round'; x.lineWidth = s * .13; x.beginPath(); for (let i = 0; i < 6; i++) { x.rotate(PI / 3); x.moveTo(0, 0); x.lineTo(0, -s * .62); x.moveTo(0, -s * .34); x.lineTo(s * .17, -s * .5); x.moveTo(0, -s * .34); x.lineTo(-s * .17, -s * .5); } x.stroke(); x.restore(); }
  const plain = boxPattern;
  boxPattern = function (x, w, h) {
    try { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#d5343f'); g.addColorStop(1, '#9c1c2c'); x.fillStyle = g; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(255,255,255,.2)'; const s = 96; for (let j = 0; j * s * .8 < h + s; j++) for (let i = 0; i * s < w + s; i++) flakeOn(x, i * s + (j % 2) * s / 2, j * s * .8, s * .46, ((i * 7 + j * 3) % 5) * .2); }
    catch (e) { plain(x, w, h); }
  };
  addEventListener('DOMContentLoaded', Festive.safe(() => {
    Object.values(KITS).forEach(k => k.names = k.names.concat('Holly', 'Noel', 'Blitzen'));
    /* the nose: a soft red light on the pal, not paint, so the painting underneath is never changed */
    let glow = null; const isHe = () => /^(dasher|dancer|prancer|vixen|comet|cupid|donner|donder|dunder|blitzen|blixem|rudolph|rudolf|reindeer|rodolfo|reno|cometa|cupido|trueno|relámpago|鲁道夫|魯道夫|驯鹿|馴鹿|彗星|丘比特|闪电|閃電|ルドルフ|トナカイ|ダッシャー|ダンサー|プランサー|ヴィクセン|ビクセン|コメット|キューピッド|ドナー|ドンダー|ブリッツェン|루돌프|순록|대셔|댄서|프랜서|빅센|코멧|큐피드|도너|돈더|블리첸)$/i.test((G.nm || '').trim());
    const redT = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(255,40,24,.75)'); g.addColorStop(.35, 'rgba(255,40,24,.42)'); g.addColorStop(1, 'rgba(255,40,24,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(c); })();
    const clampN = v => Math.max(0, Math.min(1, v)), make = () => { /* a shiny red ball with a soft red light around it */
      const o = new THREE.Group(), ball = (r, c, x, y, z) => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 24, 18), new THREE.MeshBasicMaterial({ color: c, toneMapped: false })); m.position.set(x, y, z); o.add(m); return m; };
      const h = new THREE.Sprite(new THREE.SpriteMaterial({ map: redT, transparent: true, depthWrite: false, depthTest: false, toneMapped: false })); h.scale.setScalar(.56); h.renderOrder = 6; o.add(h);
      /* the light fades as the nose turns away, so it never shines through the back of the head */
      const to = new THREE.Vector3(), f = G.face || 0; h.onBeforeRender = (r, s, cam) => { h.getWorldPosition(to); to.subVectors(cam.position, to).normalize(); const a = f + palG.rotation.y, d = to.x * Math.sin(a) + to.z * Math.cos(a); h.material.opacity = clampN((d + .1) / .5); }; ball(.082, 0xe8261a, 0, 0, 0).renderOrder = 7; ball(.02, 0xffd9d0, Math.sin(f + .5) * .062, .045, Math.cos(f + .5) * .062).renderOrder = 7; return o;
    };
    function nose() {
      const D = G.D, part = ['nose', 'beak', 'snout', 'muzzle'].map(n => D.names.indexOf(n)).find(i => i >= 0), f = new THREE.Vector3(Math.sin(G.face || 0), 0, Math.cos(G.face || 0)), at = i => new THREE.Vector3(D.pos[i * 3], D.pos[i * 3 + 1], D.pos[i * 3 + 2]); let best = -1e9, tip = null;
      if (part !== undefined) { const w = D.w[part >> 2], c = part & 3; let m = 0; for (let i = 0; i < D.nu; i += 2) m = Math.max(m, w[i * 4 + c]); const near = []; for (let i = 0; i < D.nu; i++) if (w[i * 4 + c] > m * .6) { const p = at(i), d = p.dot(f); near.push([p, d]); if (d > best) best = d; } const mid = new THREE.Vector3(); let n = 0; for (const [p, d] of near) if (d > best - .09) { mid.add(p); n++; } if (n) tip = mid.multiplyScalar(1 / n); }
      if (!tip) { const y = D.eyes.reduce((s, e) => s + e[1], 0) / D.eyes.length, r = D.eyes[0][3]; for (let i = 0; i < D.nu; i++) { const p = at(i); if (p.y < y && p.y > y - r * 5) { const d = p.dot(f); if (d > best) { best = d; tip = p; } } } }
      return tip && tip.addScaledVector(f, .02);
    }
    function show() {
      if (!isHe() || !G.D) { if (glow) { palG.remove(glow); glow = null; wake(300); } return false; }
      if (!glow) { const p = nose(); if (!p) return false; glow = make(); glow.position.copy(p); palG.add(glow); wake(900); return true; }
      return false;
    }
    const tune = () => { if (!ready()) return; const t = AC.currentTime + .1; [[0, 4], [1, 4], [2, 4], [4, 4], [5, 4], [6, 4], [8, 4], [9, 7], [10, 0], [11.5, 2], [12, 4]].forEach(([b, n]) => send(tone(hz(n + 12), t + b * .19, .5, .1, 'sine', fxBus, .005), .6)); };
    const rename0 = rename, cheer0 = cheer, set0 = setPal, shine = Festive.safe(() => { if (show()) { tune(); Festive.found('plaster-pals', $t('A reindeer! Look at that nose glow.')); } });
    rename = nm => { rename0(nm); shine(); };
    setPal = (k, D) => { if (glow) { palG.remove(glow); glow = null; } set0(k, D); };
    const snow = Festive.safe(() => { const H = G.D.hi[1]; for (let i = 0; i < 12; i++) sparkle(new THREE.Vector3((rnd() - .5) * 2.6, H * (.7 + rnd() * .5), (rnd() - .5) * 2.2), .16 + rnd() * .16, new THREE.Vector3((rnd() - .5) * .4, -.35 - rnd() * .35, (rnd() - .5) * .4), 0xffffff, flake, true); });
    cheer = quiet => { cheer0(quiet); snow(); shine(); };
  }));
})();
