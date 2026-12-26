import { map } from 'lodash-es';

export const createJoinedBytes = (parts: readonly Uint8Array[]): Uint8Array =>
  new Uint8Array(
    Buffer.concat(map(parts, (part) => Buffer.from(part.buffer, part.byteOffset, part.byteLength))),
  );
