import { describe, expect, it } from 'vitest';

import { matchBytes } from '@krkhn/common';
import { SUFFIX_NONE } from './consts';
import { readRawBytes } from './read-raw-bytes';

const DATA = new Uint8Array([1, 2, 3, 4]);

describe('readRawBytes', () => {
  it('should return the original bytes', () => {
    expect(matchBytes(readRawBytes(new Map([[SUFFIX_NONE, DATA]])) ?? new Uint8Array(), DATA)).toBe(
      true,
    );
  });

  it('should return undefined when the file is missing', () => {
    expect(readRawBytes(new Map())).toBeUndefined();
  });
});
