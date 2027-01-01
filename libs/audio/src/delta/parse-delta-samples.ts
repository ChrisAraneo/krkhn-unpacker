import { reduce, size } from 'lodash-es';
import { pipe } from 'remeda';
import { runEffect } from '@krkhn/common';
import { INITIAL_STATE } from './consts';
import { computeNextState } from './internal/compute-next-state';

export const parseDeltaSamples = (data: Uint8Array): Int16Array =>
  pipe(new Int16Array(size(data)), (out) =>
    runEffect(out, () =>
      reduce(
        data,
        (state: number, byte, index) =>
          pipe(computeNextState(state, byte), (next) =>
            runEffect(next, () => out.fill(next, index, index + 1)),
          ),
        INITIAL_STATE,
      ),
    ),
  );
