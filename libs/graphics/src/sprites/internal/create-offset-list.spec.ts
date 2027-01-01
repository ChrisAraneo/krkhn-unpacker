import { size, slice } from 'lodash-es';
import { describe, expect, it } from 'vitest';

import { createOffsetList } from './create-offset-list';
import {
  FRAME_ONE_OFFSET,
  FRAME_TWO_OFFSET,
  FRAME_ZERO_OFFSET,
  createReferenceSetBytes,
} from './reference-sprite.testutil';

describe('createOffsetList', () => {
  it('should return 1024 entries', () => {
    expect(size(createOffsetList(createReferenceSetBytes()))).toBe(1024);
  });

  it('should return the offset of each frame', () => {
    expect(slice(createOffsetList(createReferenceSetBytes()), 0, 3)).toEqual([
      FRAME_ZERO_OFFSET,
      FRAME_ONE_OFFSET,
      FRAME_TWO_OFFSET,
    ]);
  });

  it('should return 0 for the entry after the last frame', () => {
    expect(createOffsetList(createReferenceSetBytes())[3]).toBe(0);
  });

  it('should return 0 for the last entry of the table', () => {
    expect(createOffsetList(createReferenceSetBytes())[1023]).toBe(0);
  });
});
