import { reduce, size } from 'lodash-es';
import { pipe } from 'remeda';
import { runEffect } from '@krkhn/common';
import { INITIAL_STATE } from './consts';
import { computeNextState } from './internal/compute-next-state';
import { findDeltaByte } from './internal/find-delta-byte';

export const serializeDeltaSamples = (samples: Int16Array): Uint8Array =>
  pipe(new Uint8Array(size(samples)), (out) =>
    runEffect(out, () =>
      reduce(
        samples,
        (state: number, want, index) =>
          pipe(findDeltaByte(state, want), (byte) =>
            runEffect(computeNextState(state, byte), () => out.fill(byte, index, index + 1)),
          ),
        INITIAL_STATE,
      ),
    ),
  );
