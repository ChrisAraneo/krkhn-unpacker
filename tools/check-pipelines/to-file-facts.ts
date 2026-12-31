import { readFileSync } from 'node:fs';
import { relative, resolve } from 'node:path';
import { endsWith, replace, some } from 'lodash-es';
import ts from 'typescript';
import type { FileFacts } from './types/file-facts';

const ROOT = resolve(import.meta.dirname, '..', '..');

const SPEC_SUFFIXES: readonly string[] = Object.freeze(['.spec.ts', '.test.ts', '.testutil.ts']);

const toSlashes = (text: string): string => replace(text, /\\/g, '/');

export const toFileFacts = (file: string): FileFacts => ({
  file: toSlashes(relative(ROOT, file)),
  source: ts.createSourceFile(file, readFileSync(file, 'utf8'), ts.ScriptTarget.ES2022, true),
  isBarrel: endsWith(toSlashes(file), '/src/index.ts'),
  isSpec: some(SPEC_SUFFIXES, (suffix) => endsWith(file, suffix)),
});
