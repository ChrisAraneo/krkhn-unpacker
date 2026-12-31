import { existsSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { endsWith, filter, find, map, reduce, toLower } from 'lodash-es';
import { tryCatch } from 'ramda';
import { pipe } from 'remeda';
import { match } from 'ts-pattern';
import { EXECUTABLE_SUFFIX, IMAGE_SUFFIX, SEARCH_DEPTH } from './consts';
import type { Dirent } from 'node:fs';
import type { GamePaths } from './types/game-paths';

const toEntries = (directory: string): readonly Dirent[] =>
  tryCatch(
    () => readdirSync(directory, { withFileTypes: true }),
    (): readonly Dirent[] => [],
  )();

const findDirectories = (directory: string): readonly string[] =>
  map(
    filter(toEntries(directory), (entry) => entry.isDirectory()),
    (entry) => join(directory, entry.name),
  );

const findFile = (directory: string, isWanted: (name: string) => boolean): string | undefined =>
  pipe(
    find(toEntries(directory), (entry) => entry.isFile() && isWanted(toLower(entry.name))),
    (entry) =>
      match(entry)
        .with(undefined, (): string | undefined => undefined)
        .otherwise((found) => join(directory, found.name)),
  );

const hasExecutable = (directory: string, name: string): boolean =>
  findFile(directory, (entry) => entry === toLower(`${name}${EXECUTABLE_SUFFIX}`)) !== undefined;

const findImageFile = (directory: string): string | undefined =>
  findFile(directory, (entry) => endsWith(entry, toLower(IMAGE_SUFFIX)));

const findInstall = (given: string, name: string, depth: number): string | undefined =>
  match(hasExecutable(given, name))
    .with(true, (): string | undefined => given)
    .otherwise(() =>
      match(depth <= 0)
        .with(true, (): string | undefined => undefined)
        .otherwise(() => findUnder(findDirectories(given), name, depth - 1)),
    );

const findUnder = (
  directories: readonly string[],
  name: string,
  depth: number,
): string | undefined =>
  reduce<string, string | undefined>(
    directories,
    (found, directory) =>
      match(found)
        .with(undefined, () => findInstall(directory, name, depth))
        .otherwise(() => found),
    undefined,
  );

const toImageDirectories = (given: string, install: string | undefined): readonly string[] => [
  given,
  ...findDirectories(given),
  ...match(install)
    .with(undefined, (): readonly string[] => [])
    .otherwise((found) => [found, dirname(found), dirname(dirname(found))]),
];

const findImage = (given: string, install: string | undefined): string | undefined =>
  reduce<string, string | undefined>(
    toImageDirectories(given, install),
    (found, directory) =>
      match(found)
        .with(undefined, () => findImageFile(directory))
        .otherwise(() => found),
    undefined,
  );

const toFound = (given: string, name: string): GamePaths =>
  pipe(findInstall(given, name, SEARCH_DEPTH), (install) => ({
    install,
    image: findImage(given, install),
  }));

export const findGamePaths = (given: string, name: string): GamePaths =>
  match(endsWith(toLower(given), IMAGE_SUFFIX) && existsSync(given))
    .with(true, (): GamePaths => ({
      install: findInstall(dirname(given), name, SEARCH_DEPTH),
      image: given,
    }))
    .otherwise(() => toFound(given, name));
