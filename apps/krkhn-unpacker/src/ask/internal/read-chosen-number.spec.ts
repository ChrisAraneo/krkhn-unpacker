import { describe, expect, it } from 'vitest';

import { filter, size, some } from 'lodash-es';
import { runEffect } from '@krkhn/common';
import { ENGLISH_CATALOGUE } from '@krkhn/messages';
import { readChosenNumber } from './read-chosen-number';
import type { LogLinesEffect } from '../../run/types/log-lines-effect';
import type { ReadReplyEffect } from '../../run/types/read-reply-effect';

const QUESTION: readonly string[] = ['Which one?', '  1) this', '  2) that'];

const OPTIONS: readonly (readonly string[])[] = [
  ['1', 'this'],
  ['2', 'that'],
];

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

describe('readChosenNumber', () => {
  it('should return the typed number', () => {
    const said: string[] = [];
    expect(
      readChosenNumber(QUESTION, OPTIONS, 1, ENGLISH_CATALOGUE, createLog(said), createRead(['2'])),
    ).toBe(2);
  });

  it('should return the option number when the reply is the option word', () => {
    const said: string[] = [];
    expect(
      readChosenNumber(
        QUESTION,
        OPTIONS,
        1,
        ENGLISH_CATALOGUE,
        createLog(said),
        createRead(['that']),
      ),
    ).toBe(2);
  });

  it('should ignore the letter case of the option word', () => {
    const said: string[] = [];
    expect(
      readChosenNumber(
        QUESTION,
        OPTIONS,
        1,
        ENGLISH_CATALOGUE,
        createLog(said),
        createRead(['THAT']),
      ),
    ).toBe(2);
  });

  it('should log the question and its options', () => {
    const said: string[] = [];
    readChosenNumber(QUESTION, OPTIONS, 1, ENGLISH_CATALOGUE, createLog(said), createRead(['1']));
    expect(some(said, (line) => line === '  2) that')).toBe(true);
  });

  it('should return the fallback when the reply is an empty string', () => {
    const said: string[] = [];
    expect(
      readChosenNumber(QUESTION, OPTIONS, 2, ENGLISH_CATALOGUE, createLog(said), createRead([''])),
    ).toBe(2);
  });

  it('should log the fallback number in brackets', () => {
    const said: string[] = [];
    readChosenNumber(QUESTION, OPTIONS, 2, ENGLISH_CATALOGUE, createLog(said), createRead(['']));
    expect(some(said, (line) => line === 'Enter keeps [2]')).toBe(true);
  });

  it('should ask again when the reply is not a valid option', () => {
    const said: string[] = [];
    expect(
      readChosenNumber(
        QUESTION,
        OPTIONS,
        1,
        ENGLISH_CATALOGUE,
        createLog(said),
        createRead(['7', '2']),
      ),
    ).toBe(2);
  });

  it('should log the answerUnknown message when the reply is not a valid option', () => {
    const said: string[] = [];
    readChosenNumber(
      QUESTION,
      OPTIONS,
      1,
      ENGLISH_CATALOGUE,
      createLog(said),
      createRead(['7', '2']),
    );
    expect(some(said, (line) => line === ENGLISH_CATALOGUE.question.answerUnknown)).toBe(true);
  });

  it('should ask at most three times', () => {
    const said: string[] = [];
    readChosenNumber(
      QUESTION,
      OPTIONS,
      1,
      ENGLISH_CATALOGUE,
      createLog(said),
      createRead(['7', '8', '9']),
    );
    expect(countAsked(said)).toBe(3);
  });

  it('should return the fallback when there is no input to read', () => {
    const said: string[] = [];
    expect(
      readChosenNumber(QUESTION, OPTIONS, 1, ENGLISH_CATALOGUE, createLog(said), createRead([])),
    ).toBe(1);
  });
});
