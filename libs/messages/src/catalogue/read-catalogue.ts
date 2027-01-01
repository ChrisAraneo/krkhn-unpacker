import { match } from 'ts-pattern';
import { LANGUAGE_POLISH } from '../languages/consts';
import { ENGLISH_CATALOGUE } from './english-catalogue';
import { POLISH_CATALOGUE } from './polish-catalogue';
import type { Language } from '../languages/types/language';
import type { MessageCatalogue } from './types/message-catalogue';

export const readCatalogue = (language: Language): MessageCatalogue =>
  match(language)
    .with(LANGUAGE_POLISH, () => POLISH_CATALOGUE)
    .otherwise(() => ENGLISH_CATALOGUE);
