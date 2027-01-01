import { reduce, size } from 'lodash-es';
import { pipe } from 'remeda';
import { runEffect } from '../effects/run-effect';
import { WORD_BYTES, WORD_MASK } from './consts';
import { toBytesFromWord } from './to-bytes-from-word';

export const toBytesFromSamples = (samples: Int16Array): Uint8Array =>
  pipe(new Uint8Array(size(samples) * WORD_BYTES), (out) =>
    runEffect(out, () =>
      reduce(
        samples,
        (done: Uint8Array, sample, index) =>
          runEffect(done, () => out.set(toBytesFromWord(sample & WORD_MASK), index * WORD_BYTES)),
        out,
      ),
    ),
  );
