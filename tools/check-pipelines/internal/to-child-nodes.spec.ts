import { map } from 'lodash-es';
import { size } from 'lodash-es';
import ts from 'typescript';
import { describe, expect, it } from 'vitest';

import { toChildNodes } from './to-child-nodes';

const openSource = (text: string): ts.SourceFile =>
  ts.createSourceFile('spec.ts', text, ts.ScriptTarget.ES2022, true);

const toKinds = (nodes: readonly ts.Node[]): string[] =>
  map(nodes, (node) => ts.SyntaxKind[node.kind]);

describe('toChildNodes', () => {
  it('should return the statements of a source file', () => {
    expect(toKinds(toChildNodes(openSource('const a = 1;\nconst b = 2;\n')))).toEqual([
      'FirstStatement',
      'FirstStatement',
    ]);
  });

  it('should return an empty array when the file is empty', () => {
    expect(size(toChildNodes(openSource('')))).toBe(0);
  });

  it('should return the children and the tokens of a statement', () => {
    const file = openSource('let a = 1;\n');

    expect(toKinds(toChildNodes(file.statements[0]))).toEqual([
      'VariableDeclarationList',
      'SemicolonToken',
    ]);
  });

  it('should return the tokens of an expression', () => {
    const file = openSource('const a = 1 + 2;\n');
    const declaration = (file.statements[0] as ts.VariableStatement).declarationList
      .declarations[0];

    expect(toKinds(toChildNodes(declaration.initializer as ts.Node))).toEqual([
      'FirstLiteralToken',
      'PlusToken',
      'FirstLiteralToken',
    ]);
  });

  it('should return an empty array for a token without children', () => {
    const file = openSource('const a = 1;\n');
    const declaration = (file.statements[0] as ts.VariableStatement).declarationList
      .declarations[0];

    expect(size(toChildNodes(declaration.initializer as ts.Node))).toBe(0);
  });
});
