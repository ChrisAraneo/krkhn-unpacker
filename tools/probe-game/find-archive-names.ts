import { readdirSync } from 'node:fs';
import { join, posix, relative, sep } from 'node:path';

const ARCHIVE_SUFFIX = '.RES';

const findFiles = (root: string, directory: string): string[] =>
  readdirSync(directory, { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory()
      ? findFiles(root, join(directory, entry.name))
      : [relative(root, join(directory, entry.name)).split(sep).join(posix.sep)],
  );

export const findArchiveNames = (install: string): string[] =>
  findFiles(install, install).filter((path) => path.toUpperCase().endsWith(ARCHIVE_SUFFIX));
