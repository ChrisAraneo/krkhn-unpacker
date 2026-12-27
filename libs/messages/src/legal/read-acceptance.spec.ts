import { map } from 'lodash-es';
import { describe, expect, it } from 'vitest';

import { readAcceptance } from './read-acceptance';

describe('readAcceptance', () => {
  it('should return true for yes in both languages', () => {
    expect(
      map(['yes', 'y', 'tak', 't', 'TAK', ' Yes '], (answer) => readAcceptance(answer)),
    ).toEqual([true, true, true, true, true, true]);
  });

  it('should return false for no in both languages', () => {
    expect(map(['no', 'nie', 'n'], (answer) => readAcceptance(answer))).toEqual([
      false,
      false,
      false,
    ]);
  });

  /**
   * A user pressing return to get past a prompt has not read the note, so an
   * empty line is not an acceptance of it.
   */
  it('should return false when the answer is an empty string', () => {
    expect(readAcceptance('')).toBe(false);
  });

  it('should return false when the answer is undefined', () => {
    expect(readAcceptance(undefined)).toBe(false);
  });
});
