import { getGridTile } from '../grid/get-grid-tile';
import { MAIN_MAP_STRIDE } from './consts';
import type { MainMap } from './types/main-map';

export const getMainMapTile = (mainMap: MainMap, layer: number, x: number, y: number): number =>
  getGridTile(mainMap.layers[layer] ?? [], MAIN_MAP_STRIDE, x, y);
