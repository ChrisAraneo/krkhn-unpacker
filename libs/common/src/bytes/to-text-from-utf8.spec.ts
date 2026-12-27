import { describe, expect, it } from 'vitest';

import { toTextFromUtf8 } from './to-text-from-utf8';
import { toUtf8Bytes } from './to-utf8-bytes';

describe('toTextFromUtf8', () => {
  it('should convert bytes from toUtf8Bytes back to equal text', () => {
    expect(toTextFromUtf8(toUtf8Bytes('Zażółć gęślą jaźń'))).toBe('Zażółć gęślą jaźń');
  });

  it('should convert ASCII bytes to text', () => {
    expect(toTextFromUtf8(new Uint8Array([0x4b, 0x6f, 0x74]))).toBe('Kot');
  });

  it('should return an empty string when the byte array is empty', () => {
    expect(toTextFromUtf8(new Uint8Array())).toBe('');
  });
});
