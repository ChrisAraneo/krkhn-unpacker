import { describe, expect, it } from 'vitest';

import { getSignedByte } from './get-signed-byte';

describe('getSignedByte', () => {
  it('should return a positive number for a byte below 128', () => {
    expect(getSignedByte(new Uint8Array([8]), 0)).toBe(8);
  });

  it('should return a negative number for a byte above 127', () => {
    expect(getSignedByte(new Uint8Array([0, 0xc0]), 1)).toBe(-64);
  });

  it('should return 0 when the offset is past the end', () => {
    expect(getSignedByte(new Uint8Array([1]), 4)).toBe(0);
  });
});
