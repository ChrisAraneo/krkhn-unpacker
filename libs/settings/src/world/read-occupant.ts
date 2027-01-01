import { WORD_BYTES, getSignedWord } from '@krkhn/common';
import { OCCUPANCY_OFFSET, OCCUPANCY_STRIDE } from './consts';

export const readOccupant = (world: Uint8Array, x: number, y: number): number =>
  getSignedWord(world, OCCUPANCY_OFFSET + x * OCCUPANCY_STRIDE + y * WORD_BYTES);
