import { compact, isFinite, size, split, toNumber, trim } from 'lodash-es';
import { pipe } from 'remeda';
import { match } from 'ts-pattern';
import { PRIORITY_COMMENT } from '../consts';
import type { Priority } from '../types/priority';

const FIELDS = /\s+/;
const TYPE_FIELD = 0;
const WEIGHT_FIELD = 1;
const FIELD_COUNT = 2;

const toEntry = (parts: readonly string[]): Priority | undefined =>
  pipe(
    {
      type: toNumber(parts[TYPE_FIELD]),
      weight: toNumber(parts[WEIGHT_FIELD]),
    },
    (entry): Priority | undefined =>
      match(isFinite(entry.type) && isFinite(entry.weight))
        .with(true, (): Priority | undefined => entry)
        .otherwise(() => undefined),
  );

export const createPriority = (line: string): Priority | undefined =>
  pipe(
    compact(split(trim(split(line, PRIORITY_COMMENT)[TYPE_FIELD] ?? ''), FIELDS)),
    (parts): Priority | undefined =>
      match(size(parts) >= FIELD_COUNT)
        .with(true, () => toEntry(parts))
        .otherwise(() => undefined),
  );
