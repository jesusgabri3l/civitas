import type { Stage, StageHost } from '../../../engine/stage/Stage';
import { createMonumentStage } from '../../../engine/stages/shared/monument';
import { EXPLORE, FORBIDDEN_ENV, FORBIDDEN_TRACK, finalStateFor, REST, SEED, stateFor, WARM_UP, type ForbiddenState } from './forbiddenCityConfig';
import { ForbiddenCity } from './ForbiddenCity';

/** Forbidden City: the painted maquette of the Hall of Supreme Harmony and its story (see `forbiddenCityConfig.ts` and src/cities/forbidden-city/story.ts). */
export function createStage(host: StageHost): Stage {
  return createMonumentStage<ForbiddenState>(host, {
    id: 'forbidden-city',
    env: FORBIDDEN_ENV,
    track: FORBIDDEN_TRACK,
    seed: SEED,
    createModel: () => ForbiddenCity.create(),
    rest: REST,
    warmUp: WARM_UP,
    stateFor,
    finalStateFor,
    explore: EXPLORE,
  });
}
