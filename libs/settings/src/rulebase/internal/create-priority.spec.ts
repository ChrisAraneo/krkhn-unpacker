import { describe, expect, it } from 'vitest';

import { createPriority } from './create-priority';

describe('createPriority', () => {
  it('should read the type and the weight', () => {
    expect(createPriority('2 20.0')).toEqual({ type: 2, weight: 20 });
  });

  it('should ignore a comment after the weight', () => {
    expect(createPriority('1 15.0    ;;; budowla      (building)')).toEqual({
      type: 1,
      weight: 15,
    });
  });

  it('should read a decimal weight', () => {
    expect(createPriority('3 0.5')?.weight).toBe(0.5);
  });

  it('should return undefined when the line is empty', () => {
    expect(createPriority('')).toBeUndefined();
  });

  it('should return undefined when the line has only a comment', () => {
    expect(createPriority(';;; budowla')).toBeUndefined();
  });

  it('should return undefined when the weight is missing', () => {
    expect(createPriority('1')).toBeUndefined();
  });

  it('should return undefined when the line has no numbers', () => {
    expect(createPriority('budowla duza')).toBeUndefined();
  });
});
