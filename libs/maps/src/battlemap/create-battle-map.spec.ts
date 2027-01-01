import { size } from 'lodash-es';
import { describe, expect, it } from 'vitest';

import { TILE_OUTSIDE } from '../grid/consts';
import { BATTLE_MAP_CELL_COUNT } from './consts';
import { createBattleMap } from './create-battle-map';

describe('createBattleMap', () => {
  it('should return a full grid when there are too few tiles', () => {
    expect(size(createBattleMap([1, 2]).tiles)).toBe(BATTLE_MAP_CELL_COUNT);
  });

  it('should keep the given tiles at the start of the grid', () => {
    expect([createBattleMap([1, 2]).tiles[0], createBattleMap([1, 2]).tiles[1]]).toEqual([1, 2]);
  });

  it('should fill the missing tiles with TILE_OUTSIDE', () => {
    expect(createBattleMap([1]).tiles[1]).toBe(TILE_OUTSIDE);
  });

  it('should cut the grid when there are too many tiles', () => {
    expect(size(createBattleMap(new Array<number>(500).fill(0)).tiles)).toBe(BATTLE_MAP_CELL_COUNT);
  });
});
