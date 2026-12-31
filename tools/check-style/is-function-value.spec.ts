import ts from 'typescript';
import { describe, expect, it } from 'vitest';

import { isFunctionValue } from './is-function-value';

const openValue = (text: string): ts.Expression =>
  ((source: ts.SourceFile) =>
    (source.statements[0] as ts.VariableStatement).declarationList.declarations[0]
      .initializer as ts.Expression)(
    ts.createSourceFile('spec.ts', 'const v = ' + text + ';\n', ts.ScriptTarget.ES2022, true),
  );

describe('isFunctionValue', () => {
  it('should return true for an arrow function', () => {
    expect(isFunctionValue(openValue('() => 1'))).toBe(true);
  });

  it('should return true for a function expression', () => {
    expect(isFunctionValue(openValue('function () { return 1; }'))).toBe(true);
  });

  it('should return true for a named function expression', () => {
    expect(isFunctionValue(openValue('function go() { return 1; }'))).toBe(true);
  });

  it('should return true for a function in parentheses', () => {
    expect(isFunctionValue(openValue('(() => 1)'))).toBe(true);
  });

  it('should return true for a function with an as cast', () => {
    expect(isFunctionValue(openValue('(() => 1) as () => number'))).toBe(true);
  });

  it('should return true for a function with satisfies', () => {
    expect(isFunctionValue(openValue('(() => 1) satisfies () => number'))).toBe(true);
  });

  it('should return true for a function with a cast and nested parentheses', () => {
    expect(isFunctionValue(openValue('(((() => 1) as () => number))'))).toBe(true);
  });

  it('should return false for a number and a string', () => {
    expect([isFunctionValue(openValue('1')), isFunctionValue(openValue("'text'"))]).toEqual([
      false,
      false,
    ]);
  });

  it('should return false for a function call', () => {
    expect(isFunctionValue(openValue('go()'))).toBe(false);
  });

  it('should return false for an identifier', () => {
    expect(isFunctionValue(openValue('go'))).toBe(false);
  });

  it('should return false for an object with a function property', () => {
    expect(isFunctionValue(openValue('{ go: () => 1 }'))).toBe(false);
  });
});
