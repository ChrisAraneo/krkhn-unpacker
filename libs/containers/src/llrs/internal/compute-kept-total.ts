import { map, max, size } from 'lodash-es';
import type { ArchivePart } from './types/archive-part';

export const computeKeptTotal = (parts: readonly ArchivePart[], fileSize: number): number =>
  max([fileSize, ...map(parts, (part) => part.entry.offset + size(part.bytes))]) ?? fileSize;
