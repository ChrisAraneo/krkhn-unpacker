import { truncate } from 'lodash-es';
import { NUL_BYTE, createJoinedBytes, toBytesFromText } from '@krkhn/common';
import { CD_PATH_ROOM } from '../consts';

export const createCdPathBytes = (cdPath: string): Uint8Array =>
  createJoinedBytes([
    toBytesFromText(truncate(cdPath, { length: CD_PATH_ROOM, omission: '' })),
    new Uint8Array([NUL_BYTE]),
  ]);
