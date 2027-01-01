import { size } from 'lodash-es';
import { describe, expect, it } from 'vitest';

import { matchBytes } from '@krkhn/common';
import { parsePicturePixels } from './parse-picture-pixels';
import { REFERENCE_PIXELS, REFERENCE_STREAM } from './reference-picture.testutil';

describe('parsePicturePixels', () => {
  it('should decode the whole stream', () => {
    expect(matchBytes(parsePicturePixels(REFERENCE_STREAM, 0, 12), REFERENCE_PIXELS)).toBe(true);
  });

  it('should repeat a pixel by the run length', () => {
    expect(
      matchBytes(
        parsePicturePixels(new Uint8Array([0xc4, 0x07]), 0, 4),
        new Uint8Array([7, 7, 7, 7]),
      ),
    ).toBe(true);
  });

  it('should copy a byte that is not a run byte', () => {
    expect(
      matchBytes(parsePicturePixels(new Uint8Array([0x01, 0x02]), 0, 2), new Uint8Array([1, 2])),
    ).toBe(true);
  });

  it('should read from the given offset', () => {
    expect(
      matchBytes(
        parsePicturePixels(new Uint8Array([0xff, 0xc2, 0x09]), 1, 2),
        new Uint8Array([9, 9]),
      ),
    ).toBe(true);
  });

  it('should return only the requested number of pixels', () => {
    expect(size(parsePicturePixels(REFERENCE_STREAM, 0, 4))).toBe(4);
  });

  it('should cut a run that is longer than the requested number of pixels', () => {
    expect(
      matchBytes(parsePicturePixels(new Uint8Array([0xc8, 0x07]), 0, 3), new Uint8Array([7, 7, 7])),
    ).toBe(true);
  });

  it('should fill missing pixels with 0 when the stream is too short', () => {
    expect(
      matchBytes(parsePicturePixels(new Uint8Array([0x01]), 0, 3), new Uint8Array([1, 0, 0])),
    ).toBe(true);
  });
});
