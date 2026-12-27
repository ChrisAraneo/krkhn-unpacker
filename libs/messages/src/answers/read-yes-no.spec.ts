import { describe, expect, it } from 'vitest';

import { readYesNo } from './read-yes-no';

describe('readYesNo', () => {
  it('should return true for yes', () => {
    expect(readYesNo('yes')).toBe(true);
  });

  it('should return true for y', () => {
    expect(readYesNo('y')).toBe(true);
  });

  it('should return true for tak', () => {
    expect(readYesNo('tak')).toBe(true);
  });

  it('should return true for t', () => {
    expect(readYesNo('t')).toBe(true);
  });

  it('should return false for no', () => {
    expect(readYesNo('no')).toBe(false);
  });

  it('should return false for nie', () => {
    expect(readYesNo('nie')).toBe(false);
  });

  it('should return false for n', () => {
    expect(readYesNo('n')).toBe(false);
  });

  it('should ignore the letter case', () => {
    expect(readYesNo('TAK')).toBe(true);
  });

  it('should trim the spaces around the answer', () => {
    expect(readYesNo('  no  ')).toBe(false);
  });

  it('should return undefined when the answer is an empty string', () => {
    expect(readYesNo('')).toBe(undefined);
  });

  it('should return undefined when the answer is undefined', () => {
    expect(readYesNo(undefined)).toBe(undefined);
  });

  it('should return undefined when the answer is not yes or no', () => {
    expect(readYesNo('maybe')).toBe(undefined);
  });
});
