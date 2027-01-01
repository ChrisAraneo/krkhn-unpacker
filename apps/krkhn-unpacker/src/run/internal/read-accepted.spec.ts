import { describe, expect, it } from 'vitest';

import { isEmpty, size } from 'lodash-es';
import { runEffect } from '@krkhn/common';
import { readAccepted } from './read-accepted';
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

describe('readAccepted', () => {
  it('should return true when the reply is yes', () => {
    const said: string[] = [];
    const left: string[] = ['yes'];
    expect(readAccepted(createLog(said), createRead(left))).toBe(true);
  });

  it('should return true when the reply is tak', () => {
    const said: string[] = [];
    const left: string[] = ['tak'];
    expect(readAccepted(createLog(said), createRead(left))).toBe(true);
  });

  it('should return false when the reply is no', () => {
    const said: string[] = [];
    const left: string[] = ['no'];
    expect(readAccepted(createLog(said), createRead(left))).toBe(false);
  });

  it('should return false when the reply is an empty string', () => {
    const said: string[] = [];
    const left: string[] = [''];
    expect(readAccepted(createLog(said), createRead(left))).toBe(false);
  });

  it('should log the prompt', () => {
    const said: string[] = [];
    const left: string[] = ['yes'];
    readAccepted(createLog(said), createRead(left));
    expect(isEmpty(said)).toBe(false);
  });

  it('should log more than one prompt line', () => {
    const said: string[] = [];
    const left: string[] = ['yes'];
    readAccepted(createLog(said), createRead(left));
    expect(size(said) > 1).toBe(true);
  });

  it('should read only one reply', () => {
    const said: string[] = [];
    const left: string[] = ['yes', 'yes'];
    readAccepted(createLog(said), createRead(left));
    expect(size(left)).toBe(1);
  });
});
