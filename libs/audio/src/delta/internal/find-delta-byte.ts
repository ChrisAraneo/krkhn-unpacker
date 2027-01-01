import { pipe } from 'remeda';
import { match } from 'ts-pattern';
import { NEGATIVE_BASE } from '../consts';
import { computeLeakedState } from './compute-leaked-state';
import { findNearestMagnitude } from './find-nearest-magnitude';

export const findDeltaByte = (state: number, want: number): number =>
  pipe(want - computeLeakedState(state), (delta) =>
    match(delta >= 0)
      .with(true, () => findNearestMagnitude(delta))
      .otherwise(() => NEGATIVE_BASE + findNearestMagnitude(-delta - 1)),
  );
