import { size } from 'lodash-es';
import { describe, expect, it } from 'vitest';

import { TILE_OUTSIDE } from './consts';
import { createSizedGrid } from './create-sized-grid';

describe('createSizedGrid', () => {
  it('should not change a grid that has the right size', () => {
    expect(createSizedGrid([1, 2, 3], 3)).toEqual([1, 2, 3]);
  });

  it('should cut a grid that has too many cells', () => {
    expect(createSizedGrid([1, 2, 3, 4], 2)).toEqual([1, 2]);
  });

  it('should fill a short grid with TILE_OUTSIDE', () => {
    expect(createSizedGrid([1], 3)).toEqual([1, TILE_OUTSIDE, TILE_OUTSIDE]);
  });

  it('should return only TILE_OUTSIDE cells when the grid is empty', () => {
    expect(createSizedGrid([], 2)).toEqual([TILE_OUTSIDE, TILE_OUTSIDE]);
  });

  it('should return an empty array when the count is 0', () => {
    expect(size(createSizedGrid([1, 2], 0))).toBe(0);
  });
});
