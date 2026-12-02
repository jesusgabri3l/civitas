import { colorNumber } from '../../theme';
import { meta } from '../meta';
import type { MonumentEnvironment } from '../../../engine/stages/shared/monument';
import type { CameraKey, CameraTrack } from '../../../engine/stages/shared/StoryCamera';

/**
 * Djenné: the Great Mosque as a maquette in three earth tones at the dawn of the Crépissage (docs/ART-DIRECTION.md, docs/briefs/djenne.md).
 * Identity: petrol-blue ground, golden dawn light, rice green. Everything the stage needs is here.
 *
 * Model axes: x = east (the qibla wall faces east, over the market), z = south, `y = 0` is the foot of the platform, on top of the
 * pedestal. The model is built in real meters and its root is scaled by `SCALE`; the environment and the camera are in scene units.
 */

/** Scene units per real meter: the platform (75 m) is 60 units wide. */
export const SCALE = 0.8;
const scene = (meters: number) => meters * SCALE;

/** Real measures in meters (docs/briefs/djenne.md §4). Heights of walls, buttresses and towers are estimated from photos. */
export const MOSQUE = {
  platform: { size: 75, height: 3 },
  /** Prayer hall (east) and courtyard (west), about 26 x 50 m and 20 x 46 m. */
  hall: { x0: -1, x1: 25, halfDepth: 25, wall: 9 },
  courtyard: { x0: -21, x1: -1, halfDepth: 23, wall: 6 },
  /** The qibla wall: about 1 m thick, with 18 buttresses. */
  thickness: 1,
  buttresses: { count: 18, height: 11.5, width: 1.6, out: 1.4, cone: 1.5 },
  /** Three towers on the qibla wall; the middle one is the tallest. Height of the body and of its cone, width along z. */
  towers: [
    { z: -14, height: 13, cone: 2.5, width: 5 },
    { z: 0, height: 14, cone: 2, width: 6 },
    { z: 14, height: 13, cone: 2.5, width: 5 },
  ],
  /** Palm toron stick out about 60 cm. */
  toron: { out: 0.6, size: 0.45 },
  /** How the maquette is laid: courses of earth about 1.5 m high, walls in stretches of about 3.6 m, the hall roof in 5 panels. */
  course: 1.5,
  stretch: 3.6,
  roofPanels: 5,
} as const;

/** The tallest point over the foot of the platform, for the share of height a coat has reached. */
export const TOP = MOSQUE.platform.height + 16;

/** Same earth on every visit. */
export const SEED = 1907;

const PEDESTAL_HEIGHT = 3.5;
/** Width of the pedestal top in scene units (the flood covers it). */
export const PEDESTAL_WIDTH = scene(MOSQUE.platform.size) + 14;
/** Base of the maquette: the top of the pedestal. */
export const BASE_Y = 0;

/** The scene around the maquette. Ground and accent: the colors come from `meta.theme`. */
export const DJENNE_ENV: MonumentEnvironment = {
  backdrop: colorNumber(meta.theme.ground),
  floorY: BASE_Y - PEDESTAL_HEIGHT,
  fog: { near: 300, far: 800 },
  floor: { color: 0x0b2125, roughness: 0.7 },
  pedestal: { width: PEDESTAL_WIDTH, depth: PEDESTAL_WIDTH, height: PEDESTAL_HEIGHT, color: 0x8a847a, bevel: 0.2 },
  // Low raking sun from the east (about 22 deg): long shadows of the toron on the qibla wall; teal fill and a faint rim.
  spot: { position: [200, 90, 70], target: [0, 8, 0], angle: 20, penumbra: 0.9, intensity: 3.4, color: 0xffdcae, softness: 3, decay: 2, cookie: false },
  beam: { angle: 12, opacity: 0.1, color: 0xffdcae, from: [93, 218, 192] },
  fill: { sky: 0x6f8c8a, ground: 0x102b30, intensity: 0.3 },
  // A faint counter-light from the west, warm-neutral: a cool one paints a blue band on the floor behind the maquette.
  rim: { color: 0xd2d0c4, intensity: 0.06, position: [-250, 60, 40] },
  contact: { opacity: 0.4, width: scene(MOSQUE.platform.size) + 6, depth: scene(MOSQUE.platform.size) + 6 },
  dust: { color: 0xffe0b8, baseAlpha: 0.12, size: 0.8 },
  shadows: true,
  shadowFar: 400,
  bias: -0.0004,
  normalBias: 0.2,
  look: { exposure: 1.05, aoStrength: 0.6, aoRadius: 3, grain: 0.015, warmth: 0.06, vignette: 0.3, filmic: 0.2, outline: 0.55, outlineWidth: 1, outlineColor: 0x1b1a17 },
  framingX: 0.24,
};

/** Dry dust haze at ground level: one soft sheet (real meters). */
export const HAZE = { color: 0xc8b48c, y: 1.2, size: 260, opacity: 0.2 } as const;

/**
 * Toon bands (shadow, mid, light: share of the lit color). The material is white: every piece carries its own earth tone. The
 * ratios follow the three tones of the brief (light 40.7 %, mid 21.7 %, shadow 2.8 % of luminance), eased a little so the shade still reads.
 */
export const MUD = { color: 0xffffff, bands: [0.2, 0.55, 1] as const } as const;

/** Instance tints (multiplied by the white material): the three earth tones of the brief, the toron and the eggs. */
export const COLORS = {
  mudLight: 0xc8a57e,
  mudMid: 0x9c7a58,
  toron: 0x5e5246,
  egg: 0xede6d6,
  /** Fresh wet mud: the front of the new coat is darker, with a touch of the accent (rice green). */
  wet: 0x6e5038,
  accent: colorNumber(meta.theme.accent),
} as const;

/**
 * State of the maquette, each 0..1.
 * - `sink`: the whole mosque down into the platform, in one piece (chapter 1 leaves the bare platform this way; the platform
 *   itself never moves).
 * - `flood`: the water of the Niger and the Bani rising around the platform, which is left as an island.
 * - `rise`: courses of earth laid on the walls, bottom up (`FIRST_RISE` the first mosque, 1 today).
 * - `roof`: the panels of the flat roof of the prayer hall (they lift off and fall back in a wave).
 * - `melt`: the ruin; without roof or coat each stretch of wall slumps into a soft mound of its own height.
 * - `crest`: buttresses and towers course by course from north to south, then cones, toron and the ostrich eggs.
 * - `wear`: the rains (darker earth in patches, blunt cones, lower top courses).
 * - `coat`: the front of the new coat, bottom up (share of the height): what is below it is fresh, what is above keeps its wear.
 */
export interface DjenneState extends Record<string, number> {
  sink: number;
  flood: number;
  rise: number;
  roof: number;
  melt: number;
  crest: number;
  wear: number;
  coat: number;
}

/** Today, right after the Crépissage: everything covered by the new coat. */
export const REST: DjenneState = { sink: 0, flood: 0, rise: 1, roof: 1, melt: 0, crest: 1, wear: 1, coat: 1 };
/** State the shaders are compiled in. */
export const WARM_UP: DjenneState = { sink: 0, flood: 0.5, rise: 0.5, roof: 0.5, melt: 0.5, crest: 0.5, wear: 0.5, coat: 0.5 };

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));
const ease = (value: number) => {
  const t = clamp01(value);
  return t * t * (3 - 2 * t);
};
const span = (t: number, from: number, to: number) => ease((t - from) / (to - from));

const NONE = { sink: 0, flood: 0, rise: 0, roof: 0, melt: 0, crest: 0, wear: 0, coat: 0 } satisfies DjenneState;
/** The height of the first mosque, as `rise`. */
export const FIRST_RISE = 0.5;

/**
 * The maquette for each chapter (0 prologue, 1 island, 2 first, 3 ruin, 4 rebuilt, 5 crepissage, 6 explore) at progress `t`. Every
 * chapter starts in the state the previous one ends in, so scrolling is continuous both ways. Where a chapter swaps one state for
 * another (1 and 4) it does it while the pieces it touches are out of sight. The chapters themselves are in
 * src/cities/djenne/story.ts (same order).
 */
export function stateFor(chapter: number, t: number): DjenneState {
  switch (chapter) {
    case 0:
      return { ...REST };
    case 1:
      // Back to the land: the mosque of today sinks whole into the platform, which stays where it is. The mosque stays sunk
      // (`sink` 1) when it is swapped for the empty site, so a fast scroll never shows it melting on the platform; chapter 2 lifts
      // `sink` while there is nothing to lift.
      if (t < 0.5) return { ...REST, sink: span(t, 0, 0.45) };
      // Then the flood comes up around the bare platform.
      return { ...NONE, sink: 1, coat: 1, flood: span(t, 0.55, 0.92) };
    case 2:
      // The water goes down; the walls of the first mosque are laid course by course and the roof is set on them.
      return { ...NONE, flood: 1 - span(t, 0, 0.2), rise: FIRST_RISE * span(t, 0.12, 0.72), roof: span(t, 0.68, 0.92) };
    case 3:
      // The roof comes off panel by panel; the rain darkens the bare walls and they slump into mounds.
      return { ...NONE, rise: FIRST_RISE, roof: 1 - span(t, 0.05, 0.4), wear: span(t, 0.3, 0.7), melt: span(t, 0.35, 0.92) };
    case 4:
      // The mounds are cleared, then the mosque of 1907: walls, roof and the crest of the qibla wall.
      if (t < 0.28) return { ...NONE, rise: FIRST_RISE * (1 - span(t, 0, 0.25)), wear: 1, melt: 1 };
      return { ...NONE, rise: span(t, 0.3, 0.62), roof: span(t, 0.58, 0.74), crest: span(t, 0.66, 0.97) };
    case 5:
      // A year of rain, then the new coat climbs from the foot to the tips.
      return { ...REST, wear: span(t, 0, 0.3), coat: span(t, 0.35, 0.92) };
    case 6:
      return { ...REST };
    default:
      return { ...REST };
  }
}

/** With reduced motion each chapter shows the state it ends in. */
export const finalStateFor = (chapter: number): DjenneState => stateFor(chapter, 1);

/** The views of Explore (ids of the buttons in story.ts). The first one is the chapter's own state. */
export const VIEWS = {
  fresh: { ...REST },
  worn: { ...REST, coat: 0 },
} satisfies Record<string, DjenneState>;

/** Explore (the last chapter): the drag turns the mosque all the way round. */
export const EXPLORE = {
  chapter: 6,
  orbit: { yaw: Infinity, pitchUp: 14, pitchDown: 4 },
  views: VIEWS,
};

/**
 * One shot per chapter (same order as `stateFor`), in scene units. The mosque is compact (about 50 m over the 75 m platform) and
 * the qibla wall (east) is the face that counts. It goes on the right of the screen (text on the left). TUNE BY EYE with
 * `npm run dev` (1440x900, 1366x768, 390x844).
 */
const KEYS: readonly CameraKey[] = [
  // Prologue: low 3/4 from the east-north-east, the qibla wall with its three towers lit by the morning.
  { position: [78, 15, -52], target: [4, 9, 0], fov: 38 },
  // Island: high, almost overhead, the whole platform.
  { position: [42, 129, 59], target: [0, 1, 0], fov: 38 },
  // First mosque: raised 3/4 from the south-east.
  { position: [62, 38, 56], target: [0, 6, 0], fov: 40 },
  // Ruin: low from the west, over the courtyard.
  { position: [-72, 26, 42], target: [6, 6, 0], fov: 40 },
  // Rebuilt: low, raking along the qibla wall, looking up at the towers.
  { position: [90, 9, 14], target: [2, 12, 0], fov: 38 },
  // Crépissage: close 3/4 on the east face, to follow the coat up the toron.
  { position: [72, 22, -46], target: [8, 10, 0], fov: 40 },
  // Explore.
  { position: [82, 28, -66], target: [0, 9, 0], fov: 40 },
];

/** Share at the end of each chapter where the camera is already in its pose (it travels there while the text comes in). */
const HOLD = [0, 0.3, 0.3, 0.3, 0.3, 0.3, 0.25] as const;

export const DJENNE_TRACK: CameraTrack = { keys: KEYS, hold: HOLD };
