import { cloneBytes } from '@krkhn/common';
import type { ColorTable } from './types/color-table';

export const serializeColorTable = (table: ColorTable): Uint8Array => cloneBytes(table.entries);
