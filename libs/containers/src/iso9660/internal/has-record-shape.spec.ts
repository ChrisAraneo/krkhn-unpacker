import { describe, expect, it } from 'vitest';

import { patchBytes, sliceBytes } from '@krkhn/common';
import { hasRecordShape } from './has-record-shape';
import { FILE_SECTOR, createRecord } from './reference-image.testutil';

const createFileRecord = (): Uint8Array => createRecord('A.TXT;1', false, FILE_SECTOR, 3);

describe('hasRecordShape', () => {
  it('should return true for a valid record', () => {
    expect(hasRecordShape(createFileRecord(), 0)).toBe(true);
  });

  it('should return false when the record length is too small', () => {
    expect(hasRecordShape(patchBytes(createFileRecord(), 0, new Uint8Array([33])), 0)).toBe(false);
  });

  it('should return false when the record is longer than the data', () => {
    expect(hasRecordShape(sliceBytes(createFileRecord(), 0, 36), 0)).toBe(false);
  });

  it('should return false when the name is longer than the record', () => {
    expect(hasRecordShape(patchBytes(createFileRecord(), 32, new Uint8Array([200])), 0)).toBe(
      false,
    );
  });

  it('should return false for a file with more than one extent', () => {
    expect(hasRecordShape(patchBytes(createFileRecord(), 25, new Uint8Array([0x80])), 0)).toBe(
      false,
    );
  });

  it('should return false when all bytes are 0', () => {
    expect(hasRecordShape(new Uint8Array(2048), 0)).toBe(false);
  });
});
