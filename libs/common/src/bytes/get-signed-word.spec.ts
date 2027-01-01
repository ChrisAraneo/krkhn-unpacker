import { describe, expect, it } from 'vitest';

import { getSignedWord } from './get-signed-word';

describe('getSignedWord', () => {
  it('should read a positive number', () => {
    expect(getSignedWord(new Uint8Array([0x93, 0x01]), 0)).toBe(403);
  });

  it('should return -1 when all bits are set', () => {
    expect(getSignedWord(new Uint8Array([0xff, 0xff]), 0)).toBe(-1);
  });

  it('should return 0 when the byte array is empty', () => {
    expect(getSignedWord(new Uint8Array([]), 0)).toBe(0);
  });
});
