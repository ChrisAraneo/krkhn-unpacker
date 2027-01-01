import { size } from 'lodash-es';
import { pipe } from 'remeda';
import { match } from 'ts-pattern';
import { getBigDoubleWord, sliceBytes, toTextFromBytes } from '@krkhn/common';
import { CHUNK_CRC_SIZE, CHUNK_HEADER_SIZE, CHUNK_TYPE_SIZE, SIGNATURE_SIZE } from '../consts';
import type { PngChunk } from '../types/png-chunk';

const toChunk = (data: Uint8Array, at: number, length: number): PngChunk => ({
  type: toTextFromBytes(sliceBytes(data, at + CHUNK_TYPE_SIZE, CHUNK_TYPE_SIZE)),
  at: at + CHUNK_HEADER_SIZE,
  data: sliceBytes(data, at + CHUNK_HEADER_SIZE, length),
});

const toChunks = (data: Uint8Array, at: number, found: readonly PngChunk[]): readonly PngChunk[] =>
  match(at + CHUNK_HEADER_SIZE + CHUNK_CRC_SIZE <= size(data))
    .with(true, () =>
      pipe(getBigDoubleWord(data, at), (length) =>
        match(at + CHUNK_HEADER_SIZE + length + CHUNK_CRC_SIZE <= size(data))
          .with(true, () =>
            toChunks(data, at + CHUNK_HEADER_SIZE + length + CHUNK_CRC_SIZE, [
              ...found,
              toChunk(data, at, length),
            ]),
          )
          .otherwise(() => found),
      ),
    )
    .otherwise(() => found);

export const findPngChunks = (data: Uint8Array): readonly PngChunk[] =>
  toChunks(data, SIGNATURE_SIZE, []);
