import { isAbsolute, join } from 'node:path';
import { describe, expect, it } from 'vitest';

import { endsWith, includes, set, unset } from 'lodash-es';
import { ANSWERS_DIRECTORY, ANSWERS_ENV, ANSWERS_NAME } from './consts';
import { findAnswersPath } from './find-answers-path';

const toNamedBy = (path: string): string => {
  set(process.env, ANSWERS_ENV, path);
  const found = findAnswersPath();
  unset(process.env, ANSWERS_ENV);
  return found;
};

describe('findAnswersPath', () => {
  it('should return a path that ends with the default directory and file name', () => {
    expect(endsWith(findAnswersPath(), join(ANSWERS_DIRECTORY, ANSWERS_NAME))).toBe(true);
  });

  it('should return an absolute path', () => {
    expect(isAbsolute(findAnswersPath())).toBe(true);
  });

  it('should include the answers directory in the path', () => {
    expect(includes(findAnswersPath(), ANSWERS_DIRECTORY)).toBe(true);
  });

  it('should return the same path on every call', () => {
    expect(findAnswersPath()).toBe(findAnswersPath());
  });

  it('should return the KRKHN_ANSWERS value when it is set', () => {
    expect(toNamedBy('D:/elsewhere/answers.json')).toBe('D:/elsewhere/answers.json');
  });

  it('should return the default path when KRKHN_ANSWERS is an empty string', () => {
    expect(toNamedBy('')).toBe(findAnswersPath());
  });
});
