import type { Stage, StageHost } from '../../../engine/stage/Stage';
import { createMonumentStage } from '../../../engine/stages/shared/monument';
import { DJENNE_ENV, DJENNE_TRACK, EXPLORE, finalStateFor, REST, SEED, stateFor, WARM_UP, type DjenneState } from './djenneConfig';
import { GreatMosque } from './GreatMosque';

/** Djenné: the Great Mosque maquette and its story (see `djenneConfig.ts` and src/cities/djenne/story.ts). */
export function createStage(host: StageHost): Stage {
  return createMonumentStage<DjenneState>(host, {
    id: 'djenne',
    env: DJENNE_ENV,
    track: DJENNE_TRACK,
    seed: SEED,
    createModel: () => GreatMosque.create(),
    rest: REST,
    warmUp: WARM_UP,
    stateFor,
    finalStateFor,
    explore: EXPLORE,
  });
}
