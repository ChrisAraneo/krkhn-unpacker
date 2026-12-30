import ts from 'typescript';
import { size } from 'lodash-es';

export const isCallable = (checker: ts.TypeChecker, t: ts.Type): boolean => {
  if (t.isUnion()) return t.types.some((u) => isCallable(checker, u));
  return size(t.getCallSignatures()) > 0;
};
