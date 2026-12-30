import { size } from 'lodash-es';
import { describe, expect, it } from 'vitest';

import { createDeflatedBytes } from './create-deflated-bytes';
import { createInflatedBytes } from './create-inflated-bytes';
import { createFilledBytes } from 'libs/common/src/bytes/create-filled-bytes';
import { matchBytes } from 'libs/common/src/bytes/match-bytes';

const PLAIN = createFilledBytes(4096, 0x41);

describe('createDeflatedBytes', () => {
  it('should return bytes that inflate back to the input', () => {
    expect(
      matchBytes(createInflatedBytes(createDeflatedBytes(PLAIN)) ?? new Uint8Array(), PLAIN),
    ).toBe(true);
  });

  it('should compress 4096 equal bytes to less than 100 bytes', () => {
    expect(size(createDeflatedBytes(PLAIN))).toBeLessThan(100);
  });

  it('should return bytes that inflate to an empty byte array when the input is empty', () => {
    expect(
      size(createInflatedBytes(createDeflatedBytes(new Uint8Array())) ?? new Uint8Array([1])),
    ).toBe(0);
  });
});
