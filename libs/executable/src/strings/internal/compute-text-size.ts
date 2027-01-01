import { size } from 'lodash-es';
import { sliceNulTerminated } from '@krkhn/common';

export const computeTextSize = (data: Uint8Array, at: number): number =>
  size(sliceNulTerminated(data.subarray(at)));
