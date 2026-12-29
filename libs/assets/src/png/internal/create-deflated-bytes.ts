import { deflateSync } from 'node:zlib';

export const createDeflatedBytes = (data: Uint8Array): Uint8Array =>
  new Uint8Array(deflateSync(data));
