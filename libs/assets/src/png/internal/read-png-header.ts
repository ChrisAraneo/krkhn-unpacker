import { find, size } from 'lodash-es';
import { pipe } from 'remeda';
import { match } from 'ts-pattern';
import { getBigDoubleWord, getByte } from '@krkhn/common';
import { CHUNK_HEADER, HEADER_CHUNK_SIZE } from '../consts';
import type { PngChunk } from '../types/png-chunk';
import type { PngHeader } from './types/png-header';

const toHeader = (data: Uint8Array): PngHeader => ({
  width: getBigDoubleWord(data, 0),
  height: getBigDoubleWord(data, 4),
  bitDepth: getByte(data, 8),
  colorType: getByte(data, 9),
  compression: getByte(data, 10),
  filter: getByte(data, 11),
  interlace: getByte(data, 12),
});

export const readPngHeader = (chunks: readonly PngChunk[]): PngHeader | undefined =>
  pipe(
    find(chunks, (chunk) => chunk.type === CHUNK_HEADER),
    (chunk) =>
      match(size(chunk?.data ?? []) >= HEADER_CHUNK_SIZE)
        .with(true, (): PngHeader | undefined => toHeader(chunk?.data ?? new Uint8Array()))
        .otherwise(() => undefined),
  );
