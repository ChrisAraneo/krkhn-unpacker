import { describe, expect, it } from 'vitest';

import { toBytesFromDoubleWord } from './to-bytes-from-double-word';

describe('toBytesFromDoubleWord', () => {
  it('should write the number as little-endian bytes', () => {
    expect([...toBytesFromDoubleWord(0x07d0)]).toEqual([0xd0, 0x07, 0x00, 0x00]);
  });

  it('should write a number with the highest bit set', () => {
    expect([...toBytesFromDoubleWord(0xff000000)]).toEqual([0x00, 0x00, 0x00, 0xff]);
  });

  it('should return four zero bytes for 0', () => {
    expect([...toBytesFromDoubleWord(0)]).toEqual([0, 0, 0, 0]);
  });
});
