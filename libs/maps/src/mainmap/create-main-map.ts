import { map, range } from 'lodash-es';
import { BYTE_MASK, createSizedBytes } from '@krkhn/common';
import { createSizedGrid } from '../grid/create-sized-grid';
import { MAIN_MAP_CELL_COUNT, MAIN_MAP_LAYER_COUNT } from './consts';
import type { MainMap } from './types/main-map';
import type { TileGrid } from '../grid/types/tile-grid';

export const createMainMap = (
  layers: readonly TileGrid[],
  traps: Uint8Array,
  season: number,
): MainMap => ({
  layers: map(range(MAIN_MAP_LAYER_COUNT), (index) =>
    createSizedGrid(layers[index] ?? [], MAIN_MAP_CELL_COUNT),
  ),
  traps: createSizedBytes(traps, MAIN_MAP_CELL_COUNT),
  season: season & BYTE_MASK,
});
