import { describe, expect, it } from 'vitest';

import { sliceNulTerminated } from './slice-nul-terminated';

describe('sliceNulTerminated', () => {
  it('should return the bytes before the first null byte', () => {
    expect([...sliceNulTerminated(new Uint8Array([0x47, 0x46, 0x58, 0x00, 0x00]))]).toEqual([
      0x47, 0x46, 0x58,
    ]);
  });

  it('should return all bytes when there is no null byte', () => {
    expect([...sliceNulTerminated(new Uint8Array([1, 2, 3]))]).toEqual([1, 2, 3]);
  });

  it('should return an empty byte array when the first byte is a null byte', () => {
    expect([...sliceNulTerminated(new Uint8Array([0x00, 0x41]))]).toEqual([]);
  });

  it('should return an empty byte array when the input is empty', () => {
    expect([...sliceNulTerminated(new Uint8Array([]))]).toEqual([]);
  });
});
