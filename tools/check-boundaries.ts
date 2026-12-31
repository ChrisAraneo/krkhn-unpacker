import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import * as path from 'node:path';
import {
  endsWith,
  filter,
  flatMap,
  includes,
  isEmpty,
  join,
  map,
  size,
  some,
  sortBy,
  startsWith,
  uniq,
} from 'lodash-es';
import { match } from 'ts-pattern';
import ts from 'typescript';
import { ALIAS_PREFIX, COMMON_LIB, ROOT, SKIPPED_DIRECTORIES } from './check-boundaries/consts';

const findFiles = (directory: string): string[] =>
  flatMap(
    filter(
      map(readdirSync(directory), (entry) => path.join(directory, entry)),
      (entry) => !includes(SKIPPED_DIRECTORIES, path.basename(entry)),
    ),
    (entry) =>
      match(statSync(entry).isDirectory())
        .with(true, () => findFiles(entry))
        .otherwise(() => (endsWith(entry, '.ts') ? [entry] : [])),
  );

const toPosix = (file: string): string => path.relative(ROOT, file).split(path.sep).join('/');

const toOwner = (file: string): string =>
  join(
    map([0, 1], (part) => toPosix(file).split('/')[part]),
    '/',
  );

const toLibName = (owner: string): string =>
  match(startsWith(owner, 'libs/'))
    .with(true, () => owner.slice(size('libs/')))
    .otherwise(() => '');

const toImports = (file: string): string[] =>
  flatMap(
    ts.createSourceFile(file, readFileSync(file, 'utf8'), ts.ScriptTarget.ES2022, true).statements,
    (statement) =>
      (ts.isImportDeclaration(statement) || ts.isExportDeclaration(statement)) &&
      statement.moduleSpecifier !== undefined &&
      ts.isStringLiteral(statement.moduleSpecifier)
        ? [statement.moduleSpecifier.text]
        : [],
  );

const toAliasTarget = (specifier: string): string =>
  match(startsWith(specifier, ALIAS_PREFIX))
    .with(true, () => specifier.slice(size(ALIAS_PREFIX)))
    .otherwise(() => '');

const isBarrel = (file: string): boolean => /^libs\/[^/]+\/src\/index\.ts$/.test(toPosix(file));

const toModuleFolder = (file: string): string =>
  path.dirname(toPosix(file)).replace(/\/internal$/, '');

const toRelativeViolations = (file: string, specifier: string): string[] =>
  ((resolved: string): string[] => [
    ...(startsWith(resolved, `${toOwner(file)}/`)
      ? []
      : [`BOUNDARY-ESCAPES   ${toPosix(file)} -> ${specifier}`]),
    ...(includes(`${resolved}/`.split('/'), 'internal') &&
    !startsWith(`${resolved}/`, `${toModuleFolder(file)}/`)
      ? [`BOUNDARY-INTERNAL  ${toPosix(file)} -> ${specifier}`]
      : []),
  ])(path.posix.normalize(path.posix.join(path.dirname(toPosix(file)), specifier)));

const toAliasViolations = (file: string, specifier: string): string[] =>
  ((target: string): string[] =>
    match(isEmpty(target))
      .with(true, (): string[] => [])
      .otherwise(() => [
        ...(target === toLibName(toOwner(file))
          ? [`BOUNDARY-SELF-ALIAS ${toPosix(file)} -> ${specifier}`]
          : []),
        ...(toLibName(toOwner(file)) === COMMON_LIB
          ? [`BOUNDARY-COMMON    ${toPosix(file)} -> ${specifier}`]
          : []),
      ]))(toAliasTarget(specifier));

const toFileViolations = (file: string): string[] =>
  flatMap(toImports(file), (specifier) => [
    ...(startsWith(specifier, ALIAS_PREFIX) ? toAliasViolations(file, specifier) : []),
    ...(startsWith(specifier, '.') ? toRelativeViolations(file, specifier) : []),
    ...(/(^|\/)libs\/[^/]+\/src\/.+/.test(specifier) && !isBarrel(specifier)
      ? [`BOUNDARY-PAST-BARREL ${toPosix(file)} -> ${specifier}`]
      : []),
    ...(includes(specifier.split('/'), 'apps')
      ? [`BOUNDARY-APP-IMPORT ${toPosix(file)} -> ${specifier}`]
      : []),
  ]);

const toLibEdges = (files: readonly string[]): [string, string][] =>
  uniq(
    flatMap(files, (file) =>
      map(
        filter(
          map(toImports(file), toAliasTarget),
          (target) => !isEmpty(target) && !isEmpty(toLibName(toOwner(file))),
        ),
        (target): [string, string] => [toLibName(toOwner(file)), target],
      ),
    ),
  );

const toCycleViolations = (files: readonly string[]): string[] =>
  map(
    filter(
      toLibEdges(files),
      ([from, to]) =>
        from !== to && some(toLibEdges(files), ([back, there]) => back === to && there === from),
    ),
    ([from, to]) => `BOUNDARY-CYCLE     libs/${from} <-> libs/${to}`,
  );

const toStructureViolations = (libs: readonly string[]): string[] =>
  flatMap(libs, (lib) => [
    ...(existsSync(path.join(ROOT, 'libs', lib, 'src', 'types'))
      ? [`BOUNDARY-SRC-TYPES libs/${lib}/src/types`]
      : []),
    ...(existsSync(path.join(ROOT, 'libs', lib, 'src', 'index.ts'))
      ? []
      : [`BOUNDARY-NO-BARREL libs/${lib}/src/index.ts is missing`]),
  ]);

const toStrayIndexViolations = (files: readonly string[]): string[] =>
  map(
    filter(files, (file) => path.basename(file) === 'index.ts' && !isBarrel(file)),
    (file) => `BOUNDARY-STRAY-INDEX ${toPosix(file)}`,
  );

const FILES: readonly string[] = flatMap(['libs', 'apps'], (root) =>
  existsSync(path.join(ROOT, root)) ? findFiles(path.join(ROOT, root)) : [],
);

const LIBS: readonly string[] = existsSync(path.join(ROOT, 'libs'))
  ? filter(readdirSync(path.join(ROOT, 'libs')), (lib) =>
      statSync(path.join(ROOT, 'libs', lib)).isDirectory(),
    )
  : [];

const VIOLATIONS: readonly string[] = sortBy([
  ...flatMap(FILES, toFileViolations),
  ...toCycleViolations(FILES),
  ...toStructureViolations(LIBS),
  ...toStrayIndexViolations(FILES),
]);

console.log(join(VIOLATIONS, '\n'));
console.log(`${size(FILES)} files, ${size(LIBS)} libs, ${size(VIOLATIONS)} boundary violations`);
process.exit(size(VIOLATIONS) > 0 ? 1 : 0);
