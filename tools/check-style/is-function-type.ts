import ts from 'typescript';

export const isFunctionType = (t: ts.TypeNode | undefined): boolean => {
  if (t === undefined) return false;
  if (ts.isParenthesizedTypeNode(t)) return isFunctionType(t.type);
  if (ts.isFunctionTypeNode(t) || ts.isConstructorTypeNode(t)) return true;
  if (ts.isUnionTypeNode(t)) return t.types.some(isFunctionType);
  return false;
};
