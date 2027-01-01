import { match } from 'ts-pattern';
import { DEFAULT_OUT, DEFAULT_PACK_OUT, MODE_PACK, MODE_UNPACK } from '../choices/consts';
import { ANSWERS_TOOL, ANSWERS_VERSION } from './consts';
import type { RunChoices } from '../choices/types/run-choices';
import type { SavedAnswers } from './types/saved-answers';

const toOut = (choices: RunChoices, before: SavedAnswers | undefined): string =>
  match(choices.mode)
    .with(MODE_UNPACK, () => choices.out)
    .otherwise(() => before?.out ?? DEFAULT_OUT);

const toPackOut = (choices: RunChoices, before: SavedAnswers | undefined): string =>
  match(choices.mode)
    .with(MODE_PACK, () => choices.out)
    .otherwise(() => before?.packOut ?? DEFAULT_PACK_OUT);

const toInput = (choices: RunChoices, before: SavedAnswers | undefined): string =>
  match(choices.mode)
    .with(MODE_UNPACK, () => choices.out)
    .otherwise(() => choices.input ?? before?.input ?? DEFAULT_OUT);

export const createSavedAnswers = (
  language: string,
  choices: RunChoices,
  before: SavedAnswers | undefined,
): SavedAnswers => ({
  tool: ANSWERS_TOOL,
  answers: ANSWERS_VERSION,
  language,
  mode: choices.mode,
  game: choices.game,
  out: toOut(choices, before),
  packOut: toPackOut(choices, before),
  input: toInput(choices, before),
  originals: choices.originals,
  frames: choices.frames,
  videoFrames: choices.decodeVideo,
  loose: choices.loose,
  inPlace: choices.inPlace,
  dryRun: choices.dryRun,
});
