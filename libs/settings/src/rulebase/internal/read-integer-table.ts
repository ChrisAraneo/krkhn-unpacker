import { map, range } from 'lodash-es';
import { pipe } from 'remeda';
import { DOUBLE_WORD_BYTES, getDoubleWord, getSignedDoubleWord } from '@krkhn/common';
import { COUNT_SIZE } from '../consts';
import type { ValueTable } from './types/value-table';

export const readIntegerTable = (data: Uint8Array, offset: number): ValueTable =>
  pipe(getDoubleWord(data, offset), (count) => ({
    values: map(range(count), (index) =>
      getSignedDoubleWord(data, offset + COUNT_SIZE + index * DOUBLE_WORD_BYTES),
    ),
    end: offset + COUNT_SIZE + count * DOUBLE_WORD_BYTES,
  }));
