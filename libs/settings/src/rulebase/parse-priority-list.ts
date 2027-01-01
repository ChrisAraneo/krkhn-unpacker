import { compact, map, split } from 'lodash-es';
import { cloneBytes, toTextFromBytes } from '@krkhn/common';
import { createPriority } from './internal/create-priority';
import type { PriorityList } from './types/priority-list';

const LINES = /\r?\n/;

export const parsePriorityList = (data: Uint8Array): PriorityList => ({
  data: cloneBytes(data),
  entries: compact(map(split(toTextFromBytes(data), LINES), (line) => createPriority(line))),
});
