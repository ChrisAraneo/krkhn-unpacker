import { map } from 'lodash-es';
import type { ArchivePart } from './types/archive-part';
import type { ArchivePlacement } from './types/archive-placement';

export const createKeptPlacements = (parts: readonly ArchivePart[]): ArchivePlacement[] =>
  map(parts, (part): ArchivePlacement => ({
    entry: part.entry,
    bytes: part.bytes,
    offset: part.entry.offset,
  }));
