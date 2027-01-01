import { getByte } from '@krkhn/common';
import { RECORD_HEADER_SIZE } from '../consts';
import { hasStreamAudio } from '../has-stream-audio';
import { readAudioTag } from '../read-audio-tag';
import type { InfoStreamHeader } from '../types/info-stream-header';

export const hasAudioBlock = (data: Uint8Array, header: InfoStreamHeader, at: number): boolean =>
  hasStreamAudio(header) && getByte(data, at + RECORD_HEADER_SIZE) === readAudioTag(header);
