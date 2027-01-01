import { describe, expect, it } from 'vitest';

import { readWorldCell } from './read-world-cell';
import {
  REFERENCE_CELL,
  REFERENCE_CELL_X,
  REFERENCE_CELL_Y,
  createReferenceWorld,
} from './internal/reference-world.testutil';

const WORLD = createReferenceWorld();

describe('readWorldCell', () => {
  it('should read the three layers of a cell', () => {
    expect(readWorldCell(WORLD, REFERENCE_CELL_X, REFERENCE_CELL_Y)).toEqual(REFERENCE_CELL);
  });

  it('should return a different cell when x and y are swapped', () => {
    expect(readWorldCell(WORLD, REFERENCE_CELL_Y, REFERENCE_CELL_X).layers).toEqual([0, 0, 0]);
  });

  it('should return 0 for all layers when all bytes are 0', () => {
    expect(readWorldCell(new Uint8Array(0x8f29e), 0, 0).layers).toEqual([0, 0, 0]);
  });
});
