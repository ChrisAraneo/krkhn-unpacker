import { describe, expect, it } from 'vitest';

import { getDeltaValue } from './get-delta-value';

describe('getDeltaValue', () => {
  it('should return a positive value for byte 1', () => {
    expect(getDeltaValue(1)).toBe(5);
  });

  it('should return a negative value for byte 128', () => {
    expect(getDeltaValue(128)).toBe(-1);
  });

  it('should return the lowest value for byte 255', () => {
    expect(getDeltaValue(255)).toBe(-31327);
  });

  it('should return 0 when the byte is out of range', () => {
    expect([getDeltaValue(256), getDeltaValue(-1)]).toEqual([0, 0]);
  });
});
