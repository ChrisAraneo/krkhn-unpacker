import { describe, expect, it } from 'vitest';
import ts from 'typescript';
import { size } from 'lodash-es';
import { toEditsMidStep } from './to-edits-mid-step';

const countMid = (text: string): number =>
  size(toEditsMidStep(ts.createSourceFile('a.ts', text, ts.ScriptTarget.ES2022, true)));

describe('toEditsMidStep', () => {
  describe('when patchEdits is the last step', () => {
    it.each([
      ['a function that only calls patchEdits', 'const f = () => patchEdits(g());'],
      ['the last step of a pipe', 'const f = () => pipe(a, (b) => patchEdits(g(b)));'],
      [
        'a match branch at the end of a function',
        'const f = () => match(c).with(true, () => patchEdits(g())).otherwise(noop);',
      ],
      [
        'a match branch at the end of a pipe',
        'const f = () => pipe(a, () => match(c).with(true, () => patchEdits(g())).otherwise(noop));',
      ],
      ['a single statement', 'patchEdits(g());'],
      [
        'the last call of a helper function',
        'const f = () => pipe(a, () => h()); const h = () => patchEdits(g());',
      ],
      [
        'a loop in the last step of a pipe',
        'const f = () => pipe(a, () => runFor(0, 8, 1, (i) => patchEdits(g(i))));',
      ],
      [
        'an effect in the last step of a pipe',
        'const f = () => pipe(a, (b) => runEffect(b, () => patchEdits(g())));',
      ],
      ['a step with only noop after it', 'const f = () => pipe(a, () => patchEdits(g()), noop);'],
      [
        'the first argument of a pipe with only noop after it',
        'const f = () => pipe(patchEdits(g()), noop);',
      ],
      ['a call passed to noop', 'const f = () => noop(patchEdits(g()));'],
      [
        'a match branch with only noop after it',
        'const f = () => pipe(a, () => match(c).with(true, () => patchEdits(g())).otherwise(noop), noop);',
      ],
    ])('should return an empty array for %s', (_name, text) => {
      expect(countMid(text)).toBe(0);
    });
  });

  describe('when another step follows patchEdits', () => {
    it.each([
      ['the first argument of a pipe', 'const f = () => pipe(patchEdits(g()), () => 1);'],
      [
        'a step with another step after it',
        'const f = () => pipe(a, () => patchEdits(g()), () => 1);',
      ],
      [
        'an effect with another step after it',
        'const f = () => pipe(a, (b) => runEffect(b, () => patchEdits(g())), () => 1);',
      ],
      [
        'a match branch with another step after it',
        'const f = () => pipe(a, () => match(c).with(true, () => patchEdits(g())).otherwise(noop), () => 1);',
      ],
      [
        'a loop with another step after it',
        'const f = () => pipe(a, () => runFor(0, 8, 1, (i) => patchEdits(g(i))), () => 1);',
      ],
      [
        'a nested pipe with another step after it',
        'const f = () => pipe(a, () => pipe(b, () => patchEdits(g())), () => 1);',
      ],
      [
        'a call passed to noop with another step after it',
        'const f = () => pipe(noop(patchEdits(g())), () => 1);',
      ],
      [
        'a step with noop and another step after it',
        'const f = () => pipe(a, () => patchEdits(g()), noop, () => 1);',
      ],
    ])('should return one call for %s', (_name, text) => {
      expect(countMid(text)).toBe(1);
    });

    it('should return two calls when both calls have another step after them', () => {
      expect(
        countMid('const f = () => pipe(patchEdits(a), () => g(), () => patchEdits(b), () => 1);'),
      ).toBe(2);
    });

    it('should return only the first call when the second call is the last step', () => {
      expect(countMid('const f = () => pipe(patchEdits(a), () => g(), () => patchEdits(b));')).toBe(
        1,
      );
    });
  });

  it('should ignore a function with a different name', () => {
    expect(countMid('const f = () => pipe(patchOther(a), () => 1);')).toBe(0);
  });
});
