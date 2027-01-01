import { getByte } from '@krkhn/common';
import {
  PLAYERS_OFFSET,
  PLAYER_SIZE,
  PLAYER_VISIBLE_OFFSET,
  PLAYER_VISIBLE_STRIDE,
} from './consts';

const BIT_MASK = 7;
const BYTE_SHIFT = 3;

export const isCellExplored = (world: Uint8Array, player: number, x: number, y: number): boolean =>
  (getByte(
    world,
    PLAYERS_OFFSET +
      player * PLAYER_SIZE +
      PLAYER_VISIBLE_OFFSET +
      x * PLAYER_VISIBLE_STRIDE +
      (y >> BYTE_SHIFT),
  ) &
    (1 << (y & BIT_MASK))) !==
  0;
