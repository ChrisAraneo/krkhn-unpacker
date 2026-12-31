import type { RunChoices } from './types/run-choices';

export const MODE_UNPACK = 'unpack';
export const MODE_PACK = 'pack';
export const ANSWER_FIRST = '1';
export const ANSWER_SECOND = '2';
export const DEFAULT_OUT = 'game-unpacked';
export const DEFAULT_PACK_OUT = 'game-packed';

export const DEFAULT_CHOICES: RunChoices = Object.freeze({
  mode: MODE_UNPACK,
  name: '',
  game: '',
  out: DEFAULT_OUT,
  input: DEFAULT_OUT,
  originals: true,
  frames: false,
  decodeVideo: false,
  loose: false,
  inPlace: false,
  dryRun: false,
});
