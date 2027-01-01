import { computeGridExtent } from '../grid/compute-grid-extent';
import { MAIN_MAP_LIMIT, MAIN_MAP_STRIDE } from './consts';
import type { GridExtent } from '../grid/types/grid-extent';
import type { MainMap } from './types/main-map';

export const computeMainMapExtent = (mainMap: MainMap): GridExtent =>
  computeGridExtent(mainMap.layers[0] ?? [], MAIN_MAP_STRIDE, MAIN_MAP_LIMIT);
