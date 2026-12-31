import { FLAG_AUDIO } from './consts';
import type { InfoStreamHeader } from './types/info-stream-header';

export const hasStreamAudio = (header: InfoStreamHeader): boolean =>
  (header.flags & FLAG_AUDIO) === FLAG_AUDIO;
