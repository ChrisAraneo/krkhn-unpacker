import { describe, expect, it } from 'vitest';

import { toBytesFromBase64 } from './to-bytes-from-base64';

describe('toBytesFromBase64', () => {
  it('should decode a base64 string to an array of bytes', () => {
    expect([...toBytesFromBase64('bGxycw==')]).toEqual([0x6c, 0x6c, 0x72, 0x73]);
  });

  it('should return an empty array when the input is an empty string', () => {
    expect([...toBytesFromBase64('')]).toEqual([]);
  });
});
