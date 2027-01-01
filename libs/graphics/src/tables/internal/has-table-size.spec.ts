import { describe, expect, it } from 'vitest';

import { createFilledBytes } from '@krkhn/common';
import { hasTableSize } from './has-table-size';

describe('hasTableSize', () => {
  it('should return true for a color table file', () => {
    expect(hasTableSize(createFilledBytes(32768, 0))).toBe(true);
  });

  it('should return true when the file is larger than a color table', () => {
    expect(hasTableSize(createFilledBytes(40000, 0))).toBe(true);
  });

  it('should return false when the file is one byte too short', () => {
    expect(hasTableSize(createFilledBytes(32767, 0))).toBe(false);
  });

  it('should return false when the byte array is empty', () => {
    expect(hasTableSize(new Uint8Array([]))).toBe(false);
  });
});
