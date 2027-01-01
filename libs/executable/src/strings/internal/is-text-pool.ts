import { filter, range, size, some } from 'lodash-es';
import type { TextIndex } from '../types/text-index';
import type { TextPool } from '../types/text-pool';

export const isTextPool = (index: TextIndex, pool: TextPool): boolean =>
  size(filter(pool.texts, (text) => text.size > 0)) > 0 &&
  !some(range(pool.at, pool.at + pool.size), (offset) => index.sources.has(offset));
