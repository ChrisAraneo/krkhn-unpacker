import { describe, expect, it } from 'vitest';

import { toSpriteFrame } from './to-sprite-frame';

const HEADER = { width: 3, height: 2, method: 0, implode: 1 };
const DECODED = {
  pixels: new Uint8Array([1, 2, 3, 4, 5, 6]),
  mask: new Uint8Array([1, 1, 1, 0, 0, 0]),
  end: 20,
};

describe('toSpriteFrame', () => {
  it('should return the header fields unchanged', () => {
    expect(toSpriteFrame(HEADER, DECODED)).toMatchObject({
      width: 3,
      height: 2,
      method: 0,
      implode: 1,
    });
  });

  it('should return the same pixels reference', () => {
    expect(toSpriteFrame(HEADER, DECODED).pixels).toBe(DECODED.pixels);
  });

  it('should return the same mask reference', () => {
    expect(toSpriteFrame(HEADER, DECODED).mask).toBe(DECODED.mask);
  });

  it('should not return the end offset', () => {
    expect('end' in toSpriteFrame(HEADER, DECODED)).toBe(false);
  });
});
