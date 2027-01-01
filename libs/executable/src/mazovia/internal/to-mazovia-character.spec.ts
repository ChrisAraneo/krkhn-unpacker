import { describe, expect, it } from 'vitest';

import { toMazoviaCharacter } from './to-mazovia-character';

describe('toMazoviaCharacter', () => {
  it('should convert an ASCII byte to the same character', () => {
    expect(toMazoviaCharacter(0x41)).toBe('A');
  });

  it('should convert a byte to a Polish letter', () => {
    expect(toMazoviaCharacter(0xa7)).toBe('ż');
  });

  it('should convert byte 0x80 to the first character of the upper half', () => {
    expect(toMazoviaCharacter(0x80)).toBe('Ç');
  });

  it('should convert byte 0xff to a non-breaking space', () => {
    expect(toMazoviaCharacter(0xff)).toBe(String.fromCharCode(0xa0));
  });

  it('should return an empty string when the byte is out of range', () => {
    expect(toMazoviaCharacter(0x100)).toBe('');
  });
});
