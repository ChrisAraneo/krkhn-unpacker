import { readdirSync, statSync } from 'node:fs';
import { join, posix, relative, sep } from 'node:path';
import { flatMap, join as joinText, split } from 'lodash-es';
import { tryCatch } from 'ramda';
import { pipe } from 'remeda';
import { match } from 'ts-pattern';

const toPosix = (path: string): string => joinText(split(path, sep), posix.sep);

const isDirectory = (path: string): boolean =>
  tryCatch(
    () => statSync(path).isDirectory(),
    () => false,
  )();

const toEntries = (directory: string): readonly string[] =>
  tryCatch(
    () => readdirSync(directory),
    (): readonly string[] => [],
  )();

const walk = (root: string, directory: string): readonly string[] =>
  flatMap(toEntries(directory), (entry) =>
    pipe(join(directory, entry), (full) =>
      match(isDirectory(full))
        .with(true, () => walk(root, full))
        .otherwise((): readonly string[] => [toPosix(relative(root, full))]),
    ),
  );

export const findInstallFiles = (root: string): readonly string[] => walk(root, root);
