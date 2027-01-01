import { describe, expect, it } from 'vitest';

import { computeTableLayout } from './compute-table-layout';

const ROOT = {
  prefix: '',
  regionOffset: 20,
  slotsOffset: 20,
  slotCount: 2,
  bytes: new Uint8Array(),
};
const CHILD = {
  prefix: 'D/',
  regionOffset: 75,
  slotsOffset: 79,
  slotCount: 1,
  bytes: new Uint8Array(),
};

describe('computeTableLayout', () => {
  it('should place the first table after the header', () => {
    expect(computeTableLayout([ROOT]).moves).toEqual({ 20: 20 });
  });

  it('should place each table after the previous table', () => {
    expect(computeTableLayout([ROOT, CHILD]).moves).toEqual({ 20: 20, 75: 72 });
  });

  it('should start the data after the last table', () => {
    expect(computeTableLayout([ROOT, CHILD]).dataStart).toBe(102);
  });

  it('should start the data after the header when there are no tables', () => {
    expect(computeTableLayout([])).toEqual({ moves: {}, dataStart: 20 });
  });
});
