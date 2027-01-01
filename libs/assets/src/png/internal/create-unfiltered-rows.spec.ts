import { size } from 'lodash-es';
import { describe, expect, it } from 'vitest';

import { matchBytes } from '@krkhn/common';
import { createUnfilteredRows } from './create-unfiltered-rows';

const NO_ROWS = new Uint8Array();

describe('createUnfilteredRows', () => {
  it('should copy a row with filter 0 (none)', () => {
    expect(
      matchBytes(
        createUnfilteredRows(new Uint8Array([0, 10, 20, 30]), 3, 1) ?? NO_ROWS,
        new Uint8Array([10, 20, 30]),
      ),
    ).toBe(true);
  });

  it('should decode a row with filter 1 (sub)', () => {
    expect(
      matchBytes(
        createUnfilteredRows(new Uint8Array([1, 10, 5, 250]), 3, 1) ?? NO_ROWS,
        new Uint8Array([10, 15, 9]),
      ),
    ).toBe(true);
  });

  it('should decode a row with filter 2 (up)', () => {
    expect(
      matchBytes(
        createUnfilteredRows(new Uint8Array([0, 10, 20, 2, 1, 2]), 2, 2) ?? NO_ROWS,
        new Uint8Array([10, 20, 11, 22]),
      ),
    ).toBe(true);
  });

  it('should decode a row with filter 3 (average)', () => {
    expect(
      matchBytes(
        createUnfilteredRows(new Uint8Array([0, 10, 20, 3, 5, 5]), 2, 2) ?? NO_ROWS,
        new Uint8Array([10, 20, 10, 20]),
      ),
    ).toBe(true);
  });

  it('should decode a row with filter 4 (Paeth)', () => {
    expect(
      matchBytes(
        createUnfilteredRows(new Uint8Array([0, 10, 20, 4, 0, 0]), 2, 2) ?? NO_ROWS,
        new Uint8Array([10, 20, 10, 20]),
      ),
    ).toBe(true);
  });

  it('should copy a row when the filter is unknown', () => {
    expect(
      matchBytes(
        createUnfilteredRows(new Uint8Array([9, 10, 20]), 2, 1) ?? NO_ROWS,
        new Uint8Array([10, 20]),
      ),
    ).toBe(true);
  });

  it('should wrap values greater than 255', () => {
    expect(
      matchBytes(
        createUnfilteredRows(new Uint8Array([1, 200, 100]), 2, 1) ?? NO_ROWS,
        new Uint8Array([200, 44]),
      ),
    ).toBe(true);
  });

  it('should return all rows of the image', () => {
    expect(size(createUnfilteredRows(new Uint8Array(4 * 9), 8, 4) ?? NO_ROWS)).toBe(32);
  });

  it('should return undefined when the stream is too short', () => {
    expect(createUnfilteredRows(new Uint8Array([0, 10, 20]), 3, 2)).toBeUndefined();
  });
});
