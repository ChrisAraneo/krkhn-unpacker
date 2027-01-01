import { join, resolve } from 'node:path';
import { filter, flatMap, join as joinText, map } from 'lodash-es';
import { size } from 'lodash-es';
import { checkFile } from './check-file';
import { findSourceFiles } from './find-source-files';
import { SOURCE_ROOTS } from './consts';
import { toFileFacts } from './to-file-facts';

const ROOT = resolve(import.meta.dirname, '..', '..');

const RULE = process.argv[2] ?? '';

const violations = filter(
  flatMap(
    flatMap(SOURCE_ROOTS, (root) => findSourceFiles(join(ROOT, root))),
    (file) => checkFile(toFileFacts(file)),
  ),
  (violation) => violation.rule === RULE,
);

console.log(`${RULE}: ${size(violations)}`);
console.log(
  joinText(
    map(violations, (violation) => `  ${violation.file}:${violation.line}  ${violation.text}`),
    '\n',
  ),
);
