import { size, some } from 'lodash-es';
import type { ArchiveParts } from './types/archive-parts';
import type { ArchivePlan } from './types/archive-plan';

export const computeArchivePlan = ({ archive, parts }: ArchiveParts): ArchivePlan => ({
  archive,
  parts,
  packed: some(parts, (part) => size(part.bytes) !== part.entry.size),
});
