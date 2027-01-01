import { describe, expect, it } from 'vitest';

import { readFloatTable } from './read-float-table';
import {
  FLOAT_TABLE_AT,
  INTEGER_TABLE_AT,
  REFERENCE_FLOATS,
  createReferenceRuleBaseBytes,
} from '../../testing/reference-rule-base.testutil';

const BYTES = createReferenceRuleBaseBytes();

describe('readFloatTable', () => {
  it('should read all floats of the table', () => {
    expect(readFloatTable(BYTES, FLOAT_TABLE_AT).values).toEqual(REFERENCE_FLOATS);
  });

  it('should return the end offset of the table', () => {
    expect(readFloatTable(BYTES, FLOAT_TABLE_AT).end).toBe(INTEGER_TABLE_AT);
  });

  it('should return an empty array when the table is empty', () => {
    expect(readFloatTable(new Uint8Array(4), 0).values).toEqual([]);
  });
});
