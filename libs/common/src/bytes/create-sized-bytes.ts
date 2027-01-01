import { min, size } from 'lodash-es';
import { NUL_BYTE } from './consts';
import { createFilledBytes } from './create-filled-bytes';
import { patchBytes } from './patch-bytes';
import { sliceBytes } from './slice-bytes';

export const createSizedBytes = (data: Uint8Array, count: number): Uint8Array =>
  patchBytes(
    createFilledBytes(count, NUL_BYTE),
    0,
    sliceBytes(data, 0, min([count, size(data)]) ?? 0),
  );
