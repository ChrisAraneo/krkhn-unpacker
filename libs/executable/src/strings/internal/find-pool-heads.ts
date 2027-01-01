import { filter, map, sortBy } from 'lodash-es';
import { pipe } from 'remeda';
import { TERMINATOR_SIZE } from '../consts';
import type { TextIndex } from '../types/text-index';

const toEnds = (sizes: ReadonlyMap<number, number>): ReadonlySet<number> =>
  new Set(map([...sizes.keys()], (at) => at + (sizes.get(at) ?? 0) + TERMINATOR_SIZE));

export const findPoolHeads = (index: TextIndex): readonly number[] =>
  pipe(toEnds(index.sizes), (ends) =>
    sortBy(filter([...index.sizes.keys()], (at) => !ends.has(at) && !index.interior.has(at))),
  );
