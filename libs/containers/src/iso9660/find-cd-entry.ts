import { find } from 'lodash-es';
import { toNormalizedPath } from '../llrs/to-normalized-path';
import type { CdEntry } from './types/cd-entry';
import type { CdImage } from './types/cd-image';

export const findCdEntry = (image: CdImage, path: string): CdEntry | undefined =>
  find(image.entries, (entry) => entry.path === toNormalizedPath(path));
