import * as THREE from 'three';

/** Shared by every unit on the board: the colour cast of the current battlefield. */
export const SPRITE_ENV = { ambient: { value: new THREE.Color(1, 1, 1) } };

const VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }`;

/**
 * Sprite-sheet material: samples one frame (uvRect) of a sheet and mirrors with flipX.
 * On top of the baked shading it takes the battlefield's colour cast (ambient), impact
 * lights (lit), a hit flash, a tint and a coloured contour (rim: rgb + strength) for
 * bosses, champions and auras, all without cloning textures per unit.
 */
export function createSpriteMaterial(texture, texel = new THREE.Vector2(1 / 2048, 1 / 1024)) {
  return new THREE.ShaderMaterial({
    uniforms: {
      map: { value: texture },
      uvRect: { value: new THREE.Vector4(0, 0, 1, 1) },
      flipX: { value: 0 },
      flash: { value: 0 },
      flashColor: { value: new THREE.Color(1, 1, 1) },
      tint: { value: new THREE.Color(1, 1, 1) },
      opacity: { value: 1 },
      ambient: SPRITE_ENV.ambient,
      lit: { value: new THREE.Color(0, 0, 0) },
      rim: { value: new THREE.Vector4(1, 1, 1, 0) },
      texel: { value: texel },
    },
    vertexShader: VERT,
    fragmentShader: /* glsl */ `
      uniform sampler2D map;
      uniform vec4 uvRect;
      uniform float flipX;
      uniform float flash;
      uniform vec3 flashColor;
      uniform vec3 tint;
      uniform vec3 ambient;
      uniform vec3 lit;
      uniform vec4 rim;
      uniform vec2 texel;
      uniform float opacity;
      varying vec2 vUv;
      void main() {
        vec2 uv = vec2(flipX > 0.5 ? 1.0 - vUv.x : vUv.x, vUv.y);
        vec2 st = uvRect.xy + uv * uvRect.zw;
        vec4 c = texture2D(map, st);
        if (c.a < 0.02) discard;
        c.rgb *= tint * ambient + lit;
        if (rim.w > 0.0) {
          vec2 d = texel * 2.6;
          float m = min(min(texture2D(map, st + vec2(d.x, 0.0)).a, texture2D(map, st - vec2(d.x, 0.0)).a),
                        min(texture2D(map, st + vec2(0.0, d.y)).a, texture2D(map, st - vec2(0.0, d.y)).a));
          c.rgb = mix(c.rgb, rim.rgb, (1.0 - smoothstep(0.1, 0.95, m)) * rim.w);
        }
        // lights the figure up without washing its shading out
        c.rgb = mix(c.rgb, flashColor, flash * flash * 0.6) + c.rgb * flash * 1.5;
        gl_FragColor = vec4(c.rgb, c.a * opacity);
        #include <colorspace_fragment>
      }`,
    transparent: true,
    depthTest: false,
    depthWrite: false,
  });
}

/** The unit's own silhouette laid on the ground: reads a blurred mip of the same frame. */
export function createShadowMaterial(texture) {
  return new THREE.ShaderMaterial({
    uniforms: {
      map: { value: texture },
      uvRect: { value: new THREE.Vector4(0, 0, 1, 1) },
      flipX: { value: 0 },
      opacity: { value: 0.42 },
    },
    vertexShader: VERT,
    fragmentShader: /* glsl */ `
      uniform sampler2D map;
      uniform vec4 uvRect;
      uniform float flipX;
      uniform float opacity;
      varying vec2 vUv;
      void main() {
        vec2 uv = vec2(flipX > 0.5 ? 1.0 - vUv.x : vUv.x, vUv.y);
        float a = texture2D(map, uvRect.xy + uv * uvRect.zw, 1.6).a;
        gl_FragColor = vec4(0.02, 0.02, 0.05, a * opacity * (1.0 - vUv.y * 0.55));
      }`,
    transparent: true,
    depthTest: false,
    depthWrite: false,
  });
}
