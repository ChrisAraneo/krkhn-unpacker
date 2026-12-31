import { map, range } from 'lodash-es';
import {
  MAZOVIA_HIGH,
  MAZOVIA_HIGH_BASE,
  MAZOVIA_HIGH_COUNT,
  MAZOVIA_LOW_FIRST,
  MAZOVIA_LOW_LAST,
  MAZOVIA_NEW_LINE,
  MAZOVIA_NEW_LINE_TEXT,
} from '../consts';
import type { CodeEntry } from '../types/code-entry';

const LAST_HIGH = MAZOVIA_HIGH_COUNT - 1;
const DESCENDING = -1;

export const createMazoviaCodes = (): Map<string, number> =>
  new Map<string, number>([
    ...map(range(LAST_HIGH, DESCENDING, DESCENDING), (index): CodeEntry => [
      MAZOVIA_HIGH[index] ?? '',
      MAZOVIA_HIGH_BASE + index,
    ]),
    [MAZOVIA_NEW_LINE_TEXT, MAZOVIA_NEW_LINE],
    ...map(range(MAZOVIA_LOW_FIRST, MAZOVIA_LOW_LAST + 1), (code): CodeEntry => [
      String.fromCharCode(code),
      code,
    ]),
  ]);
