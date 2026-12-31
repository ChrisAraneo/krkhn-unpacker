import { BYTE_BITS } from './consts';

const BYTE_SHIFT = 32 - BYTE_BITS;

export const toSignedByte = (byte: number): number => (byte << BYTE_SHIFT) >> BYTE_SHIFT;
