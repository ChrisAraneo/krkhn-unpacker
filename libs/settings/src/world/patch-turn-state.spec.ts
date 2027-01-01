import { describe, expect, it } from 'vitest';

import { matchBytes } from '@krkhn/common';
import { patchTurnState } from './patch-turn-state';
import { readTurnState } from './read-turn-state';
import { createReferenceWorld } from './internal/reference-world.testutil';

const WORLD = createReferenceWorld();

describe('patchTurnState', () => {
  it('should not change the world when the state is not changed', () => {
    expect(matchBytes(patchTurnState(WORLD, readTurnState(WORLD)), WORLD)).toBe(true);
  });

  it('should write the current player and the view player', () => {
    expect(readTurnState(patchTurnState(WORLD, { currentPlayer: 3, viewPlayer: 2 }))).toEqual({
      currentPlayer: 3,
      viewPlayer: 2,
    });
  });
});
