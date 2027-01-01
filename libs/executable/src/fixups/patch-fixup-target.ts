import { match } from 'ts-pattern';
import { patchBytes, toBytesFromDoubleWord, toBytesFromWord } from '@krkhn/common';
import { TARGET_16_LIMIT, TARGET_32_FLAG } from './consts';
import type { FixupRecord } from './types/fixup-record';

const toPatched = (data: Uint8Array, record: FixupRecord, target: number): Uint8Array | undefined =>
  match((record.flags & TARGET_32_FLAG) === TARGET_32_FLAG)
    .with(true, (): Uint8Array | undefined =>
      patchBytes(data, record.targetAt ?? 0, toBytesFromDoubleWord(target)),
    )
    .otherwise(() =>
      match(target >= 0 && target < TARGET_16_LIMIT)
        .with(true, (): Uint8Array | undefined =>
          patchBytes(data, record.targetAt ?? 0, toBytesFromWord(target)),
        )
        .otherwise(() => undefined),
    );

export const patchFixupTarget = (
  data: Uint8Array,
  record: FixupRecord,
  target: number,
): Uint8Array | undefined =>
  match(record.targetAt)
    .with(undefined, (): Uint8Array | undefined => undefined)
    .otherwise(() => toPatched(data, record, target));
