import { describe, expect, it } from 'vitest';

import { readIntegerTable } from './read-integer-table';
import {
  BITMAP_TABLE_AT,
  INTEGER_TABLE_AT,
  REFERENCE_INTEGERS,
  createReferenceRuleBaseBytes,
} from '../../testing/reference-rule-base.testutil';

const BYTES = createReferenceRuleBaseBytes();

describe('readIntegerTable', () => {
  it('should read signed integers', () => {
    expect(readIntegerTable(BYTES, INTEGER_TABLE_AT).values).toEqual(REFERENCE_INTEGERS);
  });

  it('should return the end offset of the table', () => {
    expect(readIntegerTable(BYTES, INTEGER_TABLE_AT).end).toBe(BITMAP_TABLE_AT);
  });

  it('should return an empty array when the table is empty', () => {
    expect(readIntegerTable(new Uint8Array(4), 0).values).toEqual([]);
  });
});
