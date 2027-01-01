import { pipe } from 'remeda';
import { getDoubleWord, sliceBytes } from '@krkhn/common';
import { COUNT_SIZE, TABLE_HEAD_SIZE } from '../consts';
import { createNameList } from './create-name-list';
import type { NameTable } from './types/name-table';

export const readNameTable = (data: Uint8Array, offset: number): NameTable =>
  pipe(getDoubleWord(data, offset + COUNT_SIZE), (bytes) => ({
    names: createNameList(sliceBytes(data, offset + TABLE_HEAD_SIZE, bytes)),
    count: getDoubleWord(data, offset),
    end: offset + TABLE_HEAD_SIZE + bytes,
  }));
