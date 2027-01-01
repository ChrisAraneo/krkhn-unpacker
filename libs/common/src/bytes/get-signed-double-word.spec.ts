import { describe, expect, it } from 'vitest';

import { getSignedDoubleWord } from './get-signed-double-word';

describe('getSignedDoubleWord', () => {
  it('should read a positive number', () => {
    expect(getSignedDoubleWord(new Uint8Array([0x13, 0x05, 0x00, 0x00]), 0)).toBe(1299);
  });

  it('should return -1 when all bits are set', () => {
    expect(getSignedDoubleWord(new Uint8Array([0xff, 0xff, 0xff, 0xff]), 0)).toBe(-1);
  });

  it('should return 0 when the byte array is empty', () => {
    expect(getSignedDoubleWord(new Uint8Array([]), 0)).toBe(0);
  });
});
