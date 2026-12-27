import { describe, expect, it } from 'vitest';

import { toTextFromBytes } from './to-text-from-bytes';

describe('toTextFromBytes', () => {
  it('should convert bytes to text', () => {
    expect(toTextFromBytes(new Uint8Array([0x6c, 0x6c, 0x72, 0x73]))).toBe('llrs');
  });

  it('should convert a byte above 127 to one character', () => {
    expect(toTextFromBytes(new Uint8Array([0xa2]))).toBe('¢');
  });

  it('should return an empty string when the byte array is empty', () => {
    expect(toTextFromBytes(new Uint8Array([]))).toBe('');
  });
});
