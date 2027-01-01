import { filter, join, size } from 'lodash-es';
import { describe, expect, it } from 'vitest';

import { LEGAL_NOTE_ENGLISH } from './english-note';
import { LEGAL_NOTE_POLISH } from './polish-note';
import { createLegalNote } from './create-legal-note';

const NOTE = createLegalNote();

const TEXT = join(NOTE, '\n');

describe('createLegalNote', () => {
  it('should contain the English note', () => {
    expect(TEXT).toContain('LEGAL NOTE');
  });

  it('should contain the Polish note', () => {
    expect(TEXT).toContain('NOTA PRAWNA');
  });

  it('should say in English that the user must own the copy of the game', () => {
    expect(TEXT).toContain('a copy of the game that you own');
  });

  it('should say in Polish that the user must own the copy of the game', () => {
    expect(TEXT).toContain('egzemplarzu gry, który posiadasz');
  });

  it('should say that the data belongs to the copyright holders', () => {
    expect(TEXT).toContain('remain the property of their');
  });

  it('should say in English not to modify files without permission', () => {
    expect(TEXT).toContain('not authorised to modify');
  });

  it('should say in Polish not to modify files without permission', () => {
    expect(TEXT).toContain('nie masz uprawnień');
  });

  it('should have at least as many lines as both notes together', () => {
    expect(size(NOTE)).toBeGreaterThanOrEqual(size(LEGAL_NOTE_ENGLISH) + size(LEGAL_NOTE_POLISH));
  });

  it('should contain three separator lines', () => {
    expect(size(filter(NOTE, (line) => line.startsWith('---')))).toBe(3);
  });
});
