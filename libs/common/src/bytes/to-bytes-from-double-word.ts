import { BYTE_BITS, BYTE_MASK } from './consts';

export const toBytesFromDoubleWord = (doubleWord: number): Uint8Array =>
  new Uint8Array([
    doubleWord & BYTE_MASK,
    (doubleWord >>> BYTE_BITS) & BYTE_MASK,
    (doubleWord >>> (BYTE_BITS * 2)) & BYTE_MASK,
    (doubleWord >>> (BYTE_BITS * 3)) & BYTE_MASK,
  ]);
