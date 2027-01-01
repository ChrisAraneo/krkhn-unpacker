import { join as joinText, map, sortBy, split } from 'lodash-es';
import { size } from 'lodash-es';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, relative, sep } from 'node:path';
import { describe, expect, it } from 'vitest';

import { findSourceFiles } from './find-source-files';

const toDir = (): string => mkdtempSync(join(tmpdir(), 'krkhn-find-'));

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
  sortBy(map(findSourceFiles(dir), (file) => joinText(split(relative(dir, file), sep), '/')));

describe('findSourceFiles', () => {
  it('should return the .ts files of a directory', () => {
    const dir = toDir();
    toTree(dir, ['a.ts', 'b.ts']);
    const found = toFound(dir);
    toRemoved(dir);

    expect(found).toEqual(['a.ts', 'b.ts']);
  });

  it('should return the .ts files of subdirectories', () => {
    const dir = toDir();
    toTree(dir, ['a.ts', 'src/b.ts', 'src/core/c.ts']);
    const found = toFound(dir);
    toRemoved(dir);

    expect(found).toEqual(['a.ts', 'src/b.ts', 'src/core/c.ts']);
  });

  it('should ignore files that are not .ts files', () => {
    const dir = toDir();
    toTree(dir, ['a.ts', 'b.js', 'c.json', 'README.md']);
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

  it('should ignore node_modules, dist and .nx', () => {
    const dir = toDir();
    toTree(dir, ['a.ts', 'node_modules/x/b.ts', 'dist/c.ts', '.nx/cache/d.ts']);
    const found = toFound(dir);
    toRemoved(dir);

    expect(found).toEqual(['a.ts']);
  });

  it('should ignore goref and walkthrough', () => {
    const dir = toDir();
    toTree(dir, ['a.ts', 'goref/main.ts', 'walkthrough/run.ts']);
    const found = toFound(dir);
    toRemoved(dir);

    expect(found).toEqual(['a.ts']);
  });

  it('should ignore a skipped directory inside a subdirectory', () => {
    const dir = toDir();
    toTree(dir, ['a.ts', 'libs/x/node_modules/b.ts']);
    const found = toFound(dir);
    toRemoved(dir);

    expect(found).toEqual(['a.ts']);
  });

  it('should not ignore a directory when its name only starts with a skipped name', () => {
    const dir = toDir();
    toTree(dir, ['a.ts', 'distribution/b.ts']);
    const found = toFound(dir);
    toRemoved(dir);

    expect(found).toEqual(['a.ts', 'distribution/b.ts']);
  });

  it('should return an empty array when the directory is empty', () => {
    const dir = toDir();
    const found = toFound(dir);
    toRemoved(dir);

    expect(size(found)).toBe(0);
  });

  it('should return an empty array when there are only skipped directories', () => {
    const dir = toDir();
    toTree(dir, ['dist/a.ts']);
    const found = toFound(dir);
    toRemoved(dir);

    expect(size(found)).toBe(0);
  });
});
