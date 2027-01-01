import { join, size } from 'lodash-es';
import { describe, expect, it } from 'vitest';

import { toBytesFromText } from '@krkhn/common';
import { parsePriorityList } from './parse-priority-list';

const NEW_LINE = '\n';

const PRIOR = join(
  [
    '1 15.0    ;;; budowla      (building)',
    '2 20.0    ;;; oddzial      (army)',
    '3 10.0    ;;; skarb        (treasure)',
    '4 10.0    ;;; swiatynia    (temple)',
    '',
  ],
  NEW_LINE,
);

describe('parsePriorityList', () => {
  it('should read the type and the weight of each line', () => {
    expect(parsePriorityList(toBytesFromText(PRIOR)).entries).toEqual([
      { type: 1, weight: 15 },
      { type: 2, weight: 20 },
      { type: 3, weight: 10 },
      { type: 4, weight: 10 },
    ]);
  });

  it('should ignore an empty line at the end', () => {
    expect(size(parsePriorityList(toBytesFromText(PRIOR)).entries)).toBe(4);
  });

  it('should read lines that end with CRLF', () => {
    expect(size(parsePriorityList(toBytesFromText('1 15.0\r\n2 20.0\r\n')).entries)).toBe(2);
  });

  it('should return an empty array when the lines are not valid', () => {
    expect(parsePriorityList(toBytesFromText('nothing here')).entries).toEqual([]);
  });

  it('should return the whole file as data', () => {
    expect(size(parsePriorityList(toBytesFromText(PRIOR)).data)).toBe(size(PRIOR));
  });
});
