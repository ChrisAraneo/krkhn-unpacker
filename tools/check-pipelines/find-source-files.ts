import { readdirSync, statSync } from 'node:fs';
import { basename, join } from 'node:path';
import { endsWith, filter, flatMap, includes, map } from 'lodash-es';
import { SKIPPED_DIRECTORIES } from './consts';

export const findSourceFiles = (directory: string): string[] =>
  flatMap(
    filter(
      map(readdirSync(directory), (entry) => join(directory, entry)),
      (entry) => !includes(SKIPPED_DIRECTORIES, basename(entry)),
    ),
    (entry) =>
      statSync(entry).isDirectory()
        ? findSourceFiles(entry)
        : filter([entry], (file) => endsWith(file, '.ts') && !endsWith(file, '.d.ts')),
  );
