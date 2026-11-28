import type { Stage, StageHost } from '../../../engine/stage/Stage';
import { createMonumentStage } from '../../../engine/stages/shared/monument';
import { ChristRedeemer } from './ChristRedeemer';
import { EXPLORE, finalStateFor, REST, RIO_ENV, RIO_TRACK, SEED, stateFor, WARM_UP, type ChristState } from './rioConfig';

/** Rio de Janeiro: the Christ the Redeemer maquette and its story (see `rioConfig.ts` and src/cities/rio-de-janeiro/story.ts). */
export function createStage(host: StageHost): Stage {
  return createMonumentStage<ChristState>(host, {
    id: 'rio-de-janeiro',
    env: RIO_ENV,
    track: RIO_TRACK,
    seed: SEED,
    createModel: () => ChristRedeemer.create(),
    rest: REST,
    warmUp: WARM_UP,
    stateFor,
    finalStateFor,
    explore: EXPLORE,
  });
}
