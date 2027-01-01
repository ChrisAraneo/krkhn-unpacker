import { filter, map } from 'lodash-es';
import { createJoinedBytes, sliceBytes } from '@krkhn/common';
import type { InfoStream } from './types/info-stream';

export const readStreamAudio = (stream: InfoStream): Uint8Array =>
  createJoinedBytes(
    map(
      filter(stream.records, (record) => record.audioSize > 0),
      (record) => sliceBytes(stream.data, record.audioAt, record.audioSize),
    ),
  );
