import { createJoinedBytes, patchBytes, toBytesFromDoubleWord } from '@krkhn/common';
import { CURRENT_PLAYER_OFFSET } from './consts';
import type { TurnState } from './types/turn-state';

export const patchTurnState = (world: Uint8Array, state: TurnState): Uint8Array =>
  patchBytes(
    world,
    CURRENT_PLAYER_OFFSET,
    createJoinedBytes([
      toBytesFromDoubleWord(state.currentPlayer),
      toBytesFromDoubleWord(state.viewPlayer),
    ]),
  );
