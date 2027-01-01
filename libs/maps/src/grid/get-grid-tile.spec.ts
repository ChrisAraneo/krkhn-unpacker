import { describe, expect, it } from 'vitest';

import { TILE_OUTSIDE } from './consts';
import { getGridTile } from './get-grid-tile';
import { REFERENCE_STRIDE, createReferenceGrid } from './internal/reference-grid.testutil';

const GRID = createReferenceGrid([]);

describe('getGridTile', () => {
  it('should return the first cell of the grid', () => {
    expect(getGridTile(GRID, REFERENCE_STRIDE, 0, 0)).toBe(0);
  });

  it('should return the cell at x * stride + y', () => {
    expect([
      getGridTile(GRID, REFERENCE_STRIDE, 1, 0),
      getGridTile(GRID, REFERENCE_STRIDE, 0, 1),
    ]).toEqual([4, 1]);
  });

  it('should return the last cell of the grid', () => {
    expect(getGridTile(GRID, REFERENCE_STRIDE, 3, 3)).toBe(15);
  });

  it('should return TILE_OUTSIDE when the cell is past the end', () => {
    expect(getGridTile(GRID, REFERENCE_STRIDE, 4, 0)).toBe(TILE_OUTSIDE);
  });

  it('should return TILE_OUTSIDE when x is negative', () => {
    expect(getGridTile(GRID, REFERENCE_STRIDE, -1, 0)).toBe(TILE_OUTSIDE);
  });
});
