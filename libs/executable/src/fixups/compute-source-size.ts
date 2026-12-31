import { DEFAULT_SOURCE_SIZE, SOURCE_SIZES } from './consts';
import type { FixupRecord } from './types/fixup-record';

export const computeSourceSize = (record: FixupRecord): number =>
  SOURCE_SIZES.get(record.type) ?? DEFAULT_SOURCE_SIZE;
