import { describe, expect, it } from 'vitest';

import { computeArchiveHeader } from './compute-archive-header';
import { REFERENCE_ARCHIVE_BYTES } from './reference-archive-bytes';

const BYTES = new Uint8Array(REFERENCE_ARCHIVE_BYTES);

describe('computeArchiveHeader', () => {
  it('should return the version, the slot count and the used count', () => {
    expect(computeArchiveHeader({ name: 'TEST.RES', data: BYTES })).toEqual({
      name: 'TEST.RES',
      data: BYTES,
      version: 1,
      slotCount: 2,
      usedCount: 2,
    });
  });

  it('should return the same data reference', () => {
    expect(computeArchiveHeader({ name: 'TEST.RES', data: BYTES }).data).toBe(BYTES);
  });

  it('should return the given name', () => {
    expect(computeArchiveHeader({ name: 'DATA.RES', data: BYTES }).name).toBe('DATA.RES');
  });

  it('should return a slot count of 0 when the data is empty', () => {
    expect(computeArchiveHeader({ name: 'TEST.RES', data: new Uint8Array([]) }).slotCount).toBe(0);
  });
});
