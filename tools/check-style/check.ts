import * as path from 'node:path';
import ts from 'typescript';
import { ROOT } from './consts';
import { isCallable } from './is-callable';
import { isFunctionType } from './is-function-type';
import { isFunctionValue } from './is-function-value';

export const check = (program: ts.Program, file: string): string[] => {
  const checker = program.getTypeChecker();
  const sf = program.getSourceFile(file);
  if (sf === undefined) {
    return [];
  }
  const text = sf.text;
  const lines = text.split('\n');
  const out: string[] = [];
  const report = (n: ts.Node, what: string): void => {
    const { line, character } = sf.getLineAndCharacterOfPosition(n.getStart(sf));
    if (/\/\/ style: allow\s*$/.test(lines[line] ?? '')) return;
    out.push(`${path.relative(ROOT, file)}:${line + 1}:${character + 1}: ${what}`);
  };
  const visit = (n: ts.Node): void => {
    if (ts.isClassDeclaration(n) || ts.isClassExpression(n)) {
      report(n, 'class');
    } else if (n.kind === ts.SyntaxKind.ThisKeyword || n.kind === ts.SyntaxKind.ThisType) {
      report(n, '`this`');
    } else if (ts.isMethodSignature(n)) {
      report(n, 'method in a type: ' + n.name.getText(sf));
    } else if (
      ts.isPropertySignature(n) &&
      (isFunctionType(n.type) ||
        (n.type !== undefined && isCallable(checker, checker.getTypeFromTypeNode(n.type))))
    ) {
      report(n, 'function-typed property: ' + n.name.getText(sf));
    } else if (ts.isMethodDeclaration(n) && ts.isObjectLiteralExpression(n.parent)) {
      report(n, 'method in an object literal: ' + n.name.getText(sf));
    } else if (
      ts.isPropertyAssignment(n) &&
      ts.isObjectLiteralExpression(n.parent) &&
      (isFunctionValue(n.initializer) ||
        isCallable(checker, checker.getTypeAtLocation(n.initializer)))
    ) {
      report(n, 'function-valued property: ' + n.name.getText(sf));
    } else if (ts.isGetAccessor(n) || ts.isSetAccessor(n)) {
      report(n, 'accessor');
    }
    ts.forEachChild(n, visit);
  };
  visit(sf);
  return out;
};
