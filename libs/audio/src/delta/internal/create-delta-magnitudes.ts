import { last, range, reduce } from 'lodash-es';
import { match } from 'ts-pattern';
import { MAGNITUDE_BIAS, MAGNITUDE_FACTOR, MAGNITUDE_LIMIT, MAGNITUDE_START } from '../consts';

export const createDeltaMagnitudes = (): number[] =>
  reduce(
    range(MAGNITUDE_LIMIT),
    (found: number[], value) =>
      match(
        value - Math.trunc(value * MAGNITUDE_FACTOR + MAGNITUDE_BIAS) >
          (last(found) ?? MAGNITUDE_START),
      )
        .with(true, () => [...found, value])
        .otherwise(() => found),
    [],
  );
