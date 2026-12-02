import { colorNumber } from '../../theme';
import { meta } from '../meta';
import type { MonumentEnvironment } from '../../../engine/stages/shared/monument';
import type { CameraKey, CameraTrack } from '../../../engine/stages/shared/StoryCamera';

/**
 * Forbidden City: the Hall of Supreme Harmony as a painted maquette on a clear winter night (docs/ART-DIRECTION.md,
 * docs/briefs/forbidden-city.md). Identity: lacquer night, jade (docs/briefs/tipografias-y-china-v2.md, ambiente A). Everything the stage needs is here.
 *
 * Model axes: x = east, y = up, z = south (the front of the hall, with its stairs, faces +z; the axis of the palace runs along z and
 * the north, where the Pole Star is, is -z). The hall is centered at x = z = 0 and `y = 0` is the foot of the terrace, on the top of
 * the pedestal. The model is in meters and its root is scaled by `SCALE`; the environment and the camera are in scene units.
 */

/** Scene units per real meter: the roof of the hall (85 m) is 60 units wide. */
export const SCALE = 0.7;
const scene = (meters: number) => meters * SCALE;

/** The GLB is centered on the hall and its terrace floor is at y = -0.7: this moves it to the center and onto the pedestal (meters). */
export const MODEL_SHIFT = { x: 0.2, y: 0.7, z: 0.5 } as const;

/**
 * Measures in meters of the imported hall (`public/models/forbidden.glb`, docs/briefs/forbidden-city.md §4), already shifted by
 * `MODEL_SHIFT`; the model mandates over the real measures (to be checked, brief §8).
 */
export const HALL = {
  terrace: { width: 130, depth: 68, height: 10 },
  /** Top of the hall plinth: the hall stands on it and the sway turns about it. */
  floor: 11.2,
  /** The outer line of columns (half sides) and the heights of the ring of dougong under the eaves (from the top of the brackets to the roof). */
  columns: { halfX: 36.1, halfZ: 20.75 },
  ring: { from: 15.6, to: 17.7 },
  /** Lower roof (skirt): eave half sides, eave and top height. Upper roof: eave half sides, eave and ridge height. */
  lower: { halfX: 42.5, halfZ: 24, eave: 17.7, top: 20.4 },
  upper: { halfX: 38.2, halfZ: 14.1, eave: 24.7, top: 31.8 },
  /** The hip ridge of the south-east corner of the upper roof, where the guardians stand: from the eave corner to the end of the ridge. */
  hip: { from: [36.9, 25.3, 14.1], to: [30.5, 31.6, 0] },
  /** How far the roof lifts to show the brackets (m), how far the pieces of the corner set spread when it comes apart (m). */
  lift: 8,
  spread: 4,
} as const;

/** The imported hall (meshopt GLB, positions only: the normals are made on load). */
export const MODEL_URL = '/models/forbidden.glb';

/** Same sky and same context on every visit. */
export const SEED = 1420;

const PEDESTAL_HEIGHT = 3.5;
export const PEDESTAL_WIDTH = scene(700);
export const PEDESTAL_DEPTH = scene(640);
/** Base of the maquette: the top of the pedestal. */
export const BASE_Y = 0;

/** The lamp: cold and high, a little to the south-east of the hall. */
const LAMP: [number, number, number] = [80, 210, 140];

/** The scene around the maquette. Ground and accent: the colors come from `meta.theme`. */
export const FORBIDDEN_ENV: MonumentEnvironment = {
  backdrop: colorNumber(meta.theme.ground),
  floorY: BASE_Y - PEDESTAL_HEIGHT,
  fog: { near: 170, far: 420 },
  floor: { color: 0x210808, roughness: 0.7 },
  pedestal: { width: PEDESTAL_WIDTH, depth: PEDESTAL_DEPTH, height: PEDESTAL_HEIGHT, color: 0x6b6763, bevel: 0.2 },
  // Winter night lit by the palace floodlights: a neutral warm, high spot, so the south faces catch the mid band and the painted colors read.
  spot: { position: LAMP, target: [0, 10, -8], angle: 30, penumbra: 0.9, intensity: 3, color: 0xfff1de, softness: 3, decay: 2, cookie: false },
  beam: { angle: 12, opacity: 0.04, color: 0xfff1de },
  // A cold sky fill over the lacquer of the ground and a cold counter-light from the north (the Pole Star).
  fill: { sky: 0x7f8fb0, ground: 0x2a0b0a, intensity: 0.38 },
  rim: { color: 0xb8c8e8, intensity: 0.12, position: [-200, 80, -160] },
  contact: null,
  // Fine snow, only inside the beam: the dust of the other cities turned into slow flakes.
  dust: { color: 0xf4f1ea, baseAlpha: 0.1, size: 1.4, fall: 1.2 },
  shadows: true,
  shadowFar: 560,
  bias: -0.0004,
  normalBias: 0.2,
  look: { exposure: 1.05, aoStrength: 0.6, aoRadius: 3, grain: 0.015, warmth: 0, vignette: 0.3, filmic: 0.2, outline: 0.55, outlineWidth: 1, outlineColor: 0x1b1a17 },
  framingX: 0.24,
};

/** The plaster is white: the color of each piece is its tint (the painted colors of the palace). With the toon bands of every city. */
export const PLASTER = {
  color: 0xffffff,
  bands: [0.42, 0.72, 1] as const,
} as const;

/** Painted colors (tones to measure on photos, brief §4) and the accent. */
export const TINT = {
  // Muted tones measured on a photo of the hall (brief tipografias-y-china-v2 §3): one warm family, nothing at full saturation; the accent is the only vivid color.
  // Marble: worn cream, no longer the brightest thing on screen.
  marble: 0xd6c7af,
  marbleMid: 0xcbbda6,
  marbleTop: 0xddd0ba,
  vermilion: 0x9b4536,
  column: 0xa23b2e,
  door: 0x5e2620,
  // Qinglü under the eaves: ink green for the frieze (`qinglu`), ink blue for the brackets (`qingluBlue`).
  qinglu: 0x2a4d4a,
  qingluBlue: 0x2f5566,
  tile: 0xc98b3e,
  plaque: 0x26338a,
  /** Buildings of the complex: darker and fainter than the hall, so the hall stands out. */
  wall: 0x6e3329,
  roof: 0x8a6537,
  base: 0x8a8378,
  /** Context: brick plinth of the walls, ridge cap, the band of shadow under the eaves. */
  brick: 0x4a403a,
  ridgeCap: 0x6b5230,
  shade: 0x2e1714,
  accent: colorNumber(meta.theme.accent),
  ground: colorNumber(meta.theme.ground),
} as const;

/** How much the rest of the maquette sinks toward the ground while the accent marks something (contrast 1.6:1 → ~3:1). */
export const DIM = 0.42;

/**
 * State of the maquette.
 * - `axis` 0..1: the line of the axis from south to north, toward the Pole Star.
 * - `context` 0..1: the blocks of the complex rise on both sides of the axis, nearest first.
 * - `build` 0..1: terrace (three levels), plinth, columns, walls, brackets and dougong, lower roof, upper roof, ridge.
 * - `lift` 0..1: the roofs rise to show the dougong.
 * - `explode` 0..1: the pieces of the dougong of the south-east corner come apart (and fit back when it returns to 0).
 * - `sway` 0..1: strength of the earthquake; the hall rocks on its terrace while it is above 0 (it moves with the clock, not with the scroll).
 * - `burn` 0..1: the hall goes to a ghost outline (in the accent) and comes back.
 * - `beasts` 0..11: how many figures stand on the ridge (the immortal, then the ten beasts).
 * - `mark` 0..1: the accent on the figures of the ridge.
 * - `focus` 0..1: how much the rest sinks toward the ground while the accent marks something.
 */
export interface ForbiddenState extends Record<string, number> {
  axis: number;
  context: number;
  build: number;
  lift: number;
  explode: number;
  sway: number;
  burn: number;
  beasts: number;
  mark: number;
  focus: number;
}

/** Prologue: the hall on its terrace under the Pole Star, the complex fading into the fog. */
export const REST: ForbiddenState = { axis: 0, context: 1, build: 1, lift: 0, explode: 0, sway: 0, burn: 0, beasts: 0, mark: 0, focus: 0 };
/** State the shaders are compiled in (every kind of piece and color on screen). */
export const WARM_UP: ForbiddenState = { axis: 0.5, context: 0.5, build: 0.5, lift: 0.5, explode: 0.5, sway: 0, burn: 0.5, beasts: 5.5, mark: 0.5, focus: 0.5 };

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));
const ease = (value: number) => {
  const t = clamp01(value);
  return t * t * (3 - 2 * t);
};
const span = (t: number, from: number, to: number) => ease((t - from) / (to - from));
/** Up between `a` and `b`, down between `c` and `d`. */
const pulse = (t: number, a: number, b: number, c: number, d: number) => span(t, a, b) - span(t, c, d);

const NONE: ForbiddenState = { axis: 0, context: 0, build: 0, lift: 0, explode: 0, sway: 0, burn: 0, beasts: 0, mark: 0, focus: 0 };
/** All the figures of the ridge: the immortal and the ten beasts. */
export const FIGURES = 11;

/**
 * The maquette for each chapter (0 prologue, 1 axis, 2 build, 3 dougong, 4 fire, 5 beasts, 6 explore) at progress `t`. Every
 * chapter starts in the state the previous one ends in, so scrolling is continuous both ways. The chapters themselves are in
 * src/cities/forbidden-city/story.ts (same order).
 */
export function stateFor(chapter: number, t: number): ForbiddenState {
  switch (chapter) {
    case 0:
      return { ...REST };
    case 1:
      // The hall and its terrace go down, the blocks of the complex sink; the axis is traced; the blocks rise on both sides.
      return { ...NONE, build: 1 - span(t, 0, 0.3), context: t < 0.45 ? 1 - span(t, 0, 0.22) : span(t, 0.82, 1), axis: span(t, 0.52, 0.8) };
    case 2: {
      // Long chapter (`pace`): it plays while the text crosses the screen. The axis goes out and the parts arrive in order, each in
      // the accent over a dimmed maquette.
      return { ...NONE, context: 1, axis: 1 - span(t, 0.04, 0.12), build: span(t, 0.1, 0.82), focus: span(t, 0.1, 0.14) * (1 - span(t, 0.82, 0.9)) };
    }
    case 3:
      // Long. The roof lifts, the corner set comes apart piece by piece and fits back, the roof comes down, and the hall rocks.
      return {
        ...NONE,
        context: 1,
        build: 1,
        lift: span(t, 0.08, 0.2) * (1 - span(t, 0.62, 0.72)),
        explode: pulse(t, 0.22, 0.42, 0.48, 0.6),
        focus: span(t, 0.08, 0.14) * (1 - span(t, 0.6, 0.7)),
        sway: span(t, 0.7, 0.74) * (1 - span(t, 0.84, 0.9)),
      };
    case 4:
      // Long. The hall burns down to its ghost and rises again, more than once.
      return { ...NONE, context: 1, build: 1, burn: pulse(t, 0.2, 0.28, 0.4, 0.47) + pulse(t, 0.54, 0.6, 0.66, 0.71) + pulse(t, 0.76, 0.81, 0.86, 0.9) };
    case 5:
      // Long. The figures come one by one onto the ridge, in the accent.
      return { ...NONE, context: 1, build: 1, beasts: FIGURES * span(t, 0.12, 0.78), mark: span(t, 0.05, 0.12), focus: span(t, 0.05, 0.12) };
    case 6:
      // The accent leaves; the figures stay.
      return { ...REST, beasts: FIGURES, mark: 1 - span(t, 0, 0.3), focus: 1 - span(t, 0, 0.3) };
    default:
      return { ...REST, beasts: FIGURES };
  }
}

/** With reduced motion each chapter shows the state it ends in (the chapters that end where they began show their moment instead). */
export function finalStateFor(chapter: number): ForbiddenState {
  if (chapter === 3) return { ...REST, lift: 1, explode: 1, focus: 0.6 };
  if (chapter === 4) return { ...REST, burn: 1 };
  return stateFor(chapter, 1);
}

/** The views of Explore (ids of the buttons in story.ts). The first one is the chapter's own state. */
export const VIEWS = {
  today: { ...REST, beasts: FIGURES },
  apart: { ...REST, beasts: FIGURES, lift: 1, explode: 1 },
  beasts: { ...REST, beasts: FIGURES, mark: 1, focus: 1 },
  sky: { ...REST, beasts: FIGURES, axis: 1 },
} satisfies Record<string, ForbiddenState>;

/** Explore (the last chapter): the drag turns the maquette all the way round. */
export const EXPLORE = {
  chapter: 6,
  orbit: { yaw: Infinity, pitchUp: 14, pitchDown: 4 },
  views: VIEWS,
  /** Close shots of the small parts (by part id). */
  focus: {
    dougong: { position: [38, 6, 36], target: [25, 13, 15], fov: 40 },
    beasts: { position: [50, 22, -4], target: [23.5, 19.8, 5], fov: 30 },
  } satisfies Record<string, CameraKey>,
};

/**
 * One shot per chapter (same order as `stateFor`), in scene units. The hall stands at the center and goes on the right of the
 * screen (text on the left). The south-east corner of the ring of dougong is at about (25, 11, 14.5) and the corner of the upper roof
 * at (26, 17.5, 10). TUNE BY EYE with `npm run dev` (1440x900, 1366x768, 390x844).
 */
const KEYS: readonly CameraKey[] = [
  // Prologue: 3/4 from the south, a bit low; aimed low so the maquette rides high and the museum label sits on the dark floor.
  { position: [55, 24, 125], target: [0, 13, 0], fov: 36 },
  // Axis: low and far on the axis from the south: the line runs away toward the Pole Star.
  { position: [0, 52, 205], target: [0, 6, -60], fov: 42 },
  // Build: 3/4 from the south, wide enough for the whole terrace.
  { position: [62, 32, 130], target: [0, 14, 0], fov: 42 },
  // Dougong: low near the south-east corner, looking up at the eave.
  { position: [38, 6, 36], target: [25, 13, 15], fov: 42 },
  // Fire: far and high 3/4.
  { position: [-60, 85, 150], target: [0, 8, 0], fov: 38 },
  // Guardians: close to the corner of the upper roof, in profile along the hip ridge.
  { position: [52, 22, -5], target: [23.5, 19.8, 5], fov: 30 },
  // Explore.
  { position: [70, 40, 125], target: [0, 14, 0], fov: 40 },
];

/** Share at the end of each chapter where the camera is already in its pose (it travels there while the text comes in). */
const HOLD = [0, 0.3, 0.35, 0.45, 0.5, 0.5, 0.25] as const;

export const FORBIDDEN_TRACK: CameraTrack = { keys: KEYS, hold: HOLD };
