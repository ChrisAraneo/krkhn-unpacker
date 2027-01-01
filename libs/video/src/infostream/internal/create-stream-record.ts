import { pipe } from 'remeda';
import { match } from 'ts-pattern';
import { getDoubleWord, getWord } from '@krkhn/common';
import {
  AUDIO_HEADER_SIZE,
  AUDIO_SIZE_OFFSET,
  RECORD_HEADER_SIZE,
  RECORD_SIZE_OFFSET,
  RECORD_STATISTIC_OFFSET,
} from '../consts';
import { hasAudioBlock } from './has-audio-block';
import type { InfoStreamHeader } from '../types/info-stream-header';
import type { InfoStreamRecord } from '../types/info-stream-record';

const NO_AUDIO = 0;

const toAudioSize = (data: Uint8Array, header: InfoStreamHeader, at: number): number =>
  match(hasAudioBlock(data, header, at))
    .with(true, () => getDoubleWord(data, at + RECORD_HEADER_SIZE + AUDIO_SIZE_OFFSET))
    .otherwise(() => NO_AUDIO);

const toAudioAt = (data: Uint8Array, header: InfoStreamHeader, at: number): number =>
  match(hasAudioBlock(data, header, at))
    .with(true, () => at + RECORD_HEADER_SIZE + AUDIO_HEADER_SIZE)
    .otherwise(() => NO_AUDIO);

export const createStreamRecord = (
  data: Uint8Array,
  header: InfoStreamHeader,
  at: number,
): InfoStreamRecord =>
  pipe(toAudioSize(data, header, at), (audioSize) =>
    pipe(toAudioAt(data, header, at), (audioAt) =>
      pipe(
        match(audioAt)
          .with(NO_AUDIO, () => at + RECORD_HEADER_SIZE)
          .otherwise(() => audioAt + audioSize),
        (pictureAt) => ({
          at,
          size: getDoubleWord(data, at + RECORD_SIZE_OFFSET),
          statistic: getWord(data, at + RECORD_STATISTIC_OFFSET),
          audioAt,
          audioSize,
          pictureAt,
          pictureSize: at + getDoubleWord(data, at + RECORD_SIZE_OFFSET) - pictureAt,
        }),
      ),
    ),
  );
