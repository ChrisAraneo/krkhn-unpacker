import type { TextProblemKind } from './text-problem-kind';

export interface TextProblem {
  kind: TextProblemKind;
  detail: string;
}
