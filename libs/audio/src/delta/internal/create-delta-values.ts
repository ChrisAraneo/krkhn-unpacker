import { map, range } from 'lodash-es';
import { match } from 'ts-pattern';
import { NEGATIVE_BASE, TABLE_SIZE } from '../consts';

export const createDeltaValues = (magnitudes: readonly number[]): number[] =>
  map(range(TABLE_SIZE), (index) =>
    match(index < NEGATIVE_BASE)
      .with(true, () => magnitudes[index] ?? 0)
      .otherwise(() => -(magnitudes[index - NEGATIVE_BASE] ?? 0) - 1),
  );
