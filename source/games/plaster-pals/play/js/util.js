/* Plaster Pals: small helpers shared by every script, and the figurine file reader. */
const OPT = window.PP_OPTS || {};                 // tests can ask for smaller textures
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const rnd = Math.random, PI = Math.PI;
const cl = (x, a, b) => x < a ? a : x > b ? b : x;
const mix = (a, b, t) => a + (b - a) * t;
const sst = (a, b, x) => { const t = cl((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const pick = a => a[rnd() * a.length | 0];
const CALM = matchMedia('(prefers-reduced-motion:reduce)');      // CALM.matches: keep movement gentle
const COARSE = matchMedia('(pointer:coarse)').matches;

/* repeatable random numbers, so that a block breaks the same way each time it is drawn from one seed */
function seeded(s) { return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function hash3(x, y, z) { const h = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453; return h - Math.floor(h); }
function noise3(x, y, z) {
  const ix = Math.floor(x), iy = Math.floor(y), iz = Math.floor(z), fx = x - ix, fy = y - iy, fz = z - iz;
  const u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy), w = fz * fz * (3 - 2 * fz);
  const h = (a, b, c) => hash3(ix + a, iy + b, iz + c);
  return mix(mix(mix(h(0, 0, 0), h(1, 0, 0), u), mix(h(0, 1, 0), h(1, 1, 0), u), v), mix(mix(h(0, 0, 1), h(1, 0, 1), u), mix(h(0, 1, 1), h(1, 1, 1), u), v), w);
}

/* this browser's own storage; the game works without it */
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } },
  del(k) { try { localStorage.removeItem(k); } catch (e) { } }
};

/* ---------- colour names, for labels and screen readers ---------- */
function colorName(hex) {
  const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255), hi = Math.max(r, g, b), lo = Math.min(r, g, b), l = (hi + lo) / 2, d = hi - lo;
  if (l > .95) return $t('White');
  if (l < .13) return $t('Black');
  const s = d / (1 - Math.abs(2 * l - 1) || 1);
  if (s < .11) return $t(l > .75 ? 'Pale gray' : l < .35 ? 'Dark gray' : 'Gray');
  let h = hi === r ? (g - b) / d % 6 : hi === g ? (b - r) / d + 2 : (r - g) / d + 4; h = (h * 60 + 360) % 360;
  if (h < 48 && h > 12 && l < .52 && s < .72) return $t(l < .28 ? 'Dark brown' : 'Brown');
  if (h < 55 && h > 18 && s < .65 && l > .6) return $t(l > .85 ? 'Cream' : 'Tan');
  const n = $t(h < 14 || h >= 346 ? (l > .7 ? 'pink' : 'red') : h < 42 ? 'orange' : h < 66 ? 'yellow' : h < 95 ? 'lime' : h < 160 ? 'green' : h < 192 ? 'teal' : h < 250 ? 'blue' : h < 290 ? 'purple' : 'pink');
  const t = $t(l > .8 ? 'Pale {0}' : l > .66 ? 'Light {0}' : l < .3 ? 'Dark {0}' : '{0}', n);
  return t[0].toUpperCase() + t.slice(1);
}

/* ---------- gzip, with a small decoder for browsers that have none built in ---------- */
function inflateRaw(src, out) {
  let ip = 0, bits = 0, nb = 0, op = 0;
  const need = n => { while (nb < n) { bits |= src[ip++] << nb; nb += 8; } }, get = n => { if (!n) return 0; need(n); const v = bits & (1 << n) - 1; bits >>>= n; nb -= n; return v; };
  const table = len => { const cnt = new Uint16Array(16), off = new Uint16Array(16), sym = new Uint16Array(len.length); len.forEach(l => cnt[l]++); cnt[0] = 0; for (let i = 1; i < 16; i++) off[i] = off[i - 1] + cnt[i - 1]; len.forEach((l, s) => { if (l) sym[off[l]++] = s; }); return { cnt, sym }; };
  const code = t => { let c = 0, f = 0, i = 0; for (let l = 1; l < 16; l++) { c |= get(1); const n = t.cnt[l]; if (c - n < f) return t.sym[i + c - f]; i += n; f = f + n << 1; c <<= 1; } throw Error('bad data'); };
  const LB = [3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258], LX = [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0];
  const DB = [1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577], DX = [0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13];
  const FL = table([...Array(144).fill(8), ...Array(112).fill(9), ...Array(24).fill(7), ...Array(8).fill(8)]), FD = table(Array(30).fill(5));
  for (let last = 0; !last;) {
    last = get(1); const type = get(2);
    if (type === 0) { bits = nb = 0; const n = src[ip] | src[ip + 1] << 8; ip += 4; out.set(src.subarray(ip, ip + n), op); ip += n; op += n; continue; }
    let L = FL, D = FD;
    if (type === 2) {
      const nl = get(5) + 257, nd = get(5) + 1, nc = get(4) + 4, cl0 = Array(19).fill(0), all = [];
      for (let i = 0; i < nc; i++) cl0[[16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15][i]] = get(3);
      const C = table(cl0);
      while (all.length < nl + nd) { const s = code(C); if (s < 16) all.push(s); else { const v = s === 16 ? all[all.length - 1] : 0, n = s === 16 ? 3 + get(2) : s === 17 ? 3 + get(3) : 11 + get(7); for (let i = 0; i < n; i++) all.push(v); } }
      L = table(all.slice(0, nl)); D = table(all.slice(nl));
    }
    for (; ;) { const s = code(L); if (s < 256) out[op++] = s; else if (s === 256) break; else { const n = LB[s - 257] + get(LX[s - 257]), d = code(D), back = DB[d] + get(DX[d]); for (let i = 0; i < n; i++, op++) out[op] = out[op - back]; } }
  }
  return out.subarray(0, op);
}
const fromB64 = s => { const b = atob(s), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; };
const toB64 = u => { let s = ''; for (let i = 0; i < u.length; i += 8192) s += String.fromCharCode.apply(null, u.subarray(i, i + 8192)); return btoa(s); };
async function gunzip(u) {
  if (typeof DecompressionStream !== 'undefined') return new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
  const n = u[u.length - 4] | u[u.length - 3] << 8 | u[u.length - 2] << 16 | u[u.length - 1] << 24;
  return inflateRaw(u.subarray(10), new Uint8Array(n));      // our files carry a plain 10-byte header
}
/* paint jobs are kept as text: gzip where the browser has it, plain JSON otherwise */
async function squash(obj) {
  const t = JSON.stringify(obj);
  if (typeof CompressionStream === 'undefined') return 'j' + t;
  return 'z' + toB64(new Uint8Array(await new Response(new Blob([t]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer()));
}
async function unsquash(s) { return JSON.parse(s[0] === 'j' ? s.slice(1) : new TextDecoder().decode(await gunzip(fromB64(s.slice(1))))); }

/* ---------- loading the game's own data files ---------- */
const scripts = {};
function loadScript(src) {
  return scripts[src] || (scripts[src] = new Promise((res, rej) => {
    const s = document.createElement('script'); s.src = src; s.onload = () => res();
    s.onerror = () => { delete scripts[src]; s.remove(); rej(Error('could not load ' + src)); }; document.head.appendChild(s);
  }));
}
const loadImg = src => new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = () => rej(Error('bad picture')); i.src = src; });

/* A figurine file (see figurines/pals_pack.py): positions, triangles, occlusion, paint regions, seam copies and texture
   coordinates. Everything else the game needs (normals, soft region edges, the seam skirt) is worked out here. */
const unzig = z => z >>> 1 ^ -(z & 1);
function decodePal(H, b) {
  const { nu, nd, nt } = H, nv = nu + nd, ni = nt * 3, S = (1 << H.bits) - 1, US = (1 << H.ubits) - 1;
  let o = 0; const p16 = n => { const a = o; o += n * 2; return i => b[a + i] | b[a + n + i] << 8; }, p8 = n => { const a = o; o += n; return i => b[a + i]; };
  const qp = p16(nu * 3), cl0 = p16(ni), ch = p8(ni), qa = p8(nu), ql = p8(nu), dl = p16(nd), dh = p8(nd), qu = p16(nv * 2);
  if (b.length !== o) throw Error('unexpected length');
  const pos = new Float32Array(nv * 3), uv = new Float32Array(nv * 2), idx = new Uint16Array(ni), ao = new Float32Array(nv), reg = new Uint8Array(nv), weld = new Uint16Array(nv);
  for (let k = 0, l = [0, 0, 0]; k < nu * 3; k++) { const c = k % 3; l[c] += unzig(qp(k)); pos[k] = H.lo[c] + l[c] / S * (H.hi[c] - H.lo[c]); }
  for (let i = 0; i < nu; i++) { weld[i] = i; ao[i] = qa(i) / 255; reg[i] = ql(i); }
  for (let i = 0, r = 0; i < nd; i++) { r += unzig(dl(i) | dh(i) << 16); const v = nu + i; weld[v] = r; ao[v] = ao[r]; reg[v] = reg[r]; for (let c = 0; c < 3; c++) pos[v * 3 + c] = pos[r * 3 + c]; }
  for (let k = 0, h0 = -1, h1 = nu - 1; k < ni; k++) { const c = cl0(k) | ch(k) << 16, d = c >> 1; let v; if (c & 1) { v = h1 + 1 - d; if (v > h1) h1 = v; } else { v = h0 + 1 - d; if (v > h0) h0 = v; } idx[k] = v; }
  for (let k = 0, l = [0, 0]; k < nv * 2; k++) { const c = k & 1; l[c] += unzig(qu(k)); uv[k] = l[c] / US; }

  /* smooth normals across the seams, and soft weights for the parts so painted borders run smoothly */
  const nor = new Float32Array(nv * 3), nr = H.names.length, W = new Float32Array(nu * nr), W2 = new Float32Array(nu * nr), cnt = new Float32Array(nu);
  for (let i = 0; i < nu; i++) W[i * nr + reg[i]] = 1;
  for (let t = 0; t < ni; t += 3) {
    const a = weld[idx[t]], c = weld[idx[t + 1]], d = weld[idx[t + 2]], A = a * 3, C = c * 3, D = d * 3;
    const ux = pos[C] - pos[A], uy = pos[C + 1] - pos[A + 1], uz = pos[C + 2] - pos[A + 2], vx = pos[D] - pos[A], vy = pos[D + 1] - pos[A + 1], vz = pos[D + 2] - pos[A + 2];
    const x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx;
    for (const q of [A, C, D]) { nor[q] += x; nor[q + 1] += y; nor[q + 2] += z; }
    cnt[a] += 2; cnt[c] += 2; cnt[d] += 2;
  }
  /* two rounds of averaging with the neighbours turn the jagged border between two parts into a smooth line */
  let A = W, B = W2;
  for (let round = 0; round < 2; round++) {
    B.fill(0); for (let t = 0; t < ni; t += 3) { const a = weld[idx[t]] * nr, c = weld[idx[t + 1]] * nr, d = weld[idx[t + 2]] * nr; for (let k = 0; k < nr; k++) { const x = A[a + k], y = A[c + k], z = A[d + k]; if (x + y + z === 0) continue; B[a + k] += y + z; B[c + k] += x + z; B[d + k] += x + y; } }
    for (let i = 0; i < nu; i++) { const n = 1 / (cnt[i] || 1); for (let k = i * nr, e = k + nr; k < e; k++) B[k] = .4 * A[k] + .6 * B[k] * n; } const s = A; A = B; B = s;
  }
  for (let i = 0; i < nu; i++) { const q = i * 3, l = Math.hypot(nor[q], nor[q + 1], nor[q + 2]) || 1; nor[q] /= l; nor[q + 1] /= l; nor[q + 2] /= l; }
  for (let i = nu; i < nv; i++) { const q = i * 3, r = weld[i] * 3; nor[q] = nor[r]; nor[q + 1] = nor[r + 1]; nor[q + 2] = nor[r + 2]; }
  const w = [0, 1, 2, 3].map(() => new Uint8Array(nv * 4));
  for (let i = 0; i < nv; i++) { const r = weld[i]; for (let k = 0; k < nr; k++) w[k >> 2][i * 4 + (k & 3)] = Math.round(255 * A[r * nr + k]); }

  /* a thin skirt around every chart, carrying the paint a few texels past the seam so no plaster shows through it */
  const edge = new Map();
  for (let t = 0; t < ni; t += 3) for (let e = 0; e < 3; e++) { const a = idx[t + e], c = idx[t + (e + 1) % 3], k = a < c ? a * 65536 + c : c * 65536 + a; if (edge.has(k)) edge.set(k, null); else edge.set(k, [a, c, idx[t + (e + 2) % 3]]); }
  const off = new Map(), rim = [];
  edge.forEach(e => {
    if (!e) return; const [a, c, d] = e; let nx = uv[c * 2 + 1] - uv[a * 2 + 1], ny = uv[a * 2] - uv[c * 2]; const l = Math.hypot(nx, ny) || 1; nx /= l; ny /= l;
    if ((uv[d * 2] - uv[a * 2]) * nx + (uv[d * 2 + 1] - uv[a * 2 + 1]) * ny > 0) { nx = -nx; ny = -ny; }
    for (const v of [a, c]) { const s = off.get(v); if (s) { s[0] += nx; s[1] += ny; } else off.set(v, [nx, ny, off.size]); } rim.push(a, c);
  });
  const sv = new Uint16Array(off.size), su = new Float32Array(off.size * 2), si = new Uint32Array(rim.length * 3);
  off.forEach(([x, y, k], v) => { const l = Math.hypot(x, y) || 1, g = .0016 * Math.min(1.8, 2 / l) ; sv[k] = v; su[k * 2] = uv[v * 2] + x / l * g; su[k * 2 + 1] = uv[v * 2 + 1] + y / l * g; });
  for (let i = 0, q = 0; i < rim.length; i += 2) { const a = rim[i], c = rim[i + 1], a2 = nv + off.get(a)[2], c2 = nv + off.get(c)[2]; si[q++] = a; si[q++] = c; si[q++] = c2; si[q++] = a; si[q++] = c2; si[q++] = a2; }
  return { nv, nu, pos, nor, uv, idx, ao, reg, weld, w, names: H.names, eyes: H.eyes, lo: H.lo, hi: H.hi, skirt: { v: sv, uv: su, idx: si } };
}
const palCache = {};
function loadPal(key) {
  return palCache[key] || (palCache[key] = (async () => {
    await loadScript('pals/' + key + '.js'); const P = window.PAL_DATA && PAL_DATA[key]; if (!P) throw Error('no data in pals/' + key + '.js');
    const D = decodePal(P.head, await gunzip(fromB64(P.b64))); D.bvh = buildBVH(D.pos, D.idx); return D;
  })().catch(e => { delete palCache[key]; throw e; }));
}

/* ---------- fast "what is under the brush" for 50,000 triangles ---------- */
function buildBVH(pos, idx) {
  const n = idx.length / 3, cx = new Float32Array(n * 3), order = new Uint32Array(n);
  for (let t = 0; t < n; t++) { order[t] = t; for (let c = 0; c < 3; c++) cx[t * 3 + c] = (pos[idx[t * 3] * 3 + c] + pos[idx[t * 3 + 1] * 3 + c] + pos[idx[t * 3 + 2] * 3 + c]) / 3; }
  const box = [], info = [], stack = [[0, n, -1]];
  while (stack.length) {
    const [s, e, parent] = stack.pop(), id = info.length / 2; if (parent >= 0) info[parent * 2] = id;      // right child; the left one always follows its parent
    const lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9], cl0 = [1e9, 1e9, 1e9], ch = [-1e9, -1e9, -1e9];
    for (let i = s; i < e; i++) { const t = order[i] * 3; for (let c = 0; c < 3; c++) { const m = cx[t + c]; if (m < cl0[c]) cl0[c] = m; if (m > ch[c]) ch[c] = m; for (let k = 0; k < 3; k++) { const p = pos[idx[t + k] * 3 + c]; if (p < lo[c]) lo[c] = p; if (p > hi[c]) hi[c] = p; } } }
    box.push(...lo, ...hi); if (e - s <= 6) { info.push(s, e - s); continue; }
    let ax = 0; for (let c = 1; c < 3; c++) if (ch[c] - cl0[c] > ch[ax] - cl0[ax]) ax = c;
    const m = (ch[ax] + cl0[ax]) / 2; let i = s, j = e - 1; while (i <= j) { if (cx[order[i] * 3 + ax] < m) i++; else { const q = order[i]; order[i] = order[j]; order[j--] = q; } }
    if (i === s || i === e) i = s + e >> 1; info.push(0, 0); stack.push([i, e, id], [s, i, -1]);
  }
  return { box: new Float32Array(box), info: new Uint32Array(info), order, pos, idx };
}
function castBVH(B, ox, oy, oz, dx, dy, dz, tmax = 1e9) {
  const { box, info, order, pos, idx } = B, ix = 1 / dx, iy = 1 / dy, iz = 1 / dz, st = [0]; let best = null, T = tmax;
  while (st.length) {
    const id = st.pop(), b = id * 6;
    const x0 = (box[b] - ox) * ix, x1 = (box[b + 3] - ox) * ix, y0 = (box[b + 1] - oy) * iy, y1 = (box[b + 4] - oy) * iy, z0 = (box[b + 2] - oz) * iz, z1 = (box[b + 5] - oz) * iz;
    const near = Math.max(Math.min(x0, x1), Math.min(y0, y1), Math.min(z0, z1)), far = Math.min(Math.max(x0, x1), Math.max(y0, y1), Math.max(z0, z1)); if (far < Math.max(0, near) || near > T) continue;
    const cnt = info[id * 2 + 1]; if (!cnt) { st.push(info[id * 2], id + 1); continue; }
    for (let i = info[id * 2], e = i + cnt; i < e; i++) {
      const t = order[i] * 3, a = idx[t] * 3, c = idx[t + 1] * 3, d = idx[t + 2] * 3;
      const e1x = pos[c] - pos[a], e1y = pos[c + 1] - pos[a + 1], e1z = pos[c + 2] - pos[a + 2], e2x = pos[d] - pos[a], e2y = pos[d + 1] - pos[a + 1], e2z = pos[d + 2] - pos[a + 2];
      const px = dy * e2z - dz * e2y, py = dz * e2x - dx * e2z, pz = dx * e2y - dy * e2x, det = e1x * px + e1y * py + e1z * pz; if (det < 1e-12) continue;      // front faces only
      const sx = ox - pos[a], sy = oy - pos[a + 1], sz = oz - pos[a + 2], u = (sx * px + sy * py + sz * pz) / det; if (u < 0 || u > 1) continue;
      const qx = sy * e1z - sz * e1y, qy = sz * e1x - sx * e1z, qz = sx * e1y - sy * e1x, v = (dx * qx + dy * qy + dz * qz) / det; if (v < 0 || u + v > 1) continue;
      const h = (e2x * qx + e2y * qy + e2z * qz) / det; if (h > 1e-5 && h < T) { T = h; best = { t: h, tri: t, u, v }; }
    }
  }
  return best;
}
