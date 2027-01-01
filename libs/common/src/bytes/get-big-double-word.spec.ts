import { describe, expect, it } from 'vitest';

import { getBigDoubleWord } from './get-big-double-word';

const DATA = new Uint8Array([
  0x00, 0x00, 0x00, 0x0d, 0x49, 0x48, 0x44, 0x52, 0xff, 0xff, 0xff, 0xff,
]);

describe('getBigDoubleWord', () => {
  it('should read a big-endian number', () => {
    expect(getBigDoubleWord(DATA, 0)).toBe(13);
  });

  it('should read a number that uses all four bytes', () => {
    expect(getBigDoubleWord(DATA, 4)).toBe(0x49484452);
  });

  it('should read 0xffffffff as an unsigned number', () => {
    expect(getBigDoubleWord(DATA, 8)).toBe(0xffffffff);
  });

  it('should use 0 for bytes past the end', () => {
    expect(getBigDoubleWord(DATA, 11)).toBe(0xff000000);
  });
});
