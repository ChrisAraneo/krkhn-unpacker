import { describe, expect, it } from 'vitest';

import { toBase64FromBytes } from './to-base64-from-bytes';

describe('toBase64FromBytes', () => {
  it('should return the bytes as a base64 string', () => {
    expect(toBase64FromBytes(new Uint8Array([0x6c, 0x6c, 0x72, 0x73]))).toBe('bGxycw==');
  });

  it('should return an empty string when the input is an empty array', () => {
    expect(toBase64FromBytes(new Uint8Array([]))).toBe('');
  });

  it('should encode only the subarray, not the full array', () => {
    expect(toBase64FromBytes(new Uint8Array([0, 0x6c, 0x6c, 0]).subarray(1, 3))).toBe('bGw=');
  });
});
