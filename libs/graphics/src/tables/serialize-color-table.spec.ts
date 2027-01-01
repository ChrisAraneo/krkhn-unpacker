import { describe, expect, it } from 'vitest';

import { matchBytes } from '@krkhn/common';
import { parseColorTable } from './parse-color-table';
import { serializeColorTable } from './serialize-color-table';
import { EMPTY_TABLE, createReferenceTableBytes } from './internal/reference-table.testutil';

describe('serializeColorTable', () => {
  it('should return the original bytes', () => {
    const bytes = createReferenceTableBytes();

    expect(matchBytes(serializeColorTable(parseColorTable(bytes) ?? EMPTY_TABLE), bytes)).toBe(
      true,
    );
  });

  it('should return a copy of the entries', () => {
    const table = parseColorTable(createReferenceTableBytes()) ?? EMPTY_TABLE;

    expect(serializeColorTable(table)).not.toBe(table.entries);
  });

  it('should return an empty byte array when the table is empty', () => {
    expect(matchBytes(serializeColorTable(EMPTY_TABLE), new Uint8Array([]))).toBe(true);
  });
});
