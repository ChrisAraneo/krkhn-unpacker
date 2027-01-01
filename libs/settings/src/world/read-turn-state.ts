import { getSignedDoubleWord } from '@krkhn/common';
import { CURRENT_PLAYER_OFFSET, VIEW_PLAYER_OFFSET } from './consts';
import type { TurnState } from './types/turn-state';

export const readTurnState = (world: Uint8Array): TurnState => ({
  currentPlayer: getSignedDoubleWord(world, CURRENT_PLAYER_OFFSET),
  viewPlayer: getSignedDoubleWord(world, VIEW_PLAYER_OFFSET),
});
