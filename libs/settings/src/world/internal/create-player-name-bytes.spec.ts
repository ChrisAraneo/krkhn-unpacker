import { size } from 'lodash-es';
import { describe, expect, it } from 'vitest';

import { createPlayerNameBytes } from './create-player-name-bytes';

const ORIGINAL = new Uint8Array([0x4b, 0x72, 0x69, 0x73, 0x00, 0x20, 0x65, 0x00, 0x00, 0x00, 0x00]);

describe('createPlayerNameBytes', () => {
  it('should return 11 bytes', () => {
    expect(size(createPlayerNameBytes(ORIGINAL, 'Kris'))).toBe(11);
  });

  it('should return the original bytes when the name is not changed', () => {
    expect(createPlayerNameBytes(ORIGINAL, 'Kris')).toEqual(ORIGINAL);
  });

  it('should keep the old bytes after a shorter name', () => {
    expect(createPlayerNameBytes(ORIGINAL, 'Jan')).toEqual(
      new Uint8Array([0x4a, 0x61, 0x6e, 0x00, 0x00, 0x20, 0x65, 0x00, 0x00, 0x00, 0x00]),
    );
  });

  it('should write a name of 11 characters without a null terminator', () => {
    expect(createPlayerNameBytes(ORIGINAL, 'Krzysztofff')).toEqual(
      new Uint8Array([0x4b, 0x72, 0x7a, 0x79, 0x73, 0x7a, 0x74, 0x6f, 0x66, 0x66, 0x66]),
    );
  });

  it('should return 11 bytes when the name is too long', () => {
    expect(size(createPlayerNameBytes(ORIGINAL, 'Nieprzebrany'))).toBe(11);
  });

  it('should write a null terminator and keep the old bytes when the name is an empty string', () => {
    expect(createPlayerNameBytes(ORIGINAL, '')).toEqual(
      new Uint8Array([0x00, 0x72, 0x69, 0x73, 0x00, 0x20, 0x65, 0x00, 0x00, 0x00, 0x00]),
    );
  });
});
