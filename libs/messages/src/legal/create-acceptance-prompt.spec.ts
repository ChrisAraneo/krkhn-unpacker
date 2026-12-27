import { join } from 'lodash-es';
import { describe, expect, it } from 'vitest';

import { createAcceptancePrompt } from './create-acceptance-prompt';

const PROMPT = join(createAcceptancePrompt(), '\n');

describe('createAcceptancePrompt', () => {
  it('should contain the word yes', () => {
    expect(PROMPT).toContain('yes');
  });

  it('should contain the word tak', () => {
    expect(PROMPT).toContain('tak');
  });

  it('should contain the word stop', () => {
    expect(PROMPT).toContain('stop');
  });
});
