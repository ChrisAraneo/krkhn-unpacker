import { describe, expect, it } from 'vitest';

import { createDeflatedBytes } from './create-deflated-bytes';
import { createInflatedBytes } from './create-inflated-bytes';
import { matchBytes } from 'libs/common/src/bytes/match-bytes';
import { toBytesFromText } from 'libs/common/src/bytes/to-bytes-from-text';

const PLAIN = toBytesFromText('Zazolc gesla jazn, zazolc gesla jazn.');

describe('createInflatedBytes', () => {
  it('should inflate deflated bytes back to the original bytes', () => {
    expect(
      matchBytes(createInflatedBytes(createDeflatedBytes(PLAIN)) ?? new Uint8Array(), PLAIN),
    ).toBe(true);
  });

  it('should return undefined when the bytes are not a deflate stream', () => {
    expect(createInflatedBytes(toBytesFromText('not a stream at all'))).toBeUndefined();
  });

  it('should return undefined when the stream is truncated', () => {
    expect(createInflatedBytes(createDeflatedBytes(PLAIN).subarray(0, 6))).toBeUndefined();
  });

  it('should return undefined when the byte array is empty', () => {
    expect(createInflatedBytes(new Uint8Array())).toBeUndefined();
  });
});
