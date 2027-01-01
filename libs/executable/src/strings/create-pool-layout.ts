import { pipe } from 'remeda';
import { match } from 'ts-pattern';
import { createLayout } from './internal/create-layout';
import { createLayoutEntries } from './internal/create-layout-entries';
import type { PoolLayout } from './types/pool-layout';
import type { TextPool } from './types/text-pool';

export const createPoolLayout = (
  data: Uint8Array,
  pool: TextPool,
  edits: ReadonlyMap<number, string>,
): PoolLayout =>
  pipe(createLayoutEntries(data, pool, edits), (entries) =>
    pipe(createLayout(pool, entries, false), (plain) =>
      match(plain.used <= pool.size)
        .with(true, () => plain)
        .otherwise(() => createLayout(pool, entries, true)),
    ),
  );
