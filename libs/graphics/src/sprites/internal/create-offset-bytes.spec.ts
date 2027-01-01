import { map, range, size } from 'lodash-es';
import { describe, expect, it } from 'vitest';

import { getDoubleWord } from '@krkhn/common';
import { createOffsetBytes } from './create-offset-bytes';

const PARTS = [new Uint8Array(15), new Uint8Array(15), new Uint8Array(11)];

describe('createOffsetBytes', () => {
  it('should return 4096 bytes for 1024 entries', () => {
    expect(size(createOffsetBytes(PARTS))).toBe(4096);
  });

  it('should set the first offset to the end of the table', () => {
    expect(getDoubleWord(createOffsetBytes(PARTS), 0)).toBe(0x1000);
  });

  it('should start each frame after the previous frame', () => {
    expect(map(range(3), (index) => getDoubleWord(createOffsetBytes(PARTS), index * 4))).toEqual([
      0x1000, 0x100f, 0x101e,
    ]);
  });

  it('should set the entry after the last frame to 0', () => {
    expect(getDoubleWord(createOffsetBytes(PARTS), 12)).toBe(0);
  });

  it('should set the last entry of the table to 0', () => {
    expect(getDoubleWord(createOffsetBytes(PARTS), 1023 * 4)).toBe(0);
  });

  it('should set the first entry to 0 when there are no frames', () => {
    expect(getDoubleWord(createOffsetBytes([]), 0)).toBe(0);
  });
});
