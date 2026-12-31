import { join as joinText, map, sortBy, split } from 'lodash-es';
import { size } from 'lodash-es';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, relative, sep } from 'node:path';
import { describe, expect, it } from 'vitest';

import { findFilesUnder } from './find-files-under';

const toDir = (): string => mkdtempSync(join(tmpdir(), 'krkhn-under-'));

const toRemoved = (dir: string): void => {
  rmSync(dir, { recursive: true, force: true });
};

const toTree = (dir: string, paths: string[]): void => {
  map(paths, (path) => {
    const file = join(dir, ...path.split('/'));
    mkdirSync(join(file, '..'), { recursive: true });
    writeFileSync(file, 'export const a = 1;\n', 'utf8');

    return file;
  });
};

const toFound = (dir: string): string[] =>
  ((out: string[]) => (
    findFilesUnder(dir, out),
    sortBy(map(out, (f) => joinText(split(relative(dir, f), sep), '/')))
  ))([]);

describe('findFilesUnder', () => {
  it('should find the .ts files of a directory', () => {
    const dir = toDir();
    toTree(dir, ['a.ts', 'b.ts']);
    const found = toFound(dir);
    toRemoved(dir);

    expect(found).toEqual(['a.ts', 'b.ts']);
  });

  it('should find the .ts files of subdirectories', () => {
    const dir = toDir();
    toTree(dir, ['a.ts', 'core/b.ts', 'core/deep/c.ts']);
    const found = toFound(dir);
    toRemoved(dir);

    expect(found).toEqual(['a.ts', 'core/b.ts', 'core/deep/c.ts']);
  });

  it('should ignore files that are not .ts files', () => {
    const dir = toDir();
    toTree(dir, ['a.ts', 'b.js', 'c.json']);
    const found = toFound(dir);
    toRemoved(dir);

    expect(found).toEqual(['a.ts']);
  });

  it('should ignore .d.ts files', () => {
    const dir = toDir();
    toTree(dir, ['a.ts', 'b.d.ts']);
    const found = toFound(dir);
    toRemoved(dir);

    expect(found).toEqual(['a.ts']);
  });

  it('should ignore node_modules and dist', () => {
    const dir = toDir();
    toTree(dir, ['a.ts', 'node_modules/x/b.ts', 'dist/c.ts']);
    const found = toFound(dir);
    toRemoved(dir);

    expect(found).toEqual(['a.ts']);
  });

  it('should add the files to the given array', () => {
    const dir = toDir();
    toTree(dir, ['a.ts']);
    const out = ['kept.ts'];
    findFilesUnder(dir, out);
    toRemoved(dir);

    expect([out[0], size(out)]).toEqual(['kept.ts', 2]);
  });

  it('should not add files when the directory is empty', () => {
    const dir = toDir();
    const found = toFound(dir);
    toRemoved(dir);

    expect(size(found)).toBe(0);
  });
});
