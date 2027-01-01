import { createDeltaValues } from './internal/create-delta-values';
import { DELTA_MAGNITUDES } from './internal/delta-magnitudes';

export const DELTA_TABLE: readonly number[] = Object.freeze(createDeltaValues(DELTA_MAGNITUDES));
