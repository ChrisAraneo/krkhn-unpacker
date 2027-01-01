import { size } from 'lodash-es';
import { describe, expect, it } from 'vitest';

import { createGridBytes } from './create-grid-bytes';
import { createTileGrid } from './create-tile-grid';

describe('createGridBytes', () => {
  it('should write tiles as little-endian words', () => {
    expect(createGridBytes([0x1234, 0xffff])).toEqual(new Uint8Array([0x34, 0x12, 0xff, 0xff]));
  });

  it('should write two bytes for each cell', () => {
    expect(size(createGridBytes([1, 2, 3]))).toBe(6);
  });

  it('should return an empty byte array when the grid is empty', () => {
    expect(size(createGridBytes([]))).toBe(0);
  });

  it('should return the original bytes of a parsed grid', () => {
    const bytes = new Uint8Array([0x00, 0x00, 0x93, 0x01, 0xff, 0xff, 0x0c, 0x03]);

    expect(createGridBytes(createTileGrid(bytes, 0, 4))).toEqual(bytes);
  });

  it('should keep only the low 16 bits when a tile is too large', () => {
    expect(createGridBytes([0x12345])).toEqual(new Uint8Array([0x45, 0x23]));
  });
});
