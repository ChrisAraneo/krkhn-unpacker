import { describe, expect, it } from 'vitest';

import { parseArchiveSlot } from './parse-archive-slot';
import { REFERENCE_ARCHIVE_BYTES } from './reference-archive-bytes';

const BYTES = new Uint8Array(REFERENCE_ARCHIVE_BYTES);

describe('parseArchiveSlot', () => {
  it('should return the name, the kind, the offset and the size of a file slot', () => {
    expect(parseArchiveSlot(BYTES, 20)).toEqual({ name: 'A.TXT', kind: 1, offset: 72, size: 3 });
  });

  it('should return kind 2 for a directory slot', () => {
    expect(parseArchiveSlot(BYTES, 46)).toEqual({ name: 'D', kind: 2, offset: 75, size: 26 });
  });

  it('should convert the name to uppercase', () => {
    expect(parseArchiveSlot(new Uint8Array([0x61, 0x2e, 0x74, 0x00]), 0).name).toBe('A.T');
  });

  it('should return an empty name and zeros when the byte array is empty', () => {
    expect(parseArchiveSlot(new Uint8Array([]), 0)).toEqual({
      name: '',
      kind: 0,
      offset: 0,
      size: 0,
    });
  });
});
