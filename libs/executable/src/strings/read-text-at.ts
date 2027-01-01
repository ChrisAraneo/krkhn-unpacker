import { sliceNulTerminated } from '@krkhn/common';
import { toTextFromMazovia } from '../mazovia/to-text-from-mazovia';

export const readTextAt = (data: Uint8Array, at: number): string =>
  toTextFromMazovia(sliceNulTerminated(data.subarray(at)));
