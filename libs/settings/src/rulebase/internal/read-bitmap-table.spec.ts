import { size } from 'lodash-es';
import { describe, expect, it } from 'vitest';

import { readBitmapTable } from './read-bitmap-table';
import {
  BITMAP_TABLE_AT,
  EXPRESSION_COUNT_AT,
  createReferenceRuleBaseBytes,
} from '../../testing/reference-rule-base.testutil';

const BYTES = createReferenceRuleBaseBytes();

describe('readBitmapTable', () => {
  it('should read bitmaps with different lengths', () => {
    expect(readBitmapTable(BYTES, BITMAP_TABLE_AT).bitmaps).toEqual([
      new Uint8Array([0xaa, 0xbb]),
      new Uint8Array([0x01, 0x02, 0x03]),
    ]);
  });

  it('should read as many bitmaps as the count of the table', () => {
    expect(size(readBitmapTable(BYTES, BITMAP_TABLE_AT).bitmaps)).toBe(2);
  });

  it('should return the end offset of the table', () => {
    expect(readBitmapTable(BYTES, BITMAP_TABLE_AT).end).toBe(EXPRESSION_COUNT_AT);
  });

  it('should return an empty array when the table is empty', () => {
    expect(readBitmapTable(new Uint8Array(8), 0).bitmaps).toEqual([]);
  });
});
