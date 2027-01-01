import { describe, expect, it } from 'vitest';

import { getDouble } from './get-double';

const toBytes = (value: number): Uint8Array => {
  const data = new Uint8Array(8);

  new DataView(data.buffer).setFloat64(0, value, true);

  return data;
};

describe('getDouble', () => {
  it('should read an integer', () => {
    expect(getDouble(toBytes(15), 0)).toBe(15);
  });

  it('should read a fraction', () => {
    expect(getDouble(toBytes(0.5), 0)).toBe(0.5);
  });

  it('should read a negative number', () => {
    expect(getDouble(toBytes(-1), 0)).toBe(-1);
  });

  it('should read 0', () => {
    expect(getDouble(new Uint8Array(8), 0)).toBe(0);
  });

  it('should return 0 when there are not enough bytes', () => {
    expect(getDouble(new Uint8Array(4), 0)).toBe(0);
  });

  it('should return 0 when the offset is negative', () => {
    expect(getDouble(new Uint8Array(8), -1)).toBe(0);
  });
});
