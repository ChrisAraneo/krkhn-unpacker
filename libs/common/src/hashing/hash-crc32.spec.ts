import { describe, expect, it } from 'vitest';

import { hashCrc32 } from './hash-crc32';
import { toBytesFromText } from '../bytes/to-bytes-from-text';

describe('hashCrc32', () => {
  it('should return the standard check value for 123456789', () => {
    expect(hashCrc32(toBytesFromText('123456789'))).toBe(0xcbf43926);
  });

  it('should return the standard value for a sentence', () => {
    expect(hashCrc32(toBytesFromText('The quick brown fox jumps over the lazy dog'))).toBe(
      0x414fa339,
    );
  });

  it('should return 0 when the byte array is empty', () => {
    expect(hashCrc32(new Uint8Array([]))).toBe(0);
  });

  it('should return equal values for equal bytes', () => {
    expect(hashCrc32(toBytesFromText('llrs'))).toBe(hashCrc32(toBytesFromText('llrs')));
  });
});
