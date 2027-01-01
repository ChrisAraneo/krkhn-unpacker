import { describe, expect, it } from 'vitest';

import { patchBytes, toBytesFromWord } from '@krkhn/common';
import { computePictureWidth } from './compute-picture-width';
import { createReferenceHeader } from './reference-picture.testutil';

describe('computePictureWidth', () => {
  it('should return the last column index plus one', () => {
    expect(computePictureWidth(createReferenceHeader(4, 3))).toBe(4);
  });

  it('should return 640 for a full-screen picture', () => {
    expect(computePictureWidth(createReferenceHeader(640, 480))).toBe(640);
  });

  it('should ignore the first column index', () => {
    expect(
      computePictureWidth(patchBytes(createReferenceHeader(640, 480), 4, toBytesFromWord(16))),
    ).toBe(640);
  });

  it('should return 1 when all header bytes are 0', () => {
    expect(computePictureWidth(new Uint8Array(128))).toBe(1);
  });
});
