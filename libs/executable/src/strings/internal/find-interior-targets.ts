import { max, reduce, sortBy } from 'lodash-es';
import { pipe } from 'remeda';
import { match } from 'ts-pattern';
import type { InteriorScan } from '../types/interior-scan';

const EMPTY: InteriorScan = { reach: 0, interior: [] };

export const findInteriorTargets = (sizes: ReadonlyMap<number, number>): ReadonlySet<number> =>
  pipe(sortBy([...sizes.keys()]), (starts) =>
    pipe(
      reduce(
        starts,
        (scan, at): InteriorScan => ({
          reach: max([scan.reach, at + (sizes.get(at) ?? 0)]) ?? 0,
          interior: match(at < scan.reach)
            .with(true, (): readonly number[] => [...scan.interior, at])
            .otherwise(() => scan.interior),
        }),
        EMPTY,
      ),
      (scan) => new Set(scan.interior),
    ),
  );
