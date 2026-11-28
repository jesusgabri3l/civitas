import { colorNumber } from '../../theme';
import { meta } from '../meta';
import type { MonumentEnvironment } from '../../../engine/stages/shared/monument';
import type { CameraKey, CameraTrack } from '../../../engine/stages/shared/StoryCamera';
import { VIEWS } from './rioStates';

/**
 * Rio de Janeiro: Christ the Redeemer as a plaster maquette at blue hour (docs/ART-DIRECTION.md, docs/briefs/christ-the-redeemer.md).
 * Identity: night-of-Lent ground, quaresmeira purple accent, clouds at the foot of the pedestal. Everything the stage needs is here: the
 * scene, the measures and colors of the model, and the camera. Measures in meters (Santuário, IPHAN, Landowski). Model axes: the statue
 * faces +z, her right hand is on -x; `y = 0` is the top of the exhibit pedestal, the monument pedestal goes from 0 to 8 and the sole of the statue stands on 8.
 */

/** Pedestal of the monument (8 m, Santuário) and the figure over it (30 m). */
export const CHRIST_MODEL = {
  pedestalHeight: 8,
  figureHeight: 30,
  /** The 38 m total of the monument. */
  total: 38,
} as const;

/**
 * The sculpted figure (public/models/christ.glb, real scale: sole at y = 0, facing +z, arms along x). Model "Christ the Redeemer (Cristo
 * Redentor)" by parlinsitorus (Sketchfab), CC BY 4.0, pedestal removed and re-proportioned to 30 m. Regions are cut by box (TUNE BY EYE).
 */
export const FIGURE = {
  url: '/models/christ.glb',
  credit: { href: 'https://sketchfab.com/3d-models/157dbdb9d8654651a5e5c9af7b412398' },
  /** From this height up it is the head (3.75 m on the real statue: here ~4 m). */
  headFrom: 26,
  /** Beyond this |x| it is a hand (3.20 m); beyond `tipFrom` on the right hand, the fingertips the lightning broke in 2014. */
  handFrom: 11.6,
  tipFrom: 13.9,
  /** Sacred Heart: ~1.30 m, a little to the statue's left (x > 0) of the chest, standing out of the cloth. */
  heart: { center: [0.6, 21.6, 2.3], radius: 0.75, relief: 0.14 },
  /** Frame: pillars up to this height (the neck), and the half-width of the torso that the level plates are measured on (arms left out). */
  neck: 24.6,
  torsoHalf: 4.6,
} as const;

/** The frame (IPHAN): four pillars on 3.8 x 2.6 m leaning toward the head, 12 equidistant levels from the sole to the neck. */
export const FRAME = {
  levels: 12,
  base: { x: 3.8, z: 2.6 },
  top: { x: 1.7, z: 1.2 },
  pillar: 0.4,
  /** Thickness of a level plate and how much smaller than the skin section it is. */
  plate: 0.45,
  shrink: 0.9,
} as const;

/** Where head and hands lie when they are carved (world, at the foot of the pedestal, in the scale of the statue). */
export const PIECES = {
  head: [-1, 2.0, 15],
  handRight: [-10.5, 0.9, 12],
  handLeft: [10.5, 0.9, 12],
  /** The 4 m workshop maquette on its easel. */
  workshop: { position: [22, 0, 8], easel: 1.3, scale: 4 / 30 },
} as const;

/** Same stone on every visit. */
export const SEED = 1931;

/** Base of the maquette: the top of the exhibit pedestal. */
export const BASE_Y = 0;
const EXHIBIT_HEIGHT = 3;

/** The scene around the maquette. Ground and accent: the colors come from `meta.theme`. */
export const RIO_ENV: MonumentEnvironment = {
  backdrop: colorNumber(meta.theme.ground),
  floorY: BASE_Y - EXHIBIT_HEIGHT,
  fog: { near: 200, far: 560 },
  floor: { color: 0x120a0f, roughness: 0.7 },
  pedestal: { width: 76, depth: 56, height: EXHIBIT_HEIGHT, color: 0x84807c, bevel: 0.2 },
  // Blue hour: a cold, neutral overhead spot, and a warm fill from below (the city under the clouds).
  spot: { position: [-34, 130, 70], target: [0, 24, 0], angle: 20, penumbra: 0.9, intensity: 2.8, color: 0xe6ecf6, softness: 3, decay: 2, cookie: true },
  beam: { angle: 11, opacity: 0.04, color: 0xdfe6f2 },
  fill: { sky: 0xd4d0e0, ground: 0x7a4a46, intensity: 0.55 },
  rim: { color: 0x90a8cc, intensity: 0.3, position: [60, 80, -130] },
  contact: { opacity: 0.4, width: 18, depth: 18 },
  dust: { color: 0xe8e4f0, baseAlpha: 0.5, size: 1.4 },
  shadows: true,
  shadowFar: 340,
  bias: -0.0003,
  normalBias: 0.12,
  look: { exposure: 1.05, aoStrength: 0.6, aoRadius: 3, grain: 0.015, warmth: 0.02, vignette: 0.3, filmic: 0.2, outline: 0.55, outlineWidth: 1, outlineColor: 0x1a0f15 },
  framingX: 0.22,
};

/** Plaster of the maquette and its three toon bands (shadow, mid, light: share of the lit color). */
export const PLASTER = {
  color: 0xf4efe6,
  bands: [0.42, 0.72, 1] as const,
  /** Concrete (medium plaster) before the soapstone covers it. */
  concrete: 0.64,
} as const;

/** Instance tints (multiplied by the plaster). */
export const TINT = {
  stoneDark: 0xcfc9bb,
  stoneMid: 0xdcd6c8,
  stoneLight: 0xe9e4d8,
  concrete: 0xc9c3b8,
  door: 0x6f6a62,
} as const;

/** The accent of Rio (quaresmeira): the drawing, the piece that arrives, the new level, the strip just laid, the heart, the debris, the part under the finger. */
export const ACCENT = colorNumber(meta.theme.accent);

/** Soapstone triangles: 3 cm on the real statue; the lattice is enlarged to read from the distance of the prologue (a shortcut of scale, as the bands of Giza). */
export const MOSAIC = { tile: 0.9 } as const;

/** Lightning (white light, never a neon color) and the lightning rods (drawn as fine lines in the color of the text). */
export const STRIKE = { light: 0xede7da, rods: 0xede7da, width: 0.16 } as const;

/** Clouds at the foot of the pedestal (air, on the sky layer, never a texture): warm underside from the city, melting into the ground above. */
export const CLOUDS = { color: 0x8c6560, low: { y: 1.8, size: 170, opacity: 0.55 }, high: { y: 3.6, size: 150, opacity: 0.35 } } as const;

export { REST, WARM_UP, stateFor, finalStateFor, type ChristState } from './rioStates';

/**
 * Explore (the last chapter): the drag turns the maquette within these limits (degrees) and the view buttons switch between these
 * states. View ids match the buttons of the chapter in src/cities/rio-de-janeiro/story.ts; the first one is the chapter's own state.
 */
export const EXPLORE = {
  chapter: 6,
  orbit: { yaw: Infinity, pitchUp: 14, pitchDown: 4 },
  views: VIEWS,
};

/**
 * One shot per chapter (same order as `stateFor`). The cross reads only from the front (in 3/4 the arms shorten): the prologue and
 * chapter 4 stay within 25 degrees. The maquette on the right of the screen (text on the left). TUNE BY EYE with `npm run dev` (1440x900, 1366x768, 390x844).
 */
const KEYS: readonly CameraKey[] = [
  { position: [-16, 21, 78], target: [0, 21, 0], fov: 36 },
  // A drawing on the table: flat, centered on the figure.
  { position: [0, 24, 82], target: [0, 23, 0], fov: 34 },
  // Close to the base, 3/4, looking at the pieces on the table.
  { position: [-26, 9, 44], target: [0, 5, 10], fov: 38 },
  // Ends far enough to see the whole figure (it climbs with the levels and goes close for the mosaic).
  { position: [-20, 22, 84], target: [0, 21, 0], fov: 36 },
  // From a little below: the whole cross against the background, pedestal included.
  { position: [0, 8, 74], target: [0, 21, 0], fov: 40 },
  // 3/4 from the statue's right (-x), the whole figure and the pedestal in frame, the right hand toward the camera.
  { position: [-40, 22, 70], target: [-4, 20, 0], fov: 40 },
  { position: [-16, 21, 80], target: [0, 21, 0], fov: 38 },
];

/** Share at the end of each chapter where the camera is already in its pose (it travels there while the text comes in). */
const HOLD = [0, 0.3, 0.3, 0.3, 0.3, 0.3, 0.25] as const;

export const RIO_TRACK: CameraTrack = { keys: KEYS, hold: HOLD };
