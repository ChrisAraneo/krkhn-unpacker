import { size } from 'lodash-es';
import { describe, expect, it } from 'vitest';

import { matchBytes } from './match-bytes';
import { toUtf8Bytes } from './to-utf8-bytes';

describe('toUtf8Bytes', () => {
  it('should convert each ASCII character to one byte', () => {
    expect(matchBytes(toUtf8Bytes('Kot'), new Uint8Array([0x4b, 0x6f, 0x74]))).toBe(true);
  });

  it('should convert a Polish letter to two bytes', () => {
    expect(size(toUtf8Bytes('ż'))).toBe(2);
  });

  it('should return an empty byte array when the text is an empty string', () => {
    expect(size(toUtf8Bytes(''))).toBe(0);
  });
});
