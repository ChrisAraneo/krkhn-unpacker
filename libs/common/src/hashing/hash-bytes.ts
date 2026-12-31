import { createHash } from 'node:crypto';
import { HASH_ALGORITHM } from './consts';

export const hashBytes = (data: Uint8Array): string =>
  createHash(HASH_ALGORITHM).update(data).digest('hex');
