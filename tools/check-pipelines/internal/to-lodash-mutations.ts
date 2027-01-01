import { filter, flatMap, includes, map } from 'lodash-es';
import ts from 'typescript';
import { toAllNodes } from './to-all-nodes';

const WRITERS: readonly string[] = Object.freeze([
  'set',
  'unset',
  'pull',
  'pullAll',
  'remove',
  'fill',
  'reverse',
]);

const TARGET_WRITERS: readonly string[] = Object.freeze(['assign', 'merge']);

const isLodashImport = (node: ts.Statement): node is ts.ImportDeclaration =>
  ts.isImportDeclaration(node) &&
  ts.isStringLiteral(node.moduleSpecifier) &&
  node.moduleSpecifier.text === 'lodash-es';

const toNamedImports = (node: ts.ImportDeclaration): ts.ImportSpecifier[] =>
  node.importClause?.namedBindings && ts.isNamedImports(node.importClause.namedBindings)
    ? [...node.importClause.namedBindings.elements]
    : [];

const toLocalNames = (source: ts.SourceFile, names: readonly string[]): string[] =>
  map(
    filter(flatMap(filter(source.statements, isLodashImport), toNamedImports), (specifier) =>
      includes(names, (specifier.propertyName ?? specifier.name).text),
    ),
    (specifier) => specifier.name.text,
  );

const isFreshTarget = (node: ts.CallExpression): boolean =>
  node.arguments[0] !== undefined &&
  (ts.isObjectLiteralExpression(node.arguments[0]) ||
    ts.isArrayLiteralExpression(node.arguments[0]));

const isCallOf = (node: ts.Node, names: string[]): node is ts.CallExpression =>
  ts.isCallExpression(node) &&
  ts.isIdentifier(node.expression) &&
  includes(names, node.expression.text);

export const toLodashMutations = (source: ts.SourceFile): ts.CallExpression[] =>
  ((writers, targetWriters) =>
    flatMap(toAllNodes(source), (node): ts.CallExpression[] =>
      (isCallOf(node, writers) || isCallOf(node, targetWriters)) && !isFreshTarget(node)
        ? [node]
        : [],
    ))(toLocalNames(source, WRITERS), toLocalNames(source, TARGET_WRITERS));
