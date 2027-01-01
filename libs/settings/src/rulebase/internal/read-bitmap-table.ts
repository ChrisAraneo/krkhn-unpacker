import { range, reduce } from 'lodash-es';
import { pipe } from 'remeda';
import { getByte, getDoubleWord, sliceBytes } from '@krkhn/common';
import { COUNT_SIZE, TABLE_HEAD_SIZE } from '../consts';
import type { BitmapScan } from './types/bitmap-scan';
import type { BitmapTable } from './types/bitmap-table';

const toScan = (data: Uint8Array, offset: number, count: number): BitmapScan =>
  reduce(
    range(count),
    (scan: BitmapScan) =>
      pipe(getByte(data, scan.at), (length) => ({
        at: scan.at + 1 + length,
        found: [...scan.found, sliceBytes(data, scan.at + 1, length)],
      })),
    { at: offset, found: [] },
  );

export const readBitmapTable = (data: Uint8Array, offset: number): BitmapTable =>
  pipe(getDoubleWord(data, offset + COUNT_SIZE), (bytes) => ({
    bitmaps: toScan(data, offset + TABLE_HEAD_SIZE, getDoubleWord(data, offset)).found,
    end: offset + TABLE_HEAD_SIZE + bytes,
  }));
