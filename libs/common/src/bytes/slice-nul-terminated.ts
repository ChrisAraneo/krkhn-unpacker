import { indexOf, size } from 'lodash-es';
import { match } from 'ts-pattern';
import { NUL_BYTE } from './consts';

const NOT_FOUND = -1;

export const sliceNulTerminated = (data: Uint8Array): Uint8Array =>
  data.subarray(
    0,
    match(indexOf(data, NUL_BYTE))
      .with(NOT_FOUND, () => size(data))
      .otherwise((end) => end),
  );
