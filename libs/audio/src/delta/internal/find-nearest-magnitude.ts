import { sortedIndex } from 'lodash-es';
import { pipe } from 'remeda';
import { match } from 'ts-pattern';
import { MAGNITUDE_COUNT } from '../consts';
import { DELTA_MAGNITUDES } from './delta-magnitudes';
import { toCloserIndex } from './to-closer-index';

const LAST_INDEX = MAGNITUDE_COUNT - 1;

export const findNearestMagnitude = (target: number): number =>
  pipe(sortedIndex(DELTA_MAGNITUDES, target), (at) =>
    match(at)
      .with(0, () => 0)
      .when(
        (found) => found > LAST_INDEX,
        () => LAST_INDEX,
      )
      .otherwise((found) => toCloserIndex(target, found)),
  );
