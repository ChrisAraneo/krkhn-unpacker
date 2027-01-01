import { describe, expect, it } from 'vitest';

import { matchBytes } from './match-bytes';
import { getBigDoubleWord } from './get-big-double-word';
import { toBytesFromBigDoubleWord } from './to-bytes-from-big-double-word';

describe('toBytesFromBigDoubleWord', () => {
  it('should write the number as big-endian bytes', () => {
    expect(matchBytes(toBytesFromBigDoubleWord(13), new Uint8Array([0, 0, 0, 13]))).toBe(true);
  });

  it('should write a number that uses all four bytes', () => {
    expect(
      matchBytes(toBytesFromBigDoubleWord(0x49484452), new Uint8Array([0x49, 0x48, 0x44, 0x52])),
    ).toBe(true);
  });

  it('should return bytes that getBigDoubleWord reads back', () => {
    expect(getBigDoubleWord(toBytesFromBigDoubleWord(0xdeadbeef), 0)).toBe(0xdeadbeef);
  });
});
