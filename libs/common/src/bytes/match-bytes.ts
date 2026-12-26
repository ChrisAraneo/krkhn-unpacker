import { every, size } from 'lodash-es';

export const matchBytes = (left: Uint8Array, right: Uint8Array): boolean =>
  size(left) === size(right) && every(left, (byte, index) => byte === right[index]);
