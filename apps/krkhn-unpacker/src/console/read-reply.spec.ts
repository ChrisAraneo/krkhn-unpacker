import { spawnSync } from 'node:child_process';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, sep } from 'node:path';
import { describe, expect, it } from 'vitest';

import { join as joinText, split, times } from 'lodash-es';

const TSX = join(process.cwd(), 'node_modules', 'tsx', 'dist', 'cli.mjs');

const MODULE = join(process.cwd(), 'apps', 'krkhn-unpacker', 'src', 'console', 'read-reply.ts');

const toRead = (typed: string, count: number): readonly string[] => {
  const script = join(mkdtempSync(join(tmpdir(), 'krkhn-')), 'ask.ts');
  writeFileSync(
    script,
    `import { readReply } from ${JSON.stringify(joinText(split(MODULE, sep), '/'))};
const said = [${joinText(
      times(count, () => 'readReply()'),
      ', ',
    )}];
process.stdout.write(JSON.stringify(said));
`,
  );
  return JSON.parse(
    spawnSync(process.execPath, [TSX, script], {
      cwd: process.cwd(),
      encoding: 'utf8',
      input: typed,
    }).stdout,
  );
};

describe('readReply', () => {
  it('should return the typed line', () => {
    expect(toRead('yes\n', 1)).toEqual(['yes']);
  });

  it('should remove the newline character', () => {
    expect(toRead('2\n', 1)).toEqual(['2']);
  });

  it('should remove the carriage return character', () => {
    expect(toRead('tak\r\n', 1)).toEqual(['tak']);
  });

  it('should return an empty string when the line is empty', () => {
    expect(toRead('\n', 1)).toEqual(['']);
  });

  it('should return one line per call in the typed order', () => {
    expect(toRead('tak\r\n2\r\n', 2)).toEqual(['tak', '2']);
  });

  it('should read Polish letters as UTF-8', () => {
    expect(toRead('polski ząb\n', 1)).toEqual(['polski ząb']);
  });

  it('should return an empty string when there is no input', () => {
    expect(toRead('', 2)).toEqual(['', '']);
  });
});
