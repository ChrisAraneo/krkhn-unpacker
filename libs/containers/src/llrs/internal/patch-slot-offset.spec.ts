import { describe, expect, it } from 'vitest';

import { getDoubleWord, sliceBytes, toTextFromBytes } from '@krkhn/common';
import { patchSlotOffset } from './patch-slot-offset';
import { REFERENCE_ARCHIVE_BYTES } from './reference-archive-bytes';

const createTableBytes = (): Uint8Array =>
  sliceBytes(new Uint8Array(REFERENCE_ARCHIVE_BYTES), 20, 52);

describe('patchSlotOffset', () => {
  it('should write the new offset to the first slot', () => {
    expect(
      getDoubleWord(
        patchSlotOffset(createTableBytes(), {
          slotsOffset: 20,
          slotIndex: 0,
          offset: 256,
          size: 3,
        }),
        18,
      ),
    ).toBe(256);
  });

  it('should write the new offset to the second slot', () => {
    expect(
      getDoubleWord(
        patchSlotOffset(createTableBytes(), {
          slotsOffset: 20,
          slotIndex: 1,
          offset: 72,
          size: -1,
        }),
        44,
      ),
    ).toBe(72);
  });

  it('should not change the name of the slot', () => {
    expect(
      toTextFromBytes(
        sliceBytes(
          patchSlotOffset(createTableBytes(), {
            slotsOffset: 20,
            slotIndex: 0,
            offset: 256,
            size: 3,
          }),
          0,
          5,
        ),
      ),
    ).toBe('A.TXT');
  });

  it('should not change the other slots', () => {
    expect(
      getDoubleWord(
        patchSlotOffset(createTableBytes(), {
          slotsOffset: 20,
          slotIndex: 0,
          offset: 256,
          size: 3,
        }),
        44,
      ),
    ).toBe(75);
  });

  it('should not change the input', () => {
    const bytes = createTableBytes();

    patchSlotOffset(bytes, { slotsOffset: 20, slotIndex: 0, offset: 256, size: 3 });

    expect(getDoubleWord(bytes, 18)).toBe(72);
  });
});
