import { createGridBytes } from '../grid/create-grid-bytes';
import { createBattleMap } from './create-battle-map';
import type { BattleMap } from './types/battle-map';

export const serializeBattleMap = (battleMap: BattleMap): Uint8Array =>
  createGridBytes(createBattleMap(battleMap.tiles).tiles);
