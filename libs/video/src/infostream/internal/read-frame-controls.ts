import { pipe } from 'remeda';
import { parseFrameControls } from './parse-frame-controls';
import type { FrameControls } from './types/frame-controls';
import type { InfoStream } from '../types/info-stream';

export const readFrameControls = (
  stream: InfoStream,
  index: number,
  delay: number,
): FrameControls =>
  pipe(stream.records[index]?.pictureAt ?? 0, (at) =>
    parseFrameControls(stream.data, stream.header, at, {
      palette: undefined,
      delay,
      ticks: delay,
      at,
      picture: false,
    }),
  );
