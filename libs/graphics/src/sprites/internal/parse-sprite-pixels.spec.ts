import { describe, expect, it } from 'vitest';

import { matchBytes } from '@krkhn/common';
import { parseSpritePixels } from './parse-sprite-pixels';
import {
  FRAME_ONE_OFFSET,
  FRAME_ZERO_OFFSET,
  createReferenceSetBytes,
} from './reference-sprite.testutil';

const FRAME_DATA = 10;

describe('parseSpritePixels', () => {
  it('should copy the pixels after a count byte', () => {
    expect(
      matchBytes(
        parseSpritePixels(new Uint8Array([0x02, 0x05, 0x06]), 0, 2, 1, 0).pixels,
        new Uint8Array([5, 6]),
      ),
    ).toBe(true);
  });

  it('should set the mask to 1 for copied pixels', () => {
    expect(
      matchBytes(
        parseSpritePixels(new Uint8Array([0x02, 0x05, 0x06]), 0, 2, 1, 0).mask,
        new Uint8Array([1, 1]),
      ),
    ).toBe(true);
  });

  it('should set the mask to 0 for skipped pixels', () => {
    expect(
      matchBytes(
        parseSpritePixels(new Uint8Array([0x82]), 0, 2, 1, 0).mask,
        new Uint8Array([0, 0]),
      ),
    ).toBe(true);
  });

  it('should set the mask to 1 and the pixels to 0 for a mask frame', () => {
    expect([
      [...parseSpritePixels(new Uint8Array([0x03]), 0, 3, 1, 1).mask],
      [...parseSpritePixels(new Uint8Array([0x03]), 0, 3, 1, 1).pixels],
    ]).toEqual([
      [1, 1, 1],
      [0, 0, 0],
    ]);
  });

  it('should follow a back-reference to an earlier frame', () => {
    expect(
      matchBytes(
        parseSpritePixels(createReferenceSetBytes(), FRAME_ONE_OFFSET + FRAME_DATA, 2, 1, 0).pixels,
        new Uint8Array([5, 6]),
      ),
    ).toBe(true);
  });

  it('should decode a frame with two rows', () => {
    expect(
      matchBytes(
        parseSpritePixels(createReferenceSetBytes(), FRAME_ZERO_OFFSET + FRAME_DATA, 3, 2, 0)
          .pixels,
        new Uint8Array([5, 6, 0, 0, 0, 0]),
      ),
    ).toBe(true);
  });

  it('should return the offset after the frame data', () => {
    expect(
      parseSpritePixels(createReferenceSetBytes(), FRAME_ZERO_OFFSET + FRAME_DATA, 3, 2, 0).end,
    ).toBe(FRAME_ZERO_OFFSET + 15);
  });

  it('should set the mask to 0 when the byte array is empty', () => {
    expect(
      matchBytes(parseSpritePixels(new Uint8Array([]), 0, 2, 1, 0).mask, new Uint8Array([0, 0])),
    ).toBe(true);
  });
});
