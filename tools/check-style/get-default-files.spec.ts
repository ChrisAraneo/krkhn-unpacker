import { existsSync, readdirSync } from 'node:fs';
import { join, resolve, sep } from 'node:path';
import {
  endsWith,
  every,
  filter,
  includes,
  join as joinText,
  map,
  size,
  some,
  split,
} from 'lodash-es';
import { describe, expect, it } from 'vitest';

import { getDefaultFiles } from './get-default-files';

const ROOT = resolve(import.meta.dirname, '..', '..');

const FOUND: string[] = map(getDefaultFiles(), (file) => joinText(split(file, sep), '/'));

const countUnder = (part: string): number => size(filter(FOUND, (file) => includes(file, part)));

const hasSource = (directory: string): boolean =>
  existsSync(join(ROOT, directory)) &&
  some(readdirSync(join(ROOT, directory), { recursive: true }), (name) =>
    endsWith(String(name), '.ts'),
  );

const toSourceDirectories = (top: string): string[] =>
  filter(
    map(readdirSync(join(ROOT, top)), (name) => `${top}/${name}/src`),
    (directory) => hasSource(directory),
  );

describe('getDefaultFiles', () => {
  it('should return files of libs/common and libs/containers', () => {
    expect([countUnder('libs/common/src') > 0, countUnder('libs/containers/src') > 0]).toEqual([
      true,
      true,
    ]);
  });

  it('should return files of every library with source files', () => {
    expect(filter(toSourceDirectories('libs'), (directory) => countUnder(directory) === 0)).toEqual(
      [],
    );
  });

  it('should return files of every application with source files', () => {
    expect(filter(toSourceDirectories('apps'), (directory) => countUnder(directory) === 0)).toEqual(
      [],
    );
  });

  it('should return only .ts files', () => {
    expect(every(FOUND, (file) => endsWith(file, '.ts'))).toBe(true);
  });

  it('should not return .d.ts files', () => {
    expect(some(FOUND, (file) => endsWith(file, '.d.ts'))).toBe(false);
  });

  it('should return only files inside a src directory', () => {
    expect(every(FOUND, (file) => includes(file, '/src/'))).toBe(true);
  });

  it('should not return files from node_modules', () => {
    expect(some(FOUND, (file) => includes(file, 'node_modules'))).toBe(false);
  });

  it('should not return files from tools', () => {
    expect(some(FOUND, (file) => includes(file, '/tools/'))).toBe(false);
  });

  it('should return more than 100 files', () => {
    expect(size(FOUND) > 100).toBe(true);
  });
});
