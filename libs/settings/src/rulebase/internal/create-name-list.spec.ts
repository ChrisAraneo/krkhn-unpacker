import { size } from 'lodash-es';
import { describe, expect, it } from 'vitest';

import { toBytesFromText } from '@krkhn/common';
import { createNameList } from './create-name-list';

describe('createNameList', () => {
  it('should split the names at null terminators', () => {
    expect(createNameList(toBytesFromText('send\u0000get-WN\u0000'))).toEqual(['send', 'get-WN']);
  });

  it('should keep an empty string in the middle of the table', () => {
    expect(createNameList(toBytesFromText('FALSE\u0000\u0000oddz\u0000'))).toEqual([
      'FALSE',
      '',
      'oddz',
    ]);
  });

  it('should return an empty array when the table is empty', () => {
    expect(size(createNameList(new Uint8Array([])))).toBe(0);
  });

  it('should return one name when the table has one name', () => {
    expect(createNameList(toBytesFromText('send\u0000'))).toEqual(['send']);
  });
});
