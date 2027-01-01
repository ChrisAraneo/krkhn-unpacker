import { find } from 'lodash-es';
import { toNormalizedPath } from './to-normalized-path';
import type { Archive } from './types/archive';
import type { ArchiveEntry } from './types/archive-entry';

export const findArchiveEntry = (archive: Archive, path: string): ArchiveEntry | undefined =>
  find(archive.entries, (entry) => entry.path === toNormalizedPath(path));
