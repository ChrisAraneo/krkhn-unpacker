import { match } from 'ts-pattern';
import { WORD_BYTES, getByte, getWord } from '@krkhn/common';
import { OBJECT_16_FLAG } from '../consts';
import type { FixupObject } from '../types/fixup-object';

const BYTE_SIZE = 1;

export const readFixupObject = (data: Uint8Array, at: number, flags: number): FixupObject =>
  match((flags & OBJECT_16_FLAG) === OBJECT_16_FLAG)
    .with(true, (): FixupObject => ({
      value: getWord(data, at),
      at: at + WORD_BYTES,
    }))
    .otherwise((): FixupObject => ({
      value: getByte(data, at),
      at: at + BYTE_SIZE,
    }));
