import { includes } from 'lodash-es';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

import { toFileFacts } from './to-file-facts';

const toDir = (): string => mkdtempSync(join(tmpdir(), 'krkhn-facts-'));

const toRemoved = (dir: string): void => {
  rmSync(dir, { recursive: true, force: true });
};

const toFile = (dir: string, parts: string[], text = 'export const a = 1;\n'): string => {
  const path = join(dir, ...parts);
  mkdirSync(join(path, '..'), { recursive: true });
  writeFileSync(path, text, 'utf8');

  return path;
};

describe('toFileFacts', () => {
  it('should parse the given file', () => {
    const dir = toDir();
    const facts = toFileFacts(toFile(dir, ['a.ts'], 'export const a = 1;\n'));
    toRemoved(dir);

    expect(facts.source.getFullText()).toBe('export const a = 1;\n');
  });

  it('should return nodes that can read their own text', () => {
    const dir = toDir();
    const facts = toFileFacts(toFile(dir, ['a.ts'], 'export const a = 1;\n'));
    const text = facts.source.statements[0].getText(facts.source);
    toRemoved(dir);

    expect(text).toBe('export const a = 1;');
  });

  it('should return a path with forward slashes', () => {
    const dir = toDir();
    const facts = toFileFacts(toFile(dir, ['libs', 'x', 'src', 'a.ts']));
    toRemoved(dir);

    expect([facts.file.endsWith('libs/x/src/a.ts'), includes(facts.file, '\\')]).toEqual([
      true,
      false,
    ]);
  });

  it('should set isBarrel to true for the index file of a library', () => {
    const dir = toDir();
    const facts = toFileFacts(toFile(dir, ['libs', 'x', 'src', 'index.ts']));
    toRemoved(dir);

    expect(facts.isBarrel).toBe(true);
  });

  it('should set isBarrel to false for an index file in a subdirectory', () => {
    const dir = toDir();
    const facts = toFileFacts(toFile(dir, ['libs', 'x', 'src', 'core', 'index.ts']));
    toRemoved(dir);

    expect(facts.isBarrel).toBe(false);
  });

  it('should set isBarrel to false for a normal file', () => {
    const dir = toDir();
    const facts = toFileFacts(toFile(dir, ['libs', 'x', 'src', 'a.ts']));
    toRemoved(dir);

    expect(facts.isBarrel).toBe(false);
  });

  it('should set isSpec to true for .spec.ts, .test.ts and .testutil.ts files', () => {
    const dir = toDir();
    const spec = toFileFacts(toFile(dir, ['a.spec.ts']));
    const test = toFileFacts(toFile(dir, ['b.test.ts']));
    const fixture = toFileFacts(toFile(dir, ['c.testutil.ts']));
    toRemoved(dir);

    expect([spec.isSpec, test.isSpec, fixture.isSpec]).toEqual([true, true, true]);
  });

  it('should set isSpec to false for a normal file', () => {
    const dir = toDir();
    const facts = toFileFacts(toFile(dir, ['a.ts']));
    toRemoved(dir);

    expect(facts.isSpec).toBe(false);
  });

  it('should set isSpec to false when spec is only a part of the file name', () => {
    const dir = toDir();
    const facts = toFileFacts(toFile(dir, ['to-spec-text.ts']));
    toRemoved(dir);

    expect(facts.isSpec).toBe(false);
  });
});
