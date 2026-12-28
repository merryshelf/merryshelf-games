/* Plaster Pals: the game itself. Phases: box -> opening -> break -> dust -> paint -> done. */
const KITS = {
  trex: { n: 'T. rex', shape: 'boulder', shot: .95, flip: 'z', names: ['Rexy', 'Chomp', 'Tiny', 'Duke'] }, puppy: { n: 'Puppy', shape: 'brick', names: ['Biscuit', 'Waffles', 'Scout', 'Pickle'] }, piggy: { n: 'Piggy', shape: 'brick', names: ['Truffle', 'Dumpling', 'Peaches', 'Hamlet'] },
  bunny: { n: 'Bunny', shape: 'brick', names: ['Clover', 'Marshmallow', 'Thistle', 'Nibbles'] }, kitty: { n: 'Kitty', shape: 'brick', names: ['Mochi', 'Pepper', 'Whisker', 'Tofu'] }, teddy: { n: 'Teddy bear', shape: 'brick', names: ['Barnaby', 'Button', 'Maple', 'Hugo'] },
  fox: { n: 'Fox', shape: 'brick', names: ['Rusty', 'Hazel', 'Ember', 'Juniper'] }, penguin: { n: 'Penguin', shape: 'egg', names: ['Waddles', 'Pebble', 'Flip', 'Iggy'] }, owl: { n: 'Owl', shape: 'egg', names: ['Hoot', 'Olive', 'Archie', 'Luna'] },
  elephant: { n: 'Elephant', shape: 'brick', shot: .12, names: ['Peanut', 'Ellie', 'Gus', 'Tulip'] }, turtle: { n: 'Turtle', shape: 'boulder', names: ['Sheldon', 'Mossy', 'Pokey', 'Kelp'] }, dragon: { n: 'Baby dragon', shape: 'egg', names: ['Cinder', 'Sprout', 'Smudge', 'Zephyr'] }
};
// "a" and "an" in the languages that have them: for most animals, for the ones in the list
const AN = { es: ['un ', 'una ', ['turtle']], fr: ['un ', 'une ', ['turtle']], de: ['ein ', 'eine ', ['owl', 'turtle']], it: ['un ', 'una ', ['fox', 'turtle']], pt: ['um ', 'uma ', ['fox', 'owl', 'turtle']], tr: ['bir ', '', []], vi: ['một chú ', '', []], id: ['seekor ', '', []], nl: ['een ', '', []] };
const KEYS = Object.keys(KITS), small = s => $t.lang === 'de' ? s : s.toLocaleLowerCase(document.documentElement.lang), low = k => k === 'trex' && !$t.cjk && $t.lang !== 'ru' ? 'T. rex' : small($t(KITS[k].n)), aOr = k => ($t.cjk ? '' : AN[$t.lang] ? AN[$t.lang][+AN[$t.lang][2].includes(k)] : $t.lang !== 'en' ? '' : /^[aeo]/i.test(low(k)) ? 'an ' : 'a ') + low(k), namesOf = k => KITS[k].names.map(n => $t(n)); // names are kept in the save as the player saw them, the kinds of animal in English
const PART = { innerEar: 'inner ears', tailTip: 'tail tip', logEnd: 'end of the log', scarfStripes: 'scarf stripes', trunkRings: 'trunk rings', wingWeb: 'wing skin', tuft: 'hair', tufts: 'ear tufts', pads: 'paw pads', beans: 'toe beans', tag: 'name tag', bow: 'bow tie' };
const TAPS = 7, SHARE = [.05, .09, .13, .16, .18, .19], TAP_GAP = 240, WIDTH = { b: [.065, .13, .25], s: [.12, .22, .36], e: [.09, .19, .34], k: [.13, .21, .34] }, DUSTW = .52;

const G = { phase: 'load', k: '', seed: 1, D: null, id: 0, nm: '', saved: true };
let clock = 0, awake = 0, lastIn = 0, lastDraw = 0;
const wake = (ms = 400) => { awake = Math.max(awake, clock + ms); }, touchClock = () => { lastIn = clock; wake(600); };

/* ---------- the pal on the plate ---------- */
const TEX = OPT.tex || (COARSE || Math.min(screen.width, screen.height) < 700 ? 1536 : 2048), painter = new Painter(R, Math.min(TEX, R.capabilities.maxTextureSize));
const palG = new THREE.Group(), palM = palMaterial(painter), palMesh = new THREE.Mesh(new THREE.BufferGeometry(), palM), eyes = [], EYE = [.030, .019, .013]; palMesh.castShadow = palMesh.receiveShadow = true; palMesh.frustumCulled = false; palG.add(palMesh); palG.visible = false; stage.add(palG); live.push(palM);
painter.onEye = op => eyes.forEach(e => op ? e.u.uIris.value.copy(LC(op.c)) : e.u.uIris.value.setRGB(...EYE));
const PU = palM.userData.u;
function palGeometry(D) {
  if (D.geo) return D.geo; const g = D.geo = new THREE.BufferGeometry(); for (const [k, a, n] of [['position', D.pos, 3], ['normal', D.nor, 3], ['uv', D.uv, 2], ['ao', D.ao, 1]]) g.setAttribute(k, new THREE.BufferAttribute(a, n));
  D.w.forEach((w, i) => g.setAttribute('w' + i, new THREE.BufferAttribute(w, 4, true))); g.setIndex(new THREE.BufferAttribute(D.idx, 1)); return g;
}
function setPal(k, D) {
  G.k = k; G.D = D; D.flip = KITS[k].flip || 'x'; palMesh.geometry = palGeometry(D); painter.setPal(D); palG.position.set(0, 0, 0); palG.rotation.set(0, 0, 0); palG.scale.setScalar(1);
  eyes.splice(0).forEach(e => { palG.remove(e.m); e.m.geometry.dispose(); e.m.material.dispose(); live.splice(live.indexOf(e.m.material), 1); });
  let gx = 0, gz = 0;
  D.eyes.forEach(q => {
    const mat = eyeMaterial(painter), m = new THREE.Mesh(new THREE.SphereGeometry(q[3], 40, 28), mat), u = mat.userData.u; m.position.set(q[0], q[1], q[2]); m.castShadow = true; u.uGaze.value.set(q[4], q[5], q[6]).normalize(); gx += q[4]; gz += q[6]; live.push(mat);
    /* the lid takes its colour from the head just above the eye */
    const g = u.uGaze.value, r = q[3]; for (const up of [1.35, 1.7, 1.1]) { const h = castBVH(D.bvh, q[0] + g.x * 1.2, q[1] + r * up + g.y * 1.2, q[2] + g.z * 1.2, -g.x, -g.y, -g.z); if (!h) continue; const a = D.idx[h.tri] * 2; u.uLid.value.set(D.uv[a], D.uv[a + 1]); break; }
    palG.add(m); eyes.push({ m, u, p: m.position, r });
  });
  G.face = Math.atan2(gx, gz); let r = 0; for (let i = 0; i < D.nu; i++) r = Math.max(r, Math.hypot(D.pos[i * 3], D.pos[i * 3 + 2])); G.r = r;
  /* a spread of points used to tell how much dust has been brushed off */
  G.pts = []; const S = seeded(5); for (let n = 0; n < 5000 && G.pts.length < 520; n++) { const i = S() * D.nu | 0; if (D.ao[i] > .42 && D.nor[i * 3 + 1] > -.45) G.pts.push([i, 1]); }
  painter.dustAll(true); PU.uDust.value = 1; PU.uHi.value = -1; eyes.forEach(e => e.u.uDust.value = 1); applyLight();
}
const photoYaw = () => (KITS[G.k].shot || .5) - (G.face || 0);

/* ---------- the camera: whatever matters fills the space the panels leave free ---------- */
const view = { w: 3, h: 3, ty: 1.5, dep: 1, d: 14, cy: 0, el: .3 }, goal = { w: 2, h: 2, ty: 1.5, dep: 1, el: .3 }; let zoom = 1, zoomT = 1, panX = 0, panY = 0, yaw = 0, yawV = 0, yawGoal = null, elev = .3, shakeA = 0, free = { top: 66, bottom: 0, right: 0 };
const TN = Math.tan(cam.fov * PI / 360);
function measure() {
  const H = innerHeight, side = innerHeight <= 480 && innerWidth >= 620, d = $('#dock'); let b = 0, r = 0;
  if (!d.hidden) { const top = [...d.children].filter(e => !e.hidden).map(e => e.id === 'acts' ? e.getBoundingClientRect().top + 14 : e.getBoundingClientRect().top); if (side && G.phase === 'paint') r = d.offsetWidth; else if (top.length) b = H - Math.min(...top); }
  free = { top: 60, bottom: Math.max(b, 18), right: r }; document.documentElement.style.setProperty('--dock', (b || 60) + 'px'); wake(900);
}
function aimCamera(snap) {
  if (G.phase === 'box' || G.phase === 'opening') { const h = kitParts.h; Object.assign(goal, { w: Math.max(2.1, Math.hypot(block.half[0], block.half[2]) * .92), h: h * .70, ty: h * .53, dep: block.half[2] * 1.2, el: .30 }); }
  else if (G.phase === 'break') Object.assign(goal, { w: Math.max(2, Math.hypot(block.half[0], block.half[2]) * .95), h: block.half[1] * 1.36, ty: block.center.y, dep: block.half[2] * 1.2, el: .30 });
  else if (G.D) { const H = G.D.hi[1]; Object.assign(goal, { w: Math.max(1.35, G.r * (cam.aspect < .8 ? (G.r > 2.4 ? .76 : .86) : 1)), h: H * .60, ty: H * .5, dep: G.r * .8, el: G.phase === 'done' ? .2 : .24 }); }
  if (snap) { Object.assign(view, { w: goal.w, h: goal.h, ty: goal.ty, dep: goal.dep, el: goal.el, cy: null }); }
  elev = goal.el; wake(1500);
}
const pxPerUnit = () => innerHeight / (2 * TN * view.d) * zoom;
function layout(dt = 1, C = cam, W = innerWidth, H = innerHeight, F = free) {
  const k = 1 - Math.exp(-dt * 4.2); for (const p of ['w', 'h', 'ty', 'dep']) view[p] += (goal[p] - view[p]) * k;
  const aH = Math.max(120, H - F.top - F.bottom), aW = W - F.right, cy = F.top + aH / 2, cx = aW / 2; view.d = Math.max(view.h * H / (TN * aH), view.w * H / (TN * aW * .92)) + view.dep * .75;
  if (view.cy === null || view.cy === undefined) { view.cy = cy; view.cx = cx; } view.cy += (cy - view.cy) * k; view.cx += (cx - view.cx) * k;
  C.position.set(0, view.ty + view.d * Math.sin(elev), view.d * Math.cos(elev)); C.lookAt(0, view.ty, 0); C.aspect = W / H; C.zoom = zoom;
  let ox = W / 2 - view.cx - panX, oy = H / 2 - view.cy - panY; if (shakeA > 0) { ox += (rnd() - .5) * shakeA; oy += (rnd() - .5) * shakeA; }
  C.setViewOffset(W, H, ox, oy, W, H); C.updateMatrixWorld(); return Math.abs(goal.h - view.h) + Math.abs(goal.ty - view.ty) + Math.abs(goal.w - view.w) + Math.abs(cy - view.cy) * .02 > .01;
}
function zoomAt(z, x, y) { z = cl(z, .7, 5); const qx = x - (view.cx + panX), qy = y - (view.cy + panY), k = z / zoom; panX += qx * (1 - k); panY += qy * (1 - k); zoom = z; clampPan(); touchClock(); }
function clampPan() { const m = Math.max(0, zoom - 1), px = pxPerUnit() / zoom, a = view.w * px * m, b = view.h * px * m; panX = cl(panX, -a, a); panY = cl(panY, -b, b); }
function resetView() { zoom = 1; panX = panY = 0; }
let ratio = OPT.ratio || Math.min(devicePixelRatio || 1, 2);
function resize() { R.setPixelRatio(ratio); R.setSize(innerWidth, innerHeight, false); measure(); aimIf(); }
const aimIf = () => { if (G.phase !== 'load') aimCamera(); };
addEventListener('resize', resize);

/* ---------- finding what is under the pointer ---------- */
const RC = new THREE.Raycaster(), INV = new THREE.Matrix4(), RO = new THREE.Vector3(), RD = new THREE.Vector3(), PT = new THREE.Vector2();
function aimRay(x, y, C = cam) { PT.set(x / innerWidth * 2 - 1, 1 - y / innerHeight * 2); stage.updateMatrixWorld(true); RC.setFromCamera(PT, C); }
function palHit(x, y) {
  aimRay(x, y); INV.copy(palG.matrixWorld).invert(); RO.copy(RC.ray.origin).applyMatrix4(INV); RD.copy(RC.ray.direction).transformDirection(INV); const D = G.D, h = castBVH(D.bvh, RO.x, RO.y, RO.z, RD.x, RD.y, RD.z); let t = h ? h.t : 1e9, eye = -1;
  eyes.forEach((e, i) => { V.copy(RO).sub(e.p); const b = V.dot(RD), c = V.lengthSq() - e.r * e.r, q = b * b - c; if (q > 0) { const s = -b - Math.sqrt(q); if (s > 0 && s < t) { t = s; eye = i; } } });
  if (t > 1e8) return null; const p = [RO.x + RD.x * t, RO.y + RD.y * t, RO.z + RD.z * t];
  if (eye >= 0) { V.set(...p).sub(eyes[eye].p).normalize(); return { p, n: [V.x, V.y, V.z], r: -1, eye, h }; }
  const v = [0, 1, 2].map(i => D.idx[h.tri + i]), b = [1 - h.u - h.v, h.u, h.v], n = [0, 1, 2].map(c => b[0] * D.nor[v[0] * 3 + c] + b[1] * D.nor[v[1] * 3 + c] + b[2] * D.nor[v[2] * 3 + c]), l = Math.hypot(...n) || 1; let r = 0, m = -1;
  for (let k = 0; k < D.names.length; k++) { const s = D.w[k >> 2], c = k & 3, w = b[0] * s[v[0] * 4 + c] + b[1] * s[v[1] * 4 + c] + b[2] * s[v[2] * 4 + c]; if (w > m) { m = w; r = k; } }
  return { p, n: n.map(x => x / l), r, eye: -1 };
}
/* the camera's directions in the stage's own frame */
const QI = new THREE.Quaternion(), toC = new THREE.Vector3(), camR = new THREE.Vector3();
function camAxes(p) { QI.copy(stage.quaternion).invert(); toC.copy(cam.position).sub(V.set(...p).applyMatrix4(stage.matrixWorld)).normalize().applyQuaternion(QI); camR.setFromMatrixColumn(cam.matrixWorld, 0).applyQuaternion(QI); }

/* ---------- breaking the plaster ---------- */
let block = null, tapsLeft = 0, tapQ = [], tapT = -1e9, struck = null; const flying = [], blockG = new THREE.Group(); stage.add(blockG);
const emboss = { tex: embossTexture(() => { }), box: new THREE.Vector4(), mid: new THREE.Vector3(), half: new THREE.Vector3(1, 1, 1) };
function drawEmboss() { const c = emboss.tex.image, x = c.getContext('2d'), w = c.width, h = c.height; x.fillStyle = '#000'; x.fillRect(0, 0, w, h); x.fillStyle = x.strokeStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '700 200px ' + FONT; if ($t.lang === 'en') { x.fillText('Plaster', w / 2, h * .29); x.fillText('Pals', w / 2 - 75, h * .72); paw(x, w / 2 + 215, h * .72, 125, .2); } else { const a = $t('Plaster'), b = $t('Pals'), all = Math.max(x.measureText(a).width, x.measureText(b).width + 270), f = Math.min(200, 200 * w * .94 / all); x.font = `700 ${f}px ` + FONT; const t = x.measureText(b).width, p = f * 1.35, l = (w - t - p) / 2; x.fillText(a, w / 2, h * .29); x.fillText(b, l + t / 2, h * .72); paw(x, l + t + p * .6, h * .72, f * .62, .2); } emboss.tex.needsUpdate = true; }
function setBlock(k, D, seed) {
  clearBlock(); block = makeBlock(D, KITS[k].shape, seed, COARSE ? .46 : .38); const w = Math.min(block.half[0] * 1.45, block.half[1] * 2.5, 3.4); emboss.box.set(block.center.x, block.center.y + (block.shape === 'brick' ? .1 : 0), w, w / 2); emboss.mid.copy(block.center); emboss.half.set(...block.half);
  block.cells.forEach(c => { c.m = new THREE.Mesh(c.geo, plasterMaterial(emboss)); c.u = c.m.material.userData.u; c.m.castShadow = c.m.receiveShadow = true; c.m.position.copy(c.c); c.m.userData.cell = c; c.home = c.c.clone(); c.out = c.c.clone().sub(block.center).setY((c.c.y - block.center.y) * .6).normalize(); c.crk = 0; c.crkT = 0; c.off = 0; c.st = 0; live.push(c.m.material); blockG.add(c.m); });
  tapsLeft = TAPS; tapQ = []; struck = null; G.cells = block.cells.length;
}
function dropCell(c) { blockG.remove(c.m); c.geo.dispose(); c.m.material.dispose(); live.splice(live.indexOf(c.m.material), 1); c.st = 9; }
function clearBlock() { if (block) block.cells.forEach(c => c.st < 9 && dropCell(c)); flying.length = 0; }
function queueTap(x, y) {
  aimRay(x, y); const cells = block.cells.filter(c => c.st === 0); let h = RC.intersectObjects(cells.map(c => c.m))[0]; const pal = palHit(x, y), palD = pal ? V.set(...pal.p).applyMatrix4(palG.matrixWorld).distanceTo(RC.ray.origin) : 1e9; let s = null;
  if (h && h.distance <= palD + .02) s = surfAxes(h.point, h.face.normal.clone().transformDirection(h.object.matrixWorld)); else if (pal) s = surfAxes(V.clone(), new THREE.Vector3(...pal.n).transformDirection(palG.matrixWorld));
  if (!s) {          // a near miss still counts: aim at the closest piece that is left
    let best = COARSE ? 90 : 60, c0 = null; for (const c of cells) { V.copy(c.home).applyMatrix4(stage.matrixWorld).project(cam); const d = Math.hypot((V.x + 1) / 2 * innerWidth - x, (1 - V.y) / 2 * innerHeight - y) - c.r * pxPerUnit() * .8; if (d < best) { best = d; c0 = c; } }
    if (c0) { camAxes([0, 1, 0]); V.copy(c0.home).addScaledVector(toC, c0.r * .6).applyMatrix4(stage.matrixWorld); s = surfAxes(V.clone(), toC.clone().transformDirection(stage.matrixWorld)); }
  }
  if (!s) return false; $('#hint').hidden = true; if (tapQ.length < 4) tapQ.push(s); wake(1200); return true;
}
function pumpTaps() { if (G.phase === 'break' && tapQ.length && clock - tapT > TAP_GAP && !struck) { const s = tapQ.shift(); tapT = clock; aimTools(s); struck = { s, at: clock + 185 }; } if (struck && clock >= struck.at) { const s = struck.s; struck = null; smash(s); } }
function smash(s) {
  const all = block.cells.filter(c => c.st === 0); if (!all.length || G.phase !== 'break') return; tapsLeft--; const nth = TAPS - tapsLeft - 1, rest = tapsLeft <= 0 || all.length <= 3;
  const depth = c => { V.copy(s.p).sub(c.home); return V.length() + .7 * Math.max(0, V.dot(s.n)) - c.crk * .3; }; all.sort((a, b) => depth(a) - depth(b));
  const n = rest ? all.length : cl(Math.round(G.cells * SHARE[nth]), 1, all.length); let gone = all.slice(0, n), left = all.slice(n); const loose = new Set(hanging(left).map(c => c.id)); left = left.filter(c => !loose.has(c.id)); const falling = all.filter(c => loose.has(c.id));
  gone.forEach((c, i) => throwCell(c, s, rest ? rnd() * .16 : i * .02, 1)); falling.forEach(c => throwCell(c, s, .12 + rnd() * .3, .35));
  left.sort((a, b) => depth(a) - depth(b)).slice(0, Math.round(G.cells * (.12 + .05 * nth))).forEach((c, i) => { c.crkT = Math.max(c.crkT, clock + 30 + i * 28); c.off = Math.min(.055, c.off + .022 + rnd() * .015); });
  sfx.crack(cl(n / 7, .2, 1)); if (navigator.vibrate && COARSE) try { navigator.vibrate(rest ? 40 : 18); } catch (e) { }
  spray(s.p, rest ? 46 : 16 + n * 2, s.n, rest ? 1.25 : 1); puff(s.p, rest ? 12 : 5, rest ? 1.7 : 1, s.n); shakeA = CALM.matches ? 0 : rest ? 13 : 6; wake(4500);
  setStep('break', (TAPS - tapsLeft) / TAPS); if (!left.length) setTimeout(reveal, 620); else if (nth === 0) say($t('Keep going'), 1800); else if (tapsLeft === 1) say($t('One more'), 1800);
}
function throwCell(c, s, delay, power) {
  c.st = 1; const o = c.home.clone().sub(block.center).setY(0); if (o.lengthSq() < .01) o.set(rnd() - .5, 0, rnd() - .5); o.normalize(); c.v = o.multiplyScalar((1.8 + rnd() * 1.6) * (.45 + .55 * power)).addScaledVector(s.n, 1.7 * power); c.v.y += (1.2 + rnd() * 2.2) * power; c.w = new THREE.Vector3(rnd() - .5, rnd() - .5, rnd() - .5).multiplyScalar(6 * (.4 + power)); c.t = -delay; c.hit = 0; c.stay = 1.0 + rnd() * .9; flying.push(c);
}
function stepBlock(dt) {
  let busy = flying.length > 0;
  if (block) for (const c of block.cells) if (c.st === 0 && c.crkT && clock > c.crkT) { if (c.crk < 1) { c.crk = Math.min(1, c.crk + dt * 5); c.u.uCrack.value = c.crk; busy = true; } const g = c.off, d = c.m.position.distanceTo(V.copy(c.home).addScaledVector(c.out, g)); if (d > .001) { c.m.position.lerp(V, Math.min(1, dt * 12)); c.m.rotation.set(c.out.z * g * .9, 0, -c.out.x * g * .9); busy = true; } }
  for (let i = flying.length - 1; i >= 0; i--) {
    const c = flying[i], m = c.m; c.t += dt; if (c.t < 0) { m.position.x += (rnd() - .5) * .012; m.position.z += (rnd() - .5) * .012; continue; }
    c.v.y -= 17 * dt; m.position.addScaledVector(c.v, dt); m.rotation.x += c.w.x * dt; m.rotation.y += c.w.y * dt; m.rotation.z += c.w.z * dt; const f = FLOOR(m.position.x, m.position.z) + c.r * .52;
    if (m.position.y < f) { if (c.v.y < -1.2) { sfx.land(-c.v.y / 7 * c.r * 1.6); if (!c.hit++) puff(m.position, 2, .55, null, .3); } m.position.y = f; c.v.y *= -.22; c.v.x *= .55; c.v.z *= .55; c.w.multiplyScalar(.45); }
    if (c.t > c.stay) { const k = 1 - (c.t - c.stay) / .45; if (k <= 0) { dropCell(c); flying.splice(i, 1); } else m.scale.setScalar(k); }
  }
  return busy;
}

/* ---------- brushing off the dust ---------- */
let dustLeft = 0, shown = null;
function reveal() {
  if (G.phase !== 'break') return; G.phase = 'dust'; clearSoon(); shown = clock; const first = !seen()[G.k]; const s = seen(); s[G.k] = 1; store.set('pp-seen', s); sfx.chime(5); yawGoal = near(photoYaw()); aimCamera(); setStep('dust', 0); saveWip();
  say($t(first && Object.keys(s).length === KEYS.length ? 'It’s {0}! You’ve found all twelve' : 'It’s {0}!', aOr(G.k)), 2300); setTimeout(() => { if (G.phase === 'dust') { say($t('Rub the dust off with the soft brush')); panels('dustC'); } }, 2300);
  for (let i = 0; i < 16; i++) setTimeout(() => surfaceSpark(), i * 60);
}
const clearSoon = () => { tapQ = []; struck = null; };
function surfaceSpark(z = .26, map, col, add) { const D = G.D; if (!D) return; const i = rnd() * D.nu | 0; sparkle(V.set(D.pos[i * 3], D.pos[i * 3 + 1], D.pos[i * 3 + 2]).multiplyScalar(1.04).clone(), z, null, col, map, add); }
/* strokes are drawn as they grow; each run remembers how many of its points are already on the figurine */
function sweepAt(run, from, fresh) {
  painter.sweep(run, from, DUSTW, .62); const D = G.D, w2 = (DUSTW * .82) ** 2;
  for (let k = fresh; k < run.length; k++) { const q = run[k]; for (const s of G.pts) if (s[1] > 0) { const i = s[0] * 3, dx = D.pos[i] - q[0], dy = D.pos[i + 1] - q[1], dz = D.pos[i + 2] - q[2]; if (dx * dx + dy * dy + dz * dz < w2 && D.nor[i] * q[3] + D.nor[i + 1] * q[4] + D.nor[i + 2] * q[5] > -.05) s[1] -= .3; } eyes.forEach(e => { if (V.set(q[0], q[1], q[2]).distanceTo(e.p) < DUSTW * .8 + e.r) e.u.uDust.value = Math.max(0, e.u.uDust.value - .3); }); }
  dustLeft = G.pts.filter(s => s[1] > 0).length / G.pts.length; setStep('dust', cl((1 - dustLeft) / .8, 0, 1)); if (dustLeft < .2) cleanUp();
}
let blowT = -1;
function cleanUp(button) { if (G.phase !== 'dust' || blowT >= 0) return; blowT = 0; act = null; dragStop(); sfx.blow(); const H = G.D.hi[1]; for (let i = 0; i < 5; i++) puff(V.set((rnd() - .5) * 1.4, H * (.2 + .7 * rnd()), (rnd() - .5) * 1.4).clone(), 3, 1.3, V2.set(1, .4, .3).clone(), .34); spray(new THREE.Vector3(0, H * .5, 0), 24, new THREE.Vector3(1.4, .2, .4), .8, .5); wake(2500); setStep('dust', 1); }

/* ---------- painting ---------- */
let liveOp = null, press = null, hov = null, hovT = 0, hovDirty = false, mouse = { x: 0, y: 0, in: false }, kbPart = -1, hiA = 0;
const paintOf = () => ({ c: ui.color, f: ui.finish });
function changed() { G.saved = false; buttons(); clearTimeout(wipT); wipT = setTimeout(saveWip, 900); say(''); wake(500); }
function buttons() { const u = $('#undo'), r = $('#redo'); if (u) { u.disabled = !painter.ops.length && !liveOp; r.disabled = !painter.redo.length; } }
function finishLive() { if (press && !press.fired) firePress(); if (!liveOp) return; painter.live(liveOp.op, 99); painter.ops.push(liveOp.op); painter.redo = []; liveOp = null; changed(); }
function spread(op, o, sec) { const D = G.D, set = new Set((op.t === 'g' ? op.l : [op]).map(q => q.r)); let r = 0; for (let i = 0; i < D.nu; i += 3) if (set.has(D.reg[i])) r = Math.max(r, Math.hypot(D.pos[i * 3] - o[0], D.pos[i * 3 + 1] - o[1], D.pos[i * 3 + 2] - o[2])); painter.redo = []; painter.forget(painter.ops.length); liveOp = { op, t: 0, sec: sec * (CALM.matches ? .3 : 1), r: r + .35 }; buttons(); wake(1500); }
function fillAt(h) {
  finishLive(); press = { kind: 'brush', p: h.p, n: h.n, t: 0, len: .9, at: .15, go() { if (h.eye >= 0) { painter.commit({ t: 'y', c: ui.color }, false); changed(); } else spread(Object.assign({ t: 'f', r: h.r, o: h.p, p: ui.pattern }, paintOf()), h.p, .62); sfx.dab(); sfx.stroke(.5); } }; wake(1500);
}
function stampAt(h) {
  finishLive(); if (h.eye >= 0) return; camAxes(h.p); const op = Object.assign({ t: 'k', s: ui.stamp, o: h.p, n: h.n, a: (rnd() - .5) * .3, w: WIDTH.k[ui.size], m: ui.mirror ? 1 : 0 }, paintOf()); if (Math.abs(h.n[1]) > .85) op.up = [-toC.x * Math.sign(h.n[1]), 0, -toC.z * Math.sign(h.n[1])];
  press = { kind: 'stamp', p: h.p, n: h.n, t: 0, len: .42, at: .12, go() { painter.commit(op, false); sfx.stamp(); changed(); } }; wake(900);
}
function firePress() { press.fired = true; press.go(); }
function doUndo() { finishLive(); endStroke(); const op = painter.undo(); if (op) { sfx.stroke(.28, .6, 1); changed(); } }
function doRedo() { finishLive(); endStroke(); const op = painter.again(); if (op) { sfx.stroke(.28, .6, 1); changed(); } }

/* free strokes */
let act = null; const ptrs = new Map();
function startStroke(kind, h, e) {
  finishLive(); const T = { brush: 'b', sponge: 's', eraser: 'e', dust: 'd' }[kind], op = T === 'd' ? null : Object.assign({ t: T, w: WIDTH[T][ui.size], r: ui.lines && T !== 'e' ? h.r : -1, m: ui.mirror ? 1 : 0, q: [] }, T === 'e' ? {} : paintOf()); if (op && ui.lines && h.r < 0) op.r = -1;
  act = { kind: 'stroke', tool: kind, op, runs: [], run: null, lx: e.clientX, ly: e.clientY, hold: e.pointerType === 'touch' ? clock + 90 : 0, sp: 0, t0: clock }; addPoint(h); if (kind !== 'dust') sfx.dab(); if (kind === 'sponge') sfx.sponge(); wake(1000);
}
function addPoint(h) {
  act.last = h; if (h.eye >= 0) { if (act.tool === 'dust') h = Object.assign({}, h); else return; } const q = [...h.p, ...h.n], w = act.op ? act.op.w : DUSTW, r = act.run, p = r && r[r.length - 1], d = p ? Math.hypot(q[0] - p[0], q[1] - p[1], q[2] - p[2]) : 0;
  if (!r || d > Math.max(.45, w * 3.5)) { act.run = [q]; act.run.drawn = 0; act.runs.push(act.run); } else if (d > w * .12 || act.tool === 'dust') act.run.push(q);
}
function moveStroke(e) {
  const list = e.getCoalescedEvents ? e.getCoalescedEvents() : [], evs = list.length ? list : [e], w = act.op ? act.op.w : DUSTW, step = Math.max(4, w * .4 * pxPerUnit()); let any = false, dist = 0;
  for (const q of evs) { const dx = q.clientX - act.lx, dy = q.clientY - act.ly, L = Math.hypot(dx, dy); if (L < 1.5) continue; dist += L; const n = Math.min(24, Math.max(1, Math.ceil(L / step))); for (let i = 1; i <= n; i++) { const h = palHit(act.lx + dx * i / n, act.ly + dy * i / n); if (h) { addPoint(h); any = true; } else act.run = null; } act.lx = q.clientX; act.ly = q.clientY; }
  act.sp = Math.min(1.4, act.sp + dist / 70); if (!any && dist) act.last = null; wake(600);
}
function drawStroke() {
  if (act.hold > clock && act.runs.reduce((n, r) => n + r.length, 0) < 4) return;
  for (const r of act.runs) { if (r.length <= r.drawn) continue; const from = Math.max(0, r.drawn - 1), n0 = r.drawn; r.drawn = r.length; if (act.tool === 'dust') { sweepAt(r, from, n0); if (!act) return; } else painter.stroke(act.op, r, from); }
}
function endStroke(cancel) {
  if (!act || act.kind !== 'stroke') return; const a = act; if (!cancel) { a.hold = 0; drawStroke(); } act = null; dragStop();
  if (a.op) { a.op.q = a.runs.filter(r => r.length).map(r => thinRun(r, a.op.w)); if (cancel) { painter.redo.length ? painter.replay() : painter.replay(); } else if (a.op.q.length) { painter.commit(a.op); changed(); } }
}

/* ---------- colors for the "Surprise me" wand: the animal's own the first time, then anything goes ---------- */
const OWN = {           // '*' is the coat; a trailing g, m or l means glossy, metallic or glitter
  trex: '* #5f9a56|belly #d9d59a|stripes #2f6143|spikes #e08a3c|nose #3c5a3a|teeth #fbf6ea g|claws #3a332c g|mouth #d0646a g|feet #4d8547', puppy: '* #d9a066|chest #fff3df|muzzle #fff3df|paws #fff3df|ears #7a4a2c|spots #7a4a2c|nose #2b2b33 g|tongue #ee8098 g|collar #d9483f g|tag #f6c945 m',
  piggy: '* #f6a9b8|belly #fbc7cf|hooves #8a5e55 g|spots #e88aa0|cheeks #f07f98|snout #ee8ba0', bunny: '* #b99a80|tail #fff6ea|innerEar #f4b3b8|beans #f0a0aa|muzzle #fff6ea|cheeks #f2b6a8|nose #e5788c g|teeth #ffffff g|whiskers #ffffff|paws #fff6ea', kitty: '* #8d949e|stripes #4c525c|chest #f6f1e6|muzzle #f6f1e6|paws #f6f1e6|innerEar #f2b0b4|nose #e5788c g|collar #3f8fdc g|bell #f6c945 m|whiskers #ffffff|eye #7dbb5a',
  teddy: '* #a8703f|pads #e6c79a|innerEar #e6c79a|muzzle #e6c79a|nose #3a2a22 g|bow #d9483f g', fox: '* #d9682f|chest #fff3df|cheeks #fff3df|muzzle #fff3df|tailTip #fff3df|socks #3a2a26|innerEar #3a2a26|ears #c2541f|nose #2b2b33 g', penguin: '* #2d3446|belly #f8f5ec|face #f8f5ec|beak #f0952f g|feet #f0952f|cheeks #f6c25c|scarf #d9483f|scarfStripes #f8f0e0',
  owl: '* #8a5e3f|face #e9d3a8|belly #e9d3a8|feathers #6b4429|beak #f0a23a g|feet #f0a23a|innerEar #e9d3a8|log #7b5a42|logEnd #dcb585|tufts #6b4429|wings #6b4429|eye #e8a52c', elephant: '* #8fa0b8|belly #b3c0d2|innerEar #f0b1bd|cheeks #eba6b2|nails #f4efe6 g|pads #c9b1b6|trunkRings #76879f|tuft #5f6c82|mouth #e08898',
  turtle: '* #8cbf6a|shell #c79a5b|scutes #7f5a34 g|belly #eddca0|cheeks #f09a8a|claws #f4efe6 g|snout #a5d083|spots #5f9a4c', dragon: '* #3fa58f|belly #f4dca0|horns #f4dca0 g|claws #f4dca0 g|cheeks #f3988a|innerEar #f3988a|spikes #ef7f4d|plates #f0cf86|wingWeb #f7a84d|wings #2b7f72|spots #2b7f72|teeth #ffffff g|snout #57b8a2|eye #f0a23a'
};
function ownColors() { const M = {}; OWN[G.k].split('|').forEach(s => { const [n, c, f] = s.split(' '); M[n] = [c, { g: 'gloss', m: 'metal', l: 'glitter' }[f] || 'matte']; }); const l = G.D.names.map((n, r) => { const [c, f] = M[n] || M['*']; return { t: 'f', r, o: [0, 0, 0], c, f, p: 'solid' }; }); if (M.eye) l.push({ t: 'y', c: M.eye[0] }); return { t: 'g', l }; }
const ROLE = {
  base: 'body head legs arms tail ears trunk wings feathers jaw shell wingWeb snout', light: 'belly chest muzzle innerEar face paws socks tailTip pads beans feet mouth', accent: 'spots stripes spikes plates scutes tufts tuft trunkRings scarfStripes horns collar bow scarf log', dark: 'nose claws hooves nails'
};
function scheme() {
  const cols = SETS[ui.set], hsl = c => { const o = {}; new THREE.Color(c).getHSL(o); return Object.assign(o, { c }); }, L = cols.map(hsl), mid = L.filter(o => o.l > .3 && o.l < .82), light = L.filter(o => o.l > .74), dark = L.filter(o => o.l < .32), D = G.D;
  const base = pick(mid), far = a => mid.filter(o => o !== base && o !== a && (Math.min(Math.abs(o.h - base.h), 1 - Math.abs(o.h - base.h)) > .08 || Math.abs(o.l - base.l) > .22)), acc = pick(far()) || base, pop = pick(far(acc)) || acc, soft = '#' + new THREE.Color(base.c).lerp(new THREE.Color((pick(light) || { c: '#fff6e6' }).c), .78).getHexString(), dk = (pick(dark) || { c: '#2b2d3c' }).c, fin = pick(['matte', 'matte', 'matte', 'gloss']), pats = ['spots', 'stripes', 'speckles', 'fade'], l = [], has = (r, s) => ROLE[r].split(' ').includes(s), second = rnd() < .45;
  D.names.forEach((n, r) => {
    let c = base.c, f = fin; if (has('light', n)) c = soft; else if (has('accent', n)) c = acc.c; else if (has('dark', n)) { c = dk; f = 'gloss'; }
    if (/^(scarf|collar|bow|horns|wingWeb|scutes)$/.test(n)) c = pop.c; if (n === 'scarfStripes') c = '#f6f1e6'; if (second && /^(ears|tail|shell|wings|arms)$/.test(n)) c = acc.c; if (/^(tag|bell)$/.test(n)) { c = '#f6c945'; f = 'metal'; } if (/^(teeth|whiskers)$/.test(n)) { c = '#fbf6ea'; f = 'gloss'; } if (/^(tongue|cheeks)$/.test(n)) { c = '#f093b5'; f = 'matte'; } if (/^(beak)$/.test(n) || n === 'feet' && /penguin|owl/.test(G.k)) c = '#f08a34'; if (n === 'log') c = '#9a6440'; if (n === 'logEnd') c = '#d9a066';
    l.push({ t: 'f', r, o: [0, 0, 0], c, f, p: 'solid' });
  });
  const body = D.names.indexOf('body'); if (body >= 0 && rnd() < .55) l.push({ t: 'f', r: body, o: [0, 0, 0], c: (rnd() < .5 ? acc.c : soft), f: rnd() < .25 ? 'glitter' : fin, p: pick(pats) }); if (rnd() < .4) l.push({ t: 'y', c: pick(['#3f8fdc', '#2f9e8f', '#7a4a2c', '#7dbb5a', acc.c]) }); return { t: 'g', l };
}

/* ---------- the hand holding the current tool ---------- */
const HAX = new THREE.Vector3(), HQ = new THREE.Quaternion(), HP = new THREE.Vector3(), HN = new THREE.Vector3(); let handOn = null;
function pose(kind, p, n, lift = 0, swing = 0, snap = 1) {
  if (handOn !== kind) { if (handOn) hand[handOn].visible = false; handOn = kind; if (kind) { hand[kind].visible = true; snap = 1; } } if (!kind) return; camAxes(p); HN.set(...n);
  HAX.copy(HN).multiplyScalar(kind === 'stamp' ? 1.6 : kind === 'dust' ? .35 : .5).addScaledVector(UP, kind === 'dust' ? .25 : .4).addScaledVector(camR, kind === 'stamp' ? .2 : kind === 'dust' ? .9 : .7).addScaledVector(toC, HN.y < -.2 ? .7 : kind === 'dust' ? .05 : .2); if (HAX.dot(HN) < .15) HAX.addScaledVector(HN, .15 - HAX.dot(HN)); HAX.normalize();
  const tg = V2.crossVectors(HAX, toC).normalize(); HP.set(...p).addScaledVector(HAX, lift).addScaledVector(tg, swing * .14); HAX.addScaledVector(tg, -swing * .3).normalize(); HQ.setFromUnitVectors(UP, HAX); const o = hand[kind]; o.position.lerp(HP, snap); o.quaternion.slerp(HQ, snap);
  const w = kind === 'brush' ? (ui.tool === 'brush' ? WIDTH.b[ui.size] / .115 : 1) : kind === 'sponge' ? WIDTH.s[ui.size] / .2 : kind === 'eraser' ? WIDTH.e[ui.size] / .19 : kind === 'stamp' ? WIDTH.k[ui.size] / .27 : 1; o.scale.setScalar(cl(w, .72, 1.7) * Math.pow(Math.max(1, zoom), -.55));
}
function stepHand(dt) {
  const T = ui.tool, kind = T === 'fill' ? 'brush' : T; wetM.color.copy(LC(ui.color));
  if (press) { press.t += dt; const t = press.t; if (!press.fired && t >= press.at) firePress(); if (press.kind === 'brush') { const u = cl((t - .16) / .5, 0, 1), on = t > .16 && t < .66, sw = on ? Math.sin(u * PI * 3) * (1 - .35 * u) : 0; pose('brush', press.p, press.n, (on ? -.01 : .015) + .45 * (1 - sst(0, .16, t)) + .9 * sst(.68, .9, t), sw); } else pose('stamp', press.p, press.n, .5 * (1 - sst(0, .12, t)) + .55 * sst(.2, .42, t)); if (t > press.len) press = null; return; }
  if (act && act.kind === 'stroke' && act.last) { const l = act.last; pose(act.tool === 'dust' ? 'dust' : kind, l.p, l.n, act.tool === 'dust' ? .0 : 0, act.tool === 'sponge' ? 0 : 0, Math.min(1, dt * 30)); return; }
  if (hov && !act && (G.phase === 'paint' || G.phase === 'dust')) { pose(G.phase === 'dust' ? 'dust' : kind, hov.p, hov.n, G.phase === 'dust' ? .2 : .14, 0, Math.min(1, dt * 18)); return; }
  pose(null);
}
function stepHover(now) {
  const can = mouse.in && !act && (G.phase === 'paint' || G.phase === 'dust' || G.phase === 'break'); if (!can) { hov = null; if (!act) cv.style.cursor = G.phase === 'box' ? 'pointer' : 'grab'; return; }
  if (!hovDirty || now - hovT < 30) return; hovT = now; hovDirty = false; if (G.phase === 'break') { aimRay(mouse.x, mouse.y); cv.style.cursor = RC.intersectObjects(block.cells.filter(c => c.st === 0).map(c => c.m)).length || palHit(mouse.x, mouse.y) ? 'crosshair' : 'grab'; return; }
  hov = palHit(mouse.x, mouse.y); cv.style.cursor = hov ? 'none' : 'grab';
}
window.onToolChange = () => { hovDirty = true; wake(300); }; window.onColor = () => wake(300);

/* ---------- pointer, wheel, keys ---------- */
const down1 = () => [...ptrs.values()][0];
cv.addEventListener('pointerdown', e => {
  aud(); touchClock(); if (e.pointerType === 'mouse' && e.button > 2) return; try { cv.setPointerCapture(e.pointerId); } catch (_) { } ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY }); mouse.x = e.clientX; mouse.y = e.clientY; $('#nm').blur();
  if (ptrs.size === 2) { if (act && act.kind === 'stroke') { const few = clock - act.t0 < 220; endStroke(few); } const [a, b] = [...ptrs.values()]; act = { kind: 'pinch', d: Math.hypot(a.x - b.x, a.y - b.y), x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }; hi(-1); return; }
  if (ptrs.size > 2) return; act = { kind: 'maybe', x0: e.clientX, y0: e.clientY, x: e.clientX, y: e.clientY }; const turnOnly = e.button === 2 || e.button === 1 || e.altKey; act.turn = turnOnly;
  if (turnOnly || (G.phase !== 'paint' && G.phase !== 'dust') || blowT >= 0) return; const h = palHit(e.clientX, e.clientY); if (!h) return;
  if (G.phase === 'dust') startStroke('dust', h, e); else if (/brush|sponge|eraser/.test(ui.tool)) startStroke(ui.tool, h, e); else if (ui.tool === 'fill' && h.r >= 0) hi(h.r);
});
cv.addEventListener('pointermove', e => {
  touchClock(); mouse.in = e.pointerType === 'mouse'; mouse.x = e.clientX; mouse.y = e.clientY; hovDirty = true; if (ptrs.has(e.pointerId)) ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY }); if (!act) return;
  if (act.kind === 'pinch') { if (ptrs.size < 2) return; const [a, b] = [...ptrs.values()], d = Math.hypot(a.x - b.x, a.y - b.y), x = (a.x + b.x) / 2, y = (a.y + b.y) / 2; turn(x - act.x, y - act.y, .6); if (act.d > 0) zoomAt(zoom * d / act.d, x, y); act.d = d; act.x = x; act.y = y; return; }
  if (act.kind === 'stroke') { moveStroke(e); return; }
  if (act.kind === 'maybe' && Math.hypot(e.clientX - act.x0, e.clientY - act.y0) > 9) { act.kind = 'turn'; hi(-1); cv.style.cursor = 'grabbing'; } if (act.kind === 'turn') { turn(e.clientX - act.x, e.clientY - act.y, 1); } act.x = e.clientX; act.y = e.clientY;
});
function turn(dx, dy, k) { yawGoal = null; const s = 2.6 / Math.max(420, innerWidth * .55) * 1.35 / Math.sqrt(zoom); yaw += dx * s * k; yawV = dx * s * k * 40; elev = cl(elev + dy * s * .6 * k, .04, 1.2); }
function liftPtr(e) { aud();          // some phones only allow sound to start as the finger lifts
  if (!ptrs.delete(e.pointerId)) return; const a = act; if (!a) return; touchClock(); if (a.kind === 'pinch') { if (ptrs.size === 0) act = null; else { const p = down1(); act = { kind: 'turn', x: p.x, y: p.y }; } return; }
  if (ptrs.size) return; if (a.kind === 'stroke') { endStroke(false); return; } act = null; hovDirty = true; if (a.kind === 'turn') { return; } hi(-1); yawV = 0; if (e.type === 'pointercancel' || a.turn) return; tapAt(e.clientX, e.clientY);
}
function tapAt(x, y) {
  if (G.phase === 'box') openKit(); else if (G.phase === 'break') { if (!queueTap(x, y)) sfx.tick(); }
  else if (G.phase === 'paint') { const h = palHit(x, y); if (!h) return; if (ui.tool === 'fill') fillAt(h); else if (ui.tool === 'stamp') stampAt(h); }
  else if (G.phase === 'done' && palHit(x, y)) cheer();
}
cv.addEventListener('pointerup', liftPtr); cv.addEventListener('pointercancel', e => { if (act && act.kind === 'stroke') { ptrs.delete(e.pointerId); endStroke(false); } else liftPtr(e); });
cv.addEventListener('pointerleave', () => { mouse.in = false; hov = null; wake(200); }); cv.addEventListener('contextmenu', e => e.preventDefault()); cv.addEventListener('wheel', e => { e.preventDefault(); zoomAt(zoom * Math.exp(-e.deltaY * (e.ctrlKey ? .01 : .0014)), e.clientX, e.clientY); }, { passive: false });
function hi(r) { PU.uHi.value = r >= 0 ? r : PU.uHi.value; hiA = r >= 0 ? 1 : 0; wake(400); }
$('#zi').onclick = () => zoomAt(zoom * 1.3, view.cx, view.cy); $('#zo').onclick = () => zoomAt(zoom / 1.3, view.cx, view.cy);

/* keyboard: arrows turn, + and - zoom, Enter acts; while painting , and . walk through the parts */
function kbPoint() {          // where a tap from the keyboard lands: the middle of what is left, from the camera's side
  const c = block.cells.filter(q => q.st === 0); if (!c.length) return null; camAxes([0, 1, 0]); c.sort((a, b) => b.home.dot(toC) + b.home.y * .3 - a.home.dot(toC) - a.home.y * .3); V.copy(c[0].home).applyMatrix4(stage.matrixWorld).project(cam); return [(V.x + 1) / 2 * innerWidth, (1 - V.y) / 2 * innerHeight];
}
function partInfo(r) { const D = G.D; let best = -1, bi = 0; camAxes([0, 1, 0]); for (let i = 0; i < D.nu; i++) if (D.reg[i] === r) { const s = D.nor[i * 3] * toC.x + D.nor[i * 3 + 1] * toC.y + D.nor[i * 3 + 2] * toC.z + D.ao[i] * .5; if (s > best) { best = s; bi = i; } } return { p: [0, 1, 2].map(c => D.pos[bi * 3 + c]), n: [0, 1, 2].map(c => D.nor[bi * 3 + c]), r, eye: -1 }; }
addEventListener('keydown', e => {
  if (e.target.closest && e.target.closest('dialog,input')) return; const k = e.key, mod = e.ctrlKey || e.metaKey; lastIn = clock; wake(500);
  if (mod && /^[zy]$/i.test(k) && G.phase === 'paint') { e.preventDefault(); if (/y/i.test(k) || e.shiftKey) doRedo(); else doUndo(); return; } if (mod || e.altKey) return;
  if (k === 'Escape') { toggleSets(false); soundMenu(false); return; }
  if (e.target === cv || e.target === document.body) {
    const t = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[k];
    if (t) { e.preventDefault(); yawGoal = null; yaw += t[0] * .16; elev = cl(elev + t[1] * .07, .04, 1.2); wake(500); } else if (k === '+' || k === '=') zoomAt(zoom * 1.2, view.cx, view.cy); else if (k === '-') zoomAt(zoom / 1.2, view.cx, view.cy);
    else if (k === 'Enter' || k === ' ') { e.preventDefault(); aud(); if (G.phase === 'box') openKit(); else if (G.phase === 'break') { const p = kbPoint(); if (p) queueTap(p[0], p[1]); } else if (G.phase === 'dust') cleanUp(); else if (G.phase === 'done') cheer(); else if (G.phase === 'paint') { if (kbPart < 0) stepPart(1); else fillAt(partInfo(kbPart)); } }
    else if (G.phase === 'paint' && (k === ',' || k === '.')) stepPart(k === '.' ? 1 : -1);
  }
  if (G.phase === 'paint' && /^[1-5]$/.test(k)) setTool(TOOLS[k - 1][0]);
});
function stepPart(d) { const N = G.D.names; kbPart = (kbPart + d + N.length + (kbPart < 0 && d < 0 ? 1 : 0)) % N.length; hi(kbPart); const n = N[kbPart], i = partInfo(kbPart); yawGoal = near(-Math.atan2(i.n[0], i.n[2]) * .8 + 0); say($t('{0}. Press Enter to paint', $t(PART[n] || n).replace(/^./, c => c.toUpperCase()))); }
cv.addEventListener('blur', () => { kbPart = -1; if (!act) hi(-1); });

/* ---------- moving between phases ---------- */
const near = a => { const t = 2 * PI; return a + Math.round((yaw - a) / t) * t; };
function panels(...ids) { $('#dock').hidden = !ids.length; for (const i of ['dustC', 'acts', 'tray', 'card']) $('#' + i).hidden = !ids.includes(i); $('#dock').classList.toggle('wide', !ids.includes('tray')); $('#zoom').hidden = !ids.includes('tray'); toggleSets(false); measure(); }
const seen = () => store.get('pp-seen', {}), shelf = () => { const s = store.get('pp-shelf', []); return Array.isArray(s) ? s : []; };
function chooseKit() { const s = seen(), fresh = KEYS.filter(k => !s[k] && k !== G.k), pool = fresh.length ? fresh : KEYS.filter(k => k !== G.k); return pick(pool); }
let req = 0, nextK = '', wipT = 0;
/* a new kit on the plate, or one brought back exactly where it was left ({phase, seed, ops, id, nm}) */
async function bring(k, back = {}) {
  const my = ++req, was = G.phase === 'wait' ? bring.was : G.phase; bring.was = was; finishLive(); endStroke(true); clearTimeout(wipT); if (G.phase !== 'load') { G.phase = 'wait'; panels(); say(''); } k = k || nextK || chooseKit(); nextK = ''; const slow = setTimeout(() => my === req && say($t(back.ops ? 'Fetching your pal' : 'Bringing the next kit')), 500);
  let D; try { D = await loadPal(k); } catch (e) { clearTimeout(slow); if (my !== req) return false; if (was !== 'load') putBack(was); throw e; } finally { clearTimeout(slow); } if (my !== req) return false; say('');
  const phase = back.phase || 'box', seed = back.seed || (rnd() * 1e6 | 0); clearBlock(); pose(null); press = liveOp = null; blowT = -1; tools.visible = false; tapT = -1e9; kbPart = -1; hi(-1); resetView(); setPal(k, D); Object.assign(G, { seed, id: back.id || 0, nm: back.nm || '', saved: !back.dirty, wand: 0 }); hop = null; drop = null;
  if (phase === 'box') { setBlock(k, D, seed); mkKit(new THREE.Vector3(...block.half).multiplyScalar(1), new THREE.Vector3(block.center.x, 0, block.center.z)); kit.scale.setScalar(kitScale()); kitT = -1; blockG.visible = palG.visible = false; yaw = -.42; yawV = 0; yawGoal = null; drop = CALM.matches ? null : { t: 0 }; }
  else { kit.visible = false; palG.visible = true; yaw = photoYaw(); if (phase === 'paint') { painter.dustAll(false); PU.uDust.value = 0; eyes.forEach(e => e.u.uDust.value = 0); if (back.ops) painter.load(back.ops); } }
  G.phase = phase; refreshLedge(); aimCamera(true); if (phase === 'paint') enterPaint(true); else { setStep('break', 0); if (phase === 'dust') { setStep('dust', 0); panels('dustC'); say($t('Rub the dust off with the soft brush')); } else say($t('Tap the box to open it')); } layout(); saveWip(); wake(2500); return true;
}
const kitScale = () => 1; let kitT = -1, drop = null, hop = null;
function openKit() { if (G.phase !== 'box' || kitT >= 0) return; kitT = 0; drop = null; kit.position.y = 0; G.phase = 'opening'; sfx.open(); say(''); blockG.visible = palG.visible = true; wake(2500); }
function startBreak() { kit.visible = false; G.phase = 'break'; aimCamera(); setStep('break', 0); say($t(COARSE ? 'Tap the plaster to break it' : 'Click the plaster to break it')); $('#hint').hidden = !!store.get('pp-ui', null) && Object.keys(seen()).length > 0; if (nextK === '') { nextK = chooseKit(); loadScript('pals/' + nextK + '.js').catch(() => { }); } }
function enterPaint(quiet) { if (G.phase === 'dust') yawGoal = near(photoYaw()); G.phase = 'paint'; palG.scale.setScalar(1); panels('acts', 'tray'); drawTools(); drawOpts(); drawColors(); setColor(ui.color, true); buttons(); setStep('paint', 0); aimCamera(); say(painter.ops.length ? '' : $t(ui.tool === 'fill' ? 'Pick a color, then tap a part to paint it' : 'Pick a color and start painting')); if (COARSE && !store.get('pp-turned', 0)) { setTimeout(() => { if (G.phase === 'paint') say($t('Drag beside your pal to turn it. Pinch to zoom'), 4200); }, 9000); store.set('pp-turned', 1); } if (!quiet) saveWip(); }
$('#blow').onclick = () => { aud(); cleanUp(); };
$('#wand').onclick = () => { if (G.phase !== 'paint') return; aud(); finishLive(); endStroke(); const op = G.wand++ ? scheme() : ownColors(); spread(op, [0, 0, 0], 1.15); sfx.stroke(1.05, .9, 5); if (!CALM.matches) for (let i = 0; i < 14; i++) setTimeout(() => G.phase === 'paint' && surfaceSpark(.2), i * 80); };

/* work in progress is kept, so closing the page never loses a pal */
function wipNow(sync) { if (!G.D || !/box|opening|break|dust|paint/.test(G.phase)) return null; const phase = G.phase === 'opening' || G.phase === 'break' ? 'box' : G.phase; return { k: G.k, seed: G.seed, phase, id: G.id, nm: G.nm, dirty: !G.saved, r: G.D.names, o: phase === 'paint' ? painter.ops.map(packOp) : [] }; }
function saveWip() { clearTimeout(wipT); const w = wipNow(); if (!w) { store.del('pp-wip'); return; } const o = w.o; w.o = 0; const my = saveWip.n = (saveWip.n || 0) + 1; squash(o).then(p => { if (my === saveWip.n) store.set('pp-wip', Object.assign(w, { p })); }).catch(() => { }); }
addEventListener('pagehide', () => { const w = wipNow(); if (w) { w.p = 'j' + JSON.stringify(w.o); w.o = 0; saveWip.n = (saveWip.n || 0) + 1; store.set('pp-wip', w); } });
document.addEventListener('visibilitychange', () => { if (document.hidden) { dragStop(); if (G.phase === 'paint') saveWip(); } else { T0 = performance.now(); wake(800); } });
/* figurine files may one day list their parts in another order, so paint is matched to parts by name */
const remap = (ops, names, D) => { if (!names || names.join() === D.names.join()) return ops; const f = o => o.t === 'g' ? { t: 'g', l: o.l.map(f).filter(Boolean) } : o.r === undefined || o.r < 0 ? o : D.names.includes(names[o.r]) ? Object.assign({}, o, { r: D.names.indexOf(names[o.r]) }) : null; return ops.map(f).filter(Boolean); };
async function openPaint(p, names, k) { const ops = (await unsquash(p)).map(openOp); return remap(ops, names, await loadPal(k)); }

/* ---------- finishing, the shelf ---------- */
const pcam = new THREE.PerspectiveCamera(36, 1, .5, 120);
/* a still from the pal's best side: either cut out on a clear background, or in the room */
function still(W, H, cut) {
  finishLive(); const vis = new Map(), hide = o => { vis.set(o, o.visible); o.visible = false; }, ry = stage.rotation.y, bg = scene.background, ps = palG.position.clone(), sc = palG.scale.clone(), rot = palG.rotation.clone(), sh = shadowM.opacity;
  [tools, kit, blockG, motes, chips, ...Object.values(hand), ...puffs.map(p => p.s), ...sparks.map(p => p.s)].forEach(hide); if (cut) [desk, wallMesh, catcher, plate, plateTop, ledge, propsMesh].forEach(o => o && hide(o)); palG.position.set(0, 0, 0); palG.scale.setScalar(1); palG.rotation.set(0, 0, 0); stage.rotation.y = photoYaw(); stage.updateMatrixWorld(true); const hi0 = PU.uHiA.value, blinks = eyes.map(e => e.u.uBlink.value); PU.uHiA.value = 0; eyes.forEach(e => e.u.uBlink.value = 0);
  /* frame the figurine itself */
  const D = G.D, C = pcam, el = cut ? .14 : .2, ty = D.hi[1] / 2, d = 13; C.aspect = W / H; C.position.set(0, ty + d * Math.sin(el), d * Math.cos(el)); C.lookAt(0, ty, 0); C.clearViewOffset(); C.zoom = 1; C.updateProjectionMatrix(); C.updateMatrixWorld(true); let x0 = 9, x1 = -9, y0 = 9, y1 = -9;
  for (let i = 0; i < D.nu; i += 5) { V.set(D.pos[i * 3], D.pos[i * 3 + 1], D.pos[i * 3 + 2]).applyMatrix4(palG.matrixWorld).project(C); x0 = Math.min(x0, V.x); x1 = Math.max(x1, V.x); y0 = Math.min(y0, V.y); y1 = Math.max(y1, V.y); }
  const m = cut ? .97 : .70, z = Math.min(2 * m / (x1 - x0), 2 * m / (y1 - y0)), ox = (x0 + x1) / 2, oy = cut ? y0 * z + .97 : (y0 + y1) / 2 * z + .06; C.zoom = z; C.setViewOffset(W, H, ox * z * W / 2, -(cut ? oy : oy) * H / 2, W, H); C.updateProjectionMatrix(); C.updateMatrixWorld(true);
  PU.uKey.value.copy(key.position).normalize().transformDirection(C.matrixWorldInverse); painter.finishFrame(); R.setPixelRatio(1); R.setSize(W, H, false); if (cut) R.setClearColor(0, 0); R.render(scene, C); const c = document.createElement('canvas'); c.width = W; c.height = H; c.getContext('2d').drawImage(cv, 0, 0);
  R.setClearColor(0x1b3a39, 1); vis.forEach((v, o) => o.visible = v); palG.position.copy(ps); palG.scale.copy(sc); palG.rotation.copy(rot); stage.rotation.y = ry; PU.uHiA.value = hi0; eyes.forEach((e, i) => e.u.uBlink.value = blinks[i]); R.setPixelRatio(ratio); R.setSize(innerWidth, innerHeight, false); draw(); return c;
}
const thumb = () => { const c = still(264, 304, true); let u = c.toDataURL('image/webp', .88); return u; };
async function saveShelf() {
  const got = seen(); got[G.k] = 1; store.set('pp-seen', got); if (!G.nm) G.nm = pick(namesOf(G.k)); const sh = shelf(), t = Date.now(), id = G.id || t, old = sh.findIndex(x => (x.id || x.t) === id), k = G.k, item = { n: KITS[k].n, img: thumb(), t, id, k, nm: G.nm, v: 2, r: G.D.names, p: '' }; G.id = id; item.p = await squash(painter.ops.map(packOp)); if (old >= 0) sh.splice(old, 1); sh.unshift(item);
  const ok = store.set('pp-shelf', sh); if (ok) G.saved = true; return ok;
}
function rename(nm) { G.nm = nm; const sh = shelf(), x = sh.find(q => (q.id || q.t) === G.id); if (x) { x.nm = nm; store.set('pp-shelf', sh); } }
async function finish() {
  if (G.phase !== 'paint') return; aud(); finishLive(); endStroke(); G.phase = 'done'; pose(null); hov = null; hi(-1); say(''); resetView(); setStep('done'); $('#ttl').textContent = $t('Name your {0}', low(G.k)); if (!G.nm) G.nm = pick(namesOf(G.k)); $('#nm').value = G.nm; panels('card'); aimCamera(); sfx.chime(6);
  yawV = 0; const t = photoYaw(); yawGoal = CALM.matches ? near(t) : t + 2 * PI * Math.ceil((yaw + PI - t) / (2 * PI)); setTimeout(() => G.phase === 'done' && cheer(true), 1500); const ok = await saveShelf(); store.del('pp-wip'); if (!ok) say($t('Your shelf is full. Remove a pal to keep this one')); else say($t('On your shelf now. Tap your {0}!', low(G.k)), 3600);
}
function cheer(quiet) { if (hop && hop.t < .5) return; hop = { t: 0, n: quiet ? 1 : 2 }; if (!quiet) sfx.happy(); blinkT = .35; const H = G.D.hi[1]; for (let i = 0; i < 7; i++) sparkle(new THREE.Vector3((rnd() - .5) * 1.8, H * (.6 + rnd() * .5), (rnd() - .5) * 1.8), .2 + rnd() * .14, new THREE.Vector3((rnd() - .5) * .7, .8 + rnd() * .7, (rnd() - .5) * .7), quiet ? 0xffe9b0 : 0xe8506a, quiet ? starT : heartT, !!quiet); wake(2200); }
$('#done').onclick = finish; $('#keep').onclick = () => { aud(); enterPaint(); }; $('#again').onclick = () => { aud(); go(() => bring()); }; $('#nm').oninput = e => rename(e.target.value.trim().slice(0, 18)); $('#nm').onkeydown = e => { if (e.key === 'Enter') e.target.blur(); };
$('#nm').onblur = e => { if (!e.target.value.trim()) { rename(pick(namesOf(G.k))); e.target.value = G.nm; } }; $('#dice').onclick = () => { aud(); sfx.click(); const l = KEYS.flatMap(namesOf).filter(n => n !== G.nm), own = namesOf(G.k).filter(n => n !== G.nm); rename(pick(rnd() < .6 ? own : l)); $('#nm').value = G.nm; };
function refreshLedge() { setLedge(shelf().filter(x => x.v >= 2 && x.img && (x.id || x.t) !== G.id).map(x => x.img)); }

/* never throw away paint without asking */
let after = null;
function go(next) { if (G.phase === 'paint' && !G.saved && (painter.ops.length || liveOp)) { finishLive(); after = next; $('#askM').textContent = $t('Your {0} isn’t on your shelf yet.', low(G.k)); openDialog($('#ask')); $('#askSave').focus(); } else run(next); }
const run = f => Promise.resolve().then(f).catch(fail);
$('#askSave').onclick = async () => { $('#ask').close(); if (await saveShelf()) { store.del('pp-wip'); if (after) run(after); } else say($t('Your shelf is full. Remove a pal to make room'), 5000); }; $('#askNew').onclick = () => { $('#ask').close(); G.saved = true; if (after) run(after); }; $('#askNo').onclick = () => $('#ask').close();
$('#nxt').onclick = () => { aud(); go(() => bring()); };
function fail(e) { console.warn(e && e.message); say($t('That kit didn’t load. Check your connection and try again'), 6000); }
/* a kit that could not be fetched changes nothing: whatever was on the table is still there */
function putBack(was) { G.phase = was; if (was === 'paint') enterPaint(true); else if (was === 'dust') panels('dustC'); else if (was === 'done') panels('card'); else panels(); }

/* ---------- the shelf and the kits ---------- */
let picked = null; const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])), when = t => { try { return new Date(t).toLocaleDateString($t.lang === 'en' ? undefined : document.documentElement.lang, { month: 'short', day: 'numeric' }); } catch (e) { return ''; } };
function showShelf() {
  const sh = shelf(), s = seen(); picked = null; $('#pick').hidden = true; $('#shempty').hidden = sh.length > 0; const g = $('#sgrid'); g.textContent = '';
  sh.forEach(x => { const b = document.createElement('button'); b.className = 'fig'; b.setAttribute('aria-pressed', 'false'); const src = /^data:image\//.test(x.img) ? esc(x.img) : ''; b.innerHTML = `<img alt="" src="${src}"><span>${esc(x.nm || $t(x.n))}</span><small>${esc(x.nm ? $t(x.n) : when(x.t))}</small>`; b.onclick = () => pickPal(x, b); g.append(b); });
  const kg = $('#kgrid'); kg.textContent = ''; KEYS.forEach(k => { const b = document.createElement('button'), got = !!s[k], im = window.PAL_PICS && PAL_PICS[k]; b.className = 'fig' + (got ? '' : ' no'); b.disabled = !got; b.innerHTML = (im ? `<img alt="" src="${im}">` : '') + `<span>${got ? $t(KITS[k].n) : $t('Not found yet')}</span>`; if (got) { b.title = $t('Open another {0} kit', low(k)); b.setAttribute('aria-label', b.title); b.onclick = () => { $('#shelf').close(); aud(); go(() => bring(k)); }; } kg.append(b); });
  const n = KEYS.filter(k => s[k]).length; $('#found').textContent = n === KEYS.length ? $t('All 12 found') : $t('{0} of {1} found', n, KEYS.length); openDialog($('#shelf')); $('#shelf .body').scrollTop = 0;
}
function pickPal(x, b) {
  picked = x; $$('#sgrid .fig').forEach(q => q.setAttribute('aria-pressed', q === b)); const p = $('#pick'); p.hidden = false; p.innerHTML = `<p>${esc(x.nm ? $t('{0} the {1}', x.nm, x.k ? low(x.k) : small($t(x.n))) : $t(x.n))}${x.p ? '' : '<br><span class="dim">' + $t('Painted before repainting was possible') + '</span>'}</p><div></div>`; const d = p.querySelector('div');
  if (x.p) { const a = document.createElement('button'); a.className = 'pri'; a.textContent = $t('Paint more'); a.onclick = () => { $('#shelf').close(); aud(); go(async () => { const ops = await openPaint(x.p, x.r, x.k); await bring(x.k, { phase: 'paint', ops, id: x.id || x.t, nm: x.nm }); }); }; d.append(a); }
  const r = document.createElement('button'); r.textContent = $t('Remove'); r.onclick = () => { if (r.dataset.sure) { store.set('pp-shelf', shelf().filter(q => (q.id || q.t) !== (x.id || x.t))); if (G.id === (x.id || x.t)) { G.id = 0; G.saved = !painter.ops.length; } refreshLedge(); showShelf(); } else { r.dataset.sure = 1; r.textContent = $t('Remove for good'); } }; d.append(r); p.scrollIntoView({ block: 'nearest' });
}
$('#shelfB').onclick = () => { aud(); finishLive(); showShelf(); };

/* ---------- the photo ---------- */
let dl = null, photoC = null; (async () => { try { if (window.claude && window.claude.use) dl = await window.claude.use('downloads'); } catch (e) { dl = null; } $('#phS').hidden = !dl; })();
$('#photoB').onclick = () => {
  aud(); const W = 1080, H = 1180, c = document.createElement('canvas'); c.width = W; c.height = 1400; const x = c.getContext('2d'), M = 56; x.fillStyle = '#fbf5e8'; x.fillRect(0, 0, W, 1400); x.drawImage(still(W - 2 * M, H - M, false), M, M); x.fillStyle = '#21403d'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = `600 78px ${FONT}`; x.fillText(G.nm, W / 2, 1268, W * .92); x.font = `500 36px ${FONT}`; x.fillStyle = '#5d716b'; x.fillText(`${$t(KITS[G.k].n)} · ${when(Date.now())}`, W / 2, 1338); photoC = c;
  $('#phI').src = c.toDataURL('image/jpeg', .92); $('#phI').alt = $t('Photo of {0} the {1}', G.nm, low(G.k)); $('#phM').textContent = dl ? '' : $t(COARSE ? 'Press and hold the picture to save it' : 'Right-click the picture to save it'); openDialog($('#photoD')); sfx.click();
};
$('#phS').onclick = async () => { if (!dl || !photoC) return; try { const data = await new Promise(r => photoC.toBlob(r, 'image/jpeg', .92)); await dl.save({ filename: G.nm.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '-') + '.jpg', data }); $('#phM').textContent = $t('Photo saved'); } catch (e) { const c = e && e.code; if (c === 'declined') return; $('#phM').textContent = $t(c === 'rate_limited' ? 'One moment, then try again' : 'Saving isn’t available here. Press and hold, or right-click, the picture instead'); } };

/* ---------- lamplight ---------- */
$('#lampB').onclick = async () => { aud(); sfx.click(); const n = room.goal < .5; try { await loadLight(n ? 'night' : 'day'); } catch (e) { say($t('The lamp didn’t load. Try again'), 4000); return; } room.goal = n ? 1 : 0; store.set('pp-room', n ? 'night' : 'day'); lampIcon(n); wake(2600); };

/* ---------- every frame ---------- */
let T0 = performance.now(), blinkT = 3, slowN = 0, slowS = 0, lastTick = 0;
function step(dt) {
  let busy = false; const now = clock;
  if (!(act && (act.kind === 'turn' || act.kind === 'pinch'))) { if (yawGoal !== null) { const d = yawGoal - yaw; yaw += d * Math.min(1, dt * 3.2); yawV = 0; if (Math.abs(d) < .004) { yaw = yawGoal; yawGoal = null; } busy = true; } else { if (Math.abs(yawV) > .01) { yaw += yawV * dt; yawV *= Math.pow(.02, dt); busy = true; } if (!CALM.matches) { if (G.phase === 'dust' && act && act.kind === 'stroke') yaw += dt * .34; if (G.phase === 'done' && now - lastIn > 9000) yaw += dt * .16; } } }
  stage.rotation.y = yaw; stage.updateMatrixWorld(true); if (layout(dt)) busy = true;
  if (G.phase === 'box') { if (drop) { drop.t += dt; const t = drop.t, y = t < .42 ? 7 * (1 - (t / .42) ** 2) : Math.abs(Math.sin((t - .42) * 9)) * .35 * Math.exp(-(t - .42) * 6); kit.position.y = y; if (t >= .42 && !drop.hit) { drop.hit = true; sfx.land(1); puff(new THREE.Vector3(0, .1, 0), 6, 1.6, null, .22); } if (t > 1.2) drop = null; busy = true; } else { const b = CALM.matches ? 0 : Math.max(0, Math.sin(now / 420)) * Math.max(0, Math.sin(now / 1900)); kit.position.y = b * .07; kit.rotation.z = Math.sin(now / 90) * .012 * b; } }
  if (kitT >= 0) { kitT += dt; kit.rotation.z = 0; poseKit(kitT); busy = true; if (kitT > 1.46) { kitT = -1; startBreak(); } }
  pumpTaps(); if (stepBlock(dt)) busy = true; stepTools(); stepParticles(dt); if (shakeA > 0) { shakeA = Math.max(0, shakeA - dt * 34); busy = true; }
  if (act && act.kind === 'stroke') { act.sp *= Math.pow(.02, dt); if (act.tool === 'dust' && act.last) { const h = palHit(act.lx, act.ly); if (h) addPoint(h); if (act.sp > .12 && rnd() < .5) { V.set(...act.last.p); puff(V.clone(), 1, .5, null, .26); if (rnd() < .35) spray(V.clone(), 2, null, .3, .4); } } if (act && act.runs.length) drawStroke(); if (act && act.kind === 'stroke') dragSound(act.tool, act.last ? act.sp : 0); busy = true; }
  if (blowT >= 0) { blowT += dt; const o = 1 - sst(.15, .9, blowT); PU.uDust.value = Math.max(.001, o); eyes.forEach(e => e.u.uDust.value = Math.min(e.u.uDust.value, o)); if (blowT > .95) { blowT = -1; painter.dustAll(false); PU.uDust.value = 0; for (let i = 0; i < 8; i++) surfaceSpark(.2); enterPaint(); } busy = true; }
  if (liveOp) { liveOp.t += dt; const u = liveOp.t / liveOp.sec; if (u >= 1) finishLive(); else painter.live(liveOp.op, liveOp.r * (1 - (1 - u) ** 2)); busy = true; }
  stepHover(now); stepHand(dt); if (press) busy = true; if (hov && G.phase === 'paint' && ui.tool === 'fill' && !act && kbPart < 0) { if (hov.r >= 0) { PU.uHi.value = hov.r; hiA = .75; } else hiA = 0; } else if (!act && kbPart < 0) hiA = 0;
  const ha = PU.uHiA.value + (hiA - PU.uHiA.value) * Math.min(1, dt * 12); if (Math.abs(ha - PU.uHiA.value) > .002) busy = true; PU.uHiA.value = ha;
  /* a little life: blinking, breathing, a hop when it is happy */
  if (G.phase === 'paint' || G.phase === 'done') { blinkT -= dt; const q = blinkT < 0 ? 0 : blinkT < .18 ? Math.sin(blinkT / .18 * PI) : 0; eyes.forEach(e => e.u.uBlink.value = Math.min(1, q * 1.25)); if (blinkT < 0) blinkT = rnd() < .2 ? .34 : 2.4 + rnd() * 4; if (q) busy = true; }
  if (G.phase === 'done') { let y = 0, s = CALM.matches ? 0 : Math.sin(now / 900) * .006; if (hop) { hop.t += dt; const u = hop.t / .46, i = Math.floor(u), f = u - i; if (i >= hop.n) hop = null; else { const amp = CALM.matches ? .05 : .42 * Math.pow(.6, i); y = 4 * f * (1 - f) * amp; s = (f < .12 ? -.07 * (1 - f / .12) : f > .88 ? -.07 * (f - .88) / .12 : .04 * Math.sin(f * PI)) * (CALM.matches ? .3 : 1); } busy = true; } palG.position.y = y; palG.scale.set(1 - s * .5, 1 + s, 1 - s * .5); }
  if (room.night !== room.goal) { const d = dt / (CALM.matches ? .2 : 1.7); room.night = room.goal > room.night ? Math.min(room.goal, room.night + d) : Math.max(room.goal, room.night - d); applyLight(); tintLedge(); busy = true; }
  PU.uNight.value = sst(.35, 1, room.night); PU.uKey.value.copy(key.position).normalize().transformDirection(cam.matrixWorldInverse);
  if (!CALM.matches) { const p = moteG.attributes.position.array; for (let i = 0; i < moteN; i++) { p[i * 3] += Math.sin(now / 2600 + i) * dt * .08 + dt * .03; p[i * 3 + 1] += Math.cos(now / 3100 + i * 2) * dt * .06; if (p[i * 3] > 8) p[i * 3] = -8; } moteG.attributes.position.needsUpdate = true; } motes.material.opacity = mix(.4, .16, room.night);
  if (!$('#hint').hidden) { if (G.phase !== 'break') $('#hint').hidden = true; else { V.set(block.center.x, block.center.y * 1.15, block.center.z).applyMatrix4(stage.matrixWorld).project(cam); const e = $('#hint'); e.style.left = (V.x + 1) / 2 * innerWidth + 'px'; e.style.top = (1 - V.y) / 2 * innerHeight + 'px'; } }
  return busy;
}
function draw() { painter.finishFrame(); R.render(scene, cam); lastDraw = clock; }
function loop(now) {
  requestAnimationFrame(loop); const gapT = now - lastTick; lastTick = now; clock = now; if (document.hidden || G.phase === 'load') { T0 = now; return; }
  const on = now < awake || act; if (!on) { if (CALM.matches || now - lastIn > 45000 || now - lastDraw < 40) { if (now - lastDraw > 400) T0 = now - 16; return; } }
  const dt = Math.min(OPT.dt || .05, (now - T0) / 1000); T0 = now; if (step(dt)) wake(120); draw();
  /* keep it smooth: if frames come slowly for a while, draw fewer pixels */
  if (on && !OPT.ratio) { if (gapT < 200) { slowS += gapT; slowN++; } if (slowN >= 40) { const avg = slowS / slowN; slowN = slowS = 0; if (avg > 27 && ratio > .8) { ratio = Math.max(.8, ratio * .82); R.setPixelRatio(ratio); R.setSize(innerWidth, innerHeight, false); if (avg > 45 && key.shadow.mapSize.x > 1024) { key.shadow.mapSize.setScalar(1024); if (key.shadow.map) { key.shadow.map.dispose(); key.shadow.map = null; } } } } } else slowN = slowS = 0;
}
cv.addEventListener('webglcontextlost', e => { e.preventDefault(); saveWip(); say($t('The picture was lost. Reload to carry on where you left off')); });

/* ---------- starting up ---------- */
let prog = 0; const progress = (p, t) => { prog = Math.max(prog, p); $('#bar i').style.width = prog + '%'; $('#bar').setAttribute('aria-valuenow', Math.round(prog)); if (t) $('#loadM').textContent = t; };
const breathe = () => new Promise(r => setTimeout(r, 20));
/* if the room can't be loaded the game still works, on a plain table */
function plainRoom() { const w = new THREE.DataTexture(new Uint8Array([200, 196, 188, 255]), 1, 1, THREE.RGBAFormat); w.needsUpdate = true; for (const k of ['desk', 'wall']) { const u = room.mats[k].uniforms; u.tD.value = u.tN.value = w; u.rD.value = 1.1; u.rN.value = .7; } const s = new THREE.Scene(); s.add(new THREE.Mesh(new THREE.SphereGeometry(20, 16, 12), new THREE.MeshBasicMaterial({ color: 0x9a948a, side: THREE.BackSide }))); const p = new THREE.PMREMGenerator(R); room.env.day = room.env.night = p.fromScene(s, .04).texture; p.dispose(); applyLight(); }
async function start(kept = {}) {
  $('#retry').hidden = true; progress(6); const night = (store.get('pp-room', '') || (document.documentElement.dataset.theme === 'dark' || (!document.documentElement.dataset.theme && matchMedia('(prefers-color-scheme:dark)').matches) ? 'night' : 'day')) === 'night'; lampIcon(night); ratio = OPT.ratio || Math.min(devicePixelRatio || 1, 2); R.setPixelRatio(ratio); R.setSize(innerWidth, innerHeight, false);
  /* pals saved by the first version count as found */
  const s = seen(); shelf().forEach(x => { const k = x.k || KEYS.find(q => KITS[q].n.toLowerCase() === String(x.n).toLowerCase()) || { 't. rex': 'trex', dinosaur: 'trex' }[String(x.n).toLowerCase()]; if (k) s[k] = 1; }); store.set('pp-seen', s);
  const font = document.fonts && document.fonts.load ? Promise.race([Promise.all([document.fonts.load('700 40px Fredoka', 'Pals' + $t('Pals')), document.fonts.load('600 40px Fredoka')]).catch(() => { }), new Promise(r => setTimeout(r, 2500))]) : Promise.resolve(), wip = kept.wip || store.get('pp-wip', null), use = wip && KITS[wip.k] ? wip : null, k = OPT.kit || (use ? use.k : chooseKit());
  loadScript('pals/pics.js').catch(() => { }); const roomP = loadRoom(night).then(() => progress(55)).catch(() => { plainRoom(); progress(55); }), palP = loadPal(k).then(() => progress(80, $t('Mixing the plaster')));
  await Promise.all([roomP, palP, font]); drawEmboss(); progress(86, $t('Laying out the brushes')); await breathe(); let back = {};
  if (use && !OPT.kit) { back = { phase: use.phase, seed: use.seed, id: use.id, nm: use.nm, dirty: use.dirty }; if (use.phase === 'paint') try { back.ops = await openPaint(use.p, use.r, use.k); } catch (e) { back.ops = []; } }
  await bring(k, back); progress(94); await breathe();
  /* draw everything once, hidden, so nothing stutters the first time it appears */
  const vis = new Map(); [palG, blockG, kit, tools, ...Object.values(hand)].forEach(o => { vis.set(o, o.visible); o.visible = true; }); const sp = [puffs[0].s, sparks[0].s]; sp.forEach(o => o.visible = true); const ex = scene.environment; resize(); layout(); draw(); if (painter.mesh && !painter.ops.length) { painter.stroke({ t: 'e', w: .01, r: -1, q: [] }, [[0, 99, 0, 0, 1, 0]]); painter.stroke({ t: 'b', w: .01, r: -1, c: '#ffffff', f: 'matte' }, [[0, 99, 0, 0, 1, 0]]); } vis.forEach((v, o) => o.visible = v); sp.forEach(o => o.visible = false); scene.environment = ex;
  progress(100); T0 = performance.now(); clock = lastIn = T0; wake(2500); $('#load').classList.add('gone'); setTimeout(() => $('#load').hidden = true, 600); requestAnimationFrame(loop); document.fonts && document.fonts.load && document.fonts.load('700 40px Fredoka', 'Pals' + $t('Pals')).then(() => { kitTex.forEach(([t, kind]) => { const c = t.image; boxArt[kind](c.getContext('2d'), c.width, c.height); t.needsUpdate = true; }); drawEmboss(); wake(300); }).catch(() => { });
}
const boot = d => start(d || {}).catch(e => { console.error(e); G.phase = 'load'; $('#loadM').textContent = $t('The craft table didn’t load. Check your connection and try again.'); $('#retry').hidden = false; });
$('#retry').onclick = () => { prog = 0; boot(); };
{ const hot = window.claude && window.claude.hot; if (hot && hot.snapshot) try { hot.snapshot(() => { const w = wipNow(); if (w) { w.p = 'j' + JSON.stringify(w.o); w.o = 0; } return { wip: w }; }); } catch (e) { } if (hot && hot.ready) hot.ready(boot); else boot(hot && hot.data); }
