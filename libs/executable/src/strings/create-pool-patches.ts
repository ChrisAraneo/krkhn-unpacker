import { flatMap } from 'lodash-es';
import { pipe } from 'remeda';
import { match } from 'ts-pattern';
import { toBytesFromDoubleWord, toBytesFromWord } from '@krkhn/common';
import { TARGET_32_FLAG } from '../fixups/consts';
import type { BytePatch } from '@krkhn/common';
import type { ExecutableText } from './types/executable-text';
import type { FixupRecord } from '../fixups/types/fixup-record';
import type { PoolLayout } from './types/pool-layout';
import type { TextPool } from './types/text-pool';

const toTargetBytes = (record: FixupRecord, target: number): Uint8Array =>
  match((record.flags & TARGET_32_FLAG) === TARGET_32_FLAG)
    .with(true, () => toBytesFromDoubleWord(target))
    .otherwise(() => toBytesFromWord(target));

const toPointerPatches = (record: FixupRecord, at: number, target: number): readonly BytePatch[] =>
  match(record.targetAt)
    .with(undefined, (): readonly BytePatch[] => [])
    .otherwise((targetAt): readonly BytePatch[] => [
      { at, bytes: toBytesFromDoubleWord(target) },
      { at: targetAt, bytes: toTargetBytes(record, target) },
    ]);

const toTextPatches = (text: ExecutableText, layout: PoolLayout): readonly BytePatch[] =>
  pipe((layout.offsets.get(text.at) ?? text.at) - text.at, (moved) =>
    match(moved)
      .with(0, (): readonly BytePatch[] => [])
      .otherwise(() =>
        flatMap(text.pointers, (pointer) =>
          toPointerPatches(pointer.record, pointer.at, (pointer.record.target ?? 0) + moved),
        ),
      ),
  );

export const createPoolPatches = (pool: TextPool, layout: PoolLayout): readonly BytePatch[] => [
  { at: layout.at, bytes: layout.bytes },
  ...flatMap(pool.texts, (text) => toTextPatches(text, layout)),
];
