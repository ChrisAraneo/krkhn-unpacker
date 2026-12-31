import { existsSync } from 'node:fs';
import { endsWith, filter, map, replace, some, startsWith } from 'lodash-es';
import { size } from 'lodash-es';
import ts from 'typescript';
import { VERBS } from '../consts';

const startsWithVerb = (name: string): boolean =>
  some(
    VERBS,
    (verb) => name === verb || (startsWith(name, verb) && /^[A-Z]/.test(name.slice(size(verb)))),
  );

const isExported = (node: ts.Statement): boolean =>
  some(
    ts.canHaveModifiers(node) ? (ts.getModifiers(node) ?? []) : [],
    (modifier) => modifier.kind === ts.SyntaxKind.ExportKeyword,
  );

const isFunctionValue = (node: ts.Node): boolean =>
  ts.isArrowFunction(node) || ts.isFunctionExpression(node);

const toExportedValueNames = (source: ts.SourceFile): string[] =>
  map(
    filter(
      map(
        filter(
          source.statements,
          (statement) => ts.isVariableStatement(statement) && isExported(statement),
        ),
        (statement) => (statement as ts.VariableStatement).declarationList.declarations[0],
      ),
      (declaration) => Boolean(declaration),
    ),
    (declaration) => declaration.name.getText(),
  );

const toExportedNames = (source: ts.SourceFile): string[] => [
  ...toExportedValueNames(source),
  ...map(
    filter(
      source.statements,
      (statement) => ts.isFunctionDeclaration(statement) && isExported(statement),
    ),
    (statement) => (statement as ts.FunctionDeclaration).name?.getText() ?? '',
  ),
  ...map(
    filter(
      source.statements,
      (statement) =>
        (ts.isInterfaceDeclaration(statement) || ts.isTypeAliasDeclaration(statement)) &&
        isExported(statement),
    ),
    (statement) => (statement as ts.InterfaceDeclaration).name.getText(),
  ),
];

const declaresFunction = (source: ts.SourceFile): boolean =>
  some(
    source.statements,
    (statement) =>
      ts.isFunctionDeclaration(statement) ||
      (ts.isVariableStatement(statement) &&
        some(statement.declarationList.declarations, (declaration) =>
          declaration.initializer ? isFunctionValue(declaration.initializer) : false,
        )),
  );

const declaresType = (source: ts.SourceFile): boolean =>
  some(
    source.statements,
    (statement) => ts.isInterfaceDeclaration(statement) || ts.isTypeAliasDeclaration(statement),
  );

const exportsFunction = (source: ts.SourceFile): boolean =>
  some(
    source.statements,
    (statement) =>
      isExported(statement) &&
      (ts.isFunctionDeclaration(statement) ||
        (ts.isVariableStatement(statement) &&
          some(statement.declarationList.declarations, (declaration) =>
            declaration.initializer ? isFunctionValue(declaration.initializer) : false,
          ))),
  );

export const toFileRules = (
  file: string,
  source: ts.SourceFile,
  isBarrel: boolean,
  isSpec: boolean,
): string[] =>
  isBarrel || isSpec
    ? []
    : [
        ...(size(toExportedNames(source)) > 1 && !endsWith(file.split('\\').join('/'), '/consts.ts')
          ? ['FP-MULTI-EXPORT']
          : []),
        ...(declaresFunction(source) && declaresType(source) ? ['FP-TYPE-IN-FUNCTION-FILE'] : []),
        ...map(
          filter(toExportedNames(source), (name) => /^[a-z]/.test(name) && !startsWithVerb(name)),
          () => 'FP-VERB',
        ),
        ...(exportsFunction(source) && !existsSync(replace(file, /\.ts$/, '.spec.ts'))
          ? ['FP-NO-SPEC']
          : []),
      ];
