import * as fs from 'node:fs';
import * as path from 'node:path';
import ts from 'typescript';
import { ROOT } from './check-style/consts';
import { check } from './check-style/check';
import { getDefaultFiles } from './check-style/get-default-files';
import { findFilesUnder } from './check-style/find-files-under';
import { size } from 'lodash-es';

const args = process.argv.slice(2);
const files: string[] = [];
if (size(args) === 0) {
  files.push(...getDefaultFiles());
} else {
  for (const a of args) {
    const p = path.resolve(a);
    if (fs.statSync(p).isDirectory()) findFilesUnder(p, files);
    else files.push(p);
  }
}
const cfg = ts.parseJsonConfigFileContent(
  ts.readConfigFile(path.join(ROOT, 'tsconfig.base.json'), ts.sys.readFile).config,
  ts.sys,
  ROOT,
);
const program = ts.createProgram(files, { ...cfg.options, noEmit: true });
let n = 0;
for (const f of files) {
  for (const msg of check(program, f)) {
    console.log(msg);
    n++;
  }
}
console.log(`${size(files)} files, ${n} style violations`);
process.exit(n > 0 ? 1 : 0);
