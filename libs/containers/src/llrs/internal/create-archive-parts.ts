import { map, sortBy } from 'lodash-es';
import { sliceBytes } from '@krkhn/common';
import type { ArchivePackage } from './types/archive-package';
import type { ArchivePart } from './types/archive-part';
import type { ArchiveParts } from './types/archive-parts';

export const createArchiveParts = ({ archive, contents }: ArchivePackage): ArchiveParts => ({
  archive,
  parts: map(
    sortBy(archive.entries, (entry) => entry.offset),
    (entry): ArchivePart => ({
      entry,
      bytes: contents[entry.path] ?? sliceBytes(archive.data, entry.offset, entry.size),
    }),
  ),
});
