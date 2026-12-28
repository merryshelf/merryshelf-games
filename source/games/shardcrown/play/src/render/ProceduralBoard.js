import * as THREE from 'three';

/**
 * Fallback battlefield built from primitives: used when the manifest has no terrain
 * plates, or when they fail to load. `view` is the TerrainView (group, layout, animated).
 */
export function addBoardLights(renderer, withShadows = true) {
  const scene = renderer.scene;
  const hemi = new THREE.HemisphereLight(0xc8d4ff, 0x2a2233, 1.6);
  scene.add(hemi);
  // Key: from the viewer's upper left (matches the Blender key sun 40/0/-45)
  const key = new THREE.DirectionalLight(0xffe7c4, 2.6);
  key.position.set(-9, 13, 9);
  key.target.position.set(0, 0, 0);
  scene.add(key, key.target);
  if (withShadows) {
    key.castShadow = true;
    const size = renderer.lowPower ? 1024 : 2048;
    key.shadow.mapSize.set(size, size);
    const c = key.shadow.camera;
    c.left = -14;
    c.right = 14;
    c.top = 14;
    c.bottom = -14;
    c.near = 1;
    c.far = 50;
    key.shadow.bias = -0.0008;
    key.shadow.normalBias = 0.02;
  }
  const fill = new THREE.DirectionalLight(0x8fa6ff, 0.6);
  fill.position.set(10, 8, 4);
  scene.add(fill);
  const rim = new THREE.DirectionalLight(0xb48cff, 0.9);
  rim.position.set(2, 6, -12);
  scene.add(rim);
}

export function buildProceduralBoard(view) {
  const L = view.layout;
  const g = view.group;
  const std = (color, opts = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.92, metalness: 0.02, flatShading: true, ...opts });

  // island ground
  const groundTex = groundTexture();
  const ground = new THREE.Mesh(new THREE.CircleGeometry(26, 64), new THREE.MeshStandardMaterial({ map: groundTex, roughness: 1 }));
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -0.9;
  ground.receiveShadow = true;
  g.add(ground);

  // stone platform under the board
  const W = L.w * (L.cols + 0.5) + 1.3;
  const D = 1.5 * L.R * (L.rows - 1) + 2 * L.R + 1.3;
  const shape = new THREE.Shape();
  const rr = 0.9;
  shape.moveTo(-W / 2 + rr, -D / 2);
  shape.lineTo(W / 2 - rr, -D / 2);
  shape.quadraticCurveTo(W / 2, -D / 2, W / 2, -D / 2 + rr);
  shape.lineTo(W / 2, D / 2 - rr);
  shape.quadraticCurveTo(W / 2, D / 2, W / 2 - rr, D / 2);
  shape.lineTo(-W / 2 + rr, D / 2);
  shape.quadraticCurveTo(-W / 2, D / 2, -W / 2, D / 2 - rr);
  shape.lineTo(-W / 2, -D / 2 + rr);
  shape.quadraticCurveTo(-W / 2, -D / 2, -W / 2 + rr, -D / 2);
  const slabGeo = new THREE.ExtrudeGeometry(shape, { depth: 0.8, bevelEnabled: true, bevelThickness: 0.12, bevelSize: 0.18, bevelSegments: 2 });
  slabGeo.rotateX(Math.PI / 2);
  const slab = new THREE.Mesh(slabGeo, std(0x2e2a38));
  slab.position.y = -0.14;
  slab.receiveShadow = true;
  slab.castShadow = true;
  g.add(slab);
  // gold trim
  const trim = new THREE.Mesh(
    new THREE.ExtrudeGeometry(shape, { depth: 0.06, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.05, bevelSegments: 1 }).rotateX(Math.PI / 2),
    std(0x8a6a2e, { metalness: 0.5, roughness: 0.5 }),
  );
  trim.position.y = -0.1;
  trim.scale.set(1.012, 1, 1.012);
  g.add(trim);

  // hex tiles (instanced)
  const tileGeo = new THREE.CylinderGeometry(0.93, 0.97, 0.24, 6);
  const tiles = new THREE.InstancedMesh(tileGeo, std(0xffffff), L.all().length);
  const capGeo = new THREE.CylinderGeometry(0.8, 0.86, 0.03, 6);
  const caps = new THREE.InstancedMesh(capGeo, std(0xffffff, { roughness: 0.8 }), L.all().length);
  const m = new THREE.Matrix4();
  const col = new THREE.Color();
  let i = 0;
  for (const h of L.all()) {
    const p = L.toWorld(h);
    const side = L.sideOf(h);
    const jitter = ((h.q * 73 + h.r * 151) % 7) / 7;
    m.makeTranslation(p.x, -0.12 - jitter * 0.02, p.z);
    tiles.setMatrixAt(i, m);
    if (side === 'A') col.setHSL(0.6, 0.3 + jitter * 0.05, 0.085 + jitter * 0.02);
    else col.setHSL(0.0, 0.34 + jitter * 0.05, 0.085 + jitter * 0.02);
    tiles.setColorAt(i, col);
    m.makeTranslation(p.x, 0.0 - jitter * 0.02, p.z);
    caps.setMatrixAt(i, m);
    col.offsetHSL(0, 0.02, 0.03);
    caps.setColorAt(i, col);
    i++;
  }
  tiles.receiveShadow = true;
  tiles.castShadow = true;
  caps.receiveShadow = true;
  g.add(tiles, caps);

  // the Shard Rift between the halves
  const rift = new THREE.Mesh(new THREE.BoxGeometry(W - 0.6, 0.04, 0.09), new THREE.MeshBasicMaterial({ color: 0xffd27a, toneMapped: false }));
  rift.position.set(0, 0.02, L.toWorld(L.fromOffset(0, L.playerRows - 1)).z - 0.75);
  g.add(rift);
  view.animated.push((t) => {
    rift.material.color.setHSL(0.11, 0.9, 0.6 + Math.sin(t * 2.4) * 0.12);
  });

  // bench plank + pads
  const b0 = L.benchWorld(0);
  const plank = new THREE.Mesh(new THREE.BoxGeometry(13.3, 0.3, 1.55), std(0x4a3426));
  plank.position.set(0, -0.32, b0.z);
  plank.receiveShadow = true;
  g.add(plank);
  const padGeo = new THREE.CylinderGeometry(0.62, 0.68, 0.12, 24);
  for (let k = 0; k < 8; k++) {
    const p = L.benchWorld(k);
    const pad = new THREE.Mesh(padGeo, std(0x6b5640));
    pad.position.set(p.x, -0.11, p.z);
    pad.receiveShadow = true;
    g.add(pad);
  }

  decor(view, W, D);
}

function groundTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 512;
  const ctx = c.getContext('2d');
  const gr = ctx.createRadialGradient(256, 256, 40, 256, 256, 256);
  gr.addColorStop(0, '#2c3a30');
  gr.addColorStop(0.6, '#1d2a26');
  gr.addColorStop(1, 'rgba(14,18,24,0)');
  ctx.fillStyle = gr;
  ctx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 1400; i++) {
    const a = Math.random() * Math.PI * 2;
    const r = Math.random() * 230;
    ctx.fillStyle = `rgba(${90 + Math.random() * 60},${120 + Math.random() * 60},${80 + Math.random() * 40},${0.08 + Math.random() * 0.1})`;
    ctx.fillRect(256 + Math.cos(a) * r, 256 + Math.sin(a) * r, 2, 2);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function decor(view, W, D) {
  const g = view.group;
  const std = (color, opts = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.9, flatShading: true, ...opts });
  let seed = 11;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

  // trees on the flanks and the far side
  const trunkMat = std(0x3b2a20);
  const leafMats = [std(0x1f4a3a), std(0x245a40), std(0x2d5f3c), std(0x1b3f36)];
  const placeTree = (x, z, s) => {
    const tree = new THREE.Group();
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.12 * s, 0.18 * s, 0.9 * s, 6), trunkMat);
    trunk.position.y = 0.45 * s;
    tree.add(trunk);
    for (let k = 0; k < 3; k++) {
      const cone = new THREE.Mesh(new THREE.ConeGeometry((0.95 - k * 0.22) * s, 1.3 * s, 7), leafMats[Math.floor(rnd() * leafMats.length)]);
      cone.position.y = (1.0 + k * 0.6) * s;
      cone.rotation.y = rnd() * 3;
      tree.add(cone);
    }
    tree.position.set(x, -0.9, z);
    tree.traverse((o) => {
      if (o.isMesh) {
        o.castShadow = true;
        o.receiveShadow = true;
      }
    });
    g.add(tree);
  };
  for (let k = 0; k < 26; k++) {
    const side = k % 2 ? 1 : -1;
    const x = side * (W / 2 + 1.2 + rnd() * 5);
    const z = -D / 2 - 1 + rnd() * (D + 3);
    placeTree(x, z, 0.9 + rnd() * 0.9);
  }
  for (let k = 0; k < 14; k++) placeTree(-W / 2 - 1 + rnd() * (W + 2), -D / 2 - 1.3 - rnd() * 4, 0.9 + rnd() * 1.1);

  // rocks
  const rockMat = std(0x55505e);
  for (let k = 0; k < 22; k++) {
    const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(0.25 + rnd() * 0.45, 0), rockMat);
    const side = k % 2 ? 1 : -1;
    rock.position.set(side * (W / 2 + 0.6 + rnd() * 3), -0.8, -D / 2 + rnd() * (D + 2));
    rock.rotation.set(rnd() * 3, rnd() * 3, rnd() * 3);
    rock.castShadow = true;
    g.add(rock);
  }

  // braziers at the platform corners
  const stone = std(0x46404f);
  for (const [sx, sz] of [
    [-1, -1],
    [1, -1],
    [-1, 1],
    [1, 1],
  ]) {
    const x = sx * (W / 2 - 0.15);
    const z = sz * (D / 2 - 0.15);
    const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.3, 0.9, 8), stone);
    pillar.position.set(x, 0.3, z);
    pillar.castShadow = true;
    const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.2, 0.18, 10), std(0x8a6a2e, { metalness: 0.6, roughness: 0.4 }));
    bowl.position.set(x, 0.82, z);
    const flame = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.55, 8), new THREE.MeshBasicMaterial({ color: 0xffa040, transparent: true, opacity: 0.9, toneMapped: false }));
    flame.position.set(x, 1.15, z);
    // on phones only the two near braziers carry a real light
    const light = !view.r.lowPower || sz > 0 ? new THREE.PointLight(0xff9a3c, 6, 7, 1.6) : null;
    if (light) light.position.set(x, 1.4, z);
    g.add(pillar, bowl, flame);
    if (light) g.add(light);
    const ph = rnd() * 10;
    view.animated.push((t) => {
      const f = 0.85 + Math.sin(t * 11 + ph) * 0.08 + Math.sin(t * 23 + ph * 2) * 0.05;
      flame.scale.set(1, f * 1.1, 1);
      if (light) light.intensity = 5 * f;
    });
  }

  // banners on the far corners
  const banner = (x, z, color) => {
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 3.2, 6), std(0x2a2a2a));
    pole.position.set(x, 0.8, z);
    const cloth = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 1.5, 6, 6), std(color, { side: THREE.DoubleSide }));
    cloth.position.set(x + 0.48 * Math.sign(x), 1.55, z);
    const pos = cloth.geometry.attributes.position;
    const base = pos.array.slice();
    view.animated.push((t) => {
      for (let k = 0; k < pos.count; k++) {
        const px = base[k * 3];
        pos.array[k * 3 + 2] = base[k * 3 + 2] + Math.sin(t * 2.2 + px * 4) * 0.06 * (px + 0.45);
      }
      pos.needsUpdate = true;
    });
    pole.castShadow = cloth.castShadow = true;
    g.add(pole, cloth);
  };
  banner(-W / 2 - 0.9, -D / 2 + 0.6, 0x7b4bd1);
  banner(W / 2 + 0.9, -D / 2 + 0.6, 0xd0662e);
  banner(-W / 2 - 0.9, D / 2 - 2.2, 0xd9a441);
  banner(W / 2 + 0.9, D / 2 - 2.2, 0x3fa45b);

  // the floating crown shard behind the enemy line
  const shardGroup = new THREE.Group();
  const crystal = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.7, 0),
    new THREE.MeshStandardMaterial({ color: 0x9fb4ff, emissive: 0x5b4dff, emissiveIntensity: 1.2, roughness: 0.2, metalness: 0.1, flatShading: true }),
  );
  crystal.scale.set(0.7, 1.5, 0.7);
  shardGroup.add(crystal);
  const crownMat = std(0xe2b04a, { metalness: 0.8, roughness: 0.3 });
  const pieces = [];
  for (let k = 0; k < 3; k++) {
    const piece = new THREE.Mesh(new THREE.TorusGeometry(1.15, 0.07, 6, 18, 1.3), crownMat);
    piece.rotation.x = Math.PI / 2;
    shardGroup.add(piece);
    pieces.push(piece);
  }
  const shardLight = new THREE.PointLight(0x8f7bff, 10, 9, 1.5);
  shardGroup.add(shardLight);
  shardGroup.position.set(0, 2.2, -D / 2 - 1.6);
  g.add(shardGroup);
  view.animated.push((t) => {
    crystal.rotation.y = t * 0.6;
    shardGroup.position.y = 2.2 + Math.sin(t * 1.3) * 0.15;
    pieces.forEach((p, k) => (p.rotation.z = t * 0.4 + (k * Math.PI * 2) / 3));
    shardLight.intensity = 9 + Math.sin(t * 3) * 2;
  });
}
