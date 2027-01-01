import { describe, expect, it } from 'vitest';

import { toBytesFromWord } from './to-bytes-from-word';

describe('toBytesFromWord', () => {
  it('should write the number as little-endian bytes', () => {
    expect([...toBytesFromWord(0x0308)]).toEqual([0x08, 0x03]);
  });

  it('should write a number with the highest bit set', () => {
    expect([...toBytesFromWord(0xb123)]).toEqual([0x23, 0xb1]);
  });

  it('should return two zero bytes for 0', () => {
    expect([...toBytesFromWord(0)]).toEqual([0, 0]);
  });
});
