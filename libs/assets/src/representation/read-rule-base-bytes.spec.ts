import { describe, expect, it } from 'vitest';

import { matchBytes } from '@krkhn/common';
import { SUFFIX_BIN, SUFFIX_LISTING } from './consts';
import { readRuleBaseBytes } from './read-rule-base-bytes';

const DATA = new Uint8Array([1, 2, 3]);

describe('readRuleBaseBytes', () => {
  it('should return the bytes of the BIN file', () => {
    expect(
      matchBytes(readRuleBaseBytes(new Map([[SUFFIX_BIN, DATA]])) ?? new Uint8Array(), DATA),
    ).toBe(true);
  });

  it('should return undefined when there is only a symbols file', () => {
    expect(readRuleBaseBytes(new Map([[SUFFIX_LISTING, DATA]]))).toBeUndefined();
  });
});
