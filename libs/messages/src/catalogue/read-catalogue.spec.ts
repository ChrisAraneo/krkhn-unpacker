import { flatMap, isPlainObject, size, sortBy, toPairs } from 'lodash-es';
import { match } from 'ts-pattern';
import { describe, expect, it } from 'vitest';

import { LANGUAGE_ENGLISH, LANGUAGE_POLISH } from '../languages/consts';
import { ENGLISH_CATALOGUE } from './english-catalogue';
import { POLISH_CATALOGUE } from './polish-catalogue';
import { readCatalogue } from './read-catalogue';

const toPaths = (value: object, prefix: string): readonly string[] =>
  flatMap(toPairs(value), ([key, inner]) =>
    match(isPlainObject(inner))
      .with(true, (): readonly string[] => toPaths(inner, `${prefix}${key}.`))
      .otherwise(() => [`${prefix}${key}`]),
  );

const ENGLISH_PATHS = sortBy(toPaths(ENGLISH_CATALOGUE, ''));

const POLISH_PATHS = sortBy(toPaths(POLISH_CATALOGUE, ''));

describe('readCatalogue', () => {
  it('should return the English catalogue for LANGUAGE_ENGLISH', () => {
    expect(readCatalogue(LANGUAGE_ENGLISH)).toBe(ENGLISH_CATALOGUE);
  });

  it('should return the Polish catalogue for LANGUAGE_POLISH', () => {
    expect(readCatalogue(LANGUAGE_POLISH)).toBe(POLISH_CATALOGUE);
  });

  it('should have the same message keys in both languages', () => {
    expect(POLISH_PATHS).toEqual(ENGLISH_PATHS);
  });

  it('should have at least 40 messages', () => {
    expect(size(ENGLISH_PATHS)).toBeGreaterThanOrEqual(40);
  });
});
