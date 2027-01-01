import { describe, expect, it } from 'vitest';

import { isTrapKnown } from './is-trap-known';
import {
  REFERENCE_CELL_X,
  REFERENCE_CELL_Y,
  REFERENCE_TRAP_PLAYER,
  createReferenceWorld,
} from './internal/reference-world.testutil';

const WORLD = createReferenceWorld();

describe('isTrapKnown', () => {
  it('should return true when the player knows the trap', () => {
    expect(isTrapKnown(WORLD, REFERENCE_TRAP_PLAYER, REFERENCE_CELL_X, REFERENCE_CELL_Y)).toBe(
      true,
    );
  });

  it('should return false when the player does not know the trap', () => {
    expect(isTrapKnown(WORLD, 0, REFERENCE_CELL_X, REFERENCE_CELL_Y)).toBe(false);
  });

  it('should return false for a cell without a trap', () => {
    expect(isTrapKnown(WORLD, REFERENCE_TRAP_PLAYER, 0, 0)).toBe(false);
  });
});
