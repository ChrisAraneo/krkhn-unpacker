import { flatMap } from 'lodash-es';
import { BYTE_BITS, BYTE_MASK } from '@krkhn/common';
import type { TileGrid } from './types/tile-grid';

export const createGridBytes = (grid: TileGrid): Uint8Array =>
  new Uint8Array(flatMap(grid, (tile) => [tile & BYTE_MASK, (tile >>> BYTE_BITS) & BYTE_MASK]));
