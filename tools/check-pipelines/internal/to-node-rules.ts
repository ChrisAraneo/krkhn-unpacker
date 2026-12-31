import { includes, some } from 'lodash-es';
import { size } from 'lodash-es';
import ts from 'typescript';
import { ARRAY_METHODS } from '../consts';

const AMBIENT_CALLS: readonly string[] = Object.freeze([
  'Math.random',
  'Date.now',
  'performance.now',
  'crypto.randomUUID',
]);

const NATIVE_CALLS: readonly string[] = Object.freeze([
  'Object.keys',
  'Object.values',
  'Object.entries',
  'Object.assign',
  'Array.isArray',
  'Math.round',
  'Math.floor',
  'Math.ceil',
]);

const ASSIGNMENT_TOKENS: readonly ts.SyntaxKind[] = Object.freeze([
  ts.SyntaxKind.EqualsToken,
  ts.SyntaxKind.PlusEqualsToken,
  ts.SyntaxKind.MinusEqualsToken,
  ts.SyntaxKind.AsteriskEqualsToken,
  ts.SyntaxKind.SlashEqualsToken,
  ts.SyntaxKind.PercentEqualsToken,
  ts.SyntaxKind.BarEqualsToken,
  ts.SyntaxKind.AmpersandEqualsToken,
  ts.SyntaxKind.CaretEqualsToken,
  ts.SyntaxKind.LessThanLessThanEqualsToken,
  ts.SyntaxKind.GreaterThanGreaterThanEqualsToken,
  ts.SyntaxKind.GreaterThanGreaterThanGreaterThanEqualsToken,
]);

const isBufferCall = (node: ts.CallExpression): boolean =>
  ts.isPropertyAccessExpression(node.expression) &&
  node.expression.expression.getText() === 'Buffer';

const isFunctionLike = (node: ts.Node): node is ts.SignatureDeclaration =>
  ts.isFunctionDeclaration(node) ||
  ts.isFunctionExpression(node) ||
  ts.isArrowFunction(node) ||
  ts.isMethodDeclaration(node);

const toCalleeText = (node: ts.CallExpression): string =>
  ts.isPropertyAccessExpression(node.expression) ? node.expression.getText() : '';

const SCALAR_MATH_CALLS: readonly string[] = Object.freeze(['Math.max', 'Math.min']);

const isSpreadArgument = (argument: ts.Expression): boolean => ts.isSpreadElement(argument);

const isLodashMathCall = (node: ts.CallExpression): boolean =>
  includes(SCALAR_MATH_CALLS, toCalleeText(node)) &&
  (size(node.arguments) > 2 || some(node.arguments, isSpreadArgument));

const isNamedFunction = (node: ts.Node): boolean =>
  isFunctionLike(node) &&
  (ts.isFunctionDeclaration(node) ||
    ts.isMethodDeclaration(node) ||
    Boolean(node.parent && ts.isVariableDeclaration(node.parent)) ||
    Boolean(node.parent && ts.isPropertyAssignment(node.parent)));

const isAssignment = (node: ts.Node): boolean =>
  ts.isBinaryExpression(node) && includes(ASSIGNMENT_TOKENS, node.operatorToken.kind);

const isMutableDeclaration = (node: ts.Node): boolean =>
  ts.isVariableStatement(node) && (node.declarationList.flags & ts.NodeFlags.Const) === 0;

export const toNodeRules = (node: ts.Node, isBarrel: boolean, isSpec: boolean): string[] => [
  ...(ts.isFunctionDeclaration(node) || ts.isFunctionExpression(node)
    ? ['FP-FUNCTION-KEYWORD']
    : []),
  ...(ts.isClassDeclaration(node) || ts.isClassExpression(node) ? ['FP-CLASS'] : []),
  ...(ts.isIfStatement(node) ? ['FP-IF'] : []),
  ...(ts.isSwitchStatement(node) ? ['FP-SWITCH'] : []),
  ...(ts.isConditionalExpression(node) ? ['FP-TERNARY'] : []),
  ...(ts.isForStatement(node) ||
  ts.isForOfStatement(node) ||
  ts.isForInStatement(node) ||
  ts.isWhileStatement(node) ||
  ts.isDoStatement(node)
    ? ['FP-LOOP']
    : []),
  ...(ts.isTryStatement(node) ? ['FP-TRY'] : []),
  ...(ts.isThrowStatement(node) ? ['FP-THROW'] : []),
  ...(ts.isEnumDeclaration(node) ? ['FP-ENUM'] : []),
  ...(ts.isNonNullExpression(node) ? ['FP-NON-NULL'] : []),
  ...(ts.isAsExpression(node) && !isSpec ? ['FP-AS-CAST'] : []),
  ...(isMutableDeclaration(node) ? ['FP-LET'] : []),
  ...(isAssignment(node) ? ['FP-ASSIGNMENT'] : []),
  ...(isNamedFunction(node) && !(node as ts.SignatureDeclaration).type && !isSpec
    ? ['FP-NO-RETURN-TYPE']
    : []),
  ...(((ts.isArrowFunction(node) && ts.isBlock(node.body)) ||
    ((ts.isFunctionDeclaration(node) || ts.isFunctionExpression(node)) && node.body)) &&
  !isSpec
    ? ['FP-BLOCK-BODY']
    : []),
  ...(node.kind === ts.SyntaxKind.AnyKeyword ? ['FP-ANY'] : []),
  ...(ts.isPropertySignature(node) && node.type && ts.isFunctionTypeNode(node.type)
    ? ['FP-FUNCTION-PROPERTY']
    : []),
  ...(ts.isMethodSignature(node) ? ['FP-FUNCTION-PROPERTY'] : []),
  ...(ts.isPropertyAccessExpression(node) && node.name.getText() === 'length' ? ['FP-LENGTH'] : []),
  ...(ts.isCallExpression(node) &&
  ts.isPropertyAccessExpression(node.expression) &&
  includes(ARRAY_METHODS, node.expression.name.getText()) &&
  !isBufferCall(node)
    ? ['FP-ARRAY-METHOD']
    : []),
  ...(ts.isCallExpression(node) && includes(AMBIENT_CALLS, toCalleeText(node))
    ? ['FP-AMBIENT']
    : []),
  ...(ts.isCallExpression(node) &&
  (includes(NATIVE_CALLS, toCalleeText(node)) || isLodashMathCall(node))
    ? ['FP-NATIVE']
    : []),
  ...(ts.isTypeOfExpression(node) ? ['FP-TYPEOF'] : []),
  ...(ts.isExportAssignment(node) ? ['FP-EXPORT-DEFAULT'] : []),
  ...(ts.isExportDeclaration(node) && node.moduleSpecifier && !isBarrel ? ['FP-REEXPORT'] : []),
  ...(ts.isExportDeclaration(node) &&
  (!node.exportClause || ts.isNamespaceExport(node.exportClause))
    ? ['FP-EXPORT-STAR']
    : []),
];
