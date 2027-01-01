import { describe, expect, it } from 'vitest';

import { isSelfRecord } from './is-self-record';
import { PARENT_NAME, SELF_NAME } from './reference-image.testutil';

const createRecordNamed = (name: string) => ({ name, isDirectory: true, extent: 17, size: 2048 });

describe('isSelfRecord', () => {
  it('should return true for the self record of a directory', () => {
    expect(isSelfRecord(createRecordNamed(SELF_NAME))).toBe(true);
  });

  it('should return true for the parent record of a directory', () => {
    expect(isSelfRecord(createRecordNamed(PARENT_NAME))).toBe(true);
  });

  it('should return false for a named directory', () => {
    expect(isSelfRecord(createRecordNamed('DATA'))).toBe(false);
  });

  it('should return false for a file', () => {
    expect(isSelfRecord({ name: 'A.TXT', isDirectory: false, extent: 18, size: 3 })).toBe(false);
  });
});
