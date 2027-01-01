import { map } from 'lodash-es';
import { describe, expect, it } from 'vitest';

import { LANGUAGE_ENGLISH, LANGUAGE_POLISH } from './consts';
import { readLanguage } from './read-language';

describe('readLanguage', () => {
  it('should return LANGUAGE_ENGLISH for 1', () => {
    expect(readLanguage('1')).toBe(LANGUAGE_ENGLISH);
  });

  it('should return LANGUAGE_POLISH for 2', () => {
    expect(readLanguage('2')).toBe(LANGUAGE_POLISH);
  });

  it('should return LANGUAGE_ENGLISH for english, angielski, en and ENG', () => {
    expect(map(['english', 'angielski', 'en', 'ENG'], (answer) => readLanguage(answer))).toEqual([
      LANGUAGE_ENGLISH,
      LANGUAGE_ENGLISH,
      LANGUAGE_ENGLISH,
      LANGUAGE_ENGLISH,
    ]);
  });

  it('should return LANGUAGE_POLISH for polski, polish, pl and POL', () => {
    expect(map(['polski', 'polish', 'pl', 'POL'], (answer) => readLanguage(answer))).toEqual([
      LANGUAGE_POLISH,
      LANGUAGE_POLISH,
      LANGUAGE_POLISH,
      LANGUAGE_POLISH,
    ]);
  });

  it('should trim the spaces around the answer', () => {
    expect(readLanguage('  pl  ')).toBe(LANGUAGE_POLISH);
  });

  it('should return undefined when the language is unknown', () => {
    expect(readLanguage('deutsch')).toBeUndefined();
  });

  it('should return undefined when the answer is an empty string', () => {
    expect(readLanguage('')).toBeUndefined();
  });

  it('should return undefined when the answer is undefined', () => {
    expect(readLanguage(undefined)).toBeUndefined();
  });
});
