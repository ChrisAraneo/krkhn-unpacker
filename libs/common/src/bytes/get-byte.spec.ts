import { describe, expect, it } from 'vitest';

import { getByte } from './get-byte';

const BYTES = new Uint8Array([0x00, 0x7f, 0xff]);

describe('getByte', () => {
  it('should return the byte at the given offset', () => {
    expect(getByte(BYTES, 1)).toBe(0x7f);
  });

  it('should return 0xff when the byte has the max value', () => {
    expect(getByte(BYTES, 2)).toBe(0xff);
  });

  it('should return 0 when the offset is out of bounds', () => {
    expect(getByte(BYTES, 9)).toBe(0);
  });

  it('should return 0 when the input is an empty array', () => {
    expect(getByte(new Uint8Array([]), 0)).toBe(0);
  });
});
