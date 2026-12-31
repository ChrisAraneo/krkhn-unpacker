import { findIndex, find } from 'lodash-es';
import { pipe } from 'remeda';
import { match } from 'ts-pattern';
import { CHUNK_TRANSPARENCY, NO_TRANSPARENCY } from '../consts';
import type { PngChunk } from '../types/png-chunk';

const CLEAR = 0;

export const findPngTransparency = (chunks: readonly PngChunk[]): number | undefined =>
  pipe(find(chunks, (chunk) => chunk.type === CHUNK_TRANSPARENCY)?.data, (data) =>
    match(data)
      .with(undefined, (): number | undefined => undefined)
      .otherwise((alphas) =>
        pipe(
          findIndex([...alphas], (alpha) => alpha === CLEAR),
          (index) =>
            match(index === NO_TRANSPARENCY)
              .with(true, (): number | undefined => undefined)
              .otherwise(() => index),
        ),
      ),
  );
