import type { Stage, StageHost } from '../../../engine/stage/Stage';
import { createMonumentStage } from '../../../engine/stages/shared/monument';
import { EXPLORE, finalStateFor, REST, SEED, stateFor, TAJ_ENV, TAJ_TRACK, WARM_UP, type TajState } from './tajMahalConfig';
import { TajMahal } from './TajMahal';

/** Taj Mahal: the marble maquette and its story (see `tajMahalConfig.ts` and src/cities/taj-mahal/story.ts). */
export function createStage(host: StageHost): Stage {
  return createMonumentStage<TajState>(host, {
    id: 'taj-mahal',
    env: TAJ_ENV,
    track: TAJ_TRACK,
    seed: SEED,
    createModel: () => TajMahal.create(),
    rest: REST,
    warmUp: WARM_UP,
    stateFor,
    finalStateFor,
    explore: EXPLORE,
  });
}
