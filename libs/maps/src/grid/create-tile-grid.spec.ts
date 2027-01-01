import { size } from 'lodash-es';
import { describe, expect, it } from 'vitest';

import { createTileGrid } from './create-tile-grid';

describe('createTileGrid', () => {
  it('should read tiles as little-endian words', () => {
    expect(createTileGrid(new Uint8Array([0x34, 0x12, 0xff, 0xff]), 0, 2)).toEqual([
      0x1234, 0xffff,
    ]);
  });

  it('should read from the given offset', () => {
    expect(createTileGrid(new Uint8Array([0, 0, 0x01, 0x00, 0x02, 0x00]), 2, 2)).toEqual([1, 2]);
  });

  it('should return the requested number of cells', () => {
    expect(size(createTileGrid(new Uint8Array(100), 0, 7))).toBe(7);
  });

  it('should return 0 for cells past the end of the file', () => {
    expect(createTileGrid(new Uint8Array([1, 0]), 0, 3)).toEqual([1, 0, 0]);
  });

  it('should return an empty array when the count is 0', () => {
    expect(createTileGrid(new Uint8Array([1, 0]), 0, 0)).toEqual([]);
  });
});
