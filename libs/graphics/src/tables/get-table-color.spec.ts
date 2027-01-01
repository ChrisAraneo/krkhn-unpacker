import { describe, expect, it } from 'vitest';

import { parseColorTable } from './parse-color-table';
import { getTableColor } from './get-table-color';
import { EMPTY_TABLE, createReferenceTableBytes } from './internal/reference-table.testutil';

const createTable = () => parseColorTable(createReferenceTableBytes()) ?? EMPTY_TABLE;

describe('getTableColor', () => {
  it('should return the first entry for black', () => {
    expect(getTableColor(createTable(), { red: 0, green: 0, blue: 0 })).toBe(0);
  });

  it('should return the last entry for white', () => {
    expect(getTableColor(createTable(), { red: 255, green: 255, blue: 255 })).toBe(255);
  });

  it('should return entry 16644 for the color 128, 64, 32', () => {
    expect(getTableColor(createTable(), { red: 128, green: 64, blue: 32 })).toBe(16644 % 256);
  });

  it('should return 0 when the table is empty', () => {
    expect(getTableColor(EMPTY_TABLE, { red: 128, green: 64, blue: 32 })).toBe(0);
  });
});
