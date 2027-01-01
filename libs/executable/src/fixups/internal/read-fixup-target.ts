import { pipe } from 'remeda';
import { match } from 'ts-pattern';
import { DOUBLE_WORD_BYTES, WORD_BYTES, getDoubleWord, getWord } from '@krkhn/common';
import { SOURCE_TYPE_MASK, SOURCE_TYPE_SELECTOR, TARGET_32_FLAG } from '../consts';
import type { FixupTarget } from '../types/fixup-target';

const toTarget = (data: Uint8Array, at: number, flags: number): FixupTarget =>
  match((flags & TARGET_32_FLAG) === TARGET_32_FLAG)
    .with(true, (): FixupTarget => ({
      value: getDoubleWord(data, at),
      at,
      end: at + DOUBLE_WORD_BYTES,
    }))
    .otherwise((): FixupTarget => ({
      value: getWord(data, at),
      at,
      end: at + WORD_BYTES,
    }));

export const readFixupTarget = (
  data: Uint8Array,
  at: number,
  type: number,
  flags: number,
): FixupTarget =>
  pipe((type & SOURCE_TYPE_MASK) === SOURCE_TYPE_SELECTOR, (isSelector) =>
    match(isSelector)
      .with(true, (): FixupTarget => ({ value: undefined, at: undefined, end: at }))
      .otherwise(() => toTarget(data, at, flags)),
  );
