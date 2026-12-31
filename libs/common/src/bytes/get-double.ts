import { size } from 'lodash-es';
import { match } from 'ts-pattern';
import { DOUBLE_BYTES } from './consts';

const LITTLE_ENDIAN = true;

export const getDouble = (data: Uint8Array, offset: number): number =>
  match(offset >= 0 && offset + DOUBLE_BYTES <= size(data))
    .with(true, () =>
      new DataView(data.buffer, data.byteOffset, data.byteLength).getFloat64(offset, LITTLE_ENDIAN),
    )
    .otherwise(() => 0);
