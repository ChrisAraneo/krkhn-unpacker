import { size } from 'lodash-es';
import { describe, expect, it } from 'vitest';

import { toSamplesFromBytes } from './to-samples-from-bytes';

describe('toSamplesFromBytes', () => {
  it('should read each pair of bytes as a little-endian number', () => {
    expect([...toSamplesFromBytes(new Uint8Array([0x00, 0x01, 0x34, 0x12]))]).toEqual([
      256, 0x1234,
    ]);
  });

  it('should read values above 0x7fff as negative numbers', () => {
    expect([...toSamplesFromBytes(new Uint8Array([0xff, 0xff, 0x00, 0x80]))]).toEqual([-1, -32768]);
  });

  it('should ignore an odd byte at the end', () => {
    expect(size(toSamplesFromBytes(new Uint8Array([0x01, 0x02, 0x03])))).toBe(1);
  });

  it('should return an empty array when the byte array is empty', () => {
    expect(size(toSamplesFromBytes(new Uint8Array()))).toBe(0);
  });

  it('should read 0 and the maximum value 32767', () => {
    expect([...toSamplesFromBytes(new Uint8Array([0x00, 0x00, 0xff, 0x7f]))]).toEqual([0, 32767]);
  });
});
