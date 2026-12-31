import { BYTE_BITS, BYTE_MASK } from './consts';

export const toBytesFromWord = (word: number): Uint8Array =>
  new Uint8Array([word & BYTE_MASK, (word >>> BYTE_BITS) & BYTE_MASK]);
