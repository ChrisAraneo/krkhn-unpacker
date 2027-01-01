import { pipe } from 'remeda';
import { getByte } from '@krkhn/common';
import { FLAGS_OFFSET, SOURCE_TYPE_MASK, TYPE_OFFSET } from '../consts';
import { readFixupObject } from './read-fixup-object';
import { readFixupSources } from './read-fixup-sources';
import { readFixupTarget } from './read-fixup-target';
import type { FixupRecord } from '../types/fixup-record';

export const createFixupRecord = (data: Uint8Array, at: number): FixupRecord =>
  pipe(getByte(data, at + FLAGS_OFFSET), (flags) =>
    pipe(readFixupSources(data, at), (sources) =>
      pipe(readFixupObject(data, sources.at, flags), (object) =>
        pipe(
          readFixupTarget(data, object.at, getByte(data, at + TYPE_OFFSET), flags),
          (target): FixupRecord => ({
            at,
            type: getByte(data, at + TYPE_OFFSET) & SOURCE_TYPE_MASK,
            flags,
            object: object.value,
            sources: sources.sources,
            targetAt: target.at,
            target: target.value,
            end: target.end,
          }),
        ),
      ),
    ),
  );
