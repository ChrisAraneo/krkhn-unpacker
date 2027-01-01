import { match } from 'ts-pattern';
import { DELTA_MAGNITUDES } from './delta-magnitudes';

export const toCloserIndex = (target: number, at: number): number =>
  match(target - (DELTA_MAGNITUDES[at - 1] ?? 0) <= (DELTA_MAGNITUDES[at] ?? 0) - target)
    .with(true, () => at - 1)
    .otherwise(() => at);
