import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import ts from 'typescript';
import { describe, expect, it } from 'vitest';

import { toFileRules } from './to-file-rules';

const openSource = (text: string): ts.SourceFile =>
  ts.createSourceFile('spec.ts', text, ts.ScriptTarget.ES2022, true);

const toRules = (text: string, file = 'libs/x/src/a.ts'): string[] =>
  toFileRules(file, openSource(text), false, false);

const toDir = (): string => mkdtempSync(join(tmpdir(), 'krkhn-rules-'));

const toRemoved = (dir: string): void => {
  rmSync(dir, { recursive: true, force: true });
};

const ONE_FUNCTION = 'export const readThing = (): number => 1;\n';

describe('toFileRules', () => {
  it('should return an empty array for a barrel and a spec file', () => {
    expect([
      toFileRules(
        'libs/x/src/index.ts',
        openSource('export const a = 1;\nexport const b = 2;\n'),
        true,
        false,
      ),
      toFileRules(
        'libs/x/src/a.spec.ts',
        openSource('export const a = 1;\nexport const b = 2;\n'),
        false,
        true,
      ),
    ]).toEqual([[], []]);
  });

  it('should return FP-MULTI-EXPORT when a file has two exports', () => {
    expect(
      toRules('export const readA = (): number => 1;\nexport const readB = (): number => 2;\n'),
    ).toContain('FP-MULTI-EXPORT');
  });

  it('should not return FP-MULTI-EXPORT when a file has one export', () => {
    expect(toRules(ONE_FUNCTION)).not.toContain('FP-MULTI-EXPORT');
  });

  it('should not return FP-MULTI-EXPORT for a consts.ts file', () => {
    expect(
      toRules(
        'export const A = 1;\nexport const B = 2;\nexport const C = 3;\n',
        'libs/x/src/consts.ts',
      ),
    ).not.toContain('FP-MULTI-EXPORT');
  });

  it('should count a type as an export', () => {
    expect(
      toRules(
        'export interface Thing {\n  a: number;\n}\nexport const readThing = (): number => 1;\n',
      ),
    ).toContain('FP-MULTI-EXPORT');
  });

  it('should return FP-TYPE-IN-FUNCTION-FILE when a file has a type and a function', () => {
    expect(
      toRules(
        'interface Thing {\n  a: number;\n}\nexport const readThing = (t: Thing): number => t.a;\n',
      ),
    ).toContain('FP-TYPE-IN-FUNCTION-FILE');
  });

  it('should not return FP-TYPE-IN-FUNCTION-FILE when a file has only a type', () => {
    expect(toRules('export interface Thing {\n  a: number;\n}\n')).not.toContain(
      'FP-TYPE-IN-FUNCTION-FILE',
    );
  });

  it('should return FP-VERB when a name does not start with a verb', () => {
    expect(toRules('export const thing = (): number => 1;\n')).toContain('FP-VERB');
  });

  it('should not return FP-VERB when a name starts with a verb', () => {
    expect(toRules(ONE_FUNCTION)).not.toContain('FP-VERB');
  });

  it('should return FP-VERB when a name only starts with the letters of a verb', () => {
    expect(toRules('export const tothing = (): number => 1;\n')).toContain('FP-VERB');
  });

  it('should not return FP-VERB when a name is only a verb', () => {
    expect(toRules('export const run = (): number => 1;\n')).not.toContain('FP-VERB');
  });

  it('should not return FP-VERB for a type name', () => {
    expect(toRules('export interface Thing {\n  a: number;\n}\n')).not.toContain('FP-VERB');
  });

  it('should return FP-VERB for each name without a verb', () => {
    expect(
      toRules(
        'export const thing = (): number => 1;\nexport const other = (): number => 2;\n',
        'libs/x/src/consts.ts',
      ),
    ).toEqual(['FP-VERB', 'FP-VERB', 'FP-NO-SPEC']);
  });

  it('should return FP-NO-SPEC when a function has no spec file', () => {
    const dir = toDir();
    writeFileSync(join(dir, 'a.ts'), ONE_FUNCTION, 'utf8');
    const rules = toRules(ONE_FUNCTION, join(dir, 'a.ts'));
    toRemoved(dir);

    expect(rules).toContain('FP-NO-SPEC');
  });

  it('should not return FP-NO-SPEC when a function has a spec file', () => {
    const dir = toDir();
    writeFileSync(join(dir, 'a.ts'), ONE_FUNCTION, 'utf8');
    writeFileSync(join(dir, 'a.spec.ts'), 'export const a = 1;\n', 'utf8');
    const rules = toRules(ONE_FUNCTION, join(dir, 'a.ts'));
    toRemoved(dir);

    expect(rules).not.toContain('FP-NO-SPEC');
  });

  it('should not return FP-NO-SPEC when a file does not export a function', () => {
    const dir = toDir();
    const rules = toRules('export interface Thing {\n  a: number;\n}\n', join(dir, 'a.ts'));
    toRemoved(dir);

    expect(rules).not.toContain('FP-NO-SPEC');
  });

  it('should not return FP-NO-SPEC for a consts.ts file', () => {
    const dir = toDir();
    const rules = toRules('export const A = 1;\n', join(dir, 'consts.ts'));
    toRemoved(dir);

    expect(rules).not.toContain('FP-NO-SPEC');
  });
});
