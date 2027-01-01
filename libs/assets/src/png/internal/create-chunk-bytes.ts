import { pipe } from 'remeda';
import { size } from 'lodash-es';
import {
  createJoinedBytes,
  hashCrc32,
  toBytesFromBigDoubleWord,
  toBytesFromText,
} from '@krkhn/common';

export const createChunkBytes = (type: string, data: Uint8Array): Uint8Array =>
  pipe(createJoinedBytes([toBytesFromText(type), data]), (named) =>
    createJoinedBytes([
      toBytesFromBigDoubleWord(size(data)),
      named,
      toBytesFromBigDoubleWord(hashCrc32(named)),
    ]),
  );
