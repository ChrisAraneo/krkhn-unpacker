import { map } from 'lodash-es';
import { describe, expect, it } from 'vitest';

import { findTextProblems } from './find-text-problems';

describe('findTextProblems', () => {
  it('should return an empty array for a valid text', () => {
    expect(findTextProblems('Ala ma kota', 'Zażółć gęślą jaźń')).toEqual([]);
  });

  it('should return an unwritable problem with the unsupported characters', () => {
    expect(findTextProblems('Ala', 'Жaba')).toEqual([{ kind: 'unwritable', detail: 'Ж' }]);
  });

  it('should return a format problem when the edited text has a new format specifier', () => {
    expect(
      map(findTextProblems('Ala ma kota', 'Ala ma %d kotów'), (problem) => problem.kind),
    ).toEqual(['format']);
  });

  it('should return a format problem when the edited text has a missing format specifier', () => {
    expect(findTextProblems('Masz %d sztuk', 'Masz dużo')).toEqual([
      { kind: 'format', detail: 'd' },
    ]);
  });

  it('should return an empty array when the format specifiers are the same', () => {
    expect(findTextProblems('Masz %d sztuk złota', 'You have %d pieces of gold')).toEqual([]);
  });

  it('should return both problems when the text has both', () => {
    expect(map(findTextProblems('Ala', 'Ж %s'), (problem) => problem.kind)).toEqual([
      'unwritable',
      'format',
    ]);
  });
});
