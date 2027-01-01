import { map } from 'lodash-es';
import { size } from 'lodash-es';
import ts from 'typescript';
import { describe, expect, it } from 'vitest';

import { toUnusedImports } from './to-unused-imports';

const openSource = (text: string): ts.SourceFile =>
  ts.createSourceFile('spec.ts', text, ts.ScriptTarget.ES2022, true);

const unusedNames = (text: string): string[] =>
  map(toUnusedImports(openSource(text)), (name) => name.text);

describe('toUnusedImports', () => {
  it('should return an unused named import', () => {
    expect(unusedNames("import { size } from 'lodash-es';\nexport const one = 1;\n")).toEqual([
      'size',
    ]);
  });

  it('should return an empty array when the import is used', () => {
    expect(
      unusedNames(
        "import { size } from 'lodash-es';\nexport const n = (x: number[]) => size(x);\n",
      ),
    ).toEqual([]);
  });

  it('should return only the unused name of an import list', () => {
    expect(
      unusedNames(
        "import { filter, map } from 'lodash-es';\nexport const f = (x: number[]) => map(x, (y) => y);\n",
      ),
    ).toEqual(['filter']);
  });

  it('should return an unused type import', () => {
    expect(unusedNames("import type { Image } from './image';\nexport const one = 1;\n")).toEqual([
      'Image',
    ]);
  });

  it('should return an empty array when a type import is used', () => {
    expect(
      unusedNames("import type { Image } from './image';\nexport const f = (i: Image) => i;\n"),
    ).toEqual([]);
  });

  it('should return an unused default import', () => {
    expect(unusedNames("import ts from 'typescript';\nexport const one = 1;\n")).toEqual(['ts']);
  });

  it('should return an unused namespace import', () => {
    expect(unusedNames("import * as path from 'node:path';\nexport const one = 1;\n")).toEqual([
      'path',
    ]);
  });

  it('should return the local name of a renamed import', () => {
    expect(
      unusedNames("import { size as count } from 'lodash-es';\nexport const one = 1;\n"),
    ).toEqual(['count']);
  });

  it('should ignore a side-effect import', () => {
    expect(unusedNames("import './register';\nexport const one = 1;\n")).toEqual([]);
  });

  it('should count a JSDoc @link as a use', () => {
    expect(
      unusedNames(
        "import type { Image } from './image';\n/** See {@link Image}. */\nexport const one = 1;\n",
      ),
    ).toEqual([]);
  });

  it('should count a JSDoc @see as a use', () => {
    expect(
      unusedNames(
        "import type { Image } from './image';\n/** @see Image */\nexport const one = 1;\n",
      ),
    ).toEqual([]);
  });

  it('should count the first name of a JSDoc @link with a dot as a use', () => {
    expect(
      unusedNames(
        "import type { Machine } from '@other/sys';\n/** {@link Machine.LockVRAM} */\nexport const one = 1;\n",
      ),
    ).toEqual([]);
  });

  it('should not count a name in the text of a comment as a use', () => {
    expect(
      unusedNames(
        "import type { Mixer } from '@other/sys';\n/** On top of sys.Mixer. */\nexport const one = 1;\n",
      ),
    ).toEqual(['Mixer']);
  });

  it('should not count a string literal with the same text as a use', () => {
    expect(
      unusedNames("import { struct } from './struct';\nexport type T = { k: 'struct' };\n"),
    ).toEqual(['struct']);
  });

  it('should count a property with the same name as a use', () => {
    expect(
      unusedNames("import { size } from 'lodash-es';\nexport const o = { size: 1 };\n"),
    ).toEqual([]);
  });

  it('should not count the import itself as a use', () => {
    expect(size(toUnusedImports(openSource("import { size } from 'lodash-es';\n")))).toBe(1);
  });

  it('should return an empty array when the file has no imports', () => {
    expect(unusedNames('export const one = 1;\n')).toEqual([]);
  });

  it('should not count another import of the same name as a use', () => {
    expect(
      unusedNames(
        "import { size } from 'lodash-es';\nimport { size as n } from 'lodash-es';\nexport const o = n;\n",
      ),
    ).toEqual(['size']);
  });
});
