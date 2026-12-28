import * as THREE from 'three';
import { glowMaterial } from './GlowBlend.js';
import { createShadowMaterial, createSpriteMaterial } from './SpriteMaterial.js';
import { trailMaterial } from './SwingVfx.js';
import { HealthBar } from './units/HealthBar.js';

/**
 * Three.js throws a shader program away with the last material that uses it, and battle effects
 * live for a fraction of a second. So one material of each kind is built at start-up and never
 * disposed: the first swing of a fight costs no more than the hundredth, and phones do not stutter.
 */
export function keepShaders(renderer, assets) {
  const map = assets.vfxTexture('glow');
  const flat = { map, transparent: true, depthWrite: false, depthTest: false, toneMapped: false };
  const materials = [
    glowMaterial({ map }),
    glowMaterial({ map, side: THREE.DoubleSide }),
    new THREE.MeshBasicMaterial(flat),
    trailMaterial(),
    createSpriteMaterial(map),
    createShadowMaterial(map),
    new HealthBar('A', 1).material,
  ];
  const quad = new THREE.PlaneGeometry(1, 1);
  const group = new THREE.Group();
  // beams are bare ribbons: a mesh without normals gets a program of its own
  const bare = quad.clone().deleteAttribute('normal');
  for (const m of materials) group.add(new THREE.Mesh(m.side === THREE.DoubleSide ? bare : quad, m), new THREE.Mesh(quad, m));
  renderer.renderer.compile(group, renderer.camera, renderer.scene);
  return materials;
}
