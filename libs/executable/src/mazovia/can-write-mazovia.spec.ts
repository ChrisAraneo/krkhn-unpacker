import { describe, expect, it } from 'vitest';

import { canWriteMazovia } from './can-write-mazovia';

describe('canWriteMazovia', () => {
  it('should return true for Polish text', () => {
    expect(canWriteMazovia('Zamek Krzyżacki ĄĆĘŁŃÓŚŹŻ ąćęłńóśźż')).toBe(true);
  });

  it('should return true for English text', () => {
    expect(canWriteMazovia('The castle has fallen.')).toBe(true);
  });

  it('should return false when a character is not in the code page', () => {
    expect(canWriteMazovia('Zamek — wielki')).toBe(false);
  });

  it('should return true for an empty string', () => {
    expect(canWriteMazovia('')).toBe(true);
  });
});
