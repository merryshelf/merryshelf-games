/* Island Snake at Christmas. The game hands over its scene and calls back; scores, speed and rules are untouched.
   Always: Santa hat, light snow, lights on the fence, three Christmas treats among the fruit.
   Secret: eat three Christmas treats in one round and the island gets a snow day. */
window.FestiveSnake = function (g) {
  var T3 = g.THREE, scene = g.scene, N = g.N, sp = g.sp, bx = g.bx, T = g.T, calm = Festive.calm, treats = 0, day = 0, dayTo = 0;
  function mesh(geo, c, k) { var m = new T3.Mesh(geo, T(c)); return k ? g.outlined(m, k) : m; }
  Festive.top = function () { return Math.max(12, g.view.getBoundingClientRect().top + 14); };
  /* the party hat becomes a Santa hat */
  while (g.hat.children.length) g.hat.remove(g.hat.children[0]);
  var cone = mesh(new T3.ConeGeometry(.36, .8, 12), 0xd3212f, 1.1); cone.position.y = .42; g.hat.add(cone);
  var brim = mesh(new T3.TorusGeometry(.33, .11, 8, 18), 0xffffff, 1.08); brim.rotation.x = Math.PI / 2; brim.position.y = .06; g.hat.add(brim); g.hat.add(sp(.15, 0xffffff, 0, .86, 0, null, 1.15));
  /* treats: worth the same as the other food */
  var treat = [
    { n: 'Candy cane', e: '🍭', p: 2, x: 1, b: function (o) { var i, c; for (i = 0; i < 5; i++) { c = mesh(new T3.CylinderGeometry(.1, .1, .16, 10), i % 2 ? 0xffffff : 0xd3212f, 1.25); c.position.set(-.16, .08 + i * .16, 0); o.add(c); } for (i = 0; i < 5; i++) { var a = Math.PI * (1 - i / 4); c = sp(.115, i % 2 ? 0xd3212f : 0xffffff, .04 + Math.cos(a) * .2, .84 + Math.sin(a) * .2, 0, null, 1.2); o.add(c); } } },
    { n: 'Gingerbread man', e: '🍪', p: 2, x: 1, b: function (o) { var B = 0xb06a32; o.add(sp(.24, B, 0, .86, 0, [1, 1, .45], 1.14)); o.add(sp(.24, B, 0, .48, 0, [1, 1.25, .45], 1.14)); [-1, 1].forEach(function (s) { o.add(sp(.12, B, s * .27, .56, 0, [1.4, .8, .8], 1.2)); o.add(sp(.13, B, s * .13, .16, 0, [.9, 1.3, .8], 1.2)); o.add(sp(.035, 0xffffff, s * .09, .9, .11)); }); [.4, .54].forEach(function (y) { o.add(sp(.04, 0xd3212f, 0, y, .12)); }); } },
    { n: 'Present', e: '🎁', p: 3, x: 1, b: function (o) { o.add(g.outlined(bx(.62, .52, .62, 0x1f8a4c, 0, .28, 0), 1.09)); o.add(bx(.14, .54, .64, 0xffd23f, 0, .285, 0)); o.add(bx(.64, .54, .14, 0xffd23f, 0, .285, 0)); [-1, 1].forEach(function (s) { var l = sp(.14, 0xffd23f, s * .13, .63, 0, [1.3, .8, .6], 1.15); l.rotation.z = s * .5; o.add(l); }); } }];
  g.FOODS.push.apply(g.FOODS, treat.concat(treat)); /* twice, so about two in five are Christmas ones */
  /* snow, falling around wherever the camera is */
  var n = calm ? 90 : 240, B = [34, 17, 34], pos = new Float32Array(n * 3), v = [], i, c = document.createElement('canvas'); c.width = c.height = 32; var x = c.getContext('2d'), gr = x.createRadialGradient(16, 16, 0, 16, 16, 15); gr.addColorStop(0, '#fff'); gr.addColorStop(.55, '#fff'); gr.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = gr; x.fillRect(0, 0, 32, 32);
  for (i = 0; i < n; i++) { pos[i * 3] = (Math.random() - .5) * B[0]; pos[i * 3 + 1] = Math.random() * B[1]; pos[i * 3 + 2] = (Math.random() - .5) * B[2]; v.push([1.1 + Math.random() * 1.3, Math.random() * 6.28]); }
  var sg = new T3.BufferGeometry(); sg.setAttribute('position', new T3.BufferAttribute(pos, 3)); var snow = new T3.Points(sg, new T3.PointsMaterial({ size: .3, map: new T3.CanvasTexture(c), transparent: true, depthWrite: false, opacity: .9 })); snow.frustumCulled = false; snow.renderOrder = 4; scene.add(snow);
  /* a string of lights along the fence */
  var C = [0xff4d4d, 0xffd23f, 0x4fd37a, 0x4aa8ff, 0xff8ad0].map(function (h) { return new T3.Color(h); }), spots = []; for (i = -N / 2 + 1; i < N / 2; i += 2) [-1, 1].forEach(function (s) { spots.push([i, s * (N / 2 + .18)], [s * (N / 2 + .18), i]); });
  var bulbs = new T3.InstancedMesh(new T3.SphereGeometry(.17, 10, 8), new T3.MeshBasicMaterial({ color: 0xffffff }), spots.length), d = new T3.Object3D(), k = new T3.Color(), beat = -1; spots.forEach(function (q, j) { d.position.set(q[0], .56, q[1]); d.updateMatrix(); bulbs.setMatrixAt(j, d.matrix); }); bulbs.frustumCulled = false; scene.add(bulbs);
  function light(b) { for (var j = 0; j < spots.length; j++) { k.copy(C[(j >> 1) % 5]); if (!calm && ((j >> 1) + b) % 3 === 0) k.multiplyScalar(.6); bulbs.setColorAt(j, k); } bulbs.instanceColor.needsUpdate = true; } light(0);
  /* the snow day: a white blanket over the meadow, and a candy-cane snake */
  var white = new T3.Mesh(new T3.PlaneGeometry(N, N), new T3.MeshBasicMaterial({ color: 0xf2f8ff, transparent: true, opacity: 0, depthWrite: false })); white.rotation.x = -Math.PI / 2; white.position.y = .012; white.visible = false; scene.add(white);
  function tune() { [[0, 64], [.2, 64], [.4, 64], [.8, 64], [1, 64], [1.2, 64], [1.6, 64], [1.8, 67], [2, 60], [2.3, 62], [2.4, 64]].forEach(function (q) { setTimeout(function () { var f = 880 * Math.pow(2, (q[1] - 69) / 12) * 2; g.snd('triangle', f, f * .998, .45, .12); }, q[0] * 1000); }); }
  return {
    /* a new round starts green again */
    reset: function () { treats = 0; dayTo = 0; },
    eat: function (t) {
      if (!t.x || ++treats !== 3) return; dayTo = 1; g.cBase.set('#ffffff'); g.cStripe.set('#d3212f'); g.headMat.color.set('#d3212f'); g.last.textContent = $t('❄️ Snow day!'); tune(); Festive.found('island-snake', $t('Snow day! You’re a candy cane now.'));
    },
    frame: function (t, dt, cx, cz) {
      for (var j = 0; j < n; j++) { var y = pos[j * 3 + 1] - v[j][0] * dt * (1 + day); if (y < 0) y += B[1]; pos[j * 3 + 1] = y; pos[j * 3] += Math.sin(t / 900 + v[j][1]) * dt * .5; } sg.attributes.position.needsUpdate = true; snow.position.set(Math.round(cx / 4) * 4, 0, Math.round(cz / 4) * 4 + 2);
      if (day !== dayTo) { day += Math.sign(dayTo - day) * Math.min(dt * .7, Math.abs(dayTo - day)); if (dayTo === 0) day = 0; white.material.opacity = day * .8; white.visible = day > 0; }
      var b = Math.floor(t / 650); if (b !== beat) { beat = b; light(b); }
    }
  };
};
