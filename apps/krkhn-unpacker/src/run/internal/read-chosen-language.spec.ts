import { describe, expect, it } from 'vitest';

import { filter, isEmpty, size } from 'lodash-es';
import { runEffect } from '@krkhn/common';
import {
  LANGUAGE_ENGLISH,
  LANGUAGE_POLISH,
  POLISH_CATALOGUE,
  createLanguagePrompt,
} from '@krkhn/messages';
import { readChosenLanguage } from './read-chosen-language';
import type { LogLinesEffect } from '../types/log-lines-effect';
import type { ReadReplyEffect } from '../types/read-reply-effect';

const createLog =
  (said: string[]): LogLinesEffect =>
  (lines) =>
    runEffect(size(lines), () => said.push(...lines));

const createRead =
  (left: string[]): ReadReplyEffect =>
  () =>
    left.shift() ?? '';

const countAsked = (said: readonly string[]): number =>
  size(filter(said, (line) => line === createLanguagePrompt()[0]));

const countComplaints = (said: readonly string[]): number =>
  size(filter(said, (line) => line === POLISH_CATALOGUE.problem.languageUnknown));

describe('readChosenLanguage', () => {
  it('should ask the question even when there is a fallback', () => {
    const said: string[] = [];
    const left: string[] = ['1'];
    readChosenLanguage(LANGUAGE_POLISH, createLog(said), createRead(left));
    expect(isEmpty(said)).toBe(false);
  });

  it('should return the typed language instead of the fallback', () => {
    const said: string[] = [];
    const left: string[] = ['1'];
    expect(readChosenLanguage(LANGUAGE_POLISH, createLog(said), createRead(left))).toBe(
      LANGUAGE_ENGLISH,
    );
  });

  it('should return the fallback when the reply is an empty string', () => {
    const said: string[] = [];
    const left: string[] = [''];
    expect(readChosenLanguage(LANGUAGE_POLISH, createLog(said), createRead(left))).toBe(
      LANGUAGE_POLISH,
    );
  });

  it('should log the fallback in the fallback language', () => {
    const said: string[] = [];
    const left: string[] = [''];
    readChosenLanguage(LANGUAGE_POLISH, createLog(said), createRead(left));
    expect(size(filter(said, (line) => line === 'Enter zostawia [Polski]'))).toBe(1);
  });

  it('should ask only once when the reply is an empty string and there is a fallback', () => {
    const said: string[] = [];
    const left: string[] = [''];
    readChosenLanguage(LANGUAGE_POLISH, createLog(said), createRead(left));
    expect(countAsked(said)).toBe(1);
  });

  it('should return LANGUAGE_ENGLISH when the reply is 1', () => {
    const said: string[] = [];
    const left: string[] = ['1'];
    expect(readChosenLanguage(undefined, createLog(said), createRead(left))).toBe(LANGUAGE_ENGLISH);
  });

  it('should return LANGUAGE_POLISH when the reply is 2', () => {
    const said: string[] = [];
    const left: string[] = ['2'];
    expect(readChosenLanguage(undefined, createLog(said), createRead(left))).toBe(LANGUAGE_POLISH);
  });

  it('should return LANGUAGE_POLISH when the reply is the word polski', () => {
    const said: string[] = [];
    const left: string[] = ['polski'];
    expect(readChosenLanguage(undefined, createLog(said), createRead(left))).toBe(LANGUAGE_POLISH);
  });

  it('should ask again when the reply is not a valid language', () => {
    const said: string[] = [];
    const left: string[] = ['what', '2'];
    expect(readChosenLanguage(undefined, createLog(said), createRead(left))).toBe(LANGUAGE_POLISH);
  });

  it('should log the languageUnknown message in Polish when the reply is not a valid language', () => {
    const said: string[] = [];
    const left: string[] = ['what', '2'];
    readChosenLanguage(undefined, createLog(said), createRead(left));
    expect(countComplaints(said)).toBe(1);
  });

  it('should ask at most three times', () => {
    const said: string[] = [];
    const left: string[] = [];
    readChosenLanguage(undefined, createLog(said), createRead(left));
    expect(countAsked(said)).toBe(3);
  });

  it('should return LANGUAGE_ENGLISH when there is no input and no fallback', () => {
    const said: string[] = [];
    const left: string[] = [];
    expect(readChosenLanguage(undefined, createLog(said), createRead(left))).toBe(LANGUAGE_ENGLISH);
  });

  it('should not log the languageUnknown message after the last try', () => {
    const said: string[] = [];
    const left: string[] = ['what', 'what', 'what'];
    readChosenLanguage(undefined, createLog(said), createRead(left));
    expect(countComplaints(said)).toBe(2);
  });
});
