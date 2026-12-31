import ts from 'typescript';
import { describe, expect, it } from 'vitest';

import { toLine } from './to-line';

const openSource = (text: string): ts.SourceFile =>
  ts.createSourceFile('spec.ts', text, ts.ScriptTarget.ES2022, true);

describe('toLine', () => {
  it('should return 1 for the first line', () => {
    expect(toLine(openSource('const a = 1;\n'), 0)).toBe(1);
  });

  it('should return 2 for the second line', () => {
    expect(toLine(openSource('const a = 1;\nconst b = 2;\n'), 13)).toBe(2);
  });

  it('should return the same line number for two positions in one line', () => {
    expect([
      toLine(openSource('const a = 1;\n'), 6),
      toLine(openSource('const a = 1;\n'), 11),
    ]).toEqual([1, 1]);
  });

  it('should return the current line for a newline character', () => {
    expect(toLine(openSource('const a = 1;\nconst b = 2;\n'), 12)).toBe(1);
  });

  it('should count an empty line', () => {
    expect(toLine(openSource('const a = 1;\n\nconst b = 2;\n'), 14)).toBe(3);
  });

  it('should return the last line for a position at the end of the file', () => {
    expect(toLine(openSource('a;\nb;\nc;\n'), 8)).toBe(3);
  });
});
