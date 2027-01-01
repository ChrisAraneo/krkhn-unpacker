import { filter, flatMap, map, size } from 'lodash-es';
import { pipe } from 'remeda';
import { match } from 'ts-pattern';
import { TARGET_32_FLAG } from '../fixups/consts';
import { TARGET_16_LIMIT } from './consts';
import type { ExecutableText } from './types/executable-text';
import type { PoolLayout } from './types/pool-layout';
import type { PoolProblem } from './types/pool-problem';
import type { TextPool } from './types/text-pool';

const NO_LIMIT = 0;

const toAliasProblems = (pool: TextPool): readonly PoolProblem[] =>
  match(pool.editable)
    .with(true, (): readonly PoolProblem[] => [])
    .otherwise((): readonly PoolProblem[] => [
      { kind: 'aliased', at: pool.at, needed: size(pool.aliases), limit: NO_LIMIT },
    ]);

const toOverflowProblems = (pool: TextPool, layout: PoolLayout): readonly PoolProblem[] =>
  match(layout.used > pool.size)
    .with(true, (): readonly PoolProblem[] => [
      { kind: 'overflow', at: pool.at, needed: layout.used, limit: pool.size },
    ])
    .otherwise((): readonly PoolProblem[] => []);

const toTargetProblems = (text: ExecutableText, layout: PoolLayout): readonly PoolProblem[] =>
  pipe((layout.offsets.get(text.at) ?? text.at) - text.at, (moved) =>
    map(
      filter(
        text.pointers,
        (pointer) =>
          (pointer.record.flags & TARGET_32_FLAG) !== TARGET_32_FLAG &&
          (pointer.record.target ?? 0) + moved >= TARGET_16_LIMIT,
      ),
      (pointer): PoolProblem => ({
        kind: 'target',
        at: text.at,
        needed: (pointer.record.target ?? 0) + moved,
        limit: TARGET_16_LIMIT,
      }),
    ),
  );

export const findPoolProblems = (pool: TextPool, layout: PoolLayout): readonly PoolProblem[] => [
  ...toAliasProblems(pool),
  ...toOverflowProblems(pool, layout),
  ...flatMap(pool.texts, (text) => toTargetProblems(text, layout)),
];
