import { colorNumber } from '../../theme';
import { meta } from '../meta';
import type { MonumentEnvironment } from '../../../engine/stages/shared/monument';
import type { CameraKey, CameraTrack } from '../../../engine/stages/shared/StoryCamera';

/**
 * Taj Mahal: the tomb as a marble maquette on a night of full moon (docs/ART-DIRECTION.md, docs/briefs/taj-mahal.md).
 * Identity: garden at night (green), marigold. Everything the stage needs is here.
 *
 * Model axes: the central axis runs north-south along z (south is +z, where the garden and the canal are), x = east (the guest
 * house), west is -x (the mosque). The origin is the center of the tomb; `y = 0` is the top of the pedestal. The model is in
 * meters and its root is scaled by `SCALE` and moved north by `SHIFT`, so the long canal fits on the pedestal; the environment
 * and the camera are in scene units.
 */

/** Scene units per real meter: the plinth (95.5 m) is 43 units wide. */
export const SCALE = 0.45;
/** Meters the model is moved north of the center of the pedestal (the garden is the long side). */
export const SHIFT = 70;
const scene = (meters: number) => meters * SCALE;

/**
 * Measures in meters of the imported tomb (`public/models/taj.glb`, "TAJ MAHAL 02" by kaduappa; docs/briefs/taj-mahal.md §4). Heights are
 * over the top of the plinth unless noted. The model is smaller than the real tomb (body 48 m instead of 57); the canal, the wings and
 * the terrace keep the real measures.
 */
export const TAJ = {
  terrace: { length: 300, depth: 111.89, height: 8.7 },
  plinth: { size: 98.4, height: 6.85 },
  /** Walls of the tomb: half side, chamfer of the corners, top of the walls (the roof slab sits on it), half side of the chamber floor. */
  body: { half: 24, chamfer: 7.5, lower: 17.65, hole: 10 },
  /** Great arch of the south face: how far the front of its wall is from the center (the letters go in front of it). */
  pishtaq: { front: 24.9 },
  /** The drum (an octagon in the model), the onion dome over it and the finial above the lotus ring. */
  drum: { radius: 10.8, from: 17.65, to: 25.65 },
  dome: { from: 24.25, to: 40.45, radius: 11.4, widest: 30.5 },
  finial: { from: 43.45, to: 49.75 },
  /** The four minarets at the corners of the plinth (distance of each axis from the center, height to the tip of the cupola). */
  minaret: { at: 45, height: 35, lean: 4 },
  /** The octagonal chamber: distance from the center to each side, width of a side. */
  chamber: { apothem: 8.85, side: 7.34, screen: 7 },
  canal: { width: 14, from: 56, to: 232 },
  /** The mosque (west) and the guest house (east), on the terrace. */
  wing: { x: 99, width: 24, length: 56, height: 10 },
  /** The scaffold of 1942: a cylinder around the dome from the roof up, almost flat on top (the finial shows over it). */
  scaffold: { radius: 13.2, from: 17.7, to: 42.5 },
} as const;

/** Radius of the model dome at `y` (over the plinth): straight up to its widest point, then a round shoulder; -1 outside it. */
export const domeRadius = (y: number) => {
  const { from, to, radius, widest } = TAJ.dome;
  if (y < from || y > to) return -1;
  if (y < widest) return radius;
  const share = (y - widest) / (to - widest);
  return radius * Math.sqrt(Math.max(1 - share * share, 0));
};

/** Height of the top of the plinth over the pedestal (m): the tomb stands on it. */
export const PLINTH_TOP = TAJ.terrace.height + TAJ.plinth.height;
/** Height of the water over the pedestal (m). */
export const WATER_Y = 0.5;

/** The imported tomb (meshopt GLB, positions only: the normals are made on load). */
export const MODEL_URL = '/models/taj.glb';

/** Same marble on every visit. */
export const SEED = 1653;

const PEDESTAL_HEIGHT = 3.5;
export const PEDESTAL_WIDTH = scene(TAJ.terrace.length) + 10;
export const PEDESTAL_DEPTH = scene(356);
/** Base of the maquette: the top of the pedestal. */
export const BASE_Y = 0;

/** The moon: direction from the scene to the lamp (it also glints on the water). */
const MOON: [number, number, number] = [70, 170, 120];
export const MOON_DIRECTION = (() => {
  const length = Math.hypot(...MOON);
  return MOON.map((value) => value / length) as [number, number, number];
})();

/** The scene around the maquette. Ground and accent: the colors come from `meta.theme`. */
export const TAJ_ENV: MonumentEnvironment = {
  backdrop: colorNumber(meta.theme.ground),
  floorY: BASE_Y - PEDESTAL_HEIGHT,
  fog: { near: 320, far: 900 },
  floor: { color: 0x081509, roughness: 0.7 },
  pedestal: { width: PEDESTAL_WIDTH, depth: PEDESTAL_DEPTH, height: PEDESTAL_HEIGHT, color: 0x8a847a, bevel: 0.2 },
  // Full moon: a cold, high spot a little to the south-east, so the south faces of the tomb catch the mid band of the plaster.
  spot: { position: MOON, target: [0, 10, -25], angle: 28, penumbra: 0.9, intensity: 3, color: 0xdce6f2, softness: 3, decay: 2, cookie: false },
  beam: { angle: 12, opacity: 0.04, color: 0xdce6f2 },
  // A very faint green fill (the garden) and a counter-light that is almost nothing.
  fill: { sky: 0x7fa688, ground: 0x0b1c0e, intensity: 0.38 },
  rim: { color: 0xffd9a0, intensity: 0.08, position: [-250, 60, -100] },
  contact: null,
  dust: { color: 0xdce6f2, baseAlpha: 0.1, size: 0.7 },
  shadows: true,
  shadowFar: 520,
  bias: -0.0004,
  normalBias: 0.2,
  look: { exposure: 1.05, aoStrength: 0.6, aoRadius: 3, grain: 0.015, warmth: 0, vignette: 0.3, filmic: 0.2, outline: 0.55, outlineWidth: 1, outlineColor: 0x1b1a17 },
  framingX: 0.24,
};

/** Plaster of the maquette (white marble) and its three toon bands (shadow, mid, light: share of the lit color). */
export const PLASTER = {
  color: 0xf4efe6,
  bands: [0.42, 0.72, 1] as const,
} as const;

/** Instance tints (multiplied by the plaster): the sandstone, the black marble of the letters, the dark of the arches, the bamboo. */
export const TINT = {
  marble: 0xffffff,
  terrace: 0xcfc6b4,
  floor: 0xcfc6b4,
  screen: 0xe6dfd0,
  arch: 0x4a443c,
  /** Tones of relief: the deepest core of a niche, the wall behind a frame, the bands (calligraphy), the shallow blind arches. */
  deep: 0x2e2a25,
  shade: 0xd9d1c1,
  band: 0xe3dccb,
  /** Marble of the small pieces (they take a random tone); the walls keep `marble` flat, so pieces that overlap never z-fight in two tones. */
  pale: 0xfcfaf4,
  blind: 0xb9b1a1,
  cypress: 0x34523a,
  letters: 0x2a2724,
  sandstone: 0xa8664f,
  bamboo: 0x8c7b55,
  tarp: 0x4d4430,
  accent: colorNumber(meta.theme.accent),
  ground: colorNumber(meta.theme.ground),
} as const;

/** How much the rest of the maquette sinks toward the ground while the accent marks something on the marble (contrast 1.6:1 → ~3:1). */
export const DIM = 0.42;

/**
 * State of the maquette, each 0..1.
 * - `mirror`: the tomb arrives in pairs, in order from the axis (walls, drum, dome, finial, small domes, minarets).
 * - `wings`: the mosque (west) and the guest house (east), together, in sandstone.
 * - `axis`: the line of the axis on the canal and the terrace, drawn from south to north.
 * - `plinth`: the marble plinth over the terrace.
 * - `lean`: the minarets tilted outward (exaggerated) and the arc of their fall in the accent.
 * - `script`: the bands of letters of the south arch, 0 = every letter the same size, 1 = growing with the height.
 * - `letters`: the letters in the accent.
 * - `open`: dome and upper half of the walls gone (only a thin outline stays); the chamber shows.
 * - `cenotaph`: the cenotaph of Shah Jahan, to the west, rising (in the accent).
 * - `scaffold`: the scaffold climbing from the drum up to a cylinder with a flat top, its front in the accent.
 * - `focus`: how much the rest sinks toward the ground while the accent marks a part on the marble (not in the brief: it lets
 *   the dimming ease on its own).
 */
export interface TajState extends Record<string, number> {
  mirror: number;
  wings: number;
  axis: number;
  plinth: number;
  lean: number;
  script: number;
  letters: number;
  open: number;
  cenotaph: number;
  scaffold: number;
  focus: number;
}

/** Prologue: the tomb under the moon, mirrored in the canal. */
export const REST: TajState = { mirror: 1, wings: 0, axis: 0, plinth: 1, lean: 0, script: 1, letters: 0, open: 0, cenotaph: 1, scaffold: 0, focus: 0 };
/** State the shaders are compiled in (every kind of piece and color on screen). */
export const WARM_UP: TajState = { mirror: 0.5, wings: 0.5, axis: 0.5, plinth: 0.5, lean: 0.5, script: 0.5, letters: 0.5, open: 0.5, cenotaph: 0.5, scaffold: 0.5, focus: 0.5 };

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));
const ease = (value: number) => {
  const t = clamp01(value);
  return t * t * (3 - 2 * t);
};
const span = (t: number, from: number, to: number) => ease((t - from) / (to - from));

const NONE: TajState = { mirror: 0, wings: 0, axis: 0, plinth: 0, lean: 0, script: 0, letters: 0, open: 0, cenotaph: 0, scaffold: 0, focus: 0 };

/**
 * The maquette for each chapter (0 prologue, 1 axis, 2 mirror, 3 script, 4 cenotaph, 5 scaffold, 6 explore) at progress `t`. Every
 * chapter starts in the state the previous one ends in, so scrolling is continuous both ways. Where a chapter swaps one state for
 * another (`script` and `cenotaph` in 1) it does it while the pieces it touches are out of sight. The chapters themselves are in
 * src/cities/taj-mahal/story.ts (same order).
 */
export function stateFor(chapter: number, t: number): TajState {
  switch (chapter) {
    case 0:
      return { ...REST };
    case 1: {
      // The tomb comes apart, mirrored, until the terrace is empty; the plinth sinks; the axis is traced; the plinth comes back.
      const plinth = t < 0.6 ? 1 - span(t, 0.46, 0.56) : span(t, 0.86, 0.98);
      return { ...NONE, mirror: 1 - span(t, 0, 0.5), plinth, axis: span(t, 0.58, 0.84), script: 1 - span(t, 0.46, 0.52), cenotaph: 1 - span(t, 0, 0.1) };
    }
    case 2: {
      // Long chapter (`pace` in story.ts): it plays while the text crosses the screen. The axis goes out; the pieces arrive in pairs
      // (each one in the accent over a dimmed tomb); the wings come in with the last pairs; the chapter ends with the minarets leaning
      // out (they come back at the start of the next one).
      const arrivals = span(t, 0.1, 0.16) * (1 - span(t, 0.6, 0.64));
      const leaning = span(t, 0.7, 0.74);
      return {
        ...NONE,
        plinth: 1,
        axis: 1 - span(t, 0.08, 0.16),
        mirror: span(t, 0.12, 0.62),
        wings: span(t, 0.5, 0.7),
        lean: span(t, 0.72, 0.88),
        focus: Math.max(arrivals, leaning),
      };
    }
    case 3: {
      // Long. The minarets and the wings go back; the letters of the south arch go to the accent (same size) and then grow with the
      // height, once the camera is at the foot of the arch.
      const back = span(t, 0, 0.1);
      return { ...NONE, mirror: 1, plinth: 1, lean: 1 - back, wings: 1 - back, letters: span(t, 0.2, 0.28), focus: Math.max(1 - back, span(t, 0.2, 0.28)), script: span(t, 0.45, 0.8) };
    }
    case 4:
      // Long. The letters go out; dome and roof fade to an outline and the chamber shows; then the cenotaph of Shah Jahan rises, in
      // the accent, while the camera is close over the chamber.
      return {
        ...NONE,
        mirror: 1,
        plinth: 1,
        script: 1,
        letters: 1 - span(t, 0, 0.1),
        focus: Math.max(1 - span(t, 0, 0.1), span(t, 0.46, 0.54)),
        open: span(t, 0.15, 0.4),
        cenotaph: span(t, 0.5, 0.78),
      };
    case 5:
      // Long. The accent leaves and the tomb closes; then the scaffold climbs from the roof while its text is read.
      return { ...NONE, mirror: 1, plinth: 1, script: 1, open: 1 - span(t, 0, 0.2), cenotaph: 1, focus: 1 - span(t, 0, 0.08), scaffold: span(t, 0.3, 0.8) };
    case 6:
      // The scaffold goes and the wings come back for Explore.
      return { ...REST, scaffold: 1 - span(t, 0, 0.4), wings: span(t, 0.1, 0.5) };
    default:
      return { ...REST, wings: 1 };
  }
}

/** With reduced motion each chapter shows the state it ends in. */
export const finalStateFor = (chapter: number): TajState => stateFor(chapter, 1);

/** The views of Explore (ids of the buttons in story.ts). The first one is the chapter's own state. */
export const VIEWS = {
  night: { ...REST, wings: 1 },
  chamber: { ...REST, open: 1 },
  war: { ...REST, scaffold: 1 },
} satisfies Record<string, TajState>;

/** Explore (the last chapter): the drag turns the maquette all the way round. */
export const EXPLORE = {
  chapter: 6,
  orbit: { yaw: Infinity, pitchUp: 14, pitchDown: 4 },
  views: VIEWS,
};

/**
 * One shot per chapter (same order as `stateFor`), in scene units. The tomb stands at about (0, 0, -31) (the model is moved north
 * on the pedestal). It goes on the right of the screen (text on the left). TUNE BY EYE with `npm run dev` (1440x900, 1366x768, 390x844).
 */
const KEYS: readonly CameraKey[] = [
  // Prologue: 3/4 from the south, a bit low so the canal shows the reflection; aimed low and pulled back so the maquette rides high
  // and the museum label (bottom right) sits on the dark floor, not on the lit pedestal.
  { position: [68, 26, 120], target: [0, 13, -31], fov: 36 },
  // Axis: high, almost overhead from the south: the axis stands vertical on screen and the moon glints on the canal.
  { position: [0, 200, 35], target: [0, 0, -14], fov: 40 },
  // Mirror: 3/4 from the south, wide enough for the mosque and the guest house at the end.
  { position: [76, 46, 122], target: [0, 16, -31], fov: 45 },
  // Script: low at the foot of the south arch, looking up.
  { position: [3, 7, 9], target: [0, 11, -20], fov: 42 },
  // Cenotaph: high 3/4, looking into the chamber, the axis in view.
  { position: [10, 38, -17], target: [0, 6.5, -31.5], fov: 28 },
  // Scaffold: far and high, as from a plane.
  { position: [-90, 150, 110], target: [0, 22, -31], fov: 34 },
  // Explore.
  { position: [78, 44, 118], target: [0, 18, -31], fov: 38 },
];

/** Share at the end of each chapter where the camera is already in its pose (it travels there while the text comes in). */
const HOLD = [0, 0.3, 0.35, 0.3, 0.3, 0.3, 0.25] as const;

export const TAJ_TRACK: CameraTrack = { keys: KEYS, hold: HOLD };
