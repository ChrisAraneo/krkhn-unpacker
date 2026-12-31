import ts from 'typescript';
import { describe, expect, it } from 'vitest';

import { isFunctionType } from './is-function-type';

const openType = (text: string): ts.TypeNode | undefined =>
  ((source: ts.SourceFile) => (source.statements[0] as ts.TypeAliasDeclaration).type)(
    ts.createSourceFile('spec.ts', 'type T = ' + text + ';\n', ts.ScriptTarget.ES2022, true),
  );

describe('isFunctionType', () => {
  it('should return true for a function type', () => {
    expect(isFunctionType(openType('() => void'))).toBe(true);
  });

  it('should return true for a function type with a parameter', () => {
    expect(isFunctionType(openType('(x: number) => string'))).toBe(true);
  });

  it('should return true for a constructor type', () => {
    expect(isFunctionType(openType('new () => object'))).toBe(true);
  });

  it('should return true for a function type in parentheses', () => {
    expect(isFunctionType(openType('(() => void)'))).toBe(true);
  });

  it('should return true for a union of a function and null', () => {
    expect(isFunctionType(openType('(() => void) | null'))).toBe(true);
  });

  it('should return true when one of three union members is a function', () => {
    expect(isFunctionType(openType('number | string | (() => void)'))).toBe(true);
  });

  it('should return false for a number type and an array type', () => {
    expect([isFunctionType(openType('number')), isFunctionType(openType('string[]'))]).toEqual([
      false,
      false,
    ]);
  });

  it('should return false for a union without functions', () => {
    expect(isFunctionType(openType('number | string | null'))).toBe(false);
  });

  it('should return false for an object with a function property', () => {
    expect(isFunctionType(openType('{ go: () => void }'))).toBe(false);
  });

  it('should return false for undefined', () => {
    expect(isFunctionType(undefined)).toBe(false);
  });
});
