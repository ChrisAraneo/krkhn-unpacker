import { computeGridExtent } from '../grid/compute-grid-extent';
import { BATTLE_MAP_LIMIT, BATTLE_MAP_STRIDE } from './consts';
import type { GridExtent } from '../grid/types/grid-extent';
import type { BattleMap } from './types/battle-map';

export const computeBattleMapExtent = (battleMap: BattleMap): GridExtent =>
  computeGridExtent(battleMap.tiles, BATTLE_MAP_STRIDE, BATTLE_MAP_LIMIT);
