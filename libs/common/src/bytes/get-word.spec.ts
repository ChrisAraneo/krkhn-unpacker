import { describe, expect, it } from 'vitest';

import { getWord } from './get-word';

const BYTES = new Uint8Array([0x08, 0x03, 0x23, 0xb1]);

describe('getWord', () => {
  it('should read a little-endian number', () => {
    expect(getWord(BYTES, 0)).toBe(0x0308);
  });

  it('should return a positive number when the highest bit is set', () => {
    expect(getWord(BYTES, 2)).toBe(0xb123);
  });

  it('should use 0 for bytes past the end', () => {
    expect(getWord(BYTES, 3)).toBe(0xb1);
  });

  it('should return 0 when the byte array is empty', () => {
    expect(getWord(new Uint8Array([]), 0)).toBe(0);
  });
});
