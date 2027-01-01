import { describe, expect, it } from 'vitest';

import { createFilledBytes, patchBytes, toBytesFromText } from '@krkhn/common';
import { hasPictureMagic } from './has-picture-magic';
import { createReferencePictureBytes } from './reference-picture.testutil';

describe('hasPictureMagic', () => {
  it('should return true for a picture', () => {
    expect(hasPictureMagic(createReferencePictureBytes())).toBe(true);
  });

  it('should return false when the first byte is 0', () => {
    expect(
      hasPictureMagic(patchBytes(createReferencePictureBytes(), 0, new Uint8Array([0x00]))),
    ).toBe(false);
  });

  it('should return false for an archive', () => {
    expect(hasPictureMagic(toBytesFromText('llrs'))).toBe(false);
  });

  it('should return false when the file is too short for a header and a palette', () => {
    expect(hasPictureMagic(patchBytes(createFilledBytes(896, 0), 0, new Uint8Array([0x0a])))).toBe(
      false,
    );
  });
});
