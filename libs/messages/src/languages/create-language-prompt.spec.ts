import { join, size } from 'lodash-es';
import { describe, expect, it } from 'vitest';

import { createLanguagePrompt } from './create-language-prompt';

const PROMPT = join(createLanguagePrompt(), '\n');

describe('createLanguagePrompt', () => {
  it('should contain the question in English', () => {
    expect(PROMPT).toContain('Choose a language');
  });

  it('should contain the question in Polish', () => {
    expect(PROMPT).toContain('Wybierz język');
  });

  it('should return three lines', () => {
    expect(size(createLanguagePrompt())).toBe(3);
  });
});
