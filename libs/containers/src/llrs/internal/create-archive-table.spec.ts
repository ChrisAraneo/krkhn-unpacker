import { size } from 'lodash-es';
import { describe, expect, it } from 'vitest';

import { createArchiveTable } from './create-archive-table';
import { REFERENCE_ARCHIVE_BYTES } from './reference-archive-bytes';

const BYTES = new Uint8Array(REFERENCE_ARCHIVE_BYTES);

describe('createArchiveTable', () => {
  it('should return the prefix, the offsets and the slot count', () => {
    expect(createArchiveTable(BYTES, 20, 20, 2, '')).toMatchObject({
      prefix: '',
      regionOffset: 20,
      slotsOffset: 20,
      slotCount: 2,
    });
  });

  it('should return the raw bytes of the slots', () => {
    expect(size(createArchiveTable(BYTES, 20, 20, 2, '').bytes)).toBe(52);
  });

  it('should return the prefix of a subdirectory table', () => {
    expect(createArchiveTable(BYTES, 75, 79, 1, 'D/').prefix).toBe('D/');
  });

  it('should return an empty byte array when the slot count is 0', () => {
    expect(size(createArchiveTable(BYTES, 20, 20, 0, '').bytes)).toBe(0);
  });
});
