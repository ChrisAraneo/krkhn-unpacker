import { filter, flatMap, includes, map } from 'lodash-es';
import ts from 'typescript';
import { toAllNodes } from './to-all-nodes';

const LINK_TAG = /\{@link\s+([A-Za-z0-9_$.]+)|@see\s+([A-Za-z0-9_$.]+)/g;

const toBindings = (node: ts.ImportDeclaration): ts.Identifier[] => [
  ...(node.importClause?.name ? [node.importClause.name] : []),
  ...(node.importClause?.namedBindings && ts.isNamespaceImport(node.importClause.namedBindings)
    ? [node.importClause.namedBindings.name]
    : []),
  ...(node.importClause?.namedBindings && ts.isNamedImports(node.importClause.namedBindings)
    ? map(node.importClause.namedBindings.elements, (element) => element.name)
    : []),
];

const toBodyStatements = (source: ts.SourceFile): ts.Statement[] =>
  flatMap(source.statements, (statement) => (ts.isImportDeclaration(statement) ? [] : [statement]));

const toReadNames = (source: ts.SourceFile): string[] =>
  flatMap(flatMap(toBodyStatements(source), toAllNodes), (node) =>
    ts.isIdentifier(node) ? [node.text] : [],
  );

const toLinkedNames = (source: ts.SourceFile): string[] =>
  flatMap([...source.getFullText().matchAll(LINK_TAG)], (hit) =>
    (hit[1] ?? hit[2] ?? '').split('.'),
  );

export const toUnusedImports = (source: ts.SourceFile): ts.Identifier[] =>
  ((read) =>
    filter(
      flatMap(source.statements, (statement) =>
        ts.isImportDeclaration(statement) ? toBindings(statement) : [],
      ),
      (binding) => !includes(read, binding.text),
    ))([...toReadNames(source), ...toLinkedNames(source)]);
