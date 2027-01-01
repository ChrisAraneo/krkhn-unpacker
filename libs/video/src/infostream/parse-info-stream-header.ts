import { trim } from 'lodash-es';
import { pipe } from 'remeda';
import { match } from 'ts-pattern';
import { getByte, getWord, sliceBytes, sliceNulTerminated, toTextFromBytes } from '@krkhn/common';
import {
  DELAY_OFFSET,
  FLAGS_OFFSET,
  FRAMES_OFFSET,
  HEADER_SIZE,
  HEIGHT_OFFSET,
  MAGIC_OFFSET,
  MAGIC_SIZE,
  STREAM_MAGIC,
  TEXT_OFFSET,
  TEXT_SIZE,
  WIDTH_OFFSET,
} from './consts';
import type { InfoStreamHeader } from './types/info-stream-header';

const toText = (data: Uint8Array): string =>
  trim(toTextFromBytes(sliceNulTerminated(sliceBytes(data, TEXT_OFFSET, TEXT_SIZE))));

const toHeader = (data: Uint8Array): InfoStreamHeader => ({
  header: sliceBytes(data, MAGIC_OFFSET, HEADER_SIZE),
  text: toText(data),
  flags: getByte(data, FLAGS_OFFSET),
  frames: getWord(data, FRAMES_OFFSET),
  width: getWord(data, WIDTH_OFFSET),
  height: getWord(data, HEIGHT_OFFSET),
  delay: getWord(data, DELAY_OFFSET),
});

export const parseInfoStreamHeader = (data: Uint8Array): InfoStreamHeader | undefined =>
  pipe(toTextFromBytes(sliceBytes(data, MAGIC_OFFSET, MAGIC_SIZE)), (magic) =>
    match(magic === STREAM_MAGIC)
      .with(true, (): InfoStreamHeader | undefined => toHeader(data))
      .otherwise(() => undefined),
  );
