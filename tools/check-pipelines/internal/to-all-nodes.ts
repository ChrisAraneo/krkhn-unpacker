import { filter, flatMap } from 'lodash-es';
import ts from 'typescript';
import { toChildNodes } from './to-child-nodes';

const isJsDoc = (node: ts.Node): boolean =>
  node.kind >= ts.SyntaxKind.FirstJSDocNode && node.kind <= ts.SyntaxKind.LastJSDocNode;

export const toAllNodes = (node: ts.Node): ts.Node[] => [
  node,
  ...flatMap(
    filter(toChildNodes(node), (child) => !isJsDoc(child)),
    toAllNodes,
  ),
];
