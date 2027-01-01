import { toLower, trim } from 'lodash-es';
import { pipe } from 'remeda';
import { match } from 'ts-pattern';
import { LANGUAGE_ENGLISH, LANGUAGE_POLISH } from './consts';
import type { Language } from './types/language';

export const readLanguage = (answer: string | undefined): Language | undefined =>
  pipe(toLower(trim(answer ?? '')), (text) =>
    match(text)
      .with('1', 'en', 'eng', 'english', 'angielski', (): Language | undefined => LANGUAGE_ENGLISH)
      .with('2', 'pl', 'pol', 'polish', 'polski', (): Language | undefined => LANGUAGE_POLISH)
      .otherwise(() => undefined),
  );
