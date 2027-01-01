import { match } from 'ts-pattern';
import { AUDIO_TAG_NEW, AUDIO_TAG_OLD } from './consts';
import { hasNewOpcodes } from './has-new-opcodes';
import type { InfoStreamHeader } from './types/info-stream-header';

export const readAudioTag = (header: InfoStreamHeader): number =>
  match(hasNewOpcodes(header))
    .with(true, () => AUDIO_TAG_NEW)
    .otherwise(() => AUDIO_TAG_OLD);
