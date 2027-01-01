import { describe, expect, it } from 'vitest';

import { getDoubleWord, sliceBytes } from '@krkhn/common';
import { patchSlotSize } from './patch-slot-size';
import { REFERENCE_ARCHIVE_BYTES } from './reference-archive-bytes';

const createTableBytes = (): Uint8Array =>
  sliceBytes(new Uint8Array(REFERENCE_ARCHIVE_BYTES), 20, 52);

describe('patchSlotSize', () => {
  it('should write the new size to the first slot', () => {
    expect(
      getDoubleWord(
        patchSlotSize(createTableBytes(), { slotsOffset: 20, slotIndex: 0, offset: 72, size: 6 }),
        22,
      ),
    ).toBe(6);
  });

  it('should write the new size to the second slot', () => {
    expect(
      getDoubleWord(
        patchSlotSize(createTableBytes(), { slotsOffset: 20, slotIndex: 1, offset: 72, size: 52 }),
        48,
      ),
    ).toBe(52);
  });

  it('should return the same reference when the size is -1', () => {
    const bytes = createTableBytes();

    expect(patchSlotSize(bytes, { slotsOffset: 20, slotIndex: 1, offset: 72, size: -1 })).toBe(
      bytes,
    );
  });

  it('should not change the offset of the slot', () => {
    expect(
      getDoubleWord(
        patchSlotSize(createTableBytes(), { slotsOffset: 20, slotIndex: 0, offset: 72, size: 6 }),
        18,
      ),
    ).toBe(72);
  });

  it('should not change the input', () => {
    const bytes = createTableBytes();

    patchSlotSize(bytes, { slotsOffset: 20, slotIndex: 0, offset: 72, size: 6 });

    expect(getDoubleWord(bytes, 22)).toBe(3);
  });
});
