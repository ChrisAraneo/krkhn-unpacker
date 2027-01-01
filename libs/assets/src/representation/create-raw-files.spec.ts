import { size } from 'lodash-es';
import { describe, expect, it } from 'vitest';

import { matchBytes } from '@krkhn/common';
import { SUFFIX_NONE } from './consts';
import { createRawFiles } from './create-raw-files';

const DATA = new Uint8Array([1, 2, 3, 4]);

describe('createRawFiles', () => {
  it('should return one file with no suffix', () => {
    expect([size(createRawFiles(DATA)), createRawFiles(DATA)[0]?.suffix]).toEqual([1, SUFFIX_NONE]);
  });

  it('should not change the bytes', () => {
    expect(matchBytes(createRawFiles(DATA)[0]?.bytes ?? new Uint8Array(), DATA)).toBe(true);
  });

  it('should mark the file as editable', () => {
    expect(createRawFiles(DATA)[0]?.editable).toBe(true);
  });
});
