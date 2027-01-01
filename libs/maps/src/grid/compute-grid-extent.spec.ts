import { describe, expect, it } from 'vitest';

import { computeGridExtent } from './compute-grid-extent';
import {
  REFERENCE_LIMIT,
  REFERENCE_STRIDE,
  createReferenceGrid,
} from './internal/reference-grid.testutil';
import type { GridExtent } from './types/grid-extent';

const toExtent = (outside: readonly number[]): GridExtent =>
  computeGridExtent(createReferenceGrid(outside), REFERENCE_STRIDE, REFERENCE_LIMIT);

describe('computeGridExtent', () => {
  it('should return the limit when no cell is TILE_OUTSIDE', () => {
    expect(toExtent([])).toEqual({ width: 4, height: 4 });
  });

  it('should read the width from the first row', () => {
    expect(toExtent([8]).width).toBe(2);
  });

  it('should read the height from the first column', () => {
    expect(toExtent([3]).height).toBe(3);
  });

  it('should return width 0 and height 0 when the first cell is TILE_OUTSIDE', () => {
    expect(toExtent([0])).toEqual({ width: 0, height: 0 });
  });

  it('should ignore a TILE_OUTSIDE cell that is not in the first row or column', () => {
    expect(toExtent([5])).toEqual({ width: 4, height: 4 });
  });
});
