/* Plaster Pals: the plaster block.
   A block starts as a box, is cut into irregular lumps (Voronoi cells), and is then bent into its final shape: a soft-edged
   brick, a boulder or an egg. Broken faces are roughened with noise that depends only on position, so neighbouring lumps fit
   together exactly until they are knocked apart. */

/* cut the box -1..1 into cells around the seeds; returns for each cell its faces {p: corners, n: neighbour (-1 = outside)} */
function voronoiCells(half, seeds) {
  const box = () => { const F = []; for (let ax = 0; ax < 3; ax++) for (const s of [-1, 1]) { const u = (ax + 1) % 3, v = (ax + 2) % 3, q = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => { const p = [0, 0, 0]; p[ax] = s * half[ax]; p[u] = a * half[u]; p[v] = b * half[v]; return p; }); F.push({ p: s > 0 ? q : q.reverse(), n: -1 }); } return F; };
  return seeds.map((A, i) => {
    let F = box();
    const near = seeds.map((B, j) => [j, (A[0] - B[0]) ** 2 + (A[1] - B[1]) ** 2 + (A[2] - B[2]) ** 2]).filter(q => q[0] !== i).sort((a, b) => a[1] - b[1]);
    for (const [j, d2] of near) {
      const B = seeds[j], n = [B[0] - A[0], B[1] - A[1], B[2] - A[2]], c = (B[0] ** 2 + B[1] ** 2 + B[2] ** 2 - A[0] ** 2 - A[1] ** 2 - A[2] ** 2) / 2, side = p => p[0] * n[0] + p[1] * n[1] + p[2] * n[2] - c;
      let far = 0; F.forEach(f => f.p.forEach(p => { far = Math.max(far, (p[0] - A[0]) ** 2 + (p[1] - A[1]) ** 2 + (p[2] - A[2]) ** 2); })); if (d2 > 4 * far) break;
      const cap = [], out = [];
      for (const f of F) {
        const q = []; for (let k = 0; k < f.p.length; k++) { const a = f.p[k], b = f.p[(k + 1) % f.p.length], sa = side(a), sb = side(b); if (sa <= 0) q.push(a); if (sa * sb < 0) { const lo = sa < sb ? a : b, hi = sa < sb ? b : a, sl = Math.min(sa, sb), t = sl / (sl - Math.max(sa, sb)), x = [mix(lo[0], hi[0], t), mix(lo[1], hi[1], t), mix(lo[2], hi[2], t)]; q.push(x); cap.push(x); } }
        if (q.length > 2) out.push({ p: q, n: f.n });
      }
      if (cap.length > 2) {
        const m = [0, 1, 2].map(k => cap.reduce((s, p) => s + p[k], 0) / cap.length), L = Math.hypot(...n), N = n.map(x => x / L);
        let U = Math.abs(N[1]) < .9 ? [N[2], 0, -N[0]] : [0, -N[2], N[1]]; const ul = Math.hypot(...U); U = U.map(x => x / ul); const W = [N[1] * U[2] - N[2] * U[1], N[2] * U[0] - N[0] * U[2], N[0] * U[1] - N[1] * U[0]];
        const an = p => Math.atan2((p[0] - m[0]) * W[0] + (p[1] - m[1]) * W[1] + (p[2] - m[2]) * W[2], (p[0] - m[0]) * U[0] + (p[1] - m[1]) * U[1] + (p[2] - m[2]) * U[2]);
        const s = cap.sort((a, b) => an(a) - an(b)).filter((p, k, a) => k === 0 || Math.hypot(p[0] - a[k - 1][0], p[1] - a[k - 1][1], p[2] - a[k - 1][2]) > 1e-5); if (s.length > 2) out.push({ p: s, n: j });
      }
      F = out; if (F.length < 4) return null;
    }
    return F;
  });
}

/* the block around a figurine: { cells: [{geo, c, nb, ground}], half, center, shape } */
function makeBlock(D, shape, seed, detail = .38) {
  const R = seeded(seed), pw = { brick: 9, boulder: 3.4, egg: 2.3 }[shape];
  const center = [(D.lo[0] + D.hi[0]) / 2, 0, (D.lo[2] + D.hi[2]) / 2], h = [Math.max(.95, (D.hi[0] - D.lo[0]) / 2), D.hi[1] / 2, Math.max(.95, (D.hi[2] - D.lo[2]) / 2)];
  /* grow the shape until every bit of the figurine is safely inside it */
  const taper = y => shape === 'egg' ? 1 - .2 * y : 1; let grow = 0;
  for (let i = 0; i < D.nu; i += 2) { const y = (D.pos[i * 3 + 1] - h[1]) / h[1], x = (D.pos[i * 3] - center[0]) / h[0] / taper(y), z = (D.pos[i * 3 + 2] - center[2]) / h[2] / taper(y); grow = Math.max(grow, Math.pow(Math.pow(Math.abs(x), pw) + Math.pow(Math.max(0, y), pw) + Math.pow(Math.abs(z), pw), 1 / pw)); }
  grow = Math.min(grow, shape === 'brick' ? 1.02 : 1.32); const half = [h[0] * grow + .2, h[1] * (shape === 'brick' ? 1 : grow) + .16, h[2] * grow + .2]; center[1] = half[1] * (shape === 'brick' ? 1 : .9);
  const base = [half[0], half[1], half[2]], vol = half[0] * half[1] * half[2] * 8, count = Math.round(cl(vol * .85, 34, 58));
  /* seeds: evenly scattered, with a few pushed toward the outside so the skin breaks into finer pieces */
  const seeds = []; while (seeds.length < count) { let best = null, bd = -1; for (let k = 0; k < 9; k++) { const p = base.map(b => (R() * 2 - 1) * b * .97), d = seeds.reduce((m, q) => Math.min(m, Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2])), 9) * (.75 + .5 * R()); if (d > bd) { bd = d; best = p; } } seeds.push(best); }
  const cells = voronoiCells(half, seeds), out = [], N = [0, 0, 0];
  /* box position -> final position; the outside normal of the final shape goes into N */
  const s0 = seed % 97, place = p => {
    const u = [p[0] / half[0], p[1] / half[1], p[2] / half[2]], m = Math.max(Math.abs(u[0]), Math.abs(u[1]), Math.abs(u[2])), dIn = Math.min(half[0] - Math.abs(p[0]), half[1] - Math.abs(p[1]), half[2] - Math.abs(p[2])), k = .02 + .17 * sst(0, .3, dIn);
    const n = o => (noise3(p[0] * 1.9 + o, p[1] * 1.9 + s0, p[2] * 1.9) - .5) * 1.5 + (noise3(p[0] * 5.3 + s0, p[1] * 5.3 + o, p[2] * 5.3) - .5) * .55;
    const q = Math.pow(Math.pow(Math.abs(u[0]), pw) + Math.pow(Math.abs(u[1]), pw) + Math.pow(Math.abs(u[2]), pw), 1 / pw) || 1, f = m / q;
    let x = u[0] * f, y = u[1] * f, z = u[2] * f; for (let c = 0; c < 3; c++) N[c] = Math.sign(u[c]) * Math.pow(Math.abs([x, y, z][c]), pw - 1) / half[c];
    const t = taper(y), l = Math.hypot(...N) || 1; N[0] /= l; N[1] /= l; N[2] /= l;
    let Y = center[1] + y * half[1] + n(3.1) * k; if (Y < .0) Y = 0; else if (y < -.985 && shape === 'brick') Y = 0;
    return [center[0] + x * half[0] * t + n(1.7) * k, Y, center[2] + z * half[2] * t + n(8.3) * k];
  };
  cells.forEach((F, ci) => {
    if (!F) return; const pos = [], nor = [], ext = [], edge = [], idx = [], nb = new Set(); let touches = false;
    F.forEach(f => {
      const outer = f.n < 0; if (!outer) nb.add(f.n);
      /* walk round the polygon in even steps (the same steps whichever cell asks), then fill inward ring by ring */
      const loop = []; f.p.forEach((a, k) => { const b = f.p[(k + 1) % f.p.length], L = Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]), n = Math.max(1, Math.ceil(L / detail)); for (let i = 0; i < n; i++) loop.push([mix(a[0], b[0], i / n), mix(a[1], b[1], i / n), mix(a[2], b[2], i / n)]); });
      const m = [0, 1, 2].map(k => loop.reduce((s, p) => s + p[k], 0) / loop.length), rad = Math.max(...loop.map(p => Math.hypot(p[0] - m[0], p[1] - m[1], p[2] - m[2]))), rings = Math.max(1, Math.ceil(rad / detail)), start = pos.length / 3, n = loop.length;
      const put = (p, e) => { const q = place(p); pos.push(...q); if (outer) nor.push(...N); else nor.push(0, 0, 0); ext.push(outer ? 1 : 0); edge.push(e); if (q[1] < .02) touches = true; };
      for (let r = 0; r < rings; r++) loop.forEach(p => { const t = r / rings; put([mix(p[0], m[0], t), mix(p[1], m[1], t), mix(p[2], m[2], t)], r === 0 ? 1 : 0); }); put(m, 0);
      const last = start + rings * n; for (let r = 0; r < rings; r++) for (let i = 0; i < n; i++) { const a = start + r * n + i, b = start + r * n + (i + 1) % n; if (r === rings - 1) idx.push(a, b, last); else { idx.push(a, b, b + n); idx.push(a, b + n, a + n); } }
    });
    const c = [0, 1, 2].map(k => { let s = 0; for (let i = k; i < pos.length; i += 3) s += pos[i]; return s / (pos.length / 3); });
    /* normals of the broken faces, smooth within each face; make sure faces point outward */
    for (let t = 0; t < idx.length; t += 3) {
      let a = idx[t] * 3, b = idx[t + 1] * 3, d = idx[t + 2] * 3; const e1 = [0, 1, 2].map(k => pos[b + k] - pos[a + k]), e2 = [0, 1, 2].map(k => pos[d + k] - pos[a + k]); let x = e1[1] * e2[2] - e1[2] * e2[1], y = e1[2] * e2[0] - e1[0] * e2[2], z = e1[0] * e2[1] - e1[1] * e2[0];
      if (ext[idx[t]] === 0) for (const v of [a, b, d]) { nor[v] += x; nor[v + 1] += y; nor[v + 2] += z; }
    }
    for (let i = 0; i < nor.length; i += 3) { const l = Math.hypot(nor[i], nor[i + 1], nor[i + 2]) || 1; nor[i] /= l; nor[i + 1] /= l; nor[i + 2] /= l; }
    const g = new THREE.BufferGeometry(), P = new Float32Array(pos.length); let r = 0; for (let i = 0; i < pos.length; i++) P[i] = pos[i] - c[i % 3]; for (let i = 0; i < P.length; i += 3) r = Math.max(r, Math.hypot(P[i], P[i + 1], P[i + 2]));
    g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(nor), 3)); g.setAttribute('ext', new THREE.BufferAttribute(new Float32Array(ext), 1));
    g.setAttribute('edge', new THREE.BufferAttribute(new Float32Array(edge), 1)); g.setAttribute('home', new THREE.BufferAttribute(new Float32Array(pos), 3)); g.setIndex(idx);
    out.push({ id: ci, geo: g, c: new THREE.Vector3(...c), nb: [...nb], ground: touches, r });
  });
  return { cells: out, half, center: new THREE.Vector3(...center), shape };
}

/* plaster seen close up: trowelled skin with pinholes outside, bright and crumbly inside, dark hairlines where it has cracked.
   One material per lump (they share one program), so each can show its own crack depth. */
let plasterProto = null;
function plasterMaterial(emboss) {
  const m = new THREE.MeshStandardMaterial({ roughness: .93, metalness: 0, envMapIntensity: .9 });
  const u = m.userData.u = { uCrack: { value: 0 }, tEmb: { value: emboss.tex }, uEmb: { value: emboss.box }, uMid: { value: emboss.mid }, uHalf: { value: emboss.half } };
  m.onBeforeCompile = plasterShader; m.customProgramCacheKey = () => 'plaster'; m.userData.shader = u; return m;
}
function plasterShader(sh) {
  Object.assign(sh.uniforms, this.userData.u);
  sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute float ext,edge;attribute vec3 home;varying float vExt,vEdge;varying vec3 vH;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvExt=ext;vEdge=edge;vH=home;');
  sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>
uniform float uCrack;uniform sampler2D tEmb;uniform vec4 uEmb;uniform vec3 uMid,uHalf;varying float vExt,vEdge;varying vec3 vH;
${NOISE_GLSL}
float hgt;`)
    .replace('#include <color_fragment>', `
float o=step(.5,vExt),fine=n3(vH*34.),mid=fbm3(vH*7.),big=n3(vH*1.7);
float pin=smoothstep(.80,.93,n3(vH*13.+3.))*smoothstep(.45,.62,big);
float em=0.;if(uEmb.z>0.){vec2 e=(vH.xy-uEmb.xy)/uEmb.zw+.5;if(vH.z>0.&&e.x>0.&&e.x<1.&&e.y>0.&&e.y<1.)em=texture2D(tEmb,e).r;}
vec3 skin=vec3(.80,.775,.73)*(.90+.12*mid+.05*fine);skin*=1.-.22*pin;skin*=1.-.16*em;
vec3 core=vec3(.93,.915,.885)*(.80+.25*mid+.12*fine);
diffuseColor.rgb=mix(core,skin,o);
float line=smoothstep(.62,1.,vEdge+(mid-.5)*.25)*uCrack;diffuseColor.rgb*=1.-.78*line*o;diffuseColor.rgb*=1.-.25*line*(1.-o);
/* deep inside the block less light arrives */
vec3 dq=abs(vH-uMid)/uHalf;diffuseColor.rgb*=1.-(1.-o)*.52*smoothstep(.0,.75,1.-max(dq.x,max(dq.y,dq.z)));
/* grain finer than a pixel is left out, or it would only flicker */
float px=length(fwidth(vH)),k1=1.-smoothstep(.25,.6,px*34.),k2=1.-smoothstep(.25,.6,px*9.);
hgt=mix(.055*mid*k2+.022*fine*k1,.010*mid*k2+.004*fine*k1-.010*pin-.030*em,o)-.05*line*o;`)
    .replace('#include <normal_fragment_maps>', `
{vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition),ga=cross(sy,normal),gb=cross(normal,sx);float det=dot(sx,ga);normal=normalize(abs(det)*normal-sign(det)*(dFdx(hgt)*ga+dFdy(hgt)*gb));}`);
}
/* the maker's name, pressed into the front of the block */
function embossTexture(draw) { const c = document.createElement('canvas'); c.width = 1024; c.height = 512; const x = c.getContext('2d'); x.fillStyle = '#000'; x.fillRect(0, 0, 1024, 512); draw(x, 1024, 512); const t = new THREE.CanvasTexture(c); t.anisotropy = 4; return t; }

/* which lumps would be left hanging in the air if these were gone */
function hanging(cells) {
  const by = new Map(cells.map(c => [c.id, c])), ok = new Set(cells.filter(c => c.ground).map(c => c.id)), st = [...ok];
  while (st.length) for (const n of by.get(st.pop()).nb) if (by.has(n) && !ok.has(n)) { ok.add(n); st.push(n); }
  return cells.filter(c => !ok.has(c.id));
}
