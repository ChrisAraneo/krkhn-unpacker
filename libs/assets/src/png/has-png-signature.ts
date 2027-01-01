import { matchBytes, sliceBytes } from '@krkhn/common';
import { PNG_SIGNATURE, SIGNATURE_SIZE } from './consts';

export const hasPngSignature = (data: Uint8Array): boolean =>
  matchBytes(sliceBytes(data, 0, SIGNATURE_SIZE), PNG_SIGNATURE);
