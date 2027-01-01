import { describe, expect, it } from 'vitest';

import { findUnwritableCharacters } from './find-unwritable-characters';

describe('findUnwritableCharacters', () => {
  it('should return an empty array for Polish text', () => {
    expect(findUnwritableCharacters('Zamek Krzyżacki ĄĆĘŁŃÓŚŹŻ')).toEqual([]);
  });

  it('should return an em dash', () => {
    expect(findUnwritableCharacters('Zamek — wielki')).toEqual(['—']);
  });

  it('should return curly quotation marks', () => {
    expect(findUnwritableCharacters('„Zamek”')).toEqual(['„', '”']);
  });

  it('should return a repeated character only once', () => {
    expect(findUnwritableCharacters('—a—b—')).toEqual(['—']);
  });

  it('should return an empty array for a line break', () => {
    expect(findUnwritableCharacters('a\r\nb')).toEqual([]);
  });

  it('should return an empty array for an empty string', () => {
    expect(findUnwritableCharacters('')).toEqual([]);
  });
});
