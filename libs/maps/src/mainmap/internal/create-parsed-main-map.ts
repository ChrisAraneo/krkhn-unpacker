import { map, range } from 'lodash-es';
import { getByte, sliceBytes } from '@krkhn/common';
import { createTileGrid } from '../../grid/create-tile-grid';
import {
  MAIN_MAP_CELL_COUNT,
  MAIN_MAP_LAYER_COUNT,
  MAIN_MAP_LAYER_SIZE,
  MAIN_MAP_SEASON_OFFSET,
  MAIN_MAP_TRAPS_OFFSET,
} from '../consts';
import type { MainMap } from '../types/main-map';

export const createParsedMainMap = (data: Uint8Array): MainMap => ({
  layers: map(range(MAIN_MAP_LAYER_COUNT), (index) =>
    createTileGrid(data, index * MAIN_MAP_LAYER_SIZE, MAIN_MAP_CELL_COUNT),
  ),
  traps: sliceBytes(data, MAIN_MAP_TRAPS_OFFSET, MAIN_MAP_CELL_COUNT),
  season: getByte(data, MAIN_MAP_SEASON_OFFSET),
});
