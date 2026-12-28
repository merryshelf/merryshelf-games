/* Plaster Pals: the craft corner. The set and its light come from Blender (room/), everything that moves is lit live. */
const cv = $('#c'), R = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, powerPreference: 'high-performance' });
R.outputEncoding = THREE.sRGBEncoding; R.toneMapping = THREE.ACESFilmicToneMapping; R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap; R.setClearColor(0x1b3a39, 1);
const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(36, 1, .5, 120);
const LC = h => new THREE.Color(h).convertSRGBToLinear();
const DESK = -.26, WALL = -11, LEDGE = 2.9;
const V = new THREE.Vector3(), V2 = new THREE.Vector3(), UP = new THREE.Vector3(0, 1, 0);

/* ---------- light: morning sun or evening lamp ---------- */
const LIGHTS = {
  day: { at: [-6, 11, 8], col: [1, .91, .76], key: 1.7, env: .62, exp: .84, shadow: .52 },
  night: { at: [8.2, 10.4, 3.0], col: [1, .74, .47], key: 1.9, env: 1.5, exp: 1.06, shadow: .6 }
};
const key = new THREE.DirectionalLight(0xffffff, 1.4); key.castShadow = true; key.shadow.mapSize.setScalar(OPT.shadow || (COARSE ? 1024 : 2048));
Object.assign(key.shadow.camera, { left: -7.5, right: 7.5, top: 7.5, bottom: -7.5, near: 1, far: 34 }); key.shadow.bias = -.0003; key.shadow.normalBias = .035; key.shadow.radius = 2; scene.add(key);
const room = { night: 0, goal: 0, tex: {}, env: {}, u: { uN: { value: 0 } } };       // night: 0 morning .. 1 evening, moving toward goal

const ROOM_VERT = 'varying vec2 vT;varying vec3 vW;void main(){vT=uv;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}';
const ROOM_HEAD = 'uniform sampler2D tD,tN;uniform float rD,rN,uN;varying vec2 vT;varying vec3 vW;vec3 light(){return mix(pow(texture2D(tD,vT).rgb,vec3(2.2))*rD,pow(texture2D(tN,vT).rgb,vec3(2.2))*rN,uN);}';
function roomMaterial(name, body = 'vec3 c=light();', extra = '') {
  const m = new THREE.ShaderMaterial({ uniforms: { tD: { value: null }, tN: { value: null }, rD: { value: 1 }, rN: { value: 1 }, uN: room.u.uN }, vertexShader: ROOM_VERT, fragmentShader: `${ROOM_HEAD}${extra}
void main(){${body}gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <encodings_fragment>
}` });
  room.mats = Object.assign(room.mats || {}, { [name]: m }); return m;
}
/* the desk: boards with real grain, and a cutting mat with its printed grid, times the baked light */
const deskM = roomMaterial('desk', `
  vec3 L=light(),c=vec3(0.);vec2 p=vW.xz,q=abs(p-vec2(0.,.4))-vec2(7.6,5.3)+.35;float d=length(max(q,0.))+min(max(q.x,q.y),0.)-.35,w=fwidth(p.x)+fwidth(p.y),edge=smoothstep(-.02,.02,d);
  if(edge>0.){
    float row=floor((p.y+40.)/3.7),px=p.x+row*7.3,gy=fract((p.y+40.)/3.7);
    float warp=fbm3(vec3(px*.16,p.y*.55,row*3.1))*1.9,g=fbm3(vec3(px*.22,p.y*2.6+warp*2.2,row)),f=n3(vec3(px*1.1,p.y*30.,row*5.)),ring=.5+.5*sin((p.y*2.4+warp*7.)*2.6);
    vec3 wood=mix(vec3(.30,.135,.050),vec3(.56,.31,.135),clamp(g*.75+ring*.32+f*.22-.18,0.,1.));wood*=.90+.16*h31(vec3(row,2.,5.));
    float gap=min(gy,1.-gy)*3.7;wood*=mix(.45,1.,smoothstep(0.,.035,gap));c=wood*mix(.55,1.,smoothstep(0.,.16,d));
  }
  if(edge<1.){
    vec3 mat=vec3(.030,.130,.122)*(.94+.12*n3(vec3(p*9.,1.)))*(.98+.05*n3(vec3(p*60.,1.)));
    vec2 g1=abs(fract(p+.5)-.5),tk=abs(fract(p*5.+.5)-.5)/5.;float ln=(1.-smoothstep(.012,.012+w,min(g1.x,g1.y)))*.10*step(d,-.45);
    ln=max(ln,(1.-smoothstep(.02,.02+w,abs(d+.42)))*.42);ln=max(ln,(1.-smoothstep(.008,.008+w,min(tk.x,tk.y)))*step(-.42,d)*step(d,-.27)*.3);
    c=mix(mix(mat,vec3(.50,.66,.56),ln),c,edge);
  }
  vec3 e=normalize(cameraPosition-vW);c=c*L+L*.05*pow(1.-max(e.y,0.),4.);`, NOISE_GLSL);
const desk = new THREE.Mesh(new THREE.PlaneGeometry(40, 26), deskM); desk.rotation.x = -PI / 2; desk.position.set(0, DESK, 2); scene.add(desk);
const wallMesh = new THREE.Mesh(new THREE.PlaneGeometry(48, 16), roomMaterial('wall')); wallMesh.position.set(0, DESK + 8, WALL); scene.add(wallMesh);
/* the desk texture covers x -20..20, z -11..15; its front edge simply runs on */
const shadowM = new THREE.ShadowMaterial({ opacity: .45, color: 0x06100f }); const catcher = new THREE.Mesh(new THREE.PlaneGeometry(40, 26), shadowM); catcher.rotation.x = -PI / 2; catcher.position.set(0, DESK + .012, 2); catcher.receiveShadow = true; scene.add(catcher);
let propsMesh = null;

function ldrTexture(img) { const t = new THREE.Texture(img); t.minFilter = THREE.LinearMipmapLinearFilter; t.anisotropy = Math.min(4, R.capabilities.getMaxAnisotropy()); t.needsUpdate = true; return t; }
async function envTexture(E) {
  const img = await loadImg(E.src), c = document.createElement('canvas'), w = c.width = img.width, h = c.height = img.height, x = c.getContext('2d'); x.drawImage(img, 0, 0);
  const s = x.getImageData(0, 0, w, h).data, f = new Float32Array(w * h * 4); for (let y = 0; y < h; y++) for (let i = 0; i < w; i++) { const a = (y * w + i) * 4, b = ((h - 1 - y) * w + i) * 4; const c = [0, 1, 2].map(k => Math.pow(s[a + k] / 255, 2.2) * E.r), l = c[0] * .3 + c[1] * .59 + c[2] * .11; for (let k = 0; k < 3; k++) f[b + k] = mix(c[k], l, .6); f[b + 3] = 1; }          // green walls would tint white plaster, so their color is held back
  const t = new THREE.DataTexture(f, w, h, THREE.RGBAFormat, THREE.FloatType); t.mapping = THREE.EquirectangularReflectionMapping; t.needsUpdate = true;
  const g = new THREE.PMREMGenerator(R), out = g.fromEquirectangular(t).texture; g.dispose(); t.dispose(); return out;
}
function loadLight(when) {
  return room.tex[when] || (room.tex[when] = (async () => {
    await loadScript('room/' + when + '.js'); const D = ROOM[when], [d, w, p] = await Promise.all(['desk', 'wall', 'props'].map(k => loadImg(D[k].src)));
    const T = { desk: ldrTexture(d), wall: ldrTexture(w), props: ldrTexture(p) }; room.env[when] = await envTexture(D.env);
    const s = when === 'day' ? 'D' : 'N'; for (const k in T) { const u = room.mats[k].uniforms; u['t' + s].value = T[k]; u['r' + s].value = D[k].r; if (!u[s === 'D' ? 'tN' : 'tD'].value) { u[s === 'D' ? 'tN' : 'tD'].value = T[k]; u[s === 'D' ? 'rN' : 'rD'].value = D[k].r; } }
  })().catch(e => { delete room.tex[when]; throw e; }));
}
async function loadRoom(night) {
  roomMaterial('props'); room.night = room.goal = night ? 1 : 0; room.u.uN.value = room.night;
  const mesh = (async () => {
    await loadScript('room/set.js'); const H = ROOM.set.head, b = await gunzip(fromB64(ROOM.set.b64)), nv = H.nv, ni = H.nt * 3, S = (1 << H.bits) - 1, P = new Float32Array(nv * 3), T = new Float32Array(nv * 2), I = nv > 65535 ? new Uint32Array(ni) : new Uint16Array(ni), n5 = nv * 5, at = (o, n, i) => b[o + i] | b[o + n + i] << 8;
    for (let c = 0; c < 5; c++) for (let i = 0, l = 0; i < nv; i++) { l += unzig(at(0, n5, c * nv + i)); if (c < 3) P[i * 3 + c] = H.lo[c] + l / S * (H.hi[c] - H.lo[c]); else T[i * 2 + c - 3] = l / S; }
    for (let i = 0, l = 0, o = n5 * 2; i < ni; i++) { l += unzig(at(o, ni, i) | b[o + ni * 2 + i] << 16); I[i] = l; }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.BufferAttribute(T, 2)); g.setIndex(new THREE.BufferAttribute(I, 1)); propsMesh = new THREE.Mesh(g, room.mats.props); propsMesh.material.side = THREE.DoubleSide; propsMesh.frustumCulled = false;
  })();
  await Promise.all([mesh, loadLight(night ? 'night' : 'day')]); scene.add(propsMesh); applyLight();
}
const lerp3 = (a, b, t) => a.map((x, i) => mix(x, b[i], t));
function applyLight() {
  const t = room.night, D = LIGHTS.day, N = LIGHTS.night, e = sst(0, 1, t); room.u.uN.value = e;
  /* the key light travels in an arc, so the shadows swing round as evening falls */
  const p = lerp3(D.at, N.at, e); key.position.set(p[0], p[1] + 3 * Math.sin(e * PI), p[2] + 3 * Math.sin(e * PI)); key.color.setRGB(...lerp3(D.col, N.col, e)); key.intensity = mix(D.key, N.key, e) * (1 - .6 * Math.sin(e * PI)); R.toneMappingExposure = mix(D.exp, N.exp, e); shadowM.opacity = mix(D.shadow, N.shadow, e) * (1 - .5 * Math.sin(e * PI));
  scene.environment = room.env[t > .5 ? 'night' : 'day'] || room.env.day || room.env.night || null; const k = mix(D.env, N.env, e); live.forEach(m => m.envMapIntensity = k * (m.userData.env || 1));
}
const live = [];          // materials lit live; their reflections dim with the evening
const std = o => { const m = new THREE.MeshStandardMaterial(Object.assign({ roughness: .8, metalness: 0 }, o)); live.push(m); return m; };

/* ---------- textures drawn here ---------- */
function ctex(w, h, draw, rx = 1, ry = 1) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); t.encoding = THREE.sRGBEncoding; t.anisotropy = 4; return t; }
const grain = (base, line, n) => (x, w, h) => { x.fillStyle = base; x.fillRect(0, 0, w, h); for (let i = 0; i < n; i++) { const y = rnd() * h, k = rnd() * 6; x.strokeStyle = line.replace('A', (.04 + rnd() * .13).toFixed(2)); x.lineWidth = .6 + rnd() * 2.4; x.beginPath(); x.moveTo(0, y); for (let s = 0; s <= w; s += 16) x.lineTo(s, y + Math.sin(s / w * PI * 2 + k) * 5); x.stroke(); } };
const plateT = ctex(1024, 1024, (x, w, h) => {
  grain('#c79c66', 'rgba(110,68,34,A)', 260)(x, w, h); x.strokeStyle = 'rgba(110,70,36,.35)'; x.lineWidth = 3; for (const r of [.475, .455]) { x.beginPath(); x.arc(w / 2, h / 2, w * r, 0, 7); x.stroke(); }
  x.strokeStyle = 'rgba(110,70,36,.30)'; for (let i = 0; i < 48; i++) { const a = i / 48 * PI * 2, r = i % 12 ? .445 : .43; x.beginPath(); x.moveTo(w / 2 + Math.cos(a) * w * r, h / 2 + Math.sin(a) * w * r); x.lineTo(w / 2 + Math.cos(a) * w * .455, h / 2 + Math.sin(a) * w * .455); x.stroke(); }
});
const radial = (stops, n = 64) => { const c = document.createElement('canvas'); c.width = c.height = n; const x = c.getContext('2d'), g = x.createRadialGradient(n / 2, n / 2, 0, n / 2, n / 2, n / 2); stops.forEach(([o, s]) => g.addColorStop(o, s)); x.fillStyle = g; x.fillRect(0, 0, n, n); return new THREE.CanvasTexture(c); };
const soft = radial([[0, 'rgba(255,255,255,1)'], [1, 'rgba(255,255,255,0)']]);
const smokeT = (() => { const n = 128, c = document.createElement('canvas'); c.width = c.height = n; const x = c.getContext('2d'), d = x.createImageData(n, n); for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const u = i / n * 2 - 1, v = j / n * 2 - 1, r = Math.hypot(u, v), f = noise3(i * .06, j * .06, 1) * .6 + noise3(i * .14, j * .14, 5) * .4, k = (j * n + i) * 4; d.data[k] = d.data[k + 1] = d.data[k + 2] = 255; d.data[k + 3] = 255 * cl((1 - r) * 1.5, 0, 1) * cl((f - .22) * 1.7, 0, 1); } x.putImageData(d, 0, 0); return new THREE.CanvasTexture(c); })();
const starT = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'); const g = x.createRadialGradient(32, 32, 0, 32, 32, 12); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); x.fillStyle = '#fff'; x.beginPath(); for (let i = 0; i < 8; i++) { const a = i * PI / 4, r = i % 2 ? 4 : 31; x.lineTo(32 + Math.cos(a) * r, 32 + Math.sin(a) * r); } x.fill(); return new THREE.CanvasTexture(c); })();
const heartT = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'); x.fillStyle = '#fff'; x.beginPath(); x.moveTo(32, 56); x.bezierCurveTo(-6, 30, 10, 4, 32, 20); x.bezierCurveTo(54, 4, 70, 30, 32, 56); x.fill(); return new THREE.CanvasTexture(c); })();

/* ---------- the turntable: everything on it turns together ---------- */
const stage = new THREE.Group(); scene.add(stage);
const plate = new THREE.Mesh(new THREE.LatheGeometry([[0, DESK + .002], [3.52, DESK + .002], [3.52, DESK + .05], [3.48, -.06], [3.42, -.012], [3.34, -.004]].map(([a, b]) => new THREE.Vector2(a, b)), 72), std({ color: LC('#a97c4a'), roughness: .5 }));
const plateTop = new THREE.Mesh(new THREE.CircleGeometry(3.35, 72), std({ map: plateT, roughness: .5 })); plateTop.rotation.x = -PI / 2; plateTop.position.y = -.004;
plate.receiveShadow = plateTop.receiveShadow = true; stage.add(plate, plateTop);
const FLOOR = (x, z) => Math.hypot(x, z) < 3.4 ? 0 : DESK;

/* ---------- things that fly: plaster chips, dust, sparks, hearts ---------- */
const NCH = COARSE ? 170 : 260, chipM = std({ color: LC('#efeae0'), roughness: .95 });
const chips = new THREE.InstancedMesh((() => { const g = new THREE.DodecahedronGeometry(1, 0), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = .72 + .5 * hash3(Math.round(x * 9), Math.round(y * 9), Math.round(z * 9)); p.setXYZ(i, x * k, y * k * .8, z * k); } g.computeVertexNormals(); return g; })(), chipM, NCH); chips.castShadow = chips.receiveShadow = true; chips.frustumCulled = false; stage.add(chips);
const ch = [...Array(NCH)].map(() => ({ p: new THREE.Vector3(0, -50, 0), v: new THREE.Vector3(), s: 0, age: 99, life: 5, r: 0 })); let chi = 0;
const M4 = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), SV = new THREE.Vector3();
function spray(p, n, dir, power = 1, size = 1) { if (CALM.matches) n = Math.ceil(n * .4); for (let k = 0; k < n; k++) { const d = ch[chi]; chi = (chi + 1) % NCH; const a = rnd() * PI * 2, sp = (.4 + rnd() * 2) * power; d.p.copy(p).add(V.set(rnd() - .5, rnd() - .5, rnd() - .5).multiplyScalar(.4)); d.v.set(Math.cos(a) * sp, (1.2 + rnd() * 3) * power, Math.sin(a) * sp); if (dir) d.v.addScaledVector(dir, 2.2 * power * rnd()); d.s = (.02 + rnd() * rnd() * .11) * size; d.age = 0; d.life = 3.2 + rnd() * 2.6; d.r = rnd() * 6; } wake(6500); }
const sprite = (map, color, blend) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map, color, transparent: true, opacity: 0, depthWrite: false, blending: blend || THREE.NormalBlending })); s.visible = false; stage.add(s); return s; };
const puffs = [...Array(34)].map(() => ({ s: sprite(smokeT, 0xe9e2d6), age: 9, life: 1, big: 1, v: new THREE.Vector3(), a: .4 })); let pfi = 0;
function puff(p, n, big = 1, dir, a = .42) { if (CALM.matches) n = Math.ceil(n / 3); for (let k = 0; k < n; k++) { const d = puffs[pfi]; pfi = (pfi + 1) % puffs.length; d.s.position.set(p.x + (rnd() - .5) * .8 * big, p.y + (rnd() - .5) * .5 * big, p.z + (rnd() - .5) * .8 * big); d.v.set((rnd() - .5) * .9, .3 + rnd() * .5, (rnd() - .5) * .9); if (dir) d.v.addScaledVector(dir, 1.4); d.age = 0; d.life = 1.1 + rnd() * .9; d.big = big * (.7 + rnd() * .7); d.a = a; d.s.material.rotation = rnd() * 6; d.s.visible = true; } wake(2200); }
const sparks = [...Array(44)].map(() => ({ s: sprite(starT, 0xffe9b0, THREE.AdditiveBlending), age: 9, life: 1, v: new THREE.Vector3(), z: .2 })); let spi = 0;
function sparkle(p, z = .22, v, color = 0xffe9b0, map = starT, add = true) { const d = sparks[spi]; spi = (spi + 1) % sparks.length; d.s.position.copy(p); d.s.material.map = map; d.s.material.color.setHex(color); d.s.material.blending = add ? THREE.AdditiveBlending : THREE.NormalBlending; d.age = 0; d.life = .7 + rnd() * .7; d.z = z; if (v) d.v.copy(v); else d.v.set((rnd() - .5) * .5, .5 + rnd() * .7, (rnd() - .5) * .5); d.s.visible = true; wake(1600); }
function stepParticles(dt) {
  let moving = false;
  for (let i = 0; i < NCH; i++) {
    const d = ch[i]; if (d.age > d.life) continue; moving = true; d.age += dt; d.v.y -= 15 * dt; d.p.addScaledVector(d.v, dt); const g = FLOOR(d.p.x, d.p.z) + d.s * .5; if (d.p.y < g) { d.p.y = g; d.v.y *= -.28; d.v.x *= .45; d.v.z *= .45; } else d.r += dt * 8;
    const s = d.age > d.life - 1 ? d.s * Math.max(0, d.life - d.age) : d.s; E.set(d.r, d.r * .7, 0); Q.setFromEuler(E); SV.setScalar(s); M4.compose(d.p, Q, SV); if (d.age > d.life) M4.makeTranslation(0, -50, 0); chips.setMatrixAt(i, M4);
  }
  if (moving) chips.instanceMatrix.needsUpdate = true;
  const lit = mix(1, .62, room.night);
  for (const d of puffs) { if (d.age > d.life) { d.s.visible = false; continue; } d.age += dt; const t = d.age / d.life; d.s.material.opacity = d.a * Math.min(1, t * 9) * (1 - t) ** 1.5; d.s.material.color.setRGB(.86 * lit, .81 * lit, .74 * lit * (1 - .25 * room.night)); d.s.scale.setScalar(d.big * (.7 + 1.5 * Math.sqrt(t))); d.s.position.addScaledVector(d.v, dt * (1 - t)); }
  for (const p of sparks) { if (p.age > p.life) { p.s.visible = false; continue; } p.age += dt; const t = p.age / p.life, k = Math.sin(Math.min(1, t) * PI); p.s.material.opacity = k * .9; p.s.scale.setScalar(p.z * (.5 + .7 * k)); p.s.material.rotation = p.s.material.map === starT ? t * 1.2 : 0; p.s.position.addScaledVector(p.v, dt); }
}
for (let i = 0; i < NCH; i++) { M4.makeTranslation(0, -50, 0); chips.setMatrixAt(i, M4); }
/* specks of dust drifting in the window light */
const moteN = 46, moteG = new THREE.BufferGeometry(), moteP = new Float32Array(moteN * 3); for (let i = 0; i < moteN; i++) moteP.set([(rnd() - .5) * 16, rnd() * 6, -8 + rnd() * 11], i * 3); moteG.setAttribute('position', new THREE.BufferAttribute(moteP, 3));
const motes = new THREE.Points(moteG, new THREE.PointsMaterial({ map: soft, color: 0xffedcc, size: .06, transparent: true, opacity: .5, depthWrite: false, blending: THREE.AdditiveBlending })); motes.frustumCulled = false; scene.add(motes);

/* ---------- hammer and chisel ---------- */
const lathe = (pts, m, n = 24) => { const o = new THREE.Mesh(new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), n), m); o.castShadow = true; return o; };
const steelM = std({ color: LC('#aeb4ba'), metalness: .95, roughness: .3 }), beechM = std({ map: ctex(256, 256, grain('#e2c594', 'rgba(150,104,60,A)', 60)), roughness: .5 }), coralM = std({ color: LC('#e2694f'), roughness: .35 }), tealM = std({ color: LC('#2f7d78'), roughness: .35 });
const tools = new THREE.Group(), hammer = new THREE.Group(), TS = .85; let toolT0 = -1;
{
  const blade = new THREE.Mesh(new THREE.BoxGeometry(.2, .9, .06), steelM); blade.geometry.attributes.position.array.forEach((v, i, a) => { if (i % 3 === 1 && v < 0) a[i + 1] *= .08; }); blade.geometry.computeVertexNormals(); blade.position.y = .45; blade.castShadow = true;
  tools.add(blade, lathe([[.07, .86], [.1, .95], [.1, 1.05], [.13, 1.08], [.13, 1.16], [.1, 1.2], [.125, 1.5], [.12, 1.9], [.09, 2.0], [0, 2.02]], coralM), lathe([[.105, 1.93], [.125, 1.95], [.125, 2.0], [0, 2.05]], steelM));
  const head = lathe([[0, -.42], [.24, -.42], [.27, -.38], [.25, 0], [.27, .38], [.24, .42], [0, .42]], beechM, 28); const h = lathe([[.05, 0], [.075, .1], [.06, .5], [.075, 1.3], [.095, 1.9], [.08, 2.2], [0, 2.25]], beechM); h.rotation.z = -PI / 2; hammer.add(head, h); tools.add(hammer);
}
stage.add(tools); tools.visible = false;
/* where a tap landed, in the stage's own frame (so tools stay put while the stage turns): the point, the surface normal turned
   toward the camera, and the camera's toward-you and right directions */
function surfAxes(point, normal) {
  const qi = stage.quaternion.clone().invert(), toC = cam.position.clone().sub(point).normalize(), right = new THREE.Vector3().setFromMatrixColumn(cam.matrixWorld, 0), n = normal.clone(); if (n.dot(toC) < 0) n.addScaledVector(toC, -2 * n.dot(toC));
  return { p: stage.worldToLocal(point.clone()), n: n.applyQuaternion(qi), toC: toC.applyQuaternion(qi), right: right.applyQuaternion(qi) };
}
const TX = new THREE.Vector3(), TY = new THREE.Vector3(), TZ = new THREE.Vector3(), TM = new THREE.Matrix4();
/* the chisel's tip sits on the tapped spot and points into the plaster, leaning toward you so it stays in view, mallet handle to the right */
function aimTools(s) {
  TY.copy(s.n).multiplyScalar(.75).add(V2.set(0, .7, 0)).addScaledVector(s.right, .5 * Math.max(0, s.n.dot(s.toC))).addScaledVector(s.toC, .2).normalize();
  TX.copy(s.right).addScaledVector(TY, -s.right.dot(TY)).normalize(); TZ.crossVectors(TX, TY); TM.makeBasis(TX, TY, TZ); tools.quaternion.setFromRotationMatrix(TM); tools.position.copy(s.p).addScaledVector(TY, -.05); tools.scale.setScalar(TS); tools.visible = true; toolT0 = clock; wake(900);
}
function stepTools() {
  if (toolT0 < 0) return; const t = (clock - toolT0) / 520; if (t >= 1) { toolT0 = -1; tools.visible = false; return; }
  const imp = .36, lift = t < .22 ? .35 + 1.1 * sst(0, .22, t) : t < imp ? 1.45 * (1 - ((t - .22) / (imp - .22)) ** 2) : .25 * Math.sin((t - imp) / (1 - imp) * PI) + (t - imp) / (1 - imp) * .6;
  hammer.position.y = 2.05 + .43 + lift; hammer.rotation.x = lift * .22; hammer.rotation.z = lift * .1; tools.scale.setScalar(TS * (t > imp && t < imp + .08 ? 1.04 : 1)); tools.children[0].position.y = .45 - (t > imp ? .04 : 0);
}

/* ---------- hand tools for painting and dusting; bristle or rubber end at the origin, handle along +Y ---------- */
const wetM = std({ color: LC('#e85d75'), roughness: .3, side: THREE.DoubleSide }), hairM = std({ color: LC('#e6cf9f'), roughness: .9, side: THREE.DoubleSide }), hand = {};
{
  const g = k => { const o = new THREE.Group(); hand[k] = o; o.visible = false; stage.add(o); return o; };
  g('brush').add(lathe([[0, 0], [.035, .03], [.07, .08], [.09, .15], [.096, .24], [.093, .3]], wetM), lathe([[.093, .3], [.086, .36], [.076, .42]], hairM), lathe([[.076, .4], [.086, .42], [.086, .48], [.081, .5], [.081, .55], [.087, .57], [.087, .61]], steelM), lathe([[.079, .61], [.089, .71], [.081, .95], [.063, 1.3], [.05, 1.55], [.055, 1.61], [.038, 1.65], [0, 1.66]], tealM));
  /* soft wide brush for dusting */
  const d = g('dust'), tuft = lathe([[0, 0], [.3, .02], [.36, .12], [.33, .4], [.25, .66]], std({ color: LC('#f0dcb4'), roughness: 1, side: THREE.DoubleSide }), 32), p = tuft.geometry.attributes.position; for (let i = 0; i < p.count; i++) { const a = Math.atan2(p.getZ(i), p.getX(i)), y = p.getY(i); if (y < .3) p.setY(i, y + .05 * Math.sin(a * 13) * (1 - y / .3)); } tuft.geometry.computeVertexNormals();
  d.add(tuft, lathe([[.25, .6], [.28, .64], [.28, .8], [.25, .84]], steelM, 32), lathe([[.24, .83], [.26, .93], [.15, 1.12], [.12, 1.4], [.15, 1.72], [.11, 1.9], [0, 1.94]], coralM, 32));
  /* sponge on a stick, rubber stamp, eraser */
  g('sponge').add(lathe([[0, 0], [.12, .01], [.17, .07], [.17, .22], [.12, .3], [0, .31]], std({ color: LC('#f3cf4a'), roughness: 1 })), lathe([[.19, .02], [.0, -.01]], wetM), lathe([[.05, .3], [.055, .6], [.07, 1.1], [.05, 1.4], [0, 1.42]], beechM));
  g('stamp').add(lathe([[0, 0], [.3, 0], [.3, .07], [0, .07]], wetM), lathe([[0, .07], [.32, .07], [.32, .22], [.2, .3], [.09, .42], [.08, .75], [.16, .95], [.18, 1.12], [.12, 1.26], [0, 1.3]], beechM, 32));
  g('eraser').add((() => { const m = new THREE.Mesh(new THREE.BoxGeometry(.34, .62, .2), std({ color: LC('#f2a0b4'), roughness: .8 })); m.position.y = .31; m.castShadow = true; return m; })(), (() => { const m = new THREE.Mesh(new THREE.BoxGeometry(.36, .36, .22), tealM); m.position.y = .5; m.castShadow = true; return m; })());
}

/* ---------- the kit box ---------- */
const FONT = 'Fredoka, ui-rounded, system-ui, sans-serif', kit = new THREE.Group(); stage.add(kit); let kitParts = null;
function paw(x, cx, cy, s, rot = 0) { x.save(); x.translate(cx, cy); x.rotate(rot); x.beginPath(); x.ellipse(0, s * .28, s * .42, s * .34, 0, 0, 7); x.fill(); for (const [a, b, c] of [[-.5, -.12, .15], [-.19, -.42, .17], [.19, -.42, .17], [.5, -.12, .15]]) { x.beginPath(); x.ellipse(a * s, b * s, c * s, c * s * 1.25, a * .5, 0, 7); x.fill(); } x.restore(); }
function boxPattern(x, w, h) { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#4a94e6'); g.addColorStop(1, '#2b62bd'); x.fillStyle = g; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(255,255,255,.10)'; const s = 96; for (let j = 0; j * s * .8 < h + s; j++) for (let i = 0; i * s < w + s; i++) paw(x, i * s + (j % 2) * s / 2, j * s * .8, s * .34, ((i * 7 + j * 3) % 5 - 2) * .2); }
const boxArt = {
  front(x, w, h) {
    boxPattern(x, w, h); const cx = w / 2, m = Math.min(w, h * 1.15), rays = x.createRadialGradient(cx, h * .4, 0, cx, h * .4, m * .62); rays.addColorStop(0, 'rgba(255,255,255,.38)'); rays.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = rays; x.fillRect(0, 0, w, h);
    x.fillStyle = '#ffd25a'; x.fillRect(0, h * .74, w, h * .15); x.fillStyle = '#e2694f'; x.fillRect(0, h * .89, w, h * .022);
    x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineJoin = 'round'; const f = Math.min(m * .2, h * .2); x.font = `700 ${f}px ${FONT}`; x.strokeStyle = '#173a7a'; x.lineWidth = f * .2; const y1 = h * .19, y2 = y1 + f * .98; for (const [t, y] of [[$t('Plaster'), y1], [$t('Pals'), y2]]) { x.strokeText(t, cx, y + f * .05, w * .92); x.strokeText(t, cx, y, w * .92); } x.fillStyle = '#fff'; x.fillText($t('Plaster'), cx, y1, w * .92); x.fillText($t('Pals'), cx, y2, w * .92);
    const r = Math.min(m * .115, h * .125), y3 = h * .57; x.fillStyle = 'rgba(20,50,110,.35)'; x.beginPath(); x.arc(cx, y3 + r * .12, r * 1.08, 0, 7); x.fill(); x.fillStyle = '#fff'; x.beginPath(); x.arc(cx, y3, r, 0, 7); x.fill(); x.fillStyle = '#e2694f'; x.font = `700 ${r * 1.5}px ${FONT}`; x.fillText('?', cx, y3 + r * .08);
    x.fillStyle = '#fff'; for (const [a, b, s] of [[-1.9, -.35, .5], [1.9, -.1, .62], [-1.55, .5, .36], [1.5, .72, .3]]) { x.beginPath(); for (let i = 0; i < 8; i++) { const t = i * PI / 4, q = (i % 2 ? .3 : 1) * s * r * .55; x.lineTo(cx + a * r + Math.sin(t) * q, y3 + b * r - Math.cos(t) * q); } x.fill(); }
    x.fillStyle = '#173a7a'; x.font = `600 ${Math.min(h * .078, w * .072)}px ${FONT}`; x.fillText($t('Dig out a surprise pal'), cx, h * .818, w * .94);
  },
  side(x, w, h) { boxPattern(x, w, h); x.fillStyle = '#ffd25a'; x.fillRect(0, h * .74, w, h * .15); x.fillStyle = '#e2694f'; x.fillRect(0, h * .89, w, h * .022); },
  top(x, w, h) { boxPattern(x, w, h); x.fillStyle = '#ffd25a'; x.fillRect(0, h * .4, w, h * .2); x.fillStyle = '#173a7a'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = `700 ${Math.min(h * .13, w * .1)}px ${FONT}`; x.fillText($t('Open me'), w / 2, h * .505, w * .94); }
};
const kitTex = [];           // drawn again once the web font has arrived
function artTexture(kind, w, h) { const k = 150, W = Math.round(cl(w * k, 128, 1024)), H = Math.round(cl(h * k, 128, 1024)), t = ctex(W, H, boxArt[kind]); t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; kitTex.push([t, kind]); return t; }
function mkKit(half, center) {
  while (kit.children.length) kit.remove(kit.children[0]); if (kitParts) kitParts.mats.forEach(m => { m.map && m.map.dispose(); m.dispose(); live.splice(live.indexOf(m), 1); }); kitTex.length = 0;
  const w = half.x * 2 + .3, h = half.y * 2 + .3, d = half.z * 2 + .3, T = .07, card = o => std(Object.assign({ roughness: .55, transparent: true }, o)), inner = card({ color: LC('#c9a679'), roughness: .9 });
  const F = card({ map: artTexture('front', w, h) }), S = card({ map: artTexture('side', d, h) }), U = card({ map: artTexture('top', w, d) }), rim = card({ color: LC('#3a7cd0') }), mats = [inner, F, S, U, rim];
  const wall = (ww, m, x, z, ry) => { const p = new THREE.Group(), b = new THREE.Mesh(new THREE.BoxGeometry(ww, h, T), [rim, rim, rim, rim, m, inner]); b.position.y = h / 2; b.castShadow = b.receiveShadow = true; p.add(b); p.position.set(x, 0, z); p.rotation.order = 'YXZ'; p.rotation.y = ry; kit.add(p); return p; };
  const walls = [wall(w, F, 0, d / 2, 0), wall(d, S, w / 2, 0, PI / 2), wall(w, F, 0, -d / 2, PI), wall(d, S, -w / 2, 0, -PI / 2)];
  const lid = new THREE.Group(), lb = new THREE.Mesh(new THREE.BoxGeometry(w + .16, .34, d + .16), [rim, rim, U, inner, rim, rim]); lb.castShadow = true; lid.add(lb); lid.position.set(0, h - .1, 0); kit.add(lid);
  kit.position.set(center.x, 0, center.z); kit.visible = true; kit.scale.setScalar(1); kitParts = { walls, lid, mats, h, d }; applyLight();
}
/* t: seconds since the tap. The lid flies up, the sides fall open like petals, then the cardboard slips away */
function poseKit(t) {
  const { walls, lid, mats, h } = kitParts, a = sst(0, .55, t), b = sst(.32, .85, t), o = 1 - sst(1.0, 1.45, t);
  lid.position.set(-a * 2.2 - b * 1.6, h - .1 + a * 2.4 - b * 1.2, -a * a * 2.5); lid.rotation.set(-a * 1.5, 0, a * .9); walls.forEach((p, i) => { const k = sst(.30 + i * .05, .86 + i * .05, t); p.rotation.x = k * k * 1.56 + .05 * Math.sin(Math.max(0, t - .86 - i * .05) * 22) * Math.exp(-Math.max(0, t - .86) * 9) * (k === 1 ? 1 : 0); });
  mats.forEach(m => m.opacity = o); kit.position.y = -.3 * (1 - o);
}

/* ---------- finished pals on the ledge ---------- */
const ledge = new THREE.Group(); scene.add(ledge);
function setLedge(pics) {
  while (ledge.children.length) { const c = ledge.children[0]; ledge.remove(c); c.material.map && c.material.map !== soft && c.material.map.dispose(); }
  pics.slice(0, 7).forEach((src, i) => loadImg(src).then(img => {
    const t = new THREE.Texture(img); t.encoding = THREE.sRGBEncoding; t.minFilter = THREE.LinearFilter; t.needsUpdate = true; const h = 1.95, w = h * img.width / img.height, x = -2.1 + i * 2.25;
    const sh = new THREE.Mesh(new THREE.PlaneGeometry(w * .9, .5), new THREE.MeshBasicMaterial({ map: soft, color: 0, transparent: true, opacity: .5, depthWrite: false })); sh.rotation.x = -PI / 2; sh.position.set(x + .1, LEDGE + .01, WALL + .95); sh.renderOrder = 1;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, toneMapped: false })); m.position.set(x, LEDGE + h / 2 - .03, WALL + 1); m.renderOrder = 2; m.userData.pic = true; ledge.add(sh, m); tintLedge(); wake(200);
  }).catch(() => { }));
}
function tintLedge() { const n = room.night; ledge.children.forEach(m => m.userData.pic && m.material.color.setRGB(mix(.80, .36, n), mix(.82, .32, n), mix(.80, .36, n))); }
