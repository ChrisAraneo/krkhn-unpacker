import { describe, expect, it } from 'vitest';

import { createArchiveRecord } from './create-archive-record';

const CONTENT = {
  name: 'TEST.RES',
  data: new Uint8Array([1, 2, 3]),
  version: 1,
  slotCount: 2,
  usedCount: 2,
  tables: [],
  entries: [],
};

describe('createArchiveRecord', () => {
  it('should return an archive with all fields', () => {
    expect(createArchiveRecord(CONTENT)).toEqual({
      name: 'TEST.RES',
      version: 1,
      slotCount: 2,
      usedCount: 2,
      tables: [],
      entries: [],
      data: CONTENT.data,
    });
  });

  it('should return the same data reference', () => {
    expect(createArchiveRecord(CONTENT).data).toBe(CONTENT.data);
  });

  it('should not change the input', () => {
    createArchiveRecord(CONTENT);

    expect(CONTENT.name).toBe('TEST.RES');
  });
});
