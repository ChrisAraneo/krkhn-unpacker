import { getByte } from '@krkhn/common';
import { MAIN_MAP_STRIDE } from './consts';
import type { MainMap } from './types/main-map';

export const getMainMapTrap = (mainMap: MainMap, x: number, y: number): number =>
  getByte(mainMap.traps, x * MAIN_MAP_STRIDE + y);
