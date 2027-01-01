import { describe, expect, it } from 'vitest';

import {
  createFilledBytes,
  patchBytes,
  toBytesFromDoubleWord,
  toBytesFromText,
} from '@krkhn/common';
import { hasSpriteOffsets } from './has-sprite-offsets';
import { createReferenceSetBytes } from './reference-sprite.testutil';

describe('hasSpriteOffsets', () => {
  it('should return true for a sprite set', () => {
    expect(hasSpriteOffsets(createReferenceSetBytes())).toBe(true);
  });

  it('should return false when the first offset is not the end of the table', () => {
    expect(
      hasSpriteOffsets(patchBytes(createReferenceSetBytes(), 0, toBytesFromDoubleWord(0x2000))),
    ).toBe(false);
  });

  it('should return false for a picture', () => {
    expect(
      hasSpriteOffsets(patchBytes(createFilledBytes(8192, 0), 0, new Uint8Array([0x0a]))),
    ).toBe(false);
  });

  it('should return false for an archive', () => {
    expect(hasSpriteOffsets(toBytesFromText('llrs'))).toBe(false);
  });

  it('should return false when the file contains only the offset table', () => {
    expect(
      hasSpriteOffsets(patchBytes(createFilledBytes(4096, 0), 0, toBytesFromDoubleWord(0x1000))),
    ).toBe(false);
  });
});
