import { map } from 'lodash-es';
import { describe, expect, it } from 'vitest';

import { isTextByte } from './is-text-byte';

describe('isTextByte', () => {
  it('should return true for printable ASCII bytes', () => {
    expect(map([0x20, 0x41, 0x7e], (byte) => isTextByte(byte))).toEqual([true, true, true]);
  });

  it('should return true for bytes from 0x80 to 0xff', () => {
    expect(map([0x80, 0xa5, 0xff], (byte) => isTextByte(byte))).toEqual([true, true, true]);
  });

  it('should return true for a newline', () => {
    expect(isTextByte(0x0a)).toBe(true);
  });

  it('should return false for a null byte and other control bytes', () => {
    expect(map([0x00, 0x09, 0x0d, 0x1f, 0x7f], (byte) => isTextByte(byte))).toEqual([
      false,
      false,
      false,
      false,
      false,
    ]);
  });
});
