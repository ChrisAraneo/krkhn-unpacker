import { describe, expect, it } from 'vitest';

import { createFilledBytes, sliceBytes } from '@krkhn/common';
import { toVolumeName } from './to-volume-name';
import { VOLUME_NAME, createReferenceImage } from './reference-image.testutil';

const createDescriptor = (): Uint8Array => sliceBytes(createReferenceImage(), 16 * 2048, 2048);

describe('toVolumeName', () => {
  it('should return the volume name of the descriptor', () => {
    expect(toVolumeName(createDescriptor())).toBe(VOLUME_NAME);
  });

  it('should remove the spaces at the end of the name', () => {
    expect(toVolumeName(createDescriptor())).toBe('KRKHN');
  });

  it('should return an empty string when all bytes are 0', () => {
    expect(toVolumeName(createFilledBytes(2048, 0))).toBe('');
  });
});
