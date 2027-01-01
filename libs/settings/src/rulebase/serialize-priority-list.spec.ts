import { describe, expect, it } from 'vitest';

import { toBytesFromText } from '@krkhn/common';
import { parsePriorityList } from './parse-priority-list';
import { serializePriorityList } from './serialize-priority-list';

const PRIOR = toBytesFromText('1 15.0    ;;; budowla      (building)\n2 20.0\n');

describe('serializePriorityList', () => {
  it('should return the original bytes', () => {
    expect(serializePriorityList(parsePriorityList(PRIOR))).toEqual(PRIOR);
  });

  it('should return the original bytes when the entries are changed', () => {
    expect(serializePriorityList({ data: PRIOR, entries: [{ type: 9, weight: 99 }] })).toEqual(
      PRIOR,
    );
  });
});
