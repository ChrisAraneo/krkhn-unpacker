import type { PackProblemKind } from './pack-problem-kind';

export interface PackProblem {
  kind: PackProblemKind;
  path: string;
  address: number;
  size: number;
  limit: number;
  detail: string;
}
