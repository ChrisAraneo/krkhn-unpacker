import { map, range, size } from 'lodash-es';
import { pipe } from 'remeda';
import { getSignedWord } from '@krkhn/common';

const SAMPLE_BYTES = 2;

export const toSamplesFromBytes = (data: Uint8Array): Int16Array =>
  pipe(
    Math.trunc(size(data) / SAMPLE_BYTES),
    (count) =>
      new Int16Array(map(range(count), (index) => getSignedWord(data, index * SAMPLE_BYTES))),
  );
