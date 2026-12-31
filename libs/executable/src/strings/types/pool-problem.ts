import type { PoolProblemKind } from './pool-problem-kind';

export interface PoolProblem {
  kind: PoolProblemKind;
  at: number;
  needed: number;
  limit: number;
}
