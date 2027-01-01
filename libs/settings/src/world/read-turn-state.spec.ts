import { describe, expect, it } from 'vitest';

import { readTurnState } from './read-turn-state';
import { REFERENCE_TURN, createReferenceWorld } from './internal/reference-world.testutil';

describe('readTurnState', () => {
  it('should read the current player and the view player', () => {
    expect(readTurnState(createReferenceWorld())).toEqual(REFERENCE_TURN);
  });

  it('should return 0 for both players when all bytes are 0', () => {
    expect(readTurnState(new Uint8Array(0x8f29e))).toEqual({ currentPlayer: 0, viewPlayer: 0 });
  });
});
