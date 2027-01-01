import { describe, expect, it } from 'vitest';

import { readPrisoner } from './read-prisoner';

describe('readPrisoner', () => {
  it('should read all fields of a prisoner', () => {
    expect(readPrisoner(new Uint8Array([0x21, 0x02, 0x0a, 0x00, 0x14, 0x00]), 0)).toEqual({
      type: 0x21,
      owner: 2,
      x: 10,
      y: 20,
    });
  });

  it('should return type -1 for an empty slot', () => {
    expect(readPrisoner(new Uint8Array([0xff, 0x00, 0x00, 0x00, 0x00, 0x00]), 0).type).toBe(-1);
  });

  it('should read negative x and y values', () => {
    expect(readPrisoner(new Uint8Array([0x21, 0x00, 0xff, 0xff, 0xff, 0xff]), 0)).toEqual({
      type: 0x21,
      owner: 0,
      x: -1,
      y: -1,
    });
  });

  it('should read from the given offset', () => {
    expect(readPrisoner(new Uint8Array([0, 0, 0, 0, 0, 0, 0x22, 1, 2, 0, 3, 0]), 6).type).toBe(
      0x22,
    );
  });
});
