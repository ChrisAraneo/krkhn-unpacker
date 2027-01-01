import { describe, expect, it } from 'vitest';

import { findInteriorTargets } from './find-interior-targets';

describe('findInteriorTargets', () => {
  it('should return an offset that is inside another text', () => {
    expect([
      ...findInteriorTargets(
        new Map([
          [100, 4],
          [102, 2],
        ]),
      ),
    ]).toEqual([102]);
  });

  it('should ignore the offset of a null terminator', () => {
    expect([
      ...findInteriorTargets(
        new Map([
          [100, 4],
          [104, 0],
        ]),
      ),
    ]).toEqual([]);
  });

  it('should return an empty set when the texts do not overlap', () => {
    expect([
      ...findInteriorTargets(
        new Map([
          [100, 3],
          [104, 2],
          [107, 0],
        ]),
      ),
    ]).toEqual([]);
  });

  it('should return an empty set when there are no texts', () => {
    expect([...findInteriorTargets(new Map())]).toEqual([]);
  });
});
