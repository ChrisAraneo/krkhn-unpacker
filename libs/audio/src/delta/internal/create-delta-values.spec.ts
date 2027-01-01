import { size, slice } from 'lodash-es';
import { describe, expect, it } from 'vitest';

import { createDeltaValues } from './create-delta-values';

const LADDER: readonly number[] = Object.freeze([0, 5, 10]);

const VALUES: readonly number[] = createDeltaValues(LADDER);

describe('createDeltaValues', () => {
  it('should return 256 values', () => {
    expect(size(VALUES)).toBe(256);
  });

  it('should copy the magnitudes to the first half', () => {
    expect(slice(VALUES, 0, 3)).toEqual([0, 5, 10]);
  });

  it('should write the negative magnitudes minus one to the second half', () => {
    expect(slice(VALUES, 128, 131)).toEqual([-1, -6, -11]);
  });

  it('should use 0 and -1 for missing magnitudes', () => {
    expect([VALUES[3], VALUES[131]]).toEqual([0, -1]);
  });
});
