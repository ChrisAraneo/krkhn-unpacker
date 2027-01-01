import { getByte } from '@krkhn/common';
import { TRAP_KNOWN_OFFSET, TRAP_KNOWN_STRIDE } from './consts';

export const isTrapKnown = (world: Uint8Array, player: number, x: number, y: number): boolean =>
  (getByte(world, TRAP_KNOWN_OFFSET + x * TRAP_KNOWN_STRIDE + y) & (1 << player)) !== 0;
