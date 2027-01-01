import { filter, size } from 'lodash-es';
import { describe, expect, it } from 'vitest';

import { MAZOVIA_HIGH_COUNT, MAZOVIA_LOW_FIRST, MAZOVIA_LOW_LAST } from '../consts';
import { createMazoviaCodes } from './create-mazovia-codes';
import { toMazoviaCharacter } from './to-mazovia-character';

const CODES = createMazoviaCodes();

describe('createMazoviaCodes', () => {
  it('should contain the printable ASCII characters', () => {
    expect([CODES.get('A'), CODES.get(' '), CODES.get('~')]).toEqual([0x41, 0x20, 0x7e]);
  });

  it('should contain the Polish letters', () => {
    expect([CODES.get('ż'), CODES.get('Ł')]).toEqual([0xa7, 0x9c]);
  });

  it('should contain the newline character', () => {
    expect(CODES.get('\n')).toBe(0x0a);
  });

  it('should map every character to a byte that converts back to the same character', () => {
    expect(
      filter([...CODES.entries()], ([character, code]) => toMazoviaCharacter(code) !== character),
    ).toEqual([]);
  });

  it('should contain all characters of the code page', () => {
    expect(size(CODES)).toBe(MAZOVIA_HIGH_COUNT + MAZOVIA_LOW_LAST - MAZOVIA_LOW_FIRST + 2);
  });

  it('should not contain an em dash', () => {
    expect(CODES.has('—')).toBe(false);
  });
});
