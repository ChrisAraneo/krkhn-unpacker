import { inflateSync } from 'node:zlib';
import { tryCatch } from 'ramda';

const toInflated = (data: Uint8Array): Uint8Array | undefined => new Uint8Array(inflateSync(data));

export const createInflatedBytes = (data: Uint8Array): Uint8Array | undefined =>
  tryCatch(toInflated, (): Uint8Array | undefined => undefined)(data);
