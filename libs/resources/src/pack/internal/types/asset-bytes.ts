import type { PackProblem } from '../../../layout/types/pack-problem';

export interface AssetBytes {
  path: string;
  bytes: Uint8Array;
  changed: boolean;
  problems: readonly PackProblem[];
}
