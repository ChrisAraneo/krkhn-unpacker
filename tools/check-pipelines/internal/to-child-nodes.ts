import ts from 'typescript';

export const toChildNodes = (node: ts.Node): readonly ts.Node[] =>
  ts.isSourceFile(node) ? node.statements : node.getChildren();
