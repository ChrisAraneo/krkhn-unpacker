import { repeat, size } from 'lodash-es';
import { describe, expect, it } from 'vitest';

import { CD_PATH_ROOM } from '../consts';
import { createCdPathBytes } from './create-cd-path-bytes';

describe('createCdPathBytes', () => {
  it('should write the path and a null terminator', () => {
    expect(createCdPathBytes('D:\\')).toEqual(new Uint8Array([0x44, 0x3a, 0x5c, 0x00]));
  });

  it('should write only a null terminator when the path is an empty string', () => {
    expect(createCdPathBytes('')).toEqual(new Uint8Array([0x00]));
  });

  it('should cut a path that is too long', () => {
    expect(size(createCdPathBytes(repeat('x', 200)))).toBe(CD_PATH_ROOM + 1);
  });

  it('should write a null terminator after a cut path', () => {
    expect(createCdPathBytes(repeat('x', 200))[CD_PATH_ROOM]).toBe(0);
  });
});
