import { describe, expect, it } from 'vitest';

import { createFrameHeader } from './create-frame-header';
import {
  FRAME_ONE_OFFSET,
  FRAME_TWO_OFFSET,
  FRAME_ZERO_OFFSET,
  createReferenceSetBytes,
} from './reference-sprite.testutil';

describe('createFrameHeader', () => {
  it('should read the header of a color frame', () => {
    expect(createFrameHeader(createReferenceSetBytes(), FRAME_ZERO_OFFSET)).toEqual({
      width: 3,
      height: 2,
      method: 0,
      implode: 0,
    });
  });

  it('should read the implode flag', () => {
    expect(createFrameHeader(createReferenceSetBytes(), FRAME_ONE_OFFSET).implode).toBe(1);
  });

  it('should read the method of a mask frame', () => {
    expect(createFrameHeader(createReferenceSetBytes(), FRAME_TWO_OFFSET).method).toBe(1);
  });

  it('should return 0 for every field when the byte array is empty', () => {
    expect(createFrameHeader(new Uint8Array([]), 0)).toEqual({
      width: 0,
      height: 0,
      method: 0,
      implode: 0,
    });
  });
});
