import { describe, expect, it } from 'vitest';

import { computeSampleCount } from './compute-sample-count';
import {
  REFERENCE_SAMPLES,
  createOverlongWavBytes,
  createReferenceWavBytes,
  createTailedWavBytes,
} from './reference-wav.testutil';

describe('computeSampleCount', () => {
  it('should return the size of the data chunk', () => {
    expect(computeSampleCount(createReferenceWavBytes())).toBe(4);
  });

  it('should not count the bytes after the data chunk', () => {
    expect(computeSampleCount(createTailedWavBytes())).toBe(4);
  });

  it('should count only the available bytes when the header size is too large', () => {
    expect(computeSampleCount(createOverlongWavBytes())).toBe(4);
  });

  it('should return 0 when there are no samples', () => {
    expect(computeSampleCount(new Uint8Array(44))).toBe(0);
  });

  it('should return the length of the original samples', () => {
    expect(computeSampleCount(createReferenceWavBytes())).toBe(
      new Uint8Array(REFERENCE_SAMPLES).byteLength,
    );
  });
});
