import { fromPairs, join, map } from 'lodash-es';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join as joinPath } from 'node:path';
import ts from 'typescript';
import { describe, expect, it } from 'vitest';

import { isCallable } from './is-callable';

const CASES: readonly (readonly string[])[] = Object.freeze([
  ['plainFunction', '() => void'],
  ['functionOfSomething', '(x: number) => string'],
  ['callableObject', '{ (x: number): string; cache: object }'],
  ['unionOfFunctions', '(() => void) | ((x: number) => void)'],
  ['functionOrNothing', '(() => void) | null'],
  ['number', 'number'],
  ['unionOfPlainTypes', 'number | string | null'],
  ['objectHoldingFunction', '{ go: () => void }'],
  ['arrayOfFunctions', '(() => void)[]'],
]);

const toSource = (): string =>
  join(
    map(
      CASES,
      ([name, type]) =>
        'export type T_' +
        name +
        ' = ' +
        type +
        ';\nexport const v_' +
        name +
        ': T_' +
        name +
        ' = null as never;',
    ),
    '\n',
  ) + '\n';

const toAnswers = (): Record<string, boolean> => {
  const dir = mkdtempSync(joinPath(tmpdir(), 'krkhn-callable-'));
  const file = joinPath(dir, 'a.ts');
  writeFileSync(file, toSource(), 'utf8');
  const program = ts.createProgram([file], {
    target: ts.ScriptTarget.ES2022,
    strict: true,
    noEmit: true,
  });
  const checker = program.getTypeChecker();
  const source = program.getSourceFile(file) as ts.SourceFile;
  const answers = fromPairs(
    map(CASES, ([name], i) => [
      name,
      isCallable(
        checker,
        checker.getTypeAtLocation(
          (source.statements[i * 2 + 1] as ts.VariableStatement).declarationList.declarations[0]
            .name,
        ),
      ),
    ]),
  );
  rmSync(dir, { recursive: true, force: true });

  return answers;
};

const ANSWERS = toAnswers();

describe('isCallable', () => {
  it('should return true for a function type', () => {
    expect(ANSWERS.plainFunction).toBe(true);
  });

  it('should return true for a function type with a parameter', () => {
    expect(ANSWERS.functionOfSomething).toBe(true);
  });

  it('should return true for an object type with a call signature', () => {
    expect(ANSWERS.callableObject).toBe(true);
  });

  it('should return true for a union of functions', () => {
    expect(ANSWERS.unionOfFunctions).toBe(true);
  });

  it('should return true for a union of a function and null', () => {
    expect(ANSWERS.functionOrNothing).toBe(true);
  });

  it('should return false for a number type', () => {
    expect(ANSWERS.number).toBe(false);
  });

  it('should return false for a union without functions', () => {
    expect(ANSWERS.unionOfPlainTypes).toBe(false);
  });

  it('should return false for an object with a function property', () => {
    expect(ANSWERS.objectHoldingFunction).toBe(false);
  });

  it('should return false for an array of functions', () => {
    expect(ANSWERS.arrayOfFunctions).toBe(false);
  });
});
