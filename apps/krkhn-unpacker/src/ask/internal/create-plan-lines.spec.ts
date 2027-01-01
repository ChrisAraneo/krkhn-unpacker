import { describe, expect, it } from 'vitest';

import { includes, some } from 'lodash-es';
import { ENGLISH_CATALOGUE, POLISH_CATALOGUE } from '@krkhn/messages';
import { DEFAULT_CHOICES, MODE_PACK } from '../../choices/consts';
import { createPlanLines } from './create-plan-lines';

const UNPACK = { ...DEFAULT_CHOICES, game: 'D:/game', out: 'tree' };

const PACK = {
  ...DEFAULT_CHOICES,
  mode: MODE_PACK,
  game: 'D:/game',
  input: 'tree',
  out: 'packed',
};

describe('createPlanLines', () => {
  it('should include the plan heading', () => {
    expect(
      some(
        createPlanLines(UNPACK, ENGLISH_CATALOGUE),
        (line) => line === 'This is what it will do:',
      ),
    ).toBe(true);
  });

  it('should include the game path and the output path when the mode is unpack', () => {
    expect(
      some(
        createPlanLines(UNPACK, ENGLISH_CATALOGUE),
        (line) => includes(line, 'D:/game') && includes(line, 'tree'),
      ),
    ).toBe(true);
  });

  it('should include the input path and the output path when the mode is pack', () => {
    expect(
      some(
        createPlanLines(PACK, ENGLISH_CATALOGUE),
        (line) => includes(line, 'tree') && includes(line, 'packed'),
      ),
    ).toBe(true);
  });

  it('should include the game path when inPlace is true', () => {
    expect(
      some(
        createPlanLines({ ...PACK, inPlace: true }, ENGLISH_CATALOGUE),
        (line) => includes(line, 'into the game itself') && includes(line, 'D:/game'),
      ),
    ).toBe(true);
  });

  it('should not include the output path when inPlace is true', () => {
    expect(
      some(createPlanLines({ ...PACK, inPlace: true }, ENGLISH_CATALOGUE), (line) =>
        includes(line, 'packed'),
      ),
    ).toBe(false);
  });

  it('should return the heading in Polish when the catalogue is Polish', () => {
    expect(
      some(
        createPlanLines(UNPACK, POLISH_CATALOGUE),
        (line) => line === POLISH_CATALOGUE.question.plan,
      ),
    ).toBe(true);
  });

  it('should return an empty string as the first line', () => {
    expect(createPlanLines(UNPACK, ENGLISH_CATALOGUE)[0]).toBe('');
  });
});
