import { describe, expect, it } from 'vitest';

import { isCellExplored } from './is-cell-explored';
import {
  REFERENCE_EXPLORED_X,
  REFERENCE_EXPLORED_Y,
  REFERENCE_PLAYER_INDEX,
  createReferenceWorld,
} from './internal/reference-world.testutil';

const WORLD = createReferenceWorld();

describe('isCellExplored', () => {
  it('should return true for an explored cell', () => {
    expect(
      isCellExplored(WORLD, REFERENCE_PLAYER_INDEX, REFERENCE_EXPLORED_X, REFERENCE_EXPLORED_Y),
    ).toBe(true);
  });

  it('should return false for the cell in the next row', () => {
    expect(
      isCellExplored(WORLD, REFERENCE_PLAYER_INDEX, REFERENCE_EXPLORED_X, REFERENCE_EXPLORED_Y + 1),
    ).toBe(false);
  });

  it('should return false for the cell in the next column', () => {
    expect(
      isCellExplored(WORLD, REFERENCE_PLAYER_INDEX, REFERENCE_EXPLORED_X + 1, REFERENCE_EXPLORED_Y),
    ).toBe(false);
  });

  it('should return false for another player', () => {
    expect(isCellExplored(WORLD, 1, REFERENCE_EXPLORED_X, REFERENCE_EXPLORED_Y)).toBe(false);
  });
});
