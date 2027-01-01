import { join, resolve } from 'node:path';
import { filter, flatMap, join as joinText, map, startsWith } from 'lodash-es';
import { size } from 'lodash-es';
import { match } from 'ts-pattern';
import { checkFile } from './check-file';
import { findSourceFiles } from './find-source-files';
import { SOURCE_ROOTS } from './consts';
import { toFileFacts } from './to-file-facts';

const ROOT = resolve(import.meta.dirname, '..', '..');

const given = filter(process.argv.slice(2), (argument) => !startsWith(argument, '-'));

const roots = match(size(given))
  .with(0, (): readonly string[] => SOURCE_ROOTS)
  .otherwise(() => given);

console.log(
  joinText(
    map(
      flatMap(
        flatMap(roots, (root) => findSourceFiles(join(ROOT, root))),
        (file) => checkFile(toFileFacts(file)),
      ),
      (violation) => `${violation.rule}\t${violation.file}\t${violation.line}\t${violation.text}`,
    ),
    '\n',
  ),
);
