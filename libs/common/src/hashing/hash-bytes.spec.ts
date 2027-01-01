import { describe, expect, it } from 'vitest';

import { hashBytes } from './hash-bytes';

describe('hashBytes', () => {
  it('should return the standard SHA-256 hash of an empty byte array', () => {
    expect(hashBytes(new Uint8Array([]))).toBe(
      'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
    );
  });

  it('should return equal hashes for equal bytes', () => {
    expect(hashBytes(new Uint8Array([1, 2, 3]))).toBe(hashBytes(new Uint8Array([1, 2, 3])));
  });

  it('should return different hashes when one byte is different', () => {
    expect(hashBytes(new Uint8Array([1, 2, 3]))).not.toBe(hashBytes(new Uint8Array([1, 2, 4])));
  });
});
