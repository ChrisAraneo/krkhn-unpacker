import { size } from 'lodash-es';
import { describe, expect, it } from 'vitest';

import { TILE_OUTSIDE } from '../grid/consts';
import { MAIN_MAP_CELL_COUNT, MAIN_MAP_LAYER_COUNT, SEASON_WINTER } from './consts';
import { createMainMap } from './create-main-map';

const MAP = createMainMap([[1, 2]], new Uint8Array([3]), SEASON_WINTER);

describe('createMainMap', () => {
  it('should return three layers when only one layer is given', () => {
    expect(size(MAP.layers)).toBe(MAIN_MAP_LAYER_COUNT);
  });

  it('should fill a short layer to the full number of cells', () => {
    expect(size(MAP.layers[0] ?? [])).toBe(MAIN_MAP_CELL_COUNT);
  });

  it('should keep the given tiles at the start of the layer', () => {
    expect([MAP.layers[0]?.[0], MAP.layers[0]?.[1], MAP.layers[0]?.[2]]).toEqual([
      1,
      2,
      TILE_OUTSIDE,
    ]);
  });

  it('should fill a missing layer with TILE_OUTSIDE', () => {
    expect(MAP.layers[2]?.[0]).toBe(TILE_OUTSIDE);
  });

  it('should fill the missing traps with 0', () => {
    expect([size(MAP.traps), MAP.traps[0], MAP.traps[1]]).toEqual([MAIN_MAP_CELL_COUNT, 3, 0]);
  });

  it('should return the given season', () => {
    expect(MAP.season).toBe(SEASON_WINTER);
  });

  it('should keep only the low byte when the season is too large', () => {
    expect(createMainMap([], new Uint8Array(), 0x102).season).toBe(2);
  });

  it('should cut a layer that has too many cells', () => {
    expect(
      size(
        createMainMap([new Array<number>(MAIN_MAP_CELL_COUNT + 10).fill(0)], new Uint8Array(), 0)
          .layers[0] ?? [],
      ),
    ).toBe(MAIN_MAP_CELL_COUNT);
  });
});
