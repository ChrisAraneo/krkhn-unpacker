import { describe, expect, it } from 'vitest';

import { createFilledBytes, patchBytes, toBytesFromText } from '@krkhn/common';
import { hasVolumeDescriptor } from './has-volume-descriptor';

const createSector = (type: number, magic: string): Uint8Array =>
  patchBytes(
    patchBytes(createFilledBytes(2048, 0), 0, new Uint8Array([type])),
    1,
    toBytesFromText(magic),
  );

describe('hasVolumeDescriptor', () => {
  it('should return true for a primary volume descriptor', () => {
    expect(hasVolumeDescriptor(createSector(1, 'CD001'))).toBe(true);
  });

  it('should return false for a different descriptor type', () => {
    expect(hasVolumeDescriptor(createSector(2, 'CD001'))).toBe(false);
  });

  it('should return false when the identifier is not CD001', () => {
    expect(hasVolumeDescriptor(createSector(1, 'CDXXX'))).toBe(false);
  });

  it('should return false when all bytes are 0', () => {
    expect(hasVolumeDescriptor(createFilledBytes(2048, 0))).toBe(false);
  });
});
