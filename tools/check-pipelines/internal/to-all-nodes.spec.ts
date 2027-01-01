import { filter, map } from 'lodash-es';
import { size } from 'lodash-es';
import ts from 'typescript';
import { describe, expect, it } from 'vitest';

import { toAllNodes } from './to-all-nodes';

const openSource = (text: string): ts.SourceFile =>
  ts.createSourceFile('spec.ts', text, ts.ScriptTarget.ES2022, true);

const toKinds = (text: string): string[] =>
  map(toAllNodes(openSource(text)), (node) => ts.SyntaxKind[node.kind]);

const countKind = (text: string, kind: string): number =>
  size(filter(toKinds(text), (name) => name === kind));

describe('toAllNodes', () => {
  it('should return the source file as the first node', () => {
    expect(toKinds('const a = 1;\n')[0]).toBe('SourceFile');
  });

  it('should return only the source file when the file is empty', () => {
    expect(toKinds('')).toEqual(['SourceFile']);
  });

  it('should return all statements of the file', () => {
    expect(countKind('const a = 1;\nconst b = 2;\n', 'FirstStatement')).toBe(2);
  });

  it('should return the tokens inside a statement', () => {
    expect(countKind('let a = 1;\n', 'LetKeyword')).toBe(1);
  });

  it('should return a deeply nested node', () => {
    expect(
      countKind('export const f = (x: number) => [x, x + 1];\n', 'ArrayLiteralExpression'),
    ).toBe(1);
  });

  it('should not return a JSDoc comment', () => {
    expect(
      countKind('/** A function. */\nexport const f = (): number => 1;\n', 'JSDocComment'),
    ).toBe(0);
  });

  it('should not return a JSDoc tag', () => {
    expect(
      countKind(
        '/**\n * @param x the number\n */\nexport const f = (x: number): number => x;\n',
        'JSDocParameterTag',
      ),
    ).toBe(0);
  });

  it('should return the code after a JSDoc comment', () => {
    expect(
      countKind('/** A function. */\nexport const f = (): number => 1;\n', 'ArrowFunction'),
    ).toBe(1);
  });

  it('should return more nodes for a longer file', () => {
    expect(
      size(toKinds('const a = 1;\n')) < size(toKinds('const a = 1;\nconst b = a + 1;\n')),
    ).toBe(true);
  });
});
