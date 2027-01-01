import { size } from 'lodash-es';
import { describe, expect, it } from 'vitest';

import { getWord, matchBytes } from '@krkhn/common';
import { createFrameBytes } from './create-frame-bytes';
import { EMPTY_FRAME, REFERENCE_FRAMES } from './reference-sprite.testutil';

const createFrame = (index: number) => REFERENCE_FRAMES[index] ?? EMPTY_FRAME;

describe('createFrameBytes', () => {
  it('should write the width, the height, the method and the implode flag', () => {
    expect([
      getWord(createFrameBytes(createFrame(1)), 0),
      getWord(createFrameBytes(createFrame(1)), 2),
      getWord(createFrameBytes(createFrame(1)), 4),
      getWord(createFrameBytes(createFrame(1)), 6),
    ]).toEqual([2, 1, 0, 1]);
  });

  it('should write 0 to the reserved word', () => {
    expect(getWord(createFrameBytes(createFrame(0)), 8)).toBe(0);
  });

  it('should write the pixel data after the ten header bytes', () => {
    expect(
      matchBytes(createFrameBytes(createFrame(1)).subarray(10), new Uint8Array([0x02, 0x05, 0x06])),
    ).toBe(true);
  });

  it('should write a mask frame without pixels', () => {
    expect(size(createFrameBytes(createFrame(2)))).toBe(11);
  });
});
