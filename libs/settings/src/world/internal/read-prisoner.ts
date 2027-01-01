import { getByte, getSignedByte, getSignedWord } from '@krkhn/common';
import {
  PRISONER_OWNER_OFFSET,
  PRISONER_TYPE_OFFSET,
  PRISONER_X_OFFSET,
  PRISONER_Y_OFFSET,
} from '../consts';
import type { Prisoner } from '../types/prisoner';

export const readPrisoner = (world: Uint8Array, offset: number): Prisoner => ({
  type: getSignedByte(world, offset + PRISONER_TYPE_OFFSET),
  owner: getByte(world, offset + PRISONER_OWNER_OFFSET),
  x: getSignedWord(world, offset + PRISONER_X_OFFSET),
  y: getSignedWord(world, offset + PRISONER_Y_OFFSET),
});
