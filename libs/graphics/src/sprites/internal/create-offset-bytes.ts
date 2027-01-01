import { map, range, reduce, size } from 'lodash-es';
import { match } from 'ts-pattern';
import { createJoinedBytes, toBytesFromDoubleWord } from '@krkhn/common';
import { SPRITE_OFFSET_COUNT, SPRITE_TABLE_SIZE } from '../consts';

export const createOffsetBytes = (parts: readonly Uint8Array[]): Uint8Array =>
  createJoinedBytes(
    map(range(SPRITE_OFFSET_COUNT), (index) =>
      toBytesFromDoubleWord(
        match(index < size(parts))
          .with(true, () => SPRITE_TABLE_SIZE + computePartTotal(parts, index))
          .otherwise(() => 0),
      ),
    ),
  );

const computePartTotal = (parts: readonly Uint8Array[], index: number): number =>
  reduce(range(index), (total: number, at) => total + size(parts[at] ?? new Uint8Array()), 0);
