import { describe, expect, it } from 'vitest';

import { filter, size, some } from 'lodash-es';
import { runEffect } from '@krkhn/common';
import { ENGLISH_CATALOGUE, POLISH_CATALOGUE } from '@krkhn/messages';
import { readYesNoAnswer } from './read-yes-no-answer';
import type { LogLinesEffect } from '../run/types/log-lines-effect';
import type { ReadReplyEffect } from '../run/types/read-reply-effect';

const QUESTION: readonly string[] = ['Shall it?'];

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

describe('readYesNoAnswer', () => {
  it('should return true when the reply is yes', () => {
    const said: string[] = [];
    expect(
      readYesNoAnswer(QUESTION, false, ENGLISH_CATALOGUE, createLog(said), createRead(['yes'])),
    ).toBe(true);
  });

  it('should return false when the reply is nie', () => {
    const said: string[] = [];
    expect(
      readYesNoAnswer(QUESTION, true, POLISH_CATALOGUE, createLog(said), createRead(['nie'])),
    ).toBe(false);
  });

  it('should return the fallback when the reply is an empty string', () => {
    const said: string[] = [];
    expect(
      readYesNoAnswer(QUESTION, true, ENGLISH_CATALOGUE, createLog(said), createRead([''])),
    ).toBe(true);
  });

  it('should log the fallback as [yes] when it is true', () => {
    const said: string[] = [];
    readYesNoAnswer(QUESTION, true, ENGLISH_CATALOGUE, createLog(said), createRead(['']));
    expect(some(said, (line) => line === 'Enter keeps [yes]')).toBe(true);
  });

  it('should log the fallback as [nie] when it is false and the catalogue is Polish', () => {
    const said: string[] = [];
    readYesNoAnswer(QUESTION, false, POLISH_CATALOGUE, createLog(said), createRead(['']));
    expect(some(said, (line) => line === 'Enter zostawia [nie]')).toBe(true);
  });

  it('should log the yes or no hint', () => {
    const said: string[] = [];
    readYesNoAnswer(QUESTION, true, ENGLISH_CATALOGUE, createLog(said), createRead(['']));
    expect(some(said, (line) => line === '  (yes or no)')).toBe(true);
  });

  it('should ask again when the reply is not yes or no', () => {
    const said: string[] = [];
    expect(
      readYesNoAnswer(
        QUESTION,
        false,
        ENGLISH_CATALOGUE,
        createLog(said),
        createRead(['maybe', 'yes']),
      ),
    ).toBe(true);
  });

  it('should log the answerUnknown message when the reply is not yes or no', () => {
    const said: string[] = [];
    readYesNoAnswer(
      QUESTION,
      false,
      ENGLISH_CATALOGUE,
      createLog(said),
      createRead(['maybe', 'yes']),
    );
    expect(some(said, (line) => line === ENGLISH_CATALOGUE.question.answerUnknown)).toBe(true);
  });

  it('should ask at most three times', () => {
    const said: string[] = [];
    readYesNoAnswer(
      QUESTION,
      true,
      ENGLISH_CATALOGUE,
      createLog(said),
      createRead(['x', 'q', 'z']),
    );
    expect(countAsked(said)).toBe(3);
  });

  it('should return the fallback when there is no input to read', () => {
    const said: string[] = [];
    expect(
      readYesNoAnswer(QUESTION, true, ENGLISH_CATALOGUE, createLog(said), createRead([])),
    ).toBe(true);
  });
});
