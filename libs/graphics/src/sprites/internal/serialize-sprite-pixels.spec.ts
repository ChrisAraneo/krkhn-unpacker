import { describe, expect, it } from 'vitest';

import { matchBytes } from '@krkhn/common';
import { parseSpritePixels } from './parse-sprite-pixels';
import { serializeSpritePixels } from './serialize-sprite-pixels';
import { EMPTY_FRAME, REFERENCE_FRAMES } from './reference-sprite.testutil';

const createFrame = (index: number) => REFERENCE_FRAMES[index] ?? EMPTY_FRAME;

describe('serializeSpritePixels', () => {
  it('should write drawn pixels as a count and the pixels', () => {
    expect(
      matchBytes(
        serializeSpritePixels({
          width: 2,
          height: 1,
          method: 0,
          implode: 0,
          pixels: new Uint8Array([5, 6]),
          mask: new Uint8Array([1, 1]),
        }),
        new Uint8Array([0x02, 0x05, 0x06]),
      ),
    ).toBe(true);
  });

  it('should write transparent pixels as a skip', () => {
    expect(
      matchBytes(
        serializeSpritePixels({
          width: 3,
          height: 1,
          method: 0,
          implode: 0,
          pixels: new Uint8Array([0, 0, 0]),
          mask: new Uint8Array([0, 0, 0]),
        }),
        new Uint8Array([0x83]),
      ),
    ).toBe(true);
  });

  it('should write a mask frame as a count without pixels', () => {
    expect(
      matchBytes(
        serializeSpritePixels({
          width: 4,
          height: 1,
          method: 1,
          implode: 0,
          pixels: new Uint8Array(4),
          mask: new Uint8Array([1, 1, 1, 1]),
        }),
        new Uint8Array([0x04]),
      ),
    ).toBe(true);
  });

  it('should not continue a run in the next row', () => {
    expect(
      matchBytes(
        serializeSpritePixels({
          width: 2,
          height: 2,
          method: 0,
          implode: 0,
          pixels: new Uint8Array([1, 1, 1, 1]),
          mask: new Uint8Array([1, 1, 1, 1]),
        }),
        new Uint8Array([0x02, 0x01, 0x01, 0x02, 0x01, 0x01]),
      ),
    ).toBe(true);
  });

  it('should split a run that is longer than the maximum length', () => {
    expect(
      matchBytes(
        serializeSpritePixels({
          width: 130,
          height: 1,
          method: 0,
          implode: 0,
          pixels: new Uint8Array(130),
          mask: new Uint8Array(130),
        }),
        new Uint8Array([0xff, 0x83]),
      ),
    ).toBe(true);
  });

  it('should return data that decodes back to the same pixels', () => {
    expect(
      matchBytes(
        parseSpritePixels(serializeSpritePixels(createFrame(0)), 0, 3, 2, 0).pixels,
        createFrame(0).pixels,
      ),
    ).toBe(true);
  });

  it('should return data that decodes back to the same mask', () => {
    expect(
      matchBytes(
        parseSpritePixels(serializeSpritePixels(createFrame(2)), 0, 4, 1, 1).mask,
        createFrame(2).mask,
      ),
    ).toBe(true);
  });

  it('should return an empty byte array when the height is 0', () => {
    expect(
      matchBytes(
        serializeSpritePixels({
          width: 4,
          height: 0,
          method: 0,
          implode: 0,
          pixels: new Uint8Array(),
          mask: new Uint8Array(),
        }),
        new Uint8Array([]),
      ),
    ).toBe(true);
  });
});
