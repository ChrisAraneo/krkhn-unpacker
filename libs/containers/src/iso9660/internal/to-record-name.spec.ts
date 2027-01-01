import { describe, expect, it } from 'vitest';

import { toBytesFromText } from '@krkhn/common';
import { toRecordName } from './to-record-name';

describe('toRecordName', () => {
  it('should remove the version number after the semicolon', () => {
    expect(toRecordName(toBytesFromText('DATA.RES;1'))).toBe('DATA.RES');
  });

  it('should remove the dot at the end of the name', () => {
    expect(toRecordName(toBytesFromText('GAME.;1'))).toBe('GAME');
  });

  it('should not change a name without a version and a dot', () => {
    expect(toRecordName(toBytesFromText('DATA'))).toBe('DATA');
  });

  it('should return an empty string when the byte array is empty', () => {
    expect(toRecordName(toBytesFromText(''))).toBe('');
  });
});
