import { describe, expect, it } from 'vitest';

import { getDoubleWord } from './get-double-word';

const BYTES = new Uint8Array([0x6c, 0x6c, 0x72, 0x73, 0xd0, 0x07, 0x00, 0x00]);

describe('getDoubleWord', () => {
  it('should return 4 bytes as a little-endian number', () => {
    expect(getDoubleWord(BYTES, 4)).toBe(0x07d0);
  });

  it('should return the archive magic number at offset 0', () => {
    expect(getDoubleWord(BYTES, 0)).toBe(0x73726c6c);
  });

  it('should return a positive number when the highest bit is 1', () => {
    expect(getDoubleWord(new Uint8Array([0x00, 0x00, 0x00, 0xff]), 0)).toBe(0xff000000);
  });

  it('should use 0 for bytes that are out of bounds', () => {
    expect(getDoubleWord(BYTES, 6)).toBe(0);
  });
});
