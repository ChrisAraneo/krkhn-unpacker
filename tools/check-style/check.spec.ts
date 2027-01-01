import { join as joinText, map, replace } from 'lodash-es';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, relative } from 'node:path';

import { ROOT } from './consts';
import ts from 'typescript';
import { describe, expect, it } from 'vitest';

import { check } from './check';

const SOURCE = joinText(
  [
    'export class Thing {}',
    'export const anonymous = class {};',
    'export interface WithMethod {',
    '  go(): void;',
    '}',
    'export interface WithFunctionProperty {',
    '  go: () => void;',
    '}',
    'export interface WithOptionalFunction {',
    '  go: (() => void) | null;',
    '}',
    'export interface WithData {',
    '  a: number;',
    '}',
    'export const withMethod = {',
    '  go(): void {',
    '    return;',
    '  },',
    '};',
    'export const withFunctionProperty = { go: (): void => undefined };',
    'export const withAccessor = {',
    '  get a(): number {',
    '    return 1;',
    '  },',
    '};',
    'export const allowed = { go: (): void => undefined }; // style: allow',
    'export const passed = [1, 2].map((x) => x + 1);',
    'export const withData = { a: 1 };',
  ],
  '\n',
);

const toReported = (): string[] => {
  const dir = mkdtempSync(join(tmpdir(), 'krkhn-style-'));
  const file = join(dir, 'a.ts');
  writeFileSync(file, SOURCE + '\n', 'utf8');
  const program = ts.createProgram([file], {
    target: ts.ScriptTarget.ES2022,
    strict: true,
    noEmit: true,
  });
  const reported = map(check(program, file), (message) =>
    replace(message, relative(ROOT, file) + ':', ''),
  );
  rmSync(dir, { recursive: true, force: true });

  return reported;
};

const REPORTED = toReported();

describe('check', () => {
  it('should report a class', () => {
    expect(REPORTED).toContain('1:1: class');
  });

  it('should report a class without a name', () => {
    expect(REPORTED).toContain('2:26: class');
  });

  it('should report a method in an interface', () => {
    expect(REPORTED).toContain('4:3: method in a type: go');
  });

  it('should report a function property in an interface', () => {
    expect(REPORTED).toContain('7:3: function-typed property: go');
  });

  it('should report a function property that can be null', () => {
    expect(REPORTED).toContain('10:3: function-typed property: go');
  });

  it('should report a method in an object', () => {
    expect(REPORTED).toContain('16:3: method in an object literal: go');
  });

  it('should report a function property in an object', () => {
    expect(REPORTED).toContain('20:39: function-valued property: go');
  });

  it('should report a getter', () => {
    expect(REPORTED).toContain('22:3: accessor');
  });

  it('should not report a line with a "style: allow" comment', () => {
    expect(REPORTED).not.toContain('25:28: function-valued property: go');
  });

  it('should not report a callback', () => {
    expect(map(REPORTED, (r) => r.startsWith('26:'))).not.toContain(true);
  });

  it('should not report an interface or an object without functions', () => {
    expect(map(REPORTED, (r) => r.startsWith('13:') || r.startsWith('27:'))).not.toContain(true);
  });

  it('should report each violation once and nothing else', () => {
    expect(REPORTED).toEqual([
      '1:1: class',
      '2:26: class',
      '4:3: method in a type: go',
      '7:3: function-typed property: go',
      '10:3: function-typed property: go',
      '16:3: method in an object literal: go',
      '20:39: function-valued property: go',
      '22:3: accessor',
    ]);
  });
});
