import { size } from 'lodash-es';
import { describe, expect, it } from 'vitest';

import { matchBytes } from './match-bytes';
import { toBytesFromSamples } from './to-bytes-from-samples';

describe('toBytesFromSamples', () => {
  it('should write each sample as two little-endian bytes', () => {
    expect(
      matchBytes(
        toBytesFromSamples(new Int16Array([0x0201, 0x0403])),
        new Uint8Array([0x01, 0x02, 0x03, 0x04]),
      ),
    ).toBe(true);
  });

  it('should write negative samples as signed 16-bit numbers', () => {
    expect(
      matchBytes(
        toBytesFromSamples(new Int16Array([-1, -32768])),
        new Uint8Array([0xff, 0xff, 0x00, 0x80]),
      ),
    ).toBe(true);
  });

  it('should return an empty byte array when there are no samples', () => {
    expect(size(toBytesFromSamples(new Int16Array([])))).toBe(0);
  });
});
