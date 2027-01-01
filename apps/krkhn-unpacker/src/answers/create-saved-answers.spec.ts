import { describe, expect, it } from 'vitest';

import { LANGUAGE_POLISH } from '@krkhn/messages';
import { DEFAULT_CHOICES, DEFAULT_PACK_OUT, MODE_PACK } from '../choices/consts';
import { ANSWERS_TOOL, ANSWERS_VERSION } from './consts';
import { createSavedAnswers } from './create-saved-answers';
import type { SavedAnswers } from './types/saved-answers';

const BEFORE: SavedAnswers = {
  tool: ANSWERS_TOOL,
  answers: ANSWERS_VERSION,
  language: 'en',
  mode: 'unpack',
  game: 'D:/game',
  out: 'kept-tree',
  packOut: 'kept-packed',
  input: 'kept-tree',
  originals: true,
  frames: false,
  videoFrames: false,
  loose: false,
  inPlace: false,
  dryRun: false,
};

describe('createSavedAnswers', () => {
  it('should not include a name property', () => {
    expect(
      createSavedAnswers('en', { ...DEFAULT_CHOICES, name: 'thing', game: 'D:/game' }, undefined),
    ).not.toHaveProperty('name');
  });

  it('should set tool to ANSWERS_TOOL', () => {
    expect(createSavedAnswers('en', DEFAULT_CHOICES, undefined).tool).toBe(ANSWERS_TOOL);
  });

  it('should set answers to ANSWERS_VERSION', () => {
    expect(createSavedAnswers('en', DEFAULT_CHOICES, undefined).answers).toBe(ANSWERS_VERSION);
  });

  it('should set language to the given language', () => {
    expect(createSavedAnswers(LANGUAGE_POLISH, DEFAULT_CHOICES, undefined).language).toBe('pl');
  });

  it('should set game to the given game path', () => {
    expect(createSavedAnswers('en', { ...DEFAULT_CHOICES, game: 'D:/game' }, undefined).game).toBe(
      'D:/game',
    );
  });

  it('should set out to the output path when the mode is unpack', () => {
    expect(createSavedAnswers('en', { ...DEFAULT_CHOICES, out: 'tree' }, undefined).out).toBe(
      'tree',
    );
  });

  it('should set input to the output path when the mode is unpack', () => {
    expect(createSavedAnswers('en', { ...DEFAULT_CHOICES, out: 'tree' }, undefined).input).toBe(
      'tree',
    );
  });

  it('should set input to the given input path when the mode is pack', () => {
    expect(
      createSavedAnswers(
        'en',
        { ...DEFAULT_CHOICES, mode: MODE_PACK, input: 'edited-tree' },
        BEFORE,
      ).input,
    ).toBe('edited-tree');
  });

  it('should set packOut to the output path when the mode is pack', () => {
    expect(
      createSavedAnswers('en', { ...DEFAULT_CHOICES, mode: MODE_PACK, out: 'packed' }, undefined)
        .packOut,
    ).toBe('packed');
  });

  it('should keep the previous out value when the mode is pack', () => {
    expect(
      createSavedAnswers('en', { ...DEFAULT_CHOICES, mode: MODE_PACK, out: 'packed' }, BEFORE).out,
    ).toBe('kept-tree');
  });

  it('should use the default packOut when there are no previous answers', () => {
    expect(createSavedAnswers('en', DEFAULT_CHOICES, undefined).packOut).toBe(DEFAULT_PACK_OUT);
  });

  it('should copy decodeVideo to videoFrames', () => {
    expect(
      createSavedAnswers('en', { ...DEFAULT_CHOICES, decodeVideo: true }, undefined).videoFrames,
    ).toBe(true);
  });

  it('should copy all boolean options', () => {
    expect(
      createSavedAnswers(
        'en',
        {
          ...DEFAULT_CHOICES,
          mode: MODE_PACK,
          originals: false,
          frames: true,
          loose: true,
          inPlace: true,
          dryRun: true,
        },
        undefined,
      ),
    ).toMatchObject({ originals: false, frames: true, loose: true, inPlace: true, dryRun: true });
  });
});
