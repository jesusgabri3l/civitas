// States of the maquette of Christ the Redeemer. Pure (no imports), re-exported by `rioConfig.ts`.
// The chapters are in src/cities/rio-de-janeiro/story.ts (same order); the table of values is docs/briefs/christ-the-redeemer.md §3.

/**
 * State of the maquette, each 0..1:
 * - `sketch` the drawing of 1923 (0) becoming the open-armed outline (1); `sketchFade` its opacity.
 * - `pieces` head and hands (plaster, life size) arrive in chunks and join at the foot of the pedestal; `hands` they rise to their place on the figure
 *   (1 = in place; brief: they rise when the fill reaches their height, so it is its own number and Explore can show them without the body).
 * - `frame` the four pillars and 12 levels rise; `body` the concrete fills the figure from the bottom; `mosaic` the soapstone strips cover it.
 * - `heart` pulse of the Sacred Heart; `strike` 0 intact, 0.15 fingertips fall, 0.45 tiles replaced, 1 mended; `bolt` the single flash; `rods` lightning rods drawn.
 * - `cloud` density of the clouds at the foot of the pedestal.
 * - `figure` the statue (body, head and hands, rods) is on show: 1 in the prologue and from the build on, 0 in chapters 1 and 2. It is the only thing that
 *   makes the figure leave: when it drops the figure is gone at once (the model hides it above 0.98), never emptied backward through the states of the build.
 */
export interface ChristState extends Record<string, number> {
  sketch: number;
  sketchFade: number;
  pieces: number;
  hands: number;
  frame: number;
  body: number;
  mosaic: number;
  heart: number;
  strike: number;
  bolt: number;
  rods: number;
  cloud: number;
  figure: number;
}

/** Today: statue complete with mosaic and lightning rods, frame hidden inside, clouds dense. */
export const REST: ChristState = { sketch: 0, sketchFade: 0, pieces: 0, hands: 1, frame: 0, body: 1, mosaic: 1, heart: 0, strike: 1, bolt: 0, rods: 1, cloud: 0.6, figure: 1 };
/** Nothing built yet (chapters 1 and 2). */
const EMPTY: ChristState = { sketch: 1, sketchFade: 1, pieces: 0, hands: 0, frame: 0, body: 0, mosaic: 0, heart: 0, strike: 0, bolt: 0, rods: 0, cloud: 0.12, figure: 0 };
/** State the shaders are compiled in: every kind of piece and color on screen. */
export const WARM_UP: ChristState = { sketch: 0.5, sketchFade: 1, pieces: 0.5, hands: 0.5, frame: 0.5, body: 0.5, mosaic: 0.5, heart: 0.5, strike: 0.3, bolt: 0.5, rods: 0.5, cloud: 0.5, figure: 1 };

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));
const ease = (value: number) => {
  const t = clamp01(value);
  return t * t * (3 - 2 * t);
};
const span = (t: number, from: number, to: number) => ease((t - from) / (to - from));

/** The lightning bolt takes this share of `strike` (0..0.15): a single flash that rises and falls once. */
export const FLASH_SPAN = 0.22;

/** What the finished statue has (hands, body, mosaic, strike, rods in place) scaled by `share`: 1 = as today, 0 = as the empty chapters. */
const settled = (share: number) => ({ hands: share, body: share, mosaic: share, strike: share, rods: share });

/** One flash: it jumps up in the first 15 % and dies away fast (squared), so it reads as a spark and not as a line that stays. */
const flash = (x: number) => (x <= 0 || x >= 1 ? 0 : x < 0.15 ? x / 0.15 : (1 - (x - 0.15) / 0.85) ** 2);

/**
 * The maquette for each chapter (0 prologue, 1 design, 2 Paris, 3 build, 4 inauguration, 5 today, 6 explore) at progress `t`.
 * Every chapter starts where the previous one ends, except the jump from the prologue to the first design (the figure goes away), the same
 * resource as Athens, San Francisco and Giza.
 */
export function stateFor(chapter: number, t: number): ChristState {
  // Same rule as the other cities: a chapter plays while its text comes in (t = 0 when its top reaches 80% of the screen, t = 1 at the top)
  // and it is finished by t = 0.75, so the maquette shows what the text says when the text is complete and centered. The camera arrives at 0.7 (HOLD).
  switch (chapter) {
    case 0:
      return { ...REST };
    case 1:
      // The statue goes (the same jump as Athens and Giza), the drawing of 1923 appears with its globe and cross, and when the second paragraph (the globe and the cross) has been read it opens its arms. The text of this chapter is long: it is read complete and centered near t = 0.9, an exception to the 0.75 of the others.
      // The statue is taken apart from the top down (`figure`, 0 to 0.3) while the drawing is traced over it; only then do the other numbers settle to what
      // chapter 2 starts with (all invisible: the figure is gone), so nothing of the build shows and scrolling back up rebuilds it exactly.
      return { ...EMPTY, figure: 1 - span(t, 0, 0.3), ...settled(1 - span(t, 0.32, 0.6)), sketchFade: span(t, 0, 0.3), sketch: span(t, 0.65, 0.9) };
    case 2:
      return { ...EMPTY, sketchFade: 1 - span(t, 0.1, 0.7), pieces: span(t, 0.05, 0.7) };
    case 3:
      return {
        ...EMPTY,
        sketchFade: 0,
        pieces: 1,
        figure: 1,
        // The frame rises first and is retracted once the skin has closed over it (the fill passes the neck at t = 0.47).
        frame: span(t, 0.05, 0.3) * (1 - span(t, 0.47, 0.5)),
        body: span(t, 0.3, 0.5),
        // They rise when the fill reaches their height (body ~ 0.87).
        hands: span(t, 0.47, 0.55),
        mosaic: span(t, 0.5, 0.75),
        cloud: 0.3,
      };
    case 4:
      return { ...REST, sketch: 1, sketchFade: 0, pieces: 1, strike: 0, rods: 0, heart: Math.sin(Math.PI * span(t, 0.15, 0.75)), cloud: 0.3 };
    case 5: {
      // Linear on purpose: the flash, the fall of the fingertips and the tiles put back are read off `strike` (see `FLASH_SPAN`). It starts when the text that
      // describes it is on screen (t = 0.33) and everything ends by t = 0.9.
      const strike = clamp01((t - 0.33) / 0.57);
      return { ...REST, sketch: 1, pieces: 1, strike, bolt: flash(strike / FLASH_SPAN), rods: span(t, 0.76, 0.9), cloud: 0.3 + 0.3 * span(t, 0.3, 0.8) };
    }
    default:
      return { ...REST };
  }
}

/** With reduced motion each chapter shows the state it ends in; the bolt does not flash: a fixed, faint line stays. */
export const finalStateFor = (chapter: number): ChristState => (chapter === 5 ? { ...stateFor(5, 1), bolt: 0.22 } : stateFor(chapter, 1));

/** The views of Explore (ids of the buttons in story.ts). */
export const VIEWS = {
  today: { ...REST },
  '1923': { ...REST, sketch: 0, sketchFade: 1 },
  structure: { ...REST, body: 0, mosaic: 0, frame: 1, pieces: 1, hands: 1, rods: 0, cloud: 0.3 },
} satisfies Record<string, ChristState>;
