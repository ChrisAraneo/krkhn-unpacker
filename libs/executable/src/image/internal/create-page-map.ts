import { map, range } from 'lodash-es';
import { BYTE_BITS, getByte } from '@krkhn/common';
import { PAGE_MAP_ENTRY_SIZE } from '../consts';

export const createPageMap = (data: Uint8Array, mapAt: number, count: number): number[] =>
  map(
    range(count),
    (index) =>
      (getByte(data, mapAt + index * PAGE_MAP_ENTRY_SIZE) << (BYTE_BITS * 2)) |
      (getByte(data, mapAt + index * PAGE_MAP_ENTRY_SIZE + 1) << BYTE_BITS) |
      getByte(data, mapAt + index * PAGE_MAP_ENTRY_SIZE + 2),
  );
