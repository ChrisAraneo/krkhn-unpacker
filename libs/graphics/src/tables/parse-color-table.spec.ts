import { size } from 'lodash-es';
import { describe, expect, it } from 'vitest';

import { createFilledBytes, getByte, matchBytes } from '@krkhn/common';
import { parseColorTable } from './parse-color-table';
import { createReferenceTableBytes } from './internal/reference-table.testutil';

describe('parseColorTable', () => {
  it('should return 32768 entries', () => {
    expect(size(parseColorTable(createReferenceTableBytes())?.entries ?? new Uint8Array())).toBe(
      32768,
    );
  });

  it('should return the entries unchanged', () => {
    expect(
      matchBytes(
        parseColorTable(createReferenceTableBytes())?.entries ?? new Uint8Array(),
        createReferenceTableBytes(),
      ),
    ).toBe(true);
  });

  it('should read the last entry', () => {
    expect(
      getByte(parseColorTable(createReferenceTableBytes())?.entries ?? new Uint8Array(), 32767),
    ).toBe(255);
  });

  it('should ignore the bytes after the table', () => {
    expect(size(parseColorTable(createFilledBytes(40000, 7))?.entries ?? new Uint8Array())).toBe(
      32768,
    );
  });

  it('should return undefined when the file is too short', () => {
    expect(parseColorTable(createFilledBytes(32767, 0))).toBeUndefined();
  });

  it('should return undefined when the byte array is empty', () => {
    expect(parseColorTable(new Uint8Array([]))).toBeUndefined();
  });
});
