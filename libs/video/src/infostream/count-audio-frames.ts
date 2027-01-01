import { pipe } from 'remeda';
import { match } from 'ts-pattern';
import { size } from 'lodash-es';
import { EIGHT_BIT } from './consts';
import { readAudioFormat } from './read-audio-format';
import { readStreamAudio } from './read-stream-audio';
import type { InfoStream } from './types/info-stream';

const NO_FRAMES = 0;

export const countAudioFrames = (stream: InfoStream): number =>
  pipe(readAudioFormat(stream.header), (format) =>
    pipe(size(readStreamAudio(stream)), (bytes) =>
      match(format.channels)
        .with(NO_FRAMES, () => NO_FRAMES)
        .otherwise(() =>
          match(format.delta)
            .with(true, () => Math.trunc(bytes / format.channels))
            .otherwise(() => Math.trunc(bytes / ((format.channels * format.bits) / EIGHT_BIT))),
        ),
    ),
  );
