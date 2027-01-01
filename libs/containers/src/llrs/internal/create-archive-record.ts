import type { Archive } from '../types/archive';
import type { ArchiveContent } from './types/archive-content';

export const createArchiveRecord = ({
  name,
  data,
  version,
  slotCount,
  usedCount,
  tables,
  entries,
}: ArchiveContent): Archive => ({ name, version, slotCount, usedCount, tables, entries, data });
