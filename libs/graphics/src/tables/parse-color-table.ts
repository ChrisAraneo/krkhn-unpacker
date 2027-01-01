import { match } from 'ts-pattern';
import { sliceBytes } from '@krkhn/common';
import { COLOR_TABLE_SIZE } from './consts';
import { hasTableSize } from './internal/has-table-size';
import type { ColorTable } from './types/color-table';

export const parseColorTable = (data: Uint8Array): ColorTable | undefined =>
  match(hasTableSize(data))
    .with(true, (): ColorTable | undefined => ({ entries: sliceBytes(data, 0, COLOR_TABLE_SIZE) }))
    .otherwise(() => undefined);
