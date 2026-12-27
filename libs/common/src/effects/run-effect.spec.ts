import { describe, expect, it } from 'vitest';

import { runEffect } from './run-effect';

describe('runEffect', () => {
  it('should return the given value', () => {
    expect(runEffect(7, () => undefined)).toBe(7);
  });

  it('should call the effect with the value', () => {
    const seen: number[] = [];

    runEffect(5, (value) => seen.push(value));

    expect(seen).toEqual([5]);
  });

  it('should return the same object reference', () => {
    const basket = { items: 1 };

    expect(runEffect(basket, () => undefined)).toBe(basket);
  });

  it('should return a string value unchanged', () => {
    expect(runEffect('name', () => undefined)).toBe('name');
  });
});
