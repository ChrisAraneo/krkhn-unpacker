import { describe, expect, it } from 'vitest';

import { hasArchiveMagic } from './has-archive-magic';
import { toBytesFromText } from '@krkhn/common';

describe('hasArchiveMagic', () => {
  it('should return true when the data starts with the archive magic', () => {
    expect(hasArchiveMagic(toBytesFromText('llrs\u0001'))).toBe(true);
  });

  it('should return false for a DOS executable', () => {
    expect(hasArchiveMagic(new Uint8Array([0x4d, 0x5a, 0x90, 0x00]))).toBe(false);
  });

  it('should return false when the magic is uppercase', () => {
    expect(hasArchiveMagic(toBytesFromText('LLRS'))).toBe(false);
  });

  it('should return false when the byte array is empty', () => {
    expect(hasArchiveMagic(new Uint8Array([]))).toBe(false);
  });
});
