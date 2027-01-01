import { map, range } from 'lodash-es';
import { pipe } from 'remeda';
import { match } from 'ts-pattern';
import { WORD_BYTES, getByte, getSignedWord } from '@krkhn/common';
import { SOURCE_LIST_FLAG, SOURCE_OFFSET, TYPE_OFFSET } from '../consts';
import type { FixupSources } from '../types/fixup-sources';

const SINGLE_SOURCE = 1;

const COUNT_SIZE = 1;

const toCountedSources = (data: Uint8Array, at: number): FixupSources =>
  pipe(getByte(data, at + SOURCE_OFFSET), (count) => ({
    sources: map(range(count), (index) =>
      getSignedWord(data, at + SOURCE_OFFSET + COUNT_SIZE + index * WORD_BYTES),
    ),
    at: at + SOURCE_OFFSET + COUNT_SIZE + count * WORD_BYTES,
  }));

export const readFixupSources = (data: Uint8Array, at: number): FixupSources =>
  match((getByte(data, at + TYPE_OFFSET) & SOURCE_LIST_FLAG) === SOURCE_LIST_FLAG)
    .with(true, () => toCountedSources(data, at))
    .otherwise((): FixupSources => ({
      sources: map(range(SINGLE_SOURCE), () => getSignedWord(data, at + SOURCE_OFFSET)),
      at: at + SOURCE_OFFSET + WORD_BYTES,
    }));
