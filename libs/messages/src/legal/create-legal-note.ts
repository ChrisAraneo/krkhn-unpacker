import { LANGUAGE_RULE } from '../languages/consts';
import { LEGAL_NOTE_ENGLISH } from './english-note';
import { LEGAL_NOTE_POLISH } from './polish-note';

export const createLegalNote = (): readonly string[] => [
  LANGUAGE_RULE,
  ...LEGAL_NOTE_ENGLISH,
  '',
  LANGUAGE_RULE,
  '',
  ...LEGAL_NOTE_POLISH,
  LANGUAGE_RULE,
];
