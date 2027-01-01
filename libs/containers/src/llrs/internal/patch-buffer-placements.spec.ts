import { describe, expect, it } from 'vitest';

import { toBytesFromText, toTextFromBytes } from '@krkhn/common';
import { patchBufferPlacements } from './patch-buffer-placements';

const createPlacement = (offset: number, text: string) => ({
  entry: { path: 'A.TXT', offset, size: 0, slotsOffset: 20, slotIndex: 0 },
  bytes: toBytesFromText(text),
  offset,
});

describe('patchBufferPlacements', () => {
  it('should write the bytes at the offset', () => {
    expect(
      toTextFromBytes(patchBufferPlacements(toBytesFromText('......'), [createPlacement(2, 'ab')])),
    ).toBe('..ab..');
  });

  it('should write all placements', () => {
    expect(
      toTextFromBytes(
        patchBufferPlacements(toBytesFromText('......'), [
          createPlacement(0, 'ab'),
          createPlacement(4, 'cd'),
        ]),
      ),
    ).toBe('ab..cd');
  });

  it('should return the same buffer reference', () => {
    const buffer = toBytesFromText('......');

    expect(patchBufferPlacements(buffer, [createPlacement(0, 'ab')])).toBe(buffer);
  });

  it('should not change the buffer when there are no placements', () => {
    expect(toTextFromBytes(patchBufferPlacements(toBytesFromText('......'), []))).toBe('......');
  });
});
