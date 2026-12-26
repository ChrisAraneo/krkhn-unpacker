import { BYTE_BITS } from './consts';
import { getByte } from './get-byte';

export const getDoubleWord = (data: Uint8Array, offset: number): number =>
  (getByte(data, offset) |
    (getByte(data, offset + 1) << BYTE_BITS) |
    (getByte(data, offset + 2) << (BYTE_BITS * 2)) |
    (getByte(data, offset + 3) << (BYTE_BITS * 3))) >>>
  0;
