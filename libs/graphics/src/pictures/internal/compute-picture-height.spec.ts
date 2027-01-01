import { describe, expect, it } from 'vitest';

import { patchBytes, toBytesFromWord } from '@krkhn/common';
import { computePictureHeight } from './compute-picture-height';
import { createReferenceHeader } from './reference-picture.testutil';

describe('computePictureHeight', () => {
  it('should return the last row index plus one', () => {
    expect(computePictureHeight(createReferenceHeader(4, 3))).toBe(3);
  });

  it('should return 480 for a full-screen picture', () => {
    expect(computePictureHeight(createReferenceHeader(640, 480))).toBe(480);
  });

  it('should return 128 for a short picture', () => {
    expect(computePictureHeight(createReferenceHeader(640, 128))).toBe(128);
  });

  it('should ignore the first row index', () => {
    expect(
      computePictureHeight(patchBytes(createReferenceHeader(640, 480), 6, toBytesFromWord(8))),
    ).toBe(480);
  });
});
