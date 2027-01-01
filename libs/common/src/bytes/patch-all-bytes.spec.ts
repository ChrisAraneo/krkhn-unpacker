import { describe, expect, it } from 'vitest';

import { matchBytes } from './match-bytes';
import { patchAllBytes } from './patch-all-bytes';

const DATA = new Uint8Array([1, 2, 3, 4, 5, 6]);

const PATCHED = patchAllBytes(DATA, [{ at: 0, bytes: new Uint8Array([9]) }]);

describe('patchAllBytes', () => {
  it('should write every patch', () => {
    expect(
      matchBytes(
        patchAllBytes(DATA, [
          { at: 0, bytes: new Uint8Array([9]) },
          { at: 4, bytes: new Uint8Array([8, 7]) },
        ]),
        new Uint8Array([9, 2, 3, 4, 8, 7]),
      ),
    ).toBe(true);
  });

  it('should not change the input', () => {
    expect([
      matchBytes(DATA, new Uint8Array([1, 2, 3, 4, 5, 6])),
      matchBytes(PATCHED, new Uint8Array([9, 2, 3, 4, 5, 6])),
    ]).toEqual([true, true]);
  });

  it('should use the later patch when two patches overlap', () => {
    expect(
      matchBytes(
        patchAllBytes(DATA, [
          { at: 1, bytes: new Uint8Array([0, 0, 0]) },
          { at: 2, bytes: new Uint8Array([5]) },
        ]),
        new Uint8Array([1, 0, 5, 0, 5, 6]),
      ),
    ).toBe(true);
  });

  it('should return equal bytes when there are no patches', () => {
    expect(matchBytes(patchAllBytes(DATA, []), DATA)).toBe(true);
  });
});
