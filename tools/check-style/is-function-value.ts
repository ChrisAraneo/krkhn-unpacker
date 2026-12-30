import ts from 'typescript';

export const isFunctionValue = (e: ts.Expression): boolean => {
  while (ts.isParenthesizedExpression(e) || ts.isAsExpression(e) || ts.isSatisfiesExpression(e))
    e = e.expression;
  return ts.isArrowFunction(e) || ts.isFunctionExpression(e);
};
