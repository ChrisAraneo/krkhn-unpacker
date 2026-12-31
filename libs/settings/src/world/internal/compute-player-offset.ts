import { PLAYERS_OFFSET, PLAYER_SIZE } from '../consts';

export const computePlayerOffset = (player: number): number =>
  PLAYERS_OFFSET + player * PLAYER_SIZE;
