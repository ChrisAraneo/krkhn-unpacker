import { describe, expect, it } from 'vitest';

import { toSignedByte } from './to-signed-byte';

describe('toSignedByte', () => {
  it('should not change a number below 128', () => {
    expect(toSignedByte(0x40)).toBe(64);
  });

  it('should convert 128 to -128', () => {
    expect(toSignedByte(0x80)).toBe(-128);
  });

  it('should convert 255 to -1', () => {
    expect(toSignedByte(0xff)).toBe(-1);
  });

  it('should not change 0', () => {
    expect(toSignedByte(0)).toBe(0);
  });

  it('should ignore the bits above the low byte', () => {
    expect(toSignedByte(0x1ff)).toBe(-1);
  });
});
