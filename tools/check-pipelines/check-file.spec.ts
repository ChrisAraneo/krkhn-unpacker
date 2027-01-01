import { filter, map } from 'lodash-es';
import { size } from 'lodash-es';
import ts from 'typescript';
import { describe, expect, it } from 'vitest';

import { checkFile } from './check-file';
import type { FileFacts } from './types/file-facts';
import type { Violation } from './types/violation';

const openSource = (text: string): ts.SourceFile =>
  ts.createSourceFile('spec.ts', text, ts.ScriptTarget.ES2022, true);

const toFacts = (text: string, isSpec = false): FileFacts => ({
  file: 'libs/x/src/a.ts',
  source: openSource(text),
  isBarrel: false,
  isSpec,
});

const toRules = (text: string, isSpec = false): string[] =>
  map(checkFile(toFacts(text, isSpec)), (v) => v.rule);

const toOf = (text: string, rule: string, isSpec = false): Violation[] =>
  filter(checkFile(toFacts(text, isSpec)), (v) => v.rule === rule);

const LONG = 'let someNumber = ' + '1 + '.repeat(40) + '1;\n';

describe('checkFile', () => {
  it('should return an empty array when the file has no violations', () => {
    expect(checkFile(toFacts('export interface Thing {\n  a: number;\n}\n'))).toEqual([]);
  });

  it('should report a violation of a node', () => {
    expect(toRules('export const readThing = (): number => {\n  return 1;\n};\n')).toContain(
      'FP-BLOCK-BODY',
    );
  });

  it('should return the line number of the node', () => {
    expect(toOf('const a = 1;\nlet b = 2;\n', 'FP-LET')[0].line).toBe(2);
  });

  it('should return the file path', () => {
    expect(toOf('let b = 2;\n', 'FP-LET')[0].file).toBe('libs/x/src/a.ts');
  });

  it('should return the text of the node', () => {
    expect(toOf('let b = 2;\n', 'FP-LET')[0].text).toBe('let b = 2;');
  });

  it('should return only the first line of a multi-line node', () => {
    expect(
      toOf('export const readThing = (): number => {\n  return 1;\n};\n', 'FP-BLOCK-BODY')[0].text,
    ).toBe('(): number => {');
  });

  it('should cut the text to 90 characters', () => {
    expect(size(toOf(LONG, 'FP-LET')[0].text)).toBe(90);
  });

  it('should return line 1 and an empty string for a violation of the whole file', () => {
    expect(
      toOf(
        'export const readA = (): number => 1;\nexport const readB = (): number => 2;\n',
        'FP-MULTI-EXPORT',
      )[0],
    ).toEqual({ rule: 'FP-MULTI-EXPORT', file: 'libs/x/src/a.ts', line: 1, text: '' });
  });

  it('should report a line comment', () => {
    expect(
      toOf('// a note\nexport const readThing = (): number => 1;\n', 'FP-COMMENT')[0].line,
    ).toBe(1);
  });

  it('should report a line comment after the last statement', () => {
    expect(size(toOf('export const readThing = (): number => 1;\n// a note\n', 'FP-COMMENT'))).toBe(
      1,
    );
  });

  it('should not report a directive comment', () => {
    expect(
      size(
        toOf(
          '// eslint-disable-next-line\n// @ts-expect-error\n// prettier-ignore\n// style: measured\nexport const readThing = (): number => 1;\n',
          'FP-COMMENT',
        ),
      ),
    ).toBe(0);
  });

  it('should not report a JSDoc comment', () => {
    expect(
      size(toOf('/** A thing. */\nexport const readThing = (): number => 1;\n', 'FP-COMMENT')),
    ).toBe(0);
  });

  it('should not report a comment in a spec file', () => {
    expect(
      size(toOf('// a note\nexport const readThing = (): number => 1;\n', 'FP-COMMENT', true)),
    ).toBe(0);
  });

  it('should report an unused import', () => {
    expect(
      toOf(
        "import { map } from 'lodash-es';\nexport const readThing = (): number => 1;\n",
        'FP-UNUSED-IMPORT',
      )[0].text,
    ).toBe('map');
  });

  it('should not report a used import', () => {
    expect(
      size(
        toOf(
          "import { map } from 'lodash-es';\nexport const readThings = (xs: number[]): number[] => map(xs, (x) => x);\n",
          'FP-UNUSED-IMPORT',
        ),
      ),
    ).toBe(0);
  });

  it('should report all kinds of violations in one file', () => {
    expect(
      toRules(
        "import { map } from 'lodash-es';\n// a note\nexport const thing = (): number => {\n  let a = 1;\n  return a;\n};\n",
      ),
    ).toEqual([
      'FP-BLOCK-BODY',
      'FP-LET',
      'FP-VERB',
      'FP-NO-SPEC',
      'FP-COMMENT',
      'FP-UNUSED-IMPORT',
    ]);
  });
});
