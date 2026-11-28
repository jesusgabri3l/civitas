import { Color, MeshToonMaterial } from 'three';
import { MOSAIC, PLASTER } from './rioConfig';

/**
 * The soapstone mosaic as a color, never as geometry: a lattice of equilateral triangles (3 cm tiles on the real statue) drawn with fine ink
 * lines, revealed by patches (fixed cells of the figure, from the bottom up with the face last), the patch just laid in the accent, and the
 * unlaid part in the tone of the concrete. It only changes the color of a fragment, so the shape pass of the ink (which draws every mesh with
 * its own material swapped) is not affected: everything that hides or moves is geometry (drawRange, positions), not this shader.
 */
export interface LatticeUniforms {
  [uniform: string]: { value: number | Color };
  uMosaic: { value: number };
  /** Tone of the unlaid part (1 = plaster, lower = concrete). */
  uConcrete: { value: number };
  uGhost: { value: number };
  /** Strength of the lattice lines: faint as texture once the mosaic is done, strong while the strips are being laid (chapter 3) or the card is open. */
  uLines: { value: number };
  uTile: { value: number };
  uHeartPulse: { value: number };
  uHLOn: { value: number };
  uHLSkin: { value: number };
  uHLHeart: { value: number };
  uAccent: { value: Color };
  uGround: { value: Color };
}

export function createLatticeUniforms(accent: number, ground: number): LatticeUniforms {
  return {
    uMosaic: { value: 0 },
    uConcrete: { value: PLASTER.concrete },
    uGhost: { value: 0 },
    uLines: { value: 0.07 },
    uTile: { value: MOSAIC.tile },
    uHeartPulse: { value: 0 },
    uHLOn: { value: 0 },
    uHLSkin: { value: 0 },
    uHLHeart: { value: 0 },
    uAccent: { value: new Color(accent) },
    uGround: { value: new Color(ground) },
  };
}

const FRAGMENT_DECLARATIONS = /* glsl */ `
  uniform float uMosaic;
  uniform float uConcrete;
  uniform float uGhost;
  uniform float uLines;
  uniform float uTile;
  uniform float uHeartPulse;
  uniform float uHLOn;
  uniform float uHLSkin;
  uniform float uHLHeart;
  uniform vec3 uAccent;
  uniform vec3 uGround;
  varying vec3 vRest;
  varying vec3 vRestNormal;
  #ifdef HEART
  varying float vHeart;
  #endif
  float hash31(vec3 p) {
    p = fract(p * 0.3183099 + 0.1);
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }
  // Fine lines of a triangular lattice: three families at 60 degrees.
  float triangleLines(vec2 g) {
    vec3 f = vec3(g.y, g.x * 0.8660254 + g.y * 0.5, g.x * 0.8660254 - g.y * 0.5);
    vec3 distanceToLine = abs(fract(f + 0.5) - 0.5);
    vec3 edge = fwidth(f) * 0.8 + 0.02;
    vec3 line = 1.0 - smoothstep(vec3(0.0), edge, distanceToLine);
    return max(max(line.x, line.y), line.z);
  }
`;

const FRAGMENT_COLOR = /* glsl */ `
  {
    vec3 col = diffuseColor.rgb;
    float h = vRest.y / 30.0;
    vec3 an = abs(vRestNormal);
    vec2 plane = (an.z >= an.x && an.z >= an.y) ? vRest.xy : ((an.x >= an.y) ? vRest.zy : vRest.xz);
    float cell = hash31(floor(vRest / vec3(4.0, 3.0, 4.0)));
    // Bottom up, the head (the face) last.
    float order = h > 0.866 ? 0.86 + cell * 0.14 : h * 0.8 + cell * 0.14;
    float front = uMosaic * 1.05 - order;
    float laid = step(0.0, front);
    float fresh = laid * (1.0 - smoothstep(0.0, 0.06, front));
    col *= mix(uConcrete, 1.0, laid);
    col *= 1.0 - uLines * triangleLines(plane / uTile) * laid;
    col = mix(col, uAccent, fresh * 0.8);
    #ifdef HEART
    col = mix(col, uAccent, vHeart * uHeartPulse);
    #endif
    if (uHLOn > 0.5) {
      float chosen = uHLSkin;
      #ifdef HEART
      chosen = max(chosen, uHLHeart * smoothstep(0.3, 0.6, vHeart));
      #endif
      col = mix(col, mix(uGround, uAccent, chosen), mix(0.38, 0.85, chosen));
    }
    col = mix(col, uGround, uGhost);
    diffuseColor.rgb = col;
  }
`;

/**
 * Adds the mosaic to a toon material. `heart`: the geometry carries an `aHeart` weight per vertex (accent pulse and Explore card). The
 * lattice is anchored to the figure's rest position (`aRest` attribute for the loose pieces, whose vertices move; the position itself otherwise).
 */
export function patchMosaic(material: MeshToonMaterial, uniforms: LatticeUniforms, options: { heart: boolean; rest: boolean }) {
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms);
    const source = options.rest ? 'aRest' : 'position';
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', `#include <common>\n varying vec3 vRest; varying vec3 vRestNormal;${options.rest ? ' attribute vec3 aRest;' : ''}${options.heart ? ' attribute float aHeart; varying float vHeart;' : ''}`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>\n vRest = ${source}; vRestNormal = normal;${options.heart ? ' vHeart = aHeart;' : ''}`);
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>\n${FRAGMENT_DECLARATIONS}`)
      .replace('#include <color_fragment>', `#include <color_fragment>\n${FRAGMENT_COLOR}`);
  };
  material.defines = options.heart ? { HEART: '' } : {};
  material.customProgramCacheKey = () => `christ-mosaic-${options.heart ? 'body' : 'loose'}`;
}
