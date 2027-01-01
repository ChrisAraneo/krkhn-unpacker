import { getByte } from './get-byte';
import { toSignedByte } from './to-signed-byte';

export const getSignedByte = (data: Uint8Array, offset: number): number =>
  toSignedByte(getByte(data, offset));
