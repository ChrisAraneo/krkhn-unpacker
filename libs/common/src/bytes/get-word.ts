import { BYTE_BITS } from './consts';
import { getByte } from './get-byte';

export const getWord = (data: Uint8Array, offset: number): number =>
  getByte(data, offset) | (getByte(data, offset + 1) << BYTE_BITS);
