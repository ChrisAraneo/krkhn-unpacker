import { map, range } from 'lodash-es';
import { pipe } from 'remeda';
import { DOUBLE_BYTES, getDouble, getDoubleWord } from '@krkhn/common';
import { COUNT_SIZE } from '../consts';
import type { ValueTable } from './types/value-table';

export const readFloatTable = (data: Uint8Array, offset: number): ValueTable =>
  pipe(getDoubleWord(data, offset), (count) => ({
    values: map(range(count), (index) =>
      getDouble(data, offset + COUNT_SIZE + index * DOUBLE_BYTES),
    ),
    end: offset + COUNT_SIZE + count * DOUBLE_BYTES,
  }));
