import { getDoubleWord } from '@krkhn/common';
import { SLOT_COUNT_OFFSET, USED_COUNT_OFFSET, VERSION_OFFSET } from '../consts';
import type { ArchiveHeader } from './types/archive-header';
import type { ArchiveSource } from './types/archive-source';

export const computeArchiveHeader = ({ name, data }: ArchiveSource): ArchiveHeader => ({
  name,
  data,
  version: getDoubleWord(data, VERSION_OFFSET),
  slotCount: getDoubleWord(data, SLOT_COUNT_OFFSET),
  usedCount: getDoubleWord(data, USED_COUNT_OFFSET),
});
