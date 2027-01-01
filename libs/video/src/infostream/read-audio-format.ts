import { match } from 'ts-pattern';
import { pipe } from 'remeda';
import {
  EIGHT_BIT,
  FLAG_DELTA,
  FLAG_SIXTEEN_BIT,
  FLAG_STEREO,
  MONO,
  SAMPLE_RATE,
  SAMPLE_TYPE_DELTA_MONO,
  SAMPLE_TYPE_DELTA_STEREO,
  SAMPLE_TYPE_PCM_8_MONO,
  SAMPLE_TYPE_PCM_8_STEREO,
  SIXTEEN_BIT,
  STEREO,
} from './consts';
import { hasStreamAudio } from './has-stream-audio';
import type { AudioFormat } from './types/audio-format';
import type { InfoStreamHeader } from './types/info-stream-header';

const SILENT: AudioFormat = { type: 0, channels: 0, bits: 0, delta: false, rate: 0 };

const WIDER = 1;

const toDeltaType = (flags: number): number =>
  match((flags & FLAG_STEREO) === FLAG_STEREO)
    .with(true, () => SAMPLE_TYPE_DELTA_STEREO)
    .otherwise(() => SAMPLE_TYPE_DELTA_MONO);

const toSampleType = (flags: number): number =>
  match((flags & FLAG_SIXTEEN_BIT) === FLAG_SIXTEEN_BIT)
    .with(true, () => WIDER)
    .otherwise(() => 0);

const toPcmType = (flags: number): number =>
  match((flags & FLAG_STEREO) === FLAG_STEREO)
    .with(true, () => SAMPLE_TYPE_PCM_8_STEREO + toSampleType(flags))
    .otherwise(() => SAMPLE_TYPE_PCM_8_MONO + toSampleType(flags));

const toType = (flags: number): number =>
  match((flags & FLAG_DELTA) === FLAG_DELTA)
    .with(true, () => toDeltaType(flags))
    .otherwise(() => toPcmType(flags));

const toFormat = (flags: number): AudioFormat =>
  pipe(toType(flags), (type) => ({
    type,
    channels: match(type)
      .with(
        SAMPLE_TYPE_PCM_8_STEREO,
        SAMPLE_TYPE_PCM_8_STEREO + WIDER,
        SAMPLE_TYPE_DELTA_STEREO,
        () => STEREO,
      )
      .otherwise(() => MONO),
    bits: match(type)
      .with(SAMPLE_TYPE_PCM_8_MONO + WIDER, SAMPLE_TYPE_PCM_8_STEREO + WIDER, () => SIXTEEN_BIT)
      .otherwise(() => EIGHT_BIT),
    delta: type >= SAMPLE_TYPE_DELTA_MONO,
    rate: SAMPLE_RATE,
  }));

export const readAudioFormat = (header: InfoStreamHeader): AudioFormat =>
  match(hasStreamAudio(header))
    .with(true, () => toFormat(header.flags))
    .otherwise(() => SILENT);
