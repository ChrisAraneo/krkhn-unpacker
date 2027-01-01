import { describe, expect, it } from 'vitest';

import { matchBytes } from '@krkhn/common';
import { parsePicturePixels } from './parse-picture-pixels';
import { serializePicturePixels } from './serialize-picture-pixels';
import {
  REFERENCE_HEIGHT,
  REFERENCE_PIXELS,
  REFERENCE_STREAM,
  REFERENCE_WIDTH,
} from './reference-picture.testutil';

describe('serializePicturePixels', () => {
  it('should return the original stream', () => {
    expect(
      matchBytes(
        serializePicturePixels(REFERENCE_PIXELS, REFERENCE_WIDTH, REFERENCE_HEIGHT),
        REFERENCE_STREAM,
      ),
    ).toBe(true);
  });

  it('should write equal pixels as one run', () => {
    expect(
      matchBytes(
        serializePicturePixels(new Uint8Array([7, 7, 7, 7]), 4, 1),
        new Uint8Array([0xc4, 0x07]),
      ),
    ).toBe(true);
  });

  it('should write a single pixel as one byte', () => {
    expect(
      matchBytes(
        serializePicturePixels(new Uint8Array([1, 2]), 2, 1),
        new Uint8Array([0x01, 0x02]),
      ),
    ).toBe(true);
  });

  it('should write a single pixel as a run when its value looks like a run byte', () => {
    expect(
      matchBytes(serializePicturePixels(new Uint8Array([200]), 1, 1), new Uint8Array([0xc1, 0xc8])),
    ).toBe(true);
  });

  it('should not continue a run in the next row', () => {
    expect(
      matchBytes(
        serializePicturePixels(new Uint8Array([7, 7, 7, 7]), 2, 2),
        new Uint8Array([0xc2, 0x07, 0xc2, 0x07]),
      ),
    ).toBe(true);
  });

  it('should split a run that is longer than the maximum length', () => {
    expect(
      matchBytes(
        serializePicturePixels(new Uint8Array(70).fill(3), 70, 1),
        new Uint8Array([0xff, 0x03, 0xc7, 0x03]),
      ),
    ).toBe(true);
  });

  it('should return a stream that decodes back to the same pixels', () => {
    expect(
      matchBytes(
        parsePicturePixels(
          serializePicturePixels(REFERENCE_PIXELS, REFERENCE_WIDTH, REFERENCE_HEIGHT),
          0,
          12,
        ),
        REFERENCE_PIXELS,
      ),
    ).toBe(true);
  });
});
