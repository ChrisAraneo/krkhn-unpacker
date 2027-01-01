import { describe, expect, it } from 'vitest';

import { patchBytes, toBytesFromText } from '@krkhn/common';
import { hasWavMagic } from './has-wav-magic';
import {
  createHeaderlessWavBytes,
  createReferenceWavBytes,
  createTailedWavBytes,
} from './reference-wav.testutil';

describe('hasWavMagic', () => {
  it('should return true for a WAV file', () => {
    expect(hasWavMagic(createReferenceWavBytes())).toBe(true);
  });

  it('should return true when there is a chunk after the data chunk', () => {
    expect(hasWavMagic(createTailedWavBytes())).toBe(true);
  });

  it('should return false for a RIFF file that is not a WAVE file', () => {
    expect(hasWavMagic(createHeaderlessWavBytes())).toBe(false);
  });

  it('should return false when the data is shorter than the header', () => {
    expect(hasWavMagic(new Uint8Array(43))).toBe(false);
  });

  it('should return false when the second chunk is not the data chunk', () => {
    expect(hasWavMagic(patchBytes(createReferenceWavBytes(), 36, toBytesFromText('fact')))).toBe(
      false,
    );
  });

  it('should return false when the first chunk is not the format chunk', () => {
    expect(hasWavMagic(patchBytes(createReferenceWavBytes(), 12, toBytesFromText('LIST')))).toBe(
      false,
    );
  });
});
