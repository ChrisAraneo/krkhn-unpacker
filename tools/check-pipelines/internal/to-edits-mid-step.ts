import { drop, filter, includes, some } from 'lodash-es';
import ts from 'typescript';
import { toAllNodes } from './to-all-nodes';

const isCallNamed = (node: ts.Node, name: string): node is ts.CallExpression =>
  ts.isCallExpression(node) && ts.isIdentifier(node.expression) && node.expression.text === name;

const CHAIN_LINKS: readonly string[] = ['with', 'when', 'otherwise', 'exhaustive', 'run'];

const toChainTop = (call: ts.CallExpression): ts.CallExpression =>
  ts.isPropertyAccessExpression(call.parent) &&
  call.parent.expression === call &&
  ts.isCallExpression(call.parent.parent) &&
  call.parent.parent.expression === call.parent
    ? toChainTop(call.parent.parent)
    : call;

const isLink = (call: ts.CallExpression): boolean =>
  ts.isPropertyAccessExpression(call.expression) &&
  includes(CHAIN_LINKS, call.expression.name.text);

const isDoingSomething = (step: ts.Expression): boolean =>
  !(ts.isIdentifier(step) && step.text === 'noop');

const isFollowed = (node: ts.Node): boolean => {
  const parent = node.parent;
  if (ts.isParenthesizedExpression(parent)) {
    return isFollowed(parent);
  }
  if (ts.isArrowFunction(parent) && parent.body === node) {
    return ts.isCallExpression(parent.parent) ? isFollowed(parent) : false;
  }
  if (ts.isCallExpression(parent) && parent.expression !== node) {
    if (isCallNamed(parent, 'pipe')) {
      return (
        some(
          drop(parent.arguments, parent.arguments.indexOf(node as ts.Expression) + 1),
          isDoingSomething,
        ) || isFollowed(parent)
      );
    }
    if (isCallNamed(parent, 'noop')) {
      return isFollowed(parent);
    }
    if (isLink(parent)) {
      return isFollowed(toChainTop(parent));
    }

    return isFollowed(parent);
  }

  return false;
};

export const toEditsMidStep = (source: ts.SourceFile): ts.CallExpression[] =>
  filter(
    toAllNodes(source),
    (node): node is ts.CallExpression => isCallNamed(node, 'patchEdits') && isFollowed(node),
  );
