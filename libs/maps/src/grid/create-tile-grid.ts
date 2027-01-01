import { map, range } from 'lodash-es';
import { WORD_BYTES, getWord } from '@krkhn/common';
import type { TileGrid } from './types/tile-grid';

export const createTileGrid = (data: Uint8Array, offset: number, count: number): TileGrid =>
  map(range(count), (index) => getWord(data, offset + index * WORD_BYTES));
