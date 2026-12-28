import * as THREE from 'three';

/**
 * Light that keeps its colour on any ground. Plain additive blending turns gold and violet
 * into white wherever the battlefield is already bright (snow, sunlit stone). Here a glow
 * adds its light and also covers part of what is behind it: on a dark field that looks the
 * same as additive, on a bright one the spell keeps its own colour.
 *
 * `COVER.value` (0 = additive, 1 = opaque) follows the brightness of the battlefield.
 */
export const COVER = { value: 0.4 };

const BLEND = {
  blending: THREE.CustomBlending,
  blendEquation: THREE.AddEquation,
  blendSrc: THREE.OneFactor,
  blendDst: THREE.OneMinusSrcAlphaFactor,
  blendSrcAlpha: THREE.ZeroFactor,
  blendDstAlpha: THREE.OneFactor,
};

/** For shader materials: spread into the parameters and end the shader with GLOW_OUT. */
export const glowBlend = BLEND;
export const GLOW_OUT = 'gl_FragColor.rgb *= gl_FragColor.a; gl_FragColor.a *= cover;';

function patch(shader) {
  shader.uniforms.cover = COVER;
  shader.fragmentShader = shader.fragmentShader
    .replace('void main() {', 'uniform float cover;\nvoid main() {')
    .replace('#include <premultiplied_alpha_fragment>', GLOW_OUT);
}

/** An unlit glowing material (opacity and colour can be animated as usual). */
export function glowMaterial(params) {
  const m = new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, depthTest: false, toneMapped: false, forceSinglePass: true, ...params, ...BLEND });
  m.onBeforeCompile = patch;
  return m;
}
