import { spawnSync } from 'node:child_process';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, sep } from 'node:path';
import { describe, expect, it } from 'vitest';

import { join as joinText, size, split } from 'lodash-es';
import { logLines } from './log-lines';

const TSX = join(process.cwd(), 'node_modules', 'tsx', 'dist', 'cli.mjs');

const MODULE = join(process.cwd(), 'apps', 'krkhn-unpacker', 'src', 'console', 'log-lines.ts');

const toSaid = (lines: readonly string[]): string => {
  const script = join(mkdtempSync(join(tmpdir(), 'krkhn-')), 'say.ts');
  writeFileSync(
    script,
    `import { logLines } from ${JSON.stringify(joinText(split(MODULE, sep), '/'))};
logLines(${JSON.stringify(lines)});
`,
  );
  return spawnSync(process.execPath, [TSX, script], {
    cwd: process.cwd(),
    encoding: 'utf8',
  }).stdout;
};

describe('logLines', () => {
  it('should return the number of lines', () => {
    expect(logLines([''])).toBe(1);
  });

  it('should return 0 when the array is empty', () => {
    expect(logLines([])).toBe(0);
  });

  it('should write each line with a newline after it', () => {
    expect(toSaid(['one', 'two'])).toBe('one\ntwo\n');
  });

  it('should write Polish letters as UTF-8', () => {
    expect(toSaid(['zażółć gęślą jaźń'])).toBe('zażółć gęślą jaźń\n');
  });

  it('should add a newline after the last line', () => {
    expect(toSaid(['only'])).toBe('only\n');
  });

  it('should write an empty string as an empty line', () => {
    expect(toSaid(['one', '', 'two'])).toBe('one\n\ntwo\n');
  });

  it('should write all lines before the process exits', () => {
    expect(size(toSaid(['a', 'b', 'c', 'd', 'e']))).toBe(10);
  });
});
