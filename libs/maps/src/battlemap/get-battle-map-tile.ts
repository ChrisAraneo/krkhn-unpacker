import { getGridTile } from '../grid/get-grid-tile';
import { BATTLE_MAP_STRIDE } from './consts';
import type { BattleMap } from './types/battle-map';

export const getBattleMapTile = (battleMap: BattleMap, x: number, y: number): number =>
  getGridTile(battleMap.tiles, BATTLE_MAP_STRIDE, x, y);
