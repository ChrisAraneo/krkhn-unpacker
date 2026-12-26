import { describe, expect, it } from 'vitest';

import { toBytesFromText } from './to-bytes-from-text';

describe('toBytesFromText', () => {
  it('should return the bytes of the archive magic string', () => {
    expect([...toBytesFromText('llrs')]).toEqual([0x6c, 0x6c, 0x72, 0x73]);
  });

  it('should return an empty array when the input is an empty string', () => {
    expect([...toBytesFromText('')]).toEqual([]);
  });

  it('should return one byte for each character of the string', () => {
    expect([...toBytesFromText('TABLE.COL')]).toEqual([
      0x54, 0x41, 0x42, 0x4c, 0x45, 0x2e, 0x43, 0x4f, 0x4c,
    ]);
  });
});
