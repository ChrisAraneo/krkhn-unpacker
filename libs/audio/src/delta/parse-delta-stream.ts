import { reduce, size } from 'lodash-es';
import { pipe } from 'remeda';
import { match } from 'ts-pattern';
import { runEffect } from '@krkhn/common';
import { INITIAL_STATE } from './consts';
import { computeNextState } from './internal/compute-next-state';
import type { DeltaStates } from './types/delta-states';

const START: DeltaStates = { first: INITIAL_STATE, second: INITIAL_STATE };

const FIRST_CHANNEL = 0;

const toNextStates = (states: DeltaStates, byte: number, first: boolean): DeltaStates =>
  match(first)
    .with(true, (): DeltaStates => ({
      first: computeNextState(states.first, byte),
      second: states.second,
    }))
    .otherwise((): DeltaStates => ({
      first: states.first,
      second: computeNextState(states.second, byte),
    }));

const toState = (states: DeltaStates, first: boolean): number =>
  match(first)
    .with(true, () => states.first)
    .otherwise(() => states.second);

export const parseDeltaStream = (data: Uint8Array, channels: number): Int16Array =>
  pipe(new Int16Array(size(data)), (out) =>
    runEffect(out, () =>
      reduce(
        data,
        (states: DeltaStates, byte, index) =>
          pipe(index % channels === FIRST_CHANNEL, (first) =>
            pipe(toNextStates(states, byte, first), (next) =>
              runEffect(next, () => out.fill(toState(next, first), index, index + 1)),
            ),
          ),
        START,
      ),
    ),
  );
