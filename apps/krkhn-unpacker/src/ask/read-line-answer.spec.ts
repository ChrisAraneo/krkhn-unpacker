import { describe, expect, it } from 'vitest';

import { filter, size, some } from 'lodash-es';
import { runEffect } from '@krkhn/common';
import { ENGLISH_CATALOGUE } from '@krkhn/messages';
import { readLineAnswer } from './read-line-answer';
import type { LogLinesEffect } from '../run/types/log-lines-effect';
import type { ReadReplyEffect } from '../run/types/read-reply-effect';

const QUESTION: readonly string[] = ['Where shall it go?'];

const NEEDED = ENGLISH_CATALOGUE.question.pathNeeded;

const createLog =
  (said: string[]): LogLinesEffect =>
  (lines) =>
    runEffect(size(lines), () => said.push(...lines));

const createRead =
  (left: string[]): ReadReplyEffect =>
  () =>
    left.shift() ?? '';

const countAsked = (said: readonly string[]): number =>
  size(filter(said, (line) => line === QUESTION[0]));

describe('readLineAnswer', () => {
  it('should return the typed line', () => {
    const said: string[] = [];
    expect(
      readLineAnswer(QUESTION, '', NEEDED, ENGLISH_CATALOGUE, createLog(said), createRead(['out'])),
    ).toBe('out');
  });

  it('should log the question once when the reply is not empty', () => {
    const said: string[] = [];
    readLineAnswer(QUESTION, '', NEEDED, ENGLISH_CATALOGUE, createLog(said), createRead(['out']));
    expect(countAsked(said)).toBe(1);
  });

  it('should trim the spaces around the reply', () => {
    const said: string[] = [];
    expect(
      readLineAnswer(
        QUESTION,
        '',
        NEEDED,
        ENGLISH_CATALOGUE,
        createLog(said),
        createRead(['  out  ']),
      ),
    ).toBe('out');
  });

  it('should return the fallback when the reply is an empty string', () => {
    const said: string[] = [];
    expect(
      readLineAnswer(
        QUESTION,
        'kept',
        NEEDED,
        ENGLISH_CATALOGUE,
        createLog(said),
        createRead(['']),
      ),
    ).toBe('kept');
  });

  it('should log the fallback in brackets', () => {
    const said: string[] = [];
    readLineAnswer(QUESTION, 'kept', NEEDED, ENGLISH_CATALOGUE, createLog(said), createRead(['']));
    expect(some(said, (line) => line === 'Enter keeps [kept]')).toBe(true);
  });

  it('should not log the fallback when it is an empty string', () => {
    const said: string[] = [];
    readLineAnswer(QUESTION, '', NEEDED, ENGLISH_CATALOGUE, createLog(said), createRead(['out']));
    expect(some(said, (line) => line === 'Enter keeps []')).toBe(false);
  });

  it('should ask again when the reply and the fallback are both empty strings', () => {
    const said: string[] = [];
    expect(
      readLineAnswer(
        QUESTION,
        '',
        NEEDED,
        ENGLISH_CATALOGUE,
        createLog(said),
        createRead(['', 'out']),
      ),
    ).toBe('out');
  });

  it('should log the error message when the reply and the fallback are both empty strings', () => {
    const said: string[] = [];
    readLineAnswer(
      QUESTION,
      '',
      NEEDED,
      ENGLISH_CATALOGUE,
      createLog(said),
      createRead(['', 'out']),
    );
    expect(some(said, (line) => line === NEEDED)).toBe(true);
  });

  it('should ask at most three times', () => {
    const said: string[] = [];
    readLineAnswer(QUESTION, '', NEEDED, ENGLISH_CATALOGUE, createLog(said), createRead([]));
    expect(countAsked(said)).toBe(3);
  });

  it('should return an empty string when there is no input and no fallback', () => {
    const said: string[] = [];
    expect(
      readLineAnswer(QUESTION, '', NEEDED, ENGLISH_CATALOGUE, createLog(said), createRead([])),
    ).toBe('');
  });
});
