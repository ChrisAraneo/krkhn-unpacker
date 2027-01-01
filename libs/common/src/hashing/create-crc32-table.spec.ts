import { size } from 'lodash-es';
import { describe, expect, it } from 'vitest';

import { createCrc32Table } from './create-crc32-table';

describe('createCrc32Table', () => {
  it('should return 256 entries', () => {
    expect(size(createCrc32Table())).toBe(256);
  });

  it('should return 0 at index 0', () => {
    expect(createCrc32Table()[0]).toBe(0);
  });

  it('should return the standard value at index 1', () => {
    expect(createCrc32Table()[1]).toBe(0x77073096);
  });

  it('should return the standard value at index 255', () => {
    expect(createCrc32Table()[255]).toBe(0x2d02ef8d);
  });
});
