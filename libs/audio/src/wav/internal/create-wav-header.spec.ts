import { size } from 'lodash-es';
import { getDoubleWord, sliceBytes, toTextFromBytes } from '@krkhn/common';
import { describe, expect, it } from 'vitest';

import { createWavHeader } from './create-wav-header';
import { REFERENCE_FORMAT, REFERENCE_SAMPLES } from './reference-wav.testutil';

const HEADER = createWavHeader(REFERENCE_FORMAT, new Uint8Array(REFERENCE_SAMPLES));

describe('createWavHeader', () => {
  it('should return 44 bytes', () => {
    expect(size(HEADER)).toBe(44);
  });

  it('should write the RIFF, WAVE, fmt and data markers', () => {
    expect([
      toTextFromBytes(sliceBytes(HEADER, 0, 4)),
      toTextFromBytes(sliceBytes(HEADER, 8, 4)),
      toTextFromBytes(sliceBytes(HEADER, 12, 4)),
      toTextFromBytes(sliceBytes(HEADER, 36, 4)),
    ]).toEqual(['RIFF', 'WAVE', 'fmt ', 'data']);
  });

  it('should write the size of the samples', () => {
    expect(getDoubleWord(HEADER, 40)).toBe(4);
  });

  it('should write the RIFF chunk size', () => {
    expect(getDoubleWord(HEADER, 4)).toBe(40);
  });

  it('should write a format chunk size of 16', () => {
    expect(getDoubleWord(HEADER, 16)).toBe(16);
  });
});
