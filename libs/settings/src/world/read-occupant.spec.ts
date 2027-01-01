import { describe, expect, it } from 'vitest';

import { readOccupant } from './read-occupant';
import {
  REFERENCE_CELL_X,
  REFERENCE_CELL_Y,
  REFERENCE_OCCUPANT,
  createReferenceWorld,
} from './internal/reference-world.testutil';

const WORLD = createReferenceWorld();

describe('readOccupant', () => {
  it('should return a building index with the building bit set', () => {
    expect(readOccupant(WORLD, REFERENCE_CELL_X, REFERENCE_CELL_Y)).toBe(REFERENCE_OCCUPANT);
  });

  it('should return 0 for an empty cell', () => {
    expect(readOccupant(WORLD, 0, 0)).toBe(0);
  });

  it('should return 0 when x and y are swapped', () => {
    expect(readOccupant(WORLD, REFERENCE_CELL_Y, REFERENCE_CELL_X)).toBe(0);
  });
});
